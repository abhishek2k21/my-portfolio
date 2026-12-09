---
title: "NoSQL and MongoDB"
slug: nosql-mongodb
section: sql
description: "A document is one JSON object. The build runs the SQL row for dosa: id 1, price 120."
tags: ["sql","nosql","mongodb"]
code: none
---

## Why it matters

Every dish does not share one shape. One dosa has sizes. One thali holds many items. A table wants a column for each new field, or a lot of empty cells. A document keeps those fields in one object. Where you'll see this in a real job: a menu, a profile, and an event log all turn on one question. Do you read the whole object at once, or do you join the pieces? An interviewer asks when the table should stay, and when a document fits.

## Definition

NoSQL, in this chapter, means you are allowed to skip a table of fixed columns. MongoDB is a document store. A document is one JSON object. A collection is a set of those documents. Documents in one collection can carry different fields. One document can have a size. The next one can omit size.

This CI run has no MongoDB server. The query that runs is the SQL row of the same facts. Id 1, name dosa, price 120. The build checks that row. The document story uses these numbers, so you can see both shapes on one dish.

A document is not a table. A collection is not forced through a foreign key. MongoDB does not reject a bad id by your rule unless the application checks it. Postgres and MySQL can reject it with a foreign key. That is a large difference.

Postgres can store JSON. `jsonb` is the binary form, and you can index it. MySQL's JSON type can store an object too. Both still want columns when you ask for a join and a constraint. A JSON column is a fair place for an extra field. Take the whole table back when you filter and join on the pieces.

Choose a document when you read the whole object by id, and the shape changes from row to row. Embed the part you always load together. The sizes of a dosa can live inside that object. Keep a reference for a city that many menus use. Copy the city name into every document, and one rename leaves old copies behind. That is the same drift normalization showed, now inside an object.

Choose a table when you filter on price, join to a city, and the price must live in one place. The dosa row in this course is that tool. A document can exist beside it. Keep the row. Pick the store for the question.

A write of one document is atomic. The whole object lands, or it does not. A transaction across many documents has existed since MongoDB 4.0. It is a separate tool from the short transfer you write on Postgres every day. On MongoDB, first check whether one document is enough. If it is, one write is atomic. If you need many documents, the transaction is a different tool, and it comes with a longer lock.

The output of this build is SQL. The header is `id|name|price` and the line is `1|dosa|120`. A Mongo shell does not run here. You can still read the document as JSON: name dosa, price 120, and maybe an array of sizes. The SQL row does not hold that array in a column unless you add a JSON column. Both shapes are sound, for different questions.

MySQL and Postgres can store JSON in this chapter, and they still ask for a schema when you want a join. MongoDB does not ask for the schema first. The application has to catch a bad type itself. That is the freedom. That is also the risk.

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
