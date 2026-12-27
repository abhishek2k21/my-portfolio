---
title: "Aggregation aur GROUP BY"
slug: aggregation-groupby
section: sql
description: "GROUP BY do Chennai rows ko ek total banata hai, aur HAVING baaki hata deta hai."
tags: ["sql","group-by","having","sum"]
code: none
---

## Why it matters

Sales ki raw list aksar final jawab nahi hoti—aapko har city ka ek summary number chahiye hota hai. `GROUP BY` ek city ki saari rows ko ek group mein samet deta hai, `SUM` us group ke andar ki quantities ko jodta hai, aur `HAVING` decide karta hai ki jod ke baad kis group ko rakhna hai. Real-world job mein aapko har plate ki alag line nahi balki har city ka daily total chahiye hota hai; interviews mein poochha jaata hai ki output se Bengaluru kyun gayab hua aur kya `WHERE` bhi yahi kaam kar sakta tha.

## Definition

Aggregate function kai rows ko milakar ek summary value lautaata hai:
- **`COUNT(*)` vs `COUNT(col)`:** `COUNT(*)` group ki saari rows ginta hai (`NULL` rows bhi), jabki `COUNT(qty)` sirf un rows ko ginta hai jahan `qty` `NULL` nahi hai.
- **`AVG(col)` aur `SUM(col)`:** Dono `NULL` values ko ignore karte hain. Isliye `AVG(qty)` sum ko sirf non-null rows ki ginti se divide karta hai, total rows se nahi.
- **`WHERE` vs `HAVING`:** `WHERE` grouping se *pehle* individual rows filter karta hai; `HAVING` `GROUP BY` ke *baad* groups ko filter karta hai.
- **`DISTINCT` misuse:** `GROUP BY` ke saath `SELECT DISTINCT` lagana redundant hai, aur `SUM(DISTINCT qty)` real duplicate quantities ko hata kar galat total deta hai—`COUNT(DISTINCT col)` sirf tab use karo jab unique items ginne hon.

**Functional Dependency (`GROUP BY` Primary Key):** Postgres aur MySQL (`ONLY_FULL_GROUP_BY` on hone par) kisi arbitrary ungrouped column ko reject karte hain, **lekin** agar aap table ki **primary key** par `GROUP BY` karein (jaise `GROUP BY d.id`), to us table ke functionally dependent columns (`d.name`, `d.price`) `SELECT` mein bina aggregate ke bhi allowed hote hain!

## Example

Neeche 6-row ka sample `sale` table hai jisme ek row (`id = 3`) ki `qty` `NULL` hai:

| id | city | dish_name | qty |
| --- | --- | --- | --- |
| 1 | Chennai | dosa | 2 |
| 2 | Chennai | idli | 3 |
| 3 | Chennai | dosa | NULL |
| 4 | Bengaluru | dosa | 4 |
| 5 | Bengaluru | vada | 2 |
| 6 | Pune | poha | 1 |

**Dialect: SQLite** (DDL setup + Query 1: `COUNT(*)` vs `COUNT(qty)` aur `AVG(qty)` jo `NULL` ignore karta hai)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
CREATE TABLE sale (
  id INTEGER PRIMARY KEY,
  city TEXT NOT NULL,
  dish_name TEXT NOT NULL,
  qty INTEGER
);

INSERT INTO sale VALUES
  (1, 'Chennai', 'dosa', 2),
  (2, 'Chennai', 'idli', 3),
  (3, 'Chennai', 'dosa', NULL),
  (4, 'Bengaluru', 'dosa', 4),
  (5, 'Bengaluru', 'vada', 2),
  (6, 'Pune', 'poha', 1);

SELECT city,
       COUNT(*) AS total_rows,
       COUNT(qty) AS non_null_rows,
       SUM(qty) AS plates,
       ROUND(AVG(qty), 2) AS avg_qty
FROM sale
GROUP BY city
ORDER BY city;
```

**Expected output**

```output
city|total_rows|non_null_rows|plates|avg_qty
Bengaluru|2|2|6|3.0
Chennai|3|2|5|2.5
Pune|1|1|1|1.0
```

Dosa sales filter karne ke liye input rows:

| id | city | dish_name | qty |
| --- | --- | --- | --- |
| 1 | Chennai | dosa | 2 |
| 3 | Chennai | dosa | NULL |
| 4 | Bengaluru | dosa | 4 |

**Dialect: SQLite** (Query 2: `WHERE` grouping se pehle filter karta hai, `HAVING` grouping ke baad)

```sql
SELECT city, SUM(qty) AS plates
FROM sale
WHERE dish_name = 'dosa'
GROUP BY city
HAVING SUM(qty) >= 2
ORDER BY city;
```

**Expected output**

```output
city|plates
Bengaluru|4
Chennai|2
```

Unique dishes ginne ke liye `sale` rows:

| id | city | dish_name |
| --- | --- | --- |
| 1 | Chennai | dosa |
| 2 | Chennai | idli |
| 3 | Chennai | dosa |
| 4 | Bengaluru | dosa |
| 5 | Bengaluru | vada |
| 6 | Pune | poha |

**Dialect: SQLite** (Query 3: `COUNT(dish_name)` vs `COUNT(DISTINCT dish_name)`)

```sql
SELECT city,
       COUNT(dish_name) AS total_orders,
       COUNT(DISTINCT dish_name) AS unique_dishes
FROM sale
GROUP BY city
ORDER BY city;
```

**Expected output**

```output
city|total_orders|unique_dishes
Bengaluru|2|2
Chennai|3|2
Pune|1|1
```

`dish` table jiski primary key `id` par group hoga:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

**Dialect: SQLite** (Query 4: `GROUP BY` primary key `d.id` — `d.name` aur `d.price` functionally dependent hain, isliye Postgres, MySQL, aur SQLite teeno mein valid hai)

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);

SELECT d.id, d.name, d.price, COUNT(s.id) AS order_count
FROM dish d
LEFT JOIN sale s ON s.dish_name = d.name
GROUP BY d.id
ORDER BY d.id;
```

**Expected output**

```output
id|name|price|order_count
1|dosa|120|3
2|idli|40|1
```

## Dry run

1. Query 1 mein Chennai ki 3 rows hain (`2`, `3`, `NULL`), isliye `COUNT(*) = 3`, `COUNT(qty) = 2`, `SUM(qty) = 5`, aur `AVG(qty)` `(2 + 3) / 2 = 2.5` aata hai (`5 / 3` nahi!).
2. Query 2 mein `WHERE dish_name = 'dosa'` pehle sirf dosa rows rakhta hai (Bengaluru 4, Chennai 2 + NULL), aur `HAVING SUM(qty) >= 2` dono groups ko pass karta hai.
3. Query 3 dikhata hai ki Chennai mein 3 orders hain par `COUNT(DISTINCT dish_name)` 2 hai (`dosa`, `idli`).
4. Query 4 `dish.id` par group karta hai; kyunki `d.name` aur `d.price` `d.id` par functionally dependent hain, yeh query Postgres aur MySQL (`ONLY_FULL_GROUP_BY`) mein bhi valid hai.

## Common mistakes

- Yeh maan lena ki `AVG(qty)` `NULL` ko `0` maanta hai—`AVG` `NULL` ko ignore karta hai aur sirf non-null rows se divide karta hai.
- `COUNT(*)` aur `COUNT(col)` ko same samajhna; `COUNT(col)` `NULL` values ko skip karta hai.
- `WHERE SUM(qty) >= 3` likhna; `WHERE` aggregates nahi dekh sakta, group filter ke liye `HAVING` chahiye.
- `GROUP BY` ke saath `SELECT DISTINCT` ya `SUM(DISTINCT qty)` ka galat istemaal karna (jisse valid duplicate values drop ho jaati hain).
- Yeh kehna ki Postgres `GROUP BY` mein har extra column reject karta hai—agar aap primary key par `GROUP BY` karein to usi table ke functionally dependent columns allowed hote hain.

## Summary

- **`COUNT(*)` vs `COUNT(col)`.** `COUNT(*)` saari rows ginta hai; `COUNT(col)` `NULL` rows ko chhod deta hai.
- **`AVG` & `NULL`.** `AVG(col)` `NULL` values ko ignore karta hai aur sirf non-null count se divide karta hai (`(2+3)/2 = 2.5`).
- **`WHERE` vs `HAVING`.** `WHERE` grouping se pehle rows filter karta hai; `HAVING` aggregation ke baad groups filter karta hai.
- **`DISTINCT` Misuse.** `GROUP BY` ke saath `SELECT DISTINCT` redundant hai aur `SUM(DISTINCT col)` duplicate sales ko galat tarah se hata deta hai.
- **Engines & Functional Dependency.** Postgres aur MySQL (`ONLY_FULL_GROUP_BY`) arbitrary ungrouped columns mana karte hain, par `GROUP BY` primary key karne par functionally dependent columns allow karte hain.

Agle chapter mein hum normalization (1NF, 2NF, 3NF, BCNF) aur anomalies seekhenge.

## Practice

1. Chennai ki teen rows (`2`, `3`, `NULL`) par `COUNT(*)`, `COUNT(qty)`, aur `AVG(qty)` kya values denge?

:::answer
`COUNT(*)` `3` dega (saari rows), `COUNT(qty)` `2` dega (`NULL` chhod kar), aur `AVG(qty)` `2.5` dega kyunki `AVG` `NULL` ko ignore karke `(2 + 3) / 2` nikaalta hai.
:::

2. `WHERE` aur `HAVING` mein mukhya farak kya hai?

:::answer
`WHERE` `GROUP BY` se pehle individual rows par chalta hai aur aggregates use nahi kar sakta. `HAVING` `GROUP BY` ke baad aggregated groups par chalta hai (jaise `HAVING SUM(qty) >= 2`).
:::

3. Kya PostgreSQL mein `SELECT d.id, d.name, COUNT(s.id) FROM dish d LEFT JOIN sale s ON ... GROUP BY d.id;` error dega?

:::answer
Nahi. Kyunki `d.id` `dish` table ki primary key hai, `d.name` us par functionally dependent hai—isliye PostgreSQL aur MySQL (`ONLY_FULL_GROUP_BY`) dono is query ko allow karte hain.
:::

## Interview Q&A

:::qa
`COUNT(*)` aur `COUNT(column)` mein kya farak hai?
---
`COUNT(*)` group ki har row ko ginta hai, chahe columns mein `NULL` ho. `COUNT(column)` sirf un rows ko ginta hai jahan woh specific column `NULL` nahi hai.
:::

:::qa
`AVG(qty)` `NULL` values ko kaise handle karta hai?
---
`AVG` `NULL` values ko zero nahi maanta, balki poori tarah ignore karta hai. Agar group mein `2`, `3`, aur `NULL` hain, to `AVG(qty)` `(2 + 3) / 2 = 2.5` dega, na ki `5 / 3`.
:::

:::qa
`WHERE` aur `HAVING` ek saath kaise kaam karte hain?
---
Pehle `WHERE` raw rows ko filter karta hai, phir `GROUP BY` bachi hui rows ke groups banata hai, aur aakhir mein `HAVING` aggregate values (jaise `SUM(qty) >= 2`) ke basis par groups ko filter karta hai.
:::

:::qa
Kya `GROUP BY` mein har `SELECT` column ko likhna zaroori hota hai?
---
Arbitrary columns ke liye haan (Postgres aur MySQL `ONLY_FULL_GROUP_BY` mein). Lekin agar aap table ki primary key par `GROUP BY` karein (jaise `GROUP BY d.id`), to usi table ke functionally dependent columns (`d.name`, `d.price`) bina `GROUP BY` mein likhe bhi select kiye ja sakte hain.
:::

:::qa
`GROUP BY` ke saath `SELECT DISTINCT` ya `SUM(DISTINCT ...)` use karna kyun galat ho sakta hai?
---
`GROUP BY city` pehle hi har city ki ek unique row banata hai, isliye `SELECT DISTINCT` lagana redundant hai. Aur `SUM(DISTINCT qty)` real duplicate quantities (jaise do alag orders mein `qty = 2`) ko ek baar ginkar galat total nikaal deta hai. `DISTINCT` sirf `COUNT(DISTINCT col)` mein use karein jab unique items ginne hon.
:::

### Interview me ye bolo:

- "`COUNT(*)` saari rows ginta hai, `COUNT(col)` aur `AVG(col)` `NULL` values ko ignore karte hain."
- "`WHERE` grouping se pehle rows filter karta hai, `HAVING` grouping ke baad groups filter karta hai; aur `GROUP BY` primary key karne par Postgres/MySQL functionally dependent columns allow karte hain."

## Problems

Ab yeh padho. Yeh GROUP BY, aggregates, aur HAVING ke official pages hain.

1. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
2. [PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
5. [MySQL aggregate functions](https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html)
6. [SQLite aggregate functions](https://www.sqlite.org/lang_aggfunc.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
