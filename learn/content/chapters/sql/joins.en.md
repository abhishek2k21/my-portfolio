---
title: "Joins"
slug: joins
section: sql
description: "A join brings matching rows from two tables together."
tags: ["sql","join","inner","left"]
code: none
---

## Why it matters

Dishes live in one table and sales live in another, so answering any question about plates sold requires combining both. A join pairs up matching rows across two tables into a single result set. In a real-world job, each sale row only stores a `dish_id`, and the UI needs the dish name next to the quantity; in interviews, you will be asked why `dosa` appears twice in the output and why `idli`'s quantity is `NULL` instead of `0`.

## Definition

A join pairs a row from the left table with a row from the right table whenever a match condition holds (such as `sale.dish_id = dish.id`). `INNER JOIN` keeps only matching pairs, whereas `LEFT JOIN` keeps every row from the left table and fills unmatched right columns with `NULL` (`RIGHT JOIN` is its mirror). Postgres also supports `FULL OUTER JOIN`, while MySQL does not.

**Accidental Cartesian Product (Cross Join):** In MySQL and SQLite, `INNER JOIN` without `ON` is **not** a syntax error—it is valid SQL and silently becomes a **CROSS JOIN** (Cartesian product), pairing every left row with every right row (e.g. 1,000 × 1,000 = 1,000,000 rows). In Postgres, comma joins (`FROM a, b`) or explicit `CROSS JOIN` produce a Cartesian product (Postgres `INNER JOIN` requires `ON` or `USING`).

**Self Join, Anti-Join, and Fan-out Trap:**
- **Self Join:** Joining a table to itself using aliases (such as `staff e LEFT JOIN staff m ON e.manager_id = m.id` to pair employees with their managers).
- **Anti-Join:** Finding rows in the left table with no match in the right table (`LEFT JOIN ... WHERE right.id IS NULL`).
- **Fan-out Double-Count Trap:** Joining a 1-to-many parent table (`orders`) to a child table (`order_item`) duplicates each parent row once per child, causing `SUM(o.total)` to overcount.

## Example

Below are 5-row `dish` and 5-row `sale` tables:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: `LEFT JOIN` — shows all 5 dishes, with `paratha` having `qty = NULL`)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, dish_id INTEGER NOT NULL, qty INTEGER NOT NULL);

INSERT INTO dish VALUES
  (1, 'dosa', 120),
  (2, 'idli', 40),
  (3, 'vada', 50),
  (4, 'poha', 45),
  (5, 'paratha', 90);

INSERT INTO sale VALUES
  (1, 1, 2),
  (2, 1, 1),
  (3, 2, 3),
  (4, 4, 2),
  (5, 3, 1);

SELECT dish.name, sale.qty
FROM dish
LEFT JOIN sale ON sale.dish_id = dish.id
ORDER BY dish.id, sale.id;
```

**Expected output**

```output
name|qty
dosa|2
dosa|1
idli|3
vada|1
poha|2
paratha|NULL
```

The `sale` rows being matched:

| id | dish_id | qty |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 1 | 1 |
| 3 | 2 | 3 |
| 4 | 4 | 2 |
| 5 | 3 | 1 |

**Dialect: SQLite** (Query 2: Anti-Join — dishes that have zero sales so far)

```sql
SELECT dish.id, dish.name
FROM dish
LEFT JOIN sale ON sale.dish_id = dish.id
WHERE sale.id IS NULL;
```

**Expected output**

```output
id|name
5|paratha
```

Subsets of main and side dishes:

| main_dish | side_dish |
| --- | --- |
| dosa | vada |
| idli | poha |

**Dialect: SQLite** (Query 3: `CROSS JOIN` — pairs every main dish with every side dish; `INNER JOIN` without `ON` does this silently in SQLite/MySQL)

```sql
SELECT d1.name AS main_dish, d2.name AS side_dish
FROM (SELECT name FROM dish WHERE id IN (1, 2)) d1
CROSS JOIN (SELECT name FROM dish WHERE id IN (3, 4)) d2
ORDER BY d1.name, d2.name;
```

**Expected output**

```output
main_dish|side_dish
dosa|poha
dosa|vada
idli|poha
idli|vada
```

Input `staff` table:

| id | name | manager_id |
| --- | --- | --- |
| 1 | Asha | NULL |
| 2 | Ravi | 1 |
| 3 | Meera | 1 |
| 4 | Kabir | 2 |
| 5 | Neha | 2 |

**Dialect: SQLite** (Query 4: Self Join — pairing each employee with their manager in a 5-row `staff` table)

```sql
CREATE TABLE staff (id INTEGER PRIMARY KEY, name TEXT NOT NULL, manager_id INTEGER);
INSERT INTO staff VALUES
  (1, 'Asha', NULL),
  (2, 'Ravi', 1),
  (3, 'Meera', 1),
  (4, 'Kabir', 2),
  (5, 'Neha', 2);

SELECT e.name AS employee, m.name AS manager
FROM staff e
LEFT JOIN staff m ON e.manager_id = m.id
ORDER BY e.id;
```

**Expected output**

```output
employee|manager
Asha|NULL
Ravi|Asha
Meera|Asha
Kabir|Ravi
Neha|Ravi
```

Input `orders` rows:

| id | total |
| --- | --- |
| 1 | 200 |
| 2 | 150 |

**Dialect: SQLite** (Query 5: Join Fan-out Double-Count Trap — joining `orders` to `order_item` inflates `SUM(o.total)` to 750 instead of 350)

```sql
CREATE TABLE orders (id INTEGER PRIMARY KEY, total INTEGER NOT NULL);
CREATE TABLE order_item (id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL, item TEXT NOT NULL);
INSERT INTO orders VALUES (1, 200), (2, 150);
INSERT INTO order_item VALUES (1, 1, 'dosa'), (2, 1, 'idli'), (3, 1, 'tea'), (4, 2, 'poha');

SELECT SUM(o.total) AS wrong_fanout_sum
FROM orders o
JOIN order_item oi ON oi.order_id = o.id;
```

**Expected output**

```output
wrong_fanout_sum
750
```

## Dry run

1. In Query 1, `dosa` has 2 sales so it prints twice, while `paratha` has 0 sales so it prints `paratha|NULL`.
2. In Query 2, `WHERE sale.id IS NULL` isolates the unmatched `paratha` row (anti-join).
3. In Query 3, 2 main dishes × 2 side dishes produce 4 pairs (`CROSS JOIN`).
4. Query 4 joins `staff` to itself using aliases `e` and `m`; `Asha` has `manager_id = NULL`, so `LEFT JOIN` keeps her with `manager = NULL`.
5. In Query 5, order 1 (`200`) has 3 items, so the join repeats `200` three times (`200 × 3 + 150 = 750`, instead of `350`).

## Common mistakes

- Thinking `INNER JOIN` without `ON` is always a syntax error. In SQLite and MySQL it is legal and silently creates a Cartesian product (`CROSS JOIN`), multiplying row counts.
- Filtering the right table in `WHERE` after a `LEFT JOIN` (e.g., `WHERE sale.qty > 0`), which drops the `NULL` rows and turns `LEFT JOIN` into an `INNER JOIN`.
- Running `SUM()` or `COUNT()` on parent columns after a 1-to-many join (the fan-out double-count trap); pre-aggregate in a CTE/subquery instead.
- Forgetting distinct table aliases (`e` and `m`) in a self join, causing ambiguous column errors.
- Treating `NULL` as `0`—`paratha|NULL` means no sale occurred, not a sale of quantity 0.

## Summary

- **INNER vs LEFT JOIN.** `INNER JOIN` keeps only matches; `LEFT JOIN` keeps all left rows and fills unmatched right columns with `NULL`.
- **Accidental Cartesian Product.** In MySQL and SQLite, `INNER JOIN` without `ON` becomes a cross join; always write `CROSS JOIN` explicitly when intended and verify every `ON` clause.
- **Self Join & Anti-Join.** A self join joins a table to itself via aliases; an anti-join (`LEFT JOIN ... WHERE right.id IS NULL`) finds unmatched rows.
- **Fan-out Double-Count Trap.** Joining 1-to-many tables duplicates parent rows, inflating `SUM(parent.amount)`.
- **Engines.** `INNER` and `LEFT` work across all three engines; MySQL lacks `FULL OUTER JOIN`.

The next chapter covers `GROUP BY`, `HAVING`, and aggregates (`COUNT`, `SUM`, `AVG`).

## Practice

1. What happens in MySQL or SQLite if you run `SELECT * FROM dish INNER JOIN sale;` without an `ON` clause?

:::answer
It does not throw a syntax error! Both engines treat it as a `CROSS JOIN` (Cartesian product), pairing every row of `dish` with every row of `sale` (5 × 5 = 25 rows).
:::

2. Which `WHERE` condition do you pair with `LEFT JOIN` to write an anti-join?

:::answer
`WHERE right_table.id IS NULL` (such as `WHERE sale.id IS NULL`). This keeps only the left-table rows that had no match in the right table.
:::

3. Why did `SUM(o.total)` return `750` instead of `350` in Query 5?

:::answer
Order 1 (`total = 200`) has 3 rows in `order_item`. Joining them duplicates Order 1 three times, so `200` is summed three times (`600 + 150 = 750`). This is the join fan-out double-count trap.
:::

## Interview Q&A

:::qa
What happens if you omit `ON` in an `INNER JOIN`?
---
In MySQL and SQLite, omitting `ON` in an `INNER JOIN` is legal SQL and silently produces a Cartesian product (`CROSS JOIN`), multiplying rows to `N × M`. (PostgreSQL requires `ON` or `USING` on `INNER JOIN`, while comma joins `FROM a, b` produce a cross join).
:::

:::qa
What is the join fan-out double-count trap and how do you avoid it?
---
Joining a 1-to-many parent table (`orders`) to a child table (`order_item`) duplicates the parent row once per child, inflating `SUM(orders.total)`. Avoid it by aggregating the child table in a CTE or subquery before joining, or by querying them separately.
:::

:::qa
When do you use a self join vs an anti-join?
---
Use a self join when a table references itself (such as `staff.manager_id` -> `staff.id`). Use an anti-join (`LEFT JOIN ... WHERE right.id IS NULL` or `NOT EXISTS`) when you want rows from one table that have no matching row in another (such as dishes with no sales).
:::

:::qa
What goes wrong when you filter the right table in `WHERE` after a `LEFT JOIN`?
---
`LEFT JOIN` fills unmatched right columns with `NULL`. A `WHERE right.col = ...` filter rejects those `NULL` rows, silently turning the `LEFT JOIN` into an `INNER JOIN`. Put right-table filters inside the `ON` clause instead.
:::

:::qa
What is the core difference between `INNER JOIN` and `LEFT JOIN`?
---
`INNER JOIN` keeps only rows where both tables match on the `ON` condition. `LEFT JOIN` keeps every row from the left table and fills unmatched right-table columns with `NULL`.
:::

### Say this in the interview:

- "In MySQL and SQLite, omitting `ON` on an `INNER JOIN` is not a syntax error—it silently becomes a Cartesian product (`CROSS JOIN`)."
- "A 1-to-many join fans out parent rows, so summing a parent column after joining causes double-counting."

## Problems

Read these next. They are the official pages for INNER JOIN, LEFT JOIN, and the match in ON.

1. [PostgreSQL joins](https://www.postgresql.org/docs/current/tutorial-join.html)
2. [PostgreSQL FROM](https://www.postgresql.org/docs/current/queries-table-expressions.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
7. [SQLite JOIN](https://www.sqlite.org/lang_select.html#joins)
