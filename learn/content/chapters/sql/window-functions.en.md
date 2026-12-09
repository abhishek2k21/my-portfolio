---
title: Window functions
slug: window-functions
section: sql
description: SUM OVER a city keeps every row. Chennai runs 2 then 5. ROW_NUMBER is a different column.
tags: [sql, window, row-number]
code: none
---

## Why it matters

GROUP BY collapses a city into one row. Sometimes you need every sale row and the city total beside it. A window function does not delete the row. Where you'll see this in a real job: a fee slip lists each payment and a running total for that student. In this lesson the first Chennai row has qty `2` and running `2`. The second has qty `3` and running `5`. Bengaluru is `1` and `1`.

## Definition

A window function looks at the rows around the current row, grouped by a PARTITION, and leaves the original row in the output. `SUM(qty) OVER (PARTITION BY city ORDER BY qty)` adds the qty so far inside that city. `ROW_NUMBER()` numbers that partition from `1`.

Think of a mess slip. Each plate stays on its own line. A side column says how many plates that city has reached. GROUP BY erases those separate lines.

MySQL and Postgres agree on this shape when the engine knows window functions. MySQL before 8.0 had no `OVER`. Postgres and SQLite run this script. MySQL 8 does too. On old MySQL the same query is an error. SQLite is the engine in CI.

## Example

Brute force computes the total in a second query and adds it in the app. The better plan computes one GROUP BY total and joins it back. The optimal plan is a window, because one SELECT keeps the row and the total.

There are three sale rows.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

```sql
CREATE TABLE sale (city TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES ('Chennai', 2), ('Chennai', 3), ('Bengaluru', 1);
SELECT city, qty, SUM(qty) OVER (PARTITION BY city ORDER BY qty) AS running
FROM sale ORDER BY city, qty;
```

**Expected output**

```output
city|qty|running
Bengaluru|1|1
Chennai|2|2
Chennai|3|5
```

`ORDER BY qty` inside the window makes a running sum. The sum resets when the partition changes. Bengaluru is alone at `1`. Chennai is `2`, then `2+3=5`.

```sql
CREATE TABLE sale (city TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES ('Chennai', 2), ('Chennai', 3), ('Bengaluru', 1);
SELECT city, qty, ROW_NUMBER() OVER (PARTITION BY city ORDER BY qty) AS rn
FROM sale ORDER BY city, qty;
```

**Expected output**

```output
city|qty|rn
Bengaluru|1|1
Chennai|2|1
Chennai|3|2
```

`ROW_NUMBER` does not add. It writes `1`, then `2`. The second Chennai row is number `2`, not the running `5`.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

The input is the same three rows. The second query creates them again, because each script gets a new database. The `5` from the first query does not appear in the second query. `rn` is a new column. The first Chennai line is number `1`. The second line is number `2`. Bengaluru is number `1` because its partition is separate. A new partition resets the number, the same way a running sum resets. Postgres starts this number at `1`. MySQL 8 does too. SQLite does too. MySQL 5.7 does not know `ROW_NUMBER`. The result `ORDER BY city, qty` puts Bengaluru on top. The window `ORDER BY qty` sorts inside the partition. The two ORDER BY clauses are not one job. If the qty values were equal, `ROW_NUMBER` would still assign different numbers, even on a tie. In this lesson the qty values are not equal, so the order is direct. Chennai is `2` then `3`. The running totals are `2` then `5`. The numbers are `1` then `2`. Do not treat those three numbers as one number.

Read it again. The input has three rows. The first query does not erase them. The output also has three rows. GROUP BY would have produced two rows, with Chennai's sum `5` on one line. The window keeps `5` on the third line and leaves the first Chennai line at `2`. That is the difference. Postgres treats `OVER` as standard. MySQL 8 does too. MySQL 5.7 does not know this query. SQLite in CI prints these three lines. If you remove `ORDER BY` from the window, the sum can become the whole partition instead of a running total. This script has `ORDER BY qty`, so the numbers are `2` then `5`.

## Dry run

The insert order is Chennai `2`, Chennai `3`, Bengaluru `1`. The output `ORDER BY city, qty` brings Bengaluru first. Its partition has one row, so the running total is `1` and the number is `1`. In the Chennai partition the smaller qty `2` comes first. The running total is `2`. The number is `1`. The larger qty `3` comes after. The running total is `2+3=5`. The number is `2`. There is no HAVING here. There is no filter. Three rows are three lines. The pipe sits between cells. The header `city|qty|running` belongs to the first query, and `city|qty|rn` belongs to the second.

## Common mistakes

- Treating a window as GROUP BY. The rows are not erased here.
- Treating `ROW_NUMBER` as a running sum. `2` is a number and `5` is the sum.
- Expecting `OVER` to run on MySQL 5.7.
- Treating the window `ORDER BY` as the same job as the result `ORDER BY`. They do different work.

## Summary

- **The row stays.** Three input rows, three output rows.
- **Running.** Chennai is `2`, then `5`. Bengaluru is `1`.
- **Number.** `ROW_NUMBER` writes `1` then `2` on Chennai.
- **Engine.** SQLite runs CI. Postgres and MySQL 8 know `OVER`. MySQL 5.7 does not.
- **GROUP BY.** It turns Chennai into one row. A window does not.

The next piece is keys, where a primary key stops a duplicate row.

## Practice

1. What is the running total on the second Chennai row?

:::answer
`5`. The partition is the city. The first Chennai qty is `2` and the second is `3`. `2+3=5`. `ROW_NUMBER` on that same row is `2`, not the sum.
:::

2. How many output rows does GROUP BY city produce on this input?

:::answer
Two. One Bengaluru and one Chennai. The window keeps three rows. That is the difference. The sum `5` stands alone under GROUP BY, and it sits on the last Chennai line under the window.
:::

3. Which engine runs in CI?

:::answer
SQLite. Postgres and MySQL 8 can run this `OVER`. MySQL 5.7 does not know `OVER`. The pipe table is the SQLite result.
:::

## Interview Q&A

:::qa
How is a window function different from GROUP BY?
---
GROUP BY city turns two Chennai rows into one row. A window leaves them separate and writes the total beside them. In this lesson the output is three lines. Chennai's running total is `2`, then `5`. Bengaluru is `1`. If you only want the city total, GROUP BY is enough.
:::

:::qa
What does SUM OVER ORDER BY qty do?
---
The partition is the city. The rows of that city add up in qty order. On Chennai that is `2`, then `2+3=5`. Without `ORDER BY` the window can return one sum for the whole partition, not a running total. This script has the order, so there are two different numbers.
:::

:::qa
Why is ROW_NUMBER not the running sum?
---
It counts from `1`. It does not add. The second Chennai row is number `2`. The running total on that same row is `5`. The two columns answer different questions. In an interview, name the function, then the partition, then the order.
:::

:::qa
Where do MySQL and Postgres differ here?
---
Postgres and SQLite run this `OVER`. MySQL 8 does too. MySQL 5.7 treats `OVER` as a syntax error. The default isolation difference does not change this query, because there is no second session. CI is SQLite, so the pipe table is that result.
:::

:::qa
Why are there three output rows?
---
The SELECT did not remove a row. A window aggregate does not erase rows either. GROUP BY does. Bengaluru and both Chennai lines all print. Under the header, each line is one input row with an extra column.
:::

## Problems

Open the docs and read the page for `OVER`. These are the practice links.

1. [PostgreSQL window tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)
2. [PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html)
3. [SQLite window functions](https://www.sqlite.org/windowfunctions.html)
4. [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-functions.html)
5. [MySQL window descriptions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html)
6. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
