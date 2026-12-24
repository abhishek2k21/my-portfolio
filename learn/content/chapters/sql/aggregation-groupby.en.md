---
title: "Aggregation and GROUP BY"
slug: aggregation-groupby
section: sql
description: "GROUP BY turns two Chennai rows into one total, and HAVING drops the rest."
tags: ["sql","group-by","having","sum"]
code: none
---

## Why it matters

A raw list of individual sales is rarely the final answer—usually you want one summary number per city. `GROUP BY` collapses all rows for each city into a single group, `SUM` adds up the quantities inside each group, and `HAVING` decides which groups to keep after the addition. In a real-world job, you report a daily total per city instead of printing every plate on its own line; in interviews, you are asked why Bengaluru disappeared from the output and whether `WHERE` could have done the same job.

## Definition

An aggregate function computes a single value across multiple rows: `SUM(qty)` totals the `qty` column, `COUNT(*)` counts rows, and `AVG(qty)` divides the sum by the count. This query uses `SUM` over three input rows: Chennai (`2`), Chennai (`3`), and Bengaluru (`1`).

`GROUP BY city` creates one bucket per distinct city—Chennai's group holds `2` and `3`, while Bengaluru's holds `1`. Once grouped, you have two groups rather than three rows, with `SUM(qty)` equal to `5` for Chennai and `1` for Bengaluru.

`HAVING` filters groups *after* aggregation: `HAVING SUM(qty) >= 3` keeps Chennai because `5` is at least `3`, and drops Bengaluru because `1` is not. By contrast, `WHERE` filters individual rows *before* grouping. This script has no `WHERE` clause; if it had `WHERE qty >= 3`, Chennai's row of `2` would be dropped before summing (leaving Chennai with `3`, which still passes `HAVING`) and Bengaluru's `1` would drop too—producing a different calculation from summing first and filtering small groups afterward.

The alias `plates` names the output column, so the header prints `city|plates` instead of the raw `SUM(qty)` expression. `ORDER BY city` sorts whichever groups survive `HAVING`, though here only Chennai remains.

Postgres rejects any selected column that is neither listed in `GROUP BY` nor wrapped in an aggregate function, and MySQL enforces the same rule when `ONLY_FULL_GROUP_BY` is enabled (older MySQL with that mode off, as well as SQLite, may pick an arbitrary value from the group). Here, `SELECT` only picks `city`—which is the `GROUP BY` key—so the query is valid across MySQL, Postgres, and SQLite. Note also that `SUM` ignores `NULL` values, though none of these quantities is `NULL`.

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

Three sale rows. Chennai has 2 and 3. Bengaluru has 1.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

```sql
CREATE TABLE sale (city TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES ('Chennai', 2), ('Chennai', 3), ('Bengaluru', 1);
SELECT city, SUM(qty) AS plates FROM sale GROUP BY city HAVING SUM(qty) >= 3 ORDER BY city;
```

**Expected output**

```output
city|plates
Chennai|5
```

Read the input before the total. The first Chennai row contributes 2. The second contributes 3. Added, that group is 5. Bengaluru contributes 1, and that group is 1. HAVING compares those totals with 3. 5 stays. 1 goes. The output has one line, Chennai|5. The name plates comes from AS plates. There is no Bengaluru line, and there is no line that still shows the separate 2 and 3. GROUP BY erased the detail rows. A window function, in a later chapter, can keep those rows and still show a total. This query does not.

The build runs this on a fresh SQLite database. CREATE and INSERT print nothing. The SELECT prints the one group that survived. If you remove HAVING, the same sums are Chennai 5 and Bengaluru 1, and ORDER BY city would print Bengaluru first because B comes before C. The fence includes HAVING, so Bengaluru is absent.

## Dry run

Start with three rows: Chennai 2, Chennai 3, Bengaluru 1. Group by city. The Chennai bucket receives 2, then 3. Its sum is 5. The Bengaluru bucket receives 1. Its sum is 1. HAVING asks whether the sum is at least 3. Chennai passes. Bengaluru fails and leaves. ORDER BY city has only Chennai left, so the print is city|plates and then Chennai|5. The 2 and the 3 are not separate output lines. They exist only inside the sum. If you wanted both cities, the HAVING line is the piece to remove, and the result would no longer match this fence.

## Common mistakes

- Thinking HAVING runs before the add. It sees 5 and 1, not the original three rows.
- Selecting qty next to city without SUM or GROUP BY. Postgres rejects that. MySQL rejects it when ONLY_FULL_GROUP_BY is on.
- Reading plates as a stored column. It is the alias of SUM(qty). The table has city and qty.
- Using WHERE SUM(qty) >= 3. WHERE cannot see the aggregate. The filter on the total is HAVING.
- Treating COUNT and SUM as the same number. COUNT of Chennai's rows is 2. SUM of the quantities is 5.

## Summary

- **Groups.** GROUP BY city makes one Chennai group and one Bengaluru group.
- **SUM.** Chennai is 2 plus 3, which is 5. Bengaluru is 1.
- **HAVING.** The test runs after the sum and drops Bengaluru because 1 is under 3.
- **WHERE.** WHERE would drop rows before the sum. This script does not use it.
- **Engines.** Postgres always rejects a bare extra column. MySQL does too when ONLY_FULL_GROUP_BY is on. city is legal because it is the group key.

The next chapter brings a dish row and a sale row together when the ids match.

## Practice

1. What is Chennai's total, and which input rows make it?

:::answer
The total is 5. The input rows are Chennai 2 and Chennai 3. SUM adds those quantities. The output name of that sum is plates, so the line is Chennai|5.
:::

2. Why is Bengaluru missing from the output?

:::answer
Bengaluru's group sums to 1. HAVING SUM(qty) >= 3 runs after the group and drops a total under 3. The row was inserted. The group failed the later test.
:::

3. What is the difference between WHERE and HAVING here?

:::answer
WHERE filters rows before GROUP BY. HAVING filters groups after SUM. This script has no WHERE, so both Chennai quantities enter the sum. HAVING then drops Bengaluru's total of 1.
:::

4. Why is selecting city legal?

:::answer
city is the GROUP BY key, so each output row has one city. A bare qty would not be legal on Postgres, or on MySQL with ONLY_FULL_GROUP_BY, because one group can hold two quantities. SUM(qty) is the legal way to turn those two into one value.
:::

## Interview Q&A

:::qa
What does GROUP BY change about the three rows?
---
It collapses them into one row per city. Chennai's two sales become one group. Bengaluru's one sale becomes another group. After that, SUM can return one number per group. The original three lines are not the output shape.
:::

:::qa
Why is the output Chennai|5 and not two Chennai lines?
---
SUM(qty) adds 2 and 3 inside the Chennai group and returns 5 once. AS plates names that value in the header. GROUP BY does not keep a line per sale. If you need every sale and a total beside it, that is a window, and this chapter is the collapse.
:::

:::qa
Why does HAVING drop Bengaluru but keep Chennai?
---
HAVING sees the sums, which are 5 and 1. The test is SUM(qty) >= 3. 5 passes and 1 fails. Bengaluru was a real input row. It lost after the aggregate, not because the INSERT skipped it.
:::

:::qa
Where do MySQL and Postgres disagree on GROUP BY?
---
Postgres rejects a selected column that is not grouped and not aggregated. MySQL does the same when ONLY_FULL_GROUP_BY is on, which is the modern default. With that mode off, older MySQL may return an arbitrary value for the bare column. This query selects city, the group key, so both engines accept it.
:::

:::qa
How would COUNT differ from SUM on this table?
---
COUNT(*) counts rows in the group. Chennai has two rows, so the count is 2. SUM(qty) adds the quantities, 2 plus 3, so the sum is 5. AVG would be 2.5. The script asks for the sum, and the printed number is 5 under the name plates.
:::

:::qa
What would ORDER BY city do if HAVING were gone?
---
Both groups would remain: Bengaluru with 1 and Chennai with 5. ORDER BY city sorts names, so Bengaluru would be the first line and Chennai the second. The fence has HAVING, so that Bengaluru line is not part of the checked output.
:::

## Problems

Read these next. They are the official pages for GROUP BY, aggregates, and HAVING.

1. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
2. [PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
5. [MySQL aggregate functions](https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html)
6. [SQLite aggregate functions](https://www.sqlite.org/lang_aggfunc.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
