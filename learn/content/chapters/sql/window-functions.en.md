---
title: "Window functions"
slug: window-functions
section: sql
description: "A window keeps every sale and adds a running total beside it."
tags: ["sql","window","over","row-number"]
code: none
---

## Why it matters

`GROUP BY` collapses Chennai's two sales into a single summary row, which is great until you still need each individual sale along with a running total beside it. A window function computes a value across a set of related rows without collapsing them away. In a real-world job, you see this on payment or order ledgers where every line item remains visible and a running balance sits in the next column; in interviews, you will be asked why the first Chennai row shows `2` and the second shows `5`, and why those numbers are not row numbers.

## Definition

A **window** is the set of rows a function can see relative to the current row, while keeping every row in the final result. `OVER` defines that window: `PARTITION BY city` splits the rows into one partition per city without deleting any rows, and `ORDER BY` inside `OVER` sorts the rows within each partition. Keep in mind that this inner `ORDER BY` only controls how the window calculates—the final output order is still controlled by the `ORDER BY` at the end of the `SELECT`.

`SUM(qty) OVER (PARTITION BY city ORDER BY qty)` computes a running total because `ORDER BY qty` is present inside `OVER`, which sets the default frame from the first row of the partition through the current row. Without that inner `ORDER BY`, the same `SUM` would return the full city total (`5`) on every Chennai row; with it, Chennai prints `2` and then `5`.

`ROW_NUMBER()` assigns a sequential position starting at `1` inside each partition rather than summing quantities. Even if two quantities were tied, `ROW_NUMBER()` would still assign distinct numbers (`RANK()` is what shares a number on a tie, though this dataset has no ties). Notice that `5` in the first query is a running sum, while `2` in the second query is a row position—they answer completely different questions.

MySQL 8, Postgres, and SQLite all support `OVER` (older MySQL 5.7 does not). Since the build runner executes each script on a fresh SQLite database, the second script re-inserts the three sales from scratch and does not carry over anything from the first query.

## Example

Brute force adds the total in a second pass outside SQL, the better step computes the group total and joins it back, and the optimal step is one window, because one SELECT keeps the row and adds the total.

Three sale rows.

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

The input order is Chennai 2, Chennai 3, Bengaluru 1. The result order is ORDER BY city, qty, so Bengaluru comes first. Bengaluru's partition has one row. qty is 1 and the running sum is 1. Chennai's partition is sorted by qty, so 2 comes before 3. The first Chennai row sees only 2, so running is 2. The second sees 2 and 3, so running is 5. Three input rows, three output rows. GROUP BY would have printed two rows. The window did not collapse them.

ORDER BY qty inside the window builds the running sum. The sum resets when the partition changes. Bengaluru is alone at 1. Chennai is 2, then 2+3=5.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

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

ROW_NUMBER does not add. It writes 1, then 2. Chennai's second row is number 2, not the running 5.

The second script creates the table again, because each script has a new database. The first query's 5 does not appear here. rn is a new column. Bengaluru is number 1 because its partition is separate. Chennai's first line is number 1. Chennai's second line is number 2. The partition resets the number the same way it reset the running sum. Postgres starts this number at 1. MySQL 8 does too. SQLite does too. MySQL 5.7 does not know ROW_NUMBER. The result ORDER BY city, qty puts Bengaluru on top. The window ORDER BY qty sorts inside the partition. Those two ORDER BY clauses do different jobs. If two qty values were equal, ROW_NUMBER would still assign different numbers. This lesson has no equal qty, so the order is direct: 2 then 3 in Chennai, running 2 then 5, numbers 1 then 2. Do not treat those three figures as one column.

## Dry run

Inserted order is Chennai 2, Chennai 3, Bengaluru 1. The output ORDER BY city, qty prints Bengaluru first. Its partition has one row, so running is 1 and the row number is 1. In Chennai the smaller qty 2 comes first. Running is 2. The row number is 1. The larger qty 3 comes next. Running is 2+3, which is 5. The row number is 2. There is no HAVING and no WHERE. Three rows stay three lines. A pipe sits between cells. The first header is city|qty|running. The second header is city|qty|rn. 5 is a sum. 2 on the number column is a position. Do not merge them into one column. SQLite prints these pipe tables. Postgres and MySQL 8 run the same shape. MySQL 5.7 stops on OVER. Change a qty and the old 5 is stale. Add the quantities again.

## Common mistakes

- Expecting GROUP BY shape. The window keeps three lines. The collapse would keep two.
- Reading 5 as a row number. 5 is 2 plus 3. The row number of that same sale is 2, in the other query.
- Mixing the two ORDER BY clauses. The one inside OVER sorts the partition. The one at the end sorts the print.
- Carrying the first script's 5 into the second script. The second script inserts the rows again on a new database.
- Running this on MySQL 5.7. OVER arrives in MySQL 8. Postgres and SQLite already have it.

## Summary

- **Keep the row.** A window adds a value and does not erase the sale. Three rows stay three lines.
- **Running sum.** Chennai shows 2, then 5. Bengaluru shows 1. The sum resets with the city.
- **Frame.** ORDER BY inside OVER makes the sum grow through the current row. Without it, both Chennai lines would show 5.
- **Row number.** ROW_NUMBER restarts at 1 per city. Chennai's second line is 2, which is not the sum 5.
- **Engines.** Postgres, MySQL 8, and SQLite understand OVER. MySQL 5.7 does not. The build runs SQLite.

The next chapter is the key that identifies one row, and the key that points at a row in another table.

## Practice

1. Why does the first Chennai line show running 2, not 5?

:::answer
ORDER BY qty inside OVER sorts Chennai as 2 then 3. The frame includes rows up to the current one. The first row sees only 2, so running is 2. The next row sees 2 and 3, so running is 5.
:::

2. What does ROW_NUMBER print for the same three rows?

:::answer
Bengaluru is 1. Chennai's qty 2 is 1, because the number restarts in that city. Chennai's qty 3 is 2. The header is city|qty|rn. None of those numbers is the sum 5.
:::

3. Why are there three output lines, not two?

:::answer
A window does not collapse the group. PARTITION BY city only decides which rows the function sees. GROUP BY would print one Chennai row. This SELECT prints both Chennai sales and the Bengaluru sale.
:::

4. Why is the 5 missing from the second output?

:::answer
The second script runs on a new database and inserts the three rows again. It selects ROW_NUMBER, not SUM. The 5 belonged to the first query's running column and is not in this result.
:::

## Interview Q&A

:::qa
How is a window different from GROUP BY?
---
GROUP BY collapses each city to one row. A window keeps every sale and adds a calculation beside it. On this input, GROUP BY city would return two rows. Both window queries return three rows: Bengaluru 1, Chennai 2, and Chennai 3.
:::

:::qa
Why is the running total 2 and then 5?
---
PARTITION BY city isolates Chennai. ORDER BY qty inside OVER puts 2 before 3. The default frame sums from the start of the partition through the current row. The first Chennai row sums to 2. The second sums 2 and 3, which is 5. Bengaluru is a different partition, so its running value is 1, not part of the Chennai sum.
:::

:::qa
What would the Chennai lines show without ORDER BY inside OVER?
---
SUM(qty) OVER (PARTITION BY city) has no inner order, so each Chennai row sees the whole city total. Both Chennai lines would show 5. The script includes ORDER BY qty, which is why you see the growing 2 and then 5. The print ORDER BY is a separate clause and does not create that frame.
:::

:::qa
What is the difference between the 5 and the row number 2?
---
5 is SUM of the quantities 2 and 3. It appears in the running column of the first query. 2 in the second query is ROW_NUMBER of Chennai's second row. It is a position, starting at 1 in each city. The same sale can have a sum of 5 and a position of 2. They answer different questions.
:::

:::qa
Where do MySQL and Postgres disagree on windows?
---
Postgres and MySQL 8 both accept OVER, and SQLite does too. MySQL 5.7 has no window functions, so this script fails there. The words of the plan are not the topic here. The shape of the result, three rows with a running sum or a row number, is what MySQL 8 and Postgres share. The fence is the SQLite print.
:::

:::qa
What happens on a tie?
---
This lesson has distinct quantities, so the order inside Chennai is simply 2 then 3. If two rows shared a qty, ROW_NUMBER would still give them different numbers. RANK would give them the same number. The running SUM with the default RANGE frame would also include peers that share the ORDER BY value. You do not see that case in these fences.
:::

## Problems

Read these next. They are the official pages for window functions on each engine.

1. [PostgreSQL window tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)
2. [PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-functions.html)
5. [MySQL window function descriptions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html)
6. [SQLite window functions](https://www.sqlite.org/windowfunctions.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
