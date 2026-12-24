---
title: "NoSQL aur MongoDB"
slug: nosql-mongodb
section: sql
description: "Document ek JSON object hai. Build dosa ki SQL row chalati hai: id 1, price 120."
tags: ["sql","nosql","mongodb"]
code: none
---

## Why it matters

Har dish ka structure ek jaisa nahi hota—ek `dosa` ke alag sizes ho sakte hain, jabki ek `thali` mein kai items ki list hoti hai. Rigid table mein har naye field ke liye ya to naya column banana padta hai ya bahut saari empty cells chhodni padti hain, jabki ek document un saare fields ko ek hi object mein rakh leta hai. Real-world job mein menus, user profiles, aur event logs ek hi sawal par depend karte hain: kya aap poora object ek saath padhte hain, ya uske tukdon ko filter aur join karte hain? Interviews mein poochha jaata hai ki kab relational table use karni chahiye aur kab document store sahi rehta hai.

## Definition

Is chapter mein **NoSQL** ka matlab hai ki aapko har record ko fixed columns wali table mein baandhne ki zaroorat nahi hai. **MongoDB** ek document store hai jahan har **document** ek JSON object jaisa hota hai aur **collection** un documents ka group hoti hai—ek hi collection ke alag-alag documents mein alag fields ho sakte hain (ek mein `sizes` ho sakta hai, aur doosre mein nahi).

Kyunki is CI runner mein MongoDB server nahi hai, isliye executable query usi data ki SQL row (`id` 1, `name` `'dosa'`, `price` `120`) check karti hai, aur document wali kahani unhi numbers ko JSON par map karti hai.

Relational table ke ulta, MongoDB collection apne aap foreign keys enforce nahi karti—woh galat reference ID ko tab tak nahi rokegi jab tak aapka application code khud check na kare, jabki Postgres aur MySQL foreign key constraint se use rok sakte hain. Postgres (`jsonb`, jis par index bhi ban sakta hai) aur MySQL (`JSON`) dono flexible extra fields ke liye JSON store kar sakte hain, lekin filter aur join karne ke liye woh phir bhi regular columns maangte hain.

Document tab chunein jab aap aksar ID se poora object padhte hain aur har record ka shape alag ho sakta hai. Jo hissa hamesha saath load hota hai (jaise dosa ke sizes) use document ke andar embed karein, aur jo data kai documents share karte hain (jaise city ka naam) uske liye reference rakhein—kyunki har document mein city copy karne par wahi stale-data drift aata hai jo normalization mein dikha tha.

Relational table tab chunein jab aapko `price` par filter karna ho, `city` se join karna ho, aur `price` ko ek hi authoritative jagah rakhna ho. MongoDB mein ek document ka write atomic hota hai (poora object save hoga ya bilkul nahi); MongoDB 4.0 ke baad multi-document transactions bhi aaye hain, lekin woh heavy locking ke saath aate hain aur rozmarra ke chhote Postgres transactions se alag tool hain. Kyunki MongoDB pehle se schema enforce nahi karta, galat types ko pakadne ki zimmedari aapki application ki hoti hai—yahi iski flexibility bhi hai aur risk bhi.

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
