---
title: "Aggregation and GROUP BY"
slug: aggregation-groupby
section: sql
description: "GROUP BY turns two Chennai rows into one total, and HAVING drops the rest."
tags: ["sql","group-by","having","sum"]
code: none
---

## Why it matters

A raw list of individual sales is rarely the final answer—usually you want one summary number per city. `GROUP BY` collapses all rows for each city into a single group, `SUM` adds up the quantities inside each group, and `HAVING` decides which groups to keep after the addition. In a real-world job, you report a daily total per city instead of printing every plate on its own line; in interviews, you are asked why Bengaluru disappeared from the output and whether `WHERE` could have done the same job.

## Definition

An aggregate function computes a single summary value across multiple rows:
- **`COUNT(*)` vs `COUNT(col)`:** `COUNT(*)` counts every row in the group (including `NULL`s), whereas `COUNT(qty)` counts only rows where `qty` is not `NULL`.
- **`AVG(col)` and `SUM(col)`:** Both ignore `NULL` values. As a result, `AVG(qty)` divides the sum by the count of non-null rows, not the total row count.
- **`WHERE` vs `HAVING`:** `WHERE` filters individual rows *before* grouping; `HAVING` filters groups *after* `GROUP BY` and aggregation.
- **`DISTINCT` misuse:** Writing `SELECT DISTINCT` alongside `GROUP BY` is redundant, and `SUM(DISTINCT qty)` drops legitimate duplicate quantities—use `COUNT(DISTINCT col)` only when counting unique items.

**Functional Dependency (`GROUP BY` Primary Key):** Postgres and MySQL (`ONLY_FULL_GROUP_BY` enabled) reject arbitrary ungrouped columns in `SELECT`. **However**, when you `GROUP BY` a table's **primary key** (such as `GROUP BY d.id`), functionally dependent columns from that table (`d.name`, `d.price`) are allowed without being listed in `GROUP BY` or an aggregate.

## Example

Below is a 6-row sample `sale` table where one row (`id = 3`) has `qty = NULL`:

| id | city | dish_name | qty |
| --- | --- | --- | --- |
| 1 | Chennai | dosa | 2 |
| 2 | Chennai | idli | 3 |
| 3 | Chennai | dosa | NULL |
| 4 | Bengaluru | dosa | 4 |
| 5 | Bengaluru | vada | 2 |
| 6 | Pune | poha | 1 |

**Dialect: SQLite** (DDL setup + Query 1: `COUNT(*)` vs `COUNT(qty)` and `AVG(qty)` ignoring `NULL`s)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
CREATE TABLE sale (
  id INTEGER PRIMARY KEY,
  city TEXT NOT NULL,
  dish_name TEXT NOT NULL,
  qty INTEGER
);

INSERT INTO sale VALUES
  (1, 'Chennai', 'dosa', 2),
  (2, 'Chennai', 'idli', 3),
  (3, 'Chennai', 'dosa', NULL),
  (4, 'Bengaluru', 'dosa', 4),
  (5, 'Bengaluru', 'vada', 2),
  (6, 'Pune', 'poha', 1);

SELECT city,
       COUNT(*) AS total_rows,
       COUNT(qty) AS non_null_rows,
       SUM(qty) AS plates,
       ROUND(AVG(qty), 2) AS avg_qty
FROM sale
GROUP BY city
ORDER BY city;
```

**Expected output**

```output
city|total_rows|non_null_rows|plates|avg_qty
Bengaluru|2|2|6|3.0
Chennai|3|2|5|2.5
Pune|1|1|1|1.0
```

Input rows for filtering dosa sales:

| id | city | dish_name | qty |
| --- | --- | --- | --- |
| 1 | Chennai | dosa | 2 |
| 3 | Chennai | dosa | NULL |
| 4 | Bengaluru | dosa | 4 |

**Dialect: SQLite** (Query 2: `WHERE` filters before grouping, `HAVING` filters after grouping)

```sql
SELECT city, SUM(qty) AS plates
FROM sale
WHERE dish_name = 'dosa'
GROUP BY city
HAVING SUM(qty) >= 2
ORDER BY city;
```

**Expected output**

```output
city|plates
Bengaluru|4
Chennai|2
```

Input `sale` rows for counting unique dishes:

| id | city | dish_name |
| --- | --- | --- |
| 1 | Chennai | dosa |
| 2 | Chennai | idli |
| 3 | Chennai | dosa |
| 4 | Bengaluru | dosa |
| 5 | Bengaluru | vada |
| 6 | Pune | poha |

**Dialect: SQLite** (Query 3: `COUNT(dish_name)` vs `COUNT(DISTINCT dish_name)`)

```sql
SELECT city,
       COUNT(dish_name) AS total_orders,
       COUNT(DISTINCT dish_name) AS unique_dishes
FROM sale
GROUP BY city
ORDER BY city;
```

**Expected output**

```output
city|total_orders|unique_dishes
Bengaluru|2|2
Chennai|3|2
Pune|1|1
```

The `dish` table grouped by its primary key `id`:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

**Dialect: SQLite** (Query 4: `GROUP BY` primary key `d.id` — `d.name` and `d.price` are functionally dependent, valid in Postgres, MySQL, and SQLite)

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);

SELECT d.id, d.name, d.price, COUNT(s.id) AS order_count
FROM dish d
LEFT JOIN sale s ON s.dish_name = d.name
GROUP BY d.id
ORDER BY d.id;
```

**Expected output**

```output
id|name|price|order_count
1|dosa|120|3
2|idli|40|1
```

## Dry run

1. In Query 1, Chennai has 3 rows (`2`, `3`, `NULL`), so `COUNT(*) = 3`, `COUNT(qty) = 2`, `SUM(qty) = 5`, and `AVG(qty)` is `(2 + 3) / 2 = 2.5` (not `5 / 3`). Because `AVG` skips `NULL` values completely, a missing quantity never pulls the average down toward zero.
2. In Query 2, `WHERE dish_name = 'dosa'` filters to dosa rows first (Bengaluru 4, Chennai 2 + NULL), and `HAVING SUM(qty) >= 2` keeps both groups. Notice that `WHERE` runs before any grouping happens, while `HAVING` runs only after `SUM(qty)` is computed for each group.
3. Query 3 shows Chennai has 3 orders (`COUNT(dish_name) = 3`) across only 2 unique dishes (`COUNT(DISTINCT dish_name) = 2`, which are `dosa` and `idli`). Using `SUM(DISTINCT qty)` by mistake would drop legitimate repeat orders that happen to share the same quantity.
4. Query 4 groups by `dish.id`; because `d.name` and `d.price` are functionally dependent on `d.id`, this query is also valid in Postgres and MySQL (`ONLY_FULL_GROUP_BY`). You do not need to list `d.name` or `d.price` in `GROUP BY` when the primary key of that table is already in `GROUP BY`.

## Common mistakes

- Assuming `AVG(qty)` treats `NULL` as `0`—`AVG` ignores `NULL`s and divides only by the non-null count. If you actually want missing quantities to count as zero, you must explicitly wrap the column with `COALESCE(qty, 0)` before averaging.
- Treating `COUNT(*)` and `COUNT(col)` as identical; `COUNT(col)` skips `NULL` values, whereas `COUNT(*)` counts every row in the group regardless of `NULL`s.
- Writing `WHERE SUM(qty) >= 3`; `WHERE` cannot see aggregates, so group filters belong in `HAVING`.
- Misusing `SELECT DISTINCT` with `GROUP BY` or `SUM(DISTINCT qty)` (which silently drops valid duplicate quantities).
- Claiming Postgres rejects every ungrouped column—when you `GROUP BY` a primary key, functionally dependent columns from that table are allowed.

## Summary

- **`COUNT(*)` vs `COUNT(col)`.** `COUNT(*)` counts all rows; `COUNT(col)` skips `NULL` rows.
- **`AVG` & `NULL`.** `AVG(col)` ignores `NULL`s and divides by the non-null count (`(2+3)/2 = 2.5`).
- **`WHERE` vs `HAVING`.** `WHERE` filters rows before grouping; `HAVING` filters groups after aggregation.
- **`DISTINCT` Misuse.** `SELECT DISTINCT` with `GROUP BY` is redundant, and `SUM(DISTINCT col)` drops legitimate duplicate sales.
- **Engines & Functional Dependency.** Postgres and MySQL (`ONLY_FULL_GROUP_BY`) reject arbitrary ungrouped columns, but allow functionally dependent columns when grouping by a primary key.

The next chapter covers normalization (1NF, 2NF, 3NF, BCNF) and update anomalies.

## Practice

1. For Chennai's three rows (`2`, `3`, `NULL`), what do `COUNT(*)`, `COUNT(qty)`, and `AVG(qty)` return?

:::answer
`COUNT(*)` returns `3` (all rows), `COUNT(qty)` returns `2` (skipping `NULL`), and `AVG(qty)` returns `2.5` because `AVG` ignores `NULL` and computes `(2 + 3) / 2`.
:::

2. What is the key difference between `WHERE` and `HAVING`?

:::answer
`WHERE` filters individual rows before `GROUP BY` and cannot reference aggregates. `HAVING` filters aggregated groups after `GROUP BY` (such as `HAVING SUM(qty) >= 2`).
:::

3. Does PostgreSQL reject `SELECT d.id, d.name, COUNT(s.id) FROM dish d LEFT JOIN sale s ON ... GROUP BY d.id;`?

:::answer
No. Because `d.id` is the primary key of `dish`, `d.name` is functionally dependent on `d.id`—so both PostgreSQL and MySQL (`ONLY_FULL_GROUP_BY`) allow it.
:::

## Interview Q&A

:::qa
What is the difference between `COUNT(*)` and `COUNT(column)`?
---
`COUNT(*)` counts every row in the group, even if columns are `NULL`. `COUNT(column)` counts only the rows where that specific column is not `NULL`.
:::

:::qa
How does `AVG(qty)` handle `NULL` values?
---
`AVG` ignores `NULL` values rather than treating them as zero. If a group has `2`, `3`, and `NULL`, `AVG(qty)` computes `(2 + 3) / 2 = 2.5`, not `5 / 3`.
:::

:::qa
How do `WHERE` and `HAVING` work together?
---
First `WHERE` filters raw rows, then `GROUP BY` forms groups from the surviving rows, and finally `HAVING` filters groups based on aggregate results (such as `SUM(qty) >= 2`).
:::

:::qa
Must every non-aggregated `SELECT` column always be listed in `GROUP BY`?
---
For arbitrary columns, yes (in Postgres and MySQL `ONLY_FULL_GROUP_BY`). However, if you `GROUP BY` a table's primary key (such as `GROUP BY d.id`), functionally dependent columns from that table (`d.name`, `d.price`) are allowed without being in `GROUP BY`.
:::

:::qa
Why is using `SELECT DISTINCT` with `GROUP BY` or `SUM(DISTINCT ...)` usually a mistake?
---
`GROUP BY city` already produces one unique row per city, so adding `SELECT DISTINCT` is redundant and signals confusion about how grouping works. Worse, `SUM(DISTINCT qty)` drops valid duplicate quantities (such as two separate orders of 2 plates), producing an undercounted total. Reserve `DISTINCT` inside aggregates for `COUNT(DISTINCT col)` when counting unique items.
:::

### Say this in the interview:

- "`COUNT(*)` counts all rows, whereas `COUNT(col)` and `AVG(col)` ignore `NULL`s."
- "`WHERE` filters rows before grouping, `HAVING` filters groups after aggregation, and grouping by a primary key allows functionally dependent columns in Postgres and MySQL."

## Problems

Read these next. They are the official pages for GROUP BY, aggregates, and HAVING.

1. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
2. [PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
5. [MySQL aggregate functions](https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html)
6. [SQLite aggregate functions](https://www.sqlite.org/lang_aggfunc.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
