---
title: Aggregation & GROUP BY
slug: aggregation-groupby
section: sql
description: A dry run of COUNT, SUM, AVG, GROUP BY, and HAVING. NULL stays out of the total.
tags: [sql, group-by, having, count, null]
---

## Introduction

A `SELECT` returns one row at a time. Many questions want one number: how many payments, what the total is, what the average is, and what the smallest amount is. Those functions are aggregates. An aggregate folds many rows into one value. `COUNT` counts. `SUM` adds. `AVG` is the average, the known sum divided by the known count. `MIN` is the smallest known value. `MAX` is the largest known value. `GROUP BY` builds that same arithmetic once per city.

This chapter answers five questions. Why are `COUNT(*)`, `COUNT(amount)`, and `COUNT(DISTINCT user_name)` different on one table? Why do `SUM`, `AVG`, `MIN`, and `MAX` skip NULL, and why does dividing 200 by 3 show 66.67 after `ROUND`? How does `GROUP BY city` split Delhi and Pune into separate groups? Why does `WHERE` cut rows before the group, and why does `HAVING` keep groups afterwards? Why does SQLite answer `misuse of aggregate: SUM()` when `SUM` is written in `WHERE`, and which columns may appear in the `SELECT` list?

The scripts run on SQLite. The amounts are lesson numbers. They are not a company ledger. [Filtering & Sorting](../filtering-sorting/) shows the unknown comparison, because `NULL >= 50` drops a row here too. [DBMS Basics](../dbms-basics/) kept NULL apart from zero. [SQL CRUD](../sql-crud/) showed `SELECT`. The next chapter, [Joins](../joins/), lines up two tables. The logical order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.

## 1. COUNT, SUM, AVG, MIN, and MAX

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek din ki payments gin sake aur NULL amount ko total se bahar rakhe.
en: Google Maps counts a day's payments and leave a NULL amount out of the total. In public, a person searches a place and the map draws a route.
:::

:::steps
title: NULL is not zero
subtitle: Like Google Maps leaving a NULL amount out of the sum
nodes: 4 rows | NULL skip | 200
captions: all rows | amount only | sum
pill: warn | NULL skip
step: 1. COUNT star | Four rows, and Rahul is included | focus: 0
step: 2. COUNT amount | Three, and NULL stays out | focus: 1
step: 3. SUM and AVG | The sum is 200, divided by 3 | focus: 2
:::

### 1.1 Three counts

:::steps
title: Three counts
subtitle: Like a worked trace of Three counts
nodes: COUNT | COUNT(*) | COUNT(amount) | amount
captions: start | check | result | edge
pill: ok | trace
step: 1. COUNT | It has three shapes, and the three shapes mean different things. | focus: 0
step: 2. COUNT(*) | The star means the row itself, not one column. | focus: 1
step: 3. COUNT(amount) | The row stays in the count even when amount is NULL. | focus: 2
step: 4. amount | counts only rows where is not NULL. | focus: 3
:::

`COUNT` is an aggregate. It has three shapes, and the three shapes mean different things.

`COUNT(*)` counts every row. The star means the row itself, not one column. The row stays in the count even when amount is NULL. `COUNT(amount)` counts only rows where `amount` is not NULL. NULL is unknown, so that row stays outside this count. `COUNT(DISTINCT user_name)` counts different names. Asha has two rows, but the name is one name, so Asha is counted once.

The lesson table `pay` is this.

| id | user_name | city | amount |
| --- | --- | --- | --- |
| 1 | Asha | Delhi | 100 |
| 2 | Rahul | Delhi | NULL |
| 3 | Asha | Pune | 40 |
| 4 | Neha | Pune | 60 |

Row 1 is Asha, Delhi, 100. It is inside `COUNT(*)`, inside `COUNT(amount)`, and the name Asha enters the distinct list. Row 2 is Rahul, Delhi, NULL. It is inside `COUNT(*)` because the row exists. It is outside `COUNT(amount)` because the amount is unknown. The name Rahul enters the distinct list. Row 3 is Asha, Pune, 40. The amount is known, so both counts include it. The name Asha is already in the distinct list, so distinct does not add it again. Row 4 is Neha, Pune, 60. The amount is known. The name Neha is new.

So `COUNT(*)` is 4. `COUNT(amount)` is 3. `COUNT(DISTINCT user_name)` is 3: Asha, Rahul, and Neha. If a name were NULL, `COUNT(DISTINCT user_name)` would skip that NULL. This sample has no NULL name.

`COUNT(1)` also counts rows, the same way `COUNT(*)` does. The 1 is not a column, so NULL cannot empty it. In an interview the gap that matters is `COUNT(*)` versus `COUNT(column)`. On this table `COUNT(1)` and `COUNT(*)` are both 4.

### 1.2 Sum, average, min, and max

`SUM(amount)` adds the known amounts. NULL does not enter the addition. NULL is not zero. A zero would be added as 0, and `COUNT(amount)` would count that row. Rahul is unknown here, so the addition is only 100 + 40 + 60. The total is 200. NULL has no part in that 200.

`AVG(amount)` is the average. The engine divides the known sum by the known count. The sum is 200. The count is `COUNT(amount)`, which is 3, not 4. 200 / 3 = 66.666..., a long decimal. `ROUND(AVG(amount), 2)` rounds to two decimals, so the output is 66.67. `ROUND` is not an aggregate. It sits on the result of `AVG`. Without `ROUND`, the raw average in the next script is 66.6666666667.

`MIN(amount)` is the smallest known value. The known amounts are 100, 40, and 60. The smallest is 40. NULL is not the smallest number. The engine does not enter NULL in the race for min. `MAX(amount)` is the largest known value. That is 100.

If Rahul's amount were 0, `COUNT(amount)` would be 4, `SUM` would still be 200, and `AVG` would be 200 / 4 = 50. The gap between NULL and zero shows up on the average and on the count. The sum often stays the same, so a `SUM` alone is a weak place to decide that NULL means zero. [DBMS Basics](../dbms-basics/) makes the same point with seats.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES (1,'Asha','Delhi',100),(2,'Rahul','Delhi',NULL),(3,'Asha','Pune',40),(4,'Neha','Pune',60);
SELECT COUNT(*) AS rows, COUNT(amount) AS with_amount, COUNT(DISTINCT user_name) AS users,
       SUM(amount) AS total, ROUND(AVG(amount), 2) AS avg_amount, MIN(amount) AS low, MAX(amount) AS high
FROM pay;
```

**Expected output**

```output
rows|with_amount|users|total|avg_amount|low|high
4|3|3|200|66.67|40|100
```

Integer division is a second trap. `SUM(amount)` and `COUNT(amount)` are integers here. In SQLite, integer divided by integer cuts off the fraction. 200 / 3 along that path becomes 66, not 66.67. `AVG` keeps the fraction. `SUM(amount) * 1.0` turns the sum into a real number, and the division is then 66.6666666667. The first lesson script shows 66.67 because of `ROUND`. For an average in your own code, write `AVG`, or write `* 1.0` before the division. An integer divide leaves the interview answer at 66.

```sql
CREATE TABLE pay (id INT PRIMARY KEY, amount INT);
INSERT INTO pay VALUES (1,100),(2,NULL),(3,40),(4,60);
SELECT SUM(amount)/COUNT(amount) AS int_div, AVG(amount) AS avg_raw, (SUM(amount)*1.0)/COUNT(amount) AS real_div FROM pay;
```

**Expected output**

```output
int_div|avg_raw|real_div
66|66.6666666667|66.6666666667
```

The Java program below reads those three numbers from H2: 4 rows, 3 known amounts, and a total of 200. `COUNT(amount)` skips NULL.

```java PayTotals.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class PayTotals {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:PayTotals;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // four payment rows, one NULL amount
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (id INT PRIMARY KEY, amount INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO pay (id, amount) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setInt(2, 100); ps.executeUpdate();
                ps.setInt(1, 2); ps.setInt(2, 40); ps.executeUpdate();
                ps.setInt(1, 3); ps.setInt(2, 60); ps.executeUpdate();
                ps.setInt(1, 4); ps.setNull(2, java.sql.Types.INTEGER); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT COUNT(*), COUNT(amount), COALESCE(SUM(amount), 0) FROM pay");
                 ResultSet rs = ps.executeQuery()) {
                rs.next();
                System.out.println("rows");
                System.out.println(rs.getInt(1));
                System.out.println("with_amount");
                System.out.println(rs.getInt(2));
                System.out.println("total");
                System.out.println(rs.getInt(3));
            }
        }
    }

}
```

**Expected output**

```output
rows
4
with_amount
3
total
200
```

## 2. GROUP BY

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: har city ka alag total nikaal sake, ek hi lambi list ke bajay.
en: Zomato totals each city on its own instead of one long list. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: One bucket per city
subtitle: Like Zomato building a separate group for Delhi and for Pune
nodes: Delhi | Pune | two sums
captions: 100 | 100 | groups
pill: ok | two groups
step: 1. Delhi | Two rows, paid 1, sum 100 | focus: 0
step: 2. Pune | Two rows, paid 2, sum 100 | focus: 1
step: 1. ORDER BY | Delhi first, then Pune | focus: 0
step: 3. two sums | In "One bucket per city", two sums is the last stop, after Pune. The note "groups" is what you check on this stop: two sums means groups at this moment. | focus: 2
:::

### 2.1 Buckets

:::steps
title: Buckets
subtitle: Like a worked trace of Buckets
nodes: GROUP BY | GROUP BY city | COUNT(*) | COUNT(amount)
captions: start | check | result | edge
pill: ok | trace
step: 1. GROUP BY | A group is a bucket of rows that share a key. | focus: 0
step: 2. GROUP BY city | means one bucket for each distinct city value. | focus: 1
step: 3. COUNT(*) | The aggregate then runs inside each bucket. | focus: 2
step: 4. COUNT(amount) | Without GROUP BY, the whole table is one bucket. | focus: 3
:::

`GROUP BY` splits rows into groups. A group is a bucket of rows that share a key. `GROUP BY city` means one bucket for each distinct city value. The aggregate then runs inside each bucket. Without `GROUP BY`, the whole table is one bucket. Section 1 was that single bucket.

The Delhi bucket, row by row. Asha, 100. The row exists, the amount is known, and 100 enters the sum. Rahul, NULL. The row exists, so `COUNT(*)` grows. The amount is unknown, so `COUNT(amount)` does not grow and `SUM` does not grow. Delhi's arithmetic is `n` 2, `paid` 1, `total` 100.

The Pune bucket, row by row. Asha, 40. The row exists, the amount is known, and 40 enters the sum. Neha, 60. The row exists, the amount is known, and 60 enters the sum. Pune's arithmetic is `n` 2, `paid` 2, `total` 100. 40 + 60 = 100. Both cities total 100, but the paid counts differ. Delhi has one unknown amount. Pune has two known amounts.

Asha is in both cities. `GROUP BY city` does not group by name. Asha's Delhi payment and Asha's Pune payment sit in different buckets. She does not collapse into one row. If `COUNT(DISTINCT user_name)` ran inside a city, Delhi would have two names, Asha and Rahul, and Pune would have two names, Asha and Neha. The first grouped query uses `COUNT(*)`, not a distinct name.

`ORDER BY city` places Delhi before Pune, because D comes before P. Without `ORDER BY`, group order is not a promise. Write the order when the screen must be stable.

### 2.2 Groups the table does not invent

A city that is absent from the table does not become a group. Mumbai has no row, so Mumbai does not appear with `n` 0. `GROUP BY` builds buckets only from rows that exist. A zero for a missing city needs a separate list of cities, then a `LEFT JOIN`. That work belongs to [Joins](../joins/).

If city were NULL, those rows would fall into one bucket. In `WHERE`, `NULL = NULL` is unknown, but `GROUP BY` still treats those NULL cities as one group. This sample has no NULL city. Both names are written text: Delhi and Pune.

More columns in `GROUP BY` means smaller groups. `GROUP BY city, user_name` builds four buckets: Asha-Delhi, Rahul-Delhi, Asha-Pune, and Neha-Pune. One column is a wide group. Two columns are a finer group. Read the question. "Total per city" is one column. "Total per name inside each city" is two columns.

The first result set in the next section is those two lines: Delhi 2, 1, 100 and Pune 2, 2, 100. `WHERE` and `HAVING` are the second and third queries of that same script.

## 3. WHERE before the group, HAVING after

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: hle chhoti payments hata sake, phir city total par HAVING laga sake.
en: Swiggy drops small payments first and then keep city totals with HAVING. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Cut rows, then cut groups
subtitle: Like Swiggy running WHERE before the group
nodes: WHERE | GROUP BY | HAVING
captions: rows | buckets | groups
pill: warn | order
step: 1. WHERE | NULL >= 50 is unknown, so Rahul drops | focus: 0
step: 2. GROUP BY | Delhi's count is left at 1 | focus: 1
step: 3. HAVING | Both city sums are 100 | focus: 2
:::

### 3.1 WHERE drops rows before buckets exist

:::steps
title: WHERE drops rows before buckets exist
subtitle: Like a worked trace of WHERE drops rows before buckets exist
nodes: WHERE | GROUP BY | SUM | WHERE amount >= 50
captions: start | check | result | edge
pill: ok | trace
step: 1. WHERE | A row that drops here never enters a bucket, and its amount never enters a SUM. | focus: 0
step: 2. GROUP BY | The second query is WHERE amount >= 50, then GROUP BY city, then COUNT(*). | focus: 1
step: 3. SUM | Row 1 is Asha, Delhi, 100. | focus: 2
step: 4. WHERE amount >= 50 | Row 2 is Rahul, Delhi, NULL. | focus: 3
:::

`WHERE` is a row filter. It runs before `GROUP BY`. A row that drops here never enters a bucket, and its amount never enters a `SUM`.

The second query is `WHERE amount >= 50`, then `GROUP BY city`, then `COUNT(*)`.

Row 1 is Asha, Delhi, 100. `100 >= 50` is true. The row stays. Row 2 is Rahul, Delhi, NULL. `NULL >= 50` is unknown. [Filtering & Sorting](../filtering-sorting/) states the same rule: `WHERE` keeps only true. Unknown drops. Rahul drops for that reason. This is not a "small amount". It is unknown. Row 3 is Asha, Pune, 40. `40 >= 50` is false. The row drops. Row 4 is Neha, Pune, 60. `60 >= 50` is true. The row stays.

After the filter, two rows remain: Delhi 100, and Pune 60. Groups are now built from those two rows. Delhi's `COUNT(*)` is 1. Pune's `COUNT(*)` is 1. In the first query Delhi was 2, because Rahul was still in the table. `WHERE` removed him before the group, so Delhi's count became 1.

If you picture the group forming first, with Rahul still inside Delhi's `n`, that picture has the order backwards. The engine cuts rows first.

### 3.2 HAVING sees the group sum

`HAVING` is a group filter. It runs after `GROUP BY`. It sees the aggregate of a bucket, not one original row.

The third query has no `WHERE`. All four rows enter groups. Delhi's `SUM(amount)` is 100. Pune's `SUM(amount)` is 100. `HAVING SUM(amount) >= 100` keeps both groups, because both sums equal 100. `>=` includes the equal case. If the condition were `> 100`, both groups would drop, and the result would be empty. `HAVING` is not looking at one row. It is looking at the sum of the group.

`WHERE SUM(amount) >= 100` puts the test in the wrong place. `WHERE` runs when the groups do not exist yet. `SUM` needs a group. On that failing statement SQLite returns the error text `misuse of aggregate: SUM()`. That is an error, not an empty result. The failing line is not in this chapter's success script, because the script has to run. The repair is `HAVING SUM(amount) >= 100`.

Both filters can sit in one query. `WHERE amount >= 50` removes small and unknown rows first. Then `GROUP BY` builds buckets. Then `HAVING` keeps the buckets whose new sum passes. A row that `WHERE` already cut is absent from the sum. `HAVING` cannot see it.

`HAVING` is not only for `SUM`. `HAVING COUNT(*) >= 2` keeps cities that have at least two rows. The rule is the same: a condition on a row belongs in `WHERE`, and a condition on a group belongs in `HAVING`.

```sql
CREATE TABLE pay (id INT PRIMARY KEY, user_name TEXT, city TEXT, amount INT);
INSERT INTO pay VALUES (1,'Asha','Delhi',100),(2,'Rahul','Delhi',NULL),(3,'Asha','Pune',40),(4,'Neha','Pune',60);
SELECT city, COUNT(*) AS n, COUNT(amount) AS paid, SUM(amount) AS total
FROM pay GROUP BY city ORDER BY city;
SELECT city, COUNT(*) AS n FROM pay WHERE amount >= 50 GROUP BY city ORDER BY city;
SELECT city, COUNT(*) AS n, SUM(amount) AS total FROM pay GROUP BY city HAVING SUM(amount) >= 100 ORDER BY city;
```

**Expected output**

```output
city|n|paid|total
Delhi|2|1|100
Pune|2|2|100

city|n
Delhi|1
Pune|1

city|n|total
Delhi|2|100
Pune|2|100
```

The first result set is the buckets from section 2. The second result set is after `WHERE`: Delhi 1, Pune 1. The third result set is after `HAVING`: both cities, because both totals are 100.

The Java program runs that `WHERE` on H2. Delhi's paid count is 1, because 100 stays and NULL is removed.

```java DelhiPaid.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class DelhiPaid {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:DelhiPaid;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // WHERE amount >= 50 drops unknown, so the Delhi paid count is 1
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (id INT PRIMARY KEY, city VARCHAR(20), amount INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO pay (id, city, amount) VALUES (?, ?, ?)")) {
                Object[][] rows = {{1, "Delhi", 100}, {2, "Delhi", null}, {3, "Pune", 40}, {4, "Pune", 60}};
                for (Object[] row : rows) {
                    ps.setInt(1, (int) row[0]);
                    ps.setString(2, (String) row[1]);
                    if (row[2] == null) ps.setNull(3, java.sql.Types.INTEGER);
                    else ps.setInt(3, (int) row[2]);
                    ps.executeUpdate();
                }
            }
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT COUNT(*) FROM pay WHERE city = ? AND amount >= ?")) {
                ps.setString(1, "Delhi");
                ps.setInt(2, 50);
                try (ResultSet rs = ps.executeQuery()) {
                    rs.next();
                    System.out.println("delhi_paid");
                    System.out.println(rs.getInt(1));
                }
            }
        }
    }

}
```

**Expected output**

```output
delhi_paid
1
```

## 4. What the SELECT list may hold

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: har city ki line par sirf city aur uske totals dikha sake, koi random naam nahi.
en: Netflix shows only the city and its totals on each city line, not a random name. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Grouped column or aggregate
subtitle: Like Netflix keeping a random name off the city line
nodes: city | SUM | illegal name
captions: grouped | aggregate | not grouped
pill: bad | one name
step: 1. Allowed | city is in the GROUP BY | focus: 0
step: 2. Allowed | SUM is an aggregate | focus: 1
step: 3. Not allowed | user_name appears twice inside one group | focus: 2
:::

### 4.1 Grouped columns or aggregates

:::steps
title: Grouped columns or aggregates
subtitle: Like a worked trace of Grouped columns or aggregates
nodes: SELECT | GROUP BY | SELECT city, COUNT(*), SUM(a | city
captions: start | check | result | edge
pill: ok | trace
step: 1. SELECT | When GROUP BY is present, the list may hold only columns that appear in GROUP BY, or aggregates. | focus: 0
step: 2. GROUP BY | The other items are functions. | focus: 1
step: 3. SELECT city, COUNT(*), SUM(a | breaks the standard rule. | focus: 2
step: 4. city | is not grouped, and it is not an aggregate. | focus: 3
:::

The `SELECT` list rule is short. When `GROUP BY` is present, the list may hold only columns that appear in `GROUP BY`, or aggregates. `SELECT city, COUNT(*), SUM(amount)` is valid. `city` is grouped. The other items are functions.

`SELECT city, user_name, SUM(amount) FROM pay GROUP BY city` breaks the standard rule. `user_name` is not grouped, and it is not an aggregate. Delhi has two names, Asha and Rahul. Which name should the one result row show? The question has no single answer. PostgreSQL rejects this query. MySQL in `ONLY_FULL_GROUP_BY` mode rejects it too.

SQLite's default will run this query and pick one name from the group. On this insert order that pick can be Asha in both groups, because Asha is the first row of each city. That is not a promise. Another engine will error. Another SQLite plan can return another name. That is why this bad query is not a success script in this chapter. If you need the name, write `GROUP BY city, user_name`. If you do not need the name, remove `user_name` from the `SELECT`.

The line to keep is this: a grouped column, or an aggregate. There is no third option.

### 4.2 Aliases, DISTINCT, and missing groups

An alias is born with `AS`. In `SUM(amount) AS total`, `total` is the name of a heading. The alias is created in `SELECT`. In the logical order, `HAVING` comes before `SELECT`. A portable query writes `HAVING SUM(amount) >= 100`, not the alias. SQLite on this lesson also accepts `HAVING total >= 100` and returns both cities. Another engine may not recognize the alias inside `HAVING`. Repeat the aggregate. `ORDER BY` comes after `SELECT`, so `ORDER BY total` is a normal place for the alias. SQLite accepts the alias there. `WHERE` does not see the alias, and `WHERE` does not see the aggregate either.

`DISTINCT` runs after `SELECT` and before `ORDER BY`. `SELECT DISTINCT` removes duplicate selected rows. It is not a replacement for `GROUP BY`. `GROUP BY` builds buckets so that `COUNT` and `SUM` can differ per bucket. A unique city with no count is the smaller `DISTINCT city`. A total per city is `GROUP BY`.

An empty group is not emitted. If `WHERE` cuts both Delhi rows, Delhi is absent from the result. It does not come back with `SUM` NULL or with 0. `HAVING` cannot restore a city that `WHERE` removed completely. A zero count needs a list of every city first, then a join. `GROUP BY` alone does not produce zero.

`GROUP BY 1` means the first `SELECT` column. It runs, but a change to the `SELECT` list changes what the group means. Write the column name. `GROUP BY city` is the clear spelling.

## 5. Logical order of a grouped query

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: hle rows kaate, phir groups banaye, phir group filter kare.
en: IRCTC cuts rows first, build groups second, and filter groups third. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Written order is not run order
subtitle: Like IRCTC running WHERE before GROUP BY
nodes: FROM | WHERE | GROUP | HAVING | SELECT
captions: rows | keep | buckets | groups | headings
pill: ok | logical
step: 2. FROM and WHERE | Rows are chosen. SUM does not exist yet | focus: 1
step: 4. GROUP BY then HAVING | The bucket comes first, then the group filter | focus: 3
step: 5. SELECT, ORDER BY, LIMIT | Headings, then the sort, then the cut | focus: 4
step: 1. FROM | In "Written order is not run order", FROM is the first stop, before WHERE. The note "rows" is what you check on this stop: FROM means rows at this moment. | focus: 0
step: 3. GROUP | In "Written order is not run order", GROUP sits between WHERE and HAVING. The note "buckets" is what you check on this stop: GROUP means buckets at this moment. | focus: 2
:::

### 5.1 The sequence

:::steps
title: The sequence
subtitle: Like a worked trace of The sequence
nodes: FROM | WHERE | GROUP BY | HAVING
captions: start | check | result | edge
pill: ok | trace
step: 1. FROM | The logical order is FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. | focus: 0
step: 2. WHERE | You write the query starting at SELECT. | focus: 1
step: 3. GROUP BY | That is why inside is a misuse. | focus: 2
step: 4. HAVING | The group does not exist yet. | focus: 3
:::

The logical order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`. You write the query starting at `SELECT`. The meaning starts at `FROM`. That is why `SUM` inside `WHERE` is a misuse. The group does not exist yet.

Read the third query in that order. `FROM pay` gives four rows. There is no `WHERE`, so all four stay. `GROUP BY city` builds two buckets. `HAVING SUM(amount) >= 100` keeps both, because both sums are 100. `SELECT` builds the headings `city`, `n`, and `total`. There is no `DISTINCT`. `ORDER BY city` puts Delhi, then Pune. There is no `LIMIT`.

In the second query, `WHERE amount >= 50` leaves two rows before `GROUP BY`. The buckets are built after that cut, so `n` is 1 and 1. There is no `HAVING`, so every bucket that was built is in the result.

`LIMIT` cuts last. "The one city with the largest total" means `ORDER BY SUM(amount) DESC LIMIT 1`. Groups first, then the sort, then one row. Without `ORDER BY`, `LIMIT 1` can return any group. [Filtering & Sorting](../filtering-sorting/) shows the same `LIMIT` rule without a group. Here the group is built first, and the cut comes after.

### 5.2 How to read a wrong number

:::steps
title: How to read a wrong number
subtitle: Like a worked trace of How to read a wrong number
nodes: COUNT(*) | COUNT(amount) | SUM | WHERE
captions: start | check | result | edge
pill: ok | trace
step: 1. COUNT(*) | When a number looks wrong, do not read the query in the order it was typed. | focus: 0
step: 2. COUNT(amount) | When the two differ, a NULL is in between. | focus: 1
step: 3. SUM | When looks small, check whether cut rows first. | focus: 2
step: 4. WHERE | When looks odd, check whether the division is by 4 or by 3. | focus: 3
:::

When a number looks wrong, do not read the query in the order it was typed. Read it in engine order.

`COUNT(*)` is rows. `COUNT(amount)` is known amounts. When the two differ, a NULL is in between. When `SUM` looks small, check whether `WHERE` cut rows first. When `AVG` looks odd, check whether the division is by 4 or by 3. NULL makes the divisor smaller, because NULL is absent from the count. When an integer divide shows 66, use `AVG` or `* 1.0`.

When a group condition sits in `WHERE`, the error is `misuse of aggregate: SUM()`. Move it to `HAVING`. When `SELECT` holds a column that is neither grouped nor an aggregate, remove it or add it to `GROUP BY`. If SQLite quietly returns one name, that name is still not a promise.

> Keep this: `COUNT(*)` counts rows, and `COUNT(column)` skips NULL. `SUM` and `AVG` do not treat NULL as zero. `WHERE` cuts rows first. `HAVING` cuts groups afterwards. Do not write `SUM` in `WHERE`.

## Summary

- **1. COUNT, SUM, AVG, MIN, and MAX.** It has three shapes, and the three shapes mean different things.
- **2. GROUP BY.** A group is a bucket of rows that share a key.
- **3. WHERE before the group, HAVING after.** A row that drops here never enters a bucket, and its amount never enters a `SUM`.
- **4. What the SELECT list may hold.** When `GROUP BY` is present, the list may hold only columns that appear in `GROUP BY`, or aggregates.
- **5. Logical order of a grouped query.** The logical order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.
- `COUNT(*)` counts rows, and `COUNT(column)` skips NULL. `SUM` and `AVG` do not treat NULL as zero. `WHERE` cuts rows first. `HAVING` cuts groups afterwards. Do not write `SUM` in `WHERE`.
## Practice Questions

1. `pay` has four rows. Why is `COUNT(*)` 4, and why is `COUNT(amount)` 3? Which row makes the gap?

:::answer
**Answer:** `COUNT(*)` is `4` and `COUNT(amount)` is `3`. Rahul's row makes the difference, because his amount is NULL.

1. Four rows are stored: Asha `100`, Rahul NULL, Asha `40`, Neha `60`. `COUNT(*)` counts rows, not a column value. A row with a NULL amount is still a row, so the count is `4`.
2. `COUNT(amount)` counts only rows whose amount is not NULL. Rahul's amount is unknown. NULL means the value is not known. It is not zero. That row stays out of this count, so the result is `3`.
3. On the empty table `empty_pay`, both counts are `0`. There is no row at all, so there is nothing for the NULL skip to remove.
4. `SUM` on the empty table is NULL. The sum of zero rows is not written as `0`. There was no known amount.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT COUNT(*) AS rows, COUNT(amount) AS with_amount FROM pay;
CREATE TABLE empty_pay (id INT PRIMARY KEY, amount INT);
SELECT COUNT(*) AS rows, COUNT(amount) AS with_amount, SUM(amount) AS total FROM empty_pay;
```

**Expected output**

```output
rows|with_amount
4|3

rows|with_amount|total
0|0|NULL
```

**Edges:** A stored amount of `0` is counted by `COUNT(amount)`, because zero is known. Two NULL amounts add `2` to `COUNT(*)` and `0` to `COUNT(amount)`. `COUNT(DISTINCT user_name)` counts Asha once, even with two rows. The primary key `id` keeps every row distinct. A primary key is the column that identifies one row.
:::

2. Why is `SUM(amount)` 200? Why is `AVG` not 50, and why does `ROUND` show 66.67?

:::answer
**Answer:** `SUM(amount)` is `200`. `AVG` is not `50` because the NULL row is not part of the division. `ROUND` prints `66.67`.

1. The known amounts are `100`, `40`, and `60`. `100 + 40 + 60 = 200`. Rahul's NULL amount does not enter the sum. If NULL were zero, the sum would still be `200`, but the count would change.
2. `AVG` divides the known sum by the known count. That count is `COUNT(amount)`, which is `3`, not `4`. `200 / 3` is a long decimal.
3. `ROUND(AVG(amount), 2)` turns that decimal to two places. The result is `66.67`. `50` appears only if `200` is divided by `4`, which pretends the NULL row is a counted amount. That is the wrong question.
4. The second line prints that wrong division as `50`, so the gap is visible. The right rounded average is `66.67` on the first line.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT SUM(amount) AS total, ROUND(AVG(amount), 2) AS rounded
FROM pay;
SELECT ROUND(SUM(amount) * 1.0 / COUNT(*), 2) AS if_null_row_counted FROM pay;
```

**Expected output**

```output
total|rounded
200|66.67

if_null_row_counted
50
```

**Edges:** On an empty table, `SUM` and `AVG` are both NULL. A table of only NULL amounts also makes `AVG` NULL, because there is no number to divide. A stored `0` does not change the sum and does pull the average down. `ROUND` is a separate step from `AVG`.
:::

3. Why is `MIN(amount)` 40 rather than NULL? Why is `MAX` 100?

:::answer
**Answer:** `MIN(amount)` is `40`, not NULL. `MAX(amount)` is `100`.

1. The known amounts are `100`, `40`, and `60`. The smallest known number is `40`. The largest is `100`.
2. Rahul's amount is NULL. NULL is unknown. It is not the smallest number. `MIN` does not enter unknown into the race, so the result is not NULL.
3. `MAX` skips unknown as well. `100` is the largest known value. NULL is not "the largest" either.
4. If Rahul's amount were `0`, `MIN` would become `0`. It is `40` now because zero was never stored.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT MIN(amount) AS low, MAX(amount) AS high FROM pay;
```

**Expected output**

```output
low|high
40|100
```

**Edges:** On an empty table, `MIN` and `MAX` are NULL. With one known amount, `MIN` and `MAX` are that same number. Two NULL rows still leave the minimum NULL. A negative amount, such as `-5`, is smaller than `40` and becomes `MIN`.
:::

4. In the first grouped query Delhi's `n` is 2. Why does Delhi's `n` become 1 after `WHERE amount >= 50`?

:::answer
**Answer:** Delhi's `n` is `2` first. After `WHERE amount >= 50`, Delhi's `n` becomes `1`, because Rahul's NULL amount drops before the group is built.

1. With no filter, Delhi has two rows, Asha and Rahul. Pune has Asha and Neha. `GROUP BY city` builds a separate total for each city. `COUNT(*)` counts those rows, so Delhi is `2` and Pune is `2`.
2. `WHERE` runs before the group. `amount >= 50` is true only for `100` and `60`. `40` is smaller. `NULL >= 50` is unknown, so Rahul drops.
3. The groups are built again from what remains. Delhi now has only Asha's `100`, so `n` is `1`. Pune now has only Neha's `60`, so `n` is `1`.
4. NULL is not zero. A stored zero would also drop, because it is below `50`. Here the reason is the unknown comparison.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, COUNT(*) AS n FROM pay GROUP BY city ORDER BY city;
SELECT city, COUNT(*) AS n FROM pay WHERE amount >= 50 GROUP BY city ORDER BY city;
```

**Expected output**

```output
city|n
Delhi|2
Pune|2

city|n
Delhi|1
Pune|1
```

**Edges:** An empty table returns no group row, only the header. If every amount is below `50`, the second query also prints only a header. Rows with a NULL city form their own NULL group. `HAVING` cuts groups afterward. `WHERE` cuts rows first.
:::

5. Both cities have `SUM` 100. Why does `HAVING SUM(amount) >= 100` keep both?

:::answer
**Answer:** Both cities have `SUM` `100`, so `HAVING SUM(amount) >= 100` keeps Delhi and Pune.

1. Delhi's only known amount is `100`. Rahul's NULL does not enter the sum. Delhi's total is `100`.
2. Pune's amounts are `40` and `60`. `40 + 60 = 100`. Pune's total is also `100`.
3. `GROUP BY` builds the groups first. `HAVING` tests those groups afterward. `100 >= 100` is true for both, so both lines stay.
4. `ORDER BY city` places Delhi before Pune. Equal totals do not drop either city.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, SUM(amount) AS total
FROM pay
GROUP BY city
HAVING SUM(amount) >= 100
ORDER BY city;
```

**Expected output**

```output
city|total
Delhi|100
Pune|100
```

**Edges:** An empty table builds no group, so `HAVING` has nothing to keep. A total of `99` drops that city. `HAVING SUM(amount) > 100` drops both cities in this sample, because `100 > 100` is false. A NULL city is its own group, and its sum is tested on its own.
:::

6. Why is `WHERE SUM(amount) >= 100` absent from the success script? What is the SQLite error text?

:::answer
**Answer:** `WHERE SUM(amount) >= 100` is absent from the success script because SQLite stops with an error. The error text is `misuse of aggregate: SUM()`.

1. `WHERE` runs on one row at a time, before any group exists. `SUM` does not exist until every row of the group has been collected.
2. Asking for a group total inside a row filter is the wrong place. The engine calls that a misuse of the aggregate and abandons the statement. No result table is produced.
3. The test that belongs here is `HAVING`. The query below runs that test on the groups. Delhi `100` and Pune `100` both stay.
4. The failing `WHERE` is not placed in the checked script, because the runner stops at the first error. The message stays in the prose, and the query that runs is the `HAVING` form.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, SUM(amount) AS total
FROM pay
GROUP BY city
HAVING SUM(amount) >= 100
ORDER BY city;
```

**Expected output**

```output
city|total
Delhi|100
Pune|100
```

**Edges:** On an empty table, `HAVING` prints only a header and raises no error. `SUM` in the `SELECT` list is legal. `SUM` in `WHERE` still fails when the table has a single row. `WHERE amount >= 100` is a different question. That one is a row filter, and it runs.
:::

7. Why is `user_name` dangerous in the `SELECT` list beside `GROUP BY city`, even when SQLite shows one name?

:::answer
**Answer:** `user_name` is not a fact of the city group. This run prints `Asha` for both Delhi and Pune, even though Neha is also in Pune. That name is not a promise.

1. `GROUP BY city` folds many rows of one city into one line. Delhi contains Asha and Rahul. Pune contains Asha and Neha.
2. `SUM(amount)` is one number for the group. `user_name` is not one number for the group. One city can hold two names.
3. SQLite does not reject the query. It keeps a name from some row in the group. With this insert order, both lines show `Asha`. Pune's total `100` is right, but `Asha` does not say that Pune contains only Asha.
4. A safe select list uses the `GROUP BY` column or an aggregate such as `SUM`. To keep names, do not leave the name bare. Write `GROUP BY city, user_name`, or drop the name from the query.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, user_name, SUM(amount) AS total
FROM pay
GROUP BY city
ORDER BY city;
```

**Expected output**

```output
city|user_name|total
Delhi|Asha|100
Pune|Asha|100
```

**Edges:** Reverse the insert order, Neha first and Rahul later, and the same query can print `Rahul` and `Neha`. The totals stay the same. An empty table prints only the header. A strict mode rejects this query. Two users with the same name still have their amounts added by `SUM`. The name is not unique. The primary key is `id`, not the name. A primary key is the column that identifies a row.
:::

## Assignment

Write `GroupCity.java`. Picture the four lesson payments: Delhi 100, Delhi unknown, Pune 40, and Pune 60. Print a first line `groups`. Then print `Delhi 2 100`. Then print `Pune 2 100`. The unknown amount must stay out of the sum, and it still counts as a row. The public class name must match the file name. This is plain Java that prints the grouped story. It is not a database engine. Run the third SQL result yourself and compare the `HAVING` arithmetic separately.

```text
groups
Delhi 2 100
Pune 2 100
```

## Q&A

:::qa
What is the difference between COUNT star, COUNT column, and COUNT DISTINCT?
---
`COUNT(*)` counts every row, even when amount is NULL. On this table that number is 4. `COUNT(amount)` counts only a known amount, so Rahul stays out and the number is 3. `COUNT(DISTINCT user_name)` counts different names. Asha is on two rows and still one name, so users is 3.

`COUNT(1)` matches `COUNT(*)` on this table, because 1 is never NULL. The interview gap is the column form. On a column that can be NULL, `COUNT(column)` is smaller than the row count.
:::

:::qa
Why do SUM, AVG, MIN, and MAX refuse to treat NULL as zero?
---
NULL is unknown. Zero is a known value. `SUM` does not bring unknown into the addition, so 100 + 40 + 60 = 200. `AVG` divides that known sum by the known count, 200 / 3. `MIN` is 40, because NULL is not the smallest number. `MAX` is 100.

If you turn unknown into 0, `COUNT(amount)` becomes 4 and the average becomes 50. The sum can stay 200, so the total alone is a weak place to make that decision. Write `COALESCE(amount, 0)` only when the business says unknown means zero.
:::

:::qa
What is the difference between WHERE and HAVING?
---
`WHERE` looks at one row, and it runs before `GROUP BY`. `amount >= 50` drops Rahul because `NULL >= 50` is unknown. Delhi's `COUNT(*)` therefore goes from 2 to 1. A row that drops here is absent from every later `SUM`.

`HAVING` runs after the group exists. `SUM(amount) >= 100` keeps both Delhi and Pune, because both sums are 100. Write a row condition in `WHERE`. Write a group condition in `HAVING`.
:::

:::qa
What error does SQLite return when SUM is written in WHERE?
---
`WHERE SUM(amount) >= 100` fails because `WHERE` runs before groups exist. `SUM` needs a group, and the group has not been built. SQLite's error text is `misuse of aggregate: SUM()`. That text is the aggregate in the wrong clause, not a vague syntax line.

The success script omits that line, because the line does not run. The repaired query is a `SELECT` with `GROUP BY city` and `HAVING SUM(amount) >= 100`. Put the group filter after the group.
:::

:::qa
Why is user_name illegal beside GROUP BY city?
---
One group produces one result row. Delhi contains both Asha and Rahul. `user_name` is not in the `GROUP BY`, and it is not an aggregate. One cell cannot hold two names. Standard SQL rejects the query.

SQLite's default picks one name and runs the query. On this insert that pick can be Asha. That pick is not a promise. If you need the name, add it to `GROUP BY`. If the report only needs the city and the totals, remove the name.
:::

:::qa
Why can SUM not run before WHERE in the logical order?
---
The order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`. `WHERE` chooses rows when the buckets do not exist yet. An aggregate is a number about a bucket. That is why `SUM` is a misuse inside `WHERE` and legal inside `HAVING`.

You write `SELECT` on the first line, so it feels as if the heading is built first. The meaning runs the other way. The alias is also born in `SELECT`, so `WHERE` cannot see it. `ORDER BY` can.
:::

:::qa
Why is AVG 66.67 while integer division is 66?
---
`AVG` divides the known sum 200 by the known count 3. The result is a real number, 66.6666666667. `ROUND(..., 2)` turns it into 66.67. That is `avg_amount` in the first script. NULL is absent from this division, so the divisor is not 4.

`SUM(amount) / COUNT(amount)` is integer division in SQLite, because both sides are integers. 200 / 3 is cut down to 66. When you want an average, write `AVG`, or turn the sum into a real with `* 1.0` before you divide.
:::
