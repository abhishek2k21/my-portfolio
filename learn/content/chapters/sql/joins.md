---
title: "Joins"
slug: joins
section: sql
description: "Join do tables ki matching rows ko saath lata hai."
tags: ["sql","join","inner","left"]
code: none
---

## Why it matters

Dishes ek table mein rehti hain aur sales doosri table mein, isliye kitni plates biki hain yeh jaanne ke liye dono tables ko milana padta hai. Join do tables ki matching rows ko ek saath laata hai. Real-world job mein har sale sirf ek `dish_id` store karti hai aur screen par quantity ke saath dish ka naam dikhana hota hai; interviews mein poochha jaata hai ki output mein `dosa` do baar kyun aaya aur `idli` ki quantity `0` ki jagah `NULL` kyun hai.

## Definition

Join left table ki ek row aur right table ki ek row ko milakar result row banata hai jab match condition true ho (jaise `sale.dish_id = dish.id`). `INNER JOIN` sirf matching pairs rakhta hai, jabki `LEFT JOIN` left table ki har row rakhta hai aur match na hone par right columns ko `NULL` se bharta hai (`RIGHT JOIN` iska mirror hai). Postgres mein `FULL OUTER JOIN` bhi hota hai, jabki MySQL aur SQLite mein `FULL OUTER JOIN` standardly available nahi hota (SQLite 3.39+ mein hai, MySQL mein nahi).

**Accidental Cartesian Product (Cross Join):** MySQL aur SQLite mein `INNER JOIN` bina `ON` ke syntax error nahi hota—woh legal hai aur **CROSS JOIN** (Cartesian product) ban jaata hai, jahan left ki har row right ki har row se jud jaati hai (jaise 1,000 × 1,000 = 10,00,000 rows!). Postgres mein comma join (`FROM a, b`) ya explicit `CROSS JOIN` yahi karta hai (Postgres mein `INNER JOIN` ke saath `ON` ya `USING` dena padta hai).

**Self Join, Anti-Join, aur Fan-out Trap:**
- **Self Join:** Ek hi table ko khud se join karna (jaise `staff` table mein `employee` ko uske `manager` se jodne ke liye `staff e LEFT JOIN staff m ON e.manager_id = m.id`).
- **Anti-Join:** Aisi rows dhoondhna jinka right table mein koi match na ho (`LEFT JOIN ... WHERE right.id IS NULL`).
- **Fan-out Double-Count Trap:** Jab aap ek 1-to-many table (`orders`) ko child table (`order_item`) se join karte hain, to parent row har child ke liye duplicate hoti hai—isliye `SUM(o.total)` galat aur zyada total deta hai.

## Example

Neeche 5-row `dish` aur 5-row `sale` tables hain:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: `LEFT JOIN` — saari 5 dishes dikhata hai, jisme `paratha` ki `qty` `NULL` hai)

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

`sale` rows jinse match check hoga:

| id | dish_id | qty |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 1 | 1 |
| 3 | 2 | 3 |
| 4 | 4 | 2 |
| 5 | 3 | 1 |

**Dialect: SQLite** (Query 2: Anti-Join — woh dishes jin ki abhi tak koi sale nahi hui)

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

Main aur side dishes ke subsets:

| main_dish | side_dish |
| --- | --- |
| dosa | vada |
| idli | poha |

**Dialect: SQLite** (Query 3: `CROSS JOIN` — har main dish ko har side dish ke saath pair karna; `INNER JOIN` bina `ON` ke SQLite/MySQL mein yahi karta hai)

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

**Dialect: SQLite** (Query 4: Self Join — 5-row `staff` table mein har employee ke saamne uska manager)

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

**Dialect: SQLite** (Query 5: Join Fan-out Double-Count Trap — `orders` ko `order_item` se join karke `SUM(o.total)` lene par galat 750 aata hai, jabki asli total 350 hai)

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

1. Query 1 mein `dosa` ki 2 sales hain isliye `dosa` 2 baar print hota hai, aur `paratha` ki koi sale nahi hai isliye `paratha|NULL` aata hai.
2. Query 2 mein `WHERE sale.id IS NULL` sirf unmatched `paratha` ko nikaalta hai (anti-join).
3. Query 3 mein 2 main dishes × 2 side dishes = 4 pairs bante hain (`CROSS JOIN`).
4. Query 4 `staff` table ko khud se `e` aur `m` aliases se join karta hai; `Asha` ka `manager_id` `NULL` hai isliye `LEFT JOIN` uska manager `NULL` dikhata hai.
5. Query 5 mein order 1 (`200`) ke 3 items hain, isliye join ke baad `200` teen baar gina jaata hai (`200 × 3 + 150 = 750`, na ki `350`).

## Common mistakes

- Yeh samajhna ki `INNER JOIN` bina `ON` ke hamesha syntax error hai. SQLite aur MySQL mein woh legal hai aur silent Cartesian product (`CROSS JOIN`) banakar rows multiply kar deta hai.
- `LEFT JOIN` ke baad right table par `WHERE` filter lagana (jaise `WHERE sale.qty > 0`)—yeh `NULL` rows ko hata kar `LEFT JOIN` ko `INNER JOIN` bana deta hai.
- 1-to-many join ke baad parent table ke columns par `SUM()` ya `COUNT()` chalana (fan-out double-counting trap); pehle aggregate karo ya subquery/CTE use karo.
- Self join mein alag aliases (`e` aur `m`) bhool jaana, jisse ambiguous column error aata hai.
- `NULL` ko `0` samajhna—`paratha|NULL` ka matlab hai koi sale nahi hui, na ki 0 quantity ki sale.

## Summary

- **INNER vs LEFT JOIN.** `INNER JOIN` sirf matching rows rakhta hai; `LEFT JOIN` left ki saari rows rakhta hai aur unmatched right columns ko `NULL` bharta hai.
- **Accidental Cartesian Product.** MySQL/SQLite mein `INNER JOIN` bina `ON` ke cross join ban jaata hai; hamesha intentional `CROSS JOIN` likho aur `ON` verify karo.
- **Self Join & Anti-Join.** Self join ek hi table ko aliases se khud se jodta hai; anti-join (`LEFT JOIN ... WHERE right.id IS NULL`) unmatched rows dhoondhta hai.
- **Fan-out Double-Count Trap.** 1-to-many join parent rows ko duplicate karta hai, jisse `SUM(parent.amount)` inflate ho jaata hai.
- **Engines.** `INNER` aur `LEFT` har engine mein chalte hain; MySQL mein `FULL OUTER JOIN` nahi hota.

Agle chapter mein hum `GROUP BY`, `HAVING`, aur aggregates (`COUNT`, `SUM`, `AVG`) seekhenge.

## Practice

1. Agar MySQL ya SQLite mein `SELECT * FROM dish INNER JOIN sale;` (bina `ON` ke) chala dein to kya hoga?

:::answer
Syntax error nahi aayega! Dono engines ise `CROSS JOIN` (Cartesian product) maan kar `dish` ki har row ko `sale` ki har row se pair kar denge (5 × 5 = 25 rows).
:::

2. Anti-join likhne ke liye `LEFT JOIN` ke saath kaun si `WHERE` condition lagate hain?

:::answer
`WHERE right_table.id IS NULL` (jaise `WHERE sale.id IS NULL`). Yeh sirf un left rows ko rakhta hai jinka right table mein koi match nahi mila.
:::

3. Query 5 mein `SUM(o.total)` `350` ke bajaye `750` kyun aaya?

:::answer
Kyunki Order 1 (`total = 200`) ke `order_item` mein 3 items hain. Join karne par Order 1 ki row 3 baar duplicate hui, isliye `200` ko 3 baar joda gaya (`600 + 150 = 750`). Ise join fan-out double-count trap kehte hain.
:::

## Interview Q&A

:::qa
`INNER JOIN` mein `ON` chhod dene par kya hota hai?
---
MySQL aur SQLite mein `INNER JOIN` bina `ON` ke legal hai aur silent Cartesian product (`CROSS JOIN`) ban jaata hai, jisse rows `N × M` ho jaati hain. (PostgreSQL mein `INNER JOIN` ko `ON`/`USING` chahiye hota hai, jabki comma join `FROM a, b` cross join karta hai).
:::

:::qa
Join fan-out double-count trap kya hai aur isse kaise bachte hain?
---
Jab 1-to-many relationship mein parent table (`orders`) ko child table (`order_item`) se join karte hain, to parent row har child ke liye repeat hoti hai, jisse `SUM(orders.total)` multiply ho jaata hai. Isse bachne ke liye pehle child table ko `GROUP BY` / CTE mein aggregate karein ya alag query chalayein.
:::

:::qa
Self join aur anti-join kab use hote hain?
---
Self join tab use hota hai jab ek hi table mein hierarchy ya relation ho (jaise `staff.manager_id` -> `staff.id`). Anti-join (`LEFT JOIN ... WHERE right.id IS NULL` ya `NOT EXISTS`) tab use hota hai jab humein aisi rows chahiye jinka doosri table mein koi match na ho (jaise bina sales wali dishes).
:::

:::qa
`LEFT JOIN` ke baad right table par `WHERE` lagane se kya gadbad hoti hai?
---
`LEFT JOIN` unmatched rows ke liye right side `NULL` rakhta hai. Agar aap `WHERE right.col = ...` lagayenge, to `NULL` rows filter out ho jaayengi aur `LEFT JOIN` silently `INNER JOIN` ban jaayega. Right-table filter ko `ON` clause mein rakhein.
:::

:::qa
`INNER JOIN` aur `LEFT JOIN` mein basic farak kya hai?
---
`INNER JOIN` sirf un rows ko rakhta hai jahan dono tables mein match mile. `LEFT JOIN` left table ki saari rows rakhta hai aur jahan right table mein match na mile wahan `NULL` bhar deta hai.
:::

### Interview me ye bolo:

- "MySQL aur SQLite mein `INNER JOIN` bina `ON` ke syntax error nahi balki Cartesian product (`CROSS JOIN`) ban jaata hai."
- "1-to-many join parent rows ko fan out karta hai—isliye join ke baad parent amount par `SUM()` lagana double-counting bug create karta hai."

## Problems

Ab yeh padho. Yeh INNER JOIN, LEFT JOIN, aur ON ke match ke official pages hain.

1. [PostgreSQL joins](https://www.postgresql.org/docs/current/tutorial-join.html)
2. [PostgreSQL FROM](https://www.postgresql.org/docs/current/queries-table-expressions.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
7. [SQLite JOIN](https://www.sqlite.org/lang_select.html#joins)
