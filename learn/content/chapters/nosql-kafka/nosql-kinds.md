---
title: "NoSQL ke chaar roop"
slug: nosql-kinds
section: nosql-kafka
description: "Document, key-value, wide-column, aur graph alag sawal ke liye hain. Shape sawal se chuno."
tags: ["nosql", "document", "key-value", "graph"]
code: none
template: concept
---

## Why it matters

Har data tables aur joins ki ek hi shakal mein nahi baithta. Session ek key se milta hai. Menu ek record mein rehta hai. Dost ka rishta edges se chalta hai. Galat shape par aap poori list padhte ho. Sahi shape par wahi sawal seedha milta hai. Interviewer chaar naam aur ek galat sawal maangta hai. Asli job mein naya screen pehle shape choose karta hai, aur product ka naam uske baad aata hai.

## Definition

NoSQL ka matlab yeh hai ki har sawal table join nahi maangta. Chaar common shapes hain. English mein inhe document, key-value, wide-column, aur graph kehte hain. Document ek JSON record hai, jaise menu ka naam aur price ek saath. Key-value ek key se ek value hai, jaise session id se user id. Wide-column ek partition key ke neeche rows rakhta hai. Graph nodes aur edges hai.

Chhota example: menu `{ "name": "thali", "price": 180 }` ek document hai. `session:s1` se `user42` ek key-value hai. Dono ek shape nahi hain.

## How it works

### Document ek record hai

Document database collection rakhta hai. Collection documents ki list hai. Ek document fields aur arrays rakh sakta hai. Annapurna ka menu idli aur dosa ek hi document mein baith sakta hai, kyunki woh menu usi restaurant ka hai aur chhota hai. Aap `findOne` se poora record ek read mein laate ho. Join ki zaroorat tab nahi padti jab screen ko wahi ek record chahiye.

Document tab dukhta hai jab kai documents ek shared fact badalte hain. Shehar ka naam sau restaurants mein copy ho, to rename sau jagah likhna padta hai. Us shared fact ko alag collection mein rakho aur id se point karo. Yeh agle chapter ka sawal hai. Yahan itna hai ki document tab lo jab ek screen ek record padhti hai.

### Key-value ek slot hai

Key-value store ek key ko ek value se jodta hai. Session, cache, aur counter isi shape mein rehte hain. `GET session:s1` seedha `user42` laata hai. Aap beech ki fields nahi maangte. Value ek string ho sakti hai, aur us string ke andar aap khud structure rakh sakte ho. Store us structure ko nahi samajhta. Woh sirf bytes rakhta hai.

Key-value tab galat hai jab aap `city = Pune` se saari keys dhoondhna chahte ho. Store key se value tak jaata hai. Value ke andar search uska kaam nahi hai. Range, join, aur report doosri shape maangte hain. Aap har key padhoge, aur woh padhai session ke `GET` se lambi hai.

### Wide-column aur graph

Wide-column store partition key se node chunta hai, aur clustering columns us partition ki rows ko order karti hain. Time series aur bahut saare events yahan baithte hain. Join kamzor hota hai. Agar sawal kai tables ko jodna hai, yeh shape shuru se mushkil hai. Cassandra isi family ka product hai. Uska CQL agle chapters mein aayega. Yahan sirf shape yaad rakho.

Graph nodes aur edges rakhta hai. Sawal yeh hai ki kaun kis se juda hai. `MATCH (a)-[:ORDERED]->(b)` aisa sawal graph ki bhasha hai. Table mein yahi sawal kai joins ban jaata hai. Graph tab lo jab rishte hi data hain. Menu ki price ke liye graph mat kholo.

| | Document | Key-value | Wide-column | Graph |
| --- | --- | --- | --- | --- |
| Kya hai | JSON jaisa record | Ek key, ek value | Partition ki ordered rows | Nodes aur edges |
| Syntax | `findOne` | `GET key` | `SELECT` partition key se | `MATCH` edge |
| Kab use karo | Ek screen, ek record | Session, cache, counter | Bahut events, ek key | Rishte ka sawal |
| Speed ya memory | Ek read mein poora document | Ek key seedha | Ek partition seedha | Neighbours seedhe |
| Common pitfall | Shared fact copy kar dena | Value ke andar search | Join maangna | Menu ko graph bana dena |

Kaun sa chunoon? Jo sawal roz chalta hai, uski shape lo. Product ka naam us shape ke baad aata hai.

## Example

Neeche chaar shapes ke asal commands hain. Pehle socho kaun sa sawal kis command se seedha hota hai.

Document. `mongosh` mein ek restaurant aur uska menu.

```javascript
db.restaurants.insertOne({
  _id: "r1",
  name: "Annapurna",
  menu: [
    { name: "idli", price: 40 },
    { name: "dosa", price: 70 }
  ]
})
db.restaurants.findOne({ _id: "r1" }, { name: 1, menu: 1 })
```

Sample result:

```output
{
  _id: "r1",
  name: "Annapurna",
  menu: [
    { name: "idli", price: 40 },
    { name: "dosa", price: 70 }
  ]
}
```

Key-value. `redis-cli` session ko ek string mein rakhta hai.

```sh
SET session:s1 user42
GET session:s1
```

```output
OK
user42
```

Wide-column. Partition key `user_id` hai. Clustering `event_time` rows ko order karti hai.

```cql
CREATE TABLE lesson.events (
  user_id text,
  event_time timestamp,
  action text,
  PRIMARY KEY ((user_id), event_time)
);
```

Graph. Kaun si customer ne kaun sa order kiya.

```cypher
MATCH (c:Customer {id: "u1"})-[:PLACED]->(o:Order)
RETURN o.id
```

```output
o1
```

`findOne` poora menu ek read mein laata hai. `GET` sirf session ki value laata hai. CQL table ek partition ke events ke liye banti hai. `MATCH` rishte ko follow karti hai. Chaaron commands alag sawal poochti hain.

Khud try karo. Login session ko document collection mein kyun nahi rakhte, jabki menu ko rakhte hain?

:::answer
Session ek key se ek user id maangta hai. `GET session:s1` seedha hai. Menu ek screen par naam aur prices ek saath maangta hai, isliye document theek hai. Session ko document banaoge to aap ek key ke liye poora query language khol rahe ho.
:::

## Common mistakes

- Product ka naam pehle bolna aur shape baad mein sochna.
- Shared shehar ka naam har document mein copy kar dena.
- Key-value store se `city = Pune` dhoondhna.
- Events ki lambi list ko graph bana dena.
- Naye project par chaar databases ek saath khol dena.

## Summary

- **Chaar shapes.** Document, key-value, wide-column, aur graph alag sawal ke liye hain.
- **Document.** Ek screen ek JSON record padhti hai, jaise Annapurna ka menu.
- **Key-value.** `GET session:s1` seedha `user42` deta hai. Value ke andar search nahi hota.
- **Wide-column.** Partition key node chunti hai. Clustering us partition ki rows ko order karti hai.
- **Graph.** `MATCH` edges follow karti hai. Rishte ka sawal yahan seedha hai.

Agla chapter Document aur embed hai, jahan chhota menu document ke andar rahega aur shared city id se judi hogi.

## Practice

1. Ek login session aur ek restaurant menu hai. Dono ke liye kaun si shape loge, aur command kya hogi?

:::answer
Session key-value hai. `SET session:s1 user42` aur `GET session:s1`. Menu document hai. `insertOne` menu array ke saath, aur `findOne` us `_id` se. Session ko menu wale collection mein mat daalo.
:::

2. `city = Pune` wali saari keys key-value store se kyun nahi nikalni chahiye?

:::answer
Key-value store key se value tak jaata hai. Value ke andar city dhoondhna uska kaam nahi hai. Aap har key padhoge. Shehar se dhoondhna ho to document ya table lo, jahan city ek field ho aur index ho.
:::

## Interview Q&A

:::qa
NoSQL ka matlab kya hai?
---
Har sawal table join nahi maangta. Chaar common shapes hain: document, key-value, wide-column, aur graph. Aap pehle roz wala sawal bolte ho, phir shape, phir product ka naam. Ek hi database har sawal ke liye theek nahi hota.
:::

:::qa
Document aur key-value mein farak kya hai?
---
Document ek JSON record hai. `findOne` naam aur menu ek saath laata hai. Key-value ek key se ek value hai. `GET session:s1` user id laata hai. Key-value value ke andar search nahi karta. Document field se filter kar sakta hai.
:::

:::qa
Wide-column kab loge?
---
Jab bahut saare events ek key ke neeche hon aur aap unhe order mein padhna chahte ho. Partition key node chunti hai. Clustering rows ko order karti hai. Join kamzor hota hai, isliye kai tables wala sawal yahan mushkil hai.
:::

:::qa
Graph kab loge, aur kab nahi?
---
Jab sawal rishte ka ho, jaise kaun si customer ne kaun sa order kiya. MATCH edge follow karti hai. Menu ki price ke liye graph mat kholo. Woh ek document ya table ka sawal hai. Graph tab mehnga padta hai jab aap sirf ek record padhna chahte ho.
:::
