---
title: "SQL CRUD"
slug: sql-crud
section: sql
description: "INSERT row jodta hai, UPDATE ek badalta hai, aur DELETE ek hataata hai."
tags: ["sql","insert","update","delete"]
code: none
---

## Why it matters

Jo table kabhi nahi badalti, woh sirf ek baar padhi jaane wali static list hoti hai. Asal kaam mein aap nayi dishes add karte hain, prices update karte hain, aur jo dish menu se hat gayi ho use delete karte hain—yeh teeno writes `INSERT`, `UPDATE`, aur `DELETE` se hote hain, aur `SELECT` dikhata hai ki write ke baad kya badla. Real-world job mein jab counter `idli` ko 40 se 50 rupaye karta hai, to agle read mein 50 dikhna chahiye na ki purana 40; interviews mein bhi join se pehle aksar yeh poochha jaata hai ki agar `WHERE` lagana bhool jaayein to kya hoga.

## Definition

CRUD ek row par hone wale chaar basic operations ko kehte hain: **Create** (`INSERT`), **Read** (`SELECT`), **Update** (`UPDATE`), aur **Delete** (`DELETE`). SQL commands ko chaar groups mein baanta jaata hai: **DDL** (Data Definition Language: `CREATE`, `ALTER`, `DROP`, `TRUNCATE` — table shape ke liye), **DML** (Data Manipulation Language: `INSERT`, `UPDATE`, `DELETE`, `SELECT` — rows ke liye), **DCL** (Data Control Language: `GRANT`, `REVOKE` — permissions ke liye), aur **TCL** (Transaction Control Language: `COMMIT`, `ROLLBACK` — transactions ke liye). Common data types mein integers (`INT`/`INTEGER`), decimal (`NUMERIC`/`DECIMAL`), text (`VARCHAR(n)`/`TEXT`), boolean (`BOOLEAN`), aur date/time (`DATE`/`TIMESTAMP`) aate hain.

**DDL Portability Note:** `id INTEGER PRIMARY KEY` sirf **SQLite** mein apne aap `id` generate karta hai. **PostgreSQL** mein auto-increment ke liye `id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY` aur **MySQL** mein `id INT AUTO_INCREMENT PRIMARY KEY` likhna padta hai.

`WHERE` clause batata hai kin rows par kaam hoga (`WHERE id = 2`). Bina `WHERE` ke `UPDATE` saari rows badal deta hai aur `DELETE` saari rows mita deta hai. **UPSERT** (`INSERT ... ON CONFLICT DO UPDATE` SQLite/Postgres mein, ya `ON DUPLICATE KEY UPDATE` MySQL mein) tab kaam aata hai jab row maujood ho to update karna ho, warna insert.

`DELETE` ek-ek row hatata hai (filterable with `WHERE`, rollback possible), `TRUNCATE` poori table tez se khaali karta hai aur table structure rakhta hai (SQLite mein `TRUNCATE` nahi hota, wahan `DELETE FROM table` use hota hai), aur `DROP TABLE` poori table aur uska data dono hamesha ke liye mita deta hai. Rollback ke mamle mein `TRUNCATE` PostgreSQL mein transactional hai (transaction ke andar roll back ho sakta hai), jabki MySQL mein yeh implicit commit karta hai aur roll back nahi hota.

## Example

Neeche 5-row ka sample `dish` table hai jisse hum saare CRUD aur UPSERT operations chalayenge:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: `INSERT` jahan `id` apne aap `6` generate hota hai)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL
);

INSERT INTO dish (id, name, price) VALUES
  (1, 'dosa', 120),
  (2, 'idli', 40),
  (3, 'vada', 50),
  (4, 'poha', 45),
  (5, 'paratha', 90);

INSERT INTO dish (name, price) VALUES ('uttapam', 110);
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|40
3|vada|50
4|poha|45
5|paratha|90
6|uttapam|110
```

`UPDATE` se pehle relevant rows:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |

**Dialect: SQLite** (Query 2: `UPDATE` — sirf `id = 2` ki price badalna)

```sql
UPDATE dish SET price = 50 WHERE id = 2;
SELECT id, name, price FROM dish WHERE id IN (1, 2, 3) ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|50
3|vada|50
```

`UPSERT` se pehle maujooda table:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 50 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |
| 6 | uttapam | 110 |

**Dialect: SQLite / PostgreSQL** (Query 3: `UPSERT` — agar `id` pehle se hai to update, warna insert; MySQL mein `ON DUPLICATE KEY UPDATE` use hota hai)

```sql
INSERT INTO dish (id, name, price) VALUES (2, 'idli', 55), (7, 'upma', 60)
ON CONFLICT(id) DO UPDATE SET price = excluded.price;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|55
3|vada|50
4|poha|45
5|paratha|90
6|uttapam|110
7|upma|60
```

`DELETE` se pehle table:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 55 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |
| 6 | uttapam | 110 |
| 7 | upma | 60 |

**Dialect: SQLite** (Query 4: `DELETE` — `id = 4` (`poha`) hatana)

```sql
DELETE FROM dish WHERE id = 4;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|55
3|vada|50
5|paratha|90
6|uttapam|110
7|upma|60
```

Note: Postgres aur SQLite `INSERT`/`UPDATE`/`DELETE` ke saath `RETURNING` support karte hain, jabki MySQL nahi karta; isliye humne har write ke baad `SELECT` chalaya hai jo teeno engines par chalta hai.

## Dry run

1. Shuruati 5 rows ke baad `INSERT INTO dish (name, price) VALUES ('uttapam', 110)` chalta hai; SQLite ka `INTEGER PRIMARY KEY` apne aap `id = 6` deta hai.
2. `UPDATE dish SET price = 50 WHERE id = 2` sirf `idli` ki price 40 se 50 karta hai; `dosa` (120) aur `vada` (50) untouched rehte hain.
3. `UPSERT` do rows laata hai: `id = 2` pehle se maujood hai isliye `ON CONFLICT(id) DO UPDATE` `idli` ko 55 kar deta hai, aur `id = 7` (`upma`) nayi row ban kar insert hota hai.
4. `DELETE FROM dish WHERE id = 4` poori `poha` row ko hata deta hai—bina `WHERE` ke yeh saari 7 rows uda deta.

## Common mistakes

- Yeh maan lena ki `id INTEGER PRIMARY KEY` Postgres ya MySQL mein bhi auto-generate karega. Sirf SQLite mein karta hai; Postgres mein `GENERATED ... AS IDENTITY` aur MySQL mein `AUTO_INCREMENT` chahiye.
- `UPDATE` ya `DELETE` mein `WHERE` bhool jaana—poori table update ya delete ho jaati hai.
- `DELETE`, `TRUNCATE`, aur `DROP` ko ek samajhna: `DELETE` rows hatata hai (filterable), `TRUNCATE` saari rows tez se hatata hai par table rakhta hai, aur `DROP` table ko hi mita deta hai.
- `WHERE` mein `SET` likhna, ya `SET` aur comparison `=` ko mix karna.
- MySQL mein `RETURNING` ya `ON CONFLICT` use karne ki koshish karna (MySQL `ON DUPLICATE KEY UPDATE` use karta hai).

## Summary

- **SQL Categories & Types.** DDL (`CREATE`/`DROP`/`TRUNCATE`), DML (`INSERT`/`SELECT`/`UPDATE`/`DELETE`), DCL (`GRANT`), TCL (`COMMIT`/`ROLLBACK`), aur basic types (`INT`, `NUMERIC`, `TEXT`/`VARCHAR`, `BOOLEAN`, `DATE`).
- **DDL Portability.** `id INTEGER PRIMARY KEY` sirf SQLite mein auto-generate hota hai; Postgres mein `GENERATED ... AS IDENTITY` aur MySQL mein `AUTO_INCREMENT` chahiye.
- **CRUD & UPSERT.** `INSERT` jodta hai, `UPDATE` badalta hai, `DELETE` hatata hai, aur `ON CONFLICT DO UPDATE` (UPSERT) conflict par update karta hai.
- **DELETE vs TRUNCATE vs DROP.** `DELETE` row-by-row hatata hai (`WHERE` ke saath, hamesha transactional); `TRUNCATE` poori table tez se khaali karta hai (Postgres mein transactional, MySQL mein implicit commit); `DROP` table structure bhi mita deta hai.
- **WHERE Safety.** Bina `WHERE` ke `UPDATE` ya `DELETE` poori table ko affect karta hai.

## Practice

1. Agar `dish` table mein `id = 2` pehle se hai, to `INSERT INTO dish (id, name, price) VALUES (2, 'idli', 55) ON CONFLICT(id) DO UPDATE SET price = excluded.price;` kya karega?

:::answer
Kyunki `id = 2` par conflict hota hai, `ON CONFLICT(id) DO UPDATE` nayi row insert karne ke bajaye maujooda row (`idli`) ka `price` `55` par update kar dega.
:::

2. PostgreSQL aur MySQL mein auto-increment primary key likhne ka sahi DDL kya hai?

:::answer
PostgreSQL mein `id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY` aur MySQL mein `id INT AUTO_INCREMENT PRIMARY KEY` likha jaata hai. `id INTEGER PRIMARY KEY` sirf SQLite mein auto-generate karta hai.
:::

3. `DELETE FROM dish;`, `TRUNCATE TABLE dish;`, aur `DROP TABLE dish;` mein kya farak hai?

:::answer
`DELETE FROM dish` saari rows ek-ek karke hatata hai (aur `WHERE` ke saath filter bhi ho sakta hai). `TRUNCATE TABLE dish` (Postgres/MySQL) poore table data ko tez se khaali karta hai par table structure rakhta hai. `DROP TABLE dish` table ka data aur structure dono hamesha ke liye delete kar deta hai.
:::

## Interview Q&A

:::qa
DDL, DML, DCL, aur TCL mein kya farak hai?
---
DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) table aur database objects ki definition banata/badalta hai. DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) rows ke data par kaam karta hai. DCL (`GRANT`, `REVOKE`) access permissions control karta hai, aur TCL (`COMMIT`, `ROLLBACK`, `SAVEPOINT`) transactions manage karta hai.
:::

:::qa
`DELETE`, `TRUNCATE`, aur `DROP` mein kya difference hai?
---
`DELETE` ek DML command hai jo `WHERE` ke saath selected rows hatata hai aur rollback ho sakta hai. `TRUNCATE` ek DDL command hai jo saari rows tez se hatata hai (table structure rehta hai; SQLite mein nahi hota; PostgreSQL mein yeh transactional hai par MySQL mein implicit commit karta hai isliye wahan roll back nahi hota). `DROP` poori table aur uska structure dono hata deta hai.
:::

:::qa
UPSERT kya hota hai aur SQLite/Postgres vs MySQL mein kaise likhte hain?
---
UPSERT ka matlab hai "agar row nahi hai to INSERT karo, aur agar key conflict ho to UPDATE karo". SQLite aur PostgreSQL mein `INSERT ... ON CONFLICT(col) DO UPDATE SET ...` use hota hai, jabki MySQL mein `INSERT ... ON DUPLICATE KEY UPDATE ...` likhte hain.
:::

:::qa
Kya `id INTEGER PRIMARY KEY` har database mein auto-increment karta hai?
---
Nahi. Yeh sirf SQLite mein auto-generate karta hai. PostgreSQL mein `GENERATED ALWAYS AS IDENTITY` (ya `BY DEFAULT`) aur MySQL mein `AUTO_INCREMENT` lagana zaroori hai.
:::

:::qa
`UPDATE` ya `DELETE` mein `WHERE` chhod dene par kya hota hai?
---
`UPDATE` bina `WHERE` ke table ki har row badal deta hai, aur `DELETE` bina `WHERE` ke saari rows mita deta hai. Isliye production mein `UPDATE` ya `DELETE` chalane se pehle hamesha `SELECT` se `WHERE` condition verify karni chahiye.
:::

### Interview me ye bolo:

- "`DELETE` row-level DML hai jo hamesha roll back ho sakta hai, `TRUNCATE` table ko tez se khaali karta hai (Postgres mein transactional, MySQL mein implicit commit), aur `DROP` table ko hi hata deta hai."
- "Auto-increment syntax portable nahi hai: SQLite mein `INTEGER PRIMARY KEY`, Postgres mein `GENERATED AS IDENTITY`, aur MySQL mein `AUTO_INCREMENT` hota hai."

## Problems

Ab yeh padho. Yeh INSERT, UPDATE, DELETE, aur us SELECT ke official pages hain jo result print karta hai.

1. [PostgreSQL INSERT](https://www.postgresql.org/docs/current/sql-insert.html)
2. [PostgreSQL UPDATE](https://www.postgresql.org/docs/current/sql-update.html)
3. [PostgreSQL DELETE](https://www.postgresql.org/docs/current/sql-delete.html)
4. [MySQL UPDATE](https://dev.mysql.com/doc/refman/8.4/en/update.html)
5. [MySQL DELETE](https://dev.mysql.com/doc/refman/8.4/en/delete.html)
6. [SQLite UPDATE](https://www.sqlite.org/lang_update.html)
7. [SQLite DELETE](https://www.sqlite.org/lang_delete.html)
