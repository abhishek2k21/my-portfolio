---
title: "Four shapes of NoSQL"
slug: nosql-kinds
section: nosql-kafka
description: "Document, key-value, wide-column, and graph answer different questions. Pick the shape from the question."
tags: ["nosql", "document", "key-value", "graph"]
code: none
template: concept
---

## Why it matters

Not every fact fits in tables and joins. A session comes back from one key. A menu lives in one record. A friendship walks edges. The wrong shape makes you read the whole list. The right shape makes the same question direct. An interviewer asks for the four names and for one bad question. Where you'll see this in a real job, a new screen picks the shape first, and the product name comes after that.

## Definition

NoSQL means a question does not have to be a table join. There are four common shapes. In English they are document, key-value, wide-column, and graph. A document is a JSON record, such as a menu name and a price together. Key-value is one key to one value, such as a session id to a user id. Wide-column keeps rows under a partition key. A graph is nodes and edges.

A small example: the menu `{ "name": "thali", "price": 180 }` is a document. `session:s1` to `user42` is key-value. They are not the same shape.

## How it works

### A document is one record

A document database keeps collections. A collection is a list of documents. One document can hold fields and arrays. Annapurna's menu, idli and dosa, can sit in that one document, because the menu belongs to that restaurant and it is small. `findOne` brings the whole record in one read. You do not need a join when the screen wants that one record.

A document hurts when many documents change one shared fact. If you copy the city name into a hundred restaurants, a rename writes a hundred places. Keep that shared fact in another collection and point at it with an id. That question is the next chapter. Here, take a document when one screen reads one record.

### Key-value is one slot

A key-value store joins one key to one value. Sessions, caches, and counters live in this shape. `GET session:s1` returns `user42` directly. You do not ask for fields in the middle. The value can be a string, and you can put structure inside that string. The store does not understand the structure. It keeps bytes.

Key-value is the wrong tool when you want every key where `city = Pune`. The store goes from key to value. A search inside the value is not its job. A range, a join, and a report want another shape.

### Wide-column and graph

A wide-column store uses the partition key to choose a node, and clustering columns order the rows in that partition. Time series and a large number of events sit well here. Joins are weak. If the question joins many tables, this shape is hard from the start. Cassandra is a product in this family. Its CQL comes in a later chapter. Remember the shape here.

A graph keeps nodes and edges. The question is who is connected to whom. `MATCH (a)-[:ORDERED]->(b)` is that question in the graph language. The same question becomes several joins in a table. Take a graph when the relationships are the data. Do not open a graph for a menu price.

| | Document | Key-value | Wide-column | Graph |
| --- | --- | --- | --- | --- |
| What it is | A JSON record | One key, one value | Ordered rows in a partition | Nodes and edges |
| Syntax | `findOne` | `GET key` | `SELECT` by partition key | `MATCH` an edge |
| When to use | One screen, one record | Session, cache, counter | Many events, one key | A question about links |
| Speed or memory | The whole document in one read | One key, direct | One partition, direct | Neighbours, direct |
| Common pitfall | Copying a shared fact | Searching inside the value | Asking for a join | Turning a menu into a graph |

Which one should you pick? Take the shape of the question you ask every day. The product name comes after that shape.

## Example

These are real commands for the four shapes. Guess which question each command answers before you read the sample.

A document. In `mongosh`, one restaurant and its menu.

```javascript
db.restaurants.insertOne({
  _id: "r1",
  name: "Annapurna",
  menu: [
    { name: "idli", price: 40 },
    { name: "dosa", price: 70 }
  ]
})
db.restaurants.findOne({ _id: "r1" }, { name: 1, menu: 1 })
```

Sample result:

```output
{
  _id: "r1",
  name: "Annapurna",
  menu: [
    { name: "idli", price: 40 },
    { name: "dosa", price: 70 }
  ]
}
```

Key-value. `redis-cli` keeps a session as one string.

```sh
SET session:s1 user42
GET session:s1
```

```output
OK
user42
```

Wide-column. The partition key is `user_id`. Clustering on `event_time` orders the rows.

```cql
CREATE TABLE lesson.events (
  user_id text,
  event_time timestamp,
  action text,
  PRIMARY KEY ((user_id), event_time)
);
```

A graph. Which customer placed which order.

```cypher
MATCH (c:Customer {id: "u1"})-[:PLACED]->(o:Order)
RETURN o.id
```

```output
o1
```

`findOne` brings the whole menu in one read. `GET` returns only the session value. The CQL table is for the events of one partition. `MATCH` follows a relationship. The four commands ask different questions.

Try it yourself. Why keep a login session out of a document collection, when the menu stays in one?

:::answer
A session asks for one user id from one key. `GET session:s1` is direct. A menu asks for a name and prices on one screen, so a document fits. A document for the session opens a query language for a single key.
:::

## Common mistakes

- Saying the product name first and thinking about the shape later.
- Copying a shared city name into every document.
- Searching `city = Pune` in a key-value store.
- Turning a long event list into a graph.
- Opening four databases on day one of a new project.

## Summary

- **Four shapes.** Document, key-value, wide-column, and graph answer different questions.
- **Document.** One screen reads one JSON record, such as Annapurna's menu.
- **Key-value.** `GET session:s1` returns `user42`. It does not search inside the value.
- **Wide-column.** The partition key chooses the node. Clustering orders the rows in that partition.
- **Graph.** `MATCH` follows edges. A question about links is direct here.

The next chapter is Document and embed, where a small menu stays inside the document and a shared city is an id.

## Practice

1. You have a login session and a restaurant menu. Which shape do you use for each, and what is the command?

:::answer
The session is key-value. `SET session:s1 user42` and `GET session:s1`. The menu is a document. `insertOne` with the menu array, and `findOne` by that `_id`. Do not put the session in the menu collection.
:::

2. Why should you not pull every key where `city = Pune` from a key-value store?

:::answer
A key-value store goes from key to value. Searching inside the value is not its job. You would read every key. If you look up by city, use a document or a table, where city is a field and can have an index.
:::

## Interview Q&A

:::qa
What does NoSQL mean?
---
A question does not have to be a table join. There are four common shapes: document, key-value, wide-column, and graph. You name the daily question first, then the shape, then the product. One database is not right for every question.
:::

:::qa
What is the difference between a document and key-value?
---
A document is a JSON record. `findOne` returns the name and the menu together. Key-value is one key to one value. `GET session:s1` returns a user id. Key-value does not search inside the value. A document can filter on a field.
:::

:::qa
When do you pick wide-column?
---
When many events sit under one key and you want them in order. The partition key chooses the node. Clustering orders the rows. Joins are weak, so a question that joins many tables is hard here.
:::

:::qa
When do you pick a graph, and when do you not?
---
When the question is about a relationship, such as which customer placed which order. MATCH follows an edge. Do not open a graph for a menu price. That is a document or a table. A graph is expensive when you only want one record.
:::
