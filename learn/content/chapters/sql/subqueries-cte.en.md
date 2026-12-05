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
name: PhonePe
hi: Ek system jaise PhonePe sirf un users ko rakh sakta hai jinka order id list mein hai. Yeh PhonePe ka payment code nahi hai.
en: A system like PhonePe could keep only the users whose id sits in the order list. This is not PhonePe's payment code.
:::

:::steps
title: IN keeps a match
subtitle: Like PhonePe looking up an id in the order list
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
step: 2. WHERE | Two columns make SQLite raise . | focus: 1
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
name: Razorpay
hi: Ek system jaise Razorpay har user ke liye pooch sakta hai ki koi payment 50 se badi hai. Yeh Razorpay ka live query nahi hai.
en: A system like Razorpay could ask, for each user, whether any payment is above 50. This is not Razorpay's live query.
:::

:::steps
title: Once per outer row
subtitle: Like Razorpay checking a payment for each user
nodes: outer row | inner probe | stop
captions: user | match | first hit
pill: ok | EXISTS
step: 1. Asha | 100 > 50 is true, so stop at the first match | focus: 2
step: 2. Rahul | NULL > 50 is unknown, so there is no row | focus: 1
step: 3. Neha | There is no order, so EXISTS is false | focus: 2
step: 4. outer row | This node is outer row. Its role in the picture is user. | focus: 0
:::

### 2.1 The inner query sees the outer row

:::steps
title: The inner query sees the outer row
subtitle: Like a worked trace of The inner query sees the outer row
nodes: EXISTS | o.uid = u.id | u | u.id
captions: start | check | result | edge
pill: ok | trace
step: 1. EXISTS | A correlated subquery uses a column from the outer row. | focus: 0
step: 2. o.uid = u.id | In the query, points at the outer alias . | focus: 1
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
name: Amazon
hi: Ek system jaise Amazon pehle per-user total bana kar us table ko bahar se padh sakta hai. Yeh Amazon ka order code nahi hai.
en: A system like Amazon could build a per-user total first and then read that result as a table. This is not Amazon's order code.
:::

:::steps
title: Name the inner result
subtitle: Like Amazon reading a total as a table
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
name: LinkedIn
hi: Ek system jaise LinkedIn boss se report tak ki chain depth ke saath bana sakta hai. Yeh LinkedIn ka org chart nahi hai.
en: A system like LinkedIn could walk a boss-to-report chain and keep a depth on each person. This is not LinkedIn's org chart.
:::

:::steps
title: Anchor, then children
subtitle: Like LinkedIn adding depth from a boss to each report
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
name: Netflix
hi: Ek system jaise Netflix har city ke andar rank de sakta hai aur city ka total har row pe rakh sakta hai. Yeh Netflix ka ranking code nahi hai.
en: A system like Netflix could rank rows inside each city and keep the city total on every row. This is not Netflix's ranking code.
:::

:::steps
title: Rank, do not collapse
subtitle: Like Netflix keeping a rank inside each city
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
Start from `IN`. The users are 1 Asha in Delhi, 2 Rahul in Pune, and 3 Neha with a NULL city. The orders are 10 for uid 1 with amount 100, 11 for uid 1 with amount 40, and 12 for uid 2 with amount NULL. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why does `EXISTS` with `amount > 50` keep only Asha? Why is Rahul's NULL amount unknown?

:::answer
Start from `EXISTS`, `amount > 50`. It does not need the second row, the one with 40. The inner query finds no row, so `EXISTS` is false. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why is there no data row from `city NOT IN (SELECT city FROM usr)`? Why does the header still appear?

:::answer
Start from `city NOT IN (SELECT city FROM usr)`. `city NOT IN (SELECT city FROM usr)` means "different from every value in the city list". If any value in that list is NULL, the whole `NOT IN` is unknown or false for every row. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. How many times does a correlated subquery run, relative to the outer rows? What can `EXISTS` do at the first true row?

:::answer
Start from `EXISTS`. A subquery is a `SELECT` nested inside another SQL statement. The outer query is the one on the outside. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Who has depth 0, 1, and 2 in the recursive chain? Why does the walk stop, and what can a cycle do?

:::answer
Start from the sample in the question. A subquery is a `SELECT` nested inside another SQL statement. The outer query is the one on the outside. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is Delhi's `city_total` 180 and Pune's 80? What do `RANK` and `DENSE_RANK` do on a tie?

:::answer
Start from `city_total`, `RANK`, `DENSE_RANK`. A subquery is a `SELECT` nested inside another SQL statement. The outer query is the one on the outside. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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
