---
title: "Subqueries aur CTE"
slug: subqueries-cte
section: sql
description: "CTE inner query ko naam deti hai. WITH, correlated subqueries, aur NOT IN NULL trap seekhein."
tags: ["sql","cte","with","subquery"]
code: none
---

## Why it matters

Kai SQL sawal do steps mein solve hote hain: pehle mehngi dishes alag karo, ya har category ka average price nikaalo, aur phir har row ko usse compare karo. Queries ko parentheses mein nest karna kaam karta hai, par zyada nesting se code padhna mushkil ho jaata hai. Common Table Expression (`WITH`) inner query ko upar hi ek saaf naam de deta hai taaki outer query seedhi angrezi jaisi lage. Real-world reports mein aapko correlated subqueries likhni hongi jo har row ko uske apne group se compare karein, aur yeh bhi samajhna hoga ki subquery mein `NULL` aane par `NOT IN` zero rows kyun lautaata hai.

## Definition

**Subquery** ek query ke andar likhi doosri query hoti hai, jahan inner query outer query ke liye rows ya ek single value banati hai. **Common Table Expression (CTE)**—jise `WITH` se likhte hain—us inner `SELECT` ko sirf us ek statement ke liye ek temporary naam deta hai.

CTE ko kitchen counter par rakhe ek prep bowl ki tarah samjhein: aap mehngi cheezein kaat kar `costly` naam ke bowl mein rakhte hain, usse final dish banate hain, aur khana bante hi bowl dho dete hain. `costly` koi stored table nahi hai. `CREATE TABLE` ki tarah `WITH` kuch save nahi karta—jaise hi statement khatam hoti hai, `costly` gayab ho jaata hai, isliye agli statement usse `SELECT` nahi kar sakti jab tak dubara define na kare. PostgreSQL, MySQL 8+, aur SQLite `WITH` support karte hain, jabki purana MySQL 5.7 nahi karta.

**Correlated subquery** alag tarah kaam karti hai: ek baar chalne ke bajay, yeh ek teacher ki tarah hai jo har student ke marks ko *uske apne class average* se compare karta hai. Inner query outer row ke column (`d2.category = d.category`) ko use karti hai, isliye woh har outer row ke hisaab se check hoti hai.

Aakhir mein, **`NOT IN` `NULL` trap** se bachein (jise filtering aur sorting chapter mein bhi dekha gaya hai). SQL ki three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`) mein `id NOT IN (1, 4, NULL)` ka matlab hota hai `id != 1 AND id != 4 AND id != NULL`. Matching rows (`1`, `4`) ke liye `FALSE AND UNKNOWN = FALSE` aata hai, jabki non-matching rows ke liye `TRUE AND UNKNOWN = UNKNOWN`—isliye koi bhi row `TRUE` nahi hoti aur subquery mein ek bhi `NULL` hone par `NOT IN` **zero rows** lautaata hai. `NOT EXISTS` is trap se bachta hai kyunki woh `NULL` se compare karne ke bajay match hone wali row ki maujoodgi check karta hai.

## Example

### 1. `WITH` ke saath named CTE (Dialect: SQLite 3; PostgreSQL aur MySQL 8+ compatible)

Hamare 6-row `dish` menu mein teen categories hain. CTE `costly` pehle `price >= 100` filter karta hai, aur outer query `costly` ko padhti hai.

| id | name | category | price |
| --- | --- | --- | --- |
| 1 | dosa | south | 120 |
| 2 | idli | south | 40 |
| 3 | vada | south | 50 |
| 4 | paneer | north | 180 |
| 5 | roti | north | 30 |
| 6 | chai | drink | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL 8+)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'dosa', 'south', 120),
  (2, 'idli', 'south', 40),
  (3, 'vada', 'south', 50),
  (4, 'paneer', 'north', 180),
  (5, 'roti', 'north', 30),
  (6, 'chai', 'drink', 25);
WITH costly AS (
  SELECT id, name, category, price FROM dish WHERE price >= 100
)
SELECT name, category, price FROM costly ORDER BY price DESC, name;
```

**Expected output**

```output
name|category|price
paneer|north|180
dosa|south|120
```

### 2. Correlated subquery: apni category ke average se upar (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

Har dish `d` ke liye inner query sirf `d.category` ka average nikaalti hai. South ka average `70` hai, North ka `105`, aur Drink ka `25`.

| id | name | category | price |
| --- | --- | --- | --- |
| 1 | dosa | south | 120 |
| 2 | idli | south | 40 |
| 3 | vada | south | 50 |
| 4 | paneer | north | 180 |
| 5 | roti | north | 30 |
| 6 | chai | drink | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'dosa', 'south', 120),
  (2, 'idli', 'south', 40),
  (3, 'vada', 'south', 50),
  (4, 'paneer', 'north', 180),
  (5, 'roti', 'north', 30),
  (6, 'chai', 'drink', 25);
SELECT d.name, d.category, d.price
FROM dish d
WHERE d.price > (
  SELECT AVG(d2.price) FROM dish d2 WHERE d2.category = d.category
)
ORDER BY d.category, d.name;
```

**Expected output**

```output
name|category|price
paneer|north|180
dosa|south|120
```

### 3. `NOT IN` `NULL` trap (Dialect: SQLite 3; PostgreSQL aur MySQL mein bhi same behavior)

Maan lijiye `featured` table mein promoted `dish_id`s hain aur ek row `NULL` hai. `NOT IN` chalane par zero rows aati hain, jabki `idli`, `vada`, aur `chai` featured nahi hain.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | paneer | 180 |
| 5 | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE featured (dish_id INTEGER);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40), (3, 'vada', 50), (4, 'paneer', 180), (5, 'chai', 25);
INSERT INTO featured VALUES (1), (4), (NULL);
SELECT name FROM dish WHERE id NOT IN (SELECT dish_id FROM featured);
```

**Expected output**

```output
name
```

### 4. `NOT EXISTS` se safe exclusion (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

Correlated `NOT EXISTS` check karta hai ki `f.dish_id = d.id` wali koi row hai ya nahi. Kyunki `NULL = d.id` `UNKNOWN` hota hai, `NULL` row kabhi match nahi karti aur result kharab nahi hota.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | paneer | 180 |
| 5 | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE featured (dish_id INTEGER);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40), (3, 'vada', 50), (4, 'paneer', 180), (5, 'chai', 25);
INSERT INTO featured VALUES (1), (4), (NULL);
SELECT d.name, d.price
FROM dish d
WHERE NOT EXISTS (
  SELECT 1 FROM featured f WHERE f.dish_id = d.id
)
ORDER BY d.id;
```

**Expected output**

```output
name|price
idli|40
vada|50
chai|25
```

## Dry run

Query 1 mein `costly` sirf `dosa` (`120`) aur `paneer` (`180`) rakhta hai, 100 se kam wali chaar dishes hata deta hai, aur `price DESC` se sort karke `paneer|north|180` phir `dosa|south|120` print karta hai. Semicolon ke baad `costly` khatam ho jaata hai.

Query 2 mein `chai` ka price `25` hai aur uski category ka average bhi `25` hai, isliye `25 > 25` false ho kar `chai` bahar ho jaati hai. `dosa` (`120 > 70`) aur `paneer` (`180 > 105`) apni category average se upar hone ki wajah se pass ho jaate hain.

Query 3 mein `featured` ke paas `(1, 4, NULL)` hai. `idli` (`id = 2`) ke liye SQL `2 != 1 AND 2 != 4 AND 2 != NULL` check karta hai, jo `TRUE AND TRUE AND UNKNOWN` ban kar `UNKNOWN` ho jaata hai. Kyunki `WHERE` sirf `TRUE` rows rakhta hai, zero rows lautti hain. Query 4 mein `NOT EXISTS` poochhta hai ki kya `f.dish_id = 2` wali koi row hai? `1`, `4`, ya `NULL` mein se koi `2` ke barabar nahi, isliye `NOT EXISTS` `TRUE` hota hai aur `idli`, `vada`, `chai` print hote hain.

## Common mistakes

- `costly` jaise CTE ko permanent table samajhna jo agli statement mein bhi milega. Statement khatam hote hi CTE gayab ho jaata hai.
- Nullable column par `NOT IN (SELECT ...)` chalana. Subquery mein ek bhi `NULL` poori `WHERE` condition ko zero rows par le aata hai; `NOT EXISTS` use karein ya subquery mein `IS NOT NULL` lagayein.
- MySQL 5.7 se `WITH` chalane ki ummeed rakhna. CTE ke liye MySQL 8+, PostgreSQL, ya SQLite 3.8.3+ chahiye.
- Outer query mein aisa column maangna jo CTE ki `SELECT` list mein tha hi nahi. Outer query sirf CTE ke banaye columns dekh sakti hai.

## Summary

- **CTE (`WITH`).** Ek statement ke liye inner `SELECT` ko naam deta hai taaki multi-step queries saaf dikhein, aur statement ke baad gayab ho jaata hai.
- **Correlated subquery.** Outer column (`d2.category = d.category`) ko use karke har row ko uske apne group se compare karti hai.
- **`NOT IN` `NULL` trap.** `NOT IN (...)` mein ek bhi `NULL` aane par `!= NULL` `UNKNOWN` ho jaata hai aur zero rows milti hain.
- **`NOT EXISTS`.** Subquery table mein `NULL` hone par bhi bina galti ke unmatched rows nikaalta hai.
- **Engines.** PostgreSQL, MySQL 8+, aur SQLite `WITH`, correlated subqueries, aur `NOT EXISTS` chalate hain; MySQL 5.7 mein `WITH` nahi hai.

## Practice

1. Query 2 ke correlated subquery output mein `chai` (`25`) kyun nahi aaya?

:::answer
`chai` `drink` category ki akeli row hai, isliye uska category average `25` hai. Condition `d.price > AVG(...)` mein `25 > 25` false ho jaata hai.
:::

2. Query 3 ne zero rows kyun lautaayin, jabki `idli`, `vada`, aur `chai` `featured` mein nahi the?

:::answer
`featured` mein ek `NULL` row hai. `id NOT IN (1, 4, NULL)` expand hokar `id != 1 AND id != 4 AND id != NULL` banta hai: matching rows (`1`, `4`) ke liye `FALSE AND UNKNOWN = FALSE` aur non-matching rows (`2`, `3`, `5`) ke liye `TRUE AND UNKNOWN = UNKNOWN` aata hai, isliye `WHERE` sabko drop kar deta hai.
:::

3. Query 4 mein `NOT EXISTS` `NULL` trap se kaise bachta hai?

:::answer
`NOT EXISTS` check karta hai ki kya `f.dish_id = d.id` wali koi row exist karti hai. Kyunki `NULL = 2` `UNKNOWN` hota hai (`TRUE` nahi), `NULL` row kabhi match nahi hoti aur `idli`, `vada`, `chai` safely mil jaate hain.
:::

4. Kya Query 1 khatam hone ke baad doosri `SELECT` statement `costly` ko padh sakti hai?

:::answer
Nahi. `WITH` CTE sirf usi ek statement ke liye zinda rehta hai jisme use define kiya gaya ho. Multiple statements mein reuse karne ke liye `CREATE VIEW` ya `CREATE TABLE` use karein.
:::

## Interview Q&A

:::qa
Subquery kya hai, aur CTE nested subquery se alag kaise hai?
---
Subquery ek query ke andar likhi query hai. CTE (`WITH name AS (...)`) usi subquery ka named form hai jo statement ke upar likha jaata hai. Isse readability badhti hai aur ek hi named step ko bina repeat kiye kai baar use kar sakte hain, halanki statement khatam hote hi yeh gayab ho jaata hai.
:::

:::qa
Correlated subquery kya hoti hai?
---
Correlated subquery outer query ke kisi column ko reference karti hai (jaise `WHERE d2.category = d.category`), isliye uska result current outer row par depend karta hai. Ek baar chalne wali normal subquery ke mukable, yeh har outer row ke hisaab se evaluate hoti hai.
:::

:::qa
Jab column mein `NULL` ho sakta ho to `NOT IN (SELECT ...)` khatarnaak kyun hai?
---
SQL three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`) use karta hai. Agar subquery ek bhi `NULL` lauta de, to `x NOT IN (1, NULL)` ban jaata hai `x != 1 AND x != NULL`, jo `UNKNOWN` deta hai. `WHERE` `UNKNOWN` ko drop kar deta hai, isliye query chupchaap zero rows lautaati hai. Iske bajay `NOT EXISTS` use karein.
:::

:::qa
`NOT EXISTS` aur `LEFT JOIN ... WHERE right.id IS NULL` mein kab kya chunein?
---
Dono `NULL`s ko safely handle karte hain. `NOT EXISTS` intent zyada saaf dikhata hai aur pehla match milte hi ruk jaata hai, jabki `LEFT JOIN` mein agar right table unique na ho to duplicate rows aa sakti hain.
:::

:::qa
`WITH` par MySQL aur Postgres kahan alag hain?
---
PostgreSQL mein `WITH` (aur recursive CTE) kaafi purane versions se hai. MySQL ne `WITH` MySQL 8.0 mein joda, isliye MySQL 5.7 CTE syntax reject karta hai. SQLite 3.8.3+ bhi `WITH` support karta hai.
:::

:::qa
Kya CTE hamesha subquery ya join se tez chalta hai?
---
Zaroori nahi. CTE mukhya roop se readability aur structure ke liye hai. PostgreSQL (12+), MySQL 8+, aur SQLite ke modern optimizers non-materialized CTE ko subquery ki tarah main plan mein inline kar sakte hain.
:::

### Interview me ye bolo:

- "`WITH` CTE ek statement ke liye temporary naam deta hai taaki multi-step queries saaf rahein, jabki correlated subquery outer row ko reference karke har row ko uske apne group se compare karti hai."
- "Jab column mein `NULL` aa sakta ho to `NOT IN (subquery)` kabhi mat lagayein—ek bhi `NULL` ke saath matching rows `FALSE` aur non-matching rows `UNKNOWN` deti hain, isliye zero rows pass hoti hain; uski jagah `NOT EXISTS` use karein."

## Problems

PostgreSQL, MySQL, aur SQLite par `WITH`, subqueries, aur `EXISTS` ke liye yeh official docs padhein.

1. [PostgreSQL WITH](https://www.postgresql.org/docs/current/queries-with.html)
2. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
3. [PostgreSQL subqueries](https://www.postgresql.org/docs/current/functions-subquery.html)
4. [MySQL WITH](https://dev.mysql.com/doc/refman/8.4/en/with.html)
5. [MySQL subqueries](https://dev.mysql.com/doc/refman/8.4/en/subqueries.html)
6. [SQLite WITH](https://www.sqlite.org/lang_with.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
