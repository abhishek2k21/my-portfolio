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

In this example, the table is named `dish` with three columns: `id` and `price` as integers, and `name` as text. One row stores `dosa` at 120 rupees, while the second row stores `idli` at 40 rupees. A primary key uniquely identifies each row; here `id` is the primary key, so the value `1` belongs exclusively to `dosa` and cannot be reused by another row.

The structure of the table is called the **schema**, and the rows inside it are the **data**. You use `CREATE` to define the schema, `INSERT` to add rows, and `SELECT` to read them back—a read operation like `SELECT` is called a **query**. Because this script has no filter, it returns both rows.

The build runner executes the script against a fresh SQLite database. Statements that only create tables or insert rows produce no output, whereas `SELECT` prints the column headers followed by one line per row, with pipes (`|`) separating the cells. Any missing cell is printed as `NULL`, though this script has none.

MySQL and Postgres agree on the core table model, but they differ on several important rules. Postgres folds unquoted identifiers to lowercase, meaning `Dish` and `dish` refer to the same table unless you quote them, whereas MySQL table-name case sensitivity depends on the operating system and the `lower_case_table_names` setting. String concatenation uses `||` in Postgres and SQLite, while MySQL requires `CONCAT` unless `PIPES_AS_CONCAT` is enabled. Similarly, Postgres `LIKE` is case-sensitive, whereas MySQL's default `utf8mb4` collation is case-insensitive—a difference you will run into when filtering text in later chapters.

Transaction isolation is covered in its own chapter, so one key rule is enough for now: Postgres uses `READ COMMITTED` by default and treats `READ UNCOMMITTED` the same way, meaning a query never sees uncommitted rows from another transaction. MySQL InnoDB defaults to `REPEATABLE READ`, so you should never take an uncommitted read behavior from another engine and assume Postgres works the same way.

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

The input table is the menu before the query. Two rows sit in dish.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish (id, name, price) VALUES (1, 'dosa', 120), (2, 'idli', 40);
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|40
```

Read the script from the top. CREATE TABLE dish makes an empty table with three columns. INTEGER PRIMARY KEY on id means each id identifies one row. TEXT NOT NULL means name must be text and must be present. INTEGER NOT NULL means price must be a whole number of rupees. INSERT writes dosa at 120 and idli at 40. SELECT lists id, name, and price. ORDER BY id asks for id 1 before id 2.

The output header is id|name|price. The next line is 1|dosa|120. The last line is 2|idli|40. A pipe is the border between cells. The build compares this text with the fence, so a swapped row is a wrong result.

The script starts on an empty database. If you forget CREATE, the INSERT is an error, not an empty table. If you forget ORDER BY, the cells can be right and the order can still change. Postgres does not promise an order without ORDER BY. MySQL does not promise one either. SQLite often follows the insert, and you still should not trust that.

## Dry run

Start with no rows. The INSERT adds dosa as id 1 with price 120. It adds idli as id 2 with price 40. The SELECT has no WHERE, so both rows stay. ORDER BY id puts dosa on the first line and idli on the second. The prices on those lines are 120 and 40. Nothing is filtered out. Nothing is updated. If you wanted only idli, this query is the wrong tool, because it prints the whole table. The chapter is done when you can write those two lines from the input without looking at the output fence.

## Common mistakes

- Reading the output grid before the input grid.
- Writing == in SQL. Comparison is =. Assignment, in a later update, is SET.
- Expecting Postgres LIKE to treat Dosa and dosa as the same text. It does not.
- Calling a missing cell zero. A missing cell is NULL, and this script does not print one.
- Copying an uncommitted row from another engine onto Postgres. Postgres blocks that read.

## Summary

- **Table.** A table is rows and columns. dish has two rows and three columns.
- **Key.** A primary key identifies one row. id 1 is dosa, and id 2 is idli.
- **Script.** CREATE makes the shape, INSERT writes the rows, and SELECT reads them.
- **Order.** ORDER BY id prints dosa before idli. Without it, MySQL and Postgres may not.
- **Engines.** SQLite runs the script. MySQL and Postgres share the shape and differ on names, LIKE, and ||.

The next chapter changes a row with UPDATE and removes a row with DELETE.

## Practice

1. What is the first row of the input table?

:::answer
The first row is id 1, name dosa, price 120. The second row is id 2, name idli, price 40. Read that grid before you read the SELECT.
:::

2. Which engine runs the script, and which engines are named for the differences?

:::answer
SQLite runs the script on a fresh database. MySQL and Postgres are the engines whose rules differ on names, on LIKE, and on || versus CONCAT. The pipe table under the script is the SQLite result.
:::

3. Why is dosa printed before idli?

:::answer
ORDER BY id sorts by the primary key. id 1 is dosa and id 2 is idli, so dosa is the first output line. The prices are 120 and then 40.
:::

4. What happens if a second insert uses id 1?

:::answer
The primary key identifies one row. id 1 is already dosa. A second insert with id 1 fails. The table still has the original two rows when that insert is rejected.
:::

## Interview Q&A

:::qa
What is a table?
---
A table is rows and columns. Each row is one record, and each column is one fact about that record. In this chapter the rows are dosa at 120 and idli at 40. The columns are id, name, and price.
:::

:::qa
What is a primary key?
---
A primary key identifies one row. In dish the primary key is id. The value 1 names dosa, and a second row cannot use 1. A foreign key is a later idea: it points at a primary key in another table.
:::

:::qa
Why is a DBMS more than a file of commas?
---
A file can hold the same two dishes. It does not check that id 1 stays unique when two programs write, and it does not give those programs one shared answer. The DBMS stores the table and checks the key.
:::

:::qa
Where do MySQL and Postgres disagree in this lesson?
---
Postgres folds an unquoted name to lowercase. MySQL table-name case depends on the operating system and on lower_case_table_names. Postgres LIKE is case-sensitive. Text joining with || is Postgres and SQLite, and MySQL wants CONCAT unless PIPES_AS_CONCAT is on. The script you can rerun here is the SQLite one.
:::

:::qa
What does the output fence actually check?
---
It checks the text the SELECT prints. The header is the column names joined by a pipe. Each later line is one row. This result is id|name|price, then 1|dosa|120, then 2|idli|40. CREATE and INSERT print nothing.
:::

:::qa
What does READ COMMITTED refuse?
---
It refuses a dirty read, which means a row another transaction has not committed. Postgres treats READ UNCOMMITTED as READ COMMITTED, and READ COMMITTED is its default. MySQL InnoDB defaults to REPEATABLE READ. Do not take an uncommitted value from a different engine and call it a Postgres result. The transactions chapter walks that read.
:::

## Problems

Read these next. They are the official pages for the table, the names, and the SQLite the build runs.

1. [PostgreSQL SQL tutorial](https://www.postgresql.org/docs/current/tutorial-sql.html)
2. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
3. [PostgreSQL identifiers](https://www.postgresql.org/docs/current/sql-syntax-lexical.html)
4. [MySQL creating tables](https://dev.mysql.com/doc/refman/8.4/en/creating-tables.html)
5. [MySQL identifier case](https://dev.mysql.com/doc/refman/8.4/en/identifier-case-sensitivity.html)
6. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
