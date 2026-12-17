---
title: Project: College office
slug: project-college-office
section: sql
description: Java course ki do seats aur fee 80. Chennai ka running total 10, 50, phir 90.
tags: [sql, capstone, join, window]
code: none
---

## Why it matters

Join, GROUP BY, HAVING, aur window alag chapters the. College office unhe ek database pe maangta hai. Course desk poochta hai kaun se course ki fee 40 ya usse zyada jami hai. City desk poochta hai us city ka running total kya hai, bina student ki line mitaye. Asli job mein do reports ek hi enroll table se nikalni hoti hain. Is lesson mein Java ki 2 seats hain aur total 80 hai. SQL course ki fee 30 hai, isliye HAVING use hata deta hai. Chennai ka running 10, phir 50, phir 90 hai.

## Definition

Yeh capstone teen tables jodta hai: student, course, aur enroll. student naam aur city rakhta hai. course title rakhta hai. enroll batata hai kaun sa student kaun se course mein hai, aur fee kitni hai.

Meera Chennai se hai. Woh Java mein hai, fee 40, aur SQL mein hai, fee 10. Arun Chennai se hai, sirf Java, fee 40. Leela Pune se hai, sirf SQL, fee 20. Char enroll rows hain. Teen students hain. Do courses hain.

Pehli report course ki hai. Join enroll ko course se milata hai, taaki title aa sake. GROUP BY title har course ko ek row bana deta hai. COUNT seats hai. SUM fee ka total hai. Java mein do log hain, 40 aur 40, isliye seats 2 aur total 80. SQL mein Meera 10 aur Leela 20 hain, total 30.

HAVING group ke baad chalta hai. Shart SUM(fee) >= 40 hai. Java ka 80 paas hai. SQL ka 30 fail hai. SQL output se bahar hai. WHERE yahan kaam alag hota. WHERE row ko group se pehle hataata hai. HAVING group ko sum ke baad hataata hai. Is script mein HAVING hai, isliye 10 aur 20 pehle sum mein aate hain, phir poora group bahar hota hai.

Doosri report city ki hai. Window row ko nahi mitati. PARTITION BY city har city ka alag hisaab rakhta hai. ORDER BY fee, phir name, us city ke andar order hai. SUM(fee) OVER us order mein ab tak ka jod likhta hai. Chennai mein pehle Meera ki 10 hai, running 10. Phir Arun ki 40, running 50. Phir Meera ki doosri 40, running 90. Pune mein sirf Leela ki 20 hai, running 20. 90 teen fees ka jod hai. 2 seats ka number nahi hai.

Window ka ORDER BY aur query ka ORDER BY alag kaam hain. Window wala order running sum banata hai. Query wala order print ki line banata hai. Is script mein dono city, fee, name pe hain, isliye print aur running ek hi order mein dikhte hain. Query ka ORDER BY hataoge, to numbers rows pe chipke rehte hain, print ka order badal sakta hai.

Har script ka naya SQLite database hai. Doosri script course table nahi banati, kyunki window ko title nahi chahiye. Pehli script ka Java row doosri script mein maujood nahi hota. Doosri script student aur enroll khud daalti hai.

MySQL aur Postgres is shape pe agree karte hain jab OVER available ho. Postgres OVER jaanta hai. MySQL 8 OVER jaanta hai. MySQL 5.7 OVER pe error deta hai. SQLite yeh script chala leta hai, aur CI ka pipe table wahi hai. Postgres unquoted naam lowercase karta hai. MySQL ka table-name case operating system aur lower_case_table_names pe depend karta hai. Yahan naam simple hain, isliye teeno unhe le lete hain.

Fee badloge to 80 aur 90 purane ho jaate hain. Dubara jodo. Meera do courses mein hai, isliye uski do enroll rows hain. Java group mein do log hain. SQL group mein bhi do log hain, lekin unki fee chhoti hai, isliye HAVING unhe report se hata deta hai. Window un dono Meera rows ko alag rakhta hai.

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
