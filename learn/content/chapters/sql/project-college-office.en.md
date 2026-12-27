---
title: "Project: College office"
slug: project-college-office
section: sql
description: "Relational college-office schema with PK, FK, and CHECK constraints, plus 4 verified reporting queries on 5+ rows."
tags: ["sql","capstone","join","window","constraints"]
code: none
---

## Why it matters

Earlier chapters covered constraints, joins, `GROUP BY`, `HAVING`, CTEs, and window functions separately—this college-office capstone brings them together on a single normalized schema. The registrar needs course revenue totals above a threshold, a city-wise running fee ledger, each student's highest-fee course, and enrollment counts per course. In real-world backends, these same building blocks power billing dashboards while `PRIMARY KEY`, `FOREIGN KEY`, and `CHECK` constraints protect data integrity at the database layer.

## Definition

Think of the schema like a college ledger with three linked notebooks:

- **`student(id, name, city)`:** `id` is the `PRIMARY KEY`.
- **`course(id, title, credits)`:** `id` is the `PRIMARY KEY`, `title` is `VARCHAR(120) NOT NULL UNIQUE` (using `VARCHAR(120)` instead of `TEXT` avoids MySQL `ERROR 1170` when indexing a `TEXT` column without a prefix length), and `CHECK (credits BETWEEN 1 AND 6)` rejects invalid credit counts.
- **`enroll(student_id, course_id, fee)`:** Uses table-level `FOREIGN KEY (student_id) REFERENCES student(id)` and `FOREIGN KEY (course_id) REFERENCES course(id)` constraints, `CHECK (fee > 0)` to block zero or negative fees, and a composite `PRIMARY KEY (student_id, course_id)` so a student cannot enroll in the same course twice. Table-level `FOREIGN KEY` syntax is essential for MySQL InnoDB (because MySQL parses and silently ignores inline column-level `REFERENCES`), and the table must use the InnoDB engine. In SQLite, we enable `PRAGMA foreign_keys = ON;` per connection so foreign keys are enforced (PostgreSQL and MySQL InnoDB enforce them by default).

Across our 5 students, 3 courses, and 6 enrollments, four reports demonstrate how SQL clauses compose:

1. **`GROUP BY` + `HAVING`:** `HAVING SUM(e.fee) >= 40` filters *after* grouping, keeping `DSA` (`120`) and `Java` (`80`) while dropping `SQL` (`30`).
2. **Window running total:** `SUM(e.fee) OVER (PARTITION BY s.city ORDER BY e.fee, s.name)` keeps every enrollment row visible while accumulating fees per city.
3. **CTE + `ROW_NUMBER()`:** Finds each student's highest-fee course without collapsing ties unpredictably.
4. **`LEFT JOIN` + `COUNT(col)`:** Counts enrollments per course safely (even if a course has zero enrollments, `COUNT(e.student_id)` returns `0` instead of `1`).

## Example

All four queries below run on 5 students, 3 courses, and these 6 `enroll` rows, using table-level `FOREIGN KEY` constraints so the DDL works cleanly across SQLite, PostgreSQL, and MySQL InnoDB:

| student | city | course | fee |
| --- | --- | --- | --- |
| Meera | Chennai | Java | 40 |
| Meera | Chennai | SQL | 10 |
| Arun | Chennai | Java | 40 |
| Leela | Pune | SQL | 20 |
| Vikram | Pune | DSA | 60 |
| Neha | Bengaluru | DSA | 60 |

### 1. Course revenue report with `GROUP BY` and `HAVING` (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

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

### 2. City-wise running fee total with window `SUM` (Dialect: SQLite 3; compatible with PostgreSQL, MySQL 8+)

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

### 3. Top-fee course per student using CTE + `ROW_NUMBER` (Dialect: SQLite 3; compatible with PostgreSQL, MySQL 8+)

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

### 4. Enrollment count per course with `LEFT JOIN` (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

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

In Query 1, `DSA` sums `60 + 60 = 120` (2 seats), `Java` sums `40 + 40 = 80` (2 seats), and `SQL` sums `10 + 20 = 30` (2 seats). `HAVING SUM(e.fee) >= 40` drops `SQL` after grouping, leaving `DSA` and `Java`.

In Query 2, Bengaluru (`Neha 60`) runs to `60`. Chennai orders `Meera 10`, `Arun 40`, `Meera 40`, producing running totals `10`, `50`, and `90`. Pune orders `Leela 20`, `Vikram 60`, producing `20` and `80`.

In Query 3, Meera has two enrollments (`Java` at `40`, `SQL` at `10`). `ROW_NUMBER()` assigns `rn = 1` to `Java` (`40`), so the outer `WHERE rn = 1` keeps `Meera|Java|40`.

In Query 4, `LEFT JOIN` + `COUNT(e.student_id)` counts non-null `student_id` matches per course, returning `2` seats for `DSA`, `Java`, and `SQL` (and `0` if a fourth course had no enrollments).

## Common mistakes

- Omitting `PRAGMA foreign_keys = ON;` in SQLite and wondering why inserting an invalid `student_id` succeeds. SQLite disables FK enforcement per connection unless enabled.
- Using inline column-level `REFERENCES` in MySQL—MySQL parses inline `REFERENCES` without error and silently ignores it. Always write table-level `FOREIGN KEY (col) REFERENCES ...` on an InnoDB table.
- Putting `SUM(e.fee) >= 40` in `WHERE` instead of `HAVING`. `WHERE` filters individual rows before grouping and rejects aggregates.
- Using `COUNT(*)` with `LEFT JOIN` when looking for zero-enrollment courses; `COUNT(*)` counts the `NULL`-padded row as `1`, whereas `COUNT(e.student_id)` returns `0`.
- Running window functions (`OVER`) on MySQL 5.7, which lacks window support (MySQL 8+, PostgreSQL, and SQLite 3.25+ all support them).

## Summary

- **Integrity constraints.** `PRIMARY KEY (student_id, course_id)` prevents duplicate enrollments, `FOREIGN KEY` validates references, and `CHECK` blocks invalid `credits` or non-positive `fee`.
- **`GROUP BY` + `HAVING`.** `DSA` (`120`) and `Java` (`80`) pass `HAVING SUM(e.fee) >= 40`, while `SQL` (`30`) is filtered out after grouping.
- **Window running total.** `SUM(e.fee) OVER (PARTITION BY s.city ORDER BY e.fee, s.name)` computes per-city running totals (`10, 50, 90` in Chennai; `20, 80` in Pune) while keeping every row.
- **Top-N CTE.** `WITH ranked AS (... ROW_NUMBER() ...)` isolates each student's highest-fee course cleanly.
- **Engines.** Postgres and MySQL InnoDB (8+) enforce table-level FKs by default and support `OVER`; SQLite requires `PRAGMA foreign_keys = ON;` per connection.

## Practice

1. What happens if you try to insert `(1, 10, 0)` into `enroll` with this schema?

:::answer
It fails for two reasons: `(1, 10)` violates `PRIMARY KEY (student_id, course_id)` because Meera is already enrolled in Java, and `fee = 0` violates `CHECK (fee > 0)`.
:::

2. Why did `SQL` (`30`) disappear in Query 1 but still appear with `2` seats in Query 4?

:::answer
Query 1 has `HAVING SUM(e.fee) >= 40`, which drops `SQL` because `10 + 20 = 30 < 40`. Query 4 has no `HAVING` filter and counts seats across all courses.
:::

3. Why does Query 4 use `COUNT(e.student_id)` instead of `COUNT(*)`?

:::answer
With `LEFT JOIN`, an un-enrolled course still produces one row with `NULL`s on the `enroll` side. `COUNT(*)` would return `1`, while `COUNT(e.student_id)` ignores `NULL` and returns `0`.
:::

4. Why must `PRAGMA foreign_keys = ON;` be run on each SQLite connection?

:::answer
For backward compatibility, SQLite disables foreign-key enforcement by default on new connections, whereas PostgreSQL and MySQL InnoDB enforce `FOREIGN KEY` constraints automatically.
:::

## Interview Q&A

:::qa
Why does `enroll` use a composite `PRIMARY KEY (student_id, course_id)`?
---
It models a many-to-many relationship between `student` and `course` while guaranteeing at the database level that the same student cannot enroll in the same course twice.
:::

:::qa
How do `WHERE` and `HAVING` differ in Query 1?
---
`WHERE` filters individual rows before `GROUP BY` runs (and cannot use `SUM(e.fee)`). `HAVING` runs after `GROUP BY` and filters entire groups, which is why `SQL`'s fees (`10` and `20`) sum to `30` first and then get dropped.
:::

:::qa
How do Chennai's running totals `10`, `50`, and `90` get computed in Query 2?
---
`PARTITION BY s.city` groups Chennai's three enrollments together and `ORDER BY e.fee, s.name` sorts them as `Meera (10)`, `Arun (40)`, `Meera (40)`. The running `SUM` accumulates `10`, `10+40=50`, and `50+40=90`.
:::

:::qa
Why does Query 3 wrap `ROW_NUMBER()` in a `WITH` CTE?
---
SQL evaluates `WHERE` before window functions. Putting `ROW_NUMBER() OVER (...) AS rn` inside `WITH ranked` lets the outer query filter `WHERE rn = 1` to keep one top course per student.
:::

:::qa
What `CHECK` constraints protect data quality in this schema?
---
`CHECK (credits BETWEEN 1 AND 6)` prevents invalid course credit values, and `CHECK (fee > 0)` prevents zero or negative enrollment fees.
:::

:::qa
Where do SQLite, PostgreSQL, and MySQL differ on this schema?
---
PostgreSQL and MySQL InnoDB enforce table-level `FOREIGN KEY` constraints by default (MySQL requires InnoDB and ignores inline column-level `REFERENCES`), while SQLite requires `PRAGMA foreign_keys = ON;`. All three support `PRIMARY KEY`, `CHECK` (MySQL 8.0.16+), `GROUP BY`/`HAVING`, and `OVER` window functions (MySQL 8+, not 5.7).
:::

### Say this in the interview:

- "In `enroll`, the composite `PRIMARY KEY (student_id, course_id)` blocks duplicate enrollments, while table-level `FOREIGN KEY` and `CHECK (fee > 0)` enforce integrity across SQLite, PostgreSQL, and MySQL InnoDB."
- "`HAVING` filters grouped course totals (`DSA` 120, `Java` 80) after `GROUP BY`, while `SUM(...) OVER (PARTITION BY city ...)` keeps every row for running totals."
- "Wrapping `ROW_NUMBER()` in a CTE lets the outer `WHERE rn = 1` pick each student's top-fee course cleanly."

## Problems

Read these official pages for constraints, joins, aggregates, and window functions across PostgreSQL, MySQL, and SQLite.

1. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
2. [PostgreSQL joins](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)
3. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
4. [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html)
5. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
6. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
7. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
