---
title: "Indexes"
slug: indexes
section: sql
description: "B-tree, composite, aur covering indexes banayein, engines mein clustered vs secondary lookup samjhein, aur jaanein index writes ko kab slow karta hai."
tags: ["sql","index","explain","btree","covering-index"]
code: none
---

## Why it matters

`id = 4` ya `category = 'north'` dhoondhne ke liye poori table scan karna chhah dishes par chal jaata hai, par laakhon rows par database atak jaata hai. Indexes sorted B-tree ki madad se seedhe matching keys par jump karne dete hain. Real-world backends mein yeh jaanna zaroori hai ki kaun sa `CREATE INDEX` lagana hai, composite aur covering index kab kaam aate hain, aur writes par kya cost aati hai; interviews mein InnoDB, PostgreSQL, aur SQLite ke primary vs secondary lookup aur leftmost-prefix rule zaroor poochhe jaate hain.

## Definition

**Clustered index** ko ek dictionary ki tarah samjhein: shabd aur unke poore matlab ek hi sorted order mein saath rakhe hote hain, isliye shabd milte hi poori entry mil jaati hai. **Secondary index** kitaab ke peeche bane index jaisa hai: wahan `(topic, page_number)` sorted hota hai, isliye pehle topic dekhte hain aur phir us page par jaate hain—jab tak peeche wale index mein hi saara jawab na mil jaaye (**covering index**).

Alag engines primary aur secondary indexes ko alag tarah store karte hain:

- **SQLite:** `INTEGER PRIMARY KEY` wali table apni rows ko seedhe `rowid` ke B-tree mein store karti hai (`id` `rowid` ka alias hai). Primary-key lookup ke liye koi alag index-se-row jump nahi hota—`rowid` B-tree hi table hai. Secondary index (`CREATE INDEX`) `(indexed_columns, rowid)` store karta hai, isliye non-covering queries secondary index se `rowid` B-tree par jaati hain.
- **MySQL (InnoDB):** `PRIMARY KEY` hi clustered index hai—table ki rows PK B-tree ke leaf pages mein rehti hain. Secondary index `(indexed_columns, primary_key)` store karta hai, isliye non-covering secondary lookup pehle secondary B-tree se PK nikaalta hai, phir PK B-tree se row padhta hai.
- **PostgreSQL:** Rows unordered **heap** mein rehti hain, aur har index (primary key samet) ek alag B-tree hai jo heap tuple ka `(key, ctid)` pointer rakhta hai.

**Composite indexes aur leftmost-prefix rule:** `CREATE INDEX idx_cat_price ON dish(category, price)` pehle `category` se sort karta hai, phir har category ke andar `price` se—bilkul `(last_name, first_name)` wali phone book ki tarah. `category` ya `(category, price)` wali queries ise seedhe use karti hain, jabki akela `price` aam taur par ise use nahi kar sakta kyunki `price` leftmost column nahi hai (iska ek caveat **index skip scan** hai: MySQL 8.0.13+ aur SQLite jaise engines leading column mein kam distinct values hone par kabhi-kabhi skip scan kar lete hain).

**Covering indexes:** Agar index mein `WHERE` aur `SELECT` ke saare columns maujood hon (jaise `(category, price)` par `SELECT price ... WHERE category = 'south' AND price >= 50`), to engine main table ko chhue bina seedhe index se jawab de sakta hai (**Index Only Scan** / `USING COVERING INDEX`)—halanki PostgreSQL mein `Index Only Scan` **visibility map** check karta hai aur un pages ke liye heap par jaata hai jo all-visible na hon.

**Index kab nuksan karta hai:** Har `INSERT` aur `DELETE` ko table ke har index ko update karna padta hai, aur `UPDATE` ko un sabhi indexes ko update karna padta hai jinka column badla ho—jisse writes slow hote hain aur disk/RAM zyada lagti hai (PostgreSQL mein agar koi indexed column na badle to HOT update index writes ko skip kar sakta hai). Chhoti tables, unused filter columns, ya low-cardinality columns (jaise boolean flag) par index mat lagayein.

:::diagram
title: Clustered vs secondary index lookup
caption: SQLite (INTEGER PRIMARY KEY) aur InnoDB (PRIMARY KEY) mein primary B-tree mein hi row hoti hai. Secondary index key ke saath rowid/PK rakhta hai, isliye covering na hone par doosra lookup lagta hai.
lane: PK lookup | rowid/PK B-tree holds row directly
lane: Secondary lookup | secondary index -> rowid/PK -> row
lane: Covering lookup | secondary index has all columns -> done
:::

## Example

Neeche chaaron queries is 6-row `dish` table par chalti hain:

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

### 1. Primary key vs bina index wala column (Dialect: SQLite 3)

```sql
-- Dialect: SQLite 3 (EXPLAIN QUERY PLAN is SQLite-specific; Postgres/MySQL use EXPLAIN)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 4;
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE category = 'north';
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)

plan
SCAN dish
```

### 2. `CREATE INDEX` se secondary index banana (Dialect: SQLite 3; `CREATE INDEX` standard SQL hai)

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (CREATE INDEX syntax works identically in PostgreSQL and MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_cat ON dish(category);
EXPLAIN QUERY PLAN SELECT name, price FROM dish WHERE category = 'north';
```

**Expected output**

```output
plan
SEARCH dish USING INDEX idx_dish_cat (category=?)
```

### 3. Composite covering index (Dialect: SQLite 3)

Kyunki `idx_dish_cat_price` mein `category` aur `price` dono hain, `price` select karne ke liye table lookup nahi lagta.

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_cat_price ON dish(category, price);
EXPLAIN QUERY PLAN SELECT price FROM dish WHERE category = 'south' AND price >= 50;
```

**Expected output**

```output
plan
SEARCH dish USING COVERING INDEX idx_dish_cat_price (category=? AND price>?)
```

### 4. `(category, price)` par leftmost-prefix miss (Dialect: SQLite 3)

Sirf `price` par filter karne se `idx_dish_cat_price` skip ho jaata hai aur `SCAN dish` chalta hai.

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_cat_price ON dish(category, price);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE price = 40;
```

**Expected output**

```output
plan
SCAN dish
```

## Dry run

Query 1 mein `WHERE id = 4` seedhe SQLite ke `INTEGER PRIMARY KEY` (`rowid` B-tree) par jaata hai (`SEARCH`), jabki `WHERE category = 'north'` par koi index nahi hai aur woh `SCAN dish` print karta hai.

Query 2 mein `CREATE INDEX idx_dish_cat ON dish(category)` ek secondary B-tree banata hai jo `(category, rowid)` rakhta hai. SQLite `idx_dish_cat` mein `'north'` dhoondhta hai, aur phir har `rowid` se main `rowid` B-tree mein jaakar `name` aur `price` nikaalta hai.

Query 3 mein `idx_dish_cat_price` `(category, price, rowid)` store karta hai. Kyunki query `(category, price)` par filter karti hai aur sirf `price` maangti hai, saare columns index mein hi mil jaate hain aur SQLite `USING COVERING INDEX` print karta hai.

Query 4 mein `WHERE price = 40` `category` ko chhod deta hai, jo `(category, price)` ke leftmost-prefix rule ko todta hai, isliye SQLite `SCAN dish` par aa jaata hai.

## Common mistakes

- Yeh kehna ki SQLite ka `INTEGER PRIMARY KEY` ya MySQL InnoDB ka `PRIMARY KEY` koi alag structure hai jo row ki taraf point karta hai. Dono engines mein primary B-tree khud table storage hai.
- `(a, b)` par composite index banakar `WHERE b = 10` mein uske chalne ki ummeed rakhna. Leftmost column `a` ke bina standard B-tree search nahi kar sakta.
- Har column par bina soche index lagana. Extra indexes `INSERT` aur `DELETE` (aur indexed column badalne wale `UPDATE`) ko slow karte hain aur storage lete hain.
- SQLite ke `EXPLAIN QUERY PLAN` syntax ko PostgreSQL ya MySQL mein chalana. Woh engines `EXPLAIN` (aur `EXPLAIN ANALYZE`) use karte hain jinke output columns alag hote hain.

## Summary

- **Clustered / rowid storage.** MySQL InnoDB (`PRIMARY KEY`) aur SQLite (`INTEGER PRIMARY KEY`) mein table rows seedhe primary B-tree mein rehti hain; PostgreSQL heap aur alag B-tree indexes use karta hai.
- **Secondary index path.** Non-covering secondary indexes `(key, PK/rowid/ctid)` rakhte hain aur baaki columns laane ke liye doosra lookup karte hain.
- **Composite & leftmost prefix.** `(category, price)` index `category` aur `(category, price)` queries ke kaam aata hai, akele `price` ke nahi.
- **Covering index.** Query ke saare filtered aur selected columns index mein hone par main table/heap padhne ki zaroorat nahi padti (`USING COVERING INDEX` / `Index Only Scan`).
- **Write trade-off.** Chhoti ya write-heavy tables par bina kaam ke indexes mat lagayein, kyunki `INSERT`, `DELETE`, aur indexed-column `UPDATE` ko har affected index maintain karna padta hai.

## Practice

1. Query 1 mein `id = 4` ke liye alag index banaye bina `SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)` kyun aaya?

:::answer
SQLite mein `INTEGER PRIMARY KEY` `rowid` ka alias hota hai, aur table khud `rowid` par bani B-tree hoti hai. Isliye `id` lookup ke liye alag index ki zaroorat nahi padti.
:::

2. Query 3 mein `USING COVERING INDEX` kyun print hua jabki Query 2 mein nahi?

:::answer
Query 3 sirf `price` select karti hai aur `category` va `price` par filter karti hai, jo dono `idx_dish_cat_price(category, price)` mein hain. Query 2 `idx_dish_cat(category)` se `name` aur `price` maangti hai, isliye use `rowid` B-tree par jaana padta hai.
:::

3. Query 4 mein `price` `idx_dish_cat_price` mein hone ke baad bhi `SCAN dish` kyun aaya?

:::answer
`idx_dish_cat_price` pehle `category` aur phir `price` se sorted hai. `WHERE price = 40` mein leftmost column `category` nahi hai, isliye `price = 40` wali rows har category mein bikhri ho sakti hain aur full scan karna padta hai.
:::

4. MySQL InnoDB mein secondary index lookup PostgreSQL se alag kaise hai?

:::answer
InnoDB mein non-covering secondary index primary key store karta hai, isliye engine secondary B-tree ke baad clustered PK B-tree search karta hai. PostgreSQL mein secondary index seedhe heap tuple ka physical `ctid` pointer rakhta hai.
:::

## Interview Q&A

:::qa
Clustered primary key aur secondary index mein kya farak hai?
---
MySQL InnoDB mein `PRIMARY KEY` hi clustered index hai—leaf pages mein poori table rows hoti hain. SQLite mein `INTEGER PRIMARY KEY` `rowid` ka alias hai, isliye table khud `rowid` B-tree hai. Secondary index ek alag B-tree hai jo `(indexed_cols, PK/rowid)` rakhta hai, isliye covering na hone par doosra lookup lagta hai.
:::

:::qa
Composite indexes mein leftmost-prefix rule kya hai?
---
`(a, b, c)` par bana index pehle `a`, phir `b`, phir `c` se sorted hota hai. `(a)`, `(a, b)`, ya `(a, b, c)` par filter karne wali queries ise seedhe use kar sakti hain, jabki akela `b` ya `c` aam taur par nahi kar sakta kyunki values globally `b` se sorted nahi hotin. Ek caveat yeh hai ki MySQL 8.0.13+ aur SQLite jaise modern optimizers `a` mein kam distinct values hone par kabhi-kabhi **index skip scan** use kar sakte hain, par design hamesha leftmost-prefix rule par hi karna chahiye.
:::

:::qa
Covering index (index-only scan) kya hota hai?
---
Covering index mein query ke `WHERE`, `JOIN`, `ORDER BY`, aur `SELECT` ke saare columns maujood hote hain. Engine base table padhe bina seedhe index B-tree se hi result de sakta hai (PostgreSQL mein `Index Only Scan` visibility map check karta hai aur jo pages all-visible nahi hote unhe heap se padhta hai).
:::

:::qa
Indexes performance ko kab nuksan pahunchate hain?
---
`INSERT` aur `DELETE` ko table ke har index ko update karna padta hai, aur `UPDATE` ko har us index ko update karna padta hai jiska column badla ho (PostgreSQL mein agar indexed column na badle to HOT updates index writes skip kar sakte hain), jisse write latency, lock contention, aur disk/RAM usage badhta hai. Chhoti tables aur low-cardinality columns ko bhi index se fayda nahi hota.
:::

:::qa
PostgreSQL tables aur indexes ko InnoDB ke mukable kaise store karta hai?
---
PostgreSQL rows ko ek unordered heap mein rakhta hai, isliye primary aur secondary dono indexes `(key, ctid)` heap pointers store karte hain. InnoDB rows ko primary key B-tree ke andar cluster karta hai, aur secondary indexes physical pointer ki jagah primary key value rakhte hain.
:::

:::qa
SQLite ke `EXPLAIN QUERY PLAN` aur PostgreSQL/MySQL ke `EXPLAIN` mein kya farak hai?
---
SQLite ka `EXPLAIN QUERY PLAN` `SEARCH ... USING COVERING INDEX` ya `SCAN` jaisi chhoti lines deta hai. PostgreSQL aur MySQL `EXPLAIN` (aur `EXPLAIN ANALYZE`) use karte hain jo `Seq Scan`/`Index Only Scan` ya `type: ALL`/`ref`/`const` jaise detailed nodes/columns dikhate hain.
:::

### Interview me ye bolo:

- "InnoDB rows ko primary-key B-tree ke andar cluster karta hai aur secondary indexes mein `(col, PK)` rakhta hai, jabki PostgreSQL rows ko unordered heap mein rakhta hai aur har index mein `(key, ctid)` pointer store karta hai."
- "Composite index `(a, b)` leftmost-prefix rule maanta hai (`a` ya `(a, b)`), halanki low-cardinality leading column par MySQL 8+ aur SQLite kabhi-kabhi skip scan kar sakte hain; covering index base table padhe bina result deta hai."

## Problems

PostgreSQL, MySQL, aur SQLite par indexes, composite indexes, aur `EXPLAIN` ke liye yeh official pages padhein.

1. [PostgreSQL indexes](https://www.postgresql.org/docs/current/indexes.html)
2. [PostgreSQL multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
3. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
4. [MySQL CREATE INDEX](https://dev.mysql.com/doc/refman/8.4/en/create-index.html)
5. [MySQL InnoDB clustered and secondary indexes](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html)
6. [SQLite query planning](https://www.sqlite.org/queryplanner.html)
7. [SQLite EXPLAIN QUERY PLAN](https://www.sqlite.org/eqp.html)
