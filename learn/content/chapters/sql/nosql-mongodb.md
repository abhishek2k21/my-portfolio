---
title: "NoSQL aur MongoDB"
slug: nosql-mongodb
section: sql
description: "Document ek JSON object hai. Build 5 dishes ko filter karke 2 SQL rows (dosa aur idli) chalati hai."
tags: ["sql","nosql","mongodb"]
code: none
---

## Why it matters

Har dish ka structure ek jaisa nahi hota—ek `dosa` ke alag sizes ho sakte hain, jabki ek `thali` mein kai items ki list hoti hai. Rigid table mein har naye field ke liye ya to naya column banana padta hai ya bahut saari empty cells chhodni padti hain, jabki ek document un saare fields ko ek hi object mein rakh leta hai. Real-world job mein menus, user profiles, aur event logs ek hi sawal par depend karte hain: kya aap poora object ek saath padhte hain, ya uske tukdon ko filter aur join karte hain? Interviews mein poochha jaata hai ki kab relational table use karni chahiye aur kab document store sahi rehta hai.

## Definition

Is chapter mein **NoSQL** ka matlab hai ki aapko har record ko fixed columns wali table mein baandhne ki zaroorat nahi hai. **MongoDB** ek document store hai jahan har **document** ek JSON object jaisa hota hai aur **collection** un documents ka group hoti hai—ek hi collection ke alag-alag documents mein alag fields ho sakte hain (ek mein `sizes` ho sakta hai, aur doosre mein nahi).

Kyunki is CI runner mein MongoDB server nahi hai, isliye executable query usi 5-dish data par SQLite filter (`id` 1 `dosa` 120 aur `id` 2 `idli` 80) check karti hai, aur document wali kahani unhi values ko JSON par map karti hai.

Relational table ke ulta, MongoDB collection apne aap foreign keys enforce nahi karti—woh galat reference ID ko tab tak nahi rokegi jab tak aapka application code khud check na kare, jabki Postgres aur MySQL foreign key constraint se use rok sakte hain. Postgres (`jsonb`, jis par index bhi ban sakta hai) aur MySQL (`JSON`) dono flexible extra fields ke liye JSON store kar sakte hain, lekin filter aur join karne ke liye woh phir bhi regular columns maangte hain.

Document tab chunein jab aap aksar ID se poora object padhte hain aur har record ka shape alag ho sakta hai. Jo hissa hamesha saath load hota hai (jaise dosa ke sizes) use document ke andar embed karein, aur jo data kai documents share karte hain (jaise city ka naam) uske liye reference rakhein—kyunki har document mein city copy karne par wahi stale-data drift aata hai jo normalization mein dikha tha.

Relational table tab chunein jab aapko `price` par filter karna ho, `city` se join karna ho, aur `price` ko ek hi authoritative jagah rakhna ho. MongoDB mein ek document ka write atomic hota hai (poora object save hoga ya bilkul nahi); MongoDB 4.0 ke baad multi-document transactions bhi aaye hain, lekin woh heavy locking ke saath aate hain aur rozmarra ke chhote Postgres transactions se alag tool hain. By default MongoDB schema-flexible hota hai, lekin agar aapko server par hi required fields aur types enforce karne hon to MongoDB **`$jsonSchema` validation** (`validator: { $jsonSchema: ... }`) support karta hai—matlab validation sirf application ke bharose nahi rehta, aap collection par bhi rules laga sakte hain.

Core MongoDB (`mongosh`) operations ek menu-card box ki tarah kaam karte hain: `insertOne(...)` ek naya card daalta hai, `find({ ... })` matching cards nikaalta hai, `updateOne({ ... }, { $set: { ... } })` ek card badalta hai, `createIndex({ category: 1, price: 1 })` bina poori collection scan kiye (`COLLSCAN`) tez lookup deta hai, aur **aggregation pipeline** (`aggregate([ { $match }, { $group }, { $sort } ])`) ek assembly line ki tarah documents ko stage-by-stage filter aur summarize karti hai.

## Example

Sahi store chunnane ka matlab hai workload dekhna: poora object ID se chahiye to document, aur join ya strict foreign-key constraint chahiye to relational table. Neeche 5 dishes (`dosa`, `idli`, `vada`, `thali`, `upma`) par 4 worked examples hain: pehla SQLite par aur agle teen MongoDB (`mongosh`) par.

**Example 1 (SQLite — 5-row `dish` table):**

| id | name | category | price |
| --- | --- | --- | --- |
| 1 | dosa | south | 120 |
| 2 | idli | south | 80 |
| 3 | vada | snack | 60 |
| 4 | thali | meal | 220 |
| 5 | upma | south | 70 |

```sql
-- Dialect: SQLite
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1,'dosa','south',120),(2,'idli','south',80),(3,'vada','snack',60),(4,'thali','meal',220),(5,'upma','south',70);
SELECT id, name, price FROM dish WHERE category = 'south' AND price >= 80 ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|80
```

**Example 2 (MongoDB `mongosh` — Server-side `$jsonSchema` validation & index, inserts se pehle):**

```javascript
// Engine: MongoDB (mongosh)
// Inserts se pehle createCollection chalayein taaki NamespaceExists na aaye
db.createCollection("dishes", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "price"],
      properties: { price: { bsonType: ["int", "double"], minimum: 1 } }
    }
  }
});
db.dishes.createIndex({ category: 1, price: 1 });
```

Inserts se pehle `$jsonSchema` ke saath `createCollection` chalane par `NamespaceExists` error nahi aata; `bsonType: ["int", "double"]` rakhne se `mongosh` ke numeric literals (jo default se `double` hote hain) aur `NumberInt` dono pass ho jaate hain, jabki string ya `0` reject ho jaata hai. Compound index `category` + `price` queries ko `COLLSCAN` se bachata hai.

**Example 3 (MongoDB `mongosh` — `insertOne`, `insertMany`, `find`, `updateOne` on 5 documents):**

```javascript
// Engine: MongoDB (mongosh)
db.dishes.insertOne({ _id: 1, name: "dosa", category: "south", price: 120, sizes: ["regular", "masala"] });
db.dishes.insertMany([
  { _id: 2, name: "idli", category: "south", price: 80 },
  { _id: 3, name: "vada", category: "snack", price: 60 },
  { _id: 4, name: "thali", category: "meal", price: 220 },
  { _id: 5, name: "upma", category: "south", price: 70 }
]);
db.dishes.find({ category: "south", price: { $gte: 80 } }, { name: 1, price: 1 });
db.dishes.updateOne({ _id: 3 }, { $set: { price: 65 } });
```

```output
{ "_id": 1, "name": "dosa", "price": 120 }
{ "_id": 2, "name": "idli", "price": 80 }
```

**Example 4 (MongoDB `mongosh` — Aggregation pipeline on the 5 dishes):**

```javascript
// Engine: MongoDB (mongosh)
db.dishes.aggregate([
  { $match: { price: { $gte: 70 } } },
  { $group: { _id: "$category", totalDishes: { $sum: 1 }, avgPrice: { $avg: "$price" } } },
  { $sort: { avgPrice: -1 } }
]);
```

```output
{ "_id": "meal", "totalDishes": 1, "avgPrice": 220 }
{ "_id": "south", "totalDishes": 3, "avgPrice": 90 }
```

Price 120 ek cell hai. Doosri city ke liye doosri row mat banao jisme 120 phir se ho, jab tak aapne normalization chapter na bhoola ho. Document mein bhi price ek jagah rakho. Sizes andar embed ho sakte hain, kyunki woh isi dosa ke hain. City ka naam, jo kai dishes share karti hai, alag se rakho.

Postgres `jsonb` mein yahi object rakh sakta hai, aur price ko alag column bhi rakh sakta hai taaki filter sasta ho. MySQL JSON type bhi object rakh sakta hai. Dono pe join chahiye to columns wapas aate hain. MongoDB collection bina un columns ke chal sakti hai. Aap decide karte ho ki constraint kitna zaroori hai.

## Dry run

`dish` table mein 5 rows hain (`dosa`, `idli`, `vada`, `thali`, `upma`). `SELECT` `category = 'south'` aur `price >= 80` filter karta hai, jisse 2 rows aati hain: `1|dosa|120` aur `2|idli|80` (`upma` ka price `70` hai, `vada` `snack` hai, aur `thali` `meal` hai). Cells ke beech pipe hai.

MongoDB mein Example 2 collection ko `$jsonSchema` validator (`["int", "double"]`) aur compound index ke saath banata hai, Example 3 paanchon documents insert karta hai (`dosa` ke liye `insertOne` aur baaki 4 ke liye `insertMany`), isliye `find` wahi 2 matching documents (`dosa` aur `idli`) lautaata hai. Example 4 mein `$match` (`price >= 70`) `thali` (`220`) aur 3 `south` dishes (`120`, `80`, `70`) rakhta hai, jisse `south` ka `avgPrice` `90` aata hai.

Agar city ka naam badalna ho aur woh das documents mein copy ho, to das edits karne padenge. Reference ek city document rakhta hai, aur har menu item uski id rakhta hai, isliye ek edit kaafi hai. MongoDB server is CI mein nahi hai, isliye pipe table verified SQLite result hai.

## Common mistakes

- Document dekh kar SQL row phenk dena. Join aur constraint ab bhi table maangte hain. Dosa ki row us kaam ke liye hai.
- City ka naam har document mein copy kar dena. Rename ek document ko chhod deta hai. Reference ek jagah rakhta hai.
- MongoDB pe kai documents ki likhai ko hamesha ek chhote Postgres transaction jaisa samajhna. Ek document atomic hai. Kai documents ka transaction alag tool hai.
- Documents ya index banne ke baad `db.createCollection("dishes", ...)` chalana—isse `NamespaceExists` error aata hai (`createCollection` pehle chalayein, ya `collMod` use karein).

## Summary

- Document ek JSON object hai. Collection documents ka set hai. Fields har document pe same hone zaroori nahi.
- Is build ki checked SQLite query 5 dishes ko filter karke 2 rows (`1|dosa|120` aur `2|idli|80`) lautaati hai.
- Jo hissa saath load hota hai, use embed karo. Jo kai documents share karein, use reference rakho.
- Postgres aur MySQL JSON rakh sakte hain, aur join ke liye columns maangte hain.
- Ek document ka write atomic hai. Kai documents ka transaction MongoDB mein alag tool hai.

## Practice

1. Example 1 ki output lines kya hain?

:::answer
Do rows: `1|dosa|120` aur `2|idli|80`. Paanch dishes mein se sirf `dosa` aur `idli` ke paas `category = 'south'` aur `price >= 80` hai. `upma` `south` hai par uska price `70` hai.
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
MongoDB mein schema validation, indexes, aur aggregation pipeline kaise kaam karte hain?
---
MongoDB server-side `$jsonSchema` validation support karta hai taaki required fields aur types DB par hi check hon. `createIndex({ category: 1, price: 1 })` queries ko full collection scan (`COLLSCAN`) se bachata hai, aur `aggregate([$match, $group, $sort])` documents ko stage-by-stage summarize karta hai.
:::

:::qa
Is course mein dosa ki row kyun bachi rehti hai?
---
Row price ko ek jagah rakhti hai aur join ko column deti hai. Document poora object id se laata hai. Dono sawal alag hain. Document maujood hai, isliye row phenkna galat faisla hai. Store sawal ke hisaab se chuno. Is build ka checked hisaab SQL row hai.
:::

### Interview me ye bolo:

- "MongoDB mein har document ek JSON-like object hota hai aur ek collection mein alag-alag shapes reh sakte hain, par foreign keys engine enforce nahi karta—joins aur strict constraints ke liye relational tables behtar hain."
- "Jo data hamesha object ke saath load hota hai (jaise dosa ke `sizes`) use embed karein, aur jo kai documents share karte hain (jaise `city`) use reference rakhein."
- "Server-side rules ke liye inserts se pehle `createCollection` mein `$jsonSchema` lagayein (aur `mongosh` numeric literals ke liye `bsonType: [\"int\", \"double\"]` allow karein), saath hi queries ko `COLLSCAN` se bachane ke liye compound indexes banayein."

## Problems

Yeh pages JSON aur table ke hain. MongoDB server is build mein nahi chalta, isliye links Postgres, MySQL, aur SQLite ke hain. Wahi engines JSON rakh sakte hain aur join bhi.

1. [PostgreSQL JSON types](https://www.postgresql.org/docs/current/datatype-json.html)
2. [PostgreSQL JSON functions](https://www.postgresql.org/docs/current/functions-json.html)
3. [MySQL JSON](https://dev.mysql.com/doc/refman/8.4/en/json.html)
4. [MySQL JSON functions](https://dev.mysql.com/doc/refman/8.4/en/json-functions.html)
5. [SQLite JSON](https://www.sqlite.org/json1.html)
6. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
