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

A restaurant screen needs the restaurant name, menu, and prices all at once. Putting the menu in a separate collection forces two reads per screen, whereas copying the city name into every restaurant means renaming a city touches a hundred documents. Deciding whether to embed or reference solves that trade-off. Interviewers ask when an array belongs inside a document versus when an ID belongs outside, and in production a small menu stays embedded when it belongs solely to that restaurant.

## Definition

*Embedding* stores a related piece of data directly inside the same document, while *referencing* keeps shared data in a separate document and points to it with an ID. Annapurna's menu (idli at 40 and dosa at 70) is embedded because it belongs to that restaurant alone, whereas the city `pune` is referenced by ID because many restaurants share it.

For example, the `menu` array lives inside the restaurant document, while `cityId` stores only `"pune"` and the full city record sits in the `cities` collection.

## How it works

### One document, one screen

In `mongosh` on the `restaurants` collection, `insertOne` writes a single document where you can supply `_id: "r1"`, a string `name`, and an array `menu` containing `{ name, price }` objects. Calling `findOne({ _id: "r1" })` returns the entire document in one read, so the screen gets the dosa price without a second query.

Embedding works best when the array is small, belongs exclusively to its parent, and is always read alongside that parent—you never sell Annapurna's idli on its own. Once an array grows unbounded, such as a full history of every order, the document bloats and every read drags that heavy payload across the wire.

### A shared fact is an id

A city name is shared by many restaurants. Copying `"Pune"` into every restaurant turns a rename to `"Pune City"` into a hundred updates, whereas storing `cityId: "pune"` keeps `{ _id: "pune", name: "Pune" }` in the `cities` collection so a rename updates just one document. When the screen needs the city name, a second read fetches it.

Referencing only hurts when every screen requires that extra read and the referenced value never changes—that cost would be high for a menu, but low for a city. Both choices follow one rule: data owned by one parent stays embedded, and data shared across many parents is referenced by ID.

### The size of the array

A MongoDB document has a hard `16 MB` size limit. A two-item menu comes nowhere near that ceiling, but pushing every user click into the same document eventually hits it; unbounded event lists belong in wide-column storage or a separate collection. Here, a small two-item menu embeds cleanly.

The second argument to `findOne` is a projection—for instance, `{ "menu.price": 1, name: 1 }` returns only those fields, which we explore in the next chapter. Once the menu is embedded, you can pull those prices out in that same single read.

| | Embed | Reference |
| --- | --- | --- |
| What it is | The fact is inside the document | The fact is another document, joined by an id |
| Syntax | `menu: [{ name, price }]` | `cityId: "pune"` |
| When to use | Small, and only this parent's | A fact shared by many parents |
| Speed or memory | One read, the document can get fat | Two reads, one place to update |
| Common pitfall | Pushing a long history | Turning the menu into an id |

Which one should you pick? Embed the menu because it is small and exclusive to this restaurant, and reference the city by ID because many restaurants share it.

Your UI code mirrors that split: the restaurant page calls `findOne` once to render the menu list, and runs a second query for the city name only when the header needs to display it (skipping that extra query if the ID alone suffices). Keep unbounded order history out of the restaurant document by giving each order its own document with a `restaurantId` reference, and move long ingredient lists or recipes out too if the screen rarely loads them—keep the small price array inside and long, growing lists outside. Updating an embedded menu item uses a positional operator in `updateOne`, whereas renaming a referenced city updates one document in `cities` without touching any restaurant record, keeping writes fast and consistent across every screen.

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
