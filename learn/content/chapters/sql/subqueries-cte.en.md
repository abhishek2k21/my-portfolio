---
title: "Subqueries and CTEs"
slug: subqueries-cte
section: sql
description: "A CTE names an inner query. costly keeps dosa and drops idli."
tags: ["sql","cte","with","subquery"]
code: none
---

## Why it matters

Some queries are naturally two-step problems: first isolate the expensive dishes, then read from that shortlist. While you can nest the first query inside the second, a Common Table Expression (CTE) gives the inner result a clean name so the outer query reads like plain English instead of a tangle of parentheses. In a real-world job, reports often build a filtered dataset once and then sort or join it; in interviews, you will be asked whether that CTE name behaves like a real table that persists after the query finishes.

## Definition

A subquery is simply a query nested inside another query, where the inner query produces rows for the outer query to consume. A Common Table Expression—written with `WITH`—assigns a temporary name to that inner result for the remainder of that single statement; in this script, that name is `costly`.

`costly` is not a stored table. Unlike `CREATE TABLE`, `WITH` does not persist anything—as soon as the statement finishes, `costly` disappears, so the next statement cannot `SELECT` from it unless it defines it again. MySQL 8, Postgres, and SQLite all support `WITH`, whereas older MySQL 5.7 does not. (Recursive `WITH` for walking tree structures is covered later; here the CTE is just a named filter.)

In this script, the inner query scans `dish` and keeps rows where `price >= 100`: `dosa` at `120` passes, while `idli` at `40` fails and never enters `costly`. The outer query then reads `name` and `price` from `costly` and sorts by `name`, returning `dosa|120`. You would get the exact same output from `SELECT name, price FROM dish WHERE price >= 100`, so the CTE's value here is readability—and when an inner query is referenced multiple times, naming it also avoids repeating the logic.

You can also place an unnamed subquery directly inside `FROM`, or put a scalar subquery inside `WHERE` (such as `price >= (SELECT MAX(price) FROM dish)`). `WITH` simply puts the name up front, which makes multi-step queries much easier to read.

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

The input menu has dosa at 120 and idli at 40. The CTE keeps rows whose price is at least 100.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
WITH costly AS (SELECT id, name, price FROM dish WHERE price >= 100)
SELECT name, price FROM costly ORDER BY name;
```

**Expected output**

```output
name|price
dosa|120
```

Read the statement from WITH, not from the outer SELECT. costly is defined as a SELECT of id, name, and price from dish, with WHERE price >= 100. dosa has price 120, so dosa is in the set. idli has price 40, so idli is not. The outer SELECT does not look at dish again. It looks at costly. It prints name and price, ordered by name. There is one name, so the order does not swap anything. The line is dosa|120. id is in the CTE and is not in the output, because the outer list does not ask for it.

The build runs this on a fresh SQLite database. dish exists only because this script creates it. costly exists only while the statement runs. If you tried to SELECT from costly in a second statement, SQLite would say the table is missing. Postgres would say the same. MySQL 8 would say the same. The name is not a table you migrate.

## Dry run

Insert dosa at 120 and idli at 40. Open the CTE. Test dosa: 120 >= 100, keep it, with id 1, name dosa, price 120. Test idli: 40 >= 100 is false, drop it. The named set now has one row. The outer query reads that row, takes name and price, and sorts by name. Print the header name|price and the line dosa|120. Nothing in the output is idli. Nothing in the output is the id. If the cut were price >= 40, both dishes would enter costly and ORDER BY name would print dosa then idli. The script's cut is 100, so the second line does not exist.

## Common mistakes

- Treating costly as a table that remains for the next query. It dies with the statement.
- Looking for idli in the output. 40 failed price >= 100, so idli never entered the CTE.
- Editing the outer WHERE and forgetting the filter is inside the CTE. The outer query has no WHERE.
- Expecting MySQL 5.7 to run WITH. It cannot. MySQL 8, Postgres, and SQLite can.
- Selecting a column the CTE did not produce. The outer query can use id, name, and price, because those are the inner list. It cannot use a column the inner SELECT dropped.

## Summary

- **Inner query.** A subquery is a query inside a query. This one keeps price >= 100.
- **Name.** WITH costly names that result for the rest of the statement.
- **Not stored.** costly is not a table. idli at 40 never enters it. dosa at 120 does.
- **Outer read.** SELECT name, price FROM costly prints dosa|120 and does not read dish again.
- **Engines.** MySQL 8, Postgres, and SQLite accept WITH. MySQL 5.7 does not. The build runs SQLite.

The next chapter keeps every sale row and adds a running total beside it, instead of collapsing the city.

## Practice

1. Which input row enters costly, and which does not?

:::answer
dosa at 120 enters, because 120 >= 100. idli at 40 does not. The output is one line, dosa|120. The id is inside the CTE and is not printed.
:::

2. Is costly still there after the statement?

:::answer
No. WITH names the result for that statement only. A later statement that selects from costly fails, on SQLite, on Postgres, and on MySQL 8. CREATE TABLE would have stored it. This script does not.
:::

3. What does the outer query actually read?

:::answer
It reads costly, not dish. The filter already ran inside the CTE. The outer list is name and price, ordered by name. That is why the header is name|price and the only line is dosa|120.
:::

4. Which MySQL versions understand this script?

:::answer
MySQL 8 understands WITH. MySQL 5.7 does not. Postgres and SQLite understand it. The build runs the script on SQLite, so the fence is the SQLite result.
:::

## Interview Q&A

:::qa
What is a subquery?
---
A subquery is a query inside a query. The inner query produces rows or one value. The outer query uses that result. In this chapter the inner query is the SELECT inside WITH, and it keeps dishes whose price is at least 100.
:::

:::qa
What is a CTE, and why is it not a table?
---
A common table expression is the named form of that inner result, written with WITH. costly lives for one statement and then disappears. It is not created with CREATE TABLE, and the next statement cannot see it. The name is for reading the step, and for using the result more than once without copying the inner text.
:::

:::qa
Why does the output contain dosa and not idli?
---
The CTE filter is price >= 100. dosa is 120, so it stays. idli is 40, so it is dropped before the outer query runs. ORDER BY name has only one row to sort. The printed line is dosa|120.
:::

:::qa
How is WITH different from a subquery in FROM?
---
Both can feed an outer SELECT. A subquery in FROM hides the logic in parentheses. WITH names it first: costly AS (...), then SELECT ... FROM costly. The rows are the same in this lesson. The name is the difference you read.
:::

:::qa
Where do MySQL and Postgres disagree on WITH?
---
Postgres has had WITH for a long time, including recursive WITH. MySQL added WITH in MySQL 8. MySQL 5.7 rejects this script. SQLite accepts it, and SQLite is what the build runs. Do not promise a MySQL 5.7 server that this statement will parse.
:::

:::qa
What columns can the outer query use?
---
The CTE selects id, name, and price, so those three names exist on costly. The outer query asks for name and price only, which is why id is absent from the fence. A column that the inner SELECT did not list is not on costly, even if dish has it.
:::

## Problems

Read these next. They are the official pages for WITH on Postgres, MySQL, and SQLite.

1. [PostgreSQL WITH](https://www.postgresql.org/docs/current/queries-with.html)
2. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
3. [PostgreSQL subqueries](https://www.postgresql.org/docs/current/functions-subquery.html)
4. [MySQL WITH](https://dev.mysql.com/doc/refman/8.4/en/with.html)
5. [MySQL subqueries](https://dev.mysql.com/doc/refman/8.4/en/subqueries.html)
6. [SQLite WITH](https://www.sqlite.org/lang_with.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
