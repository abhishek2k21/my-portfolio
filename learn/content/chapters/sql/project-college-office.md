---
title: Project: College office
slug: project-college-office
section: sql
description: Java course ki do seats aur fee 80. Chennai ka running total 10, 50, phir 90.
tags: [sql, capstone, join, window]
code: none
---

## Why it matters

Join, GROUP BY, HAVING, aur window alag chapters the. College office unhe ek database pe maangta hai. Asli job mein course desk poochta hai kaun se course ki fee `40` ya usse zyada jami hai, aur city desk poochta hai us city ka running total kya hai. Is lesson mein Java ki `2` seats hain aur total `80` hai. SQL course ki fee `30` hai, isliye HAVING use hata deta hai. Chennai ka running `10`, phir `50`, phir `90` hai.

## Definition

Yeh capstone teen tables jodta hai: student, course, aur enroll. Join course title lata hai. GROUP BY title seats aur fee ka sum deta hai. Window city ke andar fee ko mitaaye bina jodta hai.

Office socho. Meera Java aur SQL dono mein hai. Arun sirf Java mein hai. Leela SQL mein hai, Pune se. Java ki fee `40+40`. SQL ki fee `10+20`.

MySQL aur Postgres is shape pe agree karte hain jab `OVER` available ho. MySQL 8 `OVER` jaanta hai. MySQL 5.7 nahi. Postgres aur SQLite yeh script chala lete hain. CI SQLite hai. Postgres unquoted naam lowercase karta hai. MySQL table-name case operating system pe depend karta hai. Yahan naam simple hain.

## Example

Brute force totals copy karke yaad karta hai. Better do alag queries chalata hai aur app mein jodta hai. Optimal ek GROUP BY aur ek window hai, dono database ke andar. HAVING group ke baad chalta hai, isliye SQL course `30` ke saath bahar hai.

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

Java `2` seats aur `80` fee. SQL course output mein nahi hai.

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

Meera ki chhoti fee `10` pehle hai. Arun ki `40` running `50` banati hai. Meera ki doosri `40` running `90` banati hai. Leela ka partition alag hai, running `20`.

## Dry run

Enroll rows: Meera Java `40`, Meera SQL `10`, Arun Java `40`, Leela SQL `20`. Group Java: do rows, sum `80`, HAVING pass. Group SQL: sum `30`, HAVING fail. Window city Chennai, fee order: `10` Meera, `40` Arun, `40` Meera. Running `10`, `50`, `90`. Pune mein sirf Leela `20`. Header pipe se cells alag karta hai. Postgres yahi join aur window chala lega. MySQL 8 bhi. MySQL 5.7 window pe rukega. SQLite CI ka result upar ki pipe table hai.

Office ko do reports mein padho. Pehli report course ki hai. Java mein Meera aur Arun hain, fee `40` aur `40`, seats `2`, total `80`. SQL mein Meera `10` aur Leela `20` hain, total `30`. HAVING `40` maangta hai, isliye SQL report se bahar hai. Doosri report city ki hai aur row nahi mitati. Chennai mein fee order `10`, `40`, `40` hai. Naam tab kaam aata hai jab fee barabar ho: Arun Meera se pehle aata hai. Running `10`, phir `50`, phir `90`. Pune mein sirf Leela hai, running `20`. Ye numbers seats nahi hain. `90` teen fees ka jod hai. `2` sirf Java ki ginti hai. Postgres yeh join, group, aur window chala lega. MySQL 8 bhi. MySQL 5.7 window pe error dega. SQLite CI ka pipe table wahi hai jo upar likha hai. Har script naya database leti hai, isliye doosri script course table khud nahi dekhti. Title chahiye ho to pehli query use karti hai. Window ko title nahi chahiye, isliye doosri script chhoti hai. Input badlo to sum dubara nikalo. Purana `80` aur purana `90` naye fee pe galat ho jaate hain.

Report ko awaaz se jodo. Java: do students, `40+40=80`, seats `2`. SQL: `10+20=30`, HAVING fail. Chennai window: `10`, phir Arun ki `40` se `50`, phir Meera ki doosri `40` se `90`. Pune: `20`. In char numbers ko ek table mein mat gholo. Pehli query course ki hai. Doosri query city ki hai. Postgres aur MySQL 8 dono `OVER` jaante hain. MySQL 5.7 nahi. SQLite yahi pipe lines deta hai jo expected output mein hain. Fee badloge to `80` aur `90` dubara nikalo. Meera do courses mein hai, Arun ek mein, Leela ek mein. Java group mein do log hain. SQL group mein bhi do log hain, lekin unki fee chhoti hai isliye HAVING unhe report se hata deta hai. Window un dono Meera rows ko alag rakhta hai. Ek row `10` hai, doosri `40` hai. Arun beech mein `40` ke saath aata hai kyunki naam ka order hai. Isliye `90` teen alag fees ka jod hai, ek student ki ek fee nahi. Yahi office ka end-to-end hisaab hai.

## Common mistakes

- SQL course ko output mein dhoondhna. HAVING `30` ko hata deta hai.
- Running `90` ko seats samajhna. Woh city ka fee sum hai.
- MySQL 5.7 pe `OVER` chalane ki ummeed.
- Do scripts ko ek database maan lena. Har script naya database hai.

## Summary

- **Join.** Course title enroll se aata hai.
- **Group.** Java ki `2` seats aur fee `80`. SQL group bahar hai.
- **Window.** Chennai `10`, `50`, `90`. Pune `20`.
- **Engine.** SQLite CI hai. Postgres aur MySQL 8 `OVER` jaante hain.
- **Naya database.** Doosri script pehli ki table nahi dekhti.

Agla chapter JDBC hai, jahan Java is query ko call karti hai.

## Practice

1. Java group ki seats aur total kya hain?

:::answer
Seats `2`, total `80`. Meera aur Arun dono Java mein hain, fee `40` aur `40`. HAVING `40` se upar is group ko rakhta hai.
:::

2. SQL course output mein kyun nahi hai?

:::answer
Uski fee `10+20=30` hai. HAVING `SUM(fee) >= 40` maangta hai. `30` fail hai. Window query is group ko use nahi karti.
:::

3. Chennai ki aakhri running line kya hai?

:::answer
Meera, fee `40`, running `90`. Usse pehle Meera `10` aur Arun `40` jud chuke hain. `10+40+40=90`.
:::

## Interview Q&A

:::qa
Is capstone mein kaun se tools ek saath hain?
---
Teen tables, ek join, GROUP BY, HAVING, aur ek window. Brute totals yaad karta hai. Better do queries ko app mein jodta hai. Optimal database ke andar dono hisaab hai. Java group `2` aur `80` hai. Chennai running `90` tak jaata hai.
:::

:::qa
HAVING ne SQL course kyun hataya?
---
GROUP BY ke baad sum `30` hai. Shart `>= 40` hai. `30` andar nahi aata. WHERE yahan rows pehle nahi hata raha. HAVING group pe lagta hai. Java ka sum `80` shart paar karta hai.
:::

:::qa
Running 10, 50, 90 kaise banta hai?
---
City Chennai hai. Fee order `10`, phir `40` Arun, phir `40` Meera, kyunki name Arun Meera se pehle hai jab fee barabar ho. `10`, phir `10+40=50`, phir `50+40=90`. Pune alag partition hai, isliye Leela `20` se shuru hoti hai.
:::

:::qa
MySQL aur Postgres yahan kahan alag hain?
---
Dono yeh join aur group chala lete hain. `OVER` Postgres aur MySQL 8 mein hai. MySQL 5.7 `OVER` nahi jaanta. Postgres unquoted identifiers lowercase karta hai. MySQL ka table-name case operating system pe depend karta hai. CI SQLite hai, pipe table wahi hai.
:::

:::qa
Doosri script pehli table kyun nahi dekhti?
---
Har script ka naya SQLite database hai. Doosri script student aur enroll khud banati hai. Course table usme nahi hai, kyunki window ko title nahi chahiye. Pehli script ka Java row doosri script mein maujood nahi hota.
:::

## Problems

Docs kholo. Yahan wahi pages hain jinpe yeh office tikta hai.

1. [PostgreSQL create table](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL joins](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)
3. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
4. [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html)
5. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
6. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
7. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
