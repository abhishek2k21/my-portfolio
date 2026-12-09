---
title: "DBMS Basics"
slug: dbms-basics
section: sql
description: "A table is rows and columns. The query prints dosa, then idli."
tags: ["sql","table","dbms"]
code: none
---

## Why it matters

More than one program needs the same dishes. A file of commas can store dosa and idli. It cannot promise that id 1 stays unique when two programs write. A database management system is the program that stores the table, checks the key, and answers those programs. Where you'll see this in a real job: the menu and the prices live in one table, and each service reads that table. An interviewer asks you to name a row and a column before any later question.

## Definition

A table is rows and columns. Each row is one record. Each column is one fact about that record. The program that keeps the table is a database management system, a DBMS. The language you use to talk to it is SQL.

This table is named dish. One row is dosa at 120 rupees. The other row is idli at 40 rupees. The columns are id, name, and price. id and price are integers. name is text. A primary key identifies one row. Here the primary key is id, so the number 1 belongs to dosa and cannot belong to a second row.

The shape of the table is the schema. The rows are the data. CREATE writes the schema. INSERT writes the data. SELECT reads the data. A query is that read. This script has no filter, so both rows come back.

The build runs the script on a new SQLite database. A statement that only creates or inserts rows prints nothing. The SELECT prints the column names, then one line per row, with a pipe between cells. The word NULL is how a missing cell is printed. This script has no missing cell.

MySQL and Postgres agree that a table is rows and columns. They do not agree on every rule. Postgres folds an unquoted name to lowercase, so Dish and dish are the same name unless you add quotes. MySQL table-name case depends on the operating system and on lower_case_table_names. Joining text with || works in Postgres and in SQLite. MySQL wants CONCAT unless PIPES_AS_CONCAT is on. Postgres LIKE is case-sensitive. The usual MySQL utf8mb4 collation is not. You meet those differences when a later chapter filters text.

Isolation belongs to the transactions chapter. One fact is enough here. Postgres uses READ COMMITTED by default, and it treats READ UNCOMMITTED as READ COMMITTED, so a statement does not see a row that is not committed yet. MySQL InnoDB uses REPEATABLE READ by default. Do not copy an uncommitted value from another engine and call it a Postgres result.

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
