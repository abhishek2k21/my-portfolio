---
title: "Query Optimization"
slug: query-optimization
section: sql
description: "The plan for id 1 is SEARCH on the integer primary key. SELECT * is not the plan."
tags: ["sql","explain","index"]
code: none
---

## Why it matters

A query can return the right rows and still be slow. On two rows the gap hides. On a large table the same plan freezes a screen. Read the plan, then change the query. Where you'll see this in a real job: the first step on a slow report is EXPLAIN, before anyone adds an index they cannot name. An interviewer asks why a primary-key lookup is a search, and why SELECT * costs extra.

## Definition

Query optimization means the engine reaches the right rows with less work. A correct result is a separate question. A fast result is this chapter's question. The plan is the line that says which road the engine will take.

This script's plan searches by the integer primary key. The table holds dosa at id 1 and idli at id 2. The query asks for the name of id 1. The SQLite line is SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). SEARCH means the row for id 1, directly. The engine does not read idli first.

In SQLite an INTEGER PRIMARY KEY is the rowid. The rowid is the address of the row inside the table. The lookup goes to that address. It does not walk the whole table.

A filter on name, with no index, is a scan. The plan says SCAN dish. The engine looks at every row's name until it finds dosa. On two rows that work is cheap. On a large table every request reads the whole table. That scan query is not in this file. The query that is here filters on id, so the plan is SEARCH.

SELECT * pulls every column even when the caller needs name. The rows can still be right. The cost grows, because extra columns come off disk and go over the network. That is a cost. The fix is to list the column you need.

An index is an ordered side structure that points at rows. The primary key is already an index. That is why id = 1 is a search. Add a new index when you can name the query: which WHERE, which column. An index with no query makes INSERT and UPDATE heavier, because every write must update the index too.

A function on the column can stop an index. lower(name) = 'dosa' can skip a plain index on name, because the stored name and lower(name) are different expressions. The planner uses an index on an expression when the index was built on that expression.

On a tiny table the planner may pick a scan, because reading two rows can be cheaper than the index. This table has two rows, and SQLite still shows SEARCH for the integer primary key. The output says so. Read the line. Leave the feeling aside.

Statistics tell the planner the row count. Stale statistics can pick a bad road. The SQL command ANALYZE refreshes statistics. EXPLAIN ANALYZE is a different tool: it runs the query and records real time. The words look alike. The jobs differ. This chapter's CI line records no time. It records the road.

Postgres EXPLAIN and MySQL EXPLAIN print more columns than this one SQLite line. Postgres says Index Scan or Seq Scan. MySQL writes const or ref in the type column, and it calls a full scan ALL. The words differ. The decision is the same. A primary-key lookup is a search. A walk of every row is the scan. Postgres EXPLAIN ANALYZE runs the query and adds time. MySQL 8 has EXPLAIN ANALYZE too. The CI plan is SQLite, with no timings.

MySQL and Postgres both keep a planner. Both gain from an index when the WHERE uses that column. Both pay for SELECT * in extra columns. The report layout differs. The idea does not.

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
