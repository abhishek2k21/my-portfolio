---
title: Query Optimization
slug: query-optimization
section: sql
description: Read a slow plan, the cost of SELECT *, N+1, a function on a column, a leading wildcard, and keyset pages.
tags: [sql, explain, index, n-plus-one, keyset]
---

## Introduction

The first job on a slow query is to read the plan, not to guess. `EXPLAIN QUERY PLAN` says whether the engine is scanning or searching an index. `SELECT *` pulls extra columns and can break an ordinal. N+1 means four round trips for three parents, when one join finishes the work in one trip.

This chapter answers five questions. Why is the city filter a search, and why does `ORDER BY id` still want a temp b-tree? Why does salary show up when the screen needs a name? Why is one query for three orders plus one query per user four trips? Why do `UPPER(city)` and a leading `%` miss the index? Why does `OFFSET` still walk skipped rows, and why does a keyset `id > ?` start directly?

The scripts run on SQLite. Scores and salaries are lesson numbers. [Filtering & Sorting](../filtering-sorting/) showed `WHERE`, `LIKE`, and `OFFSET`. [Views & Stored Procedures](../views-stored-procedures/) showed a saved `SELECT`. The Java loop comes back in [JDBC](../jdbc/). The counts here are not a company's production log.

## 1. Read the slow query

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: slow query ka plan padh kar scan aur search alag karta hai.
en: Google Maps reads a slow query plan and separate a scan from a search. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Read the plan
subtitle: Like Google Maps separating a scan from a search in the plan
nodes: SCAN | SEARCH | sort
captions: whole table | index | temp tree
pill: ok | idx_city
step: 1. Filter | city = Delhi searches the index | focus: 0
step: 2. Order | ORDER BY id wants a temp b-tree | focus: 1
step: 3. Next index | (city, id) can serve both | focus: 2
:::

### 1.1 Scan, search, and rows you throw away

![One indexed lookup instead of many small queries](../../../assets/linkedin/n-plus-one-indexing.png)


When you read a slow query, look at three things. First, the time. Second, how many rows were read and how many rows came back. Third, the plan: `SCAN` is the whole table, and `SEARCH ... USING INDEX` is fewer rows through an index. Reading many rows to return a few is often what "slow" means. This lesson has no company timer. The plan is the reading.

The sample table `t` has three rows: id `1` and id `2` are Delhi, with scores `90` and `80`, and id `3` is Pune with score `70`. The index `idx_city` is only on `city`. `WHERE city = 'Delhi'` searches that index. The plan says `SEARCH t USING INDEX idx_city (city=?)`. The `?` means the value can be bound. Here the literal is `'Delhi'`, and the plan shape is the same.

### 1.2 The city index is not ordered by id

The second query is the same filter, plus `ORDER BY id`. The search still uses `idx_city`. The next line is `USE TEMP B-TREE FOR ORDER BY`. The city index does not keep Delhi's rows in id order. The engine sorts those rows in a temporary b-tree. The filter can be cheap and the sort can still be separate work.

The next design is a composite index on `(city, id)`. It searches by city first, and inside one city the ids are already ordered. Below, that index is `idx_city_id`. The plan is `SEARCH t USING COVERING INDEX idx_city_id (city=?)`, and there is no temp b-tree line. It is covering because the query asks only for `id`, and `id` is in the index. This is the next design, not a plan from a live catalog.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi',90),(2,'Delhi',80),(3,'Pune',70);
CREATE INDEX idx_city ON t(city);
EXPLAIN QUERY PLAN SELECT id, city FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SEARCH t USING INDEX idx_city (city=?)
USE TEMP B-TREE FOR ORDER BY
```

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi',90),(2,'Delhi',80),(3,'Pune',70);
CREATE INDEX idx_city_id ON t(city, id);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING COVERING INDEX idx_city_id (city=?)
```

## 2. The cost of SELECT *

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: screen ke liye sirf naam maange, poori salary row nahi.
en: Zomato asks only for the name the screen needs, not every salary column. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Ask for the columns you show
subtitle: Like Zomato asking only for the name
nodes: SELECT * | name | ordinal
captions: extra columns | screen | position
pill: warn | salary rides along
step: 2. Star | id, name, and salary all come back | focus: 1
step: 2. Need | The screen only needs the name | focus: 1
step: 2. name | Column 2 stays the name only while the list stays still | focus: 1
step: 1. SELECT * | In "Ask for the columns you show", SELECT * is the first stop, before name. The note "extra columns" is what you check on this stop: SELECT * means extra columns at this moment. | focus: 0
step: 3. ordinal | In "Ask for the columns you show", ordinal is the last stop, after name. The note "position" is what you check on this stop: ordinal means position at this moment. | focus: 2
:::

### 2.1 Extra columns travel with the row

:::steps
title: Extra columns travel with the row
subtitle: Like a worked trace of Extra columns travel with the row
nodes: SELECT * | id | name | salary
captions: start | check | result | edge
pill: ok | trace
step: 1. SELECT * | returns every column in the table. | focus: 0
step: 2. id | In this sample those are id, name, and salary. | focus: 1
step: 3. name | If the screen shows only the name, salary is still in the result. | focus: 2
step: 4. salary | They are extra on the network, in memory, and in a log. | focus: 3
:::

`SELECT *` returns every column in the table. In this sample those are `id`, `name`, and `salary`. If the screen shows only the name, salary is still in the result. `900` and `400` are lesson numbers. They are extra on the network, in memory, and in a log. On a tiny table the gap is small. On a wide row and many pages, the star gets expensive, because you read bytes the screen does not use.

The second query is `SELECT name`. Salary is not in that result. This is the same idea as a view: write the column you need. [Views & Stored Procedures](../views-stored-procedures/) removed salary from `delhi`. Here the same choice is a direct query. `ORDER BY id` keeps both results stable.

### 2.2 Positions break when the list changes

Column `2` of `SELECT *` is `name` today, because the order is `id`, `name`, `salary`. Java `getString(2)` reads the name today. Tomorrow someone puts `city` in front of `name`, and column `2` is no longer the name. The code quietly shows the wrong field. That is a broken ordinal. `SELECT name` catches the name by name. The position does not depend on the table order.

The other cost of the star is that you stop noticing which column is sensitive. Salary is not on the screen, and it is still in the result. An explicit list shows up in review. `*` hides in review. Write the list, and leave the star for the case where you really do want every column.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT, salary INT);
INSERT INTO t VALUES (1,'Asha',900),(2,'Rahul',400);
SELECT * FROM t ORDER BY id;
SELECT name FROM t ORDER BY id;
```

**Expected output**

```output
id|name|salary
1|Asha|900
2|Rahul|400

name
Asha
Rahul
```

## 3. N plus one round trips

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: teen orders ke users ek join se laa hai.
en: Swiggy loads the users for three orders with one join. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One join, one trip
subtitle: Like Swiggy loading users for three orders with one join
nodes: 1 list | 3 lookups | 1 join
captions: orders | per user | together
pill: bad | 4 trips
step: 1. Parents | Three orders are one query | focus: 0
step: 2. Loop | One query per user adds three more | focus: 1
step: 3. Join | The same rows in one round trip | focus: 2
:::

### 3.1 Four trips, then one

This lesson has three orders. One query loads the orders. A loop then runs a separate query for each order's user. `1 + 3` is `4` round trips. Even when two orders share Asha, a naive loop still asks three times. It does not notice the repeat. One join brings the order and the user back together. The app makes one round trip. These are lesson counts, not the traffic of a feed.

The picture shows that gap: many small queries on one side, one indexed lookup on the other.

![Many small queries beside one indexed lookup](../../../assets/linkedin/n-plus-one-indexing.png)

The Java below prints those counts. `parents` is `3`. `nplus1` is `4`. `join` is `1`. There is no database in this program. It is only a model of the round trips, so `4` and `1` stay in front of you.

### 3.2 Same rows from a subquery or a join

A correlated subquery is one SQL statement, but the inner `SELECT` is tied to the outer row. The engine may think about it again for every order. A join does that work as a set. The two queries below return the same rows: order `10` is Asha, `11` is Rahul, and `12` is Asha. Neha is in `usr`, but she has no order, so she is not in the result. The inner join and this subquery both start from the orders.

The app N+1 is a different problem. There the client sends three extra statements. Here the client sends one statement, even when the inside is correlated. The rewrite is the join: one plan, one trip, the same rows. The JDBC chapter shows that Java loop on its own. Here the SQL matches both shapes on the same output.

```java RoundTrips.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class RoundTrips {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:RoundTrips;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // 3 parents: one list query plus one query each is 4. One join is 1.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amt INT)");
            st.execute("INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha')");
            st.execute("INSERT INTO ord VALUES (10,1,50),(11,2,20),(12,1,30)");
            int trips = 0;
            try (PreparedStatement list = c.prepareStatement("SELECT id FROM usr ORDER BY id");
                 ResultSet ids = list.executeQuery()) {
                trips++;
                try (PreparedStatement one = c.prepareStatement("SELECT COUNT(*) FROM ord WHERE uid = ?")) {
                    while (ids.next()) {
                        one.setInt(1, ids.getInt(1));
                        try (ResultSet rs = one.executeQuery()) { rs.next(); }
                        trips++;
                    }
                }
            }
            int joins = 0;
            try (PreparedStatement join = c.prepareStatement(
                    "SELECT u.name, o.id FROM usr u JOIN ord o ON u.id = o.uid");
                 ResultSet rs = join.executeQuery()) {
                while (rs.next()) { /* walk the one result */ }
                joins++;
            }
            System.out.println("nplus1");
            System.out.println(trips);
            System.out.println("join");
            System.out.println(joins);
        }
    }

}
```

**Expected output**

```output
nplus1
4
join
1
```

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, user_id INT, amt INT);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,50),(11,2,20),(12,1,30);
SELECT o.id, (SELECT u.name FROM usr u WHERE u.id = o.user_id) AS name FROM ord o ORDER BY o.id;
SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.user_id ORDER BY o.id;
```

**Expected output**

```output
id|name
10|Asha
11|Rahul
12|Asha

id|name
10|Asha
11|Rahul
12|Asha
```

## 4. Do not hide the indexed column

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: city column ko function mein lapet kar index chhod hai.
en: Netflix wraps a city column in a function and miss the index. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Keep the column bare
subtitle: Like Netflix keeping the indexed column out of a function
nodes: bare column | UPPER | %ha
captions: search | scan | scan
pill: warn | index missed
step: 1. Equal | city = Delhi searches idx_city | focus: 0
step: 2. Function | UPPER(city) scans the whole table | focus: 1
step: 3. Wildcard | A leading % hides the start of the index | focus: 2
:::

### 4.1 UPPER turns a search into a scan

:::steps
title: UPPER turns a search into a scan
subtitle: Like a worked trace of UPPER turns a search into a scan
nodes: city = 'Delhi' | SEARCH t USING INDEX idx_cit | UPPER(city) = 'DELHI' | SCAN t
captions: start | check | result | edge
pill: ok | trace
step: 1. city = 'Delhi' | An index is sorted on the stored value. | focus: 0
step: 2. SEARCH t USING INDEX idx_cit | city = 'Delhi' looks that value up directly, so the plan is SEARCH t USING INDEX idx_city. | focus: 1
step: 3. UPPER(city) = 'DELHI' | runs a function on every row. | focus: 2
step: 4. SCAN t | The stored city is no longer the key. | focus: 3
:::

An index is sorted on the stored value. `city = 'Delhi'` looks that value up directly, so the plan is `SEARCH t USING INDEX idx_city`. `UPPER(city) = 'DELHI'` runs a function on every row. The stored city is no longer the key. The plan is `SCAN t`. The index exists and is still unused. Take the function off the column. Change the value on the query side, and do not wrap the column.

Default `LIKE` is also a scan in this script, both for `As%` and for `%ha`. SQLite's default `LIKE` ignores ASCII case, so a prefix often misses the index too. That is the case rule from the filtering chapter. The function and the default `LIKE` both show a scan here. Equality on city is the search.

### 4.2 The leading wildcard still scans

After `PRAGMA case_sensitive_like = ON`, `LIKE 'As%'` uses the index. The plan is `SEARCH t USING INDEX idx_name (name>? AND name<?)`. The start `As` is known, so the index is a range. `LIKE '%ha'` is still `SCAN t`. A leading `%` hides the start. An index searches from a sorted start, not from a pattern in the middle.

The rows say the same thing. `As%` is only Asha, id `1`. `%ha` is Asha and Neha, because both contain `ha`. Rahul has no `ha`, so the third row does not come back. The prefix and the leading wildcard differ in the result, and they differ in the plan once case-sensitive like is on. In the default mode both were scans. When you write `LIKE`, keep the start visible, and remember the case rule.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi','Asha',90),(2,'Delhi','Neha',80),(3,'Pune','Rahul',70);
CREATE INDEX idx_city ON t(city);
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE UPPER(city) = 'DELHI';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE 'As%';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE '%ha';
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SCAN t

plan
SCAN t

plan
SCAN t
```

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT);
INSERT INTO t VALUES (1,'Delhi','Asha'),(2,'Delhi','Neha'),(3,'Pune','Rahul');
CREATE INDEX idx_name ON t(name);
PRAGMA case_sensitive_like = ON;
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE 'As%';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE '%ha';
SELECT id, name FROM t WHERE name LIKE 'As%' ORDER BY id;
SELECT id, name FROM t WHERE name LIKE '%ha' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_name (name>? AND name<?)

plan
SCAN t

id|name
1|Asha

id|name
1|Asha
2|Neha
```

## 5. Keyset pages instead of OFFSET

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: agli page ek id ke baad se shuru karta hai.
en: IRCTC starts the next page after an id. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Start after the last id
subtitle: Like IRCTC starting the next page after an id
nodes: OFFSET | skip | id >
captions: walk | thrown away | keyset
pill: ok | ids 3 and 4
step: 1. Offset | The first two rows are read and then thrown away | focus: 0
step: 3. Keyset | id > 2 starts at the next id | focus: 2
step: 3. Page | Neha and Kabir, id 3 then 4 | focus: 2
step: 2. skip | In "Start after the last id", skip sits between OFFSET and id >. The note "thrown away" is what you check on this stop: skip means thrown away at this moment. | focus: 1
:::

### 5.1 OFFSET still walks the skipped rows

:::steps
title: OFFSET still walks the skipped rows
subtitle: Like a worked trace of OFFSET still walks the skipped rows
nodes: LIMIT 2 OFFSET 2 | 3 | 4 | OFFSET 2
captions: start | check | result | edge
pill: ok | trace
step: 1. LIMIT 2 OFFSET 2 | LIMIT 2 OFFSET 2 on this four-row table returns id 3 and id 4, Neha and Kabir. | focus: 0
step: 2. 3 | The keyset returns those same two rows. | focus: 1
step: 3. 4 | The printed result is the same. | focus: 2
step: 4. OFFSET 2 | builds the sorted rows, skips two, and then keeps the next two. | focus: 3
:::

`LIMIT 2 OFFSET 2` on this four-row table returns id `3` and id `4`, Neha and Kabir. The keyset returns those same two rows. The printed result is the same. The work is not. `OFFSET 2` builds the sorted rows, skips two, and then keeps the next two. The engine still reads the skipped rows. The further the page, the more thrown-away work. On this tiny table you do not see a time gap. You do see the shape.

A large offset is slow for that reason. `OFFSET 10000` means sort ten thousand rows and throw them away, then return the next page. That is a lesson number, not a listing's page size. The filtering chapter showed a small offset. Here is the cost side of it.

### 5.2 The next page is id greater than the last one

:::steps
title: The next page is id greater than the last one
subtitle: Like a worked trace of The next page is id greater than the last one
nodes: id > 2 | ORDER BY id | LIMIT 2 | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. id > 2 | Treat id Asha and id Rahul as the previous page. | focus: 0
step: 2. ORDER BY id | The next page starts after them. | focus: 1
step: 3. LIMIT 2 | The result is id Neha and id Kabir. | focus: 2
step: 4. 1 | A primary-key index can jump to just after that id. | focus: 3
:::

The keyset says `id > 2`, `ORDER BY id`, `LIMIT 2`. Treat id `1` Asha and id `2` Rahul as the previous page. The next page starts after them. The result is id `3` Neha and id `4` Kabir. A primary-key index can jump to just after that id. It does not have to build the skipped rows and throw them away. This works when the order is a stable key. A keyset on name alone can move, because two people can share a name. An id is stable.

The Java prints that page: ids `3` and `4`. The loop keeps `id > 2` and stops after two. The SQL script shows the same rows with names. Match the two. The offset script returns the same names, so the gap is in the walk, not in the result.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha'),(4,'Kabir');
SELECT id, name FROM t WHERE id > 2 ORDER BY id LIMIT 2;
```

**Expected output**

```output
id|name
3|Neha
4|Kabir
```

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha'),(4,'Kabir');
SELECT id, name FROM t ORDER BY id LIMIT 2 OFFSET 2;
```

**Expected output**

```output
id|name
3|Neha
4|Kabir
```

```java KeysetPage.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class KeysetPage {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:KeysetPage;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // keyset page: id greater than 2, limit 2, in id order
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE item (id INT PRIMARY KEY)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO item (id) VALUES (?)")) {
                for (int id : new int[]{1, 2, 3, 4}) { ps.setInt(1, id); ps.executeUpdate(); }
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT id FROM item WHERE id > ? ORDER BY id LIMIT 2")) {
                ps.setInt(1, 2);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) System.out.println(rs.getInt(1));
                }
            }
        }
    }

}
```

**Expected output**

```output
3
4
```

> Keep this: `idx_city` searches, and `ORDER BY id` wants a temp b-tree. `SELECT *` also brings salary. A loop over three orders is four trips, and a join is one. A function and a leading `%` scan. The keyset is `id > 2`.

## Summary

- **1. Read the slow query.** ![One indexed lookup instead of many small queries](../../../assets/linkedin/n-plus-one-indexing.png)
- **2. The cost of SELECT *.** `SELECT *` returns every column in the table.
- **3. N plus one round trips.** A loop then runs a separate query for each order's user.
- **4. Do not hide the indexed column.** `city = 'Delhi'` looks that value up directly, so the plan is `SEARCH t USING INDEX idx_city`.
- **5. Keyset pages instead of OFFSET.** `LIMIT 2 OFFSET 2` on this four-row table returns id `3` and id `4`, Neha and Kabir.
- `idx_city` searches, and `ORDER BY id` wants a temp b-tree. `SELECT *` also brings salary. A loop over three orders is four trips, and a join is one. A function and a leading `%` scan. The keyset is `id > 2`.
## Practice Questions

1. Why is the first plan line `SEARCH t USING INDEX idx_city`, and why does the second plan have a temp b-tree?

:::answer
**Answer:** The first plan line is `SEARCH t USING INDEX idx_city (city=?)` because `city = 'Delhi'` matches the indexed column. The second plan has a temp b-tree because that same filter also asks for `ORDER BY id`, and `idx_city` does not keep id order.

1. Index `idx_city` is only on `city`. An index is a structure that jumps from a column value to a row. `Delhi` can be found by that jump, so the first line is a search, not a scan.
2. The second query keeps the same city filter and adds `ORDER BY id`. The search still uses `idx_city`.
3. Rows for Delhi inside that index are not promised to sit in id order. The engine sorts them separately. The next line is `USE TEMP B-TREE FOR ORDER BY`.
4. The temp b-tree is the temporary structure for that sort. It is not an index you built with `CREATE INDEX`. The primary key `id` is a different index. A primary key is the column that identifies a row.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 90), (2, 'Delhi', 80), (3, 'Pune', 70);
CREATE INDEX idx_city ON t(city);
EXPLAIN QUERY PLAN SELECT id, city FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SEARCH t USING INDEX idx_city (city=?)
USE TEMP B-TREE FOR ORDER BY
```

**Edges:** An empty table still prints these two plans. `ORDER BY city` may skip the temp b-tree, because that order matches the index. `UPPER(city)` turns the search into a scan. A large number of Delhi rows can still keep the sort line. The plan does not say how many rows the result will contain.
:::

2. Why is there no temp b-tree line in the `(city, id)` plan?

:::answer
**Answer:** The `(city, id)` plan has no temp b-tree line, because the index first selects Delhi by city and the rows inside that city are already in id order.

1. `idx_city_id` has two columns, `city` first and `id` second. The left prefix `city = 'Delhi'` is a search.
2. Inside that prefix the rows are stored by id. `ORDER BY id` asks for that same order. A separate sort is not required.
3. The plan is `SEARCH t USING COVERING INDEX idx_city_id (city=?)`. Covering means the columns this query asks for are already in the index, so it does not have to go back to the table.
4. `USE TEMP B-TREE FOR ORDER BY` does not appear in this plan. The city-only index needed that line, because it had no id order.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 90), (2, 'Delhi', 80), (3, 'Pune', 70);
CREATE INDEX idx_city_id ON t(city, id);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING COVERING INDEX idx_city_id (city=?)
```

**Edges:** `ORDER BY id DESC` can still bring a temp b-tree on this covering index, because the stored order is the other direction. `SELECT score` can break covering, because score is not in the index. An empty table keeps the same plan. `WHERE id = 1` without city is not the left prefix of this index, so it can be a scan.
:::

3. Why does `SELECT *` bring salary when the screen needs a name, and when does column `2` become the wrong field?

:::answer
**Answer:** `SELECT *` brings salary even when the screen needs a name. Today column `2` is the name. A new column in the middle makes number `2` the wrong field.

1. The table columns are `id`, `name`, and `salary`. `SELECT *` returns all three. The first result includes Asha's salary `900` and Rahul's salary `400`.
2. The screen wants the name. The second query, `SELECT name`, returns only `Asha` and `Rahul`. Salary does not travel.
3. In the star result, column `1` is id, column `2` is name, and column `3` is salary. A reader that always treats number `2` as the name is right today.
4. If `ALTER` adds a column between `id` and `name`, number `2` slides onto that new column. Reading by name avoids that slide.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT, salary INT);
INSERT INTO t VALUES (1, 'Asha', 900), (2, 'Rahul', 400);
SELECT * FROM t ORDER BY id;
SELECT name FROM t ORDER BY id;
```

**Expected output**

```output
id|name|salary
1|Asha|900
2|Rahul|400

name
Asha
Rahul
```

**Edges:** An empty table makes star print only a three-column header, and salary is still part of that shape. On a one-column table, `SELECT *` and the named query look the same. A NULL salary prints `NULL` in the star result. `SELECT *` on a view returns the view's columns, not hidden columns of the base table.
:::

4. Why is N+1 `4` for three orders, and why is the join `1`? What does a naive loop do when two orders share a user?

:::answer
**Answer:** N+1 is `4` for three orders, because one list query plus one lookup per order is four trips. The join is `1`, because one statement returns the three names. When two orders share Asha, the naive loop asks for Asha twice. `asha_lookups` is `2`.

1. Orders `10` and `12` use uid `1`, Asha. Order `11` uses uid `2`, Rahul. Neha has no order.
2. The naive loop first reads the list of orders. That is one trip. It then runs a separate query for each uid. Three orders, three lookups. The total is `4`.
3. Asha is on two orders. The loop does not remember. It asks for uid `1` twice, so `asha_lookups` is `2`.
4. A join pairs rows from two tables when a condition is true. One `JOIN` returns three lines: `10` Asha, `11` Rahul, `12` Asha. The client trips are `1`. The SQL shows those three lines from both shapes, and the Java model shows the counts.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, user_id INT, amt INT);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 50), (11, 2, 20), (12, 1, 30);
SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.user_id ORDER BY o.id;
```

**Expected output**

```output
id|name
10|Asha
11|Rahul
12|Asha
```

```java OptAnsTrips.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class OptAnsTrips {
    public static void main(String[] args) throws Exception {
        // Three orders: one list plus one lookup each is 4. Orders 10 and 12 both ask for Asha.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:OptAnsTrips");
             Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT)");
            st.execute("INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha')");
            st.execute("INSERT INTO ord VALUES (10,1),(11,2),(12,1)");
            int trips = 0;
            int ashaLookups = 0;
            try (PreparedStatement list = c.prepareStatement("SELECT uid FROM ord ORDER BY id");
                 ResultSet ids = list.executeQuery()) {
                trips++;
                try (PreparedStatement one = c.prepareStatement(
                        "SELECT name FROM usr WHERE id = ?")) {
                    while (ids.next()) {
                        int uid = ids.getInt(1);
                        one.setInt(1, uid);
                        try (ResultSet rs = one.executeQuery()) {
                            rs.next();
                        }
                        trips++;
                        if (uid == 1) {
                            ashaLookups++;
                        }
                    }
                }
            }
            int joins = 0;
            try (PreparedStatement join = c.prepareStatement(
                    "SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.uid");
                 ResultSet rs = join.executeQuery()) {
                while (rs.next()) {
                    // one statement walks every order name
                }
                joins++;
            }
            System.out.println("nplus1");
            System.out.println(trips);
            System.out.println("asha_lookups");
            System.out.println(ashaLookups);
            System.out.println("join");
            System.out.println(joins);
        }
    }
}
```

**Expected output**

```output
nplus1
4
asha_lookups
2
join
1
```

**Edges:** Zero orders leave the loop as one list trip, `1`, with `0` lookups. An empty `usr` makes the join return no name, and the statement is still one. If the loop remembers user ids in a map, the second Asha lookup is not sent, and the trips become `3`: the list plus two distinct users. An index can make each lookup faster. It does not erase the trip count.
:::

5. Why is `UPPER(city)` a scan, and why does `LIKE '%ha'` stay a scan after case-sensitive like is on?

:::answer
**Answer:** `UPPER(city)` is a scan because the function hides the column, and `idx_city` stores `Delhi`, not `DELHI`. `LIKE '%ha'` stays a scan after case-sensitive like is on, because a leading `%` does not give a prefix.

1. `city = 'Delhi'` is a search: `SEARCH t USING INDEX idx_city`. The index jumps from the stored value.
2. `UPPER(city) = 'DELHI'` changes every city first. The index entry is `Delhi`. The plan is `SCAN t`.
3. After `PRAGMA case_sensitive_like = ON`, `LIKE 'As%'` is a range search, `name>? AND name<?`. The prefix `As` selects Asha.
4. `LIKE '%ha'` keeps `%` at the front. The case-sensitive setting builds a range when the pattern starts with a letter. With a leading wildcard the plan stays `SCAN t`. The rows are still Asha and Neha, because both end in `ha`.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 'Asha', 90), (2, 'Delhi', 'Neha', 80), (3, 'Pune', 'Rahul', 70);
CREATE INDEX idx_city ON t(city);
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE UPPER(city) = 'DELHI';
PRAGMA case_sensitive_like = ON;
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE 'As%';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE '%ha';
SELECT id, name FROM t WHERE name LIKE 'As%' ORDER BY id;
SELECT id, name FROM t WHERE name LIKE '%ha' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SCAN t

plan
SEARCH t USING INDEX idx_name (name>? AND name<?)

plan
SCAN t

id|name
1|Asha

id|name
1|Asha
2|Neha
```

**Edges:** An empty table keeps the same scan and search, and the selects print only a header. `LIKE 'as%'` in case-sensitive mode does not select Asha. `UPPER` of a NULL city is NULL, and `= 'DELHI'` does not keep it. A `%` in the middle, such as `A%a`, can stay a search when the pattern starts with a prefix.
:::

6. Why do `OFFSET 2` and `id > 2` return the same rows on this small table, and why is a large offset slow?

:::answer
**Answer:** On this small table, `OFFSET 2` and `id > 2` both return id `3` Neha and id `4` Kabir. The ids are `1, 2, 3, 4` with no gap, so skipping the first two rows and `id > 2` match. A large offset is slow because the engine still reads the skipped rows.

1. In id order the rows are Asha, Rahul, Neha, Kabir. `LIMIT 2 OFFSET 2` skips two rows and takes the next two. `id > 2` also returns Neha and Kabir.
2. They match because the first two ids are exactly the ids that are not greater than `2`. There is no gap.
3. After id `2` is deleted, the order is `1, 3, 4`. `OFFSET 2` skips Asha and Neha and returns only Kabir. `id > 2` returns Neha and Kabir. The two results no longer match.
4. A large offset, such as `OFFSET 10000`, walks those ten thousand rows and throws them away. A keyset `id > last` starts at the next id and does not count the skipped pages.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha'), (4, 'Kabir');
SELECT id, name FROM t ORDER BY id LIMIT 2 OFFSET 2;
SELECT id, name FROM t WHERE id > 2 ORDER BY id LIMIT 2;
DELETE FROM t WHERE id = 2;
SELECT id, name FROM t ORDER BY id LIMIT 2 OFFSET 2;
SELECT id, name FROM t WHERE id > 2 ORDER BY id LIMIT 2;
```

**Expected output**

```output
id|name
3|Neha
4|Kabir

id|name
3|Neha
4|Kabir

id|name
4|Kabir

id|name
3|Neha
4|Kabir
```

**Edges:** An empty table prints only a header for all four queries. An `OFFSET` larger than the row count leaves only a header and no error. A duplicate id is rejected by the primary key, so two rows cannot share an id and confuse the offset. Remove `ORDER BY` and the meaning of the offset depends on the plan. A NULL id is not allowed in this table.
:::

## Assignment

Write `PageIds.java`. From the ids `1, 2, 3, 4`, print the keyset page: `id > 2`, limit `2`, in id order. Print only `3` then `4`. Before that, print the lesson round-trip lines: `nplus1`, `4`, `join`, `1`. That count is for three parents. The public class and the file name must match. Do not read from the keyboard. Match the names Neha and Kabir with the SQL keyset script.

```text
nplus1
4
join
1
3
4
```

## Q&A

:::qa
What is the difference between SEARCH USING INDEX and SCAN?
---
`SEARCH t USING INDEX` means the engine reaches the rows that fit the condition through an index. `SCAN t` means the whole table is read. `city = 'Delhi'` in this lesson searches `idx_city`. `UPPER(city) = 'DELHI'` is a scan, because the function hides the stored key.

That first line is what you read on a slow query. Time alone does not say whether an index was used. The plan says it. The plans in this chapter are on lesson tables, not on a company log.
:::

:::qa
Why does ORDER BY id want a temp b-tree after the city index is already used?
---
`idx_city` is sorted by city, not by id. The two Delhi rows in that index do not promise id order. The engine sorts them in a temporary b-tree. That is why the plan has `USE TEMP B-TREE FOR ORDER BY` after the search. The filter can use an index and the sort can still be separate work.

A composite index on `(city, id)` keeps city first and id second. This lesson's plan is `SEARCH t USING COVERING INDEX idx_city_id (city=?)`, with no temp b-tree line. That is the next design when you need both the filter and the order.
:::

:::qa
Why does SELECT * break an ordinal?
---
`SELECT *` builds the result in table column order. In this sample column `1` is id, column `2` is name, and column `3` is salary. `getString(2)` is the name today. A new column in front of name moves position `2` onto some other field. The program does not throw. It shows the wrong value.

When the screen needs the name, write `SELECT name`. Salary does not come back. An explicit list shows up in review. The star hides the fact that salary is riding along. An extra column feels cheap on a tiny table and adds bytes on a wide row.
:::

:::qa
Why are N+1 and a correlated subquery not the same thing?
---
N+1 is app round trips. One query for three orders, then one query for each order's user, four in total. A join is one statement and one trip. The picture puts many small queries beside one lookup. Even when two orders share a user, a naive loop still asks three times.

A correlated subquery is a single SQL statement. The inner `SELECT` is tied to the outer row, so the engine may repeat it per row. A join returns the same rows as one set. Both queries in this chapter return the same names for orders `10`, `11`, and `12`. Client trips count when a Java loop sends separate statements. That loop is in the JDBC chapter.
:::

:::qa
Why does a leading wildcard miss the index?
---
An index searches from the start of the value. `LIKE '%ha'` hides that start, so there is no range and the plan stays a scan. `LIKE 'As%'` knows the start. SQLite's default `LIKE` ignores case, so a prefix is often still a scan. After `PRAGMA case_sensitive_like = ON`, `As%` becomes the index range `name>? AND name<?`, and `%ha` remains a scan.

The rows: `As%` is only Asha. `%ha` is Asha and Neha. Rahul has no `ha`. A function is the same family. `UPPER(city)` does not read the stored city, so `idx_city` is missed.
:::

:::qa
When is a keyset better than OFFSET?
---
On this four-row table, `LIMIT 2 OFFSET 2` and `WHERE id > 2 ORDER BY id LIMIT 2` both return Neha and Kabir. The result is the same. `OFFSET` builds the first two sorted rows and throws them away. A keyset starts after the last id, so it does not have to build the skipped rows and throw them away. A later page is slow on offset for that reason.

A keyset is safe when the order is a stable key. Id is the primary key, so `id > 2` fixes the next page. A next page on name alone can move. Java prints `3` and `4`. SQL also shows the names on those ids.
:::
