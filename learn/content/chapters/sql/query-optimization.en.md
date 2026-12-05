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
name: Flipkart
hi: Ek system jaise Flipkart slow query ka plan padh kar scan aur search alag kar sakta hai. Yeh Flipkart ka planner log nahi hai.
en: A system like Flipkart could read a slow query plan and separate a scan from a search. This is not Flipkart's planner log.
:::

:::steps
title: Read the plan
subtitle: Like Flipkart separating a scan from a search in the plan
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
name: Myntra
hi: Ek system jaise Myntra screen ke liye sirf naam maange, poori salary row nahi. Yeh Myntra ka catalog query nahi hai.
en: A system like Myntra could ask only for the name the screen needs, not every salary column. This is not Myntra's catalog query.
:::

:::steps
title: Ask for the columns you show
subtitle: Like Myntra asking only for the name
nodes: SELECT * | name | ordinal
captions: extra columns | screen | position
pill: warn | salary rides along
step: 1. Star | id, name, and salary all come back | focus: 1
step: 2. Need | The screen only needs the name | focus: 1
step: 3. Ordinal | Column 2 stays the name only while the list stays still | focus: 1
step: 4. SELECT * | This node is SELECT *. Its role in the picture is extra columns. | focus: 0
step: 5. ordinal | This node is ordinal. Its role in the picture is position. | focus: 2
:::

### 2.1 Extra columns travel with the row

:::steps
title: Extra columns travel with the row
subtitle: Like a worked trace of Extra columns travel with the row
nodes: SELECT * | id | name | salary
captions: start | check | result | edge
pill: ok | trace
step: 1. SELECT * | returns every column in the table. | focus: 0
step: 2. id | In this sample those are , , and . | focus: 1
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
name: LinkedIn
hi: Ek system jaise LinkedIn teen orders ke users ek join se laa sakta hai. Yeh LinkedIn ka feed query nahi hai.
en: A system like LinkedIn could load the users for three orders with one join. This is not LinkedIn's feed query.
:::

:::steps
title: One join, one trip
subtitle: Like LinkedIn loading users for three orders with one join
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
name: Uber
hi: Ek system jaise Uber city column ko function mein lapet kar index chhod sakta hai. Yeh Uber ka search index nahi hai.
en: A system like Uber could wrap a city column in a function and miss the index. This is not Uber's search index.
:::

:::steps
title: Keep the column bare
subtitle: Like Uber keeping the indexed column out of a function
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
step: 2. SEARCH t USING INDEX idx_cit | looks that value up directly, so the plan is . | focus: 1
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
hi: Ek system jaise IRCTC agli page ek id ke baad se shuru kar sakta hai. Yeh IRCTC ka paging code nahi hai.
en: A system like IRCTC could start the next page after an id. This is not IRCTC's paging code.
:::

:::steps
title: Start after the last id
subtitle: Like IRCTC starting the next page after an id
nodes: OFFSET | skip | id >
captions: walk | thrown away | keyset
pill: ok | ids 3 and 4
step: 1. Offset | The first two rows are read and then thrown away | focus: 0
step: 2. Keyset | id > 2 starts at the next id | focus: 2
step: 3. Page | Neha and Kabir, id 3 then 4 | focus: 2
step: 4. skip | This node is skip. Its role in the picture is thrown away. | focus: 1
:::

### 5.1 OFFSET still walks the skipped rows

:::steps
title: OFFSET still walks the skipped rows
subtitle: Like a worked trace of OFFSET still walks the skipped rows
nodes: LIMIT 2 OFFSET 2 | 3 | 4 | OFFSET 2
captions: start | check | result | edge
pill: ok | trace
step: 1. LIMIT 2 OFFSET 2 | on this four-row table returns id and id , Neha and Kabir. | focus: 0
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
Start from `SEARCH t USING INDEX idx_city`. The second query is the same filter, plus `ORDER BY id`. The next line is `USE TEMP B-TREE FOR ORDER BY`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is there no temp b-tree line in the `(city, id)` plan?

:::answer
Start from `(city, id)`. The next design is a composite index on `(city, id)`. It searches by city first, and inside one city the ids are already ordered. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why does `SELECT *` bring salary when the screen needs a name, and when does column `2` become the wrong field?

:::answer
Start from `SELECT *`, `2`. Column `2` of `SELECT *` is `name` today, because the order is `id`, `name`, `salary`. Java `getString(2)` reads the name today. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is N+1 `4` for three orders, and why is the join `1`? What does a naive loop do when two orders share a user?

:::answer
Start from `4`, `1`. A loop then runs a separate query for each order's user. Even when two orders share Asha, a naive loop still asks three times. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why is `UPPER(city)` a scan, and why does `LIKE '%ha'` stay a scan after case-sensitive like is on?

:::answer
Start from `UPPER(city)`, `LIKE '%ha'`. Default `LIKE` is also a scan in this script, both for `As%` and for `%ha`. SQLite's default `LIKE` ignores ASCII case, so a prefix often misses the index too. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why do `OFFSET 2` and `id > 2` return the same rows on this small table, and why is a large offset slow?

:::answer
Start from `OFFSET 2`, `id > 2`. `OFFSET 10000` means sort ten thousand rows and throw them away, then return the next page. That is a lesson number, not a listing's page size. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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
