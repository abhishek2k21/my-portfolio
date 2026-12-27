---
title: "Normalization"
slug: normalization
section: sql
description: "Normalization means one fact lives in one place. The dosa price 120 lives once, on the dish."
tags: ["sql","normalization","3nf"]
code: none
---

## Why it matters

Suppose `dosa` costs 120 rupees, and your menu table stores that `120` on two separate rows—once for Bengaluru and once for Chennai. If you update one row and forget the other, your menu now contradicts itself. Normalization eliminates that kind of duplication. In a real-world job, a price, fee, or address gets duplicated across tables, causing two different reports to show two different numbers; in interviews, you will be asked which column a given fact actually depends on.

## Definition

Normalization is a design process that eliminates duplication and prevents three anomalies—think of a shared spreadsheet where the same price is copied onto 10 rows:
- **Update anomaly:** Updating `dosa` from 120 to 130 on one city row while forgetting another leaves contradictory data.
- **Insertion anomaly:** If `dish` and `city` live in one table (`city NOT NULL`), you cannot add a new dish until it is served in a city.
- **Deletion anomaly:** Deleting the last city row for a dish permanently erases that dish's price too.

The Normal Forms fix these step by step:
- **1NF (First Normal Form):** Every cell holds an atomic (single) value and there are no repeating groups or arrays (in practice, you also add a primary key so duplicate rows cannot exist).
- **2NF (Second Normal Form):** 1NF + no **partial dependency**—every non-key column must depend on the entire primary key, not just part of it.
- **3NF (Third Normal Form):** 2NF + no **transitive dependency**—no non-key column may depend on another non-key column (break `A -> B -> C`).
- **BCNF (Boyce-Codd Normal Form):** Every determinant (`X -> Y`) must be a **superkey**; it is a stricter form of 3NF that also removes anomalies between overlapping candidate keys. (Note: BCNF is always lossless-join, but unlike 3NF it is **not always dependency-preserving**—splitting into BCNF can separate a functional dependency across tables.)

As a practical SQL rule, every normalized table gets an explicit `PRIMARY KEY` (plus `UNIQUE` on any extra determinant) so duplicate rows cannot slip in and foreign keys have a target; in formal relational theory, what is required is at least one candidate key and no duplicate tuples.

## Example

### 1) 2NF Decomposition: Menu Split (`dish` + `served`)

An unnormalized `menu(dish, city, price)` table has composite key `(dish, city)`, yet `price` depends only on `dish` (a partial dependency). Moving to 2NF splits it into two tables—each with its own `PRIMARY KEY`:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: 2NF join rebuilding the 6-row menu)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
PRAGMA foreign_keys = ON;

CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL
);

CREATE TABLE served (
  dish_id INTEGER NOT NULL REFERENCES dish(id),
  city TEXT NOT NULL,
  PRIMARY KEY (dish_id, city)
);

INSERT INTO dish VALUES
  (1, 'dosa', 120),
  (2, 'idli', 40),
  (3, 'vada', 50),
  (4, 'poha', 45),
  (5, 'paratha', 90);

INSERT INTO served VALUES
  (1, 'Bengaluru'),
  (1, 'Chennai'),
  (2, 'Chennai'),
  (3, 'Chennai'),
  (4, 'Pune'),
  (5, 'Delhi');

SELECT d.name, s.city, d.price
FROM dish d
JOIN served s ON s.dish_id = d.id
ORDER BY d.name, s.city;
```

**Expected output**

```output
name|city|price
dosa|Bengaluru|120
dosa|Chennai|120
idli|Chennai|40
paratha|Delhi|90
poha|Pune|45
vada|Chennai|50
```

Current `served` rows for `dish` 1:

| dish_id | city |
| --- | --- |
| 1 | Bengaluru |
| 1 | Chennai |

**Dialect: SQLite** (Query 2: Update anomaly eliminated — updating `dish` 1 updates both cities to 130)

```sql
UPDATE dish SET price = 130 WHERE id = 1;

SELECT d.name, s.city, d.price
FROM dish d
JOIN served s ON s.dish_id = d.id
WHERE d.id = 1
ORDER BY s.city;
```

**Expected output**

```output
name|city|price
dosa|Bengaluru|130
dosa|Chennai|130
```

### 2) 3NF Decomposition: Transitive Dependency (`student` -> `department` -> `head_name`)

In a flat `student_flat(id, name, dept_name, head_name)` table, `id -> dept_name` and `dept_name -> head_name` form a **transitive dependency** (`head_name` depends on the department, not on the student). 3NF splits this into two tables:

| id | name | dept_id |
| --- | --- | --- |
| 101 | Asha | 1 |
| 102 | Ravi | 1 |
| 103 | Meera | 2 |
| 104 | Kabir | 2 |
| 105 | Neha | 3 |

**Dialect: SQLite** (Query 3: 3NF join — 5 students and 3 departments)

```sql
CREATE TABLE department (
  id INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL,
  head_name TEXT NOT NULL
);

CREATE TABLE student (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  dept_id INTEGER NOT NULL REFERENCES department(id)
);

INSERT INTO department VALUES
  (1, 'Computer Science', 'Dr. Rao'),
  (2, 'Electronics', 'Dr. Iyer'),
  (3, 'Mechanical', 'Dr. Nair');

INSERT INTO student VALUES
  (101, 'Asha', 1),
  (102, 'Ravi', 1),
  (103, 'Meera', 2),
  (104, 'Kabir', 2),
  (105, 'Neha', 3);

SELECT st.id, st.name, dp.dept_name, dp.head_name
FROM student st
JOIN department dp ON dp.id = st.dept_id
ORDER BY st.id;
```

**Expected output**

```output
id|name|dept_name|head_name
101|Asha|Computer Science|Dr. Rao
102|Ravi|Computer Science|Dr. Rao
103|Meera|Electronics|Dr. Iyer
104|Kabir|Electronics|Dr. Iyer
105|Neha|Mechanical|Dr. Nair
```

The `department` table before the update:

| id | dept_name | head_name |
| --- | --- | --- |
| 1 | Computer Science | Dr. Rao |
| 2 | Electronics | Dr. Iyer |
| 3 | Mechanical | Dr. Nair |

**Dialect: SQLite** (Query 4: One `UPDATE` changes the department head for all students in that department)

```sql
UPDATE department SET head_name = 'Dr. Sen' WHERE id = 1;

SELECT st.name, dp.dept_name, dp.head_name
FROM student st
JOIN department dp ON dp.id = st.dept_id
WHERE dp.id = 1
ORDER BY st.id;
```

**Expected output**

```output
name|dept_name|head_name
Asha|Computer Science|Dr. Sen
Ravi|Computer Science|Dr. Sen
```

### 3) BCNF Decomposition: Overlapping Candidate Keys (`mentor` -> `subject`)

Suppose `enroll_mentor(student_id, subject, mentor)` tracks which mentor teaches a student's subject, where each `(student_id, subject)` has one `mentor` and each `mentor` teaches only one `subject` (`mentor -> subject`). This table is already in **3NF** (all attributes are part of a candidate key), yet it violates **BCNF** because `mentor` determines `subject` without being a superkey—so you cannot record a new mentor's subject before a student enrolls. Splitting into `mentor_subject(mentor PK, subject)` and `student_mentor(student_id, mentor FK)` puts every determinant as a superkey—though notice that this BCNF split no longer enforces `(student_id, subject) -> mentor` inside a single table (unlike 3NF, BCNF can lose dependency preservation):

**Dialect: SQLite** (Query 5: BCNF join across 5 student-mentor enrollments)

| student_id | mentor | subject |
| --- | --- | --- |
| 101 | Dr. Rao | SQL |
| 102 | Dr. Rao | SQL |
| 103 | Dr. Iyer | Java |
| 104 | Dr. Iyer | Java |
| 105 | Dr. Nair | DSA |

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE mentor_subject (
  mentor TEXT PRIMARY KEY,
  subject TEXT NOT NULL
);

CREATE TABLE student_mentor (
  student_id INTEGER NOT NULL,
  mentor TEXT NOT NULL REFERENCES mentor_subject(mentor),
  PRIMARY KEY (student_id, mentor)
);

INSERT INTO mentor_subject VALUES
  ('Dr. Rao', 'SQL'),
  ('Dr. Iyer', 'Java'),
  ('Dr. Nair', 'DSA');

INSERT INTO student_mentor VALUES
  (101, 'Dr. Rao'),
  (102, 'Dr. Rao'),
  (103, 'Dr. Iyer'),
  (104, 'Dr. Iyer'),
  (105, 'Dr. Nair');

SELECT sm.student_id, ms.subject, sm.mentor
FROM student_mentor sm
JOIN mentor_subject ms ON ms.mentor = sm.mentor
ORDER BY sm.student_id;
```

**Expected output**

```output
student_id|subject|mentor
101|SQL|Dr. Rao
102|SQL|Dr. Rao
103|Java|Dr. Iyer
104|Java|Dr. Iyer
105|DSA|Dr. Nair
```

## Dry run

1. **2NF Split:** `dish` stores each dish's price once (`id` PK), and `served` uses a composite PK `(dish_id, city)` so duplicate pairs are rejected. In Query 2, updating `dish` 1 to 130 immediately updates both Bengaluru and Chennai to 130 without touching `served`.
2. **3NF Split:** `student` stores only the `dept_id` foreign key, while `head_name` lives once on `department`. In Query 4, updating `department` 1's head to `'Dr. Sen'` updates the joined output for both Asha and Ravi in a single write.
3. **BCNF:** If a non-superkey column determines part of a candidate key, BCNF splits that dependency into its own table so every determinant is a superkey.

## Common mistakes

- Calling the `menu(dish, city, price)` split 3NF—it is a **2NF** fix because `price` was partially dependent on `dish`, only part of the composite key `(dish, city)`.
- Leaving out a `PRIMARY KEY` on normalized tables (such as omitting `PRIMARY KEY (dish_id, city)` on `served`), which allows duplicate rows.
- Storing multi-valued cells in 1NF (such as `'Bengaluru, Chennai'`); every cell must be atomic.
- Expecting the engine to normalize tables for you—MySQL, Postgres, and SQLite simply enforce the keys and joins you define.

## Summary

- **Anomalies.** Unnormalized tables suffer from insertion, update, and deletion anomalies.
- **1NF & 2NF.** 1NF enforces atomic cells with no repeating groups (with a PK in practice to block duplicate rows); 2NF removes partial dependencies (`dish` + `served`).
- **3NF & BCNF.** 3NF removes transitive dependencies (`student` -> `department` -> `head_name`) and always preserves dependencies; BCNF requires every determinant to be a superkey, though it can lose dependency preservation.
- **Primary Keys & Determinants.** As a practical SQL rule, put an explicit `PRIMARY KEY` on every normalized table (and `UNIQUE` on non-PK determinants); formal relational theory requires candidate keys and no duplicate tuples.
- **Denormalization.** Only denormalize after measuring a real read-latency bottleneck in production.

## Practice

1. Splitting `menu(dish, city, price)` into `dish(id, name, price)` and `served(dish_id, city)` is an example of which normal form, and what should `served`'s primary key be?

:::answer
It is an example of **2NF** (Second Normal Form) because `price` was partially dependent on `dish` alone, rather than the full composite key `(dish, city)`. `served` should have a composite `PRIMARY KEY (dish_id, city)` to prevent duplicate rows.
:::

2. Which normal form does `student(id, name, dept_name, head_name)` violate, and why?

:::answer
It violates **3NF** because of a transitive dependency: `id -> dept_name -> head_name`. `head_name` depends on the non-key column `dept_name`, not directly on `id`.
:::

3. What are update, insertion, and deletion anomalies?

:::answer
An update anomaly occurs when a repeated fact is updated in one row but left stale in others. An insertion anomaly occurs when you cannot insert one entity without another. A deletion anomaly occurs when deleting a row accidentally erases an unrelated fact.
:::

## Interview Q&A

:::qa
What is the difference between 1NF, 2NF, 3NF, and BCNF?
---
**1NF:** Atomic cells and no repeating groups (plus a primary key in practice to prevent duplicate rows). **2NF:** 1NF + no partial dependency on part of a composite key. **3NF:** 2NF + no transitive dependency between non-key columns (always lossless and dependency-preserving). **BCNF:** Every determinant must be a superkey—always lossless, though unlike 3NF it is not always dependency-preserving.
:::

:::qa
What are insertion, update, and deletion anomalies?
---
**Update anomaly:** Updating one copy of a repeated fact leaves others stale. **Insertion anomaly:** Being unable to add a dish until it has a city. **Deletion anomaly:** Deleting the last city row for a dish also deletes the dish's price.
:::

:::qa
Give a real example of 3NF.
---
In `student(id, name, dept_name, head_name)`, `head_name` depends on `dept_name` (`id -> dept_name -> head_name`), which is a transitive dependency. Splitting it into `department(id PK, dept_name, head_name)` and `student(id PK, name, dept_id FK)` achieves 3NF.
:::

:::qa
Does every normalized table need a Primary Key?
---
As a practical SQL rule, yes—an explicit `PRIMARY KEY` (and `UNIQUE` on any other determinant) prevents duplicate rows and gives foreign keys a clean target (for example, `served` uses `PRIMARY KEY (dish_id, city)`). In formal relational theory, a relation requires a candidate key and no duplicate tuples.
:::

:::qa
When should you intentionally denormalize a table?
---
Always start with a clean 3NF or BCNF design so facts never contradict each other. Only denormalize after measuring a real read-latency bottleneck in production and proving that avoiding the join is necessary.
:::

### Say this in the interview:

- "1NF enforces atomic cells with no repeating groups, 2NF removes partial dependencies, 3NF removes transitive dependencies, and BCNF requires every determinant to be a superkey (though BCNF can lose dependency preservation)."
- "Normalization eliminates insertion, update, and deletion anomalies—as a practical SQL rule, give every normalized table an explicit `PRIMARY KEY` and add `UNIQUE` on non-PK determinants."

## Problems

These pages cover tables, keys, and foreign keys. You make the normalization choice on top of those rules. MySQL and Postgres enforce them differently. The SQLite page explains the pragma.

1. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/tutorial-fk.html)
4. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
5. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
