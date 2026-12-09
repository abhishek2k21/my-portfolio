---
title: "Views and Procedures"
slug: views-stored-procedures
section: sql
description: "A view is a saved SELECT. costly keeps dosa at 120. idli at 40 stays out."
tags: ["sql","view","procedure"]
code: none
---

## Why it matters

You write the same filter again and again: price at least 100. Repeat that WHERE in every query, and one day someone writes 80. A view gives that SELECT a name. Where you'll see this in a real job: a report, a screen, and another team all read that name, without every column of the base table. An interviewer asks whether a view is a copy of the rows, and why a procedure header is different on MySQL and Postgres.

## Definition

A view is a saved SELECT. You write the view's name. The engine runs the inner SELECT and returns the current rows. Change the base table, and the next read shows the new number. The view did not freeze the old 120.

The view in this lesson is `costly`. It takes name and price from dish where the price is at least 100. Dosa at 120 comes in. Idli at 40 stays out, because 40 is smaller. The output is one line: dosa and 120.

CREATE VIEW runs on SQLite, Postgres, and MySQL. The shape matches on all three: CREATE VIEW name AS SELECT .... Reading matches too: SELECT columns FROM view_name. A view sits in the FROM clause the way a table sits there.

A stored procedure is a named block that runs inside the engine. You keep several statements together, and the app makes one call. This CI run does not execute a procedure. SQLite has no CREATE PROCEDURE. The build runs only the view script.

A MySQL procedure is created with CREATE PROCEDURE. The body sits between BEGIN and END. The call word is CALL. An argument can be IN, OUT, or INOUT. An OUT argument returns a value to the app after the call.

On Postgres the usual form is CREATE FUNCTION. The language is plpgsql. You call the function inside SELECT, as in SELECT cheap_count(). From Postgres 11, CREATE PROCEDURE exists too, and its call word is CALL. Do not paste a MySQL header and expect the first line to match. BEGIN/END, the delimiter, and the argument mode are different. A MySQL procedure dropped into Postgres will not keep that header.

The split is direct. A view is a question. A procedure is a piece of work, and that work can include writes. Reading a view leaves the table as it is, unless you run UPDATE through the view. A procedure can change the table.

A simple view of one table, with no GROUP BY, is sometimes updatable on Postgres and on MySQL. `costly` has a WHERE. An INSERT through that kind of view can land a row the view itself will hide. In this course, read the view. Write the dish table. WITH CHECK OPTION, on some engines, stops an update from pushing a row out of the view. This script does not need that clause, because the write goes to the base table.

On the job a view hides columns. The team needs name and price. A cost column lives on the base table. You grant SELECT on the view, and you withhold it on the table. A procedure earns its place when several statements must share one transaction, and every app must use the same order. A small filter is a view. A long piece of work is a procedure or a function. Keep those two tools apart.

MySQL and Postgres agree on the view. They disagree on the procedure header. SQLite runs the view and has no procedure. The checked piece in this build is the view.

## Example

Brute force remembers dosa and skips the WHERE. The better step writes `price >= 100` by hand on every query. The optimal step saves that SELECT as the view `costly` and reads the view. The filter lives in one place. The build runs this script.

The menu is dosa at 120 and idli at 40. The view keeps rows whose price is at least 100.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
CREATE VIEW costly AS SELECT name, price FROM dish WHERE price >= 100;
SELECT name, price FROM costly;
```

**Expected output**

```output
name|price
dosa|120
```

CREATE TABLE builds dish. id is the primary key. name and price are required. INSERT stores dosa at 120 and idli at 40. CREATE VIEW costly saves the inner SELECT. SELECT name, price FROM costly runs that saved SELECT. 120 passes the test. 40 fails. The output is one row.

The view did not copy the row. Change the price on dish, and the next SELECT FROM costly shows the new number. Set 120 to 90. costly comes back empty, because 90 is below 100. Idli was already out.

This script does not create a procedure. SQLite does not know that statement. On MySQL you write CREATE PROCEDURE and CALL it. On Postgres you write CREATE FUNCTION and call it from SELECT. Both products do the same work for this view: costly keeps dosa.

## Dry run

The rows are id 1 dosa 120 and id 2 idli 40. The view's WHERE is `price >= 100`. 120 is in. 40 is out. The SELECT asks for name and price, and it leaves id behind. The output header is name|price. One line: dosa|120.

Now set the dosa price to 90, and leave the view untouched. The next read of costly is empty. The view had not stored 120. It had stored the test. Idli's 40 failed before, and it still fails.

MySQL and Postgres both run this CREATE VIEW. SQLite does too, and the CI pipe table is the one above. A procedure is absent from this file, because SQLite errors on CREATE PROCEDURE. The header difference is in the docs: MySQL uses CALL, and a Postgres function is used with SELECT.

## Common mistakes

- Treating the view as a copy of the rows. Expecting the old dosa to stick in the view after a price change is the wrong picture. The next read sees the new price.
- Pasting a MySQL CREATE PROCEDURE into Postgres. The header, the delimiter, and the call word do not match.
- Looking for idli inside `costly`. 40 fails the test. The view hides that row.
- Inserting through the view and assuming every row is safe on dish. A view with WHERE is a weak place to write. Write the base table.

## Summary

- A view is a saved SELECT. It is not a second copy of the rows. The SELECT runs when you read it.
- `costly` keeps a price of 100 or more. Dosa at 120 is in. Idli at 40 is out.
- CREATE VIEW runs on SQLite, Postgres, and MySQL. That is the piece the build checks.
- A procedure is a name for several statements. SQLite has no CREATE PROCEDURE, so CI does not run one.
- MySQL uses CALL. Postgres usually uses a function, with plpgsql. Do not copy the header across.

The next chapter is query optimization. The plan says whether a lookup is a search or a scan.

## Practice

1. Which row comes back from `costly`, and why is idli missing?

:::answer
Dosa, at price 120. The test is price >= 100. Idli's 40 is below that test, so the view does not keep it. The output is one line.
:::

2. Set the dosa price to 90 and leave the view alone. What does the next read show?

:::answer
costly is empty. The view had not copied 120. It had saved the WHERE. 90 fails the test, so no row comes back.
:::

3. Why does a procedure not run in this build?

:::answer
CI is SQLite. SQLite has no CREATE PROCEDURE. The script runs CREATE VIEW only. MySQL and Postgres build a procedure with different headers, and that header is not in this file.
:::

4. Which job belongs to the view, and which job belongs to the procedure?

:::answer
The view is a question: which rows are costly. The procedure is a piece of work, with several statements, and it can change the table. Keep a small filter in the view. Keep the write on the dish table.
:::

## Interview Q&A

:::qa
Is a view a copy, or a saved SELECT?
---
A view is a saved SELECT. It is not a second copy of the rows. SELECT FROM costly runs the inner WHERE. Change the price on dish, and the next read shows the new number. The old 120 does not stick inside the view.
:::

:::qa
Why does this script's output leave idli out?
---
The view's test is price >= 100. Dosa at 120 passes. Idli at 40 fails. The SELECT asks for name and price, so the id column is absent from the output. One line remains: dosa and 120.
:::

:::qa
Where do MySQL and Postgres differ on procedures?
---
MySQL writes CREATE PROCEDURE, puts the body between BEGIN and END, and runs it with CALL. Postgres usually writes CREATE FUNCTION, sets the language to plpgsql, and calls it from SELECT. From Postgres 11 a procedure exists too. Do not paste a MySQL header into Postgres.
:::

:::qa
What can SQLite run in this chapter?
---
SQLite runs CREATE VIEW, so costly runs in CI. SQLite has no CREATE PROCEDURE, so a procedure line is absent from this build. The pipe table dosa|120 is the SQLite result.
:::

:::qa
Why is INSERT through the view a weak idea?
---
`costly` has a WHERE. A row that fails the test stays hidden from the view, even after it lands on dish. In this course, read from the view and write to dish. WITH CHECK OPTION, on some engines, stops a row from leaving the view.
:::

:::qa
How does a view hide a column?
---
The base table can hold an extra column. The view selects only name and price. Grant the other team SELECT on the view, and withhold it on the table. They never see that extra column. The filter also lives in one place, inside the view.
:::

## Problems

These pages are the official syntax for a view and a procedure. The SQLite page is only the view, because SQLite has no procedure. The MySQL and Postgres headers differ. Read them side by side.

1. [PostgreSQL CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)
2. [PostgreSQL CREATE FUNCTION](https://www.postgresql.org/docs/current/sql-createfunction.html)
3. [PostgreSQL PL/pgSQL](https://www.postgresql.org/docs/current/plpgsql.html)
4. [MySQL CREATE VIEW](https://dev.mysql.com/doc/refman/8.4/en/create-view.html)
5. [MySQL CREATE PROCEDURE](https://dev.mysql.com/doc/refman/8.4/en/create-procedure.html)
6. [SQLite CREATE VIEW](https://www.sqlite.org/lang_createview.html)
