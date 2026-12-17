---
title: "Filter and projection"
slug: mongodb-queries
section: nosql-kafka
description: "A filter chooses the documents. A projection chooses the fields. An index makes that filter direct."
tags: ["mongodb", "filter", "projection", "index"]
code: none
template: concept
---

## Why it matters

The collection holds a hundred orders. The screen wants only the Pune orders, and from those only the name and the price. If you load the whole document, the chef's name and the spice travel to the client. A wrong filter builds the wrong total. Without an index that filter reads every document. An interviewer asks for filter, projection, and explain. Where you'll see this in a real job, the list screen is this `find`.

## Definition

A filter is the object that says which documents you want. A projection is the object that says which fields you want. In English the first is a filter and the second is a projection. `{ city: "Pune" }` is a filter. `{ name: 1, price: 1, _id: 0 }` is a projection. An index is an ordered list on that field, so the filter does not read every document.

A small example: the Pune orders come back as name and price. The chef does not come back. `_id` does not come back either, because the projection set it to 0.

## How it works

### The filter runs first

The first argument of `find` is the filter. `{ city: "Pune" }` returns only documents whose `city` is exactly `"Pune"`. Kabir's order stays out. Asha's two orders come back. The filter is an object. Do not join the user's string into the query text. The driver sends the object separately, so `Pune` stays a value and does not become a command.

The second argument of `find` is the projection. `1` keeps a field. `0` drops a field. `_id` comes back by default, so you set it to `0` when the client does not want the id. `name` and `price` stay. `chef` and `spice` do not travel. The projection keeps both the network and the screen small.

### Index and explain

`createIndex({ city: 1 })` builds an index on city. `1` means ascending. Without an index, `find` scans the collection, which means it reads every document. With an index, the plan goes from city straight to those documents. `explain("executionStats")` shows that plan. `totalDocsExamined` says how many documents were read. After the index, that number is close to the Pune orders, not close to the whole collection.

Do not treat explain as production traffic. It is the plan of the query you just ran. The stage name `IXSCAN` uses the index. `COLLSCAN` reads the whole collection. Those two names are enough in an interview.

### Aggregate when you need a total

`aggregate` is a pipeline. The first stage, `$match`, is the filter. The second, `$group`, builds the total. The sum of Pune prices is 110 when the inserted rows are 40 and 70. The `_id` of `$group` is the group key, here `"$city"`. A find projection cuts fields. Aggregate does the math. A list screen uses find. A total uses aggregate.

| | Filter | Projection | Index |
| --- | --- | --- | --- |
| What it is | Which documents | Which fields | An ordered list for the filter |
| Syntax | `{ city: "Pune" }` | `{ name: 1, price: 1, _id: 0 }` | `createIndex({ city: 1 })` |
| When to use | Cutting the list | The client wants fewer fields | That filter runs every day |
| Speed or memory | Fewer documents | Fewer bytes | Less reading |
| Common pitfall | Joining a string | Leaving `_id` on | A COLLSCAN with no index |

Which one should you pick? Cut documents with a filter, cut fields with a projection, and index the filter you run every day.

A daily list screen does these three things. First the `city` filter, so Delhi stays out. Then the projection, so the chef's name is not in the JSON. Then the index, so a collection of a hundred documents reads only the two Pune rows. Run `explain` once before each release. If you see `COLLSCAN`, the index is missing or the filter is not on that field. `$match` in an aggregate is the same filter, so the index helps that pipeline too when `$match` is the first stage. Put `$group` in front and the index does not help what comes after. Write the filter first. Do not send an extra field to the client for debugging. That field can become a secret later.

## Example

Guess first: does the chef reach the client?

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

The index and the plan.

```javascript
db.orders.createIndex({ city: 1 })
db.orders.find({ city: "Pune" }).explain("executionStats")
```

The total comes from a separate pipeline.

```javascript
db.orders.aggregate([
  { $match: { city: "Pune" } },
  { $group: { _id: "$city", total: { $sum: "$price" } } }
])
```

```output
[ { _id: "Pune", total: 110 } ]
```

Find returns only Pune. Delhi's meals stay out. The projection drops the chef. Aggregate shows the sum of 40 and 70, which is 110. An earlier lesson used a different list that summed to 250. The rows inserted here are 40 and 70, so the total is 110.

Try it yourself. Drop `{ city: "Pune" }` and keep the same projection. What does the client get?

:::answer
All three documents, with only name and price. Delhi's meals come back too, because the filter is gone. The projection still drops the chef. Filter and projection do different jobs.
:::

## Common mistakes

- Joining the user's string into the query text.
- Trusting the projection alone after you remove the filter.
- Leaving `_id` in the projection when the client does not want the id.
- Skipping the index on a daily `city` filter, then being surprised by COLLSCAN.
- Writing aggregate for a list screen when find is enough.

## Summary

- **Filter.** `{ city: "Pune" }` returns only the Pune documents.
- **Projection.** `name` and `price` stay. `chef` and `_id` do not travel.
- **Index.** `createIndex({ city: 1 })` makes that filter direct.
- **Explain.** `IXSCAN` is the index. `COLLSCAN` is the whole collection.
- **Aggregate.** `$match` then `$group` returns the sum of the prices.

The next chapter is Redis types, where string, list, hash, set, and sorted set answer different questions.

## Practice

1. Which fields does the client get from the Pune orders?

:::answer
name and price. idli at 40 and dosa at 70. The chef does not come back, because that field is not in the projection. _id does not come back either, because it was set to 0. Delhi's meals stay out, because the filter is city Pune.
:::

2. What does `COLLSCAN` mean in `explain`?

:::answer
The plan did not use an index. MongoDB read every document in the collection. After createIndex on city, the same find can show IXSCAN, and totalDocsExamined stays close to the Pune orders.
:::

## Interview Q&A

:::qa
What is the difference between a filter and a projection?
---
A filter chooses the documents. { city: "Pune" } leaves Delhi out. A projection chooses the fields. { name: 1, price: 1, _id: 0 } drops the chef. They run together. Removing one does not make the other do its job.
:::

:::qa
Why do you not join the user's string into the query?
---
The filter is an object. The driver sends the value separately. If you join the string, the user's value can become a command. In { city: city } the city stays a value. That object style keeps injection out of the query text.
:::

:::qa
What does createIndex do?
---
It builds an ordered list on a field. createIndex({ city: 1 }) keeps city ascending. find walks that list straight to the Pune documents. Without the index the plan is COLLSCAN and reads every document.
:::

:::qa
When are find and aggregate different?
---
Find returns documents, after the projection. Aggregate is a pipeline that does math. $match is the filter. $group uses $sum to build a total. A list screen uses find. A total uses aggregate.
:::
