---
title: "Four kinds of NoSQL"
slug: nosql-kinds
section: nosql-kafka
description: "Document, key-value, column, and graph each answer a different question. Choose the shape from the question, not from a product name."
tags: ["nosql", "document", "key-value", "graph"]
code: java
template: concept
---

## Why it matters

Not every piece of data sits in one shape of tables and joins. A session comes from one key. A menu comes as one record. A relationship walks edges. On the wrong shape a range query reads every value, and on the right shape that same question is direct. An interviewer asks for the four names and one bad question. Where you'll see this in a real job, a new screen chooses a shape first, and the product name comes after that.

## Definition

NoSQL means that not every question wants a table join. There are four common shapes, and the English names are document, key-value, column, and graph. A document is a record like JSON, such as a menu name and a price together. Key-value is one key to one value, such as a session id to a user id. A column store keeps separate columns under a row key. A graph is nodes and edges.

A small example: menu `name=thali price=180` is a document. `session:s1` to `user42` is key-value. Those two are not one shape.

## How it works

### A document keeps its own fields

In a document store a collection is a list of documents. Each document keeps its own fields. One menu can have spice and the next one can omit it. A table writes the column list in advance. A collection does not. This is called a flexible schema. A new field can arrive without a migration of old rows. The cost is that you cannot assume price is on every document. Code has to handle a missing field. SQL `NOT NULL` is not automatic here.

Flexible does not mean there is no rule. Price should be a number and it should be above 0. That check stays in the application. The database does not run that check on every document. One document will store price as a string and another as a number, and the sum breaks. Schema-less means the schema lives in the application. Do not quietly turn a missing price into zero. Missing is different from zero.

An id should still exist, or you cannot find the document again. Do not make the id the price. Price changes. An id does not. A document is a good fit when one screen arrives in one read. A document is a poor fit when many documents share one balance. A shared balance is the bad question for this shape. That work is direct in a table and a transaction.

### A key is closed, and a column store is sparse

A key-value store has one question: what is the value of this key? A session, a cache, and a cart id fit here. You cannot ask for a price range, because the value is closed inside. If you ask for a range, you will read every value. Make the key the whole question, such as `session:s1`. Keep the value small. A large value is copied on every get. A secondary index is often missing. The key does not come from the value unless you read every key. Finding a session from a user id is hard when the key is the session id. If you need the reverse lookup, keep a second key, `user42:sessions`. You must update both keys. One question becomes cheap. The other becomes expensive.

A column store keeps data as columns under a row key. You can read one column without lifting a whole wide row. If many columns are empty, they do not have to be stored. That is sparse. Time series and a large number of events sit well here. Joins are weak. Joining many tables is the bad question for this shape. A document brings the whole piece at once. A column brings one named part. If you want the whole JSON of a screen, take a document. If you want only the city, and there are many rows, take a column store. Cassandra is a product of this column shape. The partition key comes in a later chapter. The print here is only this: on `user42`, name is Asha and city is Pune.

### A graph is a walk, not a total

A graph store keeps nodes and edges. An edge has a direction. It goes from Asha toward thali, and the name is `ordered`. A second edge goes from Kabir to idli. A lookup that starts at Asha finds thali. This fits when the question is about a relationship: who ate what, and how far the path is between two people. In a table that is many joins. In a graph it is a walk. For one hop a foreign key is enough. At two or three hops, a graph or careful SQL is the tool. Do not call one hop a graph only because an arrow is visible. A sum of prices is the bad question for a graph. An edge walk is not built for a sum. That total is direct on a table or a document.

| | Document | Key-value | Column | Graph |
| --- | --- | --- | --- | --- |
| What it is | A record with its own fields | One key, one closed value | Columns under a row key | Nodes and directed edges |
| Syntax | A collection and a document | get `session:s1` | One column name | `Asha -[ordered]-> thali` |
| When to use | One screen, one read | Session, cache, cart id | Time series, one part | A relationship of two or three hops |
| Speed or memory | The whole document is lifted | A large value is copied on every get | An empty column is not stored | The walk grows with the hops |
| Common pitfall | A shared balance updated again and again | A range inside the value reads every value | A large number of joins | A simple total |

Which one should you pick? If one screen should arrive in one read, pick a document. If you need the latest value of one key, pick key-value. If you need one named part and many rows, pick a column store. If you must walk two or three relationships, pick a graph.

One system can keep all four shapes for different data. Do not open four databases on a new project. Take the one shape that makes the biggest question direct. Add the rest when that question starts to hurt. Match the shape to the question, not the product to a resume. Say the shape first, then the name. Both programs are Java arrays. No port opens. The comment says `concept-model`. No database process is running here.

## Example

Four lines arrive in one list. Is the first line a document or a key? Guess before you look.

```java StoreKindsDemo.java run
public class StoreKindsDemo {
    public static void main(String[] args) {
        // concept-model: four store shapes in memory. No database server is running.
        System.out.println("document menu name=thali price=180");
        System.out.println("key-value session:s1 -> user42");
        System.out.println("column user42 name=Asha city=Pune");
        System.out.println("graph Asha -[ordered]-> thali");
    }
}
```

Is the first line the menu document or the session key? Guess.
**Expected output**

```output
document menu name=thali price=180
key-value session:s1 -> user42
column user42 name=Asha city=Pune
graph Asha -[ordered]-> thali
```

The first line is the whole menu, name and price together. The second line is one key to one user id. There is no field query inside the value. The third line is two columns on one row key. The fourth line is one directed edge. No server sits behind these lines.

Two edges print. Does the lookup from Asha return thali or idli? Guess.

```java GraphLookupDemo.java run
public class GraphLookupDemo {
    public static void main(String[] args) {
        // concept-model: a tiny graph of who ordered what. Not a graph database.
        String[][] edges = {{"Asha", "ordered", "thali"}, {"Kabir", "ordered", "idli"}};
        for (String[] edge : edges) {
            System.out.println(edge[0] + " -[" + edge[1] + "]-> " + edge[2]);
        }
        System.out.println("lookup Asha -> thali");
    }
}
```

Does Asha's edge end at thali or at idli? Guess.
**Expected output**

```output
Asha -[ordered]-> thali
Kabir -[ordered]-> idli
lookup Asha -> thali
```

The first edge goes from Asha to thali. The second goes from Kabir to idli. The lookup starts at Asha, so thali is the result. Idli is not on that walk. These are arrays, not a graph server.

Try it yourself. The value of `session:s1` is `user42`. Why does a menu priced from 100 to 200 not come straight from this key?

:::answer
The value is closed inside. A range means reading every value. That is the bad question for key-value. A price filter on a menu is direct on a document or a table. Make the key the whole question, such as a session id, and do not ask for a field inside.
:::

## Common mistakes

- Hearing flexible and deleting the price check, so a mix of string and number breaks the sum.
- Quietly treating a missing price as zero. Missing is different from zero.
- Asking key-value for a price range, then calling a full scan an index.
- Calling a one-hop foreign key a graph, only because an arrow is visible.
- Opening four databases on a new project, when one shape already makes the biggest question direct.

## Summary

- **Document.** Each document keeps its own fields, and price can be missing, so the check stays in the application.
- **Key-value.** One key returns one closed value, and a range inside it reads every value.
- **Column.** Empty columns are not stored, and a large number of joins makes this shape weak.
- **Graph.** Two or three hops are a walk, and a simple total is the bad question for this shape.
- **One first.** The biggest question picks one shape. A second store arrives when that question starts to hurt.

The next chapter is Documents and embed, where a small menu stays inside the document and a shared city is joined by id.

## Practice

1. What is one bad question for each of the four shapes?

:::answer
The bad question for a document is a shared balance. The bad question for key-value is a range inside the value. The bad question for a column store is a large number of joins. The bad question for a graph is a simple total. The good questions differ: one screen, one key, one column, or two or three hops.
:::

2. When do you need the second key `user42:sessions`, and what does it cost?

:::answer
When the key is `session:s1` and you want to find the session from the user. The key does not come from the value directly. The second key keeps the reverse lookup. Both keys must be written on every update. One question becomes cheap, and the other becomes expensive.
:::

## Interview Q&A

:::qa
Does NoSQL mean SQL is finished?
---
No. It means not every question wants a table join. A session comes from one key, a menu comes from a document, and a relationship comes from a graph. A balance still stays direct in a table. The wrong shape makes a question expensive, such as a range on key-value that reads every value.
:::

:::qa
What is the difference between a document and key-value?
---
A document has fields inside, such as price, and you can filter them. A key-value value is closed. You give the key and you get the value. A field inside is not a query. A session is key-value. A menu is a document. Stuffing both into one shape makes either the query expensive or the update expensive.
:::

:::qa
Why not just call a column store a table?
---
A table thinks of a whole row at once and joins are strong. A column store can read one column apart and skip empty columns. Wide events sit here. Joins are weak. If the main question is joining many tables, think about a table from the start. The print is a small row, not an engine.
:::

:::qa
When should you choose a graph?
---
When you want an answer by walking two or three relationships, such as friends' orders. One hop is done with a foreign key. A graph is useless for only one menu id. A sum of prices is not a good graph question. Keep that on a table or a document. A visible arrow is not enough.
:::
