---
title: "Subqueries and CTEs"
slug: subqueries-cte
section: sql
description: "A CTE names an inner query. Learn WITH, correlated subqueries, and the NOT IN NULL trap."
tags: ["sql","cte","with","subquery"]
code: none
---

## Why it matters

Many SQL problems are multi-step questions: first isolate the expensive dishes, or compute each category's average price, and then compare individual rows against that result. Nesting queries inside parentheses works, but deeply nested subqueries quickly become hard to read. A Common Table Expression (`WITH`) gives the inner query a clean name up front so the outer query reads like plain English. In real-world reporting, you will also write correlated subqueries that check one row against its own group, and you must know why `NOT IN` silently returns zero rows whenever a subquery contains `NULL`.

## Definition

A **subquery** is a query nested inside another query, where the inner query produces rows or a single value for the outer query. A **Common Table Expression (CTE)**—written with `WITH`—assigns a temporary name to an inner `SELECT` for the duration of that single statement.

Think of a CTE like a chef's prep bowl on a kitchen counter: you chop the expensive ingredients into a bowl labeled `costly`, cook the final dish from that bowl, and wash the bowl when the dish is served. `costly` is not a stored table. Unlike `CREATE TABLE`, `WITH` persists nothing—the moment the statement finishes, `costly` disappears, so the next statement cannot `SELECT` from it unless it defines it again. PostgreSQL, MySQL 8+, and SQLite all support `WITH`, whereas older MySQL 5.7 does not.

A **correlated subquery** works differently: instead of running once up front, it acts like a teacher checking each student's score against *that student's own class average*. The inner query references a column from the outer row (`d2.category = d.category`), so it conceptually re-evaluates per outer row.

Finally, watch out for the **`NOT IN` `NULL` trap** (also covered in the filtering and sorting chapter). In SQL's three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`), `id NOT IN (1, 4, NULL)` expands to `id != 1 AND id != 4 AND id != NULL`. Matching rows (`1`, `4`) evaluate to `FALSE AND UNKNOWN = FALSE`, whereas non-matching rows evaluate to `TRUE AND UNKNOWN = UNKNOWN`—so no row ever evaluates to `TRUE`, and `NOT IN` returns **zero rows** whenever the subquery yields even a single `NULL`. `NOT EXISTS` avoids this trap because it tests whether a matching row exists rather than comparing against `NULL`.

## Example

### 1. Named CTE with `WITH` (Dialect: SQLite 3; compatible with PostgreSQL, MySQL 8+)

Our 6-row `dish` menu spans three categories. The CTE `costly` filters `price >= 100` first, and the outer query reads from `costly`.

| id | name | category | price |
| --- | --- | --- | --- |
| 1 | dosa | south | 120 |
| 2 | idli | south | 40 |
| 3 | vada | south | 50 |
| 4 | paneer | north | 180 |
| 5 | roti | north | 30 |
| 6 | chai | drink | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL 8+)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'dosa', 'south', 120),
  (2, 'idli', 'south', 40),
  (3, 'vada', 'south', 50),
  (4, 'paneer', 'north', 180),
  (5, 'roti', 'north', 30),
  (6, 'chai', 'drink', 25);
WITH costly AS (
  SELECT id, name, category, price FROM dish WHERE price >= 100
)
SELECT name, category, price FROM costly ORDER BY price DESC, name;
```

**Expected output**

```output
name|category|price
paneer|north|180
dosa|south|120
```

### 2. Correlated subquery: above-average per category (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

For each dish `d`, the inner query computes the average price of `d.category` only. South averages `70` (`(120+40+50)/3`), North averages `105` (`(180+30)/2`), and Drink averages `25`.

| id | name | category | price |
| --- | --- | --- | --- |
| 1 | dosa | south | 120 |
| 2 | idli | south | 40 |
| 3 | vada | south | 50 |
| 4 | paneer | north | 180 |
| 5 | roti | north | 30 |
| 6 | chai | drink | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'dosa', 'south', 120),
  (2, 'idli', 'south', 40),
  (3, 'vada', 'south', 50),
  (4, 'paneer', 'north', 180),
  (5, 'roti', 'north', 30),
  (6, 'chai', 'drink', 25);
SELECT d.name, d.category, d.price
FROM dish d
WHERE d.price > (
  SELECT AVG(d2.price) FROM dish d2 WHERE d2.category = d.category
)
ORDER BY d.category, d.name;
```

**Expected output**

```output
name|category|price
paneer|north|180
dosa|south|120
```

### 3. The `NOT IN` `NULL` trap (Dialect: SQLite 3; same behavior in PostgreSQL and MySQL)

Suppose `featured` tracks promoted `dish_id`s, and one row has `NULL`. Running `NOT IN` returns zero rows even though `idli`, `vada`, and `chai` are not featured.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | paneer | 180 |
| 5 | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE featured (dish_id INTEGER);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40), (3, 'vada', 50), (4, 'paneer', 180), (5, 'chai', 25);
INSERT INTO featured VALUES (1), (4), (NULL);
SELECT name FROM dish WHERE id NOT IN (SELECT dish_id FROM featured);
```

**Expected output**

```output
name
```

### 4. Safe exclusion with `NOT EXISTS` (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

Using a correlated `NOT EXISTS` subquery checks whether a matching `f.dish_id = d.id` row exists. Because `NULL = d.id` is `UNKNOWN`, the `NULL` row never matches and never poisons the result.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | paneer | 180 |
| 5 | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE featured (dish_id INTEGER);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40), (3, 'vada', 50), (4, 'paneer', 180), (5, 'chai', 25);
INSERT INTO featured VALUES (1), (4), (NULL);
SELECT d.name, d.price
FROM dish d
WHERE NOT EXISTS (
  SELECT 1 FROM featured f WHERE f.dish_id = d.id
)
ORDER BY d.id;
```

**Expected output**

```output
name|price
idli|40
vada|50
chai|25
```

## Dry run

In Query 1, `costly` keeps `dosa` (`120`) and `paneer` (`180`), drops the four dishes below `100`, and orders by `price DESC` to print `paneer|north|180` then `dosa|south|120`. Once the semicolon finishes, `costly` ceases to exist.

In Query 2, `chai` has price `25` and its category average is `25`, so `25 > 25` is false and `chai` is excluded. `dosa` (`120 > 70`) and `paneer` (`180 > 105`) pass their respective category averages.

In Query 3, `featured` holds `(1, 4, NULL)`. For `idli` (`id = 2`), SQL evaluates `2 != 1 AND 2 != 4 AND 2 != NULL`, which becomes `TRUE AND TRUE AND UNKNOWN`, yielding `UNKNOWN`. Since `WHERE` only keeps `TRUE`, zero rows are returned. In Query 4, `NOT EXISTS` asks "is there any row in `featured` where `f.dish_id = 2`?" None of `1`, `4`, or `NULL` equals `2`, so `NOT EXISTS` is `TRUE` and `idli`, `vada`, and `chai` are returned.

## Common mistakes

- Treating a CTE like `costly` as a persistent table that survives into the next statement. It vanishes as soon as the statement completes.
- Using `NOT IN (SELECT ...)` on a nullable column. A single `NULL` in the subquery makes the entire `WHERE` clause return zero rows; prefer `NOT EXISTS` or filter `WHERE col IS NOT NULL` inside the subquery.
- Expecting MySQL 5.7 to parse `WITH`. CTEs require MySQL 8+, PostgreSQL, or SQLite 3.8.3+.
- Referencing a base-table column in the outer query that the CTE's `SELECT` list omitted. The outer query only sees columns projected by the CTE.

## Summary

- **CTE (`WITH`).** Names an inner `SELECT` for one statement so multi-step queries stay readable, then disappears when the statement ends.
- **Correlated subquery.** References an outer column (`d2.category = d.category`) to compare each row against its own group.
- **`NOT IN` `NULL` trap.** Any `NULL` inside `NOT IN (...)` makes `!= NULL` evaluate to `UNKNOWN`, returning zero rows.
- **`NOT EXISTS`.** Safely excludes unmatched rows even when `NULL` values exist in the subquery table.
- **Engines.** PostgreSQL, MySQL 8+, and SQLite all support `WITH`, correlated subqueries, and `NOT EXISTS`; MySQL 5.7 lacks `WITH`.

## Practice

1. Why does `chai` (`25`) not appear in Query 2's correlated subquery output?

:::answer
`chai` is the only row in `drink`, so its category average is `25`. The condition `d.price > AVG(...)` checks `25 > 25`, which is false.
:::

2. Why did Query 3 return zero rows even though `idli`, `vada`, and `chai` are not in `featured`?

:::answer
`featured` contains a `NULL` row. `id NOT IN (1, 4, NULL)` becomes `id != 1 AND id != 4 AND id != NULL`: matching rows (`1`, `4`) evaluate to `FALSE AND UNKNOWN = FALSE`, while non-matching rows (`2`, `3`, `5`) evaluate to `TRUE AND UNKNOWN = UNKNOWN`, so `WHERE` drops all rows.
:::

3. How does `NOT EXISTS` in Query 4 avoid the `NULL` trap?

:::answer
`NOT EXISTS` checks whether any row satisfies `f.dish_id = d.id`. Since `NULL = 2` is `UNKNOWN` (not `TRUE`), the `NULL` row does not match, so `NOT EXISTS` evaluates to `TRUE` for `idli`, `vada`, and `chai`.
:::

4. Can a second `SELECT` statement read from `costly` after Query 1 finishes?

:::answer
No. A `WITH` CTE exists only for the single statement that defines it. To reuse a query across statements, use `CREATE VIEW` or `CREATE TABLE`.
:::

## Interview Q&A

:::qa
What is a subquery, and how does a CTE differ from a nested subquery?
---
A subquery is a query nested inside another query. A CTE (`WITH name AS (...)`) is a named subquery placed at the top of a single statement. It improves readability and lets you reference the same named step multiple times without repeating its SQL, though it disappears once the statement ends.
:::

:::qa
What is a correlated subquery?
---
A correlated subquery references a column from the outer query (such as `WHERE d2.category = d.category`), so its result depends on the current outer row. Unlike a standalone subquery that runs once, a correlated subquery evaluates per outer row (unless the optimizer rewrites it into a join).
:::

:::qa
Why is `NOT IN (SELECT ...)` dangerous when the column can be `NULL`?
---
SQL uses three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`). If the subquery returns even one `NULL`, `x NOT IN (1, NULL)` becomes `x != 1 AND x != NULL`, which is `UNKNOWN`. Because `WHERE` filters out `UNKNOWN`, the query silently returns zero rows. Use `NOT EXISTS` instead.
:::

:::qa
When would you choose `NOT EXISTS` over `LEFT JOIN ... WHERE right.id IS NULL`?
---
Both safely handle `NULL`s and express anti-joins. `NOT EXISTS` is often clearer for intent and stops scanning as soon as it finds the first match, whereas `LEFT JOIN` can duplicate rows if the right side is not unique unless you guard against it.
:::

:::qa
Where do MySQL and Postgres disagree on `WITH`?
---
PostgreSQL has supported `WITH` (including recursive CTEs) for many releases. MySQL added `WITH` in MySQL 8.0, so MySQL 5.7 rejects CTE syntax. SQLite 3.8.3+ supports `WITH` as well.
:::

:::qa
Does a CTE always run faster than a subquery or join?
---
Not automatically. A CTE is primarily a readability and structuring tool. Modern optimizers in PostgreSQL (12+), MySQL 8+, and SQLite can inline non-materialized CTEs into the main execution plan just like a subquery.
:::

### Say this in the interview:

- "A `WITH` CTE names a temporary step for one statement to keep multi-step queries readable, whereas a correlated subquery references the outer row to compare each row against its own group."
- "Never use `NOT IN (subquery)` when the column can contain `NULL`—one `NULL` means matching rows evaluate to `FALSE` and non-matching rows evaluate to `UNKNOWN`, so zero rows pass `WHERE`; use `NOT EXISTS` instead."

## Problems

Read these official pages for `WITH`, subqueries, and `EXISTS` across PostgreSQL, MySQL, and SQLite.

1. [PostgreSQL WITH](https://www.postgresql.org/docs/current/queries-with.html)
2. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
3. [PostgreSQL subqueries](https://www.postgresql.org/docs/current/functions-subquery.html)
4. [MySQL WITH](https://dev.mysql.com/doc/refman/8.4/en/with.html)
5. [MySQL subqueries](https://dev.mysql.com/doc/refman/8.4/en/subqueries.html)
6. [SQLite WITH](https://www.sqlite.org/lang_with.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
