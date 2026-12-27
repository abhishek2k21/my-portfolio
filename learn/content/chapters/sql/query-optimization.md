---
title: "Query Optimization"
slug: query-optimization
section: sql
description: "PostgreSQL, MySQL, aur SQLite mein EXPLAIN aur EXPLAIN ANALYZE padhein, ANALYZE TABLE t se stats refresh karein, aur index todne wale expressions se bachein."
tags: ["sql","explain","index","analyze","optimization"]
code: none
---

## Why it matters

Ek query bilkul sahi rows lauta sakti hai aur phir bhi production server ko slow kar sakti hai. Chhah rows par full table scan microseconds mein khatam ho jaata hai, par ek crore rows par wahi plan disk I/O bhar deta hai aur har API request rok deta hai. Real-world engineering mein kisi slow endpoint par pehla kadam andaze se index lagana nahi balki `EXPLAIN` padhna hota hai; interviews mein PostgreSQL aur MySQL ka `EXPLAIN` padhna, function lagane par index kyun skip hota hai, aur planner stats refresh karne ka syntax poochha jaata hai.

## Definition

Query planner ko ek GPS route chooser ki tarah samjhein: woh table statistics (row counts aur value distribution) dekh kar sabse sasta raasta chunta hai—ya to index se seedhe row par jump karta hai ya poori table scan karta hai.

- **Statistics refresh (`ANALYZE` vs `ANALYZE TABLE t`):** PostgreSQL aur SQLite mein aap seedha `ANALYZE` (ya `ANALYZE dish`) chala kar planner statistics refresh kar sakte hain. **MySQL mein akela `ANALYZE` nahi chalta**—MySQL mein `ANALYZE TABLE dish;` likhna zaroori hai.
- **Plan vs execution (`EXPLAIN` vs `EXPLAIN ANALYZE`):** `EXPLAIN` query ko chalaye bina *estimated* plan dikhata hai (SQLite mein `EXPLAIN QUERY PLAN`). `EXPLAIN ANALYZE` (PostgreSQL aur MySQL 8+ mein) query ko sachmuch chala kar asli row counts aur timings print karta hai.
- **PostgreSQL `EXPLAIN` padhna:** Scan node dekhein (`Seq Scan` = poori table scan; `Index Scan` / `Index Only Scan` = index use hua), `cost=startup..total`, aur `rows=...`.
- **MySQL `EXPLAIN` padhna:** `type` dekhein (`ALL` = full table scan; `const` = primary/unique key lookup; `ref` = non-unique index lookup; `range` = index range), `key` (kaun sa index chala), `rows` (estimated rows), aur `Extra` (`Using index` = covering index; `Using filesort` / `Using temporary` = extra sort/temp kaam).
- **`SELECT *` aur functions se bachein:** `SELECT *` faltu columns disk aur network par bhejta hai. Indexed column par `LOWER(name) = 'dosa'` jaisa function lagane se plain `name` index skip ho jaata hai, jab tak aap `LOWER(name)` par expression index na banayein.

## Example

**Brute-force** aadat bina plan dekhe andaze se index jodti hai. **Better** aadat `EXPLAIN` chala kar verify karti hai ki engine ne `SCAN` chuna ya index `SEARCH`. **Optimal** workflow `EXPLAIN` / `EXPLAIN ANALYZE` ke saath sahi indexes, zaroorat par expression indexes, aur chhote column lists use karta hai.

Queries 1–3 is 6-row `dish` table par chalti hain:

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

### 1. Primary key search vs bina index wala scan (Dialect: SQLite 3)

```sql
-- Dialect: SQLite 3
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 1;
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE name = 'dosa';
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)

plan
SCAN dish
```

### 2. `LOWER(name)` plain `name` index ko kyun skip karta hai (Dialect: SQLite 3)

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
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_name ON dish(name);
EXPLAIN QUERY PLAN SELECT price FROM dish WHERE name = 'dosa';
EXPLAIN QUERY PLAN SELECT price FROM dish WHERE LOWER(name) = 'dosa';
```

**Expected output**

```output
plan
SEARCH dish USING INDEX idx_dish_name (name=?)

plan
SCAN dish
```

### 3. Expression index se isko theek karna (Dialect: SQLite 3; PostgreSQL aur MySQL 8+ mein bhi chalta hai)

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (expression indexes also work in PostgreSQL and MySQL 8+)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_lower_name ON dish(LOWER(name));
EXPLAIN QUERY PLAN SELECT name, price FROM dish WHERE LOWER(name) = 'dosa';
```

**Expected output**

```output
plan
SEARCH dish USING INDEX idx_dish_lower_name (<expr>=?)
```

### 4. PostgreSQL aur MySQL mein asli `EXPLAIN` output padhna (Dialects: PostgreSQL, MySQL 8+)

```sql illustrative
-- Dialect: PostgreSQL
ANALYZE dish;
EXPLAIN ANALYZE SELECT name FROM dish WHERE id = 1;
-- Typical output:
-- Index Scan using dish_pkey on dish  (cost=0.15..8.17 rows=1 width=11) (actual time=0.014..0.015 rows=1 loops=1)
--   Index Cond: (id = 1)

-- Dialect: MySQL 8+ (bare ANALYZE fails in MySQL; use ANALYZE TABLE)
ANALYZE TABLE dish;
EXPLAIN SELECT name FROM dish WHERE id = 1;
-- Typical output columns:
-- id | select_type | table | type  | possible_keys | key     | rows | Extra
-- 1  | SIMPLE      | dish  | const | PRIMARY       | PRIMARY | 1    | NULL
```

## Dry run

Query 1 mein `WHERE id = 1` seedhe SQLite ke `INTEGER PRIMARY KEY` (`SEARCH ... rowid=?`) par jaata hai, jabki `WHERE name = 'dosa'` par koi index na hone se `SCAN dish` print hota hai.

Query 2 mein `idx_dish_name` jodne se `WHERE name = 'dosa'` `SEARCH dish USING INDEX idx_dish_name (name=?)` ban jaata hai. Lekin `WHERE LOWER(name) = 'dosa'` phir bhi `SCAN dish` print karta hai kyunki `idx_dish_name` raw `name` store karta hai, `LOWER(name)` nahi.

Query 3 mein `idx_dish_lower_name ON dish(LOWER(name))` banane se index `WHERE` ke expression se match ho jaata hai aur plan wapas `SEARCH dish USING INDEX idx_dish_lower_name (<expr>=?)` dikhata hai.

Section 4 mein PostgreSQL ka `EXPLAIN ANALYZE` `Index Scan` ke saath estimated `cost`/`rows` aur `actual time`/`rows=1` dono dikhata hai, jabki MySQL ka `EXPLAIN` `key: PRIMARY` par `type: const` aur `rows: 1` dikhata hai.

## Common mistakes

- MySQL mein akela `ANALYZE;` chalana. MySQL akela `ANALYZE` reject karta hai aur `ANALYZE TABLE t;` maangta hai, jabki PostgreSQL aur SQLite `ANALYZE` ya `ANALYZE t;` dono maante hain.
- `ANALYZE TABLE` / `ANALYZE` (jo planner statistics refresh karta hai) ko `EXPLAIN ANALYZE` (jo query chala kar asli time napta hai) ke saath mix karna.
- Indexed column par function (`LOWER(name)`, `YEAR(created_at)`) lagakar sochna ki plain column index ab bhi chalega.
- Badi tables par MySQL ke `type = ALL` ya PostgreSQL ke `Seq Scan` ko nazarandaz karke plan padhe bina network ko dosh dena.

## Summary

- **Pehle plan padhein.** `EXPLAIN` (Postgres/MySQL) ya `EXPLAIN QUERY PLAN` (SQLite) se verify karein ki `Index Scan` / `const` / `SEARCH` chal raha hai ya `Seq Scan` / `ALL` / `SCAN`.
- **Statistics syntax.** PostgreSQL aur SQLite `ANALYZE` (ya `ANALYZE t`) chalate hain; MySQL mein `ANALYZE TABLE t` zaroori hai (akela `ANALYZE` MySQL mein fail hota hai).
- **`EXPLAIN ANALYZE`.** PostgreSQL aur MySQL 8+ mein query chala kar estimates ke saath asli row counts aur timings dikhata hai.
- **Sargable predicates.** Indexed columns par `LOWER(name)` jaise functions tab tak na lagayein jab tak matching expression index na bana ho.
- **Sirf zaroori columns.** `SELECT *` ki jagah sirf zaroori columns maangein taaki faltu I/O bache aur covering index scans chal sakein.

Agla chapter College Office capstone project mein joins, `GROUP BY`, `HAVING`, constraints, aur window functions ko ek saath laata hai.

## Practice

1. Query 2 mein `idx_dish_name` hone ke baad bhi `EXPLAIN QUERY PLAN SELECT price FROM dish WHERE LOWER(name) = 'dosa'` `SCAN dish` kyun print karta hai?

:::answer
`idx_dish_name` raw `name` ko index karta hai, `LOWER(name)` ko nahi. Kyunki `WHERE` column ko transform karta hai, `name` ke B-tree order ka use nahi ho sakta aur `SCAN dish` chalta hai.
:::

2. MySQL banaam PostgreSQL mein akela `ANALYZE;` chalane par kya hota hai?

:::answer
PostgreSQL sabhi accessible tables ki statistics refresh kar deta hai. MySQL syntax error deta hai kyunki MySQL ko `ANALYZE TABLE table_name;` chahiye hota hai.
:::

3. MySQL `EXPLAIN` mein kaun si `type` values fast key lookup dikhati hain aur kaun si full table scan?

:::answer
`const` (single-row primary/unique lookup), `ref` (non-unique index lookup), aur `range` (index range scan) fast hain; `ALL` ka matlab full table scan hai.
:::

4. `ANALYZE` (ya `ANALYZE TABLE t`) aur `EXPLAIN ANALYZE` mein kya farak hai?

:::answer
`ANALYZE` / `ANALYZE TABLE t` planner ke liye table statistics update karta hai. `EXPLAIN ANALYZE` ek specific query ko chalata hai aur uska asli execution plan, row counts, aur timings batata hai.
:::

## Interview Q&A

:::qa
PostgreSQL aur MySQL mein `EXPLAIN` output kaise padhte hain?
---
PostgreSQL mein scan node (`Seq Scan` vs `Index Scan` / `Index Only Scan`), estimated `cost` aur `rows` dekhein, aur `EXPLAIN ANALYZE` ke saath `actual time` va `actual rows` compare karein. MySQL mein `type` (`ALL` vs `const`/`ref`/`range`), `key`, `rows`, aur `Extra` (`Using index` covering ke liye, `Using filesort` extra sort ke liye) dekhein.
:::

:::qa
MySQL mein akela `ANALYZE` kyun fail hota hai, aur uski jagah kya chalana chahiye?
---
MySQL ka syntax `TABLE` keyword aur table ka naam maangta hai (`ANALYZE TABLE dish;`). Akela `ANALYZE;` sirf PostgreSQL aur SQLite jaise engines mein chalta hai.
:::

:::qa
`WHERE LOWER(name) = 'dosa'` `name` par bane regular index ko kyun skip karta hai?
---
`name` par bana B-tree raw stored strings ko sort karta hai. `LOWER()` lagane se expression badal jaata hai, isliye planner us B-tree mein `'dosa'` seedhe nahi dhoondh sakta jab tak aap `LOWER(name)` par expression index na banayein.
:::

:::qa
Production queries mein `SELECT *` se kyun bachna chahiye?
---
Sahi rows laane par bhi `SELECT *` disk aur network par faltu columns bhejta hai, aur jab index mein saare columns na hon to covering index scans (`Index Only Scan` / `Using index`) ko rok deta hai.
:::

:::qa
Query planner jaan-boojh kar index ki jagah full table scan kab chun sakta hai?
---
Bahut chhoti tables par ya aisi queries mein jo table ki zyada-tar rows match karti hon (low selectivity), pages ko sequentially padhna index aur table rows ke beech jump karne se tez padta hai.
:::

:::qa
`EXPLAIN` aur `EXPLAIN ANALYZE` mein kya farak hai?
---
`EXPLAIN` statistics use karke query ko chalaye bina plan banata hai. `EXPLAIN ANALYZE` (PostgreSQL aur MySQL 8+ mein) query ko chalata hai aur asli timings va row counts deta hai—isliye `INSERT`/`UPDATE`/`DELETE` par ise `BEGIN ... ROLLBACK` ke andar hi chalayein.
:::

## Problems

PostgreSQL, MySQL, aur SQLite par `EXPLAIN`, `ANALYZE`, aur index optimization ke liye yeh official pages padhein.

1. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
2. [PostgreSQL ANALYZE](https://www.postgresql.org/docs/current/sql-analyze.html)
3. [PostgreSQL expression indexes](https://www.postgresql.org/docs/current/indexes-expressional.html)
4. [MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
5. [MySQL ANALYZE TABLE](https://dev.mysql.com/doc/refman/8.4/en/analyze-table.html)
6. [SQLite query plan](https://www.sqlite.org/eqp.html)
7. [SQLite query planner](https://www.sqlite.org/queryplanner.html)
