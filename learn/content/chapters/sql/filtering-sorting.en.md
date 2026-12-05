---
title: Filtering & Sorting
slug: filtering-sorting
section: sql
description: A dry run of WHERE, AND, OR, NULL, LIKE, ORDER BY, and LIMIT.
tags: [sql, where, like, order-by, null]
---

## Introduction

A `SELECT` without a filter returns the whole table. A real question wants a slice: only Delhi, only veg, only the top two. `WHERE` chooses rows. `ORDER BY` lines them up. `LIMIT` cuts the count. The three jobs are separate. Do not give one the job of another.

This chapter answers five questions. Why is a comparison against NULL unknown? In what order do `AND`, `OR`, and `NOT` run, and how does unknown break them? When do `IN`, `BETWEEN`, `LIKE`, and `IS NULL` drop the wrong row? How do `DISTINCT`, `NULLS LAST`, `LIMIT`, and `OFFSET` cut a result? Why does the engine run `WHERE` before `SELECT`?

The scripts run on SQLite. Ratings and prices are lesson numbers. [SQL CRUD](../sql-crud/) showed `=`. The next chapter, [Aggregation & GROUP BY](../aggregation-groupby/), opens the gap between `WHERE` and `HAVING`.

## 1. WHERE and comparisons

:::company
name: Zomato
hi: Ek system jaise Zomato sirf Delhi ke veg kitchens dikha sakta hai. Yeh Zomato ka filter code nahi hai.
en: A system like Zomato could show only the veg kitchens in Delhi. This is not Zomato's filter code.
:::

:::steps
title: Keep the true rows
subtitle: Like Zomato asking for both Delhi and veg to be true
nodes: 4 rows | AND | id 1
captions: start | both true | kept
pill: ok | one row
step: 1. City | Delhi is true on id 1 and id 2 | focus: 2
step: 2. Veg | Only id 1 is also veg 1 | focus: 2
step: 3. Result | Spice drops out | focus: 2
step: 4. 4 rows | This node is 4 rows. Its role in the picture is start. | focus: 0
step: 5. AND | This node is AND. Its role in the picture is both true. | focus: 1
:::

### 1.1 Operators

:::steps
title: Operators
subtitle: Like a worked trace of Operators
nodes: = | <> | != | <
captions: start | check | result | edge
pill: ok | trace
step: 1. = | Order on text is alphabetical, so do not store numbers as text or can look larger than . | focus: 0
step: 2. <> | False and unknown both fall away. | focus: 1
step: 3. != | The sample table holds Anand in Delhi with rating 5 and veg 1, Spice in Delhi with rating 3 and veg 0, Coast in Pune with rating NULL and veg 1, and Anand in Pune with rating 4 and veg 1. | focus: 2
step: 4. < | Spice is in Delhi but veg is 0. | focus: 3
:::

`=` means equal. `<>` and `!=` both mean not equal. `<`, `>`, `<=`, and `>=` are order. Order on text is alphabetical, so do not store numbers as text or `'9'` can look larger than `'10'`. `WHERE` keeps only true rows. False and unknown both fall away.

The sample table `place` holds Anand in Delhi with rating 5 and veg 1, Spice in Delhi with rating 3 and veg 0, Coast in Pune with rating NULL and veg 1, and Anand in Pune with rating 4 and veg 1. `city = 'Delhi' AND veg = 1` is only the first row. Spice is in Delhi but veg is 0. Coast is veg but the city is Pune.

### 1.2 Unknown comparisons

`rating > 3` is unknown when rating is NULL. Coast does not pass that test, even if you hope "NULL will count as big". `NULL > 3` is not true. `rating = NULL` is not true either. `IS NULL` is a later section.

`OR` makes the whole condition true from one true part. `rating > 3 OR city = 'Pune'` keeps Coast because of the city, even though the rating is unknown. Id 4 has a NULL city but rating 4, so the first part is true. Spice has rating 3 and city Delhi, both parts are false, and the row drops.

```sql
CREATE TABLE place (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  rating INT,
  veg INT NOT NULL
);
INSERT INTO place VALUES
  (1, 'Anand', 'Delhi', 5, 1),
  (2, 'Spice', 'Delhi', 3, 0),
  (3, 'Coast', 'Pune', NULL, 1),
  (4, 'Anand', 'Pune', 4, 1);
SELECT id, name FROM place WHERE city = 'Delhi' AND veg = 1 ORDER BY id;
```

**Expected output**

```output
id|name
1|Anand
```

```sql
CREATE TABLE place (id INT PRIMARY KEY, city TEXT, rating INT, veg INT);
INSERT INTO place VALUES (1,'Delhi',5,1),(2,'Delhi',3,0),(3,'Pune',NULL,1),(4,NULL,4,1);
SELECT id FROM place WHERE rating > 3 OR city = 'Pune' ORDER BY id;
```

**Expected output**

```output
id
1
3
4
```

```java FilterRows.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class FilterRows {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:FilterRows;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // city = Delhi AND veg = 1, read from H2
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE dish (id INT PRIMARY KEY, city VARCHAR(20), veg INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO dish (id, city, veg) VALUES (?, ?, ?)")) {
                int[][] veg = {{1, 1}, {2, 0}, {3, 1}, {4, 1}};
                String[] city = {"Delhi", "Delhi", "Pune", "Pune"};
                for (int i = 0; i < veg.length; i++) {
                    ps.setInt(1, veg[i][0]); ps.setString(2, city[i]); ps.setInt(3, veg[i][1]); ps.executeUpdate();
                }
            }
            System.out.println("id");
            try (PreparedStatement ps = c.prepareStatement("SELECT id FROM dish WHERE city = ? AND veg = ? ORDER BY id")) {
                ps.setString(1, "Delhi");
                ps.setInt(2, 1);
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
id
1
```

## 2. AND, OR, NOT, and three-valued logic

:::company
name: Swiggy
hi: Ek system jaise Swiggy ek kitchen ko tab chune jab veg true ho aur band ka flag false ho. Yeh Swiggy ka search code nahi hai.
en: A system like Swiggy could keep a kitchen only when veg is true and the closed flag is false. This is not Swiggy's search code.
:::

:::steps
title: Unknown is not false
subtitle: Like Swiggy refusing to treat an unknown rating as true
nodes: true | unknown | false
captions: keep | drop | drop
pill: warn | 3 values
step: 1. AND | Both must be true. Unknown drops the line | focus: 0
step: 2. OR | One true is enough. Unknown depends on the other side | focus: 0
step: 3. NOT | NOT unknown is still unknown | focus: 1
step: 4. false | This node is false. Its role in the picture is drop. | focus: 2
:::

### 2.1 Precedence

:::steps
title: Precedence
subtitle: Like a worked trace of Precedence
nodes: AND | OR | means | NOT
captions: start | check | result | edge
pill: ok | trace
step: 1. AND | binds before , the way multiplication binds before addition. | focus: 0
step: 2. OR | Without brackets, the reading in your head is often the other one. | focus: 1
step: 3. means | keeps rows where veg is not 1. | focus: 2
step: 4. NOT | In this sample that is only id 2. | focus: 3
:::

`AND` binds before `OR`, the way multiplication binds before addition. `city = 'Delhi' OR city = 'Pune' AND veg = 1` means `city = 'Delhi' OR (city = 'Pune' AND veg = 1)`. Without brackets, the reading in your head is often the other one. Write brackets. `NOT` binds first. `NOT veg = 1` keeps rows where veg is not 1. In this sample that is only id 2.

`NOT` of NULL stays unknown. If veg were NULL, `NOT veg = 1` would not keep that row, because the result is unknown. People think NOT means "everyone else". NULL is not part of everyone else. Catch it with `IS NULL` on its own.

### 2.2 The truth table

SQLite shows true as `1`, false as `0`, and unknown as `NULL`. `1 AND NULL` is NULL. `0 AND NULL` is 0, because false AND anything is false, without looking at the other side. `1 OR NULL` is 1, because true OR anything is true. `0 OR NULL` is NULL, because false OR unknown is still unknown. `WHERE` does not keep a NULL predicate. So `OR` sometimes saves you from NULL, and `AND` drops you because of NULL.

```sql
SELECT (1 AND NULL) AS a, (0 AND NULL) AS b, (1 OR NULL) AS c, (0 OR NULL) AS d;
```

**Expected output**

```output
a|b|c|d
NULL|0|1|NULL
```

```sql
CREATE TABLE place (id INT PRIMARY KEY, city TEXT, rating INT, veg INT);
INSERT INTO place VALUES (1,'Delhi',5,1),(2,'Delhi',3,0),(3,'Pune',NULL,1),(4,NULL,4,1);
SELECT id FROM place WHERE NOT veg = 1 ORDER BY id;
SELECT id FROM place WHERE rating = NULL OR rating > 3 ORDER BY id;
```

**Expected output**

```output
id
2

id
1
4
```

In the second query `rating = NULL` is never true. The rows that remain came only from `rating > 3`. Coast (id 3) has a NULL rating, so `>` is unknown and `=` is unknown. Together they are still unknown. The row drops. That is why you cannot catch NULL with `= NULL` in one side of `OR`. You have to write `rating IS NULL OR rating > 3`.

## 3. IN, BETWEEN, LIKE, and IS NULL

:::company
name: Myntra
hi: Ek system jaise Myntra ek size range aur ek naam ke prefix se sku chun sakta hai. Yeh Myntra ka catalog search nahi hai.
en: A system like Myntra could pick a sku by a size range and a name prefix. This is not Myntra's catalog search.
:::

:::steps
title: Four filters
subtitle: Like Myntra keeping a range, a list, a prefix, and unknown apart
nodes: IN | BETWEEN | LIKE | IS NULL
captions: list | range | pattern | unknown
pill: ok | named tests
step: 1. IN and BETWEEN | A list and a closed range. NULL is outside both | focus: 1
step: 2. LIKE | A% is a prefix. %a% matches in the middle | focus: 2
step: 3. IS NULL | Only unknown, not an equality test | focus: 3
step: 4. IN | This node is IN. Its role in the picture is list. | focus: 0
:::

### 3.1 Lists and ranges

:::steps
title: Lists and ranges
subtitle: Like a worked trace of Lists and ranges
nodes: city IN ('Delhi','Pune') | IN | NOT IN | rating BETWEEN 4 AND 5
captions: start | check | result | edge
pill: ok | trace
step: 1. city IN ('Delhi','Pune') | means either of those two. | focus: 0
step: 2. IN | An empty list is an error on some engines and a surprise on others. | focus: 1
step: 3. NOT IN | can empty a whole query because of NULL. | focus: 2
step: 4. rating BETWEEN 4 AND 5 | That trap is in the subquery chapter. | focus: 3
:::

`city IN ('Delhi','Pune')` means either of those two. An empty `IN` list is an error on some engines and a surprise on others. `NOT IN` can empty a whole query because of NULL. That trap is in the subquery chapter. The list here has no NULL. `rating BETWEEN 4 AND 5` means `rating >= 4 AND rating <= 5`. The range is closed: 4 and 5 are both inside. A NULL rating does not fall inside BETWEEN. Coast is out for that reason. Spice's 3 is out too.

`IN` joins values the way `OR` does. A long list stays readable. An index helps when the column is clean. A subquery inside `IN` belongs to the next chapter.

### 3.2 Patterns and unknown

In `LIKE 'A%'`, `%` means "anything, including empty". `_` is one character. `A%` catches Anand and misses Spice. `%a%` looks for `a` anywhere. SQLite's default `LIKE` ignores ASCII case, so `a%` can also match Anand. Because of that default, an index is often unused. The indexes chapter shows `PRAGMA case_sensitive_like`. A leading `%` (`%ha`) makes an index even less useful, because the start of the value is unknown.

`IS NULL` catches unknown. `IS NOT NULL` catches the rest. `city IS NULL` returns a row only when city really is NULL. The empty string `''` does not pass that test.

```sql
CREATE TABLE place (id INT PRIMARY KEY, name TEXT, city TEXT, rating INT);
INSERT INTO place VALUES (1,'Anand','Delhi',5),(2,'Spice','Delhi',3),(3,'Coast','Pune',NULL),(4,'Anand','Pune',4);
SELECT id FROM place WHERE city IN ('Delhi','Pune') AND rating BETWEEN 4 AND 5 ORDER BY id;
SELECT id, name FROM place WHERE name LIKE 'A%' ORDER BY id;
SELECT id, name FROM place WHERE name LIKE '%a%' ORDER BY id;
```

**Expected output**

```output
id
1
4

id|name
1|Anand
4|Anand

id|name
1|Anand
3|Coast
4|Anand
```

Spice has no `a`, so it is missing from the third list. Coast has an `a`. Both Anand rows come from the prefix.

```sql
CREATE TABLE place (id INT PRIMARY KEY, city TEXT, rating INT);
INSERT INTO place VALUES (1,'Delhi',5),(2,NULL,3),(3,'Pune',NULL);
SELECT id FROM place WHERE city IS NULL;
SELECT id FROM place WHERE rating IS NOT NULL ORDER BY id;
```

**Expected output**

```output
id
2

id
1
2
```

## 4. DISTINCT, ORDER BY, LIMIT, OFFSET

:::company
name: Uber
hi: Ek system jaise Uber cities ki unique list banaye aur sabse unche fare wale do trip dikhaye. Yeh Uber ka trip table nahi hai.
en: A system like Uber could build a unique city list and show the two highest fares. This is not Uber's trip table.
:::

:::steps
title: Sort, then cut
subtitle: Like Uber sorting first and then cutting to two rows
nodes: DISTINCT | ORDER | LIMIT
captions: unique | sequence | cut
pill: ok | top 2
step: 1. DISTINCT | Anand once | focus: 0
step: 2. NULLS LAST | The unknown city goes to the end | focus: 1
step: 3. LIMIT 2 | Only the first two sorted rows | focus: 2
:::

### 4.1 Unique names and NULL order

:::steps
title: Unique names and NULL order
subtitle: Like a worked trace of Unique names and NULL order
nodes: DISTINCT name | ORDER BY name | DISTINCT | SELECT DISTINCT city, name
captions: start | check | result | edge
pill: ok | trace
step: 1. DISTINCT name | collapses two Anand rows into one. | focus: 0
step: 2. ORDER BY name | Without an order, distinct does not promise an order. | focus: 1
step: 3. DISTINCT | returns Anand, Coast, Spice. | focus: 2
step: 4. SELECT DISTINCT city, name | applies to the whole selected row. | focus: 3
:::

`DISTINCT name` collapses two Anand rows into one. Without an order, distinct does not promise an order. `ORDER BY name` returns Anand, Coast, Spice. `DISTINCT` applies to the whole selected row. `SELECT DISTINCT city, name` keeps two Anand rows apart when the city differs. If you only want a unique name, select only the name, or use `GROUP BY` when you also want a count.

SQLite treats NULL as smaller than every value in `ORDER BY city`, so ASC puts NULL first. `NULLS LAST` sends it to the end. In PostgreSQL you can write `NULLS FIRST` or `NULLS LAST`. The default depends on the engine. Write the order you want. An unseen default will break a test later.

### 4.2 Pages

`ORDER BY rating DESC LIMIT 2` returns the two highest ratings: 5 and 4, id 1 and 4. A NULL rating goes toward the end in this DESC, so it is not in the top 2. When there is a tie, `LIMIT` can cut either tied row unless a second `ORDER BY` column exists. `ORDER BY rating DESC, id` makes the tie stable.

`LIMIT 2 OFFSET 1` skips the first sorted row and takes the next two. In id order the rows are 1, 2, 3, 4. After offset 1 the ids are 2 and 3. A large offset is slow, because the engine still reads the skipped rows. The query optimization chapter shows a keyset (`WHERE id > ?`).

```sql
CREATE TABLE place (id INT PRIMARY KEY, name TEXT, city TEXT, rating INT);
INSERT INTO place VALUES (1,'Anand','Delhi',5),(2,'Spice','Delhi',3),(3,'Coast',NULL,NULL),(4,'Anand','Pune',4);
SELECT DISTINCT name FROM place ORDER BY name;
SELECT id, name, city FROM place ORDER BY city NULLS LAST, id;
SELECT id FROM place ORDER BY rating DESC LIMIT 2;
SELECT id FROM place ORDER BY id LIMIT 2 OFFSET 1;
```

**Expected output**

```output
name
Anand
Coast
Spice

id|name|city
1|Anand|Delhi
2|Spice|Delhi
4|Anand|Pune
3|Coast|NULL

id
1
4

id
2
3
```

```java SortLimit.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class SortLimit {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:SortLimit;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // highest two known ratings. NULL sorts last in this ORDER BY.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE rate (id INT PRIMARY KEY, stars INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO rate (id, stars) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setInt(2, 5); ps.executeUpdate();
                ps.setInt(1, 2); ps.setInt(2, 3); ps.executeUpdate();
                ps.setInt(1, 3); ps.setNull(2, java.sql.Types.INTEGER); ps.executeUpdate();
                ps.setInt(1, 4); ps.setInt(2, 4); ps.executeUpdate();
            }
            System.out.println("id");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT id FROM rate WHERE stars IS NOT NULL ORDER BY stars DESC, id ASC LIMIT 2");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt(1));
            }
        }
    }

}
```

**Expected output**

```output
id
1
4
```

## 5. Logical order of a query

:::company
name: Flipkart
hi: Ek system jaise Flipkart pehle filter kare, phir heading banaye, phir sort kare. Yeh Flipkart ka SQL engine nahi hai.
en: A system like Flipkart could filter first, build the heading second, and sort third. This is not Flipkart's SQL engine.
:::

:::steps
title: Written order is not run order
subtitle: Like Flipkart running WHERE before SELECT
nodes: FROM | WHERE | SELECT | ORDER | LIMIT
captions: rows | keep | headings | sort | cut
pill: ok | logical
step: 1. FROM and WHERE | Rows are chosen. The alias does not exist yet | focus: 1
step: 2. SELECT | Headings and expressions | focus: 2
step: 3. ORDER BY then LIMIT | The cut is last | focus: 4
step: 4. FROM | This node is FROM. Its role in the picture is rows. | focus: 0
step: 5. ORDER | This node is ORDER. Its role in the picture is sort. | focus: 3
:::

### 5.1 The sequence

:::steps
title: The sequence
subtitle: Like a worked trace of The sequence
nodes: FROM | WHERE | GROUP BY | HAVING
captions: start | check | result | edge
pill: ok | trace
step: 1. FROM | The logical order is , , , , , , , . | focus: 0
step: 2. WHERE | This chapter has no group, but the order is the same. | focus: 1
step: 3. GROUP BY | You write the query starting at . | focus: 2
step: 4. HAVING | That is why a alias is often invisible in . | focus: 3
:::

The logical order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`. This chapter has no group, but the order is the same. You write the query starting at `SELECT`. The engine starts at `FROM`. That is why a `SELECT` alias is often invisible in `WHERE`. `ORDER BY` can see the alias, because it comes after `SELECT`. SQLite accepts an alias in `ORDER BY`. `WHERE rupees > 3` can fail when `rupees` is only an `AS` name. Write the real column name in `WHERE`.

`DISTINCT` happens before `ORDER BY`. You build the unique rows, then you sort them. `LIMIT` cuts last. Sort first, then cut. If you think of it backwards you get "any two", not "the highest two".

### 5.2 What the optimizer may change

:::steps
title: What the optimizer may change
subtitle: Like a worked trace of What the optimizer may change
nodes: WHERE | LIMIT | EXPLAIN | = NULL
captions: start | check | result | edge
pill: ok | trace
step: 1. WHERE | Logical order is what the result means. | focus: 0
step: 2. LIMIT | The engine may use an index and do less work inside, as long as the result stays the same. | focus: 1
step: 3. EXPLAIN | You understand as happening before . | focus: 2
step: 4. = NULL | The planner may search instead of scan. | focus: 3
:::

Logical order is what the result means. The engine may use an index and do less work inside, as long as the result stays the same. You understand `WHERE` as happening before `LIMIT`. The planner may search instead of scan. The meaning does not change. The plan does. `EXPLAIN` shows that plan. It is the tool of the indexes chapter and the query optimization chapter.

> Keep this: `WHERE` does not keep unknown. Do not write `= NULL`. `AND` drops a row on unknown when the other side is not true. `LIMIT` cuts after the sort.

## Summary

- **1. WHERE and comparisons.** Order on text is alphabetical, so do not store numbers as text or `'9'` can look larger than `'10'`.
- **2. AND, OR, NOT, and three-valued logic.** `AND` binds before `OR`, the way multiplication binds before addition.
- **3. IN, BETWEEN, LIKE, and IS NULL.** `city IN ('Delhi','Pune')` means either of those two.
- **4. DISTINCT, ORDER BY, LIMIT, OFFSET.** `DISTINCT name` collapses two Anand rows into one.
- **5. Logical order of a query.** The logical order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.
- `WHERE` does not keep unknown. Do not write `= NULL`. `AND` drops a row on unknown when the other side is not true. `LIMIT` cuts after the sort.
## Practice Questions

1. Why is `city = 'Delhi' AND veg = 1` only id 1 in the sample? Why does Spice drop?

:::answer
Start from `city = 'Delhi' AND veg = 1`. The sample table `place` holds Anand in Delhi with rating 5 and veg 1, Spice in Delhi with rating 3 and veg 0, Coast in Pune with rating NULL and veg 1, and Anand in Pune with rating 4 and veg 1. `city = 'Delhi' AND veg = 1` is only the first row. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why does `rating > 3 OR city = 'Pune'` keep Coast when the rating is NULL?

:::answer
Start from `rating > 3 OR city = 'Pune'`. `city IN ('Delhi','Pune')` means either of those two. An empty `IN` list is an error on some engines and a surprise on others. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. What do `1 AND NULL`, `0 AND NULL`, `1 OR NULL`, and `0 OR NULL` return?

:::answer
Start from `1 AND NULL`, `0 AND NULL`, `1 OR NULL`, `0 OR NULL`. Why is a comparison against NULL unknown? In what order do `AND`, `OR`, and `NOT` run, and how does unknown break them? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Is 4 inside `rating BETWEEN 4 AND 5`? Why is a NULL rating outside?

:::answer
Start from `rating BETWEEN 4 AND 5`. `city IN ('Delhi','Pune')` means either of those two. An empty `IN` list is an error on some engines and a surprise on others. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Which of `LIKE 'A%'` and `LIKE '%a%'` has a leading wildcard, and what is the default case rule?

:::answer
Start from `LIKE 'A%'`, `LIKE '%a%'`. In `LIKE 'A%'`, `%` means "anything, including empty". SQLite's default `LIKE` ignores ASCII case, so `a%` can also match Anand. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why does `ORDER BY rating DESC LIMIT 2` return id 1 and 4? Why does the offset query return id 2 and 3?

:::answer
Start from `ORDER BY rating DESC LIMIT 2`. Why is a comparison against NULL unknown? In what order do `AND`, `OR`, and `NOT` run, and how does unknown break them? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `TopRated.java`. Picture four ratings: 5 on id 1, 3 on id 2, unknown on id 3, and 4 on id 4. Do not put unknown in the top list. Print the two biggest ids, 1 then 4. Before that, print a line `kept` and a line `2`. The public class and the file name must match. Run the SQL `LIMIT` query yourself and compare.

```text
kept
2
1
4
```

## Q&A

:::qa
Why does WHERE not treat a NULL comparison as true?
---
SQL keeps three values: true, false, and unknown. If either side of a comparison is NULL, the result is unknown, not true. `WHERE` keeps only true, so the row drops. `rating > 3` does not return a row whose rating is unknown.

`IS NULL` exists for that gap. Writing `= NULL` lets the query run and then stay quietly empty. That is not a syntax error. It is a wrong result, and it stays hidden until a test looks.
:::

:::qa
How do AND and OR combine with unknown?
---
False AND anything is false, even when the other side is unknown. True OR anything is true, even when the other side is unknown. True AND unknown stays unknown. False OR unknown stays unknown. `NOT` of unknown stays unknown.

That is why `OR` sometimes saves a NULL row through the other true condition, the way Coast is saved by `city = 'Pune'`. `AND` drops that same row if the other condition is on rating and the rating is NULL.
:::

:::qa
Why does an index often miss LIKE?
---
A leading `%` hides the start of the value. An index searches from a sorted start. A pattern in the middle or at the end asks for the whole list. SQLite's default `LIKE` ignores case, so `A%` is often still a scan until case-sensitive like is turned on.

A function breaks an index too: `UPPER(name) = 'ASHA'` does not read the stored value of the column. The indexes chapter shows these plans with `EXPLAIN`.
:::

:::qa
What is the difference between DISTINCT and GROUP BY for now?
---
`DISTINCT` removes duplicate selected rows. It does not give you a count. `GROUP BY` builds groups so that `COUNT` or `SUM` can differ per group. A unique name on its own is the smaller `DISTINCT`. "How many rows for each name" is `GROUP BY`.

Add `ORDER BY` after either one when the screen order must be stable. Unique does not mean sorted.
:::

:::qa
Why is a large OFFSET slow?
---
`OFFSET 10000` means build the first ten thousand sorted rows and throw them away. The engine does that work, then gives you the next twenty. The further the page, the more thrown-away work.

A keyset avoids that: "the next twenty with id greater than 10000". An index can jump to that id. It works when the order is a stable key. The optimization chapter runs that query.
:::

:::qa
Why is a SELECT alias missing inside WHERE?
---
In the logical order, `WHERE` comes before `SELECT`. The alias does not exist yet. `ORDER BY` comes after `SELECT`, so SQLite accepts an alias there. In `WHERE`, write the table's column name.

If an expression is long and you also need to filter on it, build the expression in a subquery or a CTE first, and write `WHERE` outside. The next chapter's CTE makes that easier.
:::
