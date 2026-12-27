---
title: "NoSQL and MongoDB"
slug: nosql-mongodb
section: sql
description: "A document is one JSON object. The build filters 5 dishes in SQL and returns 2 rows (dosa and idli)."
tags: ["sql","nosql","mongodb"]
code: none
---

## Why it matters

Not every dish shares the same fixed shape—a `dosa` might have size options, while a `thali` bundles a list of items. In a rigid table, every new attribute forces either a new column or lots of empty cells, whereas a document stores all of those fields together in one object. In a real-world job, menus, user profiles, and event logs all hinge on one question: do you load the whole object at once, or do you need to filter and join its pieces? In interviews, you will be asked when a relational table should stay and when a document store fits better.

## Definition

In this chapter, **NoSQL** means you do not have to force every record into a fixed-column table. **MongoDB** is a document store where each **document** is a JSON-like object and a **collection** is a group of those documents—and documents in the same collection can have different fields (one might include `sizes`, while the next omits it).

Because this CI runner has no MongoDB server, the executable query in this chapter checks an equivalent SQLite filter on 5 dishes (returning `id` 1 `dosa` at `120` and `id` 2 `idli` at `80`), while the document discussion maps those exact same values onto JSON.

Unlike a relational table, a MongoDB collection does not enforce foreign keys on its own—it will not reject a bad reference ID unless your application code checks it, whereas Postgres and MySQL can enforce it with a foreign key constraint. Both Postgres (`jsonb`, which can also be indexed) and MySQL (`JSON`) can store JSON objects inside a column for flexible extra fields, while still keeping regular columns for anything you need to filter or join on.

Choose a document when you typically read the whole object by ID and its shape varies from record to record. Embed data that is always loaded together (like a dosa's sizes), and keep a reference for shared data (like a city name used across many menus)—because copying the city name into every document creates the same stale-update drift that normalization warns against.

Choose a relational table when you filter on `price`, join to `city`, and need `price` to live in one authoritative place. Writing a single MongoDB document is atomic (the whole object lands or nothing does); multi-document transactions exist since MongoDB 4.0, but they carry heavier locking and are a separate tool from everyday single-row or short Postgres transactions. By default MongoDB is schema-flexible, **but** MongoDB also supports server-side **`$jsonSchema` validation** (`validator: { $jsonSchema: ... }`)—so you can enforce required fields and types at the database level rather than relying solely on application code.

Core MongoDB (`mongosh`) operations work like a recipe-card box: `insertOne(...)` adds a card, `find({ ... })` queries matching cards, `updateOne({ ... }, { $set: { ... } })` updates fields in place, `createIndex({ category: 1, price: 1 })` avoids full collection scans (`COLLSCAN`), and the **aggregation pipeline** (`aggregate([ { $match }, { $group }, { $sort } ])`) transforms documents stage by stage like an assembly line.

## Example

Choosing the right store depends on the access pattern: use a document when you load whole objects by ID, and use a relational table when you need joins and strict foreign keys. Below are 4 worked examples on 5 dishes (`dosa`, `idli`, `vada`, `thali`, `upma`): the first runs on SQLite, and the next three show MongoDB (`mongosh`).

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

**Example 2 (MongoDB `mongosh` — Server-side `$jsonSchema` validation & index, before inserts):**

```javascript
// Engine: MongoDB (mongosh)
// Run createCollection before inserts so NamespaceExists does not occur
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

Creating the collection with `$jsonSchema` before inserting avoids `NamespaceExists`; using `bsonType: ["int", "double"]` ensures both `mongosh` numeric literals (which default to `double`) and `NumberInt` pass validation while strings or `0` are rejected. The compound index prevents `COLLSCAN` on `category` + `price` queries.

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

The price 120 is one cell. Do not build a second row for another city that stores 120 again. The normalization chapter already covered that repeat. Inside a document, keep the price in one place too. Sizes can be embedded, because they belong to this dosa. Keep the city name, which many dishes share, somewhere else.

Postgres can store this object in `jsonb`, and it can also keep price in its own column so a filter stays cheap. MySQL's JSON type can store the object too. On both, a join wants the columns back. A MongoDB collection can run without those columns. You decide how much of the constraint you need.

## Dry run

The `dish` table has 5 rows (`dosa`, `idli`, `vada`, `thali`, `upma`). The `SELECT` filters `category = 'south'` and `price >= 80`, which keeps 2 rows: `1|dosa|120` and `2|idli|80` (`upma` is `70`, `vada` is `snack`, and `thali` is `meal`). A pipe sits between the cells.

In MongoDB, Example 2 creates the collection with `$jsonSchema` (`["int", "double"]`) and a compound index, and Example 3 inserts all 5 documents (`insertOne` for `dosa` plus `insertMany` for the other 4), so `find` returns those same 2 matching documents (`dosa` and `idli`). In Example 4, `$match` (`price >= 70`) keeps `thali` (`220`) and the 3 `south` dishes (`120`, `80`, `70`), giving `avgPrice: 90` for `south`.

If a city name must change and it was copied into ten documents, that is ten edits. A reference keeps one city document, and each menu item keeps its id, so one edit is enough. There is no MongoDB server in this CI, so the pipe table is the verified SQLite result.

## Common mistakes

- Throwing the SQL row away because a document exists. A join and a constraint still want a table. The dosa row is for that job.
- Copying the city name into every document. A rename leaves one document behind. A reference keeps one place.
- Treating a write across many MongoDB documents as the short Postgres transaction you use every day. One document is atomic. A multi-document transaction is a different tool.
- Calling `db.createCollection("dishes", ...)` after documents or indexes already exist on `dishes`—that raises `NamespaceExists` (run `createCollection` first, or use `collMod`).

## Summary

- A document is one JSON object. A collection is a set of documents. Fields do not have to match on every document.
- The checked SQLite query filters 5 dishes and returns 2 rows (`1|dosa|120` and `2|idli|80`).
- Embed the part you load together. Keep a reference for a value many documents share.
- Postgres and MySQL can store JSON, and they ask for columns when you join.
- A write of one document is atomic. A transaction across many documents is a separate tool in MongoDB.

## Practice

1. What are the output lines of Example 1?

:::answer
Two rows: `1|dosa|120` and `2|idli|80`. Out of the 5 dishes, only `dosa` and `idli` have `category = 'south'` and `price >= 80`. `upma` is `south` but has `price` `70`.
:::

2. Why can sizes live inside the document, while the city should not?

:::answer
Sizes load with this dosa, so embedding fits. A city is used by many menus. Copy the name, and one rename leaves documents behind. Keep the city as a reference.
:::

3. Why does Postgres still want a column when it can store JSON?

:::answer
`jsonb` can hold the object. A join and a foreign key run on columns. Keep price in a column when the filter should stay cheap. MySQL's JSON type holds an object too, and a join wants the schema back.
:::

## Interview Q&A

:::qa
What is the difference between a document and a row?
---
A row has columns fixed ahead of time. A document is one JSON object, and the next document can carry a new field. The row in this chapter is id 1, dosa, 120. Those facts can also sit in one object. The build checks the row, because this CI has no MongoDB server.
:::

:::qa
Why does a collection not impose a foreign key?
---
MongoDB does not reject a bad id unless the application checks. Postgres and MySQL InnoDB can reject it with a foreign key. That is why a question with a join and a constraint stays on a table. A document is a weak place for a rule you want inside the engine.
:::

:::qa
When do you embed, and when do you use a reference?
---
Keep inside the document the part you always read with it, such as the sizes of a dosa. Point by id at a value many documents share, such as a city. Copy the name, and one change leaves old copies behind. Normalization shows that same drift in a table.
:::

:::qa
Where is the transaction in MongoDB?
---
A write of one document is atomic. The whole object lands, or it does not. A transaction across many documents has existed since MongoDB 4.0. It is not the default for every small write. A transfer between two accounts is an ordinary transaction on Postgres. First check whether one document is enough.
:::

:::qa
What do MySQL and Postgres do with JSON?
---
Postgres stores `jsonb`, and you can index it. MySQL's JSON type stores an object. Both want columns for a join and a constraint. JSON is for the extra field. Take a full reporting table when you ask questions about the pieces.
:::

:::qa
How do schema validation, indexes, and the aggregation pipeline work in MongoDB?
---
MongoDB supports server-side `$jsonSchema` validation to enforce required fields and types on the database. `createIndex({ category: 1, price: 1 })` avoids full collection scans (`COLLSCAN`), and `aggregate([$match, $group, $sort])` processes documents stage by stage to compute summaries.
:::

:::qa
Why does the dosa row stay in this course?
---
The row keeps the price in one place and gives the join a column. A document fetches the whole object by id. The two questions differ. A document can exist, and throwing the row away is the wrong choice. Pick the store for the question. The checked result in this build is the SQL row.
:::

### Say this in the interview:

- "In MongoDB, each document is a JSON-like object and documents in a collection can vary in shape, but foreign keys are not enforced by the engine—use relational tables when you need joins and strict constraints."
- "Embed data that is always loaded together (such as a dosa's `sizes`), and reference shared data (such as `city`) to avoid update drift."
- "Apply `$jsonSchema` in `createCollection` before inserting documents (allowing `bsonType: [\"int\", \"double\"]` for `mongosh` numeric literals), and add compound indexes to avoid `COLLSCAN`."

## Problems

These pages cover JSON and tables. A MongoDB server does not run in this build, so the links are Postgres, MySQL, and SQLite. Those engines can store JSON and still join.

1. [PostgreSQL JSON types](https://www.postgresql.org/docs/current/datatype-json.html)
2. [PostgreSQL JSON functions](https://www.postgresql.org/docs/current/functions-json.html)
3. [MySQL JSON](https://dev.mysql.com/doc/refman/8.4/en/json.html)
4. [MySQL JSON functions](https://dev.mysql.com/doc/refman/8.4/en/json-functions.html)
5. [SQLite JSON](https://www.sqlite.org/json1.html)
6. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
