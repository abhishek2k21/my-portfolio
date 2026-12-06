---
title: "Four kinds of NoSQL"
slug: nosql-kinds
section: nosql-kafka
description: "Tell document, key-value, column, and graph apart with small prints. No server is running."
tags: [nosql, document, key-value, graph]
---

## Introduction

NoSQL means you do not force every piece of data into one shape of tables and joins. Four common shapes exist. A document is a record like JSON, such as a menu name and a price together. Key-value is one key to one value, such as a session id to a user id. A column store keeps a row as many separate columns, and many of them may be empty. A graph is nodes and edges, such as Asha ordered a thali. This file is not an internal database from Amazon. The program is a concept model, because no database server is running here.

The first program prints four lines, one for each shape. The second program runs two edges and shows a lookup from Asha to thali. Both are Java collections, not MongoDB or Neo4j. When you name a shape in an interview, add a one sentence question: do you read a whole document at once, by one key, by many columns, or by a relationship? On the wrong shape the query becomes hard. On the right shape that question is direct.

## 1. Document

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Document
subtitle: Like Amazon showing a menu kept in one record
nodes: Doc | Field | Shape
captions: menu | price | flexible
pill: ok | focus
step: 1. Doc | The doc is the whole menu piece. | focus: 0
step: 2. Field | Fields name and price live in that same piece. | focus: 1
step: 3. Shape | The next document's shape can differ. | focus: 2
:::

### 1.1 One record, many fields

:::steps
title: One record, many fields
subtitle: Like Amazon and One record, many fields
nodes: Doc | Field | Shape
captions: menu | price | flexible
pill: ok | focus
step: 1. Doc | The doc is the whole menu piece. | focus: 0
step: 2. Field | Fields name and price live in that same piece. | focus: 1
step: 3. Shape | The next document's shape can differ. | focus: 2
:::

In a document store a collection is a list of documents. Each document keeps its own fields. One menu can have spice and the next one can omit it. You do not have to fill the same columns on every row the way a table does. This is called a flexible schema. The benefit is that a new field can arrive without a migration of old rows. The cost is that you cannot assume price is in every document. Code has to handle a missing field. SQL NOT NULL is not automatic here.

A document is a good fit when you want one screen of data in one read. A menu's name, price, and items together. The need for a join drops. A document is a poor fit when many documents share one balance and you update it every time. That work is direct in tables and transactions. This chapter's print only shows the shape: document menu name=thali price=180. No query engine ran. The next chapter opens documents further.

### 1.2 A collection is not a table

:::steps
title: A collection is not a table
subtitle: Like Amazon and A collection is not a table
nodes: List | Id | Miss
captions: docs | r1 | field
pill: ok | focus
step: 1. List | A list of documents sits under one name. | focus: 0
step: 2. Id | An id finds one document. | focus: 1
step: 3. Miss | If a field is missing, code must choose a default. | focus: 2
:::

People call a collection a table. It is close, and it is not the same. A table writes the column list in advance. A collection does not. An id should still exist, or you cannot find the document again. Do not make the id the business price. Price changes. An id does not. This is the same owner question as in the design chapters, now on storage. The first program's print has no id, only the shape. An id arrives in later chapters.

Flexible does not mean there is no rule. You keep the check in the application: price is a number and it is above 0. The database will not run that check every time. The team has to write it down. Otherwise one document stores price as a string and another as a number, and the sum breaks. Schema-less means the schema lives in the application. Say this line in an interview. Otherwise people hear flexible and delete validation.

## 2. Key-value and column

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Key-value and column
subtitle: Like Amazon showing a session key and separate columns
nodes: Key | Value | Fast
captions: session | user42 | lookup
pill: ok | focus
step: 1. Key | The key is session:s1. | focus: 0
step: 2. Value | The value is user42. | focus: 1
step: 3. Fast | It is fast because there is no search in the middle, only the key. | focus: 2
:::

### 2.1 One key, one value

:::steps
title: One key, one value
subtitle: Like Amazon and One key, one value
nodes: Key | Value | Fast
captions: session | user42 | lookup
pill: ok | focus
step: 1. Key | The key is session:s1. | focus: 0
step: 2. Value | The value is user42. | focus: 1
step: 3. Fast | It is fast because there is no search in the middle, only the key. | focus: 2
:::

A key-value store has one question: what is the value of this key? A session, a cache, and a cart id fit here. You cannot ask for a range of prices, because the value is closed inside. If you want to query a field inside, this shape is wrong. Use a document or a table. Make the key the whole question, such as session:s1. Keep the value small. A large value is copied on every get. The print key-value session:s1 to user42 is this idea.

A key-value store often has no secondary index. That means you cannot find the key from the value without reading every key. So finding a session from a user id is hard if the key is the session id. If you need the reverse lookup, keep a second key, user42:sessions. You must update both keys. Say this cost. A shape does not become cheap. It makes one question cheap and another expensive.

### 2.2 Columns apart

:::steps
title: Columns apart
subtitle: Like Amazon and Columns apart
nodes: Row | Col | Sparse
captions: user42 | city | empty ok
pill: ok | focus
step: 1. Row | The row is user42. | focus: 0
step: 2. Col | Columns name and city are written apart. | focus: 1
step: 3. Sparse | Sparse means many columns may stay empty. | focus: 2
:::

A column store, in the spirit of Cassandra, keeps data as columns under a row key. You can read one column without lifting a whole wide row. If many columns are empty, they do not have to be stored. That is sparse. Time series and a large number of events sit well here. Joins are weak. If your question joins many tables, this shape is hard from the start. The print column user42 name=Asha city=Pune is a small row, not an engine.

Do not mix column and document. A document brings the whole piece at once. A column brings one named part. Both can be flexible. The question differs: do you want the whole JSON of a screen, or only the city of a user? For a screen, use a document. For only the city, and for many rows, think about columns. In an interview, choose with one example, not with a definition alone. We do not have many rows here. We only have the idea.

## 3. Graph

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Graph
subtitle: Like Amazon showing an edge run from Asha to thali
nodes: Asha | Ordered | Thali
captions: person | verb | item
pill: ok | focus
step: 1. Asha | Asha is one node. | focus: 0
step: 2. Ordered | Ordered is the name of the edge in the middle. | focus: 1
step: 3. Thali | Thali is the other node. | focus: 2
:::

### 3.1 Node and edge

:::steps
title: Node and edge
subtitle: Like Amazon and Node and edge
nodes: Asha | Ordered | Thali
captions: person | verb | item
pill: ok | focus
step: 1. Asha | Asha is one node. | focus: 0
step: 2. Ordered | Ordered is the name of the edge in the middle. | focus: 1
step: 3. Thali | Thali is the other node. | focus: 2
:::

A graph store keeps nodes and edges. An edge has a direction: from Asha toward thali, named ordered. A second edge goes from Kabir to idli. A lookup that starts at Asha finds thali. This fits when the question is about a relationship: what did this person eat, which people ate this item, how far is the path between two people. In a table that is many joins. In a graph it is a walk. The print shows two edges and one lookup. There is no graph server. There are arrays.

A graph is expensive when your question is only one document by one id. An edge is useless there. Asha's menu will come straight from a document. Bring a graph when you walk a second and a third relationship, such as what Asha's friends ordered. For one hop a foreign key is enough. At two or three hops, think about a graph or careful SQL. Do not call one hop a graph only because an arrow is visible. An arrow was already in the UML chapter.

Two edges print, and a lookup from Asha finds thali. This is a concept model.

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

**Expected output**

```output
Asha -[ordered]-> thali
Kabir -[ordered]-> idli
lookup Asha -> thali
```

### 3.2 The four shapes together

:::steps
title: The four shapes together
subtitle: Like Amazon and The four shapes together
nodes: Ask | Pick | Stop
captions: question | shape | no server
pill: ok | focus
step: 1. Ask | Ask whether you need a whole record, one key, one column, or a relationship. | focus: 0
step: 2. Pick | Pick the shape of that question. | focus: 1
step: 3. Stop | Stop here. A server does not start. | focus: 2
:::

StoreKindsDemo prints four lines and finishes. No port opens. The concept-model comment is there so the page does not claim that Mongo or Neo4j ran. You are recognizing a shape. Implementation is a later chapter, and we will not start a server there either. In an interview, shape first, then the product name. If you start from the product name, you will say Cassandra when the question was a document.

One system can keep all four for different data. A session in key-value, a menu in a document, events in columns, and friends in a graph. Stuffing all of them into one store is often wrong. Even so, do not open four databases on a new project. Start with one, the one that makes the biggest question direct. Add the rest when that question starts to hurt. The choosing chapter will return to this. For now, only the names and a one line print.

Four lines: document, key-value, column, and graph. No server.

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

**Expected output**

```output
document menu name=thali price=180
key-value session:s1 -> user42
column user42 name=Asha city=Pune
graph Asha -[ordered]-> thali
```

## 4. The wrong shape

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The wrong shape
subtitle: Like Amazon showing a range query kept off a key-value store
nodes: Range | Key | Doc
captions: prices | no | yes
pill: ok | focus
step: 1. Range | A range looks for prices from 100 to 200. | focus: 0
step: 2. Key | A key does not open that range directly. | focus: 1
step: 3. Doc | A document or a table can filter on that field. | focus: 2
:::

### 4.1 The question first

:::steps
title: The question first
subtitle: Like Amazon and The question first
nodes: Range | Key | Doc
captions: prices | no | yes
pill: ok | focus
step: 1. Range | A range looks for prices from 100 to 200. | focus: 0
step: 2. Key | A key does not open that range directly. | focus: 1
step: 3. Doc | A document or a table can filter on that field. | focus: 2
:::

If you ask a session store which prices sit between 100 and 200, you will read every value. That is not the job of key-value. It is the job of a document filter or SQL. The other way, looking up a session from SQL on every request, will run, but key-value keeps that one question small. Match the shape to the question. Do not match the product to a resume. This line is strong in an interview because you are willing to refuse.

A sum of prices can be awkward on a graph. An edge walk is not built for a sum. That aggregation is direct on a table or a document. Every shape has one bad question. Remember it, so you do not only say the good question. The bad question for a document is a shared balance. The bad question for key-value is a query inside the value. The bad question for columns is a large number of joins. The bad question for a graph is a simple total. Four bad questions, four shapes.

### 4.2 The next chapter is a document

:::steps
title: The next chapter is a document
subtitle: Like Amazon and The next chapter is a document
nodes: Menu | Embed | Ref
captions: one read | inside | city
pill: ok | focus
step: 1. Menu | A menu will keep items inside one document. | focus: 0
step: 2. Embed | Embed is for a small array. | focus: 1
step: 3. Ref | A ref is for a shared city. | focus: 2
:::

This chapter gave four names and two small prints. No port, no password, no cluster. The next chapter will show a document in the Mongo style: a collection, one restaurant, an embedded menu. That will also be a concept model. A server will not start. You will see the difference between embed and reference. Here the only point is that a document is a whole piece. What to keep inside is the next decision.

Remember: a flexible schema does not end validation. Key-value does not query inside the value. A column store can be sparse and weak at joins. A graph walks relationships, not a sum. Do not memorize these four lines as a chant. One menu, one session, one city column, one ordered edge. Four examples, four shapes. A company's private store count is not here.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A document is one record with its own fields, like a menu. | Flexible schema.
line: Key-value answers one key. It does not search inside the value. | session:s1.
line: A column store can skip empty columns. Joins are the weak part. | Sparse.
line: A graph walks edges. Asha ordered thali is one edge. | A lookup, not a server.
line: I match the shape to the question, not the product to a resume. | Refuse the wrong shape.
line: Flexible does not mean I skip the price check. | Validation stays in the app.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Document.** In a document store a collection is a list of documents. Each document keeps its own fields. One menu can have spice and the next one can omit it. You do not have to fill the same columns on every row the way a table does. This is called a flexible schema. The benefit is that a new field can arrive without a migration of old rows. The cost is that you cannot assume price is in every document. Code has to handle a missing field. SQL NOT NULL is not automatic here.
- **2. Key-value and column.** A key-value store has one question: what is the value of this key? A session, a cache, and a cart id fit here. You cannot ask for a range of prices, because the value is closed inside. If you want to query a field inside, this shape is wrong. Use a document or a table. Make the key the whole question, such as session:s1. Keep the value small. A large value is copied on every get. The print key-value session:s1 to user42 is this idea.
- **3. Graph.** A graph store keeps nodes and edges. An edge has a direction: from Asha toward thali, named ordered. A second edge goes from Kabir to idli. A lookup that starts at Asha finds thali. This fits when the question is about a relationship: what did this person eat, which people ate this item, how far is the path between two people. In a table that is many joins. In a graph it is a walk. The print shows two edges and one lookup. There is no graph server. There are arrays.
- **4. The wrong shape.** If you ask a session store which prices sit between 100 and 200, you will read every value. That is not the job of key-value. It is the job of a document filter or SQL. The other way, looking up a session from SQL on every request, will run, but key-value keeps that one question small. Match the shape to the question. Do not match the product to a resume. This line is strong in an interview because you are willing to refuse.

## Practice Questions

1. What is one question for each of the four NoSQL shapes?

:::answer
**Answer:** A document is a whole record. A key is one key. A column is one part. A graph is a relationship.

1. A menu is a document.
2. A session is key-value.
3. Asha ordered thali is an edge.

**Edges:** A price range is not direct on key-value.
:::

2. What does a flexible schema mean?

:::answer
**Answer:** Fields do not have to be the same on every document. Validation stays in the application.

1. One menu has spice and the next does not.
2. Price can be missing.
3. A mix of string and number breaks a sum.

**Edges:** Schema-less does not mean the rules are gone.
:::

3. When is a graph overkill?

:::answer
**Answer:** When the question is one document by one id. One hop works with a foreign key.

1. Think about a graph at two or three hops.
2. A sum of prices is a bad question for a graph.
3. A visible arrow is not proof of a graph.

**Edges:** The lookup from Asha to thali is a small walk.
:::

4. Why is a column store called sparse?

:::answer
**Answer:** Empty columns do not have to be stored. Only a written city or name is kept.

1. One column can be read without a whole wide row.
2. Joins are weak.
3. This is not a document, which brings the whole piece.

**Edges:** A time series can sit here. A small menu should not.
:::

5. When do you need a second key in key-value?

:::answer
**Answer:** When the lookup is reversed, from user to session. The key does not come from the value directly.

1. session:s1 is user42.
2. user42:sessions is the second key.
3. Both must be updated.

**Edges:** One question becomes cheap and another becomes expensive.
:::

6. Why is the program not a server?

:::answer
**Answer:** No port opens. Java arrays show the shape. The comment says concept-model.

1. Mongo or Neo4j are not running here.
2. The print is four lines or two edges.
3. Say the product name after the shape.

**Edges:** Do not invent a cluster count.
:::

## Assignment

Write a small concept model that prints four lines: a document menu, a session key, a city column, and an ordered edge. Then write a method that looks up an item from Asha and prints thali. Do not open a socket. In a comment, say which question is wrong on key-value, such as a price range. For a flexible field, do not quietly treat a missing price as zero. Print one line missing price.

## Q&A

:::qa
Does NoSQL mean SQL is finished?
---
No. It means not every question wants a table join. A session comes from one key. A menu comes from a document. A relationship comes from a graph. A balance still stays safe in a table.

The wrong shape makes a question expensive. A range query on key-value reads every value. A shared balance on documents is updated again and again. Choose the shape from the question.
:::

:::qa
What is the difference between a document and key-value?
---
A document has fields inside that you can filter, such as price. A key-value value is closed. You give the key, you get the value, and a field inside is not a query.

A session is key-value. A menu is a document. Stuffing both into one shape either makes the query expensive or the update expensive. One question, one shape.
:::

:::qa
Why not just call a column store a table?
---
A table thinks of a whole row at once and joins are strong. A column store can read one column apart and skip empty columns. Wide events sit here.

Joins are weak. If your main question is joining many tables, think about SQL from the start. The print is only a small row, not an engine.
:::

:::qa
When should you choose a graph?
---
When you want an answer by walking two or three relationships, such as friends' orders. One hop is done with a foreign key. A graph is useless for only one menu id.

A sum of prices is not a good graph question. Keep that on a table or a document. A visible arrow is not enough. A UML arrow was also an arrow.
:::

:::qa
Why does a flexible schema not remove validation?
---
The database does not promise that price is a number on every document. The application has to write the check. Otherwise one price is a string and another is a number, and the sum breaks.

Do not quietly turn a missing field into zero unless that is the rule. Missing is different from zero. Say this split in an interview.
:::

:::qa
Why are these programs not a real database?
---
There is no server, port, or cluster. Java arrays print the shape. The comment says concept-model so the page does not lie that Mongo ran.

The real product name comes after the shape. First the question: a whole record, one key, one column, or a relationship. Then the name. A company's store count is not here.
:::

