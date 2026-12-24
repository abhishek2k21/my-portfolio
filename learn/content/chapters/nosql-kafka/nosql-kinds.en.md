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

Not every dataset fits cleanly into relational tables and joins. A login session is fetched from a single key, a restaurant menu lives inside one self-contained record, and a social graph walks connected edges. Picking the wrong shape forces you to scan entire lists, whereas picking the right shape makes the daily query direct. Interviewers ask for the four NoSQL shapes and an example of a mismatch, and in production you choose the data shape first and the product name second.

## Definition

NoSQL covers data models designed for access patterns that do not center on relational table joins. The four common shapes are *document*, *key-value*, *wide-column*, and *graph*: a document holds a JSON-like record such as a menu with its prices, key-value maps one key directly to one value like a session ID to a user ID, wide-column stores ordered rows under a partition key, and a graph models nodes and edges.

For example, `{ "name": "thali", "price": 180 }` fits a document store, while `session:s1` mapping to `user42` fits a key-value store.

## How it works

### A document is one record

A document database organizes data into collections of documents, where a single document can hold nested fields and arrays. Annapurna's menu of idli and dosa fits in one document because it is small and belongs only to that restaurant, letting `findOne` fetch the whole record in a single read with no join.

Documents become painful when many records duplicate a shared fact: copying a city name into a hundred restaurants turns a rename into a hundred writes. Instead, keep shared data in another collection and reference it by ID (covered in the next chapter)—use a document when one screen reads one self-contained record.

### Key-value is one slot

A key-value store maps one key directly to one value, making it ideal for sessions, caches, and counters. Calling `GET session:s1` returns `user42` straight away without querying nested fields. Even if you serialize structured text into that value, the store treats it purely as opaque bytes.

Key-value is the wrong fit when you want to search across values, such as finding every key where `city = Pune`. Because the store only looks up by key, range queries, joins, and analytical reports belong in a different shape.

### Wide-column and graph

A wide-column store uses a partition key to pick a node and clustering columns to order rows within that partition, making it great for time-series data and high-volume event streams. Joins are not its strength, so avoid it when queries must join many tables; Cassandra belongs to this family and we cover its CQL syntax later.

A graph database stores nodes and edges to answer who connects to whom. A query like `MATCH (a)-[:ORDERED]->(b)` traverses relationships directly instead of chaining multiple table joins, so choose a graph when relationships are the core data—not for looking up a menu price.

| | Document | Key-value | Wide-column | Graph |
| --- | --- | --- | --- | --- |
| What it is | A JSON record | One key, one value | Ordered rows in a partition | Nodes and edges |
| Syntax | `findOne` | `GET key` | `SELECT` by partition key | `MATCH` an edge |
| When to use | One screen, one record | Session, cache, counter | Many events, one key | A question about links |
| Speed or memory | The whole document in one read | One key, direct | One partition, direct | Neighbours, direct |
| Common pitfall | Copying a shared fact | Searching inside the value | Asking for a join | Turning a menu into a graph |

Which one should you pick? Take the shape of the question you ask every day. The product name comes after that shape.

In practice, most applications start with one primary store—often a relational database or a document store—and add a second shape like Redis only when a clear bottleneck appears, such as session lookups or rate limiting. Avoid introducing wide-column or graph databases on day one unless your daily queries genuinely require time-ordered partition scans or multi-hop edge traversals, because every extra store adds operational overhead, backups, and failure modes to monitor.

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
