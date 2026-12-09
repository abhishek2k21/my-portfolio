---
title: "Views aur Procedures"
slug: views-stored-procedures
section: sql
description: "View ek saved SELECT hai. costly dosa 120 rakhta hai. idli 40 bahar rehti hai."
tags: ["sql","view","procedure"]
code: none
---

## Why it matters

Wahi filter baar baar likhte ho: price kam se kam 100. Har query mein WHERE dohraane se ek din koi 100 ko 80 likh deta hai. View us SELECT ko ek naam de deta hai. Asli job mein report, screen, aur doosri team isi naam se padhti hai, base table ke saare columns ke bina. Interviewer poochta hai ki view rows ki copy hai ya nahi, aur procedure MySQL aur Postgres pe same header kyun nahi hai.

## Definition

View ek saved SELECT hai. Woh rows ki doosri copy nahi hai. Aap view ka naam likhte ho, engine andar wala SELECT chala deta hai, aur abhi ki rows lautaata hai. Base table badlo, agla read naya number dikhata hai. View ne purani 120 ko freeze nahi kiya.

Is lesson ka view `costly` hai. Woh dish se name aur price leta hai, jahan price 100 ya usse zyada ho. Dosa 120 andar aata hai. Idli 40 bahar rehti hai, kyunki 40 chhota hai. Output ek line hai: dosa aur 120.

CREATE VIEW SQLite, Postgres, aur MySQL pe chalta hai. Syntax ka shape teenon pe milta-julta hai: CREATE VIEW name AS SELECT .... Padhna bhi milta hai: SELECT columns FROM view_name. View FROM clause mein table ki tarah baithta hai.

Stored procedure ek naam wala block hai jo engine ke andar chalta hai. Aap kai statements ek saath rakhte ho, aur app ek call karti hai. Is CI mein procedure nahi chalta. SQLite mein CREATE PROCEDURE nahi hai. Build sirf view wali script chalati hai.

MySQL procedure CREATE PROCEDURE se banta hai. Body BEGIN aur END ke beech hoti hai. Call ka shabd CALL hai. Argument IN, OUT, ya INOUT ho sakta hai. OUT argument call ke baad app ko value lautaata hai.

Postgres mein aam tarika CREATE FUNCTION hai. Language plpgsql hoti hai. Function ko SELECT ke andar call karte ho, jaise SELECT cheap_count(). Postgres 11 ke baad CREATE PROCEDURE bhi hai, aur uska call CALL hai. Header MySQL jaisa paste mat karo. BEGIN/END, delimiter, aur argument mode teeno jagah same nahi hain. MySQL procedure ko Postgres mein daal kar wahi pehli line expect mat karo.

View aur procedure ka farak seedha hai. View ek sawal hai. Procedure ek kaam hai, jisme kai writes ho sakte hain. View padhne se table nahi badalti, jab tak aap view pe UPDATE na chalao. Procedure table badal sakta hai.

Simple view, ek table se, bina GROUP BY ke, Postgres aur MySQL pe kabhi-kabhi updatable hota hai. `costly` pe WHERE hai. Aisi view mein INSERT karna galat row ko view se gayab kar sakta hai. Is course mein view se padho. Likho dish table pe. WITH CHECK OPTION kuch engines pe yeh rokta hai ki update row ko view se bahar na phenke. Yahan us clause ki zaroorat nahi, kyunki hum base table likhte hain.

Kaam pe view columns chhupata hai. Team ko name aur price chahiye. Cost wala column base table mein hai. Aap view pe SELECT dete ho, table pe nahi. Procedure tab kaam aata hai jab kai statements ek transaction mein hone chahiye, aur har app ko wahi order chahiye. Chhota filter view hai. Lamba kaam procedure ya function hai. Dono ko ek mat banao.

MySQL aur Postgres view pe agree karte hain. Procedure ke header pe nahi. SQLite view chalata hai aur procedure nahi. Is build ka checked hissa view hai.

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
