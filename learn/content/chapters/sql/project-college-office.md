---
title: Project: College office
slug: project-college-office
section: sql
description: Java course ki do seats aur fee 80. Chennai ka running total 10, 50, phir 90.
tags: [sql, capstone, join, window]
code: none
---

## Why it matters

Pichhle chapters mein aapne joins, `GROUP BY`, `HAVING`, aur window functions alag-alag padhe the—yeh college office capstone un sabko ek hi database par saath laata hai. Course desk ko yeh jaanna hai ki kis course ne 40 ya usse zyada fee jama ki hai, jabki city desk har city ka running total chahta hai bina kisi student ki row mitaye. Real-world job mein ek hi `enroll` table se kai reports nikalti hain: yahan `Java` ki 2 seats aur total `80` aata hai, `SQL` ka total `30` hone ki wajah se `HAVING` use hata deta hai, aur Chennai ka running total `10`, `50`, `90` badhta hai.

## Definition

Yeh capstone teen tables ko jodta hai: `student` (naam aur city), `course` (title), aur `enroll` (kaun sa student kis course mein hai aur kitni fee hai). Poore dataset mein teen students, do courses, aur chaar enrollments hain: Chennai se Meera Java (`40`) aur SQL (`10`) mein hai, Chennai se Arun sirf Java (`40`) mein hai, aur Pune se Leela sirf SQL (`20`) mein hai.

Pehli report course ke hisaab se hai. `enroll` ko `course` se join karne par title milta hai, `GROUP BY c.title` har course ko ek row banata hai, `COUNT(*)` seats ginta hai, aur `SUM(e.fee)` fees jodta hai—jisse `Java` ko 2 seats aur `80` milte hain, aur `SQL` ko `30`. `HAVING SUM(e.fee) >= 40` grouping ke *baad* chalta hai aur `Java` (`80`) ko rakh kar `SQL` (`30`) ko hata deta hai. (Agar `WHERE` lagate to woh summing se *pehle* rows hataata, jabki `HAVING` pehle `10` aur `20` ko `30` banne deta hai aur phir poora group hataata hai.)

Doosri report city ke hisaab se hai aur window function use karti hai taaki har student row dikhti rahe. `SUM(e.fee) OVER (PARTITION BY s.city ORDER BY e.fee, s.name)` har city ka alag running total `(fee, name)` order mein nikaalta hai: Chennai mein Meera ki `10` par running `10`, Arun ki `40` par `50`, aur Meera ki doosri `40` par `90` aata hai; Pune mein Leela ki `20` akeli `20` dikhati hai. Dhyan rahe ki `OVER` ke andar ka `ORDER BY` running total ki ginti karta hai, jabki bahar wala `ORDER BY s.city, e.fee, s.name` print order set karta hai.

Har script ek naye SQLite database par chalti hai, isliye doosri script `course` table banaye bina khud `student` aur `enroll` daalti hai. Postgres aur MySQL 8+ dono `OVER` support karte hain (purana MySQL 5.7 nahi karta), aur simple lowercase table names teeno engines mein bina kisi issue ke chalte hain. Note karein ki agar aap koi fee badlein to purane totals `80` aur `90` stale ho jaayenge aur dobara calculate honge—aur Meera do courses mein hone ki wajah se window output mein do alag rows mein dikhti hai.

## Example

Brute force totals copy karke yaad karta hai: 2, 80, 10, 50, 90. Better do alag queries chalata hai aur app mein numbers jodta hai. Optimal ek GROUP BY aur ek window hai, dono database ke andar. HAVING group ke baad chalta hai, isliye SQL course 30 ke saath bahar hai. Build dono scripts chalati hai.

Pehli grid enroll ko student ke naam aur city se dikhati hai. Fee enroll ki hai.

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

Java ki 2 seats aur 80 fee. SQL course output mein nahi hai. Join course.id = enroll.course_id se title lata hai. GROUP BY c.title do groups banata hai. COUNT(*) seats hai, rows ki ginti. SUM(e.fee) total hai. HAVING 40 maangta hai. 80 rehta hai. 30 nikal jaata hai. ORDER BY title yahan ek hi line chhodta hai, Java.

Doosri grid wahi char fees hai. Window inhe city ke andar jodti hai, bina row mitaye.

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

Meera ki chhoti fee 10 pehle hai. Arun ki 40 running 50 banati hai. Meera ki doosri 40 running 90 banati hai. Leela ka partition alag hai, running 20. Query ORDER BY city, fee, name hai. Chennai Pune se pehle aata hai. Fee 10, fee 40 se pehle aati hai. Do fee 40 barabar hain, isliye name kaam aata hai: Arun Meera se pehle.

Doosri script course table nahi dekhti. Har script naya database leti hai. Title chahiye ho to pehli query use karti hai. Window ko title nahi chahiye, isliye doosri script chhoti hai. 90 ko seats mat padho. Seats pehli query ka 2 hai. 90 teen Chennai fees ka jod hai.

## Dry run

Enroll rows: Meera Java 40, Meera SQL 10, Arun Java 40, Leela SQL 20. Group Java: do rows, sum 80, HAVING pass. Group SQL: sum 30, HAVING fail. Window city Chennai, fee order: 10 Meera, 40 Arun, 40 Meera. Running 10, 50, 90. Pune mein sirf Leela 20. Header pipe se cells alag karta hai. Postgres yahi join aur window chala lega. MySQL 8 bhi. MySQL 5.7 window pe rukega. SQLite CI ka result upar ki pipe table hai.

In char numbers ko ek table mein mat gholo. Pehli query course ki hai. Doosri query city ki hai. Postgres aur MySQL 8 dono OVER jaante hain. MySQL 5.7 OVER nahi jaanta. SQLite yahi pipe lines deta hai jo expected output mein hain. Fee badloge to 80 aur 90 dubara nikalo. Meera do courses mein hai. Arun ek mein hai. Leela ek mein hai. Window Meera ki 10 aur 40 ko alag rows pe rakhta hai. Arun beech mein aata hai, kyunki fee 40 pe naam Arun pehle hai. Isliye 90 teen alag fees ka jod hai.

## Common mistakes

- SQL course ko output mein dhoondhna. HAVING 30 ko hata deta hai.
- Running 90 ko seats samajhna. Woh city ka fee sum hai. Seats 2 hai, Java group ki.
- MySQL 5.7 pe OVER chalane ki ummeed. Woh version window nahi jaanta. MySQL 8 jaanta hai.
- Do scripts ko ek database maan lena. Har script naya database hai. Doosri script course table nahi dekhti.

## Summary

- Join course title enroll se lata hai. Bina join ke pehli report ka naam nahi aata.
- Group Java ki 2 seats aur fee 80 deta hai. SQL ka sum 30 hai, HAVING use hata deta hai.
- Window Chennai pe 10, 50, 90 likhta hai. Pune pe 20. Har enroll row output mein rehti hai.
- SQLite CI hai. Postgres aur MySQL 8 OVER jaante hain. MySQL 5.7 window pe rukta hai.
- Har script naya database leti hai. Doosri script pehli ki course table nahi dekhti.

Agla chapter Oracle types hai. Uske baad sequence, pagination, aur phir JDBC.

## Practice

1. Java group ki seats aur total kya hain?

:::answer
Seats 2, total 80. Meera aur Arun dono Java mein hain, fee 40 aur 40. HAVING 40 se upar is group ko rakhta hai. SQL ka 30 is report mein nahi aata.
:::

2. SQL course output mein kyun nahi hai?

:::answer
Uski fee 10+20=30 hai. HAVING SUM(fee) >= 40 maangta hai. 30 fail hai. WHERE ne rows pehle nahi hatayi. HAVING ne group ke baad hataya.
:::

3. Chennai ki aakhri running line kya hai?

:::answer
Meera, fee 40, running 90. Usse pehle Meera 10 aur Arun 40 jud chuke hain. 10+40+40=90. Arun beech mein hai kyunki barabar fee pe naam pehle aata hai.
:::

4. Doosri script course table kyun nahi banati?

:::answer
Har script ka naya database hai, aur window ko title nahi chahiye. Student aur enroll kaafi hain. Pehli script ka Java row doosri script mein maujood nahi hota.
:::

## Interview Q&A

:::qa
Is capstone mein kaun se tools ek saath hain?
---
Teen tables, ek join, GROUP BY, HAVING, aur ek window. Brute totals yaad karta hai. Better do queries ko app mein jodta hai. Optimal database ke andar dono hisaab hai. Java group 2 aur 80 hai. Chennai running 90 tak jaata hai.
:::

:::qa
HAVING ne SQL course kyun hataya?
---
GROUP BY ke baad sum 30 hai. Shart >= 40 hai. 30 andar nahi aata. WHERE rows ko group se pehle hatata. HAVING group pe lagta hai. Java ka sum 80 shart paar karta hai, isliye Java line rehti hai.
:::

:::qa
Running 10, 50, 90 kaise banta hai?
---
City Chennai hai. Fee order 10, phir Arun ki 40, phir Meera ki 40, kyunki naam Arun Meera se pehle aata hai jab fee barabar ho. 10, phir 10+40=50, phir 50+40=90. Pune alag partition hai, isliye Leela 20 se shuru hoti hai.
:::

:::qa
MySQL aur Postgres yahan kahan alag hain?
---
Dono yeh join aur group chala lete hain. OVER Postgres aur MySQL 8 mein hai. MySQL 5.7 OVER nahi jaanta. Postgres unquoted identifiers lowercase karta hai. MySQL ka table-name case operating system pe depend karta hai. CI SQLite hai, pipe table wahi hai.
:::

:::qa
Doosri script pehli table kyun nahi dekhti?
---
Har script ka naya SQLite database hai. Doosri script student aur enroll khud banati hai. Course table usme nahi hai, kyunki window ko title nahi chahiye. Pehli script ka Java row doosri script mein maujood nahi hota.
:::

:::qa
90 aur 2 ek number kyun nahi hain?
---
2 pehli query ki seats hain, Java group ki do rows. 90 doosri query ka running sum hai, Chennai ki teen fees 10, 40, aur 40. Window rows nahi mitati. GROUP BY course ko ek line bana deta hai. Dono reports alag sawal hain.
:::

## Problems

Docs kholo. Yahan wahi pages hain jinpe yeh office tikta hai. Join, group, aur window teeno ka official page hai. MySQL 8 in pages pe OVER jaanta hai.

1. [PostgreSQL create table](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL joins](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)
3. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
4. [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html)
5. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
6. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
7. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
