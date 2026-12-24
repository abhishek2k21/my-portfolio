---
title: "Filter aur projection"
slug: mongodb-queries
section: nosql-kafka
description: "Filter kaun se documents laata hai. Projection kaun se fields laata hai. Index us filter ko seedha karta hai."
tags: ["mongodb", "filter", "projection", "index"]
code: none
template: concept
---

## Why it matters

Maan lijiye collection mein sau orders hain aur screen ko sirf `Pune` ke orders chahiye, aur unmein se bhi sirf `name` aur `price`. Poora document bhejne par chef ka naam aur spice jaisi faltu details client tak chali jaati hain, galat filter se total galat banta hai, aur bina index ke query har document ko scan karti hai. Interviews mein filter, projection, aur `explain` ke baare mein poocha jaata hai, aur asli kaam mein har list screen isi `find` pattern par chalti hai.

## Definition

*Filter* woh query object hai jo batata hai ki kaun se documents chahiye, jabki *projection* yeh tay karta hai ki un documents ke kaun se fields laane hain. Jaise `{ city: "Pune" }` ek filter hai aur `{ name: 1, price: 1, _id: 0 }` ek projection hai. *Index* kisi field par bani ek ordered list hoti hai taaki filter ko poori collection scan na karni pade.

Chhote example se samjhein: Pune ke orders mein sirf `name` aur `price` wapas aate hain, jabki `chef` aur `_id` (kyunki projection ne `_id: 0` kiya hai) nahi aate.

## How it works

### Filter pehle kaam karta hai

`find` ka pehla argument filter hota hai: `{ city: "Pune" }` sirf wahi documents laata hai jahan `city` bilkul `"Pune"` ho, isliye Kabir ka Delhi order bahar rehta hai aur Asha ke orders wapas aate hain. Filter ko hamesha structured object ke roop mein pass karein, user string ko query text mein jodne ki galti na karein taaki driver `"Pune"` ko sirf ek value maane.

`find` ka doosra argument projection hota hai, jahan `1` field ko rakhta hai aur `0` use hata deta hai. Kyunki `_id` default mein aata hai, jab client ko ID nahi chahiye ho to `_id: 0` likhna padta hai—isse `name` aur `price` aate hain aur `chef` ya `spice` network par nahi jaate.

### Index aur explain

`createIndex({ city: 1 })` `city` field par ascending index banata hai. Bina index ke `find` poori collection scan (`COLLSCAN`) karta hai, matlab har document padhta hai. Index ke saath query plan (`IXSCAN`) seedha matching documents par jaata hai, aur `explain("executionStats")` mein `totalDocsExamined` dikhata hai ki poori collection ke bajay sirf Pune ke documents padhe gaye.

Dhyan rakhein ki `explain` us query ka execution plan dikhata hai na ki live production traffic, aur interview mein `IXSCAN` aur `COLLSCAN` ka farak samjhana aksar kaafi hota hai.

### Aggregate tab jab total chahiye

`aggregate` ek multi-stage pipeline chalata hai: pehla stage `$match` documents ko filter karta hai aur `$group` total nikalta hai—Pune ke `40` aur `70` wale rows ka `$sum` `110` (ya alag dataset par 250) aata hai, jahan `_id: "$city"` grouping key hoti hai. `find` projection se fields chhaant-ta hai, jabki `aggregate` hisaab-kitaab karta hai.

| | Filter | Projection | Index |
| --- | --- | --- | --- |
| Kya hai | Kaun se documents | Kaun se fields | Filter ki seedhi list |
| Syntax | `{ city: "Pune" }` | `{ name: 1, price: 1, _id: 0 }` | `createIndex({ city: 1 })` |
| Kab use karo | List ko kaatna ho | Client ko kam fields chahiye | Wahi filter roz chale |
| Speed ya memory | Kam documents | Kam bytes | Kam padhai |
| Common pitfall | String jodna | `_id` bhool kar chhod dena | Bin index COLLSCAN |

Kaun sa chunein? Filter se documents chhaantein, projection se fields kam karein, aur roz chalne wale filter par index lagayein.

Roz ki list screen yahi teen kaam karti hai: pehle `city` filter taaki Delhi bahar rahe, phir projection taaki `chef` jaisa internal field JSON mein na jaaye, aur phir index taaki sau documents mein se sirf matching Pune rows padhi jaayein. Har release se pehle `explain("executionStats")` chalayein—agar `COLLSCAN` dikhe to index missing hai ya filter uska use nahi kar raha. `aggregate` pipeline mein bhi `$match` ko sabse pehle rakhein taaki use index ka fayda mile; `$group` ko aage rakhne par index kaam nahi karta. Saath hi tests mein sirf status code nahi balki expected keys ki list lock karein taaki koi extra debug ya sensitive field galti se client tak na pahunche. Agar aap `city` ke saath `price` par sort bhi karte hain, to `{ city: 1, price: 1 }` jaisa compound index filter aur sort dono ko ek saath fast kar deta hai aur alag in-memory sort se bachata hai.

## Example

Pehle socho: chef client tak jaayega ya nahi.

```javascript
db.orders.insertMany([
  { name: "idli", price: 40, city: "Pune", chef: "Asha" },
  { name: "dosa", price: 70, city: "Pune", chef: "Asha" },
  { name: "meals", price: 120, city: "Delhi", chef: "Kabir" }
])
db.orders.find(
  { city: "Pune" },
  { name: 1, price: 1, _id: 0 }
)
```

Sample:

```output
[
  { name: "idli", price: 40 },
  { name: "dosa", price: 70 }
]
```

Index aur plan.

```javascript
db.orders.createIndex({ city: 1 })
db.orders.find({ city: "Pune" }).explain("executionStats")
```

Total alag pipeline se aata hai.

```javascript
db.orders.aggregate([
  { $match: { city: "Pune" } },
  { $group: { _id: "$city", total: { $sum: "$price" } } }
])
```

```output
[ { _id: "Pune", total: 110 } ]
```

Find sirf Pune laata hai. Delhi ka meals nahi aata. Projection chef ko hata deti hai. Aggregate 40 aur 70 ka sum 110 dikhata hai. Pehle wale chapter ka 250 ek doosri list thi. Yahan inserted rows 40 aur 70 hain, isliye total 110 hai.

Khud try karo. `{ city: "Pune" }` hata do aur projection wahi rakho. Client ko kya milta hai?

:::answer
Teeno documents, sirf name aur price ke saath. Delhi ka meals bhi aa jaata hai, kyunki filter nahi raha. Projection chef ko phir bhi hataati hai. Filter aur projection alag kaam hain.
:::

## Common mistakes

- User ki string ko query ke text mein jod dena.
- Filter hata kar sirf projection par bharosa karna.
- `_id` ko projection mein chhod dena jab client ko id nahi chahiye.
- Roz ke `city` filter par index na banana, phir COLLSCAN dekh kar heran hona.
- List screen ke liye aggregate likhna jab find kaafi hai.

## Summary

- **Filter.** `{ city: "Pune" }` sirf Pune ke documents laata hai.
- **Projection.** `name` aur `price` rehte hain. `chef` aur `_id` nahi jaate.
- **Index.** `createIndex({ city: 1 })` us filter ko seedha karta hai.
- **Explain.** `IXSCAN` index hai. `COLLSCAN` poori collection hai.
- **Aggregate.** `$match` phir `$group` prices ka sum deta hai.

Agla chapter Redis ke types hai, jahan string, list, hash, set, aur sorted set alag sawal ke liye hain.

## Practice

1. Pune ke orders mein se client ko kaun se fields milte hain?

:::answer
name aur price. idli 40 aur dosa 70. chef nahi aata, kyunki projection mein woh field nahi hai. _id bhi nahi aata, kyunki use 0 kiya gaya hai. Delhi ka meals nahi aata, kyunki filter city Pune hai.
:::

2. `explain` mein `COLLSCAN` ka matlab kya hai?

:::answer
Plan ne index use nahi kiya. MongoDB ne collection ka har document padha. city par createIndex ke baad wahi find IXSCAN dikha sakta hai, aur totalDocsExamined Pune ke orders ke kareeb hota hai.
:::

## Interview Q&A

:::qa
Filter aur projection ka farak kya hai?
---
Filter kaun se documents laata hai. { city: "Pune" } Delhi ko bahar rakhta hai. Projection kaun se fields laata hai. { name: 1, price: 1, _id: 0 } chef ko hata deta hai. Dono ek saath lagte hain. Ek ko hataoge to doosra kaam nahi karega.
:::

:::qa
User ki string ko query mein kyun nahi jodte?
---
Filter ek object hai. Driver value ko alag bhejta hai. String jodoge to user ki value command ban sakti hai. { city: city } mein city ek value rehti hai. Yahi object style injection ko query text se alag rakhta hai.
:::

:::qa
createIndex kya karta hai?
---
Woh field par ek ordered list banata hai. createIndex({ city: 1 }) city ko ascending rakhta hai. find us list se Pune ke documents tak seedha jaata hai. Bina index ke plan COLLSCAN hota hai aur har document padhta hai.
:::

:::qa
Find aur aggregate kab alag hain?
---
Find documents lautata hai, projection ke baad. Aggregate pipeline hisaab karti hai. $match filter hai. $group $sum se total banata hai. List screen find use karti hai. Total aggregate use karti hai.
:::
