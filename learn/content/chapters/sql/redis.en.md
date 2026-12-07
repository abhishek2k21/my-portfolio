---
title: "Redis"
slug: redis
section: sql
description: "A key and a value, and the SQL table the build runs for the same lookup."
tags: ["sql","redis","cache"]
code: none
---

## Why it matters

This chapter is Redis. The numbers are a small menu: dosa at 120 rupees and idli at 40, unless the script says otherwise. You should be able to point at the input grid, then at the query, then at the output grid, and say which row moved. Redis keeps the value in memory under a key. GET menu:1 would return dosa on a Redis server. This build has no Redis server, so the checked query is the SQL lookup of that same pair. A cache can be empty or stale. The table is the source you trust. MySQL and Postgres are the source in this course. Redis is the fast copy. A second SET on the same key replaces the value. It does not add a second row the way INSERT does.

## Definition

A table is a set of rows that share columns. A query reads or changes those rows. The CI check is strict: the script runs on a new SQLite database, and the output fence must match stdout exactly. The build runs these scripts on SQLite, one fresh database per script. A statement that only creates or changes rows prints nothing. A query prints the column names, then one line per row, with a pipe between cells. NULL is the word NULL. That is the output table.

MySQL and Postgres agree on the shape of this lesson and disagree on a few rules. Postgres folds an unquoted name to lowercase. MySQL table-name case depends on the operating system and on lower_case_table_names. Postgres LIKE is case-sensitive, and ILIKE is the case-insensitive form. MySQL's usual utf8mb4 collation is case-insensitive, so LIKE 'd%' can match Dosa. SQLite's ASCII LIKE is also case-insensitive, which is why this CI run matches both spellings when the chapter asks that question. Postgres INSERT can use RETURNING. MySQL does not. String concatenation with || is Postgres and SQLite. MySQL wants CONCAT unless PIPES_AS_CONCAT is on.

Isolation is the sharp difference. Postgres treats READ UNCOMMITTED as READ COMMITTED, and READ COMMITTED is the default. A statement sees rows committed before that statement began. MySQL InnoDB's default is REPEATABLE READ. Its READ UNCOMMITTED can dirty-read. Its READ COMMITTED takes a fresh snapshot per statement and does not dirty-read. The H2 program in the transactions chapter shows the dirty 40, then the committed 100. Do not copy that 40 onto Postgres.

:::diagram
title: Cache first, table on a miss
caption: The app asks the cache for user:7 first. On a miss it reads the users table, stores that row in the cache, and returns the row. The cache does not replace the table.
lane: app | cache user:7 | miss
lane: app | users table | fill cache | return row
:::

## Example

Brute force is remembering the output without the input. The better step writes the input grid first. The optimal step is the script the build runs, with the output table under it. If you cannot rebuild the output from the input and the query, the result is only a number you saw once.

The cache row the SQL runner can check. The key is menu:1 and the value is dosa.

| key | value |
| --- | --- |
| menu:1 | dosa |

```sql
CREATE TABLE cache (key TEXT PRIMARY KEY, value TEXT NOT NULL);
INSERT INTO cache VALUES ('menu:1', 'dosa');
SELECT key, value FROM cache WHERE key = 'menu:1';
```

**Expected output**

```output
key|value
menu:1|dosa
```

## Dry run

Redis keeps the value in memory under a key. GET menu:1 would return dosa on a Redis server. This build has no Redis server, so the checked query is the SQL lookup of that same pair. A cache can be empty or stale. The table is the source you trust. MySQL and Postgres are the source in this course. Redis is the fast copy. A second SET on the same key replaces the value. It does not add a second row the way INSERT does.

## Common mistakes

- Reading the output before the input grid.
- Comparing with the wrong sign. SQL comparison is =, and assignment is SET.
- Expecting Postgres LIKE to match Dosa and dosa. It will not.
- Treating the H2 dirty read of 40 as the Postgres result. Postgres blocks that read.

## Summary

- The input table is the grid above the script. The output table is the pipe result the build checks.
- SQLite runs the script. Postgres and MySQL are named only where their rules differ.
- Redis keeps the value in memory under a key. GET menu:1 would return dosa on a Redis server.
- A missing WHERE or a missing join condition changes every row, not the one row in the story.
- READ COMMITTED blocks a dirty read. Do not treat the H2 value 40 as a Postgres result.

## Practice

1. What is the first row of the input table in this chapter?

:::answer
The input table is written above the script. Read that grid before you read the SELECT. The output table is only the rows the query kept. Redis keeps the value in memory under a key.
:::

2. Which engine runs the script in CI, and which engines are the comparison?

:::answer
SQLite runs the script. Postgres and MySQL are the comparison. Copy a difference only when the official page says it. The pipe table under the script is the SQLite result.
:::

3. What would a missing WHERE do on the change in this chapter?

:::answer
A missing WHERE applies the change to every row. These scripts name the row. The output would not match the printed table if the WHERE disappeared.
:::

## Interview Q&A

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Where do MySQL and Postgres disagree in this lesson?
---
They disagree on identifier case, on whether LIKE is case-sensitive, on RETURNING, on || versus CONCAT, and on the default isolation level. The script you can rerun is the SQLite one.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. The build checks the pipe table.
:::

## Problems

Read these next. They are the official pages for Postgres, MySQL, and the SQLite the build runs.

1. [PostgreSQL SQL commands](https://www.postgresql.org/docs/current/sql.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL pattern matching](https://www.postgresql.org/docs/current/functions-matching.html)
4. [MySQL 8.4 SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
5. [MySQL 8.4 isolation](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite expressions](https://www.sqlite.org/lang_expr.html)
