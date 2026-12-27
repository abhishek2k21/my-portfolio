---
title: "Views and Procedures"
slug: views-stored-procedures
section: sql
description: "Regular views vs materialized views, plus real CREATE PROCEDURE syntax in MySQL and PostgreSQL."
tags: ["sql","view","materialized-view","procedure"]
code: none
---

## Why it matters

Repeating the same `price >= 100` filter or multi-table aggregation across dozens of queries invites bugs—sooner or later someone types `80` instead of `100`. A **view** gives that `SELECT` a reusable name, while a **materialized view** caches heavy query results on disk for fast reads. Meanwhile, **stored procedures** package multi-step write logic inside the database engine. In interviews, you will be asked how a regular view differs from a materialized view and how `CREATE PROCEDURE` syntax differs between MySQL and PostgreSQL.

## Definition

Think of a **regular view** (`CREATE VIEW`) like a clean window looking onto a busy street: it stores no cars of its own—every time you look through it, you see live traffic. Whenever you query a regular view, the engine runs the underlying `SELECT`, so updates to the base table appear immediately.

Think of a **materialized view** (`CREATE MATERIALIZED VIEW` in PostgreSQL) like a photograph of that street: it actually stores the computed rows on disk so expensive joins and aggregations read instantaneously. The trade-off is staleness—the snapshot does not reflect new base-table writes until you run `REFRESH MATERIALIZED VIEW`. (MySQL and SQLite do not have native `CREATE MATERIALIZED VIEW`; teams simulate them with summary tables or triggers.)

A **stored procedure** is a named block of SQL statements saved in the database so callers can execute multi-step logic in one round trip. Atomicity differs by engine: in **MySQL**, with autocommit enabled, each statement inside a procedure commits individually, so a later failure leaves earlier writes committed (partial commit) unless you wrap them in `START TRANSACTION` / `COMMIT` with a `ROLLBACK` handler. In **PostgreSQL**, a `CALL` runs inside a single outer transaction by default, so an unhandled error rolls back the entire call atomically (unless the procedure itself issues `COMMIT` mid-way). SQLite has no `CREATE PROCEDURE` support, so our runnable SQLite examples cover views, while the procedure and materialized view blocks below are marked illustrative with their exact dialects:

- **MySQL:** Uses `DELIMITER //`, `CREATE PROCEDURE name(IN ..., OUT ...)`, `BEGIN ... END`, and `CALL name(...)`.
- **PostgreSQL:** Uses `CREATE PROCEDURE name(...) LANGUAGE plpgsql AS $$ BEGIN ... END; $$;` and `CALL name(...)` (supported since PostgreSQL 11; older code often uses `CREATE FUNCTION ... RETURNS ...` called via `SELECT`).

## Example

Using a regular `VIEW` keeps lightweight filters and column hiding in one place, a `MATERIALIZED VIEW` (PostgreSQL) caches heavy dashboard aggregates on disk, and a stored procedure packages multi-step writes inside the database (wrapped in an explicit transaction when atomicity is needed).

Queries 1–3 run on this 6-row `dish` table:

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

### 1. Creating and querying a view (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE VIEW costly AS SELECT name, category, price FROM dish WHERE price >= 100;
SELECT name, category, price FROM costly ORDER BY price DESC;
```

**Expected output**

```output
name|category|price
paneer|north|180
dosa|south|120
```

### 2. Views reflect base-table updates live (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

Lowering `dosa` to `90` and raising `vada` to `110` immediately changes what `costly` returns without recreating the view.

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE VIEW costly AS SELECT name, price FROM dish WHERE price >= 100;
UPDATE dish SET price = 90 WHERE name = 'dosa';
UPDATE dish SET price = 110 WHERE name = 'vada';
SELECT name, price FROM costly ORDER BY price DESC;
```

**Expected output**

```output
name|price
paneer|180
vada|110
```

### 3. Aggregation view for reporting (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE VIEW cat_summary AS SELECT category, COUNT(*) AS items, AVG(price) AS avg_price FROM dish GROUP BY category;
SELECT category, items, ROUND(avg_price, 1) AS avg_price FROM cat_summary ORDER BY avg_price DESC;
```

**Expected output**

```output
category|items|avg_price
north|2|105
south|3|70
drink|1|25
```

### 4. Materialized view (Dialect: PostgreSQL)

```sql illustrative
-- Dialect: PostgreSQL (not supported in SQLite or MySQL)
CREATE MATERIALIZED VIEW mv_cat_summary AS
SELECT category, COUNT(*) AS items, AVG(price) AS avg_price
FROM dish
GROUP BY category;

-- After inserting or updating dishes, refresh the stored snapshot:
REFRESH MATERIALIZED VIEW mv_cat_summary;
```

### 5. Stored procedures in MySQL and PostgreSQL (Dialects: MySQL 8+ and PostgreSQL 11+)

```sql illustrative
-- Dialect: MySQL 8+
DELIMITER //
CREATE PROCEDURE raise_price(IN p_category VARCHAR(30), IN p_delta INT)
BEGIN
  UPDATE dish SET price = price + p_delta WHERE category = p_category;
END //
DELIMITER ;
CALL raise_price('south', 10);

-- Dialect: PostgreSQL 11+
CREATE PROCEDURE raise_price(p_category TEXT, p_delta INT)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE dish SET price = price + p_delta WHERE category = p_category;
END;
$$;
CALL raise_price('south', 10);
```

## Dry run

In Query 1, `costly` filters `price >= 100`, keeping `paneer` (`180`) and `dosa` (`120`) and hiding the four cheaper dishes.

In Query 2, `UPDATE dish` changes `dosa` from `120` to `90` and `vada` from `50` to `110`. Reading `costly` immediately returns `paneer|180` and `vada|110`, proving the view stores the query definition rather than a frozen copy of the rows.

In Query 3, `cat_summary` groups the 6 dishes into `north` (`2` items, avg `105`), `south` (`3` items, avg `70`), and `drink` (`1` item, avg `25`). In PostgreSQL, turning `cat_summary` into a `MATERIALIZED VIEW` caches those 3 summary rows on disk until `REFRESH MATERIALIZED VIEW` runs.

## Common mistakes

- Treating a regular view as a cached snapshot. Regular views re-run their `SELECT` on every read; only materialized views store rows on disk.
- Forgetting to run `REFRESH MATERIALIZED VIEW` in PostgreSQL after base-table writes, causing dashboards to serve stale numbers.
- Pasting MySQL `DELIMITER // ... BEGIN ... END //` procedure syntax into PostgreSQL (which uses `LANGUAGE plpgsql AS $$ ... $$`).
- Inserting through a filtered view like `costly` on PostgreSQL or MySQL without `WITH CHECK OPTION`, which can insert rows that vanish from the view itself (on SQLite, views are read-only and not updatable without `INSTEAD OF` triggers). Write directly to the base table.
- Assuming a stored procedure is automatically atomic in MySQL—with autocommit on, earlier statements commit even if a later one fails, so wrap MySQL multi-step writes in `START TRANSACTION` and a `ROLLBACK` handler (whereas a PostgreSQL `CALL` runs in a single transaction and rolls back completely on an unhandled error unless it commits mid-way).

## Summary

- **Regular view (`CREATE VIEW`).** A saved `SELECT` with no stored rows; every read sees live base-table data across SQLite, PostgreSQL, and MySQL.
- **Materialized view.** Stores computed query results on disk (PostgreSQL) for fast reads, requiring `REFRESH MATERIALIZED VIEW` to stay fresh.
- **Column hiding.** Views let you grant `SELECT` on safe columns while hiding sensitive base-table columns.
- **Stored procedures.** Package multi-step SQL inside the engine; MySQL uses `DELIMITER // ... BEGIN ... END`, while PostgreSQL uses `LANGUAGE plpgsql AS $$ ... $$` and `CALL`.
- **SQLite boundary.** SQLite supports `CREATE VIEW` (read-only by default), but has no `CREATE PROCEDURE`, `WITH CHECK OPTION`, or `CREATE MATERIALIZED VIEW` (unlike Postgres).

## Practice

1. In Query 2, why did `vada` appear in `costly` after `UPDATE dish` even though we never ran `ALTER VIEW`?

:::answer
A regular view stores only the `SELECT` query, not a copy of the rows. Updating `vada` to `110` made it satisfy `price >= 100` on the next read of `costly`.
:::

2. When would you switch a reporting view in PostgreSQL to a `MATERIALIZED VIEW`?

:::answer
When the underlying query performs expensive joins or aggregations over large tables and callers can tolerate slightly stale data between `REFRESH MATERIALIZED VIEW` runs.
:::

3. Why does the `CREATE PROCEDURE` example in Section 5 fail if run on SQLite?

:::answer
SQLite is an embedded library and does not implement `CREATE PROCEDURE` or procedural blocks (`plpgsql`/MySQL `DELIMITER`).
:::

4. What happens if you `INSERT` a dish with `price = 30` through the `costly` view?

:::answer
On PostgreSQL or MySQL, `costly` is a simple single-table view and is updatable: unless defined with `WITH CHECK OPTION`, the row lands in `dish` and immediately disappears from `costly` because `30 < 100`. On SQLite, views are not updatable (read-only unless an `INSTEAD OF` trigger is attached) and `WITH CHECK OPTION` is not supported, so the `INSERT` fails. Write directly to the base table instead.
:::

## Interview Q&A

:::qa
What is the difference between a view and a materialized view?
---
A regular view is a saved `SELECT` query that stores no data and always reflects live base-table changes. A materialized view (supported natively in PostgreSQL) stores the query result on disk for fast reads, but must be updated with `REFRESH MATERIALIZED VIEW`.
:::

:::qa
How do views help with security?
---
You can create a view selecting only non-sensitive columns (such as `name` and `price`, omitting `supplier_cost`) and grant `SELECT` on the view while revoking direct access to the base table.
:::

:::qa
How do MySQL and PostgreSQL differ on stored procedure syntax?
---
MySQL changes the statement delimiter (`DELIMITER //`), declares `IN`/`OUT`/`INOUT` parameters, and wraps the body in `BEGIN ... END`. PostgreSQL 11+ uses `CREATE PROCEDURE ... LANGUAGE plpgsql AS $$ BEGIN ... END; $$;`. Both invoke procedures with `CALL`.
:::

:::qa
Can you index a view?
---
You cannot index a standard view in PostgreSQL, MySQL, or SQLite because it stores no rows. In PostgreSQL, you *can* create indexes on a `MATERIALIZED VIEW` because its rows are stored on disk.
:::

:::qa
Why is `cat_summary` in Query 3 not updatable?
---
Views containing `GROUP BY`, `DISTINCT`, aggregates (`COUNT`, `AVG`), or `JOIN`s cannot map an `INSERT`/`UPDATE` back to a single base-table row unambiguously, so engines reject writes through them.
:::

:::qa
What does `REFRESH MATERIALIZED VIEW CONCURRENTLY` do in PostgreSQL?
---
A standard `REFRESH MATERIALIZED VIEW` locks the view against reads while rebuilding. Adding `CONCURRENTLY` (which requires a unique index on the materialized view) lets readers query the old snapshot while PostgreSQL computes and swaps in the new rows.
:::

### Say this in the interview:

- "A regular `VIEW` stores only the `SELECT` query and always shows live data, whereas a PostgreSQL `MATERIALIZED VIEW` stores computed rows on disk and needs `REFRESH MATERIALIZED VIEW`."
- "Stored procedures package multi-step SQL in the engine (`DELIMITER //` in MySQL, `LANGUAGE plpgsql` in PostgreSQL): MySQL commits statement-by-statement under autocommit unless wrapped in `START TRANSACTION` / `ROLLBACK`, whereas a PostgreSQL `CALL` runs in a single transaction with full rollback on error."
- "SQLite views are read-only (no `WITH CHECK OPTION` or `CREATE PROCEDURE`), whereas simple single-table views in PostgreSQL and MySQL are updatable."

## Problems

Read these official pages for views, materialized views, and stored procedures across PostgreSQL, MySQL, and SQLite.

1. [PostgreSQL CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)
2. [PostgreSQL CREATE MATERIALIZED VIEW](https://www.postgresql.org/docs/current/sql-creatematerializedview.html)
3. [PostgreSQL CREATE PROCEDURE](https://www.postgresql.org/docs/current/sql-createprocedure.html)
4. [MySQL CREATE VIEW](https://dev.mysql.com/doc/refman/8.4/en/create-view.html)
5. [MySQL CREATE PROCEDURE](https://dev.mysql.com/doc/refman/8.4/en/create-procedure.html)
6. [SQLite CREATE VIEW](https://www.sqlite.org/lang_createview.html)
