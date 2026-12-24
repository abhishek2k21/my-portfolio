---
title: "NoSQL and MongoDB"
slug: nosql-mongodb
section: sql
description: "A document is one JSON object. The build runs the SQL row for dosa: id 1, price 120."
tags: ["sql","nosql","mongodb"]
code: none
---

## Why it matters

Not every dish shares the same fixed shape—a `dosa` might have size options, while a `thali` bundles a list of items. In a rigid table, every new attribute forces either a new column or lots of empty cells, whereas a document stores all of those fields together in one object. In a real-world job, menus, user profiles, and event logs all hinge on one question: do you load the whole object at once, or do you need to filter and join its pieces? In interviews, you will be asked when a relational table should stay and when a document store fits better.

## Definition

In this chapter, **NoSQL** means you do not have to force every record into a fixed-column table. **MongoDB** is a document store where each **document** is a JSON-like object and a **collection** is a group of those documents—and documents in the same collection can have different fields (one might include `sizes`, while the next omits it).

Because this CI runner has no MongoDB server, the executable query in this chapter checks the equivalent SQL row (`id` 1, `name` `'dosa'`, `price` `120`), while the document discussion maps those exact same values onto JSON.

Unlike a relational table, a MongoDB collection does not enforce foreign keys on its own—it will not reject a bad reference ID unless your application code checks it, whereas Postgres and MySQL can enforce it with a foreign key constraint. Both Postgres (`jsonb`, which can also be indexed) and MySQL (`JSON`) can store JSON objects inside a column for flexible extra fields, while still keeping regular columns for anything you need to filter or join on.

Choose a document when you typically read the whole object by ID and its shape varies from record to record. Embed data that is always loaded together (like a dosa's sizes), and keep a reference for shared data (like a city name used across many menus)—because copying the city name into every document creates the same stale-update drift that normalization warns against.

Choose a relational table when you filter on `price`, join to `city`, and need `price` to live in one authoritative place. Writing a single MongoDB document is atomic (the whole object lands or nothing does); multi-document transactions exist since MongoDB 4.0, but they carry heavier locking and are a separate tool from everyday single-row or short Postgres transactions. Because MongoDB does not enforce a schema upfront, your application must validate field types itself—giving you flexibility at the cost of extra responsibility.

## Example

Brute force writes dosa into one JSON file and scans the whole file every time. The better step makes a column for every field, even when the next document brings a new field and the column sits empty. The optimal step looks at the question. When you need the whole object by id, use a document. When you need a join and a constraint, use this SQL row. The build runs the row.

The relational row for the same dish a document would store.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120);
SELECT id, name, price FROM dish WHERE id = 1;
```

**Expected output**

```output
id|name|price
1|dosa|120
```

CREATE TABLE builds dish. id is the primary key. name and price are required. INSERT stores one row, dosa at 120. SELECT asks for id 1. The output is one line. The same facts can sit in a document as `{ "name": "dosa", "price": 120 }`. That JSON query does not run in this file, because there is no server. The SQL row is what gets checked.

The price 120 is one cell. Do not build a second row for another city that stores 120 again. The normalization chapter already covered that repeat. Inside a document, keep the price in one place too. Sizes can be embedded, because they belong to this dosa. Keep the city name, which many dishes share, somewhere else.

Postgres can store this object in `jsonb`, and it can also keep price in its own column so a filter stays cheap. MySQL's JSON type can store the object too. On both, a join wants the columns back. A MongoDB collection can run without those columns. You decide how much of the constraint you need.

## Dry run

The SQL row is id 1, name dosa, price 120. The SELECT keeps only id 1. There is no second row. The output is one line. A pipe sits between the cells.

The same dish as a document arrives as one object. name and price come together. If sizes exist, the array is inside that object. You do not join a size table, because you embedded the sizes. If a city must change and the name is copied into ten documents, that is ten edits. A reference keeps one city document, and the menu keeps its id. Then one edit is enough.

Postgres and MySQL run this SQL row with no JSON at all. Add JSON when an extra field has no fixed shape. There is no MongoDB server in this CI, so the pipe table is the SQLite result. Match the document story to the facts in this row. 120 lives in one place.

## Common mistakes

- Throwing the SQL row away because a document exists. A join and a constraint still want a table. The dosa row is for that job.
- Copying the city name into every document. A rename leaves one document behind. A reference keeps one place.
- Treating a write across many MongoDB documents as the short Postgres transaction you use every day. One document is atomic. A multi-document transaction is a different tool.
- Looking for a Mongo shell output in this build. There is no server. The checked result is the SQL row.

## Summary

- A document is one JSON object. A collection is a set of documents. Fields do not have to match on every document.
- The checked row in this build is dosa, id 1, price 120. A MongoDB server does not run here.
- Embed the part you load together. Keep a reference for a value many documents share.
- Postgres and MySQL can store JSON, and they ask for columns when you join.
- A write of one document is atomic. A transaction across many documents is a separate tool in MongoDB.

The next chapter is Redis. A key and a value live in memory there, and the table stays the source.

## Practice

1. What is the output line of this script?

:::answer
Id 1, name dosa, price 120. The SELECT keeps only id 1. Those same facts can become one JSON object in a document. CI does not run a Mongo shell.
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
Why does the dosa row stay in this course?
---
The row keeps the price in one place and gives the join a column. A document fetches the whole object by id. The two questions differ. A document can exist, and throwing the row away is the wrong choice. Pick the store for the question. The checked result in this build is the SQL row.
:::

## Problems

These pages cover JSON and tables. A MongoDB server does not run in this build, so the links are Postgres, MySQL, and SQLite. Those engines can store JSON and still join.

1. [PostgreSQL JSON types](https://www.postgresql.org/docs/current/datatype-json.html)
2. [PostgreSQL JSON functions](https://www.postgresql.org/docs/current/functions-json.html)
3. [MySQL JSON](https://dev.mysql.com/doc/refman/8.4/en/json.html)
4. [MySQL JSON functions](https://dev.mysql.com/doc/refman/8.4/en/json-functions.html)
5. [SQLite JSON](https://www.sqlite.org/json1.html)
6. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
