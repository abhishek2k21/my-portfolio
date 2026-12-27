---
title: "Window functions"
slug: window-functions
section: sql
description: "Har row rakhte hue running totals, RANK vs DENSE_RANK vs ROW_NUMBER, LAG/LEAD, aur top-N per group nikaalein."
tags: ["sql","window","over","row-number","lag","lead","rank"]
code: none
---

## Why it matters

`GROUP BY` Chennai ki saari sales ko ek summary row mein samet deta hai, jo tab tak theek hai jab tak aapko har individual sale ke saath uska running total, rank, ya pichhle din ki quantity na chahiye ho. **Window function** related rows ke ek set par calculation karta hai bina unhe mitaye. Production mein yeh ledgers, tie wale leaderboards, day-over-day comparisons (`LAG`/`LEAD`), aur top-N-per-group reports mein use hota hai—aur interviews mein `ROW_NUMBER`, `RANK`, aur `DENSE_RANK` ka farak zaroor poochha jaata hai.

## Definition

**Window** ko ek spreadsheet par rakhe sliding glass frame ki tarah samjhein: har row us frame ke zariye apne padosiyon (jaise ek hi city ki saari rows) ko dekhti hai aur ek naye column mein calculated value likhti hai, bina kisi row ko delete kiye. `OVER (...)` woh frame banata hai: `PARTITION BY city` rows ko har city ke alag groups mein baantta hai, aur `OVER` ke andar ka `ORDER BY` har partition ke andar calculation ka order set karta hai. Yeh inner `ORDER BY` final print order tay nahi karta—uske liye `SELECT` ke end mein alag `ORDER BY` rakhein.

- **Running totals:** `SUM(qty) OVER (PARTITION BY city ORDER BY day)` default frame `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` use karta hai, jo partition ki shuruat se current row *aur* `ORDER BY` key par tie karne wali sabhi peer rows ko saath jodta hai (agar ties par strict row-by-row sum chahiye to `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` likhein). Agar inner `ORDER BY` na ho, to `SUM` har row par poora city total dikha dega.
- **Ranking (`ROW_NUMBER` vs `RANK` vs `DENSE_RANK`):** Ek race sochiye jahan do runners second place par tie karte hain. `ROW_NUMBER()` tie tod kar alag numbers deta hai (`1, 2, 3, 4`). `RANK()` dono tied runners ko `2` deta hai aur `3` chhod deta hai (`1, 2, 2, 4`), Olympic medals ki tarah. `DENSE_RANK()` dono ko `2` deta hai aur agle ko bina gap ke `3` deta hai (`1, 2, 2, 3`).
- **Padosi rows (`LAG` / `LEAD`):** Ledger mein ek page peeche ya aage palatne ki tarah, `LAG(qty)` partition ki pichhli row padhta hai aur `LEAD(qty)` agli row, aur partition ke kinare par `NULL` lautaata hai.
- **Top-N per group:** Kyunki SQL `WHERE` ko window functions se *pehle* chalata hai, aap seedhe `WHERE ROW_NUMBER() OVER (...) <= 2` nahi likh sakte. Iske bajay `WITH` CTE mein rank nikaalein aur outer query mein `WHERE rn <= 2` lagayein.

PostgreSQL, MySQL 8+, aur SQLite 3.25+ yeh sab window functions support karte hain (purana MySQL 5.7 nahi karta).

## Example

Neeche di gayi chaaron queries is 6-row `sale` table par chalti hain (Chennai mein Bala aur Chitra dono ki `qty = 3` par tie hai):

| city | day | rep | qty |
| --- | --- | --- | --- |
| Chennai | 1 | Asha | 2 |
| Chennai | 2 | Bala | 3 |
| Chennai | 3 | Chitra | 3 |
| Chennai | 4 | Deepa | 5 |
| Bengaluru | 1 | Esha | 1 |
| Bengaluru | 2 | Farhan | 4 |

### 1. Har city ka running total (Dialect: SQLite 3; PostgreSQL, MySQL 8+ compatible)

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

### 2. Ties par `ROW_NUMBER` vs `RANK` vs `DENSE_RANK` (Dialect: SQLite 3; PostgreSQL, MySQL 8+ compatible)

Yahan `OVER` ke andar `ORDER BY qty` Chennai mein `qty = 3` par tie banata hai. Dekhein Deepa (`qty = 5`) par `rn`, `rnk`, aur `drnk` kaise alag hote hain.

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

### 3. Pichhle aur agle din ke liye `LAG` aur `LEAD` (Dialect: SQLite 3; PostgreSQL, MySQL 8+ compatible)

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

### 4. CTE ke saath har city ke Top-2 sales (Dialect: SQLite 3; PostgreSQL, MySQL 8+ compatible)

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

Query 1 mein Bengaluru ka partition `1`, phir `1+4 = 5` jodta hai. Chennai ka partition reset hokar `2`, `2+3 = 5`, `5+3 = 8`, `8+5 = 13` nikaalta hai. Saari 6 rows output mein rehti hain.

Query 2 mein Chennai mein Bala aur Chitra `qty = 3` par tie karte hain. `ROW_NUMBER` unhe `2` aur `3` deta hai, isliye Deepa (`qty = 5`) ko `4` milta hai. `RANK` dono ko `2` dekar `3` chhod deta hai, isliye Deepa ko `4` milta hai. `DENSE_RANK` bina gap chhode Deepa ko `3` deta hai.

Query 3 mein har city ke Day 1 par `LAG(qty)` ke paas us partition mein koi pichhli row nahi hoti, isliye woh `NULL` lautaata hai (Bengaluru se Chennai mein nahi jaata). Isi tarah aakhiri din par `LEAD(qty)` `NULL` deta hai.

Query 4 mein CTE har city ko `qty DESC, day ASC` se rank karta hai. Chennai mein Deepa (`5`) rank `1` hai, aur Bala (`3`, day 2) Chitra (`3`, day 3) se aage rank `2` par hai. CTE ke bahar `WHERE rn <= 2` har city ke top 2 nikaalta hai.

## Common mistakes

- Window function ko seedhe `WHERE` mein filter karna (jaise `WHERE ROW_NUMBER() OVER (...) <= 2`). SQL `WHERE` ko window functions se pehle chalata hai; hamesha pehle CTE ya subquery mein rank nikaalein.
- `RANK()` aur `DENSE_RANK()` ko ek samajhna. Rank 2 par tie hone par `RANK()` seedhe 4 par jaata hai jabki `DENSE_RANK()` 3 deta hai.
- `LAG`/`LEAD` mein `PARTITION BY` bhoolna, jisse Chennai ki pehli row Bengaluru ki aakhiri row utha leti hai.
- Final output sort karne ke liye `OVER` ke andar wale `ORDER BY` par bharosa karna. Print order ke liye bahar alag `ORDER BY` likhein.
- MySQL 5.7 par window functions chalana. `OVER` ke liye MySQL 8+, PostgreSQL, ya SQLite 3.25+ chahiye.

## Summary

- **Har row rakhein.** `PARTITION BY` calculation ke liye rows ko group karta hai, `GROUP BY` ki tarah unhe mitata nahi.
- **Running totals.** `SUM(qty) OVER (PARTITION BY city ORDER BY day)` row by row jodta hai aur har partition par reset hota hai.
- **Ranking ties.** `ROW_NUMBER` tie nahi karta (`1,2,3,4`), `RANK` gap chhodta hai (`1,2,2,4`), aur `DENSE_RANK` bina gap ke chalta hai (`1,2,2,3`).
- **`LAG` aur `LEAD`.** Usi partition ke andar pichhli aur agli row padhte hain, aur kinare par `NULL` dete hain.
- **Top-N per group.** `WITH` CTE mein rank nikaal kar outer `SELECT` mein `WHERE rn <= N` lagayein (PostgreSQL, MySQL 8+, SQLite mein chalta hai).

## Practice

1. Query 2 mein Deepa (`qty = 5`) ko `RANK()` se `rnk = 4` aur `DENSE_RANK()` se `drnk = 3` kyun milta hai?

:::answer
Bala aur Chitra `qty = 3` par tie karte hain, isliye dono ko rank `2` milta hai. `RANK()` rank `3` skip kar deta hai kyunki do rows ne `2` le liya, isliye Deepa ko `4` milta hai. `DENSE_RANK()` number skip nahi karta, isliye Deepa ko `3` milta hai.
:::

2. Query 3 mein Chennai Day 1 par `prev_qty` Bengaluru Day 2 ka `4` dikhane ke bajay `NULL` kyun dikhata hai?

:::answer
`PARTITION BY city` Chennai ko Bengaluru se alag rakhta hai. Kyunki Chennai Day 1 Chennai partition ki pehli row hai, `LAG(qty)` ko us partition mein koi pichhli row nahi milti aur woh `NULL` lautaata hai.
:::

3. Agar aap Chennai ke top 2 mein `qty = 3` par tie hui *dono* rows (Bala aur Chitra) ko rakhna chahein to Query 4 mein kya badlenge?

:::answer
`ROW_NUMBER()` ki jagah `DENSE_RANK() OVER (PARTITION BY city ORDER BY qty DESC)` likhein aur `WHERE drnk <= 2` lagayein. Bala aur Chitra dono ko `drnk = 2` milega aur dono output mein aayenge.
:::

4. SQL mein `SELECT ... WHERE ROW_NUMBER() OVER (...) = 1` error kyun deta hai?

:::answer
SQL `WHERE` ko window functions calculate hone se pehle chalata hai. Window function ko `WITH` CTE ya subquery mein rakhne se rank pehle ban jaati hai aur outer `WHERE` use filter kar paata hai.
:::

## Interview Q&A

:::qa
Window function `GROUP BY` se alag kaise hai?
---
`GROUP BY` har group ko ek summary row mein samet deta hai. Window function (`OVER`) partition par aggregates, ranks, ya padosi values nikaalta hai aur har original row ko result mein banaye rakhta hai.
:::

:::qa
`ROW_NUMBER()`, `RANK()`, aur `DENSE_RANK()` mein kya farak hai?
---
Values `2, 3, 3, 5` par: `ROW_NUMBER()` `1, 2, 3, 4` deta hai (tie par bhi alag numbers); `RANK()` `1, 2, 2, 4` deta hai (tie par same rank, phir skip); `DENSE_RANK()` `1, 2, 2, 3` deta hai (tie par same rank, bina gap ke).
:::

:::qa
`LAG` aur `LEAD` kaise kaam karte hain, aur edges par kya lautaate hain?
---
`LAG(col, offset, default)` partition ke andar `offset` rows peeche padhta hai, aur `LEAD` aage padhta hai. Partition ki shuruat ya end par woh `NULL` (ya optional `default` value) lautaate hain.
:::

:::qa
SQL mein top-N-per-group query kaise likhte hain?
---
`WITH` CTE ke andar `ROW_NUMBER()` ya `DENSE_RANK() OVER (PARTITION BY group_col ORDER BY metric DESC)` se rank nikaalein, aur phir outer query mein `WHERE rnk <= N` lagayein kyunki `WHERE` seedhe window functions ko use nahi kar sakta.
:::

:::qa
Agar `SUM(qty) OVER (PARTITION BY city)` se inner `ORDER BY` hata dein to kya hoga?
---
Inner `ORDER BY` ke bina window frame poora partition dekh leta hai, isliye Chennai ki har row par running total (`2, 5, 8, 13`) ki jagah poora city total (`13`) dikhega.
:::

:::qa
Window functions par MySQL aur Postgres kahan alag hain?
---
PostgreSQL, MySQL 8+, aur SQLite 3.25+ sabhi `OVER`, `RANK`, `DENSE_RANK`, `LAG`, aur `LEAD` support karte hain. MySQL 5.7 mein window functions bilkul nahi hain, isliye wahan koi bhi `OVER` query fail ho jaati hai.
:::

### Interview me ye bolo:

- "Window functions (`OVER`) `GROUP BY` ki tarah rows mitaye bina running totals, ranks, ya `LAG`/`LEAD` values nikaalte hain."
- "Tie `2, 3, 3, 5` par `ROW_NUMBER` `1,2,3,4`, `RANK` `1,2,2,4` (gap ke saath), aur `DENSE_RANK` `1,2,2,3` (bina gap ke) deta hai; top-N per group ke liye CTE mein rank nikaal kar outer query mein filter karein."

## Problems

PostgreSQL, MySQL, aur SQLite par window functions, ranking, aur `LAG`/`LEAD` ke liye yeh official pages padhein.

1. [PostgreSQL window tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)
2. [PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-functions.html)
5. [MySQL window function descriptions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html)
6. [SQLite window functions](https://www.sqlite.org/windowfunctions.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
