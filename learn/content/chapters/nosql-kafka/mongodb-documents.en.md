---
title: "Document and embed"
slug: mongodb-documents
section: nosql-kafka
description: "A small menu stays inside the document. A shared city lives in another collection and is joined by an id."
tags: ["mongodb", "document", "embed"]
code: none
template: concept
---

## Why it matters

A restaurant screen shows the name, the menu, and the prices together. If the menu is another collection, the screen does two reads. If you copy the city name into every restaurant, a rename touches a hundred documents. Embed and reference are that choice. An interviewer asks when the array stays inside and when the id goes outside. Where you'll see this in a real job, the menu stays in the document when it is small and belongs only to that restaurant.

## Definition

Embed means you keep a small fact inside the same document. Reference means you keep a shared fact in another document and point at it with an id. In English the first is embed and the second is reference. Annapurna's menu, idli at 40 and dosa at 70, is embedded. The city `pune` is an id, because many restaurants share one city.

A small example: the `menu` array is inside the document. `cityId` is only `"pune"`. The city record lives in the `cities` collection.

## How it works

### One document, one screen

`mongosh` works on the `restaurants` collection. `insertOne` writes one document. You can set `_id` yourself. Here it is `"r1"`. `name` is a string. `menu` is an array. Each element has `name` and `price`. `findOne({ _id: "r1" })` returns that document. The screen does not need a second query, because the dosa price is in that array.

Embed fits when the array is small, belongs to that parent, and you always read it with the parent. A menu is like that. You do not sell idli without Annapurna. When the array grows, such as the full history of every order, the document gets fat and every read lifts that fat record.

### A shared fact is an id

The city name belongs to many restaurants. Copy it into every document and changing `Pune` to `Pune City` is a hundred writes. `cityId: "pune"` keeps only the id. The `cities` collection holds `{ _id: "pune", name: "Pune" }` once. A rename changes one document. When the screen needs the name, a second read loads it.

A reference hurts when every screen needs that second read and the id never changes. For a menu that cost is high. For a city it is low. So the menu is embedded and the city is a reference. Both choices come from one rule. A fact that belongs only to this parent stays inside. A fact that belongs to many parents is an id.

### The size of the array

A MongoDB document has a size limit of 16 MB. A two-item menu is nowhere near it. The limit matters when you push every click into the same document. A long event list wants wide-column storage or another collection. Here the menu has two items, so embed is direct.

The second argument of `findOne` is a projection. `{ "menu.price": 1, name: 1 }` returns only those fields. Projection is the whole question of the next chapter. Here, after you embed, you can see the price inside the array in the same read.

| | Embed | Reference |
| --- | --- | --- |
| What it is | The fact is inside the document | The fact is another document, joined by an id |
| Syntax | `menu: [{ name, price }]` | `cityId: "pune"` |
| When to use | Small, and only this parent's | A fact shared by many parents |
| Speed or memory | One read, the document can get fat | Two reads, one place to update |
| Common pitfall | Pushing a long history | Turning the menu into an id |

Which one should you pick? Embed the menu, because it is small and belongs to this restaurant. Point at the city with an id, because many restaurants share it.

The screen code follows that choice. The restaurant page calls `findOne` once and shows the menu array as a list. The city name comes from a second query only when the header needs the city. If the header can show the id, skip the second query. Take the extra read only when the user sees the name. Do not keep order history inside this document. Each new order is its own document, and the restaurant id on it is a reference. A long recipe of ingredients can also be another document, because the screen does not read it every time. Keep the small price array inside. Keep the long recipe outside.

## Example

Guess first: should the dosa price come back in one read or in two?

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

The city lives once in another collection.

```javascript
db.cities.insertOne({ _id: "pune", name: "Pune" })
db.cities.findOne({ _id: "pune" })
```

```output
{ _id: "pune", name: "Pune" }
```

The first query returns the restaurant with its menu. Dosa at 70 is in that document. The second query returns the city name. `cityId` joins the two. The city name was not copied into the restaurant.

Try it yourself. If a hundred restaurants must change `Pune` to `Pune City`, how many documents change?

:::answer
One. The `name` of `_id: "pune"` in `cities` changes. Restaurants keep only `cityId`, not the name. If the name were copied into every restaurant, a hundred documents would change.
:::

## Common mistakes

- Copying the city name into every restaurant document.
- Putting a two-item menu in another collection and paying two reads on every screen.
- Pushing every click into the same restaurant document.
- Keeping `cityId` and still copying the name.
- Embedding when the array is a thousand orders of history.

## Summary

- **Embed.** The small menu stays inside the restaurant document.
- **One read.** `findOne` returns the dosa price 70 from that same document.
- **Reference.** `cityId` is only `"pune"`. The name lives once in `cities`.
- **Rename.** The city name changes one document, not a hundred.
- **Limit.** Move a long history out before you approach 16 MB.

The next chapter is Filter and projection, where Asha's orders sum to 250 and the chef does not reach the client.

## Practice

1. Where do idli and dosa live, and which query returns the dosa price?

:::answer
Both live in the `menu` array of restaurant `r1`. `db.restaurants.findOne({ _id: "r1" })` returns the whole document. The dosa price 70 is in that array. A separate menu collection is not needed.
:::

2. Why is the field `cityId` and not `cityName`?

:::answer
The city belongs to many restaurants. The name lives once in `cities`. `cityId` points at that document. Copy the name and a rename becomes a hundred writes.
:::

## Interview Q&A

:::qa
What is the difference between embed and reference?
---
Embed keeps the fact inside the same document. Annapurna's menu array is that fact. Reference keeps a shared fact in another document and points at it with an id. cityId is pune, and the name lives once in cities. A small fact that belongs only to this parent is embedded. A fact shared by many parents is a reference.
:::

:::qa
Why is the menu not another collection?
---
The menu has two items and belongs only to this restaurant. The screen always reads it with the restaurant. Another collection adds a second read on every screen. Embed returns the name and the prices in one findOne.
:::

:::qa
How large can a document get?
---
MongoDB's limit is 16 MB. A two-item menu is nowhere near it. The limit matters when you push every event into the same document. A long history wants another collection or a wide-column store.
:::

:::qa
Which design wins on a rename?
---
Reference. One name changes in cities. Restaurants keep only cityId. With a copy, that name lives in every document, and the rename writes all of them. Keep an id for a shared fact.
:::
