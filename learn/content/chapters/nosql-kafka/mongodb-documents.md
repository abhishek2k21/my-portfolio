---
title: "Document aur embed"
slug: mongodb-documents
section: nosql-kafka
description: "Chhota menu document ke andar rehta hai. Shared city alag collection mein rehti hai aur id se judti hai."
tags: ["mongodb", "document", "embed"]
code: none
template: concept
---

## Why it matters

Ek restaurant screen naam, menu, aur price ek saath dikhati hai. Agar menu alag collection mein ho, to screen do reads karti hai. Agar shehar ka naam har restaurant mein copy ho, to rename sau documents badalta hai. Embed aur reference ka faisla isi dukh se hota hai. Interviewer yeh poochta hai ki array kab andar rahe aur id kab bahar jaye. Asli job mein menu usi document mein rehta hai jab woh chhota ho aur sirf usi restaurant ka ho.

## Definition

Embed ka matlab hai chhota fact usi document ke andar rakhna. Reference ka matlab hai shared fact ko alag document mein rakhna aur id se point karna. English mein pehle ko embed aur doosre ko reference kehte hain. Annapurna ka menu, idli 40 aur dosa 70, embed hai. Shehar `pune` ek id hai, kyunki kai restaurants ek shehar share karte hain.

Chhota example: `menu` array document ke andar hai. `cityId` sirf `"pune"` hai. Shehar ka poora record `cities` collection mein hai.

## How it works

### Ek document, ek screen

`mongosh` collection `restaurants` par kaam karta hai. `insertOne` ek document likhta hai. `_id` aap khud de sakte ho, yahan `"r1"`. `name` string hai. `menu` array hai. Har element ka `name` aur `price` hai. `findOne({ _id: "r1" })` wahi document lautata hai. Screen ko doosri query nahi chahiye, kyunki dosa ki price usi array mein hai.

Embed tab theek hai jab array chhota ho, usi parent ka ho, aur aap use hamesha parent ke saath padhte ho. Menu aisa hi hai. Aap idli bina Annapurna ke nahi bechte. Array lambi ho jaye, jaise har order ka pura history, to document mota ho jaata hai aur har read woh mota record uthati hai.

### Shared fact id se judta hai

Shehar ka naam kai restaurants ka hai. Use har document mein copy karoge to `Pune` ko `Pune City` karna sau likhai hai. `cityId: "pune"` sirf id rakhta hai. `cities` collection mein `{ _id: "pune", name: "Pune" }` ek baar rehta hai. Rename ek document badalta hai. Restaurant padhte waqt aap doosri read se naam laate ho, jab screen ko naam chahiye.

Reference tab dukhta hai jab har screen ko woh doosri read chahiye aur id kabhi change nahi hoti. Menu ke liye yeh dukh zyada hai, shehar ke liye kam. Isliye menu embed hai aur city reference hai. Dono faisle ek hi rule se aate hain: jo fact sirf isi parent ka hai, use andar rakho. Jo fact kai parents ka hai, use id se jodo.

### Array ki had

MongoDB document ki size ki had hoti hai, 16 MB. Chhota menu us had ke kareeb bhi nahi hai. Had tab matter karti hai jab aap har click ko usi document mein push karte ho. Events ki lambi list wide-column ya alag collection maangti hai. Yahan menu do items hai, isliye embed seedha hai.

`findOne` ka doosra argument projection hai. `{ "menu.price": 1, name: 1 }` sirf woh fields laata hai. Projection agle chapter ka poora sawal hai. Yahan itna hai ki embed ke baad aap array ke andar ki price ek hi read mein dekh sakte ho.

| | Embed | Reference |
| --- | --- | --- |
| Kya hai | Fact usi document ke andar | Fact alag document, id se juda |
| Syntax | `menu: [{ name, price }]` | `cityId: "pune"` |
| Kab use karo | Chhota, isi parent ka | Kai parents ka shared fact |
| Speed ya memory | Ek read, document mota ho sakta hai | Do reads, ek jagah update |
| Common pitfall | Lambi history push karna | Menu ko id bana dena |

Kaun sa chunoon? Menu embed karo, kyunki woh chhota hai aur isi restaurant ka hai. City ko id se jodo, kyunki kai restaurants use share karte hain.

Screen ka code bhi isi faisle ko follow karta hai. Restaurant page `findOne` ek baar chalti hai aur menu array ko list mein dikhati hai. Shehar ka naam tabhi doosri query se aata hai jab header mein city chahiye. Agar header mein sirf id dikhani ho to doosri query mat chalao. Extra read tab hi lo jab user ko naam dikhe. Order history ko is document mein mat ghumao. Har naya order alag document hai, restaurant ki id usme reference hai. Menu ingredients ki lambi recipe ho to woh bhi alag document ho sakti hai, kyunki screen use har baar nahi padhti. Chhota price array andar rakho. Lambi recipe bahar rakho.

## Example

Pehle socho: dosa ki price ek read mein aani chahiye ya do mein.

```javascript
db.restaurants.insertOne({
  _id: "r1",
  name: "Annapurna",
  cityId: "pune",
  menu: [
    { name: "idli", price: 40 },
    { name: "dosa", price: 70 }
  ]
})
db.restaurants.findOne({ _id: "r1" })
```

Sample:

```output
{
  _id: "r1",
  name: "Annapurna",
  cityId: "pune",
  menu: [
    { name: "idli", price: 40 },
    { name: "dosa", price: 70 }
  ]
}
```

Shehar alag collection mein ek baar hai.

```javascript
db.cities.insertOne({ _id: "pune", name: "Pune" })
db.cities.findOne({ _id: "pune" })
```

```output
{ _id: "pune", name: "Pune" }
```

Pehli query menu ke saath restaurant laati hai. Dosa 70 usi document mein hai. Doosri query shehar ka naam laati hai. `cityId` dono ko jodti hai. Shehar ka naam restaurant document mein copy nahi hua.

Khud try karo. Sau restaurants ka shehar `Pune` se `Pune City` karna ho, to kitne documents badalte hain?

:::answer
Ek. `cities` mein `_id: "pune"` ka `name` badalta hai. Restaurants ke paas sirf `cityId` hai, naam nahi. Agar naam har restaurant mein copy hota, to sau documents badalte.
:::

## Common mistakes

- Shehar ka naam har restaurant document mein copy kar dena.
- Do item ka menu alag collection bana dena aur har screen par do reads lena.
- Har click ko usi restaurant document mein `push` karte rehna.
- `cityId` rakhna aur phir bhi naam copy karna.
- Embed ko tab chunna jab array hazaar orders ki history ho.

## Summary

- **Embed.** Chhota menu usi restaurant document ke andar rehta hai.
- **Ek read.** `findOne` dosa ki price 70 usi document se laata hai.
- **Reference.** `cityId` sirf `"pune"` hai. Naam `cities` mein ek baar hai.
- **Rename.** Shehar ka naam ek document badalta hai, sau nahi.
- **Had.** 16 MB se pehle hi lambi history ko alag rakho.

Agla chapter Filter aur projection hai, jahan Asha ke orders ka sum 250 banega aur chef client tak nahi jaayega.

## Practice

1. Idli aur dosa kahan rehte hain, aur dosa ki price kaun si query se aati hai?

:::answer
Dono `restaurants` document `r1` ke `menu` array mein hain. `db.restaurants.findOne({ _id: "r1" })` poora document laati hai. Dosa ki price 70 usi array mein hai. Alag menu collection ki zaroorat nahi.
:::

2. `cityId` kyun hai, `cityName` kyun nahi?

:::answer
Shehar kai restaurants ka hai. Naam ek jagah `cities` mein rehta hai. `cityId` us document ko point karti hai. Naam copy karoge to rename sau likhai ban jaati hai.
:::

## Interview Q&A

:::qa
Embed aur reference mein farak kya hai?
---
Embed fact ko usi document ke andar rakhta hai. Annapurna ka menu array wahi hai. Reference shared fact ko alag document mein rakhta hai aur id se point karta hai. cityId pune hai, aur naam cities mein ek baar hai. Chhota aur isi parent ka fact embed hota hai. Kai parents ka fact reference hota hai.
:::

:::qa
Menu ko alag collection kyun nahi banaya?
---
Menu do items ka hai aur sirf isi restaurant ka hai. Screen use hamesha restaurant ke saath padhti hai. Alag collection har screen par doosri read lagati hai. Embed ek findOne mein naam aur prices de deta hai.
:::

:::qa
Document kitna bada ho sakta hai?
---
MongoDB ki had 16 MB hai. Do item ka menu uske kareeb nahi hai. Had tab matter karti hai jab aap har event usi document mein push karte ho. Lambi history alag collection ya wide-column maangti hai.
:::

:::qa
Rename par kaun sa design jeetta hai?
---
Reference. cities mein ek name badalta hai. Restaurants ke paas sirf cityId rehti hai. Embed ya copy mein wahi naam har document mein hota, aur rename un sab ko likhta. Shared fact ke liye id rakho.
:::
