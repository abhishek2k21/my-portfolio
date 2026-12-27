---
title: "Window functions"
slug: window-functions
section: sql
description: "Keep every row while computing running totals, RANK vs DENSE_RANK vs ROW_NUMBER, LAG/LEAD, and top-N per group."
tags: ["sql","window","over","row-number","lag","lead","rank"]
code: none
---

## Why it matters

`GROUP BY` collapses Chennai's sales into a single summary row, which is great until you still need every individual sale alongside a running total, a rank, or yesterday's quantity. A **window function** computes a value across a related set of rows without collapsing them away. In production, you use window functions for ledgers, leaderboards with ties, day-over-day comparisons (`LAG`/`LEAD`), and top-N-per-group reports—and interviews frequently test the difference between `ROW_NUMBER`, `RANK`, and `DENSE_RANK`.

## Definition

Think of a **window** like a sliding glass frame over a spreadsheet: each row looks through that frame at its neighbors (for example, all rows in the same city) and writes a calculated value in a new column without deleting any rows. `OVER (...)` defines the frame: `PARTITION BY city` splits rows into separate groups per city, and `ORDER BY` inside `OVER` sets the calculation order within each partition. That inner `ORDER BY` does *not* guarantee the final display order—keep a separate `ORDER BY` at the end of the `SELECT`.

- **Running totals:** `SUM(qty) OVER (PARTITION BY city ORDER BY day)` uses the default frame `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, summing from the start of the partition through the current row *and* any peers tied on the `ORDER BY` key (use `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` if you want strict row-by-row accumulation when `ORDER BY` has ties). Without the inner `ORDER BY`, `SUM` repeats the entire city total on every row.
- **Ranking (`ROW_NUMBER` vs `RANK` vs `DENSE_RANK`):** Imagine a race where two runners tie for second place. `ROW_NUMBER()` breaks ties arbitrarily (`1, 2, 3, 4`). `RANK()` gives both tied runners `2` and skips `3` (`1, 2, 2, 4`), just like Olympic medals. `DENSE_RANK()` gives both tied runners `2` and assigns `3` to the next runner with no gap (`1, 2, 2, 3`).
- **Neighbor access (`LAG` / `LEAD`):** Like flipping one page backward or forward in a ledger, `LAG(qty)` reads the previous row in the partition and `LEAD(qty)` reads the next row, returning `NULL` at partition boundaries.
- **Top-N per group:** Because SQL evaluates `WHERE` *before* window functions, you cannot write `WHERE ROW_NUMBER() OVER (...) <= 2` directly. Instead, compute the rank inside a `WITH` CTE and filter `WHERE rn <= 2` in the outer query.

PostgreSQL, MySQL 8+, and SQLite 3.25+ all support these window functions (older MySQL 5.7 does not).

## Example

All four queries below share this 6-row `sale` table (note the tie in Chennai where Bala and Chitra both have `qty = 3`):

| city | day | rep | qty |
| --- | --- | --- | --- |
| Chennai | 1 | Asha | 2 |
| Chennai | 2 | Bala | 3 |
| Chennai | 3 | Chitra | 3 |
| Chennai | 4 | Deepa | 5 |
| Bengaluru | 1 | Esha | 1 |
| Bengaluru | 2 | Farhan | 4 |

### 1. Running total per city (Dialect: SQLite 3; compatible with PostgreSQL, MySQL 8+)

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL 8+)
CREATE TABLE sale (city TEXT NOT NULL, day INTEGER NOT NULL, rep TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES
  ('Chennai', 1, 'Asha', 2),
  ('Chennai', 2, 'Bala', 3),
  ('Chennai', 3, 'Chitra', 3),
  ('Chennai', 4, 'Deepa', 5),
  ('Bengaluru', 1, 'Esha', 1),
  ('Bengaluru', 2, 'Farhan', 4);
SELECT city, day, qty, SUM(qty) OVER (PARTITION BY city ORDER BY day) AS running
FROM sale ORDER BY city, day;
```

**Expected output**

```output
city|day|qty|running
Bengaluru|1|1|1
Bengaluru|2|4|5
Chennai|1|2|2
Chennai|2|3|5
Chennai|3|3|8
Chennai|4|5|13
```

### 2. `ROW_NUMBER` vs `RANK` vs `DENSE_RANK` on ties (Dialect: SQLite 3; compatible with PostgreSQL, MySQL 8+)

Here `ORDER BY qty` inside `OVER` creates a tie at `qty = 3` in Chennai. Watch how `rn`, `rnk`, and `drnk` diverge on Deepa (`qty = 5`).

| city | day | rep | qty |
| --- | --- | --- | --- |
| Chennai | 1 | Asha | 2 |
| Chennai | 2 | Bala | 3 |
| Chennai | 3 | Chitra | 3 |
| Chennai | 4 | Deepa | 5 |
| Bengaluru | 1 | Esha | 1 |
| Bengaluru | 2 | Farhan | 4 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL 8+)
CREATE TABLE sale (city TEXT NOT NULL, day INTEGER NOT NULL, rep TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES
  ('Chennai', 1, 'Asha', 2),
  ('Chennai', 2, 'Bala', 3),
  ('Chennai', 3, 'Chitra', 3),
  ('Chennai', 4, 'Deepa', 5),
  ('Bengaluru', 1, 'Esha', 1),
  ('Bengaluru', 2, 'Farhan', 4);
SELECT city, rep, qty,
  ROW_NUMBER() OVER (PARTITION BY city ORDER BY qty, day) AS rn,
  RANK() OVER (PARTITION BY city ORDER BY qty) AS rnk,
  DENSE_RANK() OVER (PARTITION BY city ORDER BY qty) AS drnk
FROM sale ORDER BY city, qty, day;
```

**Expected output**

```output
city|rep|qty|rn|rnk|drnk
Bengaluru|Esha|1|1|1|1
Bengaluru|Farhan|4|2|2|2
Chennai|Asha|2|1|1|1
Chennai|Bala|3|2|2|2
Chennai|Chitra|3|3|2|2
Chennai|Deepa|5|4|4|3
```

### 3. `LAG` and `LEAD` for previous and next day (Dialect: SQLite 3; compatible with PostgreSQL, MySQL 8+)

| city | day | rep | qty |
| --- | --- | --- | --- |
| Chennai | 1 | Asha | 2 |
| Chennai | 2 | Bala | 3 |
| Chennai | 3 | Chitra | 3 |
| Chennai | 4 | Deepa | 5 |
| Bengaluru | 1 | Esha | 1 |
| Bengaluru | 2 | Farhan | 4 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL 8+)
CREATE TABLE sale (city TEXT NOT NULL, day INTEGER NOT NULL, rep TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES
  ('Chennai', 1, 'Asha', 2),
  ('Chennai', 2, 'Bala', 3),
  ('Chennai', 3, 'Chitra', 3),
  ('Chennai', 4, 'Deepa', 5),
  ('Bengaluru', 1, 'Esha', 1),
  ('Bengaluru', 2, 'Farhan', 4);
SELECT city, day, qty,
  LAG(qty) OVER (PARTITION BY city ORDER BY day) AS prev_qty,
  LEAD(qty) OVER (PARTITION BY city ORDER BY day) AS next_qty
FROM sale ORDER BY city, day;
```

**Expected output**

```output
city|day|qty|prev_qty|next_qty
Bengaluru|1|1|NULL|4
Bengaluru|2|4|1|NULL
Chennai|1|2|NULL|3
Chennai|2|3|2|3
Chennai|3|3|3|5
Chennai|4|5|3|NULL
```

### 4. Top-2 sales per city using a CTE (Dialect: SQLite 3; compatible with PostgreSQL, MySQL 8+)

| city | day | rep | qty |
| --- | --- | --- | --- |
| Chennai | 1 | Asha | 2 |
| Chennai | 2 | Bala | 3 |
| Chennai | 3 | Chitra | 3 |
| Chennai | 4 | Deepa | 5 |
| Bengaluru | 1 | Esha | 1 |
| Bengaluru | 2 | Farhan | 4 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL 8+)
CREATE TABLE sale (city TEXT NOT NULL, day INTEGER NOT NULL, rep TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES
  ('Chennai', 1, 'Asha', 2),
  ('Chennai', 2, 'Bala', 3),
  ('Chennai', 3, 'Chitra', 3),
  ('Chennai', 4, 'Deepa', 5),
  ('Bengaluru', 1, 'Esha', 1),
  ('Bengaluru', 2, 'Farhan', 4);
WITH ranked AS (
  SELECT city, rep, qty,
    ROW_NUMBER() OVER (PARTITION BY city ORDER BY qty DESC, day ASC) AS rn
  FROM sale
)
SELECT city, rep, qty, rn FROM ranked WHERE rn <= 2 ORDER BY city, rn;
```

**Expected output**

```output
city|rep|qty|rn
Bengaluru|Farhan|4|1
Bengaluru|Esha|1|2
Chennai|Deepa|5|1
Chennai|Bala|3|2
```

## Dry run

In Query 1, Bengaluru's partition sums `1`, then `1+4 = 5`. Chennai's partition resets and sums `2`, `2+3 = 5`, `5+3 = 8`, `8+5 = 13`. All 6 rows remain in the output.

In Query 2, Bala and Chitra tie at `qty = 3` in Chennai. `ROW_NUMBER` assigns `2` and `3`, so Deepa (`qty = 5`) gets `4`. `RANK` gives both `2` and skips `3`, so Deepa gets `4`. `DENSE_RANK` gives both `2` without leaving a gap, so Deepa gets `3`.

In Query 3, `LAG(qty)` on Day 1 of each city has no previous row in that partition, so it returns `NULL` (it never crosses into Bengaluru from Chennai). Similarly, `LEAD(qty)` on the last day of each city returns `NULL`.

In Query 4, the CTE ranks each city by `qty DESC, day ASC`. In Chennai, Deepa (`5`) is `1`, and Bala (`3`, day 2) beats Chitra (`3`, day 3) for `2`. Filtering `WHERE rn <= 2` outside the CTE returns the top 2 per city.

## Common mistakes

- Filtering a window function directly in `WHERE` (e.g., `WHERE ROW_NUMBER() OVER (...) <= 2`). SQL evaluates `WHERE` before window functions; always wrap the window in a CTE or subquery first.
- Confusing `RANK()` and `DENSE_RANK()`. On a tie at rank 2, `RANK()` jumps to 4 while `DENSE_RANK()` continues at 3.
- Forgetting `PARTITION BY` in `LAG`/`LEAD`, which causes the first row of Chennai to pull the last row of Bengaluru.
- Relying on the `ORDER BY` inside `OVER` to sort the final output. Always add an outer `ORDER BY` when presentation order matters.
- Running window functions on MySQL 5.7. `OVER` requires MySQL 8+, PostgreSQL, or SQLite 3.25+.

## Summary

- **Keep every row.** `PARTITION BY` groups rows for calculation without collapsing them like `GROUP BY`.
- **Running totals.** `SUM(qty) OVER (PARTITION BY city ORDER BY day)` accumulates row by row and resets at each partition.
- **Ranking ties.** `ROW_NUMBER` never ties (`1,2,3,4`), `RANK` leaves gaps (`1,2,2,4`), and `DENSE_RANK` leaves no gaps (`1,2,2,3`).
- **`LAG` and `LEAD`.** Read previous and next rows within the same partition, returning `NULL` at partition edges.
- **Top-N per group.** Compute the rank in a `WITH` CTE, then filter `WHERE rn <= N` in the outer `SELECT` (works in PostgreSQL, MySQL 8+, and SQLite).

## Practice

1. In Query 2, why does Deepa (`qty = 5`) receive `rnk = 4` from `RANK()` but `drnk = 3` from `DENSE_RANK()`?

:::answer
Bala and Chitra tie at `qty = 3`, so both get rank `2`. `RANK()` skips rank `3` because two rows occupied `2`, giving Deepa `4`. `DENSE_RANK()` never skips numbers, giving Deepa `3`.
:::

2. Why does `prev_qty` show `NULL` on Chennai Day 1 in Query 3 instead of Bengaluru Day 2's `4`?

:::answer
`PARTITION BY city` isolates Chennai from Bengaluru. Because Chennai Day 1 is the first row in Chennai's partition, `LAG(qty)` has no prior row inside that partition and returns `NULL`.
:::

3. How would you change Query 4 if you wanted to keep *both* tied `qty = 3` rows (Bala and Chitra) in Chennai's top 2?

:::answer
Replace `ROW_NUMBER()` with `DENSE_RANK() OVER (PARTITION BY city ORDER BY qty DESC)` and filter `WHERE drnk <= 2`. Both Bala and Chitra receive `drnk = 2` and are kept.
:::

4. Why does `SELECT ... WHERE ROW_NUMBER() OVER (...) = 1` fail with a syntax or misuse error in SQL?

:::answer
SQL evaluates `WHERE` before window functions are computed. Wrapping the window function in a `WITH` CTE or subquery ensures the rank exists before the outer `WHERE` filters it.
:::

## Interview Q&A

:::qa
How is a window function different from `GROUP BY`?
---
`GROUP BY` collapses each group into one summary row. A window function (`OVER`) computes aggregates, ranks, or neighbor values across a partition while keeping every original row in the result.
:::

:::qa
What is the difference between `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`?
---
With values `2, 3, 3, 5`: `ROW_NUMBER()` assigns `1, 2, 3, 4` (distinct numbers even on ties); `RANK()` assigns `1, 2, 2, 4` (same rank on ties, then skips); `DENSE_RANK()` assigns `1, 2, 2, 3` (same rank on ties, no gaps).
:::

:::qa
How do `LAG` and `LEAD` work, and what do they return at boundaries?
---
`LAG(col, offset, default)` reads `offset` rows behind the current row inside the partition, and `LEAD` reads ahead. At the start or end of a partition, they return `NULL` (or the optional `default` value).
:::

:::qa
How do you write a top-N-per-group query in SQL?
---
Assign a per-group rank inside a `WITH` CTE using `ROW_NUMBER()` or `DENSE_RANK() OVER (PARTITION BY group_col ORDER BY metric DESC)`, then filter `WHERE rnk <= N` in the outer query because `WHERE` cannot reference window functions directly.
:::

:::qa
What changes if you omit `ORDER BY` inside `SUM(qty) OVER (PARTITION BY city)`?
---
Without an inner `ORDER BY`, the window frame covers the entire partition, so every row in Chennai shows the full city total (`13`) instead of a growing running total (`2, 5, 8, 13`).
:::

:::qa
Where do MySQL and Postgres disagree on window functions?
---
PostgreSQL, MySQL 8+, and SQLite 3.25+ all support standard `OVER`, `RANK`, `DENSE_RANK`, `LAG`, and `LEAD`. MySQL 5.7 has no window functions at all, so any `OVER` query fails there.
:::

### Say this in the interview:

- "Window functions (`OVER`) compute running totals, ranks, or `LAG`/`LEAD` values without collapsing rows like `GROUP BY` does."
- "On ties `2, 3, 3, 5`, `ROW_NUMBER` gives `1,2,3,4`, `RANK` gives `1,2,2,4` (with gaps), and `DENSE_RANK` gives `1,2,2,3` (no gaps); for top-N per group, rank in a CTE and filter in the outer query."

## Problems

Read these official pages for window functions, ranking, and `LAG`/`LEAD` across PostgreSQL, MySQL, and SQLite.

1. [PostgreSQL window tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)
2. [PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-functions.html)
5. [MySQL window function descriptions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html)
6. [SQLite window functions](https://www.sqlite.org/windowfunctions.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
