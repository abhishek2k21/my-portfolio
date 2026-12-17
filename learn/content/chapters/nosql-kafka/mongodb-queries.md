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

Collection mein sau orders hain. Screen ko sirf Pune ke orders chahiye, aur unmein se sirf naam aur price. Poora document laoge to chef ka naam aur spice bhi client tak chale jaate hain. Galat filter galat total banata hai. Index ke bina wahi filter har document padhta hai. Interviewer filter, projection, aur explain maangta hai. Asli job mein list screen isi `find` se banti hai.

## Definition

Filter woh object hai jo batata hai kaun se documents chahiye. Projection woh object hai jo batata hai kaun se fields chahiye. English mein pehle ko filter aur doosre ko projection kehte hain. `{ city: "Pune" }` filter hai. `{ name: 1, price: 1, _id: 0 }` projection hai. Index us field par ek seedhi list hai, taaki filter har document na padhe.

Chhota example: Pune ke orders mein se naam aur price aate hain. Chef nahi aata. `_id` bhi nahi aata, kyunki projection ne use 0 kiya.

## How it works

### Filter pehle kaam karta hai

`find` ka pehla argument filter hai. `{ city: "Pune" }` sirf woh documents laata hai jinka `city` bilkul `"Pune"` hai. Kabir ka order nahi aata. Asha ke do orders aate hain. Filter object hai. Aap user ki string ko query ke text mein mat jodo. Driver object ko alag bhejta hai, isliye `Pune` ek value rehti hai, command nahi banti.

`find` ka doosra argument projection hai. `1` field ko rakhta hai. `0` field ko hataata hai. `_id` default mein aata hai, isliye use `0` se band karte hain jab client ko id nahi chahiye. `name` aur `price` rehte hain. `chef` aur `spice` nahi jaate. Projection network aur screen dono ko chhota rakhti hai.

### Index aur explain

`createIndex({ city: 1 })` city par index banata hai. `1` ascending hai. Bina index ke `find` collection scan karta hai, matlab har document padhta hai. Index ke saath plan city se seedha un documents tak jaata hai. `explain("executionStats")` woh plan dikhata hai. `totalDocsExamined` batata hai kitne documents padhe gaye. Index ke baad yeh number Pune ke orders ke kareeb hota hai, poori collection ke kareeb nahi.

Explain ko production traffic mat samjho. Yeh us query ka plan hai jo aap abhi chala rahe ho. Stage ka naam `IXSCAN` index use karta hai. `COLLSCAN` poori collection padhta hai. Interview mein yahi do naam kaafi hain.

### Aggregate tab jab total chahiye

`aggregate` pipeline hai. Pehla stage `$match` filter hai. Doosra `$group` total banata hai. Pune ke prices ka `$sum` 250 ho sakta hai jab Asha ke orders 180 aur 70 hon. `$group` ka `_id` group ki key hai, yahan `"$city"`. Find projection fields kaat-ti hai. Aggregate hisaab karti hai. List screen find use karti hai. Total aggregate use karti hai.

| | Filter | Projection | Index |
| --- | --- | --- | --- |
| Kya hai | Kaun se documents | Kaun se fields | Filter ki seedhi list |
| Syntax | `{ city: "Pune" }` | `{ name: 1, price: 1, _id: 0 }` | `createIndex({ city: 1 })` |
| Kab use karo | List ko kaatna ho | Client ko kam fields chahiye | Wahi filter roz chale |
| Speed ya memory | Kam documents | Kam bytes | Kam padhai |
| Common pitfall | String jodna | `_id` bhool kar chhod dena | Bin index COLLSCAN |

Kaun sa chunoon? Filter se documents kaato, projection se fields kaato, aur roz wale filter par index lagao.

Roz ki list screen yahi teen cheezein karti hai. Pehle `city` filter, taaki Delhi na aaye. Phir projection, taaki chef ka naam JSON mein na ho. Phir index, taaki sau documents ki collection mein se sirf Pune ki do rows padhi jaayen. `explain` ko har release se pehle ek baar chalao. `COLLSCAN` dikhe to index missing hai ya filter us field par nahi hai. `$match` aggregate mein bhi wahi filter hai, isliye index us pipeline ko bhi milta hai jab `$match` pehla stage ho. `$group` ko beech mein rakhoge to index uske baad kaam nahi karta. Isliye filter pehle likho. Client ko extra field debug ke liye mat bhejo. Woh field baad mein secret ban sakti hai. Projection ko test mein lock karo, taaki koi naya field chupke se response mein na aa jaye. Test expected keys ki list rakhe, sirf status code nahi.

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
