---
title: "Views aur Procedures"
slug: views-stored-procedures
section: sql
description: "Regular views vs materialized views, aur MySQL tatha PostgreSQL mein asli CREATE PROCEDURE syntax."
tags: ["sql","view","materialized-view","procedure"]
code: none
---

## Why it matters

Darjanon queries mein wahi `price >= 100` filter ya multi-table aggregation baar-baar likhne se galtiyan hoti hain—kabhi na kabhi koi `100` ki jagah `80` likh hi dega. **View** us `SELECT` ko ek reusable naam deta hai, jabki **materialized view** bhaari query ke result ko tez reads ke liye disk par cache kar leta hai. Wahin **stored procedures** multi-step write logic ko database engine ke andar pack karte hain. Interviews mein regular vs materialized view aur MySQL vs PostgreSQL `CREATE PROCEDURE` syntax zaroor poochha jaata hai.

## Definition

**Regular view** (`CREATE VIEW`) ko sadak par khuli ek saaf khidki ki tarah samjhein: yeh khud koi gaadi store nahi karti—jab bhi aap jhaankte hain, aapko live traffic dikhta hai. Jab bhi aap regular view query karte hain, engine uski `SELECT` chalata hai, isliye base table ke updates turant dikhte hain.

**Materialized view** (PostgreSQL mein `CREATE MATERIALIZED VIEW`) us sadak ki ek photo ki tarah hai: yeh calculated rows ko disk par store kar leta hai taaki mehnge joins aur aggregations turant padhe ja sakein. Iske badle data purana ho sakta hai—jab tak aap `REFRESH MATERIALIZED VIEW` nahi chalate, base table ke naye writes is snapshot mein nahi dikhte. (MySQL aur SQLite mein native `CREATE MATERIALIZED VIEW` nahi hota; wahan summary tables ya triggers use kiye jaate hain.)

**Stored procedure** database mein save kiya gaya SQL statements ka ek named block hai jo ek call mein kai steps chala sakta hai. Atomicity engine par depend karti hai: **MySQL** mein autocommit on hone par procedure ke har statement alag commit hote hain, isliye agar baad ka statement fail ho jaaye to pehle wale writes commit reh jaate hain (partial commit)—all-or-nothing ke liye `START TRANSACTION` / `COMMIT` aur error handler par `ROLLBACK` lagana padta hai. Wahin **PostgreSQL** mein ek `CALL` by default ek hi outer transaction mein chalta hai, isliye unhandled error par poora `CALL` roll back ho jaata hai (jab tak procedure khud beech mein `COMMIT` na kare). SQLite mein `CREATE PROCEDURE` nahi hota, isliye hamari runnable SQLite examples views dikhati hain, aur procedure tatha materialized view blocks apne exact dialect ke saath illustrative hain:

- **MySQL:** `DELIMITER //`, `CREATE PROCEDURE name(IN ..., OUT ...)`, `BEGIN ... END`, aur `CALL name(...)` use karta hai.
- **PostgreSQL:** `CREATE PROCEDURE name(...) LANGUAGE plpgsql AS $$ BEGIN ... END; $$;` aur `CALL name(...)` use karta hai (PostgreSQL 11+ se; purana code `SELECT` se chalne wala `CREATE FUNCTION` use karta tha).

## Example

Regular `VIEW` halke filters aur column hiding ko ek jagah rakhta hai, `MATERIALIZED VIEW` (PostgreSQL) bhaari dashboard aggregates ko disk par cache karta hai, aur stored procedure multi-step writes ko database ke andar pack karta hai (atomicity ke liye explicit transaction mein wrap karke).

Queries 1–3 is 6-row `dish` table par chalti hain:

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

### 1. View banana aur query karna (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE VIEW costly AS SELECT name, category, price FROM dish WHERE price >= 100;
SELECT name, category, price FROM costly ORDER BY price DESC;
```

**Expected output**

```output
name|category|price
paneer|north|180
dosa|south|120
```

### 2. Views base-table updates ko live dikhate hain (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

`dosa` ko `90` aur `vada` ko `110` karne par bina view dubara banaye `costly` ka result turant badal jaata hai.

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE VIEW costly AS SELECT name, price FROM dish WHERE price >= 100;
UPDATE dish SET price = 90 WHERE name = 'dosa';
UPDATE dish SET price = 110 WHERE name = 'vada';
SELECT name, price FROM costly ORDER BY price DESC;
```

**Expected output**

```output
name|price
paneer|180
vada|110
```

### 3. Reporting ke liye aggregation view (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'south', 'dosa', 120), (2, 'south', 'idli', 40), (3, 'south', 'vada', 50), (4, 'north', 'paneer', 180), (5, 'north', 'roti', 30), (6, 'drink', 'chai', 25);
CREATE VIEW cat_summary AS SELECT category, COUNT(*) AS items, AVG(price) AS avg_price FROM dish GROUP BY category;
SELECT category, items, ROUND(avg_price, 1) AS avg_price FROM cat_summary ORDER BY avg_price DESC;
```

**Expected output**

```output
category|items|avg_price
north|2|105
south|3|70
drink|1|25
```

### 4. Materialized view (Dialect: PostgreSQL)

```sql illustrative
-- Dialect: PostgreSQL (not supported in SQLite or MySQL)
CREATE MATERIALIZED VIEW mv_cat_summary AS
SELECT category, COUNT(*) AS items, AVG(price) AS avg_price
FROM dish
GROUP BY category;

-- Dishes insert ya update karne ke baad stored snapshot refresh karein:
REFRESH MATERIALIZED VIEW mv_cat_summary;
```

### 5. MySQL aur PostgreSQL mein stored procedures (Dialects: MySQL 8+ aur PostgreSQL 11+)

```sql illustrative
-- Dialect: MySQL 8+
DELIMITER //
CREATE PROCEDURE raise_price(IN p_category VARCHAR(30), IN p_delta INT)
BEGIN
  UPDATE dish SET price = price + p_delta WHERE category = p_category;
END //
DELIMITER ;
CALL raise_price('south', 10);

-- Dialect: PostgreSQL 11+
CREATE PROCEDURE raise_price(p_category TEXT, p_delta INT)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE dish SET price = price + p_delta WHERE category = p_category;
END;
$$;
CALL raise_price('south', 10);
```

## Dry run

Query 1 mein `costly` `price >= 100` filter karta hai, jisse `paneer` (`180`) aur `dosa` (`120`) aate hain aur baaki chaar sasti dishes chhup jaati hain.

Query 2 mein `UPDATE dish` `dosa` ko `90` aur `vada` ko `110` karta hai. `costly` ko padhne par turant `paneer|180` aur `vada|110` milta hai, jo saabit karta hai ki view rows ki copy nahi balki query definition store karta hai.

Query 3 mein `cat_summary` 6 dishes ko `north` (`2` items, avg `105`), `south` (`3` items, avg `70`), aur `drink` (`1` item, avg `25`) mein group karta hai. PostgreSQL mein `cat_summary` ko `MATERIALIZED VIEW` banane par yeh 3 summary rows disk par cache ho jaati hain jab tak `REFRESH MATERIALIZED VIEW` na chale.

## Common mistakes

- Regular view ko cached snapshot samajhna. Regular views har read par apni `SELECT` dubara chalate hain; sirf materialized views disk par rows store karte hain.
- PostgreSQL mein base-table writes ke baad `REFRESH MATERIALIZED VIEW` chalana bhoolna, jisse dashboards purane numbers dikhate rehte hain.
- MySQL ka `DELIMITER // ... BEGIN ... END //` procedure syntax PostgreSQL mein paste karna (jahan `LANGUAGE plpgsql AS $$ ... $$` chalta hai).
- PostgreSQL ya MySQL mein `costly` jaise filtered view par `WITH CHECK OPTION` ke bina `INSERT` karna, jisse insert hui row view se hi gayab ho jaati hai (SQLite mein views read-only hote hain aur `INSTEAD OF` trigger ke bina updatable nahi hote). Writes seedhe base table par karein.
- MySQL mein yeh maan lena ki stored procedure apne aap atomic hota hai—autocommit on hone par partial commit ho sakta hai, isliye MySQL mein multi-step writes ko `START TRANSACTION` aur error handler `ROLLBACK` mein wrap karein (jabki PostgreSQL mein ek `CALL` by default single transaction mein full rollback karta hai, jab tak beech mein `COMMIT` na ho).

## Summary

- **Regular view (`CREATE VIEW`).** Ek saved `SELECT` jo rows store nahi karta; har read par live base-table data dikhata hai (SQLite, PostgreSQL, MySQL mein).
- **Materialized view.** Fast reads ke liye query result disk par store karta hai (PostgreSQL), aur fresh rakhne ke liye `REFRESH MATERIALIZED VIEW` chahiye.
- **Column hiding.** Views se aap sensitive base-table columns chhupakar sirf safe columns par `SELECT` access de sakte hain.
- **Stored procedures.** Engine ke andar multi-step SQL pack karte hain; MySQL `DELIMITER // ... BEGIN ... END` aur PostgreSQL `LANGUAGE plpgsql AS $$ ... $$` va `CALL` use karta hai.
- **SQLite limit.** SQLite `CREATE VIEW` (by default read-only) chalata hai, par usmein `CREATE PROCEDURE`, `WITH CHECK OPTION`, ya `CREATE MATERIALIZED VIEW` nahi hota (Postgres ke ulta).

## Practice

1. Query 2 mein `ALTER VIEW` chalaye bina `UPDATE dish` ke baad `vada` `costly` mein kyun dikhne laga?

:::answer
Regular view rows ki copy nahi balki sirf `SELECT` query store karta hai. `vada` ko `110` karne par agli read mein woh `price >= 100` shart poori kar deta hai.
:::

2. PostgreSQL mein kisi reporting view ko `MATERIALIZED VIEW` mein kab badalna chahiye?

:::answer
Jab underlying query badi tables par mehnge joins ya aggregations karti ho aur callers `REFRESH MATERIALIZED VIEW` ke beech thoda purana data dekh sakein.
:::

3. Section 5 ka `CREATE PROCEDURE` example SQLite par kyun fail hoga?

:::answer
SQLite ek embedded library hai aur `CREATE PROCEDURE` ya procedural blocks (`plpgsql`/MySQL `DELIMITER`) implement nahi karta.
:::

4. Agar aap `costly` view ke zariye `price = 30` wali dish `INSERT` karein to kya hoga?

:::answer
PostgreSQL ya MySQL mein `costly` ek simple single-table view hai isliye updatable hai: jab tak `WITH CHECK OPTION` na laga ho, row `dish` mein insert hokar turant `costly` se gayab ho jaayegi kyunki `30 < 100`. SQLite mein views read-only hote hain (bina `INSTEAD OF` trigger ke updatable nahi) aur `WITH CHECK OPTION` support nahi hota, isliye `INSERT` fail ho jaata hai. Writes hamesha seedhe base table par karein.
:::

## Interview Q&A

:::qa
Regular view aur materialized view mein kya farak hai?
---
Regular view ek saved `SELECT` query hai jo koi data store nahi karti aur hamesha live base-table changes dikhati hai. Materialized view (PostgreSQL mein native) tez reads ke liye query result disk par store karta hai, par use `REFRESH MATERIALIZED VIEW` se update karna padta hai.
:::

:::qa
Views security mein kaise madad karte hain?
---
Aap sirf non-sensitive columns (jaise `name` aur `price`, bina `supplier_cost` ke) select karne wala view bana sakte hain aur base table ka direct access band karke sirf view par `SELECT` permission de sakte hain.
:::

:::qa
Stored procedure syntax par MySQL aur PostgreSQL kaise alag hain?
---
MySQL statement delimiter (`DELIMITER //`) badalta hai, `IN`/`OUT`/`INOUT` parameters leta hai, aur body ko `BEGIN ... END` mein rakhta hai. PostgreSQL 11+ `CREATE PROCEDURE ... LANGUAGE plpgsql AS $$ BEGIN ... END; $$;` use karta hai. Dono `CALL` se chalte hain.
:::

:::qa
Kya aap kisi view par index bana sakte hain?
---
PostgreSQL, MySQL, ya SQLite mein standard view par index nahi ban sakta kyunki usmein rows store nahi hotin. PostgreSQL mein aap `MATERIALIZED VIEW` par index bana sakte hain kyunki uski rows disk par save hoti hain.
:::

:::qa
Query 3 ka `cat_summary` view updatable kyun nahi hai?
---
Jin views mein `GROUP BY`, `DISTINCT`, aggregates (`COUNT`, `AVG`), ya `JOIN`s hon, unmein `INSERT`/`UPDATE` ko kisi ek base-table row par map nahi kiya ja sakta, isliye engines unpar writes reject kar dete hain.
:::

:::qa
PostgreSQL mein `REFRESH MATERIALIZED VIEW CONCURRENTLY` kya karta hai?
---
Normal `REFRESH MATERIALIZED VIEW` rebuild ke dauran reads ko lock kar deta hai. `CONCURRENTLY` (jiske liye materialized view par unique index chahiye) readers ko purana snapshot padhne deta hai jabki PostgreSQL peeche naya data swap karta hai.
:::

### Interview me ye bolo:

- "Regular `VIEW` sirf `SELECT` query store karta hai aur hamesha live data dikhata hai, jabki PostgreSQL `MATERIALIZED VIEW` computed rows disk par save karta hai aur `REFRESH MATERIALIZED VIEW` maangta hai."
- "Stored procedures multi-step SQL ko engine mein pack karte hain (MySQL mein `DELIMITER //`, PostgreSQL mein `LANGUAGE plpgsql`): MySQL mein autocommit par partial commit se bachne ke liye `START TRANSACTION` / `ROLLBACK` chahiye, jabki PostgreSQL `CALL` by default single transaction mein full rollback karta hai."
- "SQLite views read-only hote hain (koi `WITH CHECK OPTION` ya `CREATE PROCEDURE` nahi), jabki PostgreSQL aur MySQL mein simple single-table views updatable hote hain."

## Problems

PostgreSQL, MySQL, aur SQLite par views, materialized views, aur stored procedures ke liye yeh official pages padhein.

1. [PostgreSQL CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)
2. [PostgreSQL CREATE MATERIALIZED VIEW](https://www.postgresql.org/docs/current/sql-creatematerializedview.html)
3. [PostgreSQL CREATE PROCEDURE](https://www.postgresql.org/docs/current/sql-createprocedure.html)
4. [MySQL CREATE VIEW](https://dev.mysql.com/doc/refman/8.4/en/create-view.html)
5. [MySQL CREATE PROCEDURE](https://dev.mysql.com/doc/refman/8.4/en/create-procedure.html)
6. [SQLite CREATE VIEW](https://www.sqlite.org/lang_createview.html)
