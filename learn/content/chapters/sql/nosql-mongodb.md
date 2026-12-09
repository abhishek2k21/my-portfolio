---
title: "NoSQL aur MongoDB"
slug: nosql-mongodb
section: sql
description: "Document ek JSON object hai. Build dosa ki SQL row chalati hai: id 1, price 120."
tags: ["sql","nosql","mongodb"]
code: none
---

## Why it matters

Har dish ka shape ek jaisa nahi hota. Ek dosa ke sizes hain. Ek thali ke andar kai items hain. Table mein har naye field ke liye column chahiye, ya bahut si NULL cells. Document woh fields ek object mein rakh leta hai. Asli job mein menu, profile, aur event log is sawal pe tikte hain: kya aap poora object ek saath padhte ho, ya tukde jodte ho. Interviewer poochta hai kab table rehni chahiye, aur kab document.

## Definition

NoSQL ka matlab yahan hai: data ko fixed columns ki ek table mein baandhna zaroori nahi. MongoDB ek document store hai. Document ek JSON object hai. Collection un documents ka set hai. Ek collection ke documents ke fields alag ho sakte hain. Ek document mein size ho sakta hai. Doosre mein size na ho.

Is CI run mein MongoDB server nahi hai. Jo query chalti hai woh unhi facts ki SQL row hai. Id 1, name dosa, price 120. Build yahi row check karti hai. Document ki kahani is row ke numbers se judi hai, taaki aap dono shapes ko ek hi dish pe dekh sako.

Document table nahi hai. Collection ko foreign key se majboor nahi kiya jaata. MongoDB galat id ko aapke rule se khud nahi rokta, jab tak aap application mein check na likho. Postgres aur MySQL foreign key rok sakte hain. Yahi ek bada farak hai.

Postgres JSON rakh sakta hai. `jsonb` binary form hai, aur uspe index ban sakta hai. MySQL ka JSON type bhi object rakh sakta hai. Dono phir bhi join aur constraint ke liye columns chahte hain. JSON column ek extra field ke liye theek hai. Poori table ki jagah tab lo jab aap tukdon pe filter aur join karte ho.

Document tab chuno jab aap id se poora object padhte ho, aur shape har row pe badalta hai. Jo hissa hamesha saath load hota hai, use document ke andar embed karo. Dosa ke sizes usi object mein reh sakte hain. City jo kai menus use karti hai, use reference rakho. City ka naam har document mein copy karoge, to ek rename kai documents ko chhod dega. Yahi normalization wala drift hai, ab object ke andar.

Table tab chuno jab aap price pe filter karte ho, city se join karte ho, aur price ek hi jagah rehni chahiye. Is course ki dosa row wahi tool hai. Document maujood hai, isliye row mat phenko. Sawal ke hisaab se store chuno.

Ek document ka write atomic hota hai. Poora object ek saath lagta hai, ya nahi lagta. Kai documents ka transaction MongoDB 4.0 ke baad maujood hai. Woh har chhoti likhai ka default mental model nahi hai. Postgres pe transfer ka chhota transaction aam hai. MongoDB pe pehle dekho kya ek document kaafi hai. Kaafi ho, to ek write atomic hai. Kai documents chahiye, to transaction alag tool hai, aur woh lambi lock ke saath aata hai.

Is build ki output SQL ki hai. `id|name|price` aur `1|dosa|120`. Mongo shell yahan nahi chalti. Aap document ko JSON ki tarah padh sakte ho: name dosa, price 120, aur shayad sizes ka array. SQL row sizes ka array ek column mein nahi rakhti, jab tak aap JSON column na jodo. Dono shapes sahi hain, alag sawal ke liye.

MySQL aur Postgres is chapter mein JSON rakh sakte hain, aur phir bhi schema maangte hain jab aap join chahte ho. MongoDB schema pehle se nahi maangta. Galat type application ko khud pakadna padta hai. Yahi leniency hai, aur yahi risk hai.

## Example

Brute force ek JSON file mein dosa likh deta hai aur har baar poori file scan karta hai. Better step har field ko column bana deta hai, chahe agla document naya field le aaye aur column khali pade. Optimal step sawal dekhta hai. Poora object id se chahiye, to document. Join aur constraint chahiye, to yeh SQL row. Build row chalati hai.

Yeh relational row usi dish ki hai jise document store karta.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120);
SELECT id, name, price FROM dish WHERE id = 1;
```

**Expected output**

```output
id|name|price
1|dosa|120
```

CREATE TABLE dish banata hai. id primary key hai. name aur price zaroori hain. INSERT ek row daalta hai, dosa 120. SELECT id 1 maangta hai. Output ek line hai. Yahi facts ek document mein `{ "name": "dosa", "price": 120 }` ho sakte hain. Is file mein woh JSON query nahi chalti, kyunki server nahi hai. SQL row check hoti hai.

Price 120 ek cell hai. Doosri city ke liye doosri row mat banao jisme 120 phir se ho, jab tak aapne normalization chapter na bhoola ho. Document mein bhi price ek jagah rakho. Sizes andar embed ho sakte hain, kyunki woh isi dosa ke hain. City ka naam, jo kai dishes share karti hai, alag se rakho.

Postgres `jsonb` mein yahi object rakh sakta hai, aur price ko alag column bhi rakh sakta hai taaki filter sasta ho. MySQL JSON type bhi object rakh sakta hai. Dono pe join chahiye to columns wapas aate hain. MongoDB collection bina un columns ke chal sakti hai. Aap decide karte ho ki constraint kitna zaroori hai.

## Dry run

SQL row: id 1, name dosa, price 120. SELECT sirf id 1 rakhta hai. Koi doosri row hai hi nahi. Output ek line hai. Pipe cells ke beech hai.

Wahi dish document ho to object ek saath aata hai. name aur price saath hain. sizes hon to woh array usi object mein hai. Alag query se size table join karne ki zaroorat nahi, kyunki aapne embed kiya. City badalni ho aur woh das documents mein copy ho, to das edits hain. Reference ek city document rakhta hai, aur menu uski id rakhta hai. Tab ek edit kaafi hai.

Postgres aur MySQL yeh SQL row bina JSON ke chala lete hain. JSON tab jodo jab extra field ka shape fixed na ho. MongoDB server is CI mein nahi hai, isliye pipe table SQLite ka result hai. Document wali baat is row ke facts se milao. 120 ek hi jagah.

## Common mistakes

- Document dekh kar SQL row phenk dena. Join aur constraint ab bhi table maangte hain. Dosa ki row us kaam ke liye hai.
- City ka naam har document mein copy kar dena. Rename ek document ko chhod deta hai. Reference ek jagah rakhta hai.
- MongoDB pe kai documents ki likhai ko hamesha ek chhote Postgres transaction jaisa samajhna. Ek document atomic hai. Kai documents ka transaction alag tool hai.
- Is build mein Mongo shell ka output dhoondhna. Server nahi hai. Jo check hota hai woh SQL row hai.

## Summary

- Document ek JSON object hai. Collection documents ka set hai. Fields har document pe same hone zaroori nahi.
- Is build ki checked row dosa hai, id 1, price 120. MongoDB server yahan nahi chalta.
- Jo hissa saath load hota hai, use embed karo. Jo kai documents share karein, use reference rakho.
- Postgres aur MySQL JSON rakh sakte hain, aur join ke liye columns maangte hain.
- Ek document ka write atomic hai. Kai documents ka transaction MongoDB mein alag tool hai.

Agla chapter Redis hai. Wahan key aur value memory mein rehte hain, aur table source rehti hai.

## Practice

1. Is script ki output line kya hai?

:::answer
id 1, name dosa, price 120. SELECT sirf id 1 rakhta hai. Yahi facts document mein ek JSON object ban sakte hain. CI Mongo shell nahi chalata.
:::

2. Sizes document ke andar kyun reh sakte hain, aur city kyun nahi?

:::answer
Sizes isi dosa ke saath load hote hain, isliye embed theek hai. City kai menus use karti hai. Naam copy karoge to ek rename kai documents chhod dega. City ko reference rakho.
:::

3. Postgres JSON rakhte hue bhi column kyun maangta hai?

:::answer
`jsonb` object rakh sakta hai. Join aur foreign key columns pe chalte hain. Filter sasta ho to price ko column bhi rakho. MySQL ka JSON type bhi object rakhta hai, aur join ke liye schema wapas chahta hai.
:::

## Interview Q&A

:::qa
Document aur row mein farak kya hai?
---
Row ke columns pehle se fix hain. Document ek JSON object hai, aur agle document mein naya field ho sakta hai. Is chapter ki row id 1, dosa, 120 hai. Wahi facts ek object mein aa sakte hain. Build row check karti hai, kyunki MongoDB server is CI mein nahi hai.
:::

:::qa
Collection foreign key kyun nahi thopati?
---
MongoDB galat id ko khud nahi rokta, jab tak application check na kare. Postgres aur MySQL InnoDB foreign key rok sakte hain. Yahi wajah hai ki join aur constraint wala sawal table pe rehta hai. Document us sawal ke liye kamzor hai jahan rule engine ke andar chahiye.
:::

:::qa
Embed aur reference kab chunte ho?
---
Jo hissa hamesha saath padha jaaye, use document ke andar rakho, jaise dosa ke sizes. Jo cheez kai documents share karein, jaise city, use id se point karo. Naam copy karoge to ek badlav kai jagah purana chhod dega. Normalization wahi drift table mein bhi dikhata hai.
:::

:::qa
MongoDB mein transaction kahan hai?
---
Ek document ka write atomic hai. Poora object lagta hai, ya nahi lagta. Kai documents ka transaction MongoDB 4.0 ke baad hai. Woh har chhoti likhai ka default nahi hai. Postgres pe do accounts ka transfer aam transaction hai. Pehle dekho kya ek document kaafi hai.
:::

:::qa
MySQL aur Postgres JSON ke saath kya karte hain?
---
Postgres `jsonb` rakhta hai aur uspe index ban sakta hai. MySQL JSON type object rakhta hai. Dono join aur constraint ke liye columns chahte hain. JSON extra field ke liye hai. Poori reporting table ki jagah tab lo jab aap tukdon pe sawal poochte ho.
:::

:::qa
Is course mein dosa ki row kyun bachi rehti hai?
---
Row price ko ek jagah rakhti hai aur join ko column deti hai. Document poora object id se laata hai. Dono sawal alag hain. Document maujood hai, isliye row phenkna galat faisla hai. Store sawal ke hisaab se chuno. Is build ka checked hisaab SQL row hai.
:::

## Problems

Yeh pages JSON aur table ke hain. MongoDB server is build mein nahi chalta, isliye links Postgres, MySQL, aur SQLite ke hain. Wahi engines JSON rakh sakte hain aur join bhi.

1. [PostgreSQL JSON types](https://www.postgresql.org/docs/current/datatype-json.html)
2. [PostgreSQL JSON functions](https://www.postgresql.org/docs/current/functions-json.html)
3. [MySQL JSON](https://dev.mysql.com/doc/refman/8.4/en/json.html)
4. [MySQL JSON functions](https://dev.mysql.com/doc/refman/8.4/en/json-functions.html)
5. [SQLite JSON](https://www.sqlite.org/json1.html)
6. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
