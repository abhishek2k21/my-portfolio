---
title: Project: College office
slug: project-college-office
section: sql
description: Java has 2 seats and fee 80. Chennai's running total is 10, then 50, then 90.
tags: [sql, capstone, join, window]
code: none
---

## Why it matters

Join, GROUP BY, HAVING, and the window were separate chapters. The college office asks for them on one database. The course desk asks which course has collected a fee of 40 or more. The city desk asks for that city's running total, and it keeps every student line. Where you'll see this in a real job: two reports come off one enroll table. In this lesson Java has 2 seats and a total of 80. The SQL course fee is 30, so HAVING removes it. Chennai's running total is 10, then 50, then 90.

## Definition

This capstone joins three tables: student, course, and enroll. student holds the name and the city. course holds the title. enroll says which student is in which course, and what the fee is.

Meera is from Chennai. She is in Java at fee 40, and in SQL at fee 10. Arun is from Chennai, only Java, fee 40. Leela is from Pune, only SQL, fee 20. There are four enroll rows. There are three students. There are two courses.

The first report is by course. The join matches enroll to course so the title can appear. GROUP BY title turns each course into one row. COUNT is the seats. SUM is the fee total. Java has two people, 40 and 40, so the seats are 2 and the total is 80. SQL has Meera at 10 and Leela at 20, so the total is 30.

HAVING runs after the group. The test is SUM(fee) >= 40. Java's 80 passes. SQL's 30 fails. SQL leaves the output. WHERE would do a different job. WHERE removes a row before the group. HAVING removes the group after the sum. This script uses HAVING, so 10 and 20 enter the sum first, and then the whole group leaves.

The second report is by city. A window keeps the row. PARTITION BY city keeps a separate total for each city. ORDER BY fee, then name, is the order inside that city. SUM(fee) OVER writes the sum so far, in that order. In Chennai, Meera's 10 comes first, running 10. Then Arun's 40, running 50. Then Meera's other 40, running 90. In Pune, Leela's 20 is alone, running 20. 90 is the sum of three fees. The seat count is 2, and it lives in the first report.

The window's ORDER BY and the query's ORDER BY do different jobs. The window order builds the running sum. The query order builds the print order. In this script both use city, fee, and name, so the print and the running total show up in one order. Drop the query ORDER BY, and the numbers stay stuck to the same rows, while the print order can change.

Each script gets a new SQLite database. The second script does not create a course table, because the window does not need the title. The Java row from the first script is absent from the second script. The second script inserts student and enroll itself.

MySQL and Postgres agree on this shape when OVER is available. Postgres knows OVER. MySQL 8 knows OVER. MySQL 5.7 errors on OVER. SQLite runs this script, and the CI pipe table is that result. Postgres folds an unquoted name to lowercase. MySQL table-name case depends on the operating system and on lower_case_table_names. The names here are simple, so all three accept them.

## Example

Brute force memorizes the totals: 2, 80, 10, 50, 90. The better step runs two queries and adds the numbers in the app. The optimal step is one GROUP BY and one window, both inside the database. HAVING runs after the group, so the SQL course leaves with its 30. The build runs both scripts.

The first grid shows enroll with the student's name and city. The fee belongs to enroll.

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

Java has 2 seats and fee 80. The SQL course is absent from the output. The join brings the title with course.id = enroll.course_id. GROUP BY c.title builds two groups. COUNT(*) is the seats, a count of rows. SUM(e.fee) is the total. HAVING asks for 40. 80 stays. 30 leaves. ORDER BY title leaves one line here, Java.

The second grid is the same four fees. The window adds them inside the city, and it keeps every row.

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

Meera's smaller fee 10 comes first. Arun's 40 makes the running total 50. Meera's second 40 makes the running total 90. Leela's partition is separate, so her running total is 20. The query ORDER BY is city, fee, name. Chennai comes before Pune. Fee 10 comes before fee 40. The two fees of 40 are equal, so the name matters: Arun comes before Meera.

The second script does not see a course table. Each script gets a new database. The first query is the one that needs the title. The window does not need the title, so the second script is smaller. Read 90 as a fee sum. The seat count is the 2 from the first query. 90 is the sum of three Chennai fees.

## Dry run

The enroll rows are Meera Java 40, Meera SQL 10, Arun Java 40, and Leela SQL 20. The Java group has two rows, sum 80, and HAVING passes. The SQL group sums to 30, and HAVING fails. The window for Chennai, in fee order, is Meera 10, Arun 40, Meera 40. The running totals are 10, 50, and 90. Pune has only Leela at 20. The header separates cells with a pipe. Postgres will run this join and this window. MySQL 8 will too. MySQL 5.7 stops on the window. The pipe table above is the SQLite result from CI.

Keep those numbers in their own reports. The first query is the course. The second query is the city. Postgres and MySQL 8 both know OVER. MySQL 5.7 does not know OVER. SQLite prints the pipe lines in the expected output. If a fee changes, compute 80 and 90 again. Meera is in two courses. Arun is in one. Leela is in one. The window keeps Meera's 10 and 40 on separate rows. Arun sits in the middle, because at fee 40 the name Arun comes first. So 90 is the sum of three separate fees.

## Common mistakes

- Looking for the SQL course in the output. HAVING removes 30.
- Reading running 90 as a seat count. It is the city's fee sum. The seat count is 2, from the Java group.
- Expecting OVER on MySQL 5.7. That version has no window. MySQL 8 has it.
- Treating the two scripts as one database. Each script gets a new database. The second script does not see the course table.

## Summary

- The join brings the course title from enroll. Without the join, the first report has no name.
- The group gives Java 2 seats and fee 80. The SQL sum is 30, and HAVING removes it.
- The window writes 10, 50, 90 for Chennai. Pune is 20. Every enroll row stays in the output.
- CI is SQLite. Postgres and MySQL 8 know OVER. MySQL 5.7 stops on the window.
- Each script gets a new database. The second script does not see the first script's course table.

The next chapter is Oracle. After that, JDBC is how Java sends a query to the database.

## Practice

1. What are the seats and the total for the Java group?

:::answer
Seats 2, total 80. Meera and Arun are both in Java, with fees 40 and 40. HAVING keeps this group because the sum is at least 40. SQL's 30 is absent from this report.
:::

2. Why is the SQL course missing from the output?

:::answer
Its fee is 10+20=30. HAVING asks for SUM(fee) >= 40. 30 fails. WHERE did not remove the rows first. HAVING removed the group after the sum.
:::

3. What is the last running line for Chennai?

:::answer
Meera, fee 40, running 90. Before that, Meera 10 and Arun 40 were already added. 10+40+40=90. Arun sits in the middle because the name comes first when the fee is equal.
:::

4. Why does the second script skip the course table?

:::answer
Each script gets a new database, and the window does not need the title. student and enroll are enough. The Java row from the first script is absent from the second script.
:::

## Interview Q&A

:::qa
Which tools sit together in this capstone?
---
Three tables, one join, GROUP BY, HAVING, and one window. Brute force memorizes the totals. The better plan adds two queries in the app. The optimal plan keeps both calculations inside the database. The Java group is 2 and 80. Chennai's running total reaches 90.
:::

:::qa
Why did HAVING remove the SQL course?
---
After GROUP BY the sum is 30. The condition is >= 40. 30 does not enter. WHERE removes rows before the group. HAVING applies to the group. Java's sum of 80 passes the condition, so the Java line stays.
:::

:::qa
How do the running totals 10, 50, and 90 get built?
---
The city is Chennai. The fee order is 10, then Arun's 40, then Meera's 40, because the name Arun comes before Meera when the fee is equal. That is 10, then 10+40=50, then 50+40=90. Pune is a separate partition, so Leela starts at 20.
:::

:::qa
Where do MySQL and Postgres differ here?
---
Both run this join and this group. OVER exists in Postgres and in MySQL 8. MySQL 5.7 does not know OVER. Postgres folds unquoted identifiers to lowercase. MySQL table-name case depends on the operating system. CI is SQLite, so the pipe table is that result.
:::

:::qa
Why does the second script not see the first table?
---
Each script gets a new SQLite database. The second script creates student and enroll itself. It has no course table, because the window does not need the title. The Java row from the first script is absent from the second script.
:::

:::qa
Why are 90 and 2 different numbers?
---
2 is the seat count from the first query, the two rows in the Java group. 90 is the running sum from the second query, Chennai's three fees 10, 40, and 40. The window keeps the rows. GROUP BY turns a course into one line. The two reports ask different questions.
:::

## Problems

Open the docs. These are the pages this office stands on. There is an official page for the join, the group, and the window. MySQL 8 knows OVER on these pages.

1. [PostgreSQL create table](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL joins](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)
3. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
4. [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html)
5. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
6. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
7. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
