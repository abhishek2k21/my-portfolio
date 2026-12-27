---
title: "Project: College office"
slug: project-college-office
section: sql
description: "PK, FK, aur CHECK constraints ke saath relational college-office schema, aur 5+ rows par 4 verified reporting queries."
tags: ["sql","capstone","join","window","constraints"]
code: none
---

## Why it matters

Pichhle chapters mein aapne constraints, joins, `GROUP BY`, `HAVING`, CTEs, aur window functions alag-alag padhe—yeh college-office capstone un sabko ek normalized schema par saath laata hai. Registrar ko ek threshold se upar course revenue, city-wise running fee ledger, har student ka sabse mehnga course, aur har course ki seat count chahiye. Real-world backends mein yahi blocks billing dashboards chalate hain jabki `PRIMARY KEY`, `FOREIGN KEY`, aur `CHECK` constraints database level par data ko galat hone se rokte hain.

## Definition

Is schema ko teen judi hui notebooks ki tarah samjhein:

- **`student(id, name, city)`:** `id` `PRIMARY KEY` hai.
- **`course(id, title, credits)`:** `id` `PRIMARY KEY` hai, `title` `VARCHAR(120) NOT NULL UNIQUE` hai (MySQL `TEXT` par key length ke bina `UNIQUE` lagane par `ERROR 1170` deta hai, isliye `VARCHAR(120)` teeno engines par chalta hai), aur `CHECK (credits BETWEEN 1 AND 6)` galat credits ko rokta hai.
- **`enroll(student_id, course_id, fee)`:** Ismein table-level `FOREIGN KEY (student_id) REFERENCES student(id)` aur `FOREIGN KEY (course_id) REFERENCES course(id)` constraints, `CHECK (fee > 0)` (zero ya negative fee rokne ke liye), aur composite `PRIMARY KEY (student_id, course_id)` hai taaki ek student ek hi course mein do baar enroll na ho sake. Table-level `FOREIGN KEY` syntax MySQL InnoDB ke liye zaroori hai kyunki MySQL inline column-level `REFERENCES` ko parse karke silently ignore kar deta hai, aur table ka engine InnoDB hona chahiye. SQLite mein foreign keys chalu karne ke liye har connection par `PRAGMA foreign_keys = ON;` chalana padta hai (PostgreSQL aur MySQL InnoDB mein yeh default se on rehta hai).

Hamare 5 students, 3 courses, aur 6 enrollments par chaar reports dikhati hain ki SQL clauses kaise judte hain:

1. **`GROUP BY` + `HAVING`:** `HAVING SUM(e.fee) >= 40` grouping ke *baad* filter karta hai, jisse `DSA` (`120`) aur `Java` (`80`) rehte hain aur `SQL` (`30`) hatt jaata hai.
2. **Window running total:** `SUM(e.fee) OVER (PARTITION BY s.city ORDER BY e.fee, s.name)` har enrollment row ko dikhate hue har city ka running total banata hai.
3. **CTE + `ROW_NUMBER()`:** Har student ka sabse zyada fee wala course nikaalta hai.
4. **`LEFT JOIN` + `COUNT(col)`:** Har course ke enrollments safely ginta hai (agar kisi course mein zero seats hon, to `COUNT(e.student_id)` `1` ki jagah `0` dega).

## Example

Neeche chaaron queries 5 students, 3 courses, aur in 6 `enroll` rows par chalti hain, aur table-level `FOREIGN KEY` constraints use karti hain taaki DDL SQLite, PostgreSQL, aur MySQL InnoDB teeno par sahi kaam kare:

| student | city | course | fee |
| --- | --- | --- | --- |
| Meera | Chennai | Java | 40 |
| Meera | Chennai | SQL | 10 |
| Arun | Chennai | Java | 40 |
| Leela | Pune | SQL | 20 |
| Vikram | Pune | DSA | 60 |
| Neha | Bengaluru | DSA | 60 |

### 1. `GROUP BY` aur `HAVING` se course revenue report (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

```sql
-- Dialect: SQLite 3 (PRAGMA is SQLite-specific; DDL/SELECT work in PostgreSQL and MySQL)
PRAGMA foreign_keys = ON;
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE course (id INTEGER PRIMARY KEY, title VARCHAR(120) NOT NULL UNIQUE, credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 6));
CREATE TABLE enroll (
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  fee INTEGER NOT NULL CHECK (fee > 0),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES student(id),
  FOREIGN KEY (course_id) REFERENCES course(id)
);
INSERT INTO student VALUES (1, 'Meera', 'Chennai'), (2, 'Arun', 'Chennai'), (3, 'Leela', 'Pune'), (4, 'Vikram', 'Pune'), (5, 'Neha', 'Bengaluru');
INSERT INTO course VALUES (10, 'Java', 4), (20, 'SQL', 3), (30, 'DSA', 4);
INSERT INTO enroll VALUES (1, 10, 40), (1, 20, 10), (2, 10, 40), (3, 20, 20), (4, 30, 60), (5, 30, 60);
SELECT c.title, COUNT(*) AS seats, SUM(e.fee) AS total
FROM enroll e JOIN course c ON c.id = e.course_id
GROUP BY c.title
HAVING SUM(e.fee) >= 40
ORDER BY total DESC, c.title;
```

**Expected output**

```output
title|seats|total
DSA|2|120
Java|2|80
```

### 2. Window `SUM` ke saath city-wise running fee total (Dialect: SQLite 3; PostgreSQL, MySQL 8+ compatible)

| student | city | fee |
| --- | --- | --- |
| Meera | Chennai | 40 |
| Meera | Chennai | 10 |
| Arun | Chennai | 40 |
| Leela | Pune | 20 |
| Vikram | Pune | 60 |
| Neha | Bengaluru | 60 |

```sql
-- Dialect: SQLite 3 (window query also works in PostgreSQL and MySQL 8+)
PRAGMA foreign_keys = ON;
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE course (id INTEGER PRIMARY KEY, title VARCHAR(120) NOT NULL UNIQUE, credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 6));
CREATE TABLE enroll (
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  fee INTEGER NOT NULL CHECK (fee > 0),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES student(id),
  FOREIGN KEY (course_id) REFERENCES course(id)
);
INSERT INTO student VALUES (1, 'Meera', 'Chennai'), (2, 'Arun', 'Chennai'), (3, 'Leela', 'Pune'), (4, 'Vikram', 'Pune'), (5, 'Neha', 'Bengaluru');
INSERT INTO course VALUES (10, 'Java', 4), (20, 'SQL', 3), (30, 'DSA', 4);
INSERT INTO enroll VALUES (1, 10, 40), (1, 20, 10), (2, 10, 40), (3, 20, 20), (4, 30, 60), (5, 30, 60);
SELECT s.city, s.name, e.fee,
  SUM(e.fee) OVER (PARTITION BY s.city ORDER BY e.fee, s.name) AS running
FROM student s JOIN enroll e ON e.student_id = s.id
ORDER BY s.city, e.fee, s.name;
```

**Expected output**

```output
city|name|fee|running
Bengaluru|Neha|60|60
Chennai|Meera|10|10
Chennai|Arun|40|50
Chennai|Meera|40|90
Pune|Leela|20|20
Pune|Vikram|60|80
```

### 3. CTE + `ROW_NUMBER` se har student ka top-fee course (Dialect: SQLite 3; PostgreSQL, MySQL 8+ compatible)

| student | city | course | fee |
| --- | --- | --- | --- |
| Meera | Chennai | Java | 40 |
| Meera | Chennai | SQL | 10 |
| Arun | Chennai | Java | 40 |
| Leela | Pune | SQL | 20 |
| Vikram | Pune | DSA | 60 |
| Neha | Bengaluru | DSA | 60 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL 8+)
PRAGMA foreign_keys = ON;
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE course (id INTEGER PRIMARY KEY, title VARCHAR(120) NOT NULL UNIQUE, credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 6));
CREATE TABLE enroll (
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  fee INTEGER NOT NULL CHECK (fee > 0),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES student(id),
  FOREIGN KEY (course_id) REFERENCES course(id)
);
INSERT INTO student VALUES (1, 'Meera', 'Chennai'), (2, 'Arun', 'Chennai'), (3, 'Leela', 'Pune'), (4, 'Vikram', 'Pune'), (5, 'Neha', 'Bengaluru');
INSERT INTO course VALUES (10, 'Java', 4), (20, 'SQL', 3), (30, 'DSA', 4);
INSERT INTO enroll VALUES (1, 10, 40), (1, 20, 10), (2, 10, 40), (3, 20, 20), (4, 30, 60), (5, 30, 60);
WITH ranked AS (
  SELECT s.name, c.title, e.fee,
    ROW_NUMBER() OVER (PARTITION BY s.id ORDER BY e.fee DESC, c.title) AS rn
  FROM student s
  JOIN enroll e ON e.student_id = s.id
  JOIN course c ON c.id = e.course_id
)
SELECT name, title, fee FROM ranked WHERE rn = 1 ORDER BY name;
```

**Expected output**

```output
name|title|fee
Arun|Java|40
Leela|SQL|20
Meera|Java|40
Neha|DSA|60
Vikram|DSA|60
```

### 4. `LEFT JOIN` se har course ki seat count (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

| id | title | credits |
| --- | --- | --- |
| 10 | Java | 4 |
| 20 | SQL | 3 |
| 30 | DSA | 4 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
PRAGMA foreign_keys = ON;
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE course (id INTEGER PRIMARY KEY, title VARCHAR(120) NOT NULL UNIQUE, credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 6));
CREATE TABLE enroll (
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  fee INTEGER NOT NULL CHECK (fee > 0),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES student(id),
  FOREIGN KEY (course_id) REFERENCES course(id)
);
INSERT INTO student VALUES (1, 'Meera', 'Chennai'), (2, 'Arun', 'Chennai'), (3, 'Leela', 'Pune'), (4, 'Vikram', 'Pune'), (5, 'Neha', 'Bengaluru');
INSERT INTO course VALUES (10, 'Java', 4), (20, 'SQL', 3), (30, 'DSA', 4);
INSERT INTO enroll VALUES (1, 10, 40), (1, 20, 10), (2, 10, 40), (3, 20, 20), (4, 30, 60), (5, 30, 60);
SELECT c.title, COUNT(e.student_id) AS seats
FROM course c
LEFT JOIN enroll e ON e.course_id = c.id
GROUP BY c.id, c.title
ORDER BY seats DESC, c.title;
```

**Expected output**

```output
title|seats
DSA|2
Java|2
SQL|2
```

## Dry run

Query 1 mein `DSA` ka sum `60 + 60 = 120` (2 seats), `Java` ka `40 + 40 = 80` (2 seats), aur `SQL` ka `10 + 20 = 30` (2 seats) banta hai. `HAVING SUM(e.fee) >= 40` grouping ke baad `SQL` ko hata deta hai, aur `DSA` va `Java` bachte hain.

Query 2 mein Bengaluru (`Neha 60`) `60` par rehta hai. Chennai `Meera 10`, `Arun 40`, `Meera 40` order mein `10`, `50`, aur `90` running totals deta hai. Pune `Leela 20`, `Vikram 60` se `20` aur `80` deta hai.

Query 3 mein Meera ke do enrollments (`Java` `40`, `SQL` `10`) hain. `ROW_NUMBER()` `Java` (`40`) ko `rn = 1` deta hai, isliye outer `WHERE rn = 1` `Meera|Java|40` rakhta hai.

Query 4 mein `LEFT JOIN` + `COUNT(e.student_id)` har course ke non-null `student_id` matches ginta hai, jisse `DSA`, `Java`, aur `SQL` teeno ko `2` seats milti hain (aur bina enrollment wale course ko `0` milta).

## Common mistakes

- SQLite mein `PRAGMA foreign_keys = ON;` chhod dena aur hairan hona ki galat `student_id` insert kyun ho gayi. SQLite har connection par FK enforcement default se off rakhta hai.
- MySQL mein inline column-level `REFERENCES` likhna—MySQL use bina error ke parse karke silently ignore kar deta hai. InnoDB table par hamesha table-level `FOREIGN KEY (col) REFERENCES ...` likhein.
- `SUM(e.fee) >= 40` ko `HAVING` ki jagah `WHERE` mein rakhna. `WHERE` grouping se pehle rows filter karta hai aur aggregates nahi maanta.
- Zero-enrollment courses dhoondhne ke liye `LEFT JOIN` ke saath `COUNT(*)` lagana; `COUNT(*)` `NULL` row ko `1` gin leta hai, jabki `COUNT(e.student_id)` `0` deta hai.
- Window functions (`OVER`) ko MySQL 5.7 par chalana, jahan window support nahi hai (MySQL 8+, PostgreSQL, aur SQLite 3.25+ sab support karte hain).

## Summary

- **Integrity constraints.** `PRIMARY KEY (student_id, course_id)` duplicate enrollments rokta hai, `FOREIGN KEY` references check karta hai, aur `CHECK` galat `credits` ya non-positive `fee` block karta hai.
- **`GROUP BY` + `HAVING`.** `DSA` (`120`) aur `Java` (`80`) `HAVING SUM(e.fee) >= 40` pass karte hain, jabki `SQL` (`30`) grouping ke baad hatt jaata hai.
- **Window running total.** `SUM(e.fee) OVER (PARTITION BY s.city ORDER BY e.fee, s.name)` har row rakhte hue per-city running totals (`10, 50, 90` Chennai; `20, 80` Pune) banata hai.
- **Top-N CTE.** `WITH ranked AS (... ROW_NUMBER() ...)` har student ka highest-fee course nikaalta hai.
- **Engines.** Postgres aur MySQL InnoDB (8+) default se table-level FKs enforce karte hain aur `OVER` chalate hain; SQLite mein har connection par `PRAGMA foreign_keys = ON;` zaroori hai.

## Practice

1. Agar aap is schema ke saath `enroll` mein `(1, 10, 0)` insert karne ki koshish karein to kya hoga?

:::answer
Yeh do wajahon se fail hoga: `(1, 10)` `PRIMARY KEY (student_id, course_id)` ko todta hai kyunki Meera pehle se Java mein enrolled hai, aur `fee = 0` `CHECK (fee > 0)` ko todta hai.
:::

2. Query 1 mein `SQL` (`30`) gayab kyun ho gaya jabki Query 4 mein woh `2` seats ke saath dikha?

:::answer
Query 1 mein `HAVING SUM(e.fee) >= 40` hai, jo `SQL` ko hata deta hai kyunki `10 + 20 = 30 < 40`. Query 4 mein koi `HAVING` filter nahi hai aur woh sabhi courses ki seats ginta hai.
:::

3. Query 4 mein `COUNT(*)` ki jagah `COUNT(e.student_id)` kyun use kiya gaya hai?

:::answer
`LEFT JOIN` ke saath bina enrollment wale course ki bhi ek row aati hai jisme `enroll` side `NULL` hoti hai. `COUNT(*)` use `1` gin lega, jabki `COUNT(e.student_id)` `NULL` ko chhod kar `0` lautaata hai.
:::

4. SQLite mein har connection par `PRAGMA foreign_keys = ON;` kyun chalana padta hai?

:::answer
Backward compatibility ke liye SQLite naye connections par foreign-key enforcement default se band rakhta hai, jabki PostgreSQL aur MySQL InnoDB `FOREIGN KEY` constraints apne aap enforce karte hain.
:::

## Interview Q&A

:::qa
`enroll` mein composite `PRIMARY KEY (student_id, course_id)` kyun use kiya gaya hai?
---
Yeh `student` aur `course` ke beech many-to-many relationship model karta hai aur database level par guarantee deta hai ki ek student ek hi course mein do baar enroll nahi ho sakta.
:::

:::qa
Query 1 mein `WHERE` aur `HAVING` kaise alag hain?
---
`WHERE` `GROUP BY` chalne se pehle individual rows filter karta hai (aur `SUM(e.fee)` use nahi kar sakta). `HAVING` `GROUP BY` ke baad chalta hai aur poore groups filter karta hai, isliye `SQL` ki fees (`10` aur `20`) pehle `30` banti hain aur phir drop hoti hain.
:::

:::qa
Query 2 mein Chennai ke running totals `10`, `50`, aur `90` kaise bante hain?
---
`PARTITION BY s.city` Chennai ke teenon enrollments ko saath rakhta hai aur `ORDER BY e.fee, s.name` unhe `Meera (10)`, `Arun (40)`, `Meera (40)` mein lagata hai. Running `SUM` `10`, `10+40=50`, aur `50+40=90` jodta hai.
:::

:::qa
Query 3 mein `ROW_NUMBER()` ko `WITH` CTE ke andar kyun rakha gaya hai?
---
SQL `WHERE` ko window functions se pehle chalata hai. `ROW_NUMBER() OVER (...) AS rn` ko `WITH ranked` mein rakhne se outer query `WHERE rn = 1` lagakar har student ka ek top course chun sakti hai.
:::

:::qa
Is schema mein kaun se `CHECK` constraints data quality bachate hain?
---
`CHECK (credits BETWEEN 1 AND 6)` galat course credits ko rokta hai, aur `CHECK (fee > 0)` zero ya negative enrollment fees ko block karta hai.
:::

:::qa
Is schema par SQLite, PostgreSQL, aur MySQL kahan alag hain?
---
PostgreSQL aur MySQL InnoDB default se table-level `FOREIGN KEY` constraints enforce karte hain (MySQL mein InnoDB chahiye aur inline column-level `REFERENCES` ignore hota hai), jabki SQLite mein `PRAGMA foreign_keys = ON;` chahiye. Teeno `PRIMARY KEY`, `CHECK` (MySQL 8.0.16+), `GROUP BY`/`HAVING`, aur `OVER` window functions (MySQL 8+, 5.7 nahi) support karte hain.
:::

### Interview me ye bolo:

- "`enroll` mein composite `PRIMARY KEY (student_id, course_id)` duplicate enrollments rokta hai, aur table-level `FOREIGN KEY` tatha `CHECK (fee > 0)` SQLite, PostgreSQL, aur MySQL InnoDB par integrity bachate hain."
- "`HAVING` grouping ke baad course totals (`DSA` 120, `Java` 80) filter karta hai, jabki `SUM(...) OVER (PARTITION BY city ...)` har row dikhate hue running total nikaalta hai."
- "`ROW_NUMBER()` ko CTE mein rakhne se outer `WHERE rn = 1` har student ka top-fee course aasani se nikaal sakta hai."

## Problems

PostgreSQL, MySQL, aur SQLite par constraints, joins, aggregates, aur window functions ke liye yeh official pages padhein.

1. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
2. [PostgreSQL joins](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)
3. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
4. [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html)
5. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
6. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
7. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
