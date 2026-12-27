---
title: "Keys aur constraints"
slug: keys-constraints
section: sql
description: "Primary key ek row ko pehchanti hai. Foreign key doosri table ki row ki taraf point karti hai."
tags: ["sql","primary-key","foreign-key","constraint"]
code: none
---

## Why it matters

Agar koi sale aisi dish ka naam le jo database mein maujood hi nahi hai, to woh ek broken row hai. Isi tarah agar doosri dish `id` 1 ko dubara use kar le, to woh bhi galat hai kyunki phir aap pata nahi laga sakte ki `1` kis row ki baat kar raha hai. Constraints woh rules hain jinhe engine har write par check karta hai. Real-world job mein `sale` table ek `dish_id` store karti hai aur agar woh dish missing ho to database us sale ko reject kar deta hai; interviews mein bhi aksar poochha jaata hai ki kaun si key row ko identify karti hai aur kaun si sirf doosri table ki row ki taraf point karti hai.

## Definition

**Primary key** ek table mein har row ko uniquely pehchanti hai (`NOT NULL` + unique, aur har table mein sirf ek primary key hoti hai). **Candidate key** koi bhi column ya column-set hai jo har row ko uniquely identify kar sake (jaise `id` aur `code` dono agar `code` `NOT NULL UNIQUE` ho); inme se ek ko primary key chuna jaata hai. Jab ek se zyada columns milkar primary key banayein, to use **composite key** kehte hain (jaise `PRIMARY KEY (combo_id, dish_id)`). Ek SQLite legacy caveat dhyan rakhein: standard SQL (PostgreSQL, MySQL) mein har primary key column `NOT NULL` hota hai, lekin SQLite mein non-`INTEGER PRIMARY KEY` aur composite primary keys `NOT NULL` ya `WITHOUT ROWID` ke bina `NULL` allow kar deti hain.

**Foreign key** doosri table ki primary (ya unique) key ki taraf point karti hai (`sale.dish_id REFERENCES dish(id)`). Parent row delete karne par kya hoga, yeh **ON DELETE** action tay karta hai: `RESTRICT` / `NO ACTION` delete rokta hai (PostgreSQL mein `RESTRICT` hamesha turant check karta hai, jabki `NO ACTION` ko `DEFERRABLE` banakar `COMMIT` par check kiya ja sakta hai), `CASCADE` child rows ko bhi delete kar deta hai, aur `SET NULL` child ka foreign key `NULL` kar deta hai.

**UNIQUE** duplicate non-null values ko rokta hai, aur PostgreSQL, MySQL, aur SQLite teeno mein ek `UNIQUE` column **multiple `NULL`s** allow karta hai (kyunki SQL mein `NULL != NULL`). **CHECK** constraint value par rule lagata hai (jaise `CHECK (price > 0)`), aur `NOT NULL` missing values ko rokta hai. Dhyan rahe ki `NULL` `CHECK` constraint ko pass kar jaata hai jab tak `NOT NULL` saath mein na lagaya jaaye, kyunki `CHECK` sirf `FALSE` ko rokta hai, `UNKNOWN` ko nahi.

**DDL Portability Note:** `id INTEGER PRIMARY KEY` sirf **SQLite** mein auto-generate hota hai; **PostgreSQL** mein `GENERATED ALWAYS AS IDENTITY` aur **MySQL** mein `AUTO_INCREMENT` chahiye. SQLite mein `PRAGMA foreign_keys = ON` zaroori hai, jabki Postgres aur MySQL InnoDB by default foreign keys enforce karte hain.

## Example

Neeche 5-row `dish` aur 5-row `sale` tables hain jahan `UNIQUE`, `CHECK`, aur `ON DELETE CASCADE` lage hain:

| id | code | name | price |
| --- | --- | --- | --- |
| 1 | D01 | dosa | 120 |
| 2 | NULL | idli | 40 |
| 3 | NULL | vada | 50 |
| 4 | P01 | poha | 45 |
| 5 | R01 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: `UNIQUE` column `code` mein multiple `NULL`s allow hote hain)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
PRAGMA foreign_keys = ON;

CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  code TEXT UNIQUE,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price > 0)
);

CREATE TABLE sale (
  id INTEGER PRIMARY KEY,
  dish_id INTEGER NOT NULL REFERENCES dish(id) ON DELETE CASCADE,
  qty INTEGER NOT NULL CHECK (qty > 0)
);

INSERT INTO dish (id, code, name, price) VALUES
  (1, 'D01', 'dosa', 120),
  (2, NULL, 'idli', 40),
  (3, NULL, 'vada', 50),
  (4, 'P01', 'poha', 45),
  (5, 'R01', 'paratha', 90);

INSERT INTO sale (id, dish_id, qty) VALUES
  (1, 1, 2),
  (2, 2, 3),
  (3, 1, 1),
  (4, 4, 2),
  (5, 5, 1);

SELECT id, code, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|code|name|price
1|D01|dosa|120
2|NULL|idli|40
3|NULL|vada|50
4|P01|poha|45
5|R01|paratha|90
```

Input `sale` rows:

| id | dish_id | qty |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 1 | 1 |
| 4 | 4 | 2 |
| 5 | 5 | 1 |

**Dialect: SQLite** (Query 2: `sale` aur `dish` ko foreign key par join karke bill nikalna)

```sql
SELECT sale.id, dish.name, sale.qty, dish.price * sale.qty AS total
FROM sale
JOIN dish ON dish.id = sale.dish_id
ORDER BY sale.id;
```

**Expected output**

```output
id|name|qty|total
1|dosa|2|240
2|idli|3|120
3|dosa|1|120
4|poha|2|90
5|paratha|1|90
```

Delete se pehle `sale` table:

| id | dish_id | qty |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 1 | 1 |
| 4 | 4 | 2 |
| 5 | 5 | 1 |

**Dialect: SQLite** (Query 3: `ON DELETE CASCADE` — `dish` 4 (`poha`) delete karne par uski `sale` 4 bhi delete ho jaati hai)

```sql
PRAGMA foreign_keys = ON;
DELETE FROM dish WHERE id = 4;
SELECT id, dish_id, qty FROM sale ORDER BY id;
```

**Expected output**

```output
id|dish_id|qty
1|1|2
2|2|3
3|1|1
5|5|1
```

`combo_item` ke liye input rows:

| combo_id | dish_id | qty |
| --- | --- | --- |
| 101 | 1 | 1 |
| 101 | 2 | 2 |
| 102 | 1 | 1 |
| 102 | 3 | 2 |
| 103 | 5 | 1 |

**Dialect: SQLite** (Query 4: Composite primary key `(combo_id, dish_id)` — ek combo mein same dish do baar nahi aa sakti)

```sql
-- Dialect: SQLite (composite PK syntax is portable across SQLite, PostgreSQL, MySQL)
CREATE TABLE combo_item (
  combo_id INTEGER NOT NULL,
  dish_id INTEGER NOT NULL REFERENCES dish(id),
  qty INTEGER NOT NULL CHECK (qty > 0),
  PRIMARY KEY (combo_id, dish_id)
);

INSERT INTO combo_item VALUES
  (101, 1, 1),
  (101, 2, 2),
  (102, 1, 1),
  (102, 3, 2),
  (103, 5, 1);

SELECT combo_id, dish_id, qty FROM combo_item ORDER BY combo_id, dish_id;
```

**Expected output**

```output
combo_id|dish_id|qty
101|1|1
101|2|2
102|1|1
102|3|2
103|5|1
```

## Dry run

1. Query 1 dikhati hai ki `idli` aur `vada` dono ke `code` `NULL` hain phir bhi `UNIQUE` constraint pass hota hai, kyunki SQLite/Postgres/MySQL mein multiple `NULL`s allowed hain.
2. Query 2 `sale.dish_id` ko `dish.id` se milakar har sale ka total (`qty * price`) nikalta hai.
3. Query 3 mein `dish` 4 (`poha`) delete hota hai; `ON DELETE CASCADE` ki wajah se `sale` id 4 (`dish_id = 4`) apne aap delete ho jaati hai.
4. Query 4 mein `(101, 1)` aur `(101, 2)` allowed hain kyunki pair unique hai, par `(101, 1)` dubara insert karne par composite PK error degi.

## Common mistakes

- Yeh bolna ki `UNIQUE` column sirf ek `NULL` allow karta hai. PostgreSQL, MySQL, aur SQLite teeno mein `UNIQUE` column multiple `NULL`s allow karta hai.
- Yeh maan lena ki SQLite by default foreign keys check karta hai; har connection par `PRAGMA foreign_keys = ON` chalana padta hai.
- `id INTEGER PRIMARY KEY` ko Postgres/MySQL mein auto-increment samajhna (Postgres mein `GENERATED ... AS IDENTITY`, MySQL mein `AUTO_INCREMENT` chahiye).
- `ON DELETE` action soche bina foreign key banana—default `RESTRICT`/`NO ACTION` parent delete hone par error dega agar child rows maujood hain.
- Composite key ka order ya uniqueness na samajhna: `(101, 1)` aur `(102, 1)` alag pairs hain, par `(101, 1)` repeat nahi ho sakta.

## Summary

- **Primary, Candidate, Composite Keys.** Primary key ek row ko pehchanti hai (`NOT NULL` + unique); candidate keys sabhi valid unique identifiers hain; composite key multiple columns se banti hai.
- **Foreign Key & ON DELETE.** Foreign key parent row ki taraf point karti hai; `ON DELETE CASCADE`, `RESTRICT`, ya `SET NULL` parent delete par behavior tay karte hain.
- **UNIQUE & NULL.** PostgreSQL, MySQL, aur SQLite mein `UNIQUE` column multiple `NULL`s allow karta hai.
- **CHECK & NOT NULL.** `CHECK (price > 0)` galat values (`FALSE`) rokta hai, jabki `NULL` (`UNKNOWN`) `CHECK` pass kar jaata hai jab tak `NOT NULL` na ho.
- **DDL Portability.** `id INTEGER PRIMARY KEY` auto-increment sirf SQLite mein hota hai; SQLite mein `PRAGMA foreign_keys = ON` zaroori hai.

## Practice

1. Agar `dish` table mein `code TEXT UNIQUE` hai aur do rows mein `code = NULL` insert karein, to Postgres, MySQL, aur SQLite mein kya hoga?

:::answer
Teeno engines (PostgreSQL, MySQL, SQLite) mein insert safal hoga, kyunki SQL mein `NULL` kisi doosre `NULL` ke barabar nahi hota—isliye `UNIQUE` column multiple `NULL`s allow karta hai.
:::

2. `ON DELETE CASCADE` aur `ON DELETE RESTRICT` mein kya farak hai?

:::answer
`ON DELETE RESTRICT` (ya `NO ACTION`) parent row ko delete hone se rokta hai agar koi child row uski taraf point kar rahi ho. `ON DELETE CASCADE` parent row delete karne par usse judi saari child rows ko bhi delete kar deta hai.
:::

3. `combo_item` table mein `PRIMARY KEY (combo_id, dish_id)` ka kya matlab hai?

:::answer
Yeh ek composite primary key hai: `combo_id` repeat ho sakta hai aur `dish_id` bhi repeat ho sakta hai, lekin dono ka pair `(combo_id, dish_id)` duplicate nahi ho sakta aur dono `NOT NULL` hone chahiye.
:::

## Interview Q&A

:::qa
Kya `UNIQUE` column mein ek se zyada `NULL` aa sakte hain?
---
Haan. PostgreSQL (default), MySQL, aur SQLite teeno mein `UNIQUE` column multiple `NULL`s allow karta hai, kyunki SQL mein `NULL != NULL`. Standard SQL (PostgreSQL, MySQL) mein primary key kabhi `NULL` nahi ho sakti—halanki SQLite mein sirf `INTEGER PRIMARY KEY`, `WITHOUT ROWID`, ya explicit `NOT NULL` columns hi `NULL` reject karte hain.
:::

:::qa
Candidate key, Primary key, aur Composite key mein kya farak hai?
---
Candidate key koi bhi column ya column-set hai jo har row ko uniquely identify kar sake. Unme se jo key chuni jaati hai woh Primary key hai. Agar primary key do ya zyada columns ko milakar bane (jaise `(combo_id, dish_id)`), to use Composite key kehte hain.
:::

:::qa
Foreign key par `ON DELETE` ke kaun-kaun se actions hote hain?
---
Main actions hain: `RESTRICT` / `NO ACTION` (child maujood ho to parent delete rokta hai; PostgreSQL mein `NO ACTION` ko `DEFERRABLE` banakar `COMMIT` par check kiya ja sakta hai, jabki `RESTRICT` hamesha turant check karta hai), `CASCADE` (parent delete hote hi child rows bhi delete karta hai), aur `SET NULL` (child ke foreign key ko `NULL` kar deta hai).
:::

:::qa
`CHECK` constraint kya karta hai?
---
`CHECK` har write par ek boolean condition verify karta hai, jaise `CHECK (price > 0)` ya `CHECK (qty > 0)`. Condition `FALSE` hone par `INSERT` ya `UPDATE` reject ho jaata hai; lekin `NULL` (`UNKNOWN`) `CHECK` ko pass kar jaata hai jab tak column par `NOT NULL` bhi na laga ho.
:::

:::qa
SQLite mein foreign keys by default kyun nahi chaltin?
---
Backward compatibility ke liye SQLite `PRAGMA foreign_keys` ko default `OFF` rakhta hai. Har connection par `PRAGMA foreign_keys = ON;` chalane se hi foreign key checks aur `ON DELETE` actions active hote hain, jabki PostgreSQL aur MySQL InnoDB mein yeh by default on rehte hain.
:::

### Interview me ye bolo:

- "PostgreSQL, MySQL, aur SQLite mein `UNIQUE` column multiple `NULL`s allow karta hai, jabki `PRIMARY KEY` kabhi `NULL` nahi ho sakti."
- "Composite key multiple columns ko milakar uniqueness enforce karti hai, aur `ON DELETE CASCADE`/`RESTRICT`/`SET NULL` parent delete par child behavior control karte hain."

## Problems

Ab yeh padho. Yeh primary keys, foreign keys, aur NOT NULL ke official pages hain.

1. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
2. [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK)
4. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
5. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
