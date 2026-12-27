---
title: "Filtering and sorting"
slug: filtering-sorting
section: sql
description: "WHERE keeps the rows that pass, and ORDER BY sets the print order."
tags: ["sql","where","order-by","like"]
code: none
---

## Why it matters

Once a table grows beyond a handful of rows, you need a way to pull out only the rows that match a condition and present them in a predictable order. `WHERE` filters the rows, and `ORDER BY` sorts whatever survives. In a real-world job, you want the list of dishes in one city, cheapest first—not the entire menu. In interviews, you will be asked which rows fail a condition and why `'Dosa'` and `'dosa'` behave differently across database engines.

## Definition

A filter keeps a row only when its condition evaluates to true, and `WHERE` is where you write that condition. `AND` requires both sides to be true, whereas `OR` passes if either side is true. The first query in this chapter uses `AND` to keep a dish only when `city` is `'Chennai'` and `price` is under `50`.

`ORDER BY` sets the display order after filtering. `ORDER BY price, name` sorts by `price` first, and whenever two rows share the same price, it breaks the tie by `name`. You could add `LIMIT` after the sort to trim the result, though this script omits `LIMIT` and prints every matching row.

The second query uses `LIKE` for pattern matching: `LIKE 'd%'` matches any `name` starting with `'d'`, where `%` stands for zero or more characters of any kind. In this SQLite run, `LIKE` is case-insensitive for ASCII letters, so both `'Dosa'` and `'dosa'` match, while `'idli'` does not because it does not start with `'d'`.

Postgres `LIKE` is case-sensitive, so `LIKE 'd%'` returns `'dosa'` and skips `'Dosa'`—you use `ILIKE` in Postgres when you want case-insensitive matching. MySQL follows the column's collation: its default `utf8mb4` collation is case-insensitive (matching both spellings), whereas a binary collation is case-sensitive. Keep in mind that the pipe table under the second script shows the SQLite result, not Postgres.

Plain `=` on text behaves differently again. SQLite compares `=` using a binary comparison by default, so `'Chennai'` does not equal `'chennai'`, and Postgres `=` is also case-sensitive. MySQL `=` follows the column collation, so its default collation treats both spellings as equal—meaning you should never assume a MySQL `=` match will behave the same way in Postgres.

## Example

Below is a 6-row sample `dish` table where one row (`upma`) has a missing (`NULL`) `city`:

| id | name | price | city |
| --- | --- | --- | --- |
| 1 | dosa | 120 | Bengaluru |
| 2 | idli | 40 | Chennai |
| 3 | vada | 30 | Chennai |
| 4 | poha | 45 | Pune |
| 5 | paratha | 90 | Delhi |
| 6 | upma | 55 | NULL |

**Dialect: SQLite** (DDL setup + Query 1: `IN`, `BETWEEN`, `ORDER BY ... DESC`, and `LIMIT`)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  city TEXT
);

INSERT INTO dish (id, name, price, city) VALUES
  (1, 'dosa', 120, 'Bengaluru'),
  (2, 'idli', 40, 'Chennai'),
  (3, 'vada', 30, 'Chennai'),
  (4, 'poha', 45, 'Pune'),
  (5, 'paratha', 90, 'Delhi'),
  (6, 'upma', 55, NULL);

SELECT name, price, city
FROM dish
WHERE city IN ('Chennai', 'Pune') AND price BETWEEN 30 AND 45
ORDER BY price DESC, name
LIMIT 2;
```

**Expected output**

```output
name|price|city
poha|45|Pune
idli|40|Chennai
```

The `dish` rows with their `city` values:

| id | name | city |
| --- | --- | --- |
| 1 | dosa | Bengaluru |
| 2 | idli | Chennai |
| 3 | vada | Chennai |
| 4 | poha | Pune |
| 5 | paratha | Delhi |
| 6 | upma | NULL |

**Dialect: SQLite** (Query 2: `IS NULL` — find rows with a missing `city`; `= NULL` does not work)

```sql
SELECT id, name, price, city
FROM dish
WHERE city IS NULL;
```

**Expected output**

```output
id|name|price|city
6|upma|55|NULL
```

Input `city` values for `DISTINCT`:

| id | city |
| --- | --- |
| 1 | Bengaluru |
| 2 | Chennai |
| 3 | Chennai |
| 4 | Pune |
| 5 | Delhi |
| 6 | NULL |

**Dialect: SQLite** (Query 3: `DISTINCT` — unique non-null cities in alphabetical order)

```sql
SELECT DISTINCT city
FROM dish
WHERE city IS NOT NULL
ORDER BY city;
```

**Expected output**

```output
city
Bengaluru
Chennai
Delhi
Pune
```

Input `dish` rows for the `NOT IN` trap:

| name | city |
| --- | --- |
| dosa | Bengaluru |
| idli | Chennai |
| vada | Chennai |
| poha | Pune |
| paratha | Delhi |
| upma | NULL |

**Dialect: SQLite** (Query 4: `NOT IN` + `NULL` trap — returns 0 rows when `NULL` is in the list)

```sql
SELECT name
FROM dish
WHERE city NOT IN ('Chennai', NULL);
```

**Expected output**

```output
(0 rows)
```

`NOT IN ('Chennai', NULL)` expands to `city != 'Chennai' AND city != NULL`. In SQL, `city != NULL` always evaluates to `UNKNOWN` (never `TRUE`), so the entire condition fails and returns **0 rows**.

## Dry run

1. In Query 1, `city IN ('Chennai', 'Pune')` keeps three rows (`idli`, `vada`, `poha`); `price BETWEEN 30 AND 45` (inclusive) passes all three; `ORDER BY price DESC` orders them 45, 40, 30, and `LIMIT 2` prints only `poha` and `idli`.
2. Query 2 uses `city IS NULL` to return `upma` (`id = 6`); writing `city = NULL` would return 0 rows.
3. Query 3 filters `city IS NOT NULL` and applies `DISTINCT city`, so `'Chennai'` appears once even though two rows have it.
4. Query 4 evaluates `NOT IN ('Chennai', NULL)` as `UNKNOWN` for every row and returns 0 rows.

## Common mistakes

- Writing `WHERE city = NULL`; always use `IS NULL` or `IS NOT NULL` for missing values.
- Forgetting `NULL` inside `NOT IN (subquery)`—if even one `NULL` appears in the list or subquery, `NOT IN` returns **0 rows** (`NOT EXISTS` is safer).
- Treating `BETWEEN 30 AND 45` as exclusive; in SQL `BETWEEN` includes both endpoints (`30` and `45`).
- Using `LIMIT` without `ORDER BY`—without sorting, which rows get cut off is unpredictable.
- Assuming Postgres `LIKE` is case-insensitive like SQLite/MySQL; Postgres `LIKE` is case-sensitive (`ILIKE` is case-insensitive).

## Summary

- **WHERE Operators.** `IN` matches a list, `BETWEEN` checks an inclusive range, and `IS NULL` finds missing values.
- **NOT IN + NULL Trap.** If `NOT IN (...)` contains a `NULL`, the query returns 0 rows because `x != NULL` is `UNKNOWN`.
- **DISTINCT.** Removes duplicate values and returns only unique values.
- **ORDER BY & LIMIT.** `DESC` sorts largest to smallest and `LIMIT` keeps only the top rows.
- **LIKE across Engines.** SQLite ASCII `LIKE` and MySQL's default collation are case-insensitive, while Postgres `LIKE` is case-sensitive (use `ILIKE`).

The next chapter joins multiple tables with `JOIN` and shows how to avoid accidental Cartesian products.

## Practice

1. Why was `vada` (price 30, Chennai) excluded from Query 1's output?

:::answer
`vada` passes both `IN ('Chennai', 'Pune')` and `BETWEEN 30 AND 45`, but `ORDER BY price DESC` puts it third (45, 40, 30), so `LIMIT 2` cuts it off.
:::

2. Why does `SELECT name FROM dish WHERE city NOT IN ('Chennai', NULL);` return 0 rows?

:::answer
SQL evaluates `NOT IN ('Chennai', NULL)` as `city != 'Chennai' AND city != NULL`. Because any comparison `!= NULL` is always `UNKNOWN`, the `WHERE` clause is never `TRUE` and returns 0 rows.
:::

3. When you run `BETWEEN 30 AND 45`, are `30` and `45` included?

:::answer
Yes. SQL `BETWEEN a AND b` is inclusive (`price >= 30 AND price <= 45`), so both `vada` (30) and `poha` (45) are included.
:::

## Interview Q&A

:::qa
Why does `NOT IN` return 0 rows when the list contains `NULL`?
---
`x NOT IN (a, NULL)` means `x != a AND x != NULL`. In SQL three-valued logic, `x != NULL` is always `UNKNOWN`, so the `AND` never evaluates to `TRUE` and the query returns 0 rows. Use `NOT EXISTS` or filter `IS NOT NULL` to avoid this trap.
:::

:::qa
What is the difference between `= NULL` and `IS NULL`?
---
In SQL, `NULL` represents a missing or unknown state rather than a value, so `col = NULL` always evaluates to `UNKNOWN` and returns 0 rows. Always use `IS NULL` or `IS NOT NULL` to test for missing values.
:::

:::qa
What do `BETWEEN`, `IN`, and `DISTINCT` do?
---
`IN` matches a column against a list of values (`city IN ('Chennai', 'Pune')`). `BETWEEN` checks an inclusive range (`price BETWEEN 30 AND 45`). `DISTINCT` removes duplicate rows from the result.
:::

:::qa
How does `LIKE` case-sensitivity differ across SQLite, MySQL, and Postgres?
---
Postgres `LIKE` is case-sensitive (use `ILIKE` for case-insensitive matching). SQLite ASCII `LIKE` is case-insensitive, and MySQL's default `utf8mb4` collation is also case-insensitive.
:::

:::qa
Why should `LIMIT` always be paired with `ORDER BY`?
---
Without `ORDER BY`, a database may return rows in any order, so `LIMIT 2` can return different rows across runs or engines. Always define a deterministic sort order with `ORDER BY` before applying `LIMIT`.
:::

### Say this in the interview:

- "If a `NOT IN` list contains even one `NULL`, the query returns 0 rows because `x != NULL` is `UNKNOWN`—always prefer `NOT EXISTS` or filter `IS NOT NULL`."
- "`BETWEEN` includes both endpoints, `IS NULL` checks for missing values, and `LIMIT` should always be paired with `ORDER BY`."

## Problems

Read these next. They are the official pages for WHERE, ORDER BY, and pattern matching on each engine.

1. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
2. [PostgreSQL pattern matching](https://www.postgresql.org/docs/current/functions-matching.html)
3. [PostgreSQL sorting](https://www.postgresql.org/docs/current/queries-order.html)
4. [MySQL pattern matching](https://dev.mysql.com/doc/refman/8.4/en/pattern-matching.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [SQLite expressions](https://www.sqlite.org/lang_expr.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
