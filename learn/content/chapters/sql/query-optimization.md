---
title: "Query Optimization"
slug: query-optimization
section: sql
description: "Id 1 ka plan SEARCH hai, integer primary key se. SELECT * plan nahi hai."
tags: ["sql","explain","index"]
code: none
---

## Why it matters

Query sahi rows laati hai, phir bhi slow ho sakti hai. Do rows pe farak chhupa rehta hai. Lakh rows pe wahi plan screen ko atka deta hai. Plan pehle padho, phir query badlo. Asli job mein slow report ka pehla kaam EXPLAIN hai, naya index andha jodna nahi. Interviewer poochta hai ki primary key lookup scan kyun nahi hai, aur SELECT * mehnga kyun padta hai.

## Definition

Query optimization ka matlab hai engine kam kaam mein sahi rows tak pahunche. Sahi result alag sawal hai. Tez result is chapter ka sawal hai. Plan woh line hai jo batati hai engine kis raaste jayega.

Is script ka plan integer primary key se search karta hai. Table mein dosa id 1 hai aur idli id 2 hai. Query id 1 ka name maangti hai. SQLite ki line hai: SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). SEARCH ka matlab seedha id 1 ki row hai. Engine pehle idli nahi padhta.

SQLite mein INTEGER PRIMARY KEY rowid hota hai. Rowid table ke andar row ka pata hai. Lookup us pate pe jaata hai. Poori table ki sair nahi hoti.

name pe filter, bina index ke, scan hota hai. Plan mein SCAN dish likha aata. Engine har row ka name dekhta hai, jab tak dosa na mil jaaye. Do rows pe yeh sasta hai. Lakh rows pe yeh har request pe poori table padhta hai. Is file mein woh scan wali query nahi hai. Jo query hai, woh id pe hai, isliye plan SEARCH hai.

SELECT * har column kheenchta hai, chahe caller ko sirf name chahiye. Result sahi reh sakta hai. Cost badh jaati hai, kyunki extra columns disk se aate hain aur network pe jaate hain. Yeh correctness ki bug nahi hai. Yeh mehnga plan hai. Jo column chahiye, wahi SELECT mein likho.

Index ek ordered side structure hai jo rows ki taraf point karta hai. Primary key pehle se index hai. Isliye id = 1 search hai. Naya index tab jodo jab aap query ka naam le sako: kaun sa WHERE, kaun sa column. Bina query ke index INSERT aur UPDATE ko bhaari karta hai, kyunki har write index ko bhi badalta hai.

Column ke upar function index ko rok sakta hai. lower(name) = 'dosa' plain name index ko chhod sakta hai, kyunki stored name aur lower(name) alag expression hain. Planner expression pe index tab use karta hai jab index usi expression pe bana ho.

Chhoti table pe planner scan chun sakta hai, kyunki do rows padhna index se sasta ho sakta hai. Is table mein do rows hain, phir bhi SQLite integer primary key pe SEARCH dikhata hai. Output yahi kehta hai. Feeling se plan mat badlo. Plan ki line padho.

Statistics planner ko row count batati hain. Purani statistics galat raasta chunwa sakti hain. SQL ka ANALYZE command statistics taaza karta hai. EXPLAIN ANALYZE alag cheez hai: woh query chalata hai aur asli time likhta hai. Dono shabd milte-julte hain. Kaam alag hai. Is chapter ki CI line time nahi likhti. Woh sirf raasta likhti hai.

Postgres EXPLAIN aur MySQL EXPLAIN is ek SQLite line se zyada columns print karte hain. Postgres Index Scan aur Seq Scan kehta hai. MySQL type ke andar const ya ref likhta hai, aur full scan ko ALL kehta hai. Shabd alag hain. Faisla wahi hai: primary-key lookup search hai, har row ki sair nahi. Postgres EXPLAIN ANALYZE query chala kar time jodta hai. MySQL 8 mein bhi EXPLAIN ANALYZE hai. CI wala plan SQLite ka hai, bina time ke.

MySQL aur Postgres dono planner rakhte hain. Dono ko index ka faida tab milta hai jab WHERE us column pe ho. Dono pe SELECT * extra columns kheenchta hai. Farak report ke columns ka hai, idea ka nahi.

## Example

Brute force maan leta hai ki engine dosa aur idli dono padhta hai, kyunki dono table mein hain. Better step andaaza lagata hai ki id tez hai, kyunki woh primary key hai, aur plan dekhe bina ruk jaata hai. Optimal step EXPLAIN QUERY PLAN padhta hai. Line SEARCH kehti hai. Andaza ab proof hai. Build yahi script chalati hai.

Table mein dosa aur idli hain. Query id 1 ka name maangti hai.

| id | name |
| --- | --- |
| 1 | dosa |
| 2 | idli |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO dish VALUES (1, 'dosa'), (2, 'idli');
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 1;
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)
```

CREATE TABLE dish banata hai. id integer primary key hai. INSERT dosa ko 1 deta hai aur idli ko 2. EXPLAIN QUERY PLAN query ko chalaye bina raasta likhta hai. Is build mein output ki pehli line plan hai, phir detail. Detail kehti hai SEARCH, INTEGER PRIMARY KEY, rowid. Id 1 ka pata seedha hai. Id 2 ki row is lookup ka hissa nahi hai.

Agar WHERE name = 'dosa' hota, aur name pe index na hota, to detail SCAN hoti. Woh script yahan nahi hai. Is script ka WHERE id = 1 hai, isliye SEARCH hai. SELECT name hai, star nahi. Caller ko name chahiye, price nahi. Plan correctness nahi badalta. Woh kaam ka raasta dikhata hai.

Postgres pe yahi sawal EXPLAIN se poocho. MySQL pe bhi EXPLAIN. Unki table lambi hogi. Raasta dhoondo: index se id, ya poori table. SQLite ki chhoti line wahi faisla ek row mein deti hai.

## Dry run

Input do rows hai. Id 1 dosa. Id 2 idli. Query name maangti hai jahan id 1 ho. Planner primary key dekhta hai. Key integer hai, isliye rowid pata hai. Plan SEARCH likhta hai. Engine id 2 pe rukta nahi. Output mein dosa ka naam is EXPLAIN se nahi aata. EXPLAIN rows nahi lautaata. Woh raasta lautaata hai. Rows chahiye hon to EXPLAIN hata kar SELECT name chalao. Tab ek line aayegi: dosa.

Name pe bina index ke plan SCAN hota. Har row ka name compare hota. Do rows pe farak chhota hai. Wahi SCAN jab table badi ho, har request pe mehnga hai. SELECT * us scan pe aur columns jod deta hai. Id wala SEARCH un columns ko chhod sakta hai jo SELECT mein nahi hain.

Postgres isi lookup ko Index Scan keh sakta hai. MySQL ise const ya ref keh sakta hai. MySQL ka ALL poori table hai. SQLite ka SCAN bhi poori table hai. Teeno mein primary key wala id search hai. CI ki line SEARCH dish USING INTEGER PRIMARY KEY hai. Us line ko yaad rakho, time ke bina.

## Common mistakes

- Plan dekhe bina index jod dena. Aap query ka naam nahi le paate, aur har INSERT bhaari ho jaata hai.
- SELECT * ko correctness ka sawal samajhna. Rows sahi ho sakti hain. Extra columns cost hain.
- EXPLAIN ANALYZE aur ANALYZE ko ek command maan lena. ANALYZE statistics taaza karta hai. EXPLAIN ANALYZE query chala kar time likhta hai.
- lower(name) likh kar sochna ki name ka index ab bhi lagega. Expression alag hai. Index usi expression pe chahiye.

## Summary

- Is plan ki line SEARCH hai, integer primary key se. Id 1 seedha milta hai. Id 2 pehli row nahi banta.
- Bina index ke name filter SCAN hota hai. Engine har row ka name dekhta hai.
- SELECT * extra columns kheenchta hai jab caller ko name chahiye. Yeh cost hai, galat row nahi.
- Postgres aur MySQL EXPLAIN lambi report dete hain. Faisla wahi hai: search, ya poori table.
- ANALYZE statistics taaza karta hai. EXPLAIN ANALYZE time napta hai. Dono alag commands hain.

Agla chapter college office ka project hai. Wahan join, group, aur window ek saath chalte hain.

## Practice

1. Is script ki plan line kya kehti hai?

:::answer
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). Engine id 1 ki row seedha dhoondta hai. Woh pehle idli nahi padhta. Output ki pehli line plan hai.
:::

2. WHERE name = 'dosa' bina index ke plan kyun badlega?

:::answer
name pe index nahi hai, isliye planner SCAN chunta hai. Har row ka name compare hota hai. id wala WHERE primary key use karta hai, isliye uski line SEARCH rehti hai.
:::

3. SELECT * is query ko galat kyun nahi karta, phir bhi kyun hataate ho?

:::answer
Star sahi rows laa sakta hai. Woh har column kheenchta hai, chahe caller ko sirf name chahiye. Extra bytes disk aur network pe jaate hain. Jo column chahiye, wahi likho.
:::

4. ANALYZE aur EXPLAIN ANALYZE mein farak kya hai?

:::answer
ANALYZE statistics ko taaza karta hai, taaki planner row count jaane. EXPLAIN ANALYZE query chalata hai aur asli time likhta hai. Is chapter ki CI line SQLite ka plan hai, bina time ke.
:::

## Interview Q&A

:::qa
Primary key lookup scan kyun nahi hai?
---
Id integer primary key hai. SQLite use rowid maanta hai. Plan SEARCH likhta hai, poori table ki sair nahi. Id 1 ka pata seedha hai. Id 2 is lookup mein padhi nahi jaati. Do rows pe bhi output yahi SEARCH line hai.
:::

:::qa
SELECT * ko bug kyun nahi kehte?
---
Result ki rows sahi ho sakti hain. Bug tab hota jab galat row aaye. Star extra columns laata hai. Disk aur network zyada kaam karte hain. Caller ko name chahiye tha. SELECT name wohi kaam kam bytes mein karta hai.
:::

:::qa
Index har column pe kyun nahi jodte?
---
Index padhai tez kar sakta hai, jab WHERE us column pe ho. Har INSERT aur UPDATE index ko bhi likhta hai. Bina query ke index likhai ko bhaari karta hai. Pehle query ka naam lo, phir index.
:::

:::qa
MySQL aur Postgres is plan ko kaise likhte hain?
---
Dono EXPLAIN chalate hain, aur SQLite se zyada columns print karte hain. Postgres Index Scan ya Seq Scan kehta hai. MySQL const, ref, ya ALL kehta hai. ALL aur Seq Scan poori table hain. Primary key wala id teeno mein search hai.
:::

:::qa
Function column pe index kyun chhod deta hai?
---
lower(name) = 'dosa' stored name se alag expression hai. Plain index name pe bana tha, expression pe nahi. Planner use chhod sakta hai aur scan chun sakta hai. Index tab lagta hai jab woh usi expression pe ho.
:::

:::qa
Chhoti table pe plan padhna kyun zaroori hai?
---
Do rows pe scan aur search dono saste hain. Aap feeling se SCAN maan sakte ho. Is script ki line SEARCH hai. Badi table pe wahi feeling mehengi padti hai. Plan ki line chhoti table pe bhi padho, taaki aadat sahi ho.
:::

## Problems

Yeh pages EXPLAIN aur index ke hain. SQLite ki line is chapter ka checked plan hai. Postgres aur MySQL apni lambi report in pages pe samjhate hain.

1. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
2. [PostgreSQL indexes](https://www.postgresql.org/docs/current/indexes.html)
3. [MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
4. [MySQL index optimization](https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html)
5. [SQLite query plan](https://www.sqlite.org/eqp.html)
6. [SQLite query planner](https://www.sqlite.org/queryplanner.html)
