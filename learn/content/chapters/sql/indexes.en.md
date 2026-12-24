---
title: "Indexes"
slug: indexes
section: sql
description: "An index is an extra structure that makes a lookup faster and costs space."
tags: ["sql","index","explain"]
code: none
---

## Why it matters

Scanning every row in a table to find `id` 2 is fine when you only have two dishes, but it grinds to a halt when the table grows to millions of rows. An index is an extra data structure that makes lookups fast at the cost of extra disk space and write overhead. In a real-world job, an API request fetches one order by `id`, and the database jumps straight to that row instead of scanning the entire table; in interviews, you will be asked to read a query plan and explain what an index costs on writes.

## Definition

An index stores keys in sorted order and points directly to the matching table rows—it is not a separate table you query by name, but an internal lookup structure the engine uses before reading the row itself. Because a primary key uniquely identifies each row, the database engine indexes it automatically, so you do not need to add a second index on `id` to get fast primary-key lookups.

Most indexes use a **B-tree**, keeping keys sorted so the engine can jump straight to a target key instead of scanning from the first row. Rather than guessing whether an index helps, you verify it by reading the query plan. That speed comes with a trade-off: every `INSERT` or `UPDATE` has to update the index alongside the row, and the index consumes extra storage. On a two-row table, the timing difference is invisible, which is why the query plan—not a hunch—is your real evidence.

Never index every column blindly; only index the columns your queries actually filter or look up, since columns you never search on and tiny tables that are always scanned gain nothing from extra indexes. In this chapter, the query filters with `WHERE id = 2`, which the primary key already covers.

:::diagram
title: The index points at the row
caption: The index keeps ids in order and points at the matching row. A lookup for id 2 reads the index, then only that row. It does not read the row for id 1 first.
lane: lookup id 2
lane: index | row for id 2
:::

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

Two dishes. The lookup is WHERE id = 2. The plan uses the integer primary key.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 2;
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)
```

The table holds dosa as id 1 at 120, and idli as id 2 at 40. The statement is not a SELECT of the name. It is EXPLAIN QUERY PLAN of that lookup. SQLite prints a header, plan, and then one detail line. SEARCH dish USING INTEGER PRIMARY KEY (rowid=?) means the engine jumps to the primary key. It does not scan dosa first and then idli. INTEGER PRIMARY KEY in SQLite is the rowid, which is why the plan says rowid=?.

Postgres calls the command EXPLAIN. MySQL calls it EXPLAIN. The words in the plan differ. The idea is the same: read the plan before you add an index you cannot name. Do not paste this SQLite sentence into a Postgres answer as if the text were identical. Say that the primary key is an index, and that the plan shows a lookup by that key rather than a scan of every row.

A lookup on name, in this table, has no extra index. The engine may read both rows. This script does not show that scan. The shown plan is the id lookup only. If you added an index on name and the plan still said SCAN, the index is not the one the query used. Name the plan line, or do not claim the index helped.

## Dry run

Insert dosa as id 1 and idli as id 2. Ask for the plan of SELECT name FROM dish WHERE id = 2. The engine chooses the integer primary key. The printed detail is SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). The lookup for id 2 reads the index and then the idli row. It does not read the dosa row first. The picture above is that jump: lookup id 2, then the index, then the row for id 2. The output is not the name idli. EXPLAIN QUERY PLAN prints the plan, and a plain SELECT would print the name. This fence is the plan. Change the WHERE to a column with no index and this line would no longer be the honest plan.

## Common mistakes

- Adding an index and never reading the plan. The plan is how you know the lookup used it.
- Indexing every column. Each extra index costs space and makes INSERT and UPDATE do more work.
- Expecting this fence to print idli. The statement is EXPLAIN QUERY PLAN, so the text is the plan line.
- Pasting SQLite's INTEGER PRIMARY KEY (rowid=?) into a Postgres or MySQL answer. Those engines index the primary key and print different EXPLAIN text.
- Confusing the index with the table. The table is the rows. The index is the extra structure that points at a row.

## Summary

- **Structure.** An index is an extra sorted structure that points at rows. It makes a lookup faster and costs space.
- **Primary key.** id is already indexed. The plan jumps to id 2 and does not read dosa first.
- **Plan.** SQLite prints SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). That line is the output.
- **Cost.** Writes must update the index too. A two-row table will not feel faster. Trust the plan.
- **Engines.** Postgres says EXPLAIN. MySQL says EXPLAIN. The words differ. The lookup idea is the same. The build runs SQLite.

The next chapter is a transaction: several writes that commit together, or roll back together.

## Practice

1. What does the plan line say, and what does it not say?

:::answer
It says SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). It does not print the name idli. The statement asked for the plan of a lookup on id 2, not for the row itself.
:::

2. Why does the lookup skip dosa?

:::answer
The primary key is an index. The engine jumps to id 2, which is idli, and reads that row. It does not walk id 1 first. The diagram is that jump, from the lookup through the index to the row for id 2.
:::

3. What does the index cost?

:::answer
It takes space, and every insert or update of the key must update the index as well as the row. On this two-row table the time difference is invisible. The plan is the evidence that the lookup used the key.
:::

4. Why is a second index on id unnecessary here?

:::answer
INTEGER PRIMARY KEY is already the index SQLite uses for id. The plan names that key. Another index on the same column would cost more space and would not be the structure this plan shows.
:::

## Interview Q&A

:::qa
What is an index?
---
An index is an extra structure that makes a lookup faster and costs space. It keeps keys in order and points at the matching rows. It is not the table. The table still holds dosa and idli. The index is how the engine jumps to id 2 instead of reading every row.
:::

:::qa
Why does this plan use the primary key?
---
WHERE id = 2 looks up the column that is INTEGER PRIMARY KEY. SQLite indexes that key as the rowid. EXPLAIN QUERY PLAN prints SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). The engine does not need a second index on id to produce that line.
:::

:::qa
What is the difference between EXPLAIN on SQLite, Postgres, and MySQL?
---
This script uses SQLite's EXPLAIN QUERY PLAN, and the detail line mentions INTEGER PRIMARY KEY and rowid. Postgres uses EXPLAIN, and MySQL uses EXPLAIN. Both index a primary key, and their plan text is not this SQLite sentence. Describe the lookup, and do not pretend the words match.
:::

:::qa
When should you skip an index?
---
Skip it when the table is tiny and a scan is cheap, or when no query filters on that column. Each index costs space and slows writes, because the write must update the index too. Add an index for the lookup you can point at in the plan, such as id in this chapter.
:::

:::qa
Why is the output not idli?
---
The SQL is EXPLAIN QUERY PLAN, not SELECT name. The fence is the header plan and the search line. A SELECT name FROM dish WHERE id = 2 would print idli, and that is a different statement. This chapter checks that you can read the plan.
:::

:::qa
What does the diagram show that the plan also shows?
---
The lookup for id 2 goes to the index and then to the row for id 2. It does not read the row for id 1 first. The plan's SEARCH ... INTEGER PRIMARY KEY is that same jump, written as the text SQLite prints. The picture and the plan agree.
:::

## Problems

Read these next. They are the official pages for indexes and for the plan text on each engine.

1. [PostgreSQL indexes](https://www.postgresql.org/docs/current/indexes.html)
2. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
3. [PostgreSQL index types](https://www.postgresql.org/docs/current/indexes-types.html)
4. [MySQL CREATE INDEX](https://dev.mysql.com/doc/refman/8.4/en/create-index.html)
5. [MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
6. [SQLite query planning](https://www.sqlite.org/queryplanner.html)
7. [SQLite EXPLAIN](https://www.sqlite.org/lang_explain.html)
