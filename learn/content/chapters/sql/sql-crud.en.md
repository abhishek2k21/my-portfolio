---
title: "SQL CRUD"
slug: sql-crud
section: sql
description: "INSERT adds a row, UPDATE changes one, and DELETE removes one."
tags: ["sql","insert","update","delete"]
code: none
---

## Why it matters

A table that never changes is just a static list you read once. In practice, you constantly add new dishes, update prices, and remove dishes that are no longer served—using `INSERT`, `UPDATE`, and `DELETE`, with `SELECT` to verify what changed. In a real-world job, when a counter updates `idli` from 40 rupees to 50, the very next read must return 50 instead of the stale 40; in interviews, you are often asked what happens when you forget a `WHERE` clause before you are even asked about joins.

## Definition

CRUD stands for the four basic operations on a table's rows: **Create** (`INSERT`), **Read** (`SELECT`), **Update** (`UPDATE`), and **Delete** (`DELETE`). SQL commands are grouped into four categories: **DDL** (Data Definition Language: `CREATE`, `ALTER`, `DROP`, `TRUNCATE` — for table structure), **DML** (Data Manipulation Language: `INSERT`, `UPDATE`, `DELETE`, `SELECT` — for row data), **DCL** (Data Control Language: `GRANT`, `REVOKE` — for permissions), and **TCL** (Transaction Control Language: `COMMIT`, `ROLLBACK` — for transactions). Common data types include integers (`INT`/`INTEGER`), fixed-point decimals (`NUMERIC`/`DECIMAL`), text (`VARCHAR(n)`/`TEXT`), booleans (`BOOLEAN`), and dates/times (`DATE`/`TIMESTAMP`).

**DDL Portability Note:** `id INTEGER PRIMARY KEY` auto-generates `id` values only in **SQLite**. In **PostgreSQL** you must write `id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`, and in **MySQL** you must write `id INT AUTO_INCREMENT PRIMARY KEY`.

The `WHERE` clause picks which rows to modify (`WHERE id = 2`). Omitting `WHERE` updates or deletes every row in the table. **UPSERT** (`INSERT ... ON CONFLICT DO UPDATE` in SQLite/Postgres, or `ON DUPLICATE KEY UPDATE` in MySQL) updates an existing row on key conflict and inserts otherwise.

`DELETE` removes rows one by one (supports `WHERE` and rollback), `TRUNCATE` empties an entire table quickly while keeping its structure (SQLite has no `TRUNCATE` and uses `DELETE FROM table`), and `DROP TABLE` permanently deletes both the table structure and its data. On rollback, `TRUNCATE` is transactional in PostgreSQL (it can be rolled back inside a transaction) whereas in MySQL it triggers an implicit commit and cannot be rolled back.

## Example

Below is our 5-row sample `dish` table for running all CRUD and UPSERT queries:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: `INSERT` where `id` auto-generates as `6`)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL
);

INSERT INTO dish (id, name, price) VALUES
  (1, 'dosa', 120),
  (2, 'idli', 40),
  (3, 'vada', 50),
  (4, 'poha', 45),
  (5, 'paratha', 90);

INSERT INTO dish (name, price) VALUES ('uttapam', 110);
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|40
3|vada|50
4|poha|45
5|paratha|90
6|uttapam|110
```

Relevant rows before the `UPDATE`:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |

**Dialect: SQLite** (Query 2: `UPDATE` — change only the price of `id = 2`)

```sql
UPDATE dish SET price = 50 WHERE id = 2;
SELECT id, name, price FROM dish WHERE id IN (1, 2, 3) ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|50
3|vada|50
```

Current table before the `UPSERT`:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 50 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |
| 6 | uttapam | 110 |

**Dialect: SQLite / PostgreSQL** (Query 3: `UPSERT` — update if `id` exists, otherwise insert; MySQL uses `ON DUPLICATE KEY UPDATE`)

```sql
INSERT INTO dish (id, name, price) VALUES (2, 'idli', 55), (7, 'upma', 60)
ON CONFLICT(id) DO UPDATE SET price = excluded.price;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|55
3|vada|50
4|poha|45
5|paratha|90
6|uttapam|110
7|upma|60
```

Current table before the `DELETE`:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 55 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |
| 6 | uttapam | 110 |
| 7 | upma | 60 |

**Dialect: SQLite** (Query 4: `DELETE` — remove `id = 4` (`poha`))

```sql
DELETE FROM dish WHERE id = 4;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|55
3|vada|50
5|paratha|90
6|uttapam|110
7|upma|60
```

Note: Postgres and SQLite support `RETURNING` on `INSERT`/`UPDATE`/`DELETE`, while MySQL does not; running a `SELECT` right after each write works identically across all three engines.

## Dry run

1. After loading the 5 initial rows, `INSERT INTO dish (name, price) VALUES ('uttapam', 110)` runs; SQLite's `INTEGER PRIMARY KEY` auto-generates `id = 6`.
2. `UPDATE dish SET price = 50 WHERE id = 2` updates only `idli` from 40 to 50, leaving `dosa` (120) and `vada` (50) untouched.
3. The `UPSERT` supplies two rows: `id = 2` already exists so `ON CONFLICT(id) DO UPDATE` updates `idli` to 55, while `id = 7` (`upma`) is inserted as a new row.
4. `DELETE FROM dish WHERE id = 4` removes the entire `poha` row—without `WHERE`, it would wipe all 7 rows.

## Common mistakes

- Assuming `id INTEGER PRIMARY KEY` auto-generates IDs in Postgres or MySQL. It only auto-generates in SQLite; Postgres requires `GENERATED ... AS IDENTITY` and MySQL requires `AUTO_INCREMENT`.
- Forgetting `WHERE` in `UPDATE` or `DELETE`, which modifies or deletes every row in the table.
- Confusing `DELETE`, `TRUNCATE`, and `DROP`: `DELETE` removes rows (filterable), `TRUNCATE` quickly empties all rows while keeping the table, and `DROP` removes the table itself.
- Writing `SET` inside `WHERE`, or confusing assignment `SET` with comparison `=`.
- Trying to use `RETURNING` or `ON CONFLICT` in MySQL (MySQL uses `ON DUPLICATE KEY UPDATE`).

## Summary

- **SQL Categories & Types.** DDL (`CREATE`/`DROP`/`TRUNCATE`), DML (`INSERT`/`SELECT`/`UPDATE`/`DELETE`), DCL (`GRANT`), TCL (`COMMIT`/`ROLLBACK`), and core types (`INT`, `NUMERIC`, `TEXT`/`VARCHAR`, `BOOLEAN`, `DATE`).
- **DDL Portability.** `id INTEGER PRIMARY KEY` auto-generates only in SQLite; Postgres uses `GENERATED ... AS IDENTITY` and MySQL uses `AUTO_INCREMENT`.
- **CRUD & UPSERT.** `INSERT` adds, `UPDATE` modifies, `DELETE` removes, and `ON CONFLICT DO UPDATE` (UPSERT) updates on key conflict.
- **DELETE vs TRUNCATE vs DROP.** `DELETE` removes rows (`WHERE`-filterable, always transactional); `TRUNCATE` quickly empties the table (transactional in Postgres, implicit commit in MySQL); `DROP` deletes the table definition and data.
- **WHERE Safety.** Omitting `WHERE` on `UPDATE` or `DELETE` affects every row in the table.

## Practice

1. If `id = 2` already exists in `dish`, what does `INSERT INTO dish (id, name, price) VALUES (2, 'idli', 55) ON CONFLICT(id) DO UPDATE SET price = excluded.price;` do?

:::answer
Because `id = 2` triggers a conflict, `ON CONFLICT(id) DO UPDATE` updates the existing `idli` row's `price` to `55` instead of inserting a duplicate row.
:::

2. What is the correct DDL for an auto-incrementing primary key in PostgreSQL and MySQL?

:::answer
PostgreSQL uses `id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY` and MySQL uses `id INT AUTO_INCREMENT PRIMARY KEY`. `id INTEGER PRIMARY KEY` auto-generates only in SQLite.
:::

3. How do `DELETE FROM dish;`, `TRUNCATE TABLE dish;`, and `DROP TABLE dish;` differ?

:::answer
`DELETE FROM dish` removes rows one by one (and can be filtered with `WHERE`). `TRUNCATE TABLE dish` (Postgres/MySQL) quickly empties all rows while keeping the table structure. `DROP TABLE dish` permanently removes both the data and the table definition.
:::

## Interview Q&A

:::qa
What is the difference between DDL, DML, DCL, and TCL?
---
DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) defines or alters table and database structure. DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) reads and modifies row data. DCL (`GRANT`, `REVOKE`) manages permissions, and TCL (`COMMIT`, `ROLLBACK`, `SAVEPOINT`) controls transactions.
:::

:::qa
What is the difference between `DELETE`, `TRUNCATE`, and `DROP`?
---
`DELETE` is a DML command that removes rows (supports `WHERE` and rollback). `TRUNCATE` is a DDL command that quickly empties all rows while keeping the table structure (not supported in SQLite; transactional in PostgreSQL, but causes an implicit commit in MySQL so it cannot be rolled back there). `DROP` removes the entire table and its structure.
:::

:::qa
What is an UPSERT and how is it written across SQL dialects?
---
An UPSERT inserts a row if the key does not exist, or updates it if the key conflicts. SQLite and PostgreSQL use `INSERT ... ON CONFLICT(col) DO UPDATE SET ...`, whereas MySQL uses `INSERT ... ON DUPLICATE KEY UPDATE ...`.
:::

:::qa
Does `id INTEGER PRIMARY KEY` auto-increment in every SQL database?
---
No. It auto-generates only in SQLite. PostgreSQL requires `GENERATED ALWAYS AS IDENTITY` (or `BY DEFAULT`), and MySQL requires `AUTO_INCREMENT`.
:::

:::qa
What happens if you omit `WHERE` in an `UPDATE` or `DELETE`?
---
`UPDATE` without `WHERE` modifies every row in the table, and `DELETE` without `WHERE` removes every row. In production, always test your `WHERE` condition with a `SELECT` query first before running a write.
:::

### Say this in the interview:

- "`DELETE` is row-level DML that can always be rolled back, `TRUNCATE` quickly empties a table (transactional in Postgres, implicit commit in MySQL), and `DROP` removes the table itself."
- "Auto-increment DDL is not portable: SQLite uses `INTEGER PRIMARY KEY`, Postgres uses `GENERATED AS IDENTITY`, and MySQL uses `AUTO_INCREMENT`."

## Problems

Read these next. They are the official pages for INSERT, UPDATE, DELETE, and the SELECT that prints the result.

1. [PostgreSQL INSERT](https://www.postgresql.org/docs/current/sql-insert.html)
2. [PostgreSQL UPDATE](https://www.postgresql.org/docs/current/sql-update.html)
3. [PostgreSQL DELETE](https://www.postgresql.org/docs/current/sql-delete.html)
4. [MySQL UPDATE](https://dev.mysql.com/doc/refman/8.4/en/update.html)
5. [MySQL DELETE](https://dev.mysql.com/doc/refman/8.4/en/delete.html)
6. [SQLite UPDATE](https://www.sqlite.org/lang_update.html)
7. [SQLite DELETE](https://www.sqlite.org/lang_delete.html)
