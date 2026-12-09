---
title: "Subqueries aur CTE"
slug: subqueries-cte
section: sql
description: "CTE inner query ko naam deti hai. costly dosa rakhti hai aur idli hataati hai."
tags: ["sql","cte","with","subquery"]
code: none
---

## Why it matters

Kuch sawal do steps hain. Pehle mehngi dishes rakho. Phir us chhoti list ko padho. Pehla step doosre ke andar nest ho sakta hai. Common table expression inner result ko naam deti hai, taaki outer query parentheses ke dher ki jagah naam padhe. Asli job mein report filtered set ek baar banati hai aur phir use sort ya join karti hai. Interviewer poochta hai ki woh naam asli table hai jo statement ke baad rehti hai.

## Definition

Subquery ek query ke andar query hai. Inner query rows banati hai. Outer query un rows ko use karti hai. Common table expression, jo WITH se likhi jaati hai, us inner result ko usi ek statement ke baaki hisse ke liye naam deti hai. Is script mein naam costly hai.

costly stored table nahi hai. CREATE TABLE table store karta. WITH nahi karta. Statement khatam hote hi costly gayab hai. Agli statement costly se SELECT nahi kar sakti jab tak woh naam phir se define na kare. MySQL 8, Postgres, aur SQLite WITH maante hain. MySQL 5.7 nahi maanta. Recursive WITH, jo rows ke tree pe chalti hai, baad ka tool hai. Yeh CTE ek filter hai jiska naam hai.

Inner query dish padhti hai aur un rows ko rakhti hai jinka price kam se kam 100 hai. dosa 120 pass karta hai. idli 40 fail hota hai aur costly mein kabhi nahi jaata. Outer query costly se name aur price padhti hai aur name se sort karti hai. Ek row wapas aati hai, dosa|120. Wahi rows SELECT name, price FROM dish WHERE price >= 100 se bhi aati. Naam isliye hai taaki reader step dekh sake. Jab inner query do baar use ho, naam dohrane se bhi bachata hai. Yeh script costly ko ek baar use karti hai.

Aap WITH ke bina subquery FROM mein rakh sakte ho. Us form ka naam nahi hota, ya naam sirf parentheses ke end pe hota hai. WITH naam pehle rakhta hai, jo padhne mein seedha hai. WHERE mein subquery ek value de sakti hai, jaise price >= (SELECT MAX(price) FROM dish). Yeh script woh nahi karti. Woh filtered set ko naam deti hai aur phir set padhti hai.

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

Input menu mein dosa 120 hai aur idli 40. CTE un rows ko rakhta hai jinka price kam se kam 100 hai.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
WITH costly AS (SELECT id, name, price FROM dish WHERE price >= 100)
SELECT name, price FROM costly ORDER BY name;
```

**Expected output**

```output
name|price
dosa|120
```

Statement ko WITH se padho, outer SELECT se nahi. costly define hota hai dish se id, name, aur price ke SELECT se, WHERE price >= 100 ke saath. dosa ki price 120 hai, isliye dosa set mein hai. idli ki price 40 hai, isliye idli nahi hai. Outer SELECT dish ko phir nahi dekhta. Woh costly dekhta hai. Woh name aur price print karta hai, name se ordered. Ek hi naam hai, isliye order kuch ulta nahi karta. Line dosa|120 hai. id CTE mein hai aur output mein nahi, kyunki outer list use nahi maangti.

Build isko naye SQLite database pe chalata hai. dish isliye hai kyunki yeh script use banati hai. costly sirf tab tak hai jab statement chal rahi ho. Agar doosri statement costly se SELECT kare, to SQLite kahega table gayab hai. Postgres bhi yahi kahega. MySQL 8 bhi yahi kahega. Naam woh table nahi hai jise aap migrate karo.

## Dry run

dosa 120 aur idli 40 insert karo. CTE kholo. dosa test karo: 120 >= 100, use rakho, id 1, name dosa, price 120 ke saath. idli test karo: 40 >= 100 false hai, use hatao. Named set mein ab ek row hai. Outer query us row ko padhti hai, name aur price leti hai, aur name se sort karti hai. Header name|price print karo aur line dosa|120. Output mein idli nahi hai. Output mein id nahi hai. Agar cut price >= 40 hota to dono dishes costly mein jaati aur ORDER BY name dosa phir idli print karta. Script ka cut 100 hai, isliye doosri line hai hi nahi.

## Common mistakes

- costly ko aisi table maan lena jo agli query tak rahe. Woh statement ke saath mar jaati hai.
- Output mein idli dhoondhna. 40 price >= 100 pe fail hua, isliye idli CTE mein gaya hi nahi.
- Outer WHERE edit karna aur bhool jaana ki filter CTE ke andar hai. Outer query mein WHERE nahi hai.
- Yeh expect karna ki MySQL 5.7 WITH chalayega. Woh nahi chala sakta. MySQL 8, Postgres, aur SQLite chala sakte hain.
- Woh column select karna jo CTE ne banaya hi nahi. Outer query id, name, aur price use kar sakti hai, kyunki wahi inner list hai. Jo column inner SELECT ne chhoda, use woh use nahi kar sakti.

## Summary

- **Inner query.** Subquery ek query ke andar query hai. Yeh price >= 100 rakhti hai.
- **Naam.** WITH costly us result ko statement ke baaki hisse ke liye naam deta hai.
- **Store nahi.** costly table nahi hai. idli 40 usme kabhi nahi jaata. dosa 120 jaata hai.
- **Outer read.** SELECT name, price FROM costly dosa|120 print karta hai aur dish ko phir nahi padhta.
- **Engines.** MySQL 8, Postgres, aur SQLite WITH maante hain. MySQL 5.7 nahi maanta. Build SQLite chalata hai.

Agle chapter mein har sale row rehti hai aur uske saath running total judta hai, city ko collapse kiye bina.

## Practice

1. Kaun si input row costly mein jaati hai, aur kaun nahi?

:::answer
dosa 120 jaata hai, kyunki 120 >= 100. idli 40 nahi jaata. Output ek line hai, dosa|120. id CTE ke andar hai aur print nahi hota.
:::

2. Statement ke baad costly ab bhi hai?

:::answer
Nahi. WITH result ko sirf us statement ke liye naam deta hai. Baad ki statement jo costly se select kare, fail hoti hai, SQLite pe, Postgres pe, aur MySQL 8 pe. CREATE TABLE use store karta. Yeh script woh nahi karti.
:::

3. Outer query asal mein kya padhti hai?

:::answer
Woh costly padhti hai, dish nahi. Filter pehle hi CTE ke andar chal chuka hai. Outer list name aur price hai, name se ordered. Isliye header name|price hai aur sirf line dosa|120 hai.
:::

4. Is script ko kaun se MySQL versions samajhte hain?

:::answer
MySQL 8 WITH samajhta hai. MySQL 5.7 nahi samajhta. Postgres aur SQLite samajhte hain. Build script ko SQLite pe chalata hai, isliye fence SQLite ka result hai.
:::

## Interview Q&A

:::qa
Subquery kya hai?
---
Subquery ek query ke andar query hai. Inner query rows banati hai ya ek value. Outer query us result ko use karti hai. Is chapter mein inner query WITH ke andar wala SELECT hai, aur woh un dishes ko rakhta hai jinka price kam se kam 100 hai.
:::

:::qa
CTE kya hai, aur woh table kyun nahi hai?
---
Common table expression us inner result ka named form hai, jo WITH se likha jaata hai. costly ek statement ke liye jeeti hai aur phir gayab ho jaati hai. Woh CREATE TABLE se nahi banti, aur agli statement use nahi dekh sakti. Naam step padhne ke liye hai, aur result ko do baar use karne ke liye bina inner text copy kiye.
:::

:::qa
Output mein dosa kyun hai aur idli kyun nahi?
---
CTE ka filter price >= 100 hai. dosa 120 hai, isliye rehta hai. idli 40 hai, isliye outer query se pehle hatt jaata hai. ORDER BY name ke paas sort karne ko ek hi row hai. Printed line dosa|120 hai.
:::

:::qa
WITH, FROM wali subquery se alag kaise hai?
---
Dono outer SELECT ko rows de sakte hain. FROM wali subquery logic ko parentheses mein chhupati hai. WITH naam pehle rakhta hai: costly AS (...), phir SELECT ... FROM costly. Is lesson mein rows same hain. Farq woh naam hai jo aap padhte ho.
:::

:::qa
WITH pe MySQL aur Postgres kahan alag hain?
---
Postgres ke paas WITH bahut pehle se hai, recursive WITH bhi. MySQL ne WITH MySQL 8 mein joda. MySQL 5.7 is script ko reject karta hai. SQLite ise accept karta hai, aur build wahi chalata hai. MySQL 5.7 server se yeh promise mat karo ki yeh statement parse hogi.
:::

:::qa
Outer query kaun se columns use kar sakti hai?
---
CTE id, name, aur price select karta hai, isliye costly pe woh teen naam hain. Outer query sirf name aur price maangti hai, isliye id fence mein nahi hai. Jo column inner SELECT ne list nahi kiya, woh costly pe nahi hai, chahe dish mein ho.
:::

## Problems

Ab yeh padho. Yeh Postgres, MySQL, aur SQLite pe WITH ke official pages hain.

1. [PostgreSQL WITH](https://www.postgresql.org/docs/current/queries-with.html)
2. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
3. [PostgreSQL subqueries](https://www.postgresql.org/docs/current/functions-subquery.html)
4. [MySQL WITH](https://dev.mysql.com/doc/refman/8.4/en/with.html)
5. [MySQL subqueries](https://dev.mysql.com/doc/refman/8.4/en/subqueries.html)
6. [SQLite WITH](https://www.sqlite.org/lang_with.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
