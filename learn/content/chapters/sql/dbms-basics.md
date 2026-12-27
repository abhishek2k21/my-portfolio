---
title: "DBMS ki buniyad"
slug: dbms-basics
section: sql
description: "Table rows aur columns hai. Query dosa print karti hai, phir idli."
tags: ["sql","table","dbms"]
code: none
---

## Why it matters

Ek saath kai programs ko same menu data ki zaroorat padti hai. Ek comma-separated file `dosa` aur `idli` ko store to kar sakti hai, lekin woh yeh guarantee nahi de sakti ki jab do programs ek saath likhein to `id` 1 unique rahe. Database management system (DBMS) woh software hai jo table ko store karta hai, key rules check karta hai, aur sabhi programs ko consistent jawab deta hai. Real-world job mein menu aur prices ek hi table mein rehte hain jahan se har service data padhti hai, aur interviews mein aksar aage badhne se pehle aapko row aur column mein farak batane ke liye kaha jaata hai.

## Definition

Table rows aur columns ka ek structure hai, jahan har row ek record hota hai aur har column us record ka ek specific fact batata hai. Jo program is table ko manage karta hai use database management system (DBMS) kehte hain, aur jis language se aap usse baat karte hain use SQL kehte hain.

Is example mein table ka naam `dish` hai, jisme chaar columns hain: `id` aur `price` integers hain, aur `name` aur `category` text hain. Har row ek alag dish aur uska daam rakhti hai. Primary key har row ko uniquely pehchanti hai; yahan `id` primary key hai, isliye number `1` sirf `dosa` ka hai aur kisi doosri row ko nahi mil sakta.

Ek zaroori farak: table ke columns aur data types ke layout ko **table definition** kehte hain. Log bolchaal mein kabhi-kabhi use "table schema" keh dete hain, lekin SQL mein **schema** ka matlab alag hai. Ise ek almari ke folders ki tarah samjho: **PostgreSQL** mein **schema** ek **namespace** (folder) hota hai jo ek database ke andar tables, views aur functions ko group karta hai (jaise `public.dish` ya `billing.invoice`). **MySQL** mein `SCHEMA` poore `DATABASE` ka synonym hai (`CREATE SCHEMA` aur `CREATE DATABASE` ek hi kaam karte hain).

`CREATE TABLE` table definition banata hai, `INSERT` rows likhta hai, aur `SELECT` data ko padhta hai—isi read operation ko **query** kehte hain. Missing cell ko `NULL` likh kar dikhaya jaata hai (zero nahi), halanki is script mein koi missing cell nahi hai.

MySQL, Postgres aur SQLite is baat par agree karte hain ki table rows aur columns se banti hai, lekin har rule par teeno same nahi hain. Postgres unquoted naam ko lowercase mein badal deta hai (`Dish` aur `dish` ek hi maane jaate hain), jabki MySQL mein table-name ka case operating system aur `lower_case_table_names` setting par depend karta hai. Text ko `||` se jodna Postgres aur SQLite mein kaam karta hai, lekin MySQL ko `CONCAT` chahiye hota hai jab tak `PIPES_AS_CONCAT` on na ho. Isi tarah Postgres mein `LIKE` case-sensitive hota hai, jabki MySQL ki default `utf8mb4` collation case-insensitive hoti hai.

Isolation alag se transactions chapter ka topic hai, isliye yahan ek basic rule jaan lena kaafi hai. Postgres default taur par `READ COMMITTED` use karta hai aur `READ UNCOMMITTED` ko bhi `READ COMMITTED` ki tarah treat karta hai, isliye koi query aisi row nahi dekhti jo abhi commit nahi hui hai. MySQL InnoDB default `REPEATABLE READ` use karta hai, isliye kisi doosre engine ke uncommitted read behavior ko Postgres ka result maan kar mat chaliye.

## Example

Neeche 5-row ka sample `dish` table hai jo query chalane se pehle database mein maujood hai:

| id | name | category | price |
| --- | --- | --- | --- |
| 1 | dosa | South Indian | 120 |
| 2 | idli | South Indian | 40 |
| 3 | vada | South Indian | 50 |
| 4 | poha | Maharashtrian | 45 |
| 5 | paratha | North Indian | 90 |

**Dialect: SQLite** (table setup + Query 1: poora menu `id` ke order mein padhna)

```sql
CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL
);

INSERT INTO dish (id, name, category, price) VALUES
  (1, 'dosa', 'South Indian', 120),
  (2, 'idli', 'South Indian', 40),
  (3, 'vada', 'South Indian', 50),
  (4, 'poha', 'Maharashtrian', 45),
  (5, 'paratha', 'North Indian', 90);

SELECT id, name, category, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|category|price
1|dosa|South Indian|120
2|idli|South Indian|40
3|vada|South Indian|50
4|poha|Maharashtrian|45
5|paratha|North Indian|90
```

Current `dish` rows:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (Query 2: 50 rupaye ya usse mehengi dishes, sabse mehengi pehle)

```sql
SELECT name, price FROM dish WHERE price >= 50 ORDER BY price DESC;
```

**Expected output**

```output
name|price
dosa|120
paratha|90
vada|50
```

Filter ke liye `category` aur `id`:

| id | name | category |
| --- | --- | --- |
| 1 | dosa | South Indian |
| 2 | idli | South Indian |
| 3 | vada | South Indian |
| 4 | poha | Maharashtrian |
| 5 | paratha | North Indian |

**Dialect: SQLite** (Query 3: sirf South Indian dishes `id` ke order mein)

```sql
SELECT id, name FROM dish WHERE category = 'South Indian' ORDER BY id;
```

**Expected output**

```output
id|name
1|dosa
2|idli
3|vada
```

Summary ke liye sabhi 5 `price` values:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (Query 4: total dishes, sabse sasti aur sabse mehengi price)

```sql
SELECT COUNT(*) AS total_dishes, MIN(price) AS cheapest, MAX(price) AS costliest FROM dish;
```

**Expected output**

```output
total_dishes|cheapest|costliest
5|40|120
```

Script ko upar se padho. `CREATE TABLE dish` chaar columns ke saath khaali table banata hai. `id` pe `INTEGER PRIMARY KEY` ka matlab hai har `id` ek row ko uniquely pehchanti hai. `TEXT NOT NULL` aur `INTEGER NOT NULL` ensure karte hain ki koi cell khaali (`NULL`) na chhoote. `ORDER BY` zaroori hai kyunki bina `ORDER BY` ke Postgres aur MySQL kisi fixed order ki guarantee nahi dete.

## Dry run

Shuru mein koi row nahi hai. `INSERT` 5 rows (`dosa`, `idli`, `vada`, `poha`, `paratha`) daalta hai. Query 1 mein `WHERE` nahi hai, isliye sabhi 5 rows `id` 1 se 5 tak print hoti hain. Query 2 mein `price >= 50` filter lagta hai jisse `idli` (40) aur `poha` (45) bahar ho jaate hain, aur `ORDER BY price DESC` bachi hui 3 rows ko 120, 90, 50 ke order mein rakhta hai. Query 3 `category = 'South Indian'` se pehli teen rows chhaant-ti hai. Query 4 poori table ko ek summary row mein summarize karti hai: 5 dishes, minimum 40, maximum 120.

## Common mistakes

- Table ke column layout ko "schema" bolna; PostgreSQL mein schema ek namespace hai aur MySQL mein `DATABASE` ka synonym hai.
- SQL mein `==` likhna. Comparison `=` hai; baad ke `UPDATE` mein assignment `SET` hai.
- Yeh expect karna ki Postgres `LIKE` `Dosa` aur `dosa` ko same text maane. Nahi maanta.
- Missing cell ko zero kehna. Missing cell `NULL` hota hai, aur zero ek valid number hai.
- `ORDER BY` ke bina row order par bharosa karna. Postgres aur MySQL bina `ORDER BY` ke order guarantee nahi karte.

## Summary

- **Table.** Table rows (records) aur columns (facts) se banti hai; hamari `dish` table mein 5 rows aur 4 columns hain.
- **Schema vs Table definition.** Table ke columns/types uski table definition hain; PostgreSQL mein schema ek namespace hai aur MySQL mein database ka synonym.
- **Primary key.** `id` har row ko uniquely pehchanti hai—`id` 1 sirf `dosa` ki hai.
- **Queries.** `CREATE TABLE` table banata hai, `INSERT` rows likhta hai, aur `SELECT` (`WHERE`, `ORDER BY`, aggregates ke saath) data padhta hai.
- **Engines.** SQLite scripts chalata hai; MySQL aur Postgres identifiers, `LIKE` case-sensitivity, aur `||` vs `CONCAT` par alag behave karte hain.

## Practice

1. Query 2 (`WHERE price >= 50 ORDER BY price DESC`) mein `idli` aur `poha` kyun nahi aaye?

:::answer
Kyunki `idli` ka price 40 hai aur `poha` ka 45—dono `price >= 50` condition ko fail karte hain. Sirf `dosa` (120), `paratha` (90), aur `vada` (50) filter pass karte hain.
:::

2. Agar koi interviewer pooche "SQL mein schema kya hota hai?", to Postgres aur MySQL ka farak kya bataoge?

:::answer
PostgreSQL mein schema database ke andar ek namespace hai jo tables, views aur functions ko group karta hai (jaise `public.dish`). MySQL mein `SCHEMA` aur `DATABASE` ek hi cheez ke do naam hain. Table ke columns aur types ko table definition kehte hain.
:::

3. Doosra insert `id` 1 use kare to kya hota hai?

:::answer
Primary key ek row ko pehchanti hai. `id` 1 pehle se `dosa` hai, isliye `id` 1 wala doosra insert fail hota hai aur table mein wahi 5 rows rehti hain.
:::

## Interview Q&A

:::qa
Table aur row-column mein kya farak hai?
---
Table rows aur columns ka grid hai. Har row ek complete record hai (jaise `1|dosa|South Indian|120`), aur har column us record ka ek specific fact batata hai (`id`, `name`, `category`, `price`).
:::

:::qa
SQL mein "schema" ka asal matlab kya hai?
---
PostgreSQL mein schema ek namespace hai jo ek database ke andar tables aur views ko organize karta hai (default `public`). MySQL mein `SCHEMA` `DATABASE` ka synonym hai. Table ke columns aur data types ko table definition kehte hain, na ki schema.
:::

:::qa
Primary key kya karti hai?
---
Primary key table ki har row ko uniquely pehchanti hai aur standard SQL (PostgreSQL, MySQL) mein duplicate aur `NULL` dono values ko rokti hai (SQLite mein `INTEGER PRIMARY KEY` rowid ki wajah se `NULL` reject karta hai, jabki legacy non-`INTEGER PRIMARY KEY` tables `NOT NULL` ya `WITHOUT ROWID` ke bina `NULL` allow kar deti hain). `dish` mein `id` primary key hai, isliye value `1` sirf `dosa` ko mil sakti hai.
:::

:::qa
DBMS ek CSV file se behtar kyun hai?
---
CSV file data store to kar sakti hai, lekin jab do programs ek saath likhein to woh key uniqueness, data types, concurrent access, aur transactional consistency ki guarantee nahi de sakti. DBMS yeh sab enforce karta hai.
:::

:::qa
PostgreSQL aur MySQL mein beginner-level syntax differences kya hain?
---
Postgres unquoted identifiers ko lowercase karta hai, `LIKE` case-sensitive rakhta hai, aur `||` se strings jodta hai. MySQL mein table-name case OS/setting par depend karta hai, default `LIKE` case-insensitive hota hai, aur string concatenation ke liye `CONCAT()` chahiye hota hai.
:::

### Interview me ye bolo:

- "Table ke columns aur types uski table definition hain; PostgreSQL mein schema ek namespace hai aur MySQL mein database ka synonym."
- "Primary key har row ko uniquely pehchanti hai, aur bina `ORDER BY` ke koi bhi RDBMS row order guarantee nahi karta."

## Problems

Ab yeh padho. Yeh table, names, aur us SQLite ke official pages hain jise build chalata hai.

1. [PostgreSQL SQL tutorial](https://www.postgresql.org/docs/current/tutorial-sql.html)
2. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
3. [PostgreSQL identifiers](https://www.postgresql.org/docs/current/sql-syntax-lexical.html)
4. [MySQL creating tables](https://dev.mysql.com/doc/refman/8.4/en/creating-tables.html)
5. [MySQL identifier case](https://dev.mysql.com/doc/refman/8.4/en/identifier-case-sensitivity.html)
6. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
