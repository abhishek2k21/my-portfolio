---
title: Project: College office
slug: project-college-office
section: sql
description: The Java course has 2 seats and fee 80. Chennai's running total is 10, then 50, then 90.
tags: [sql, capstone, join, window]
code: none
---

## Why it matters

Joins, GROUP BY, HAVING, and windows lived in separate chapters. The college office asks for them on one database. Where you'll see this in a real job: the course desk asks which courses have collected a fee of at least `40`, and the city desk asks for the running total inside a city. In this lesson Java has `2` seats and a total of `80`. The SQL course fee is `30`, so HAVING removes it. Chennai's running total is `10`, then `50`, then `90`.

## Definition

This capstone joins three tables: student, course, and enroll. The join brings the course title. GROUP BY title returns the seats and the fee sum. The window adds the fee inside a city without erasing the row.

Think of the office. Meera is in both Java and SQL. Arun is only in Java. Leela is in SQL, from Pune. Java's fee is `40+40`. SQL's fee is `10+20`.

MySQL and Postgres agree on this shape when `OVER` is available. MySQL 8 knows `OVER`. MySQL 5.7 does not. Postgres and SQLite run this script. CI is SQLite. Postgres folds unquoted names to lowercase. MySQL table-name case depends on the operating system. The names here are simple.

## Example

Brute force memorizes the totals. The better plan runs two queries and adds them in the app. The optimal plan is one GROUP BY and one window, both inside the database. HAVING runs after the group, so the SQL course at `30` stays out.

| name | city | fee |
| --- | --- | --- |
| Meera | Chennai | 40 |
| Meera | Chennai | 10 |
| Arun | Chennai | 40 |
| Leela | Pune | 20 |

```sql
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE course (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enroll (student_id INTEGER NOT NULL, course_id INTEGER NOT NULL, fee INTEGER NOT NULL);
INSERT INTO student VALUES (1, 'Meera', 'Chennai'), (2, 'Arun', 'Chennai'), (3, 'Leela', 'Pune');
INSERT INTO course VALUES (10, 'Java'), (20, 'SQL');
INSERT INTO enroll VALUES (1, 10, 40), (1, 20, 10), (2, 10, 40), (3, 20, 20);
SELECT c.title, COUNT(*) AS seats, SUM(e.fee) AS total
FROM enroll e JOIN course c ON c.id = e.course_id
GROUP BY c.title
HAVING SUM(e.fee) >= 40
ORDER BY c.title;
```

**Expected output**

```output
title|seats|total
Java|2|80
```

Java has `2` seats and fee `80`. The SQL course is not in the output.

| name | city | fee |
| --- | --- | --- |
| Meera | Chennai | 40 |
| Meera | Chennai | 10 |
| Arun | Chennai | 40 |
| Leela | Pune | 20 |

```sql
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE enroll (student_id INTEGER NOT NULL, fee INTEGER NOT NULL);
INSERT INTO student VALUES (1, 'Meera', 'Chennai'), (2, 'Arun', 'Chennai'), (3, 'Leela', 'Pune');
INSERT INTO enroll VALUES (1, 40), (1, 10), (2, 40), (3, 20);
SELECT s.name, e.fee, SUM(e.fee) OVER (PARTITION BY s.city ORDER BY e.fee, s.name) AS running
FROM student s JOIN enroll e ON e.student_id = s.id
ORDER BY s.city, e.fee, s.name;
```

**Expected output**

```output
name|fee|running
Meera|10|10
Arun|40|50
Meera|40|90
Leela|20|20
```

Meera's smaller fee `10` comes first. Arun's `40` makes the running total `50`. Meera's second `40` makes the running total `90`. Leela's partition is separate, so her running total is `20`.

## Dry run

The enroll rows are Meera Java `40`, Meera SQL `10`, Arun Java `40`, and Leela SQL `20`. The Java group has two rows, sum `80`, and HAVING passes. The SQL group sums to `30`, and HAVING fails. The window for Chennai, in fee order, is Meera `10`, Arun `40`, Meera `40`. The running totals are `10`, `50`, and `90`. Pune has only Leela at `20`. The header separates cells with a pipe. Postgres will run this join and this window. MySQL 8 will too. MySQL 5.7 stops on the window. The pipe table above is the SQLite result from CI.

Read the office as two reports. The first report is by course. Java has Meera and Arun, fees `40` and `40`, so the seats are `2` and the total is `80`. SQL has Meera at `10` and Leela at `20`, so the total is `30`. HAVING asks for `40`, so SQL leaves that report. The second report is by city and it does not erase rows. Inside Chennai the fee order is `10`, `40`, `40`. The name matters when the fee is equal: Arun comes before Meera. The running totals are `10`, then `50`, then `90`. Pune has only Leela, so the running total is `20`. Those numbers are not seats. `90` is the sum of three fees. `2` is only Java's count. Postgres will run this join, this group, and this window. MySQL 8 will too. MySQL 5.7 will error on the window. The SQLite pipe table in CI is the one written above. Each script gets a new database, so the second script does not see a course table. The first query uses the title. The window does not need the title, so the second script is smaller. Change an input and compute the sum again. The old `80` and the old `90` become wrong when a fee changes.

Add the report out loud. Java is two students, `40+40=80`, seats `2`. SQL is `10+20=30`, and HAVING fails. The Chennai window is `10`, then Arun's `40` makes `50`, then Meera's second `40` makes `90`. Pune is `20`. Do not stir those numbers into one table. The first query is the course. The second query is the city. Postgres and MySQL 8 both know `OVER`. MySQL 5.7 does not. SQLite prints the pipe lines in the expected output. If a fee changes, compute `80` and `90` again.

## Common mistakes

- Looking for the SQL course in the output. HAVING removes `30`.
- Reading running `90` as a seat count. It is the city's fee sum.
- Expecting `OVER` on MySQL 5.7.
- Treating the two scripts as one database. Each script gets a new database.

## Summary

- **Join.** The course title comes from enroll.
- **Group.** Java has `2` seats and fee `80`. The SQL group is out.
- **Window.** Chennai is `10`, `50`, `90`. Pune is `20`.
- **Engine.** CI is SQLite. Postgres and MySQL 8 know `OVER`.
- **New database.** The second script does not see the first script's tables.

The next chapter is JDBC, where Java calls this kind of query.

## Practice

1. What are the seats and the total for the Java group?

:::answer
Seats `2`, total `80`. Meera and Arun are both in Java, with fees `40` and `40`. HAVING keeps this group because the sum is at least `40`.
:::

2. Why is the SQL course missing from the output?

:::answer
Its fee is `10+20=30`. HAVING asks for `SUM(fee) >= 40`. `30` fails. The window query does not use that group.
:::

3. What is the last running line for Chennai?

:::answer
Meera, fee `40`, running `90`. Before that, Meera `10` and Arun `40` were already added. `10+40+40=90`.
:::

## Interview Q&A

:::qa
Which tools sit together in this capstone?
---
Three tables, one join, GROUP BY, HAVING, and one window. Brute force memorizes the totals. The better plan adds two queries in the app. The optimal plan keeps both calculations inside the database. The Java group is `2` and `80`. Chennai's running total reaches `90`.
:::

:::qa
Why did HAVING remove the SQL course?
---
After GROUP BY the sum is `30`. The condition is `>= 40`. `30` does not enter. WHERE is not removing rows first here. HAVING applies to the group. Java's sum of `80` passes the condition.
:::

:::qa
How do the running totals 10, 50, and 90 get built?
---
The city is Chennai. The fee order is `10`, then Arun's `40`, then Meera's `40`, because the name Arun comes before Meera when the fee is equal. That is `10`, then `10+40=50`, then `50+40=90`. Pune is a separate partition, so Leela starts at `20`.
:::

:::qa
Where do MySQL and Postgres differ here?
---
Both run this join and this group. `OVER` exists in Postgres and in MySQL 8. MySQL 5.7 does not know `OVER`. Postgres folds unquoted identifiers to lowercase. MySQL table-name case depends on the operating system. CI is SQLite, so the pipe table is that result.
:::

:::qa
Why does the second script not see the first table?
---
Each script gets a new SQLite database. The second script creates student and enroll itself. It has no course table, because the window does not need the title. The Java row from the first script is not present in the second script.
:::

## Problems

Open the docs. These are the pages this office stands on.

1. [PostgreSQL create table](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL joins](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)
3. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
4. [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html)
5. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
6. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
7. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
