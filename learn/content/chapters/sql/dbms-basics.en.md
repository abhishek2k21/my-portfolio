---
title: "DBMS Basics"
slug: dbms-basics
section: sql
description: "A table is rows and columns. The query prints dosa, then idli."
tags: ["sql","table","dbms"]
code: none
---

## Why it matters

Multiple programs often need access to the same menu data at the same time. While a comma-separated file can store `dosa` and `idli`, it cannot guarantee that `id` 1 stays unique when two programs write to it concurrently. A database management system (DBMS) solves this by storing the table, enforcing key constraints, and serving consistent answers to every client. In a real-world job, the menu and prices live in one shared table that every backend service reads from, and interviewers almost always ask you to distinguish a row from a column before moving on to harder topics.

## Definition

A table is organized into rows and columns, where each row represents a single record and each column holds one specific fact about that record. The software that manages the table is called a database management system (DBMS), and the language you use to interact with it is SQL.

In this example, the table is named `dish` with four columns: `id` and `price` as integers, and `name` and `category` as text. Each row stores one dish and its price. A primary key uniquely identifies each row; here `id` is the primary key, so the value `1` belongs exclusively to `dosa` and cannot be reused by another row.

One important distinction: the layout of a table's columns and data types is its **table definition**. People casually refer to it as a "table schema," but in SQL a **schema** means something different. Think of folders inside a filing cabinet: in **PostgreSQL**, a **schema** is a **namespace** inside a database that groups tables, views, and functions (such as `public.dish` or `billing.invoice`). In **MySQL**, `SCHEMA` is a synonym for `DATABASE` (`CREATE SCHEMA` and `CREATE DATABASE` do the same thing).

`CREATE TABLE` defines the table, `INSERT` adds rows, and `SELECT` reads them back—a read operation like `SELECT` is called a **query**. Any missing cell is shown as `NULL` (not zero), though this script has none.

MySQL, Postgres, and SQLite agree on the core table model, but they differ on several important rules. Postgres folds unquoted identifiers to lowercase (`Dish` and `dish` refer to the same table), whereas MySQL table-name case sensitivity depends on the operating system and `lower_case_table_names`. String concatenation uses `||` in Postgres and SQLite, while MySQL requires `CONCAT` unless `PIPES_AS_CONCAT` is enabled. Similarly, Postgres `LIKE` is case-sensitive, whereas MySQL's default `utf8mb4` collation is case-insensitive.

Transaction isolation is covered in its own chapter, so one key rule is enough for now: Postgres uses `READ COMMITTED` by default and treats `READ UNCOMMITTED` the same way, meaning a query never sees uncommitted rows from another transaction. MySQL InnoDB defaults to `REPEATABLE READ`, so never assume another engine's uncommitted read behavior applies to Postgres.

## Example

Below is the 5-row sample `dish` table before running our queries:

| id | name | category | price |
| --- | --- | --- | --- |
| 1 | dosa | South Indian | 120 |
| 2 | idli | South Indian | 40 |
| 3 | vada | South Indian | 50 |
| 4 | poha | Maharashtrian | 45 |
| 5 | paratha | North Indian | 90 |

**Dialect: SQLite** (table setup + Query 1: read the full menu ordered by `id`)

```sql
CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL
);

INSERT INTO dish (id, name, category, price) VALUES
  (1, 'dosa', 'South Indian', 120),
  (2, 'idli', 'South Indian', 40),
  (3, 'vada', 'South Indian', 50),
  (4, 'poha', 'Maharashtrian', 45),
  (5, 'paratha', 'North Indian', 90);

SELECT id, name, category, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|category|price
1|dosa|South Indian|120
2|idli|South Indian|40
3|vada|South Indian|50
4|poha|Maharashtrian|45
5|paratha|North Indian|90
```

Current `dish` rows:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (Query 2: dishes priced at 50 or more, most expensive first)

```sql
SELECT name, price FROM dish WHERE price >= 50 ORDER BY price DESC;
```

**Expected output**

```output
name|price
dosa|120
paratha|90
vada|50
```

Input `category` and `id` values:

| id | name | category |
| --- | --- | --- |
| 1 | dosa | South Indian |
| 2 | idli | South Indian |
| 3 | vada | South Indian |
| 4 | poha | Maharashtrian |
| 5 | paratha | North Indian |

**Dialect: SQLite** (Query 3: South Indian dishes ordered by `id`)

```sql
SELECT id, name FROM dish WHERE category = 'South Indian' ORDER BY id;
```

**Expected output**

```output
id|name
1|dosa
2|idli
3|vada
```

All 5 `price` values for the summary:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (Query 4: total count, cheapest price, and costliest price)

```sql
SELECT COUNT(*) AS total_dishes, MIN(price) AS cheapest, MAX(price) AS costliest FROM dish;
```

**Expected output**

```output
total_dishes|cheapest|costliest
5|40|120
```

Read the script from the top. `CREATE TABLE dish` builds an empty table with four columns. `INTEGER PRIMARY KEY` on `id` ensures every row has a unique identifier. `TEXT NOT NULL` and `INTEGER NOT NULL` prevent missing (`NULL`) values. `ORDER BY` is essential because neither Postgres nor MySQL guarantees row order without it.

## Dry run

Start with an empty table. `INSERT` writes 5 rows (`dosa`, `idli`, `vada`, `poha`, `paratha`). Query 1 has no `WHERE` clause, so all 5 rows return in `id` order 1 through 5. Query 2 filters with `price >= 50`, excluding `idli` (40) and `poha` (45), and `ORDER BY price DESC` orders the remaining 3 rows as 120, 90, 50. Query 3 filters `category = 'South Indian'` to return the first three rows. Query 4 summarizes the entire table into one row: 5 dishes, min 40, max 120.

## Common mistakes

- Calling a table's column layout its "schema"; in PostgreSQL a schema is a namespace, and in MySQL it is a synonym for `DATABASE`.
- Writing `==` in SQL. Comparison is `=`; assignment in a later `UPDATE` is `SET`.
- Expecting Postgres `LIKE` to treat `Dosa` and `dosa` as identical. It is case-sensitive.
- Calling a missing cell zero. A missing cell is `NULL`, whereas zero is a valid number.
- Relying on row order without `ORDER BY`. Postgres and MySQL do not guarantee order without it.

## Summary

- **Table.** A table is rows (records) and columns (facts); our `dish` table has 5 rows and 4 columns.
- **Schema vs table definition.** Columns and types form the table definition; in PostgreSQL a schema is a namespace, and in MySQL it is a database synonym.
- **Primary key.** `id` uniquely identifies each row—`id` 1 belongs exclusively to `dosa`.
- **Queries.** `CREATE TABLE` defines the table, `INSERT` writes rows, and `SELECT` (with `WHERE`, `ORDER BY`, and aggregates) reads them.
- **Engines.** SQLite runs the scripts here; MySQL and Postgres differ on identifier case, `LIKE` sensitivity, and `||` vs `CONCAT`.

## Practice

1. Why were `idli` and `poha` excluded from Query 2 (`WHERE price >= 50 ORDER BY price DESC`)?

:::answer
Because `idli` costs 40 and `poha` costs 45—both fail the `price >= 50` condition. Only `dosa` (120), `paratha` (90), and `vada` (50) pass the filter.
:::

2. If an interviewer asks "What is a schema in SQL?", how do PostgreSQL and MySQL differ?

:::answer
In PostgreSQL, a schema is a namespace inside a database that groups tables, views, and functions (such as `public.dish`). In MySQL, `SCHEMA` and `DATABASE` are synonyms. A table's columns and types are its table definition.
:::

3. What happens if a second insert uses `id` 1?

:::answer
The primary key uniquely identifies each row. Because `id` 1 already belongs to `dosa`, a second insert with `id` 1 fails and the table keeps its original 5 rows.
:::

## Interview Q&A

:::qa
What is the difference between a table, a row, and a column?
---
A table is a grid of rows and columns. Each row is one complete record (such as `1|dosa|South Indian|120`), and each column holds one specific fact about that record (`id`, `name`, `category`, `price`).
:::

:::qa
What does "schema" actually mean in SQL?
---
In PostgreSQL, a schema is a namespace that organizes tables and views inside a database (default `public`). In MySQL, `SCHEMA` is a synonym for `DATABASE`. A table's columns and data types are its table definition, not the schema.
:::

:::qa
What does a primary key do?
---
A primary key uniquely identifies every row in a table and, in standard SQL (PostgreSQL, MySQL), rejects both duplicate and `NULL` values (in SQLite, `INTEGER PRIMARY KEY` rejects `NULL` by aliasing the rowid, though legacy non-`INTEGER PRIMARY KEY` tables allow `NULL` unless `NOT NULL` or `WITHOUT ROWID` is specified). In `dish`, `id` is the primary key, so value `1` can belong only to `dosa`.
:::

:::qa
Why is a DBMS better than a CSV file?
---
A CSV file can store rows, but when multiple programs write concurrently it cannot enforce key uniqueness, data types, safe concurrent access, or transactional consistency. A DBMS enforces all of those.
:::

:::qa
What are the beginner-level syntax differences between PostgreSQL and MySQL?
---
Postgres folds unquoted identifiers to lowercase, keeps `LIKE` case-sensitive, and concatenates strings with `||`. MySQL table-name case depends on the OS/setting, default `LIKE` is case-insensitive, and string concatenation requires `CONCAT()`.
:::

### Say this in the interview:

- "A table's columns and types are its table definition; in PostgreSQL a schema is a namespace, and in MySQL it is a synonym for database."
- "A primary key uniquely identifies each row, and no RDBMS guarantees row order without `ORDER BY`."

## Problems

Read these next. They are the official pages for the table, the names, and the SQLite the build runs.

1. [PostgreSQL SQL tutorial](https://www.postgresql.org/docs/current/tutorial-sql.html)
2. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
3. [PostgreSQL identifiers](https://www.postgresql.org/docs/current/sql-syntax-lexical.html)
4. [MySQL creating tables](https://dev.mysql.com/doc/refman/8.4/en/creating-tables.html)
5. [MySQL identifier case](https://dev.mysql.com/doc/refman/8.4/en/identifier-case-sensitivity.html)
6. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
