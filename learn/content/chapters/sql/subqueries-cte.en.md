---
title: Subqueries & CTEs
slug: subqueries-cte
section: sql
description: A dry run of scalar subqueries, IN, NOT IN, EXISTS, CTEs, and window functions.
tags: [sql, subquery, exists, cte, window]
---

## Introduction

A subquery is a `SELECT` nested inside another SQL statement. The outer query is the one on the outside. The inner query is the one in brackets. This chapter answers five questions. What is a scalar subquery, and which names does `IN` keep? Why does `NOT IN` return no data rows when the city list contains NULL? How does a correlated `EXISTS` differ from `IN`, and why can it stop at the first match? How do a `FROM` subquery and a `WITH` CTE name a result, and how does a recursive CTE walk a boss chain? Why do `ROW_NUMBER`, `RANK`, `DENSE_RANK`, and `SUM() OVER` keep every row when `GROUP BY` would fold them into one row per group?

The scripts run on SQLite. Amounts are lesson numbers. They are not a private company report. The table is named `ord` because `order` is a keyword. A comparison with NULL stays unknown, which [Filtering & Sorting](../filtering-sorting/) already showed. The `JOIN` inside the recursive walk is the same `JOIN` as [Joins](../joins/). `SUM` and `GROUP BY` live in [Aggregation & GROUP BY](../aggregation-groupby/). The rules that reject a bad row live in [Keys & Constraints](../keys-constraints/).

## 1. Scalar subquery, IN, and the NOT IN trap

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: sirf un users ko rakhta hai jinka order id list mein hai.
en: Google Maps keeps only the users whose id sits in the order list. In public, a person searches a place and the map draws a route.
:::

:::steps
title: IN keeps a match
subtitle: Like Google Maps looking up an id in the order list
nodes: outer id | IN list | keep
captions: user | orders | names
pill: bad | NULL trap
step: 1. IN | Ids 1 and 2 are in the orders, so Asha and Rahul stay | focus: 0
step: 2. NOT IN | The city list contains NULL, so no data row remains | focus: 1
step: 3. SUM | A NULL amount is skipped, so 100+40 = 140 | focus: 2
:::

### 1.1 One value, or a list

:::steps
title: One value, or a list
subtitle: Like a worked trace of One value, or a list
nodes: SUM | WHERE | IN | id IN (SELECT uid FROM ord)
captions: start | check | result | edge
pill: ok | trace
step: 1. SUM | A scalar subquery is an inner query used as one value. | focus: 0
step: 2. WHERE | Two columns make SQLite raise sub-select returns 2 columns - expected 1. | focus: 1
step: 3. IN | More than one row does not raise in SQLite. | focus: 2
step: 4. id IN (SELECT uid FROM ord) | The engine picks one row and does not promise which row. | focus: 3
:::

A scalar subquery is an inner query used as one value. It must be one column. Two columns make SQLite raise `sub-select returns 2 columns - expected 1`. Zero rows become NULL. More than one row does not raise in SQLite. The engine picks one row and does not promise which row. Do not depend on that pick. `SUM`, or a `WHERE` on a primary key, keeps the inner query to one row.

`IN` matches against a list. The users are 1 Asha in Delhi, 2 Rahul in Pune, and 3 Neha with a NULL city. The orders are 10 for uid 1 with amount 100, 11 for uid 1 with amount 40, and 12 for uid 2 with amount NULL. `id IN (SELECT uid FROM ord)` builds the list 1 and 2. Asha and Rahul stay. Neha drops because id 3 is not in an order. Her NULL city is not the reason for this query. `ORDER BY name` puts Asha before Rahul.

### 1.2 Unknown poisons NOT IN

`city NOT IN (SELECT city FROM usr)` means "different from every value in the city list". The list holds Delhi, Pune, and NULL. `x <> NULL` is not true. It is unknown. If any value in that list is NULL, the whole `NOT IN` is unknown or false for every row. `WHERE` keeps only true, so no data row comes back. The header `name` still prints, because the query ran. That is the trap. People read `NOT IN` as "everyone else". When NULL is in the list, "everyone else" is unknown.

`SUM` skips NULL. 100 and 40 are added, the NULL order is not added, and the grand total is 140. The second query is `EXISTS`. The next section walks it. For now: only Asha has an amount above 50.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO usr VALUES (1,'Asha','Delhi'),(2,'Rahul','Pune'),(3,'Neha',NULL);
INSERT INTO ord VALUES (10,1,100),(11,1,40),(12,2,NULL);
SELECT name FROM usr WHERE id IN (SELECT uid FROM ord) ORDER BY name;
SELECT name FROM usr u WHERE EXISTS (SELECT 1 FROM ord o WHERE o.uid = u.id AND o.amount > 50) ORDER BY name;
SELECT name FROM usr WHERE city NOT IN (SELECT city FROM usr);
SELECT (SELECT SUM(amount) FROM ord) AS grand;
```

**Expected output**

```output
name
Asha
Rahul

name
Asha

name

grand
140
```

The third list is only a header. There is no name under it. That is not an error. It is the empty result of the NULL trap. The repair is to remove NULL from both sides: `city IS NOT NULL AND city NOT IN (SELECT city FROM usr WHERE city IS NOT NULL)`. Do not trust `NOT IN` without that filter.

```java InList.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class InList {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:InList;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // names in the order list, then a sum that ignores NULL
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amt INT)");
            st.execute("INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha')");
            st.execute("INSERT INTO ord VALUES (10,1,100),(11,2,40),(12,1,NULL)");
            System.out.println("name");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT name FROM usr WHERE id IN (SELECT uid FROM ord) ORDER BY name");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getString(1));
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT COALESCE(SUM(amt), 0) FROM ord");
                 ResultSet rs = ps.executeQuery()) {
                rs.next();
                System.out.println("grand");
                System.out.println(rs.getInt(1));
            }
        }
    }

}
```

**Expected output**

```output
name
Asha
Rahul
grand
140
```

## 2. Correlated subqueries and EXISTS

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: har user ke liye pooch hai ki koi payment 50 se badi hai.
en: Zomato asks, for each user, whether any payment is above 50. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Once per outer row
subtitle: Like Zomato checking a payment for each user
nodes: outer row | inner probe | stop
captions: user | match | first hit
pill: ok | EXISTS
step: 3. Asha | 100 > 50 is true, so stop at the first match | focus: 2
step: 2. Rahul | NULL > 50 is unknown, so there is no row | focus: 1
step: 3. Neha | There is no order, so EXISTS is false | focus: 2
step: 1. outer row | In "Once per outer row", outer row is the first stop, before inner probe. The note "user" is what you check on this stop: outer row means user at this moment. | focus: 0
:::

### 2.1 The inner query sees the outer row

:::steps
title: The inner query sees the outer row
subtitle: Like a worked trace of The inner query sees the outer row
nodes: EXISTS | o.uid = u.id | u | u.id
captions: start | check | result | edge
pill: ok | trace
step: 1. EXISTS | A correlated subquery uses a column from the outer row. | focus: 0
step: 2. o.uid = u.id | In the EXISTS query, o.uid = u.id points at the outer alias u. | focus: 1
step: 3. u | That inner query cannot run alone, because is known only when an outer row is in hand. | focus: 2
step: 4. u.id | There are three users, so the inner query runs once per outer row. | focus: 3
:::

A correlated subquery uses a column from the outer row. In the `EXISTS` query, `o.uid = u.id` points at the outer alias `u`. That inner query cannot run alone, because `u.id` is known only when an outer row is in hand. There are three users, so the inner query runs once per outer row.

Asha's first order is 100. `100 > 50` is true. `EXISTS` stops at the first match. It does not need the second row, the one with 40. Rahul's amount is NULL. `NULL > 50` is unknown, not true. The inner query finds no row, so `EXISTS` is false. Neha has no order. The inner query is empty. That is false too. The result is only Asha.

### 2.2 EXISTS is not the same test as IN

`id IN (SELECT uid FROM ord)` keeps Rahul, because uid 2 is in the list. `EXISTS` drops him because the filter is `amount > 50`, not because the name `EXISTS` dislikes his id. `IN` builds a list. `EXISTS` asks whether any row is there. A NULL inside an `IN` list can also be unknown: id 3 in `IN (1, NULL)` is unknown, and `WHERE` drops it. Our uid list has no NULL, so the first query is a plain match.

The query below is correlated too. For each user, `SUM` covers only that user's orders. Asha's sum is 140, and 140 > 50 is true. Rahul's `SUM` of only NULL is NULL. Neha has no row, so her `SUM` is NULL. `NULL > 50` is unknown. Both drop. This is not `EXISTS`, but it depends on the outer row, so it is correlated.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,100),(11,1,40),(12,2,NULL);
SELECT name FROM usr u
WHERE (SELECT SUM(o.amount) FROM ord o WHERE o.uid = u.id) > 50
ORDER BY name;
```

**Expected output**

```output
name
Asha
```

## 3. Subquery in FROM and a CTE

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: hle per-user total bana kar us table ko bahar se padh hai.
en: Swiggy builds a per-user total first and then read that result as a table. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Name the inner result
subtitle: Like Swiggy reading a total as a table
nodes: inner SELECT | alias | outer read
captions: group | per | totals
pill: ok | one name
step: 1. Group | Uid 1 totals 140, and uid 2 totals NULL | focus: 0
step: 2. Alias | The derived table is named per | focus: 1
step: 3. WITH | A CTE gives that result a name at the top | focus: 2
:::

### 3.1 The inner query becomes a table

:::steps
title: The inner query becomes a table
subtitle: Like a worked trace of The inner query becomes a table
nodes: FROM | SUM | per | uid
captions: start | check | result | edge
pill: ok | trace
step: 1. FROM | A subquery in is a derived table. | focus: 0
step: 2. SUM | It runs first, and the outer query reads it as a table. | focus: 1
step: 3. per | In this sample the groups are uid 1 with 100+40 = 140, and uid 2 with a row whose amount is NULL. | focus: 2
step: 4. uid | skips NULL, and when no number remains the total is NULL, not zero. | focus: 3
:::

A subquery in `FROM` is a derived table. It runs first, and the outer query reads it as a table. In this sample the groups are uid 1 with 100+40 = 140, and uid 2 with a row whose amount is NULL. `SUM` skips NULL, and when no number remains the total is NULL, not zero. The alias `per` is the name of that table. SQLite also accepts this shape with no alias. PostgreSQL requires the alias. Write the alias so the query stays clear on another engine.

The outer query reads only `uid` and `total`. Those columns must exist in the inner `SELECT`. The original table `ord` is not visible outside, because the rows were already grouped. `ORDER BY uid` puts 1 before 2.

```sql
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO ord VALUES (10,1,100),(11,1,40),(12,2,NULL);
SELECT uid, total FROM (
  SELECT uid, SUM(amount) AS total FROM ord GROUP BY uid
) AS per
ORDER BY uid;
```

**Expected output**

```output
uid|total
1|140
2|NULL
```

### 3.2 WITH names that result

A CTE, a common table expression, is a named result. `WITH totals AS (...)` gives the result a name. The main query then says `FROM totals`. The result is not saved on disk. When the query ends, the name ends. A view is saved, and that topic is [Views & Stored Procedures](../views-stored-procedures/).

The second query in the next section is this same CTE. The rows are `(1, 100)` and `(2, 40)`. `SUM(amount)` is 140. `UNION ALL` keeps both rows. `UNION` removes duplicates. There are no duplicates here, but `ALL` makes the intent plain. A CTE is easier to read because the name is at the top and the use is below. A long `FROM` subquery sinks into the middle.

## 4. Recursive CTE

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: boss se report tak ki chain depth ke saath bana hai.
en: Netflix walks a boss-to-report chain and keep a depth on each person. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Anchor, then children
subtitle: Like Netflix adding depth from a boss to each report
nodes: Asha 0 | Rahul 1 | Neha 2
captions: anchor | child | grandchild
pill: warn | must stop
step: 1. Anchor | boss_id is NULL, so Asha has depth 0 | focus: 0
step: 2. Join | Rahul reports to Asha, then Neha reports to Rahul | focus: 1
step: 3. Stop | The walk ends when a round finds no child | focus: 2
:::

### 4.1 Walk the chain

:::steps
title: Walk the chain
subtitle: Like a worked trace of Walk the chain
nodes: emp | WHERE boss_id IS NULL | chain | boss_id
captions: start | check | result | edge
pill: ok | trace
step: 1. emp | 1 is Asha, and her boss is NULL. | focus: 0
step: 2. WHERE boss_id IS NULL | 2 is Rahul, and his boss is 1. | focus: 1
step: 3. chain | 3 is Neha, and her boss is 2. | focus: 2
step: 4. boss_id | A recursive CTE has two parts. | focus: 3
:::

`emp` holds three people. 1 is Asha, and her boss is NULL. 2 is Rahul, and his boss is 1. 3 is Neha, and her boss is 2. A recursive CTE has two parts. The anchor is the first part, read straight from the table. `WHERE boss_id IS NULL` returns only Asha, at depth 0. That row goes into the result and also into `chain` for the next round.

The second part joins `emp` to `chain`. In the first round, `chain` holds Asha's id 1. Rahul's `boss_id` is 1, so Rahul is added at depth 0+1 = 1. In the next round, Rahul's id is 2. Neha's boss is 2, so Neha is added at depth 2. After that, nobody has boss id 3.

### 4.2 The JOIN is the stop

This query does not stop on a number. It stops because the `JOIN` finds no child. When a new round is empty, the walk ends. The other style is a number test such as `WHERE c.depth + 1 < 5`. Write that when you want to cut the depth. Here the tree is already short, so the `JOIN` is enough.

If there is a cycle, for example if Neha's boss is Asha and Asha's boss is Neha, children never run out. Without a stop, a recursive CTE runs until the engine's recursion limit, and then the query fails. A stop is required. This script uses `UNION ALL`, so every generated row stays. `ORDER BY depth, id` fixes the order as Asha, Rahul, Neha. The second result is the same `totals` CTE, and the sum is 140.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, boss_id INT);
INSERT INTO emp VALUES (1,'Asha',NULL),(2,'Rahul',1),(3,'Neha',2);
WITH RECURSIVE chain(id, name, depth) AS (
  SELECT id, name, 0 FROM emp WHERE boss_id IS NULL
  UNION ALL
  SELECT e.id, e.name, c.depth + 1 FROM emp e JOIN chain c ON e.boss_id = c.id
)
SELECT id, name, depth FROM chain ORDER BY depth, id;
WITH totals AS (
  SELECT 1 AS id, 100 AS amount
  UNION ALL
  SELECT 2, 40
)
SELECT SUM(amount) AS total FROM totals;
```

**Expected output**

```output
id|name|depth
1|Asha|0
2|Rahul|1
3|Neha|2

total
140
```

## 5. Window functions

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: har city ke andar rank deta hai aur city ka total har row pe rakhta hai.
en: IRCTC ranks rows inside each city and keep the city total on every row. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Rank, do not collapse
subtitle: Like IRCTC keeping a rank inside each city
nodes: partition | rank | sum
captions: city | 1 then 2 | still 4 rows
pill: ok | windows
step: 1. Delhi | 100 then 80, and the total is 180 | focus: 0
step: 2. Pune | 80 then NULL, and SUM skips NULL | focus: 1
step: 3. Tie | This sample has no tie, so the three ranks match | focus: 2
:::

### 5.1 ROW_NUMBER, RANK, and DENSE_RANK

:::steps
title: ROW_NUMBER, RANK, and DENSE_RANK
subtitle: Like a worked trace of ROW_NUMBER, RANK, and DENSE_RANK
nodes: PARTITION BY city | GROUP BY | ORDER BY amount DESC | DESC
captions: start | check | result | edge
pill: ok | trace
step: 1. PARTITION BY city | A window function is a calculation over a set of rows that does not fold those rows into one. | focus: 0
step: 2. GROUP BY | builds two groups, Delhi and Pune. | focus: 1
step: 3. ORDER BY amount DESC | would turn them into two rows. | focus: 2
step: 4. DESC | Four input rows stay four output rows. | focus: 3
:::

A window function is a calculation over a set of rows that does not fold those rows into one. `PARTITION BY city` builds two groups, Delhi and Pune. `GROUP BY` would turn them into two rows. A window does not. Four input rows stay four output rows.

`ORDER BY amount DESC` applies inside the group. In Delhi, 100 comes first and 80 comes second. In Pune, 80 comes first. Kabir's amount is NULL. In this SQLite run, NULL is treated as smaller than numbers, so `DESC` puts it last. Kabir's `rn` is 2. Another engine can put NULL first. When the engine supports it, write `NULLS LAST` for the order you want. [Filtering & Sorting](../filtering-sorting/) already showed that default.

`ROW_NUMBER` gives 1, 2, 3. It never ties. `RANK` gives the same number to a tie and skips the next number. Two people at 80 would both be rank 1, and the next would be 3. `DENSE_RANK` does not skip. Both would be 1, and the next would be 2. This sample has no tie inside a city, so `rn`, `rnk`, and `dr` match: 1 then 2. A tie would split the three. `ROW_NUMBER` would still be unique, but which row is 1 is fixed only when `ORDER BY` has a second column, such as name.

### 5.2 SUM OVER keeps every row

:::steps
title: SUM OVER keeps every row
subtitle: Like a worked trace of SUM OVER keeps every row
nodes: SUM(amount) OVER (PARTITION  | SUM | city_total | ORDER BY name
captions: start | check | result | edge
pill: ok | trace
step: 1. SUM(amount) OVER (PARTITION | writes the city total on every row. | focus: 0
step: 2. SUM | That total sits on both Asha and Rahul. | focus: 1
step: 3. city_total | Pune is 80+NULL = 80, because does not add NULL. | focus: 2
step: 4. ORDER BY name | Kabir's own amount stays NULL. | focus: 3
:::

`SUM(amount) OVER (PARTITION BY city)` writes the city total on every row. Delhi is 100+80 = 180. That total sits on both Asha and Rahul. Pune is 80+NULL = 80, because `SUM` does not add NULL. Kabir's own amount stays NULL. His `city_total` is 80, the city sum, not his amount. `ORDER BY name` returns Asha, Kabir, Neha, Rahul.

`GROUP BY city` would return two rows, Delhi 180 and Pune 80. The names would fall away. A window keeps the name and sticks the total beside it. Do not put the window in the `WHERE` of the same query. Build the window in a CTE, then filter outside. In the logical order, `WHERE` comes before `SELECT`.

```sql
CREATE TABLE pay (name TEXT, city TEXT, amount INT);
INSERT INTO pay VALUES ('Asha','Delhi',100),('Rahul','Delhi',80),('Neha','Pune',80),('Kabir','Pune',NULL);
SELECT name, city, amount,
       ROW_NUMBER() OVER (PARTITION BY city ORDER BY amount DESC) AS rn,
       RANK() OVER (PARTITION BY city ORDER BY amount DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY city ORDER BY amount DESC) AS dr
FROM pay
ORDER BY city, rn;
SELECT name, SUM(amount) OVER (PARTITION BY city) AS city_total FROM pay ORDER BY name;
```

**Expected output**

```output
name|city|amount|rn|rnk|dr
Asha|Delhi|100|1|1|1
Rahul|Delhi|80|2|2|2
Neha|Pune|80|1|1|1
Kabir|Pune|NULL|2|2|2

name|city_total
Asha|180
Kabir|80
Neha|80
Rahul|180
```

```java CityWindow.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class CityWindow {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:CityWindow;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // Delhi 180, Pune 80 because SUM skips NULL. Boss depths are 0, 1, 2.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (city VARCHAR(20), amt INT)");
            st.execute("INSERT INTO pay VALUES ('Delhi',100),('Delhi',80),('Pune',80),('Pune',NULL)");
            st.execute("CREATE TABLE emp (id INT PRIMARY KEY, boss INT)");
            st.execute("INSERT INTO emp VALUES (1,NULL),(2,1),(3,2)");
            System.out.println("city_total");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT COALESCE(SUM(amt),0) FROM pay GROUP BY city ORDER BY city");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt(1));
            }
            System.out.println("depth");
            try (PreparedStatement ps = c.prepareStatement(
                    "WITH RECURSIVE tree (id, depth) AS ("
                    + " SELECT id, 0 FROM emp WHERE boss IS NULL"
                    + " UNION ALL"
                    + " SELECT e.id, t.depth + 1 FROM emp e JOIN tree t ON e.boss = t.id"
                    + ") SELECT depth FROM tree ORDER BY id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt(1));
            }
        }
    }

}
```

**Expected output**

```output
city_total
180
80
depth
0
1
2
```

> Keep this: if the `NOT IN` list contains NULL, the result can be empty. `EXISTS` stops at the first match. A correlated subquery runs once per outer row. A window does not fold rows the way `GROUP BY` does.

## Summary

- **1. Scalar subquery, IN, and the NOT IN trap.** A scalar subquery is an inner query used as one value.
- **2. Correlated subqueries and EXISTS.** A correlated subquery uses a column from the outer row.
- **3. Subquery in FROM and a CTE.** It runs first, and the outer query reads it as a table.
- **4. Recursive CTE.** The anchor is the first part, read straight from the table.
- **5. Window functions.** A window function is a calculation over a set of rows that does not fold those rows into one.
- if the `NOT IN` list contains NULL, the result can be empty. `EXISTS` stops at the first match. A correlated subquery runs once per outer row. A window does not fold rows the way `GROUP BY` does.
## Practice Questions

1. Why does the `IN` query return Asha and Rahul, and why does Neha drop? Is her NULL city the reason?

:::answer
**Answer:** The `IN` query returns Asha and Rahul. Neha drops because id `3` is not in the order uid list. Her NULL city is not the reason.

1. The users are Asha id `1` Delhi, Rahul id `2` Pune, and Neha id `3` with a NULL city. NULL means the city is unknown. The orders use uid `1`, `1`, and `2`.
2. `IN` matches against a list. The inner list is `1` and `2`. Asha and Rahul are in that list. `ORDER BY name` places Asha before Rahul.
3. Neha's id `3` is not in the list, so she drops. The second query shows that her city is NULL, and the first query never reads the city. It matches id to uid.
4. Order `12` has a NULL amount. `IN` does not look at the amount, only the uid. Rahul stays for that reason.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO usr VALUES (1, 'Asha', 'Delhi'), (2, 'Rahul', 'Pune'), (3, 'Neha', NULL);
INSERT INTO ord VALUES (10, 1, 100), (11, 1, 40), (12, 2, NULL);
SELECT name FROM usr WHERE id IN (SELECT uid FROM ord) ORDER BY name;
SELECT name, city FROM usr WHERE name = 'Neha';
```

**Expected output**

```output
name
Asha
Rahul

name|city
Neha|NULL
```

**Edges:** An empty `ord` makes `IN` print only a header, and all three users drop. A NULL uid in the list does not match through `IN`. Changing Neha's city to Delhi still does not keep her in this `IN`, until some order uses uid `3`. Two orders for one user still print the name once.
:::

2. Why does `EXISTS` with `amount > 50` keep only Asha? Why is Rahul's NULL amount unknown?

:::answer
**Answer:** `EXISTS` keeps only Asha, because her amount `100` makes `100 > 50` true. Rahul's NULL amount is not treated as greater than `50`, because the comparison is unknown.

1. `EXISTS` is true when the inner query returns at least one row. The inner condition here is a matching `uid` and `amount > 50`.
2. Asha has two orders, `100` and `40`. `100 > 50` is true, so Asha stays.
3. Rahul has one order whose amount is NULL. NULL is unknown, not zero. `NULL > 50` is unknown, not true. There is no true inner row, so Rahul drops.
4. Neha has no order. The inner query is empty, and `EXISTS` is false.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 100), (11, 1, 40), (12, 2, NULL);
SELECT name
FROM usr u
WHERE EXISTS (
  SELECT 1 FROM ord o WHERE o.uid = u.id AND o.amount > 50
)
ORDER BY name;
```

**Expected output**

```output
name
Asha
```

**Edges:** An empty `ord` returns no name. An amount of `50` does not pass `> 50`. An amount of `0` does not either. A second amount of `80` for Rahul would add him to the result, even with the NULL row still there. `NOT EXISTS` is the reverse: Neha and, in this sample, Rahul would stay.
:::

3. Why is there no data row from `city NOT IN (SELECT city FROM usr)`? Why does the header still appear?

:::answer
**Answer:** `city NOT IN (SELECT city FROM usr)` returns no data row. The header `name` still appears because the query ran, and a zero-row result still prints the column name. Once NULL is in the list, `NOT IN` is never true. Mumbai stays hidden too.

1. The inner list is Delhi, Pune, and NULL. NULL is unknown. `x <> NULL` is not true.
2. `NOT IN` is true only when the difference from every list value is true. One unknown stops the whole test from staying true. `WHERE` keeps only true rows, so the first query is only the header `name`.
3. In this table Delhi and Pune are already in the list, so those rows would drop even with no NULL. The real poison shows in the next test. Mumbai in `want` is not one of the known cities, and the second query still does not return it, because NULL is still in the inner list.
4. The third query removes NULL from the inner list. Mumbai then remains. The header prints because SQLite writes the column name even for zero rows. That is not an error.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT, city TEXT);
INSERT INTO usr VALUES (1, 'Asha', 'Delhi'), (2, 'Rahul', 'Pune'), (3, 'Neha', NULL);
SELECT name FROM usr WHERE city NOT IN (SELECT city FROM usr);
CREATE TABLE want (city TEXT NOT NULL);
INSERT INTO want VALUES ('Delhi'), ('Mumbai');
SELECT city FROM want WHERE city NOT IN (SELECT city FROM usr);
SELECT city FROM want
WHERE city NOT IN (SELECT city FROM usr WHERE city IS NOT NULL);
```

**Expected output**

```output
name

city

city
Mumbai
```

**Edges:** An empty `usr` makes `NOT IN` compare against an empty list, and both cities in `want` can appear. An inner list that contains only NULL still makes no city true. `IN` is less poisoned by NULL than `NOT IN`, because `IN` looks for one true match. The header still appears when the table is empty.
:::

4. How many times does a correlated subquery run, relative to the outer rows? What can `EXISTS` do at the first true row?

:::answer
**Answer:** A correlated subquery starts once for each outer row. There are three users, so it starts three times. `EXISTS` can stop at the first true inner row. The result is only Asha.

1. Correlated means the inner query uses a column from the outer row. Here that is `o.uid = u.id`. For Asha the uid is `1`, for Rahul `2`, for Neha `3`.
2. There are three outer rows, so the engine starts the inner query three times. That can still be one client trip, and the work repeats with the outer row.
3. Asha's first amount is `100`. `100 > 50` is true. `EXISTS` can stop looking for more rows, so the `40` row is not required for that user.
4. Rahul's amount is NULL, and the comparison is not true. Neha has no row. Both fail. The result is `Asha`.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 100), (11, 1, 40), (12, 2, NULL);
SELECT name
FROM usr u
WHERE EXISTS (
  SELECT 1 FROM ord o WHERE o.uid = u.id AND o.amount > 50
)
ORDER BY name;
```

**Expected output**

```output
name
Asha
```

**Edges:** With zero users, the inner query starts zero times. If one user has a hundred orders, `EXISTS` can stop at the first true row and skip the rest. Without correlation, the inner query can run once and build a list. `NOT EXISTS` does not stop at the first true row. It needs the whole inner list to fail.
:::

5. Who has depth 0, 1, and 2 in the recursive chain? Why does the walk stop, and what can a cycle do?

:::answer
**Answer:** Depth `0` is Asha, `1` is Rahul, and `2` is Neha. The walk stops because nobody after Neha uses her id as `boss_id`. A cycle can insert the seed again and spin the walk until a depth limit cuts it.

1. A recursive CTE (common table expression) is a named query that builds the next rows from its own result. The anchor is the first select, the one that reads the table directly.
2. The anchor takes `boss_id IS NULL` and gives Asha depth `0`. NULL means this row has no boss.
3. The next part is a join. A join pairs rows when a condition is true. An employee whose `boss_id` equals an id already in the chain gets a depth one higher. Rahul's boss is Asha, depth `1`. Neha's boss is Rahul, depth `2`.
4. Nobody points `boss_id` at Neha's id `3`. No new row is built, so the walk stops. If Asha's boss is Neha and Neha's boss is Asha, those people appear again. SQLite's recursion limit then cuts the walk. Otherwise it keeps spinning.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, boss_id INT);
INSERT INTO emp VALUES (1, 'Asha', NULL), (2, 'Rahul', 1), (3, 'Neha', 2);
WITH RECURSIVE chain(id, name, depth) AS (
  SELECT id, name, 0 FROM emp WHERE boss_id IS NULL
  UNION ALL
  SELECT e.id, e.name, c.depth + 1
  FROM emp e
  JOIN chain c ON e.boss_id = c.id
)
SELECT id, name, depth FROM chain ORDER BY depth, id;
```

**Expected output**

```output
id|name|depth
1|Asha|0
2|Rahul|1
3|Neha|2
```

**Edges:** Two people with no boss produce two rows at depth `0`. An empty table prints only a header. A `boss_id` of `9` with no id `9` never enters the chain. `UNION` removes a duplicate row. `UNION ALL` does not. In a cycle, `ALL` repeats the same people with a higher depth.
:::

6. Why is Delhi's `city_total` 180 and Pune's 80? What do `RANK` and `DENSE_RANK` do on a tie?

:::answer
**Answer:** Delhi's `city_total` is `180`, because `100 + 80`. Pune's is `80`, because Neha has `80` and Kabir's NULL amount does not enter the sum. On a tie, `RANK` skips the next number and `DENSE_RANK` does not. Two scores of `80` are rank `1` and `1`, the next `RANK` is `3`, and `DENSE_RANK` is `2`.

1. A window function does not fold the rows into one line. Each row stays, and the group's figure is printed beside it. `SUM(amount) OVER (PARTITION BY city)` puts the city total on every row.
2. Delhi is Asha `100` plus Rahul `80`, which is `180`. Pune is Neha `80` plus Kabir's NULL. NULL is unknown, not zero. The sum is `80`. Kabir's line shows `80` as well.
3. In the small tie table, Asha and Rahul both have `80`. `RANK` gives both `1` and skips `2`, so Neha is `3`. `DENSE_RANK` does not skip, so Neha is `2`.
4. `ROW_NUMBER` still gives `1` and `2` on a tie. Rank stays equal. The order is `score DESC`, largest score first.

```sql
CREATE TABLE pay (name TEXT, city TEXT, amount INT);
INSERT INTO pay VALUES
  ('Asha', 'Delhi', 100),
  ('Rahul', 'Delhi', 80),
  ('Neha', 'Pune', 80),
  ('Kabir', 'Pune', NULL);
SELECT name, SUM(amount) OVER (PARTITION BY city) AS city_total
FROM pay
ORDER BY name;
CREATE TABLE tie (name TEXT, score INT);
INSERT INTO tie VALUES ('Asha', 80), ('Rahul', 80), ('Neha', 40);
SELECT name, score,
       RANK() OVER (ORDER BY score DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY score DESC) AS dr
FROM tie
ORDER BY rnk, name;
```

**Expected output**

```output
name|city_total
Asha|180
Kabir|80
Neha|80
Rahul|180

name|score|rnk|dr
Asha|80|1|1
Rahul|80|1|1
Neha|40|3|2
```

**Edges:** An empty `pay` prints only a header, with no line of total `0`. A city of only NULL amounts has a NULL `city_total`. Three people on one score make the next `RANK` `4` and the next `DENSE_RANK` `2`. A NULL score sorts last under `DESC`, not in the middle of the tie. A partition with one row shows that same amount as the total.
:::

## Assignment

Write `CityTotal.java`. The first line is `city_total`. The second line is the Delhi total, 100+80. The third line is the Pune total, where NULL is skipped, so the number is 80. The public class and the file name must match. Do not use `System.in`. Run the window SQL yourself and match these numbers.

```text
city_total
180
80
```

## Q&A

:::qa
Why does NOT IN come back empty when the list contains NULL?
---
`NOT IN` compares with `<>` against every value, then joins those tests with `AND`. `<> NULL` is not true. It is unknown. If the list holds even one NULL, a row that differs from the known cities is still unknown. `WHERE` does not keep unknown, so the data rows disappear. The header remains because the query did not fail.

That is not an error. It is a wrong result, and it shows up when some city really is NULL. The repair is to drop NULL on both the outer column and the list, with `IS NOT NULL`. Use `NOT IN` when the list is clean. `NOT EXISTS` avoids this trap, because it does not poison the whole list by comparing a value with NULL.
:::

:::qa
What is the difference between a correlated subquery and a plain subquery?
---
A plain subquery does not look at the outer row. `SELECT uid FROM ord` can run alone. Its list is 1 and 2, and the outer `IN` then uses that list. A correlated subquery uses an outer column, such as `o.uid = u.id`. Without the current user, the inner query has no meaning. Three users means the inner query runs three times, once each.

An optimizer may change the plan. It does not change the meaning of the result. Read it this way: each outer row asks the inner question again. `EXISTS` can stop that question at the first true row. After Asha's 100, the 40 does not need to be read. Rahul has no true row, so the stop never happens and the inner result is empty.
:::

:::qa
What is the interview difference between EXISTS and IN?
---
`IN` is a list of values. `EXISTS` only asks whether any row was found. They sometimes keep the same people, as with a uid list and no extra filter. As soon as the inner `WHERE` adds `amount > 50`, `EXISTS` drops Rahul because `NULL > 50` is unknown. `IN` on that same uid would keep him. The gap is the test, not the tool's name.

`EXISTS` stops at the first match. On a long child table that can cut the work, when an index supports the inner `WHERE`. A NULL inside an `IN` list can bring unknown back. `EXISTS` does not poison a whole list with NULL, because it is not a chain of equality tests. On a nullable column, `NOT EXISTS` is usually safer than `NOT IN`.
:::

:::qa
What is the difference between a CTE and a subquery in FROM?
---
Both build an inner result. `FROM (SELECT ...) AS per` puts that result in the middle. `WITH totals AS (...)` gives the same kind of result a name at the top. When you read the query once, the CTE is clearer. The result is not stored on disk. A view is stored. If you need the result in two places, you can write the CTE name twice.

Give a derived table an alias. SQLite will also run it with no alias. PostgreSQL will not. The alias is the habit to keep. `UNION ALL` does not drop duplicate rows inside the CTE. A recursive CTE joins itself. It needs a stop, or a cycle can run until the engine's recursion limit.
:::

:::qa
How does a recursive CTE stop?
---
The anchor is the seed. Here that is Asha, at depth 0, because `boss_id` is NULL. The recursive part brings in people whose boss is a row already in the chain. Rahul comes from Asha, at depth 1. Neha comes from Rahul, at depth 2. In the next round nobody has boss id 3. The `JOIN` is empty, so the walk stops. That stop is not a number. It is "no more children".

A `WHERE depth < N` stop is for when you want to cut the depth. In a cycle, children never run out. Without a stop, the query runs to the recursion limit and fails. `ORDER BY` is separate. It lines up the result. It does not stop the walk. The depth order came from `ORDER BY depth, id`.
:::

:::qa
How is a window different from GROUP BY?
---
`GROUP BY city` builds one row per city. The names do not stay on that row unless you also group by them. `SUM() OVER (PARTITION BY city)` keeps every original row and writes the city total beside it. Both Delhi rows show 180. Both Pune rows show 80, because `SUM` skips Kabir's NULL. Four rows are still four rows at the end.

`ROW_NUMBER` never ties. `RANK` gives a tie the same rank and skips the next number. `DENSE_RANK` does not skip. This sample has no tie inside a city, so the three numbers match. Remember the tie in words, because the next data set may repeat an amount. NULL sorts last in this SQLite `DESC`, so Kabir's number is 2.
:::
