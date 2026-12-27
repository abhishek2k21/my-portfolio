---
title: "Query Optimization"
slug: query-optimization
section: sql
description: "Read EXPLAIN and EXPLAIN ANALYZE in PostgreSQL, MySQL, and SQLite, refresh stats with ANALYZE TABLE t, and avoid index-breaking expressions."
tags: ["sql","explain","index","analyze","optimization"]
code: none
---

## Why it matters

A query can return the exact right rows and still bring a production server to its knees. On six rows, a full table scan finishes in microseconds; on ten million rows, that same plan saturates disk I/O and stalls every API request. In real-world engineering, the first move on a slow endpoint is reading `EXPLAIN`, not guessing indexes; in interviews, you will be asked how to read `EXPLAIN` output in PostgreSQL and MySQL, why wrapping an indexed column in a function breaks index usage, and how refreshing planner statistics differs across engines.

## Definition

Think of a query planner like a GPS route chooser: it estimates the cost of each road using table statistics (row counts and value distributions) and picks the cheapest path—either jumping straight to a row via an index or scanning the whole table.

- **Refreshing statistics (`ANALYZE` vs `ANALYZE TABLE t`):** PostgreSQL and SQLite let you run bare `ANALYZE` (or `ANALYZE dish`) to refresh planner statistics. **Bare `ANALYZE` does not run in MySQL**—MySQL requires `ANALYZE TABLE dish;`.
- **Plan vs execution (`EXPLAIN` vs `EXPLAIN ANALYZE`):** `EXPLAIN` shows the *estimated* plan without running the query (or use `EXPLAIN QUERY PLAN` in SQLite). `EXPLAIN ANALYZE` actually executes the query and prints real row counts and timings—supported on `SELECT` and DML (`INSERT`/`UPDATE`/`DELETE`, which you should wrap in `BEGIN ... ROLLBACK`, not arbitrary DDL) in PostgreSQL, and on `SELECT` (plus `TABLE`/`VALUES`) statements only in MySQL 8.0.18+.
- **Reading PostgreSQL `EXPLAIN`:** Look at the scan node (`Seq Scan` = full table scan; `Index Scan` / `Index Only Scan` = uses index), `cost=startup..total`, and `rows=...`.
- **Reading MySQL `EXPLAIN`:** Look at `type` (`ALL` = full table scan; `const` = primary/unique key lookup; `ref` = non-unique index lookup; `range` = index range), `key` (chosen index), `rows` (estimated rows examined), and `Extra` (`Using index` = covering index; `Using filesort` / `Using temporary` = extra sort/temp work).
- **Avoid `SELECT *` and index-breaking functions:** `SELECT *` pulls unneeded columns across disk and network. Wrapping an indexed column like `LOWER(name) = 'dosa'` skips a plain `name` index unless you create an expression index on `LOWER(name)`.

## Example

Reading `EXPLAIN` / `EXPLAIN QUERY PLAN` first confirms whether the engine chose a full `SCAN` or an index `SEARCH`, so you can pair targeted or expression indexes with narrow column projections.

Queries 1–3 run on this 6-row `dish` table:

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

### 1. Primary key search vs unindexed scan (Dialect: SQLite 3)

```sql
-- Dialect: SQLite 3
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 1;
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE name = 'dosa';
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)

plan
SCAN dish
```

### 2. Why `LOWER(name)` skips a plain `name` index (Dialect: SQLite 3)

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_name ON dish(name);
EXPLAIN QUERY PLAN SELECT price FROM dish WHERE name = 'dosa';
EXPLAIN QUERY PLAN SELECT price FROM dish WHERE LOWER(name) = 'dosa';
```

**Expected output**

```output
plan
SEARCH dish USING INDEX idx_dish_name (name=?)

plan
SCAN dish
```

### 3. Fixing it with an expression index (Dialect: SQLite 3; also supported in PostgreSQL and MySQL 8+)

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (expression indexes also work in PostgreSQL and MySQL 8+)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_lower_name ON dish(LOWER(name));
EXPLAIN QUERY PLAN SELECT name, price FROM dish WHERE LOWER(name) = 'dosa';
```

**Expected output**

```output
plan
SEARCH dish USING INDEX idx_dish_lower_name (<expr>=?)
```

In MySQL 8.0.13+, expression indexes require **double parentheses** around the expression: `CREATE INDEX idx_dish_lower_name ON dish((LOWER(name)));` (single parentheses are a syntax error in MySQL, whereas SQLite and PostgreSQL use single parentheses).

### 4. Reading real `EXPLAIN` output in PostgreSQL and MySQL (Dialects: PostgreSQL, MySQL 8+)

```sql illustrative
-- Dialect: PostgreSQL
ANALYZE dish;
EXPLAIN ANALYZE SELECT name FROM dish WHERE id = 1;
-- Typical output:
-- Index Scan using dish_pkey on dish  (cost=0.15..8.17 rows=1 width=11) (actual time=0.014..0.015 rows=1 loops=1)
--   Index Cond: (id = 1)

-- Dialect: MySQL 8+ (bare ANALYZE fails in MySQL; use ANALYZE TABLE)
ANALYZE TABLE dish;
EXPLAIN SELECT name FROM dish WHERE id = 1;
-- Typical output columns:
-- id | select_type | table | type  | possible_keys | key     | rows | Extra
-- 1  | SIMPLE      | dish  | const | PRIMARY       | PRIMARY | 1    | NULL
```

## Dry run

In Query 1, `WHERE id = 1` hits SQLite's `INTEGER PRIMARY KEY` (`SEARCH ... rowid=?`), while `WHERE name = 'dosa'` has no index and prints `SCAN dish`.

In Query 2, adding `idx_dish_name` turns `WHERE name = 'dosa'` into `SEARCH dish USING INDEX idx_dish_name (name=?)`. However, `WHERE LOWER(name) = 'dosa'` still prints `SCAN dish` because `idx_dish_name` stores raw `name` values, not `LOWER(name)`.

In Query 3, creating `idx_dish_lower_name ON dish(LOWER(name))` matches the expression in `WHERE`, turning the plan back into `SEARCH dish USING INDEX idx_dish_lower_name (<expr>=?)`.

In Section 4, PostgreSQL's `EXPLAIN ANALYZE` shows `Index Scan` with both estimated `cost`/`rows` and `actual time`/`rows=1`, while MySQL's `EXPLAIN` shows `type: const` on `key: PRIMARY` with `rows: 1`.

## Common mistakes

- Running bare `ANALYZE;` in MySQL. MySQL rejects bare `ANALYZE` and requires `ANALYZE TABLE t;`, whereas PostgreSQL and SQLite accept `ANALYZE` or `ANALYZE t;`.
- Confusing `ANALYZE TABLE` / `ANALYZE` (which refreshes planner statistics) with `EXPLAIN ANALYZE` (which executes a query to measure actual runtime).
- Wrapping an indexed column in a function (`LOWER(name)`, `YEAR(created_at)`) and assuming the plain column index still applies.
- Ignoring `type = ALL` in MySQL or `Seq Scan` in PostgreSQL on large tables while blaming network latency instead of reading the plan.

## Summary

- **Read the plan first.** Use `EXPLAIN` (Postgres/MySQL) or `EXPLAIN QUERY PLAN` (SQLite) to verify `Index Scan` / `const` / `SEARCH` vs `Seq Scan` / `ALL` / `SCAN`.
- **Statistics syntax.** PostgreSQL and SQLite accept `ANALYZE` (or `ANALYZE t`); MySQL requires `ANALYZE TABLE t` (bare `ANALYZE` fails in MySQL).
- **`EXPLAIN ANALYZE`.** Executes the query in PostgreSQL (`SELECT` and DML such as `INSERT`/`UPDATE`/`DELETE`, not arbitrary DDL) and MySQL 8.0.18+ (`SELECT`/`TABLE`/`VALUES` only) to show real row counts and timings alongside estimates.
- **Sargable predicates.** Avoid wrapping indexed columns in functions like `LOWER(name)` unless you build a matching expression index (`((LOWER(name)))` in MySQL 8+, `(LOWER(name))` in PostgreSQL/SQLite).
- **Narrow projections.** Replace `SELECT *` with needed columns so you avoid unnecessary I/O and enable covering index scans.

## Practice

1. Why does `EXPLAIN QUERY PLAN SELECT price FROM dish WHERE LOWER(name) = 'dosa'` print `SCAN dish` in Query 2 even though `idx_dish_name` exists?

:::answer
`idx_dish_name` indexes raw `name`, not `LOWER(name)`. Because the predicate transforms the column, the B-tree order of `name` cannot be used, forcing `SCAN dish`.
:::

2. What happens if you run bare `ANALYZE;` in MySQL vs PostgreSQL?

:::answer
PostgreSQL refreshes statistics for all accessible tables. MySQL throws a syntax error because MySQL requires `ANALYZE TABLE table_name;`.
:::

3. In MySQL `EXPLAIN`, which `type` values indicate a fast key lookup vs a full table scan?

:::answer
`const` (single-row primary/unique lookup), `ref` (non-unique index lookup), and `range` (index range scan) are fast; `ALL` means a full table scan.
:::

4. How do `ANALYZE` (or `ANALYZE TABLE t`) and `EXPLAIN ANALYZE` differ?

:::answer
`ANALYZE` / `ANALYZE TABLE t` updates table statistics used by the query planner. `EXPLAIN ANALYZE` runs a specific query and reports its actual execution plan, row counts, and timings.
:::

## Interview Q&A

:::qa
How do you read `EXPLAIN` output in PostgreSQL vs MySQL?
---
In PostgreSQL, check the scan node (`Seq Scan` vs `Index Scan` / `Index Only Scan`), estimated `cost` and `rows`, and with `EXPLAIN ANALYZE`, compare `actual time` and `actual rows`. In MySQL, check `type` (`ALL` vs `const`/`ref`/`range`), `key`, `rows`, and `Extra` (`Using index` for covering, `Using filesort` for extra sorting).
:::

:::qa
Why does bare `ANALYZE` fail in MySQL, and what should you run instead?
---
MySQL's syntax requires the `TABLE` keyword and table name (`ANALYZE TABLE dish;`). Bare `ANALYZE;` only works in engines like PostgreSQL and SQLite.
:::

:::qa
Why does `WHERE LOWER(name) = 'dosa'` skip a regular index on `name`?
---
A B-tree on `name` sorts the raw stored strings. Applying `LOWER()` changes the expression, so the planner cannot look up `'dosa'` directly in that B-tree unless you create an expression index on `LOWER(name)`.
:::

:::qa
Why is `SELECT *` discouraged in production queries?
---
Even when it returns the right rows, `SELECT *` reads and transfers unneeded columns over disk and network, and it prevents covering index scans (`Index Only Scan` / `Using index`) when the index doesn't contain every column.
:::

:::qa
When might a query planner intentionally choose a full table scan over an index?
---
On very small tables or queries that match a large percentage of rows (low selectivity), reading pages sequentially is faster than jumping back and forth between an index and table rows.
:::

:::qa
What is the difference between `EXPLAIN` and `EXPLAIN ANALYZE`?
---
`EXPLAIN` plans the query using statistics without executing it. `EXPLAIN ANALYZE` actually executes the query and reports real timings and row counts—in MySQL 8.0.18+ it works on `SELECT` only, whereas PostgreSQL supports it on DML too (wrap `INSERT`/`UPDATE`/`DELETE` in `BEGIN ... ROLLBACK` in PostgreSQL).
:::

### Say this in the interview:

- "Always read `EXPLAIN` (or `EXPLAIN QUERY PLAN` in SQLite) before adding indexes—check `Seq Scan` vs `Index Scan` in Postgres and `type=ALL` vs `const`/`ref` in MySQL."
- "Wrapping an indexed column in `LOWER(name)` skips a plain B-tree index unless you create an expression index (`(LOWER(name))` in Postgres/SQLite, `((LOWER(name)))` with double parentheses in MySQL 8+)."
- "MySQL uses `ANALYZE TABLE t` (bare `ANALYZE` fails), and MySQL 8+ `EXPLAIN ANALYZE` runs on `SELECT` queries only."

## Problems

Read these official pages for `EXPLAIN`, `ANALYZE`, and index optimization across PostgreSQL, MySQL, and SQLite.

1. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
2. [PostgreSQL ANALYZE](https://www.postgresql.org/docs/current/sql-analyze.html)
3. [PostgreSQL expression indexes](https://www.postgresql.org/docs/current/indexes-expressional.html)
4. [MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
5. [MySQL ANALYZE TABLE](https://dev.mysql.com/doc/refman/8.4/en/analyze-table.html)
6. [SQLite query plan](https://www.sqlite.org/eqp.html)
7. [SQLite query planner](https://www.sqlite.org/queryplanner.html)
