---
title: "Query Optimization"
slug: query-optimization
section: sql
description: "The plan for id 1 is SEARCH on the integer primary key. SELECT * is not the plan."
tags: ["sql","explain","index"]
code: none
---

## Why it matters

A query can return the exact right rows and still be painfully slow. On a two-row table, that inefficiency stays hidden; on a large production table, the same execution plan can freeze an entire screen. Always read the query plan before rewriting the query or adding indexes. In a real-world job, the very first step on a slow report is running `EXPLAIN` rather than guessing an index; in interviews, you will be asked why a primary-key lookup is a search instead of a scan and why `SELECT *` adds unnecessary cost.

## Definition

Query optimization means helping the database engine reach the right rows with as little work as possible. Correctness is one question; speed is the focus of this chapter, and the **query plan** tells you which path the engine chooses.

In this script, the table holds `dosa` at `id` 1 and `idli` at `id` 2, and the query asks for the `name` of `id` 1. SQLite prints `SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)`, meaning the engine jumps straight to `id` 1 without reading `idli` first. In SQLite, an `INTEGER PRIMARY KEY` *is* the `rowid`—the internal address of the row—so the lookup goes directly to that address instead of walking the table.

By contrast, filtering on `name` without an index produces a full table scan (`SCAN dish`), where the engine inspects every row's `name` until it finds `'dosa'`. That is cheap on two rows and expensive on millions. Meanwhile, `SELECT *` pulls every column off disk and over the network even when the caller only needs `name`—the rows are still correct, but you pay an avoidable I/O and network cost that you can eliminate by listing only the columns you need.

An index is a sorted side structure pointing to rows, and the primary key is already indexed—which is why `id = 1` is a `SEARCH`. Only add new indexes when you know the exact `WHERE` clause and column they serve, because every extra index makes `INSERT` and `UPDATE` do more work. Also watch out for wrapping an indexed column in a function: `lower(name) = 'dosa'` skips a plain index on `name` because `name` and `lower(name)` are different expressions (unless you build an expression index on `lower(name)`).

On tiny tables, a planner may choose a scan anyway because reading two rows can be cheaper than traversing an index, though here SQLite still chooses `SEARCH` for the integer primary key—always trust the printed plan over a guess. Planners also rely on table statistics to estimate row counts; `ANALYZE` refreshes those statistics, whereas `EXPLAIN ANALYZE` actually executes the query and measures real runtime. (The CI line in this chapter only prints the plan, with no timings.)

Postgres `EXPLAIN` and MySQL `EXPLAIN` print more columns than SQLite's single-line output: Postgres reports `Index Scan` or `Seq Scan`, while MySQL shows `const` or `ref` in its `type` column (and `ALL` for a full scan), and both Postgres and MySQL 8 support `EXPLAIN ANALYZE`. The exact terminology differs, but the core decision is identical across all three engines: a fast key search versus a full-table scan.

## Example

Brute force assumes the engine reads both dosa and idli, because both rows sit in the table. The better step guesses that id is fast, because it is the primary key, and stops before reading the plan. The optimal step reads EXPLAIN QUERY PLAN. The line says SEARCH. The guess is now evidence. The build runs this script.

The table holds dosa and idli. The query asks for the name of id 1.

| id | name |
| --- | --- |
| 1 | dosa |
| 2 | idli |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO dish VALUES (1, 'dosa'), (2, 'idli');
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 1;
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)
```

CREATE TABLE builds dish. id is an integer primary key. INSERT gives dosa 1 and idli 2. EXPLAIN QUERY PLAN writes the road without returning the name. In this build the first output line is plan, then the detail. The detail says SEARCH, INTEGER PRIMARY KEY, rowid. The address of id 1 is direct. The row for id 2 is outside this lookup.

If the WHERE were name = 'dosa', and name had no index, the detail would be SCAN. That script is not here. This script's WHERE is id = 1, so the line is SEARCH. The SELECT list is name, not a star. The caller needs name. The plan does not change correctness. It shows the amount of work.

On Postgres ask the same question with EXPLAIN. On MySQL use EXPLAIN too. Their report is longer. Look for the road: id through an index, or the whole table. SQLite's short line gives that decision in one row.

## Dry run

The input is two rows. Id 1 is dosa. Id 2 is idli. The query asks for name where id is 1. The planner sees the primary key. The key is an integer, so the rowid is known. The plan says SEARCH. The engine does not stop on id 2. The name dosa does not appear in this EXPLAIN output. EXPLAIN returns the road. It does not return the data rows. When you want the rows, drop EXPLAIN and run SELECT name. One line comes back: dosa.

A filter on name with no index plans as SCAN. Every row's name is compared. On two rows the gap is small. The same SCAN on a large table is expensive on every request. SELECT * adds more columns on top of that scan. The id search can skip columns that are absent from the SELECT list.

Postgres can call this lookup an Index Scan. MySQL can call it const or ref. MySQL's ALL is the whole table. SQLite's SCAN is the whole table too. On all three, an id with a primary key is a search. The CI line is SEARCH dish USING INTEGER PRIMARY KEY. Keep that line, with no timings attached.

## Common mistakes

- Adding an index before you read the plan. You cannot name the query, and every INSERT gets heavier.
- Treating SELECT * as a correctness question. The rows can be right. The extra columns are cost.
- Treating EXPLAIN ANALYZE and ANALYZE as one command. ANALYZE refreshes statistics. EXPLAIN ANALYZE runs the query and writes the time.
- Writing lower(name) and assuming the index on name still applies. The expression is different. The index has to match that expression.

## Summary

- This plan's line is SEARCH, by the integer primary key. Id 1 is found directly. Id 2 is not the first row read.
- A name filter with no index is a SCAN. The engine looks at every row's name.
- SELECT * pulls extra columns when the caller needs name. That is cost, and the row can still be right.
- Postgres and MySQL EXPLAIN print a longer report. The decision is the same: a search, or the whole table.
- ANALYZE refreshes statistics. EXPLAIN ANALYZE measures time. They are different commands.

The next chapter is the college office project. A join, a group, and a window run together there.

## Practice

1. What does this script's plan line say?

:::answer
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). The engine finds the row for id 1 directly. It does not read idli first. The first line of the output is plan.
:::

2. Why would WHERE name = 'dosa' with no index change the plan?

:::answer
There is no index on name, so the planner picks SCAN. Every row's name is compared. A WHERE on id uses the primary key, so that line stays SEARCH.
:::

3. Why do you remove SELECT * even when it does not make the rows wrong?

:::answer
A star can still return the right rows. It pulls every column, even when the caller needs name. Extra bytes move on disk and on the network. List the column you need.
:::

4. What is the difference between ANALYZE and EXPLAIN ANALYZE?

:::answer
ANALYZE refreshes statistics so the planner knows the row count. EXPLAIN ANALYZE runs the query and records real time. This chapter's CI line is the SQLite plan, with no timings.
:::

## Interview Q&A

:::qa
Why is a primary-key lookup not a scan?
---
id is an integer primary key. SQLite treats it as the rowid. The plan says SEARCH, which is a direct address. The row for id 2 is not read for this lookup. Even with two rows, the output is that SEARCH line.
:::

:::qa
Why is SELECT * not called a bug here?
---
The rows in the result can be right. A bug is the wrong row. A star brings extra columns. Disk and network do more work. The caller needed name. SELECT name does that job with fewer bytes.
:::

:::qa
Why not add an index on every column?
---
An index can speed a read when the WHERE uses that column. Every INSERT and UPDATE also writes the index. An index with no query makes writes heavier. Name the query first, then add the index.
:::

:::qa
How do MySQL and Postgres write this plan?
---
Both run EXPLAIN, and both print more columns than SQLite. Postgres says Index Scan or Seq Scan. MySQL says const, ref, or ALL. ALL and Seq Scan are the whole table. An id with a primary key is a search on all three.
:::

:::qa
Why can a function on a column skip an index?
---
lower(name) = 'dosa' is a different expression from the stored name. A plain index was built on name, not on the expression. The planner can skip it and pick a scan. The index applies when it was built on that same expression.
:::

:::qa
Why read the plan on a table this small?
---
On two rows a scan and a search are both cheap. A feeling can assume SCAN. This script's line is SEARCH. On a large table that feeling gets expensive. Read the plan line on the small table too, so the habit is right.
:::

## Problems

These pages cover EXPLAIN and indexes. The SQLite line is the checked plan in this chapter. Postgres and MySQL explain their longer reports on these pages.

1. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
2. [PostgreSQL indexes](https://www.postgresql.org/docs/current/indexes.html)
3. [MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
4. [MySQL index optimization](https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html)
5. [SQLite query plan](https://www.sqlite.org/eqp.html)
6. [SQLite query planner](https://www.sqlite.org/queryplanner.html)
