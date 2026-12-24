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

Suppose a collection holds a hundred orders, and the screen needs only the `Pune` orders—and from those, only the `name` and `price`. Loading whole documents leaks unnecessary fields like the chef's name and spice level to the client, while a wrong filter computes the wrong total and an unindexed filter scans every document. Interviewers ask about filters, projections, and `explain`, and in production every list screen relies on this `find` pattern.

## Definition

A *filter* is the query object that selects which documents to return, while a *projection* specifies which fields of those documents to include or exclude. For instance, `{ city: "Pune" }` is a filter and `{ name: 1, price: 1, _id: 0 }` is a projection. An *index* is an ordered structure on a field so the filter does not have to scan the entire collection.

For example, querying Pune orders returns only `name` and `price`, omitting `chef` as well as `_id` because the projection sets `_id` to `0`.

## How it works

### The filter runs first

The first argument to `find` is the filter: `{ city: "Pune" }` matches only documents whose `city` equals `"Pune"`, keeping Kabir's Delhi order out and returning Asha's orders. Always pass the filter as a structured object rather than concatenating user strings into query text, so the driver treats `"Pune"` strictly as a value rather than executable syntax.

The second argument to `find` is the projection, where `1` keeps a field and `0` drops it. Because `_id` is returned by default, you explicitly set `_id: 0` when the client does not need it—leaving `name` and `price` while keeping `chef` and `spice` off the wire.

### Index and explain

Calling `createIndex({ city: 1 })` builds an ascending index on `city`. Without an index, `find` performs a collection scan (`COLLSCAN`), reading every document in the collection. With an index, the query plan (`IXSCAN`) jumps straight to matching documents, and `explain("executionStats")` confirms via `totalDocsExamined` that MongoDB read only the Pune documents rather than the whole collection.

Remember that `explain` shows the execution plan for that specific query rather than live production traffic, and knowing `IXSCAN` versus `COLLSCAN` is usually what interviewers look for.

### Aggregate when you need a total

`aggregate` runs a multi-stage pipeline: `$match` filters documents first, and `$group` computes totals—summing `price` for Pune returns `110` when the inserted rows are `40` and `70`, with `_id: "$city"` as the grouping key. While `find` with a projection trims fields for a list screen, `aggregate` computes totals.

| | Filter | Projection | Index |
| --- | --- | --- | --- |
| What it is | Which documents | Which fields | An ordered list for the filter |
| Syntax | `{ city: "Pune" }` | `{ name: 1, price: 1, _id: 0 }` | `createIndex({ city: 1 })` |
| When to use | Cutting the list | The client wants fewer fields | That filter runs every day |
| Speed or memory | Fewer documents | Fewer bytes | Less reading |
| Common pitfall | Joining a string | Leaving `_id` on | A COLLSCAN with no index |

Which one should you pick? Narrow documents with a filter, trim fields with a projection, and index the filters you run every day.

A daily list screen combines all three: first filter by `city` to exclude Delhi, then project out internal fields like `chef`, and finally add an index so querying a hundred documents touches only the matching Pune rows. Run `explain("executionStats")` before each release—if you spot `COLLSCAN`, the index is missing or the filter does not use it. In an `aggregate` pipeline, placing `$match` first lets it use the same index, whereas putting `$group` ahead of it prevents index usage, so always filter early before grouping. Also lock your projection in automated tests by asserting the exact list of expected response keys (not just HTTP status codes) so no extra debug, internal, or sensitive field ever leaks to the client later when someone adds a new property to the collection or updates a document schema during a future release in production. When you also sort Pune orders by price, a compound index like `{ city: 1, price: 1 }` lets MongoDB filter and return sorted results without an extra in-memory sort stage, keeping latency predictable as the collection grows.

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
