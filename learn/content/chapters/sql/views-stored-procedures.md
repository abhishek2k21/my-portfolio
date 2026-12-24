---
title: "Views aur Procedures"
slug: views-stored-procedures
section: sql
description: "View ek saved SELECT hai. costly dosa 120 rakhta hai. idli 40 bahar rehti hai."
tags: ["sql","view","procedure"]
code: none
---

## Why it matters

Har query mein wahi `price >= 100` filter baar-baar likhna galti ko dawat deta hai—kabhi na kabhi koi `100` ki jagah `80` likh hi dega. **View** us `SELECT` query ko ek reusable naam de deta hai. Real-world job mein reports, UI screens, aur doosri teams usi view ke naam se data padhti hain, bina base table ke saare columns dekhe; interviews mein poochha jaata hai ki kya view rows ki copy store karta hai aur MySQL aur Postgres mein stored procedure ka header alag kyun hota hai.

## Definition

**View** ek saved `SELECT` query hai, rows ki alag copy nahi. Jab bhi aap view ka naam query karte hain, engine uske andar ki `SELECT` chalata hai aur live rows wapas deta hai—isliye agar aap base table update karein, to agla read turant nayi value dikhayega na ki purani `120`.

Is lesson ka view `costly` `dish` table se `name` aur `price` leta hai jahan `price >= 100` ho. Isse `120` par `dosa` andar aata hai aur `40` par `idli` bahar rehti hai, aur output `dosa|120` aata hai. `CREATE VIEW` SQLite, Postgres, aur MySQL teeno mein ek hi tarah kaam karta hai (`CREATE VIEW name AS SELECT ...`), aur aap ise `FROM` clause mein bilkul ek table ki tarah use kar sakte hain.

**Stored procedure** database engine ke andar store kiya gaya SQL statements ka ek named block hai, jisse app ek hi call mein kai steps chala sakti hai. Kyunki SQLite mein `CREATE PROCEDURE` nahi hota, isliye CI build sirf view wali script chalata hai.

MySQL mein procedure `CREATE PROCEDURE` se banta hai, jiski body `BEGIN` aur `END` ke beech hoti hai, ise `CALL` se chalaya jaata hai, aur parameters `IN`, `OUT`, ya `INOUT` ho sakte hain (`OUT` caller ko value wapas bhejta hai). Postgres mein aam tarika `plpgsql` language ke saath `CREATE FUNCTION` likhna hai, jise `SELECT` ke andar `SELECT cheap_count()` ki tarah call karte hain—halanki Postgres 11 ke baad `CALL` ke saath `CREATE PROCEDURE` bhi available hai. Kyunki delimiters, `BEGIN/END`, aur parameter modes alag hote hain, aap MySQL ka procedure header seedha Postgres mein paste nahi kar sakte.

Dono ka farak seedha hai: view ek read-only sawal (saved `SELECT`) hai, jabki procedure ek kaam hai jo writes bhi kar sakta hai. Halanki bina `GROUP BY` wala simple single-table view kabhi-kabhi Postgres aur MySQL mein updatable hota hai, lekin `costly` jaise filtered view par `INSERT` karne se aisi row aa sakti hai jise view khud hi chhupa de (jab tak `WITH CHECK OPTION` na laga ho). Isliye hamesha view se sirf padhein aur writes seedhe base table par karein.

Production mein views ka use sensitive columns chhupane ke liye bhi hota hai—jaise aap `name` aur `price` wale view par `SELECT` permission de dein aur base table ke `cost` column ko chhupa dein. Stored procedures tab kaam aate hain jab kai writes ko ek hi transaction mein fix order se chalana ho. MySQL aur Postgres views par agree karte hain, procedure headers par nahi, aur SQLite sirf view chalata hai jise yeh build check karta hai.

## Example

Brute force sirf dosa yaad kar leta hai, bina WHERE ke. Better step har query mein `price >= 100` khud likhta hai. Optimal step us SELECT ko view `costly` bana deta hai, aur view se padhta hai. Filter ek jagah rehta hai. Build yahi script chalati hai.

Menu mein dosa 120 hai aur idli 40. View un rows ko rakhta hai jinka price kam se kam 100 hai.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
CREATE VIEW costly AS SELECT name, price FROM dish WHERE price >= 100;
SELECT name, price FROM costly;
```

**Expected output**

```output
name|price
dosa|120
```

CREATE TABLE dish banata hai. id primary key hai. name aur price khali nahi ho sakte. INSERT dosa 120 aur idli 40 daalta hai. CREATE VIEW costly andar ka SELECT save karta hai. SELECT name, price FROM costly us saved SELECT ko chalata hai. 120 shart paar karta hai. 40 fail hota hai. Output ek row hai.

View ne row copy nahi ki. dish ki price badlo, agla SELECT FROM costly naya number dikhayega. 120 ko 90 karo. costly khali ho jaayega, kyunki 90, 100 se chhota hai. Idli pehle se bahar thi.

Yeh script procedure nahi banati. SQLite us statement ko nahi jaanta. MySQL pe aap CREATE PROCEDURE likhoge aur CALL karoge. Postgres pe aap CREATE FUNCTION likhoge aur SELECT se call karoge. Dono views yahan same kaam karte hain: costly dosa rakhta hai.

## Dry run

Rows: id 1 dosa 120, id 2 idli 40. View ka WHERE `price >= 100` hai. 120 andar. 40 bahar. SELECT name aur price maangta hai, id nahi. Output header name|price hai. Ek line: dosa|120.

Ab dosa ki price 90 karo, view ko chhue bina. Agla read costly ka khali hai. View ne 120 store nahi kiya tha. Usne shart save ki thi. Idli ki 40 pehle bhi fail thi, ab bhi fail hai.

MySQL aur Postgres yeh CREATE VIEW chala lete hain. SQLite bhi, aur CI ka pipe table yahi hai. Procedure is file mein nahi hai, kyunki SQLite CREATE PROCEDURE pe error deta hai. Header ka farak docs mein hai: MySQL CALL, Postgres function SELECT ke saath.

## Common mistakes

- View ko rows ki copy samajhna. Price badalne pe purana dosa view mein atka rehta hai, yeh galat ummeed hai. Agla read naya price dekhta hai.
- MySQL ka CREATE PROCEDURE Postgres mein paste kar dena. Header, delimiter, aur call ka shabd same nahi hai.
- `costly` mein idli dhoondhna. 40 shart fail karta hai. View use chhupa deta hai.
- View pe INSERT karke sochna ki har row dish mein safe hai. WHERE wali view update ke liye kamzor jagah hai. Likho base table pe.

## Summary

- View ek saved SELECT hai. Woh rows ki doosri copy nahi hai. Padhte waqt SELECT chalta hai.
- `costly` price 100 ya usse zyada rakhta hai. Dosa 120 andar hai. Idli 40 bahar hai.
- CREATE VIEW SQLite, Postgres, aur MySQL pe chalta hai. Yahi hissa build check karti hai.
- Procedure kai statements ka naam hai. SQLite mein CREATE PROCEDURE nahi hai, isliye CI use nahi chalata.
- MySQL CALL use karta hai. Postgres aam taur pe function use karta hai, plpgsql ke saath. Header copy mat karo.

Agla chapter query optimization hai. Wahan plan batata hai ki lookup search hai ya scan.

## Practice

1. `costly` se kaun si row aati hai, aur idli kyun nahi?

:::answer
Dosa, price 120. Shart price >= 100 hai. Idli ki 40 is shart se chhoti hai, isliye view use nahi rakhta. Output ek line hai.
:::

2. Dosa ki price 90 kar do aur view ko mat chhedo. Agla read kya dikhata hai?

:::answer
costly khali hai. View ne 120 copy nahi kiya tha. Usne WHERE save kiya tha. 90 shart fail karta hai, isliye koi row nahi aati.
:::

3. Is build mein procedure kyun nahi chalta?

:::answer
CI SQLite hai. SQLite mein CREATE PROCEDURE nahi hai. Script sirf CREATE VIEW chalati hai. MySQL aur Postgres procedure alag header se banate hain, aur woh header is file mein nahi hai.
:::

4. View aur procedure mein kaun sa kaam kis ka hai?

:::answer
View ek sawal hai: costly rows kaun si hain. Procedure ek kaam hai, kai statements ke saath, jo table badal sakta hai. Chhota filter view mein rakho. Likhai dish table pe rakho.
:::

## Interview Q&A

:::qa
View copy hai ya saved SELECT?
---
View ek saved SELECT hai. Woh rows ki doosri copy nahi hai. SELECT FROM costly andar wala WHERE chala deta hai. dish ki price badlo, agla read naya number dikhata hai. Purani 120 view ke andar atki nahi rehti.
:::

:::qa
Is script ka output idli kyun chhodta hai?
---
View ki shart price >= 100 hai. Dosa 120 paas hai. Idli 40 fail hai. SELECT name aur price maangta hai, isliye id column output mein nahi aata. Ek line bachi: dosa aur 120.
:::

:::qa
MySQL aur Postgres procedure pe kahan alag hain?
---
MySQL CREATE PROCEDURE likhta hai, body BEGIN aur END ke beech, aur CALL se chalata hai. Postgres aam taur pe CREATE FUNCTION likhta hai, language plpgsql, aur SELECT se call karta hai. Postgres 11 ke baad procedure bhi hai. MySQL ka header Postgres mein paste mat karo.
:::

:::qa
SQLite is chapter mein kya chala sakta hai?
---
SQLite CREATE VIEW chala leta hai, isliye costly CI mein chalta hai. SQLite mein CREATE PROCEDURE nahi hai, isliye procedure wali line is build mein nahi hai. Pipe table dosa|120 SQLite ka result hai.
:::

:::qa
View pe INSERT kyun kamzor hai?
---
`costly` pe WHERE hai. Aisi row jo shart fail kare, view mein dikhti nahi, chahe dish mein aa gayi ho. Is course mein padho view se aur likho dish pe. WITH CHECK OPTION kuch engines pe row ko view se bahar jaane se rokta hai.
:::

:::qa
View se column kaise chhupta hai?
---
Base table mein extra column ho sakta hai. View sirf name aur price select karta hai. Doosri team ko view pe SELECT do, table pe nahi. Unhe woh extra column dikhta hi nahi. Filter bhi view ke andar ek jagah rehta hai.
:::

## Problems

Yeh pages view aur procedure ke official syntax hain. SQLite sirf view ka page hai, kyunki usme procedure nahi hai. MySQL aur Postgres ke headers alag hain. Dono ko saath padho.

1. [PostgreSQL CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)
2. [PostgreSQL CREATE FUNCTION](https://www.postgresql.org/docs/current/sql-createfunction.html)
3. [PostgreSQL PL/pgSQL](https://www.postgresql.org/docs/current/plpgsql.html)
4. [MySQL CREATE VIEW](https://dev.mysql.com/doc/refman/8.4/en/create-view.html)
5. [MySQL CREATE PROCEDURE](https://dev.mysql.com/doc/refman/8.4/en/create-procedure.html)
6. [SQLite CREATE VIEW](https://www.sqlite.org/lang_createview.html)
