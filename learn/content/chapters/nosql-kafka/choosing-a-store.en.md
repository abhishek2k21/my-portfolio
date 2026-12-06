---
title: "How to choose a store"
slug: choosing-a-store
section: nosql-kafka
description: "A table for a balance, a document for a menu that changes shape, a key for a session, and a log for events. No server is running."
tags: [nosql, sql, redis, kafka]
---

## Introduction

The question of choosing a store is not the product name. The question is what you do to the data. If a balance must stay correct when many updates happen, use a table. If a menu's shape changes and one screen wants one read, use a document. If you only need the latest value by one key, use key-value. If old events must be read again, use a log. This file is not a catalog from Myntra. The program is a concept model. No database server is running.

The first program joins four jobs to four stores. The second program shows one order as both a row and a document, then says when to use the row and when the document. Both can be true for different questions. A balance update on one order is direct in a row. A whole menu in one read is direct in a document. Forcing both into one store makes one question expensive.

## 1. Four jobs

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Four jobs
subtitle: Like Myntra showing each job joined to a different store
nodes: Balance | Menu | Session
captions: table | document | key
pill: ok | focus
step: 1. Balance | A balance that must stay correct is a table. | focus: 0
step: 2. Menu | A menu whose shape changes is a document. | focus: 1
step: 3. Session | A session by one key is key-value. | focus: 2
:::

### 1.1 The job first

:::steps
title: The job first
subtitle: Like Myntra and The job first
nodes: Balance | Menu | Session
captions: table | document | key
pill: ok | focus
step: 1. Balance | A balance that must stay correct is a table. | focus: 0
step: 2. Menu | A menu whose shape changes is a document. | focus: 1
step: 3. Session | A session by one key is key-value. | focus: 2
:::

PickStoreDemo prints four lines. Balances that must stay correct go to relational tables, because of transactions and constraints. A menu whose shape changes goes to a document store, because fields are not the same on every document. A session lookup by one key goes to key-value, because you do not need a query inside. Fan out of order events goes to a log, because many readers will read again. Four lines, four decisions. No port.

Do not open all four on day one of a project. The biggest question first. If the balance is the business, start with a table, and a session can become Redis later when load arrives. Four databases are four failures. When one question starts to hurt, then a second store. This was the point of the first NoSQL chapter, now with the job. A new store arrives when the current store makes the question expensive, not because of fashion.

Four jobs join four stores: a table, a document, key-value, and a log.

```java PickStoreDemo.java run
public class PickStoreDemo {
    public static void main(String[] args) {
        // concept-model: the job picks the store. This is not a running cluster.
        System.out.println("job=balances that must stay correct -> relational tables");
        System.out.println("job=menu whose shape changes -> document store");
        System.out.println("job=session lookup by one key -> key-value");
        System.out.println("job=fan out order events -> log");
    }
}
```

**Expected output**

```output
job=balances that must stay correct -> relational tables
job=menu whose shape changes -> document store
job=session lookup by one key -> key-value
job=fan out order events -> log
```

### 1.2 The bad question

:::steps
title: The bad question
subtitle: Like Myntra and The bad question
nodes: Join | Range | Replay
captions: tables | not a key | log
pill: ok | focus
step: 1. Join | A join of many tables is direct in SQL. | focus: 0
step: 2. Range | A range on key-value reads every value. | focus: 1
step: 3. Replay | Replay is the job of a log, not of a cache. | focus: 2
:::

Remember one bad question for each store. A very flexible nested menu on a table is sometimes better as a document. A shared balance updated again and again on a document risks a lost update. A price range on key-value reads every value. Finding only the latest session on a log means walking offsets, not a direct key. If you say the bad question, you are not giving a sales pitch. You are choosing.

A graph is not in this list because a daily catalog like a storefront often does not ask for a graph. When the question is two or three hops, such as which things are often bought together, then a graph or careful SQL. One hop is a foreign key. Do not force a graph into the four jobs. A fifth arrives when the walk itself is the question.

## 2. A row or a document

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: A row or a document
subtitle: Like Myntra showing one order shown in two shapes
nodes: Row | Doc | Ask
captions: total | items | which job
pill: ok | focus
step: 1. Row | The row is orders id o1 user Asha total 180. | focus: 0
step: 2. Doc | The document is id o1 user Asha items idli. | focus: 1
step: 3. Ask | Ask first whether this is an update or one read. | focus: 2
:::

### 2.1 The same order, two prints

:::steps
title: The same order, two prints
subtitle: Like Myntra and The same order, two prints
nodes: Row | Doc | Ask
captions: total | items | which job
pill: ok | focus
step: 1. Row | The row is orders id o1 user Asha total 180. | focus: 0
step: 2. Doc | The document is id o1 user Asha items idli. | focus: 1
step: 3. Ask | Ask first whether this is an update or one read. | focus: 2
:::

SqlOrDocDemo prints the row first, then the document. The row has total 180, not the items. The document has items idli, not a balance constraint. Then two lines: choose a row when you join and update a balance. Choose a document when one read should return the whole menu. Both prints are one order. The data is one and the questions are two. You can keep a copy built from the other, but the source should be one. Two sources become two truths.

A sync between two stores can happen by an event. Update the table, then an event on the log, then update the document. That can be at least once, so the document update should be idempotent. That was the delivery chapter. There is no sync in the code here. Only two shapes. When you write the sync, use an id like pay-9. Without an id the second event will change the menu twice.

One order is both a row and a document. The row is for a balance, the document for the whole menu.

```java SqlOrDocDemo.java run
public class SqlOrDocDemo {
    public static void main(String[] args) {
        // concept-model: the same order as a row and as a document.
        System.out.println("row orders id=o1 user=Asha total=180");
        System.out.println("document id=o1 user=Asha items=idli");
        System.out.println("choose row when you join and update a balance");
        System.out.println("choose document when one read should return the whole menu");
    }
}
```

**Expected output**

```output
row orders id=o1 user=Asha total=180
document id=o1 user=Asha items=idli
choose row when you join and update a balance
choose document when one read should return the whole menu
```

### 2.2 One source

:::steps
title: One source
subtitle: Like Myntra and One source
nodes: Write | Copy | Read
captions: table | event | document
pill: ok | focus
step: 1. Write | Write the store that must be correct. | focus: 0
step: 2. Copy | A copy can be the second store, a little later. | focus: 1
step: 3. Read | Read the copy when old data is acceptable. | focus: 2
:::

The source of a balance is the table. A menu screen can read a document if a slightly old price is acceptable. When you build a bill, read the table, not the document, or the total is wrong. This is the denormalize trade. Do not hide it. Under a screen you can say the price can be a few seconds old. Do not write that line on a bill. A bill needs the source.

The source of a session can be Redis because a loss is acceptable: the user will log in again. The source of a balance is not Redis, because eviction is data loss in a cache, not in a table. A log is the source of history, not the source of the latest balance, unless you fold every event again. Folding is a separate job. Do not run it on every request.

## 3. More than one

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: More than one
subtitle: Like Myntra showing a second store added when the first one hurts
nodes: Slow | Wrong | Add
captions: read | shape | second
pill: ok | focus
step: 1. Slow | Slow is when a table is heavy for the latest value of one key. | focus: 0
step: 2. Wrong | Wrong is when a nested menu asks for a migration every time. | focus: 1
step: 3. Add | Add a second store on those signals, not before. | focus: 2
:::

### 3.1 The signal of pain

:::steps
title: The signal of pain
subtitle: Like Myntra and The signal of pain
nodes: Slow | Wrong | Add
captions: read | shape | second
pill: ok | focus
step: 1. Slow | Slow is when a table is heavy for the latest value of one key. | focus: 0
step: 2. Wrong | Wrong is when a nested menu asks for a migration every time. | focus: 1
step: 3. Add | Add a second store on those signals, not before. | focus: 2
:::

Keep the first store while it makes the question direct. If a session comes from a table on every request and it is slow, then key-value. If a new menu field asks for ALTER every week, then think about a document. If order events are needed by many services and the table is polled, then a log. Keeping both Redis and Kafka without a signal is for a resume. In an interview, say the signal. The tool name comes after the signal.

A second store is an operations cost. Backup, monitoring, and on-call all grow. For a small team one Postgres can go further than many NoSQL stores. A JSON column can also keep a menu inside a table until the load is different. That is a middle path. Say it. Do not jump straight to a cluster.

### 3.2 Consistency is separate

:::steps
title: Consistency is separate
subtitle: Like Myntra and Consistency is separate
nodes: Strong | Stale | Say
captions: balance | menu | which
pill: ok | focus
step: 1. Strong | Strong means a balance must not be wrong. | focus: 0
step: 2. Stale | Stale means a menu can be a little old. | focus: 1
step: 3. Say | Say which level each screen has. | focus: 2
:::

Consistency here means whether two reads match. A balance wants strong. A menu can be stale. One database does not make everything strong if you add a cache. A cache brings stale. Say it per screen. Do not call the whole app strong or the whole app eventual. Eventual means it will match after a delay, not never. How long the delay is, there is no number here.

Transactions in a table keep many rows correct together. One document can be atomic, and many documents are not, on many engines. So a balance that touches many rows wants a table. A menu that is one document wants a document. This meets the earlier embed decision. If a balance across many documents asks for one transaction, you are walking back toward a table.

## 4. The name comes later

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: The name comes later
subtitle: Like Myntra showing the question said before Mongo or Kafka
nodes: Ask | Shape | Name
captions: job | store | optional
pill: ok | focus
step: 1. Ask | Ask balance, menu, session, or events. | focus: 0
step: 2. Shape | The shape is a table, a document, a key, or a log. | focus: 1
step: 3. Name | The name Postgres, Mongo, Redis, or Kafka comes after the shape is chosen. | focus: 2
:::

### 4.1 It is not a product map

:::steps
title: It is not a product map
subtitle: Like Myntra and It is not a product map
nodes: Ask | Shape | Name
captions: job | store | optional
pill: ok | focus
step: 1. Ask | Ask balance, menu, session, or events. | focus: 0
step: 2. Shape | The shape is a table, a document, a key, or a log. | focus: 1
step: 3. Name | The name Postgres, Mongo, Redis, or Kafka comes after the shape is chosen. | focus: 2
:::

People start from the product: we will take Kafka. Then they look for a question. Reverse it. The question is reading events again, the shape is a log, and the product can be Kafka or another log. Redis when you need key-value. Mongo when you need a document. Postgres when you need a table. The name can change. The shape stays tied to the question. In an interview, write the shape first.

Versions and licenses are not in this chapter. Do not assume an old feature by naming one version. Our programs do not import those products. They are Java prints. The comment says concept-model. When you add a driver, these four lines are the checklist. Driver syntax wants a different chapter. Here the decision is the point.

### 4.2 NoSQL ends here

:::steps
title: NoSQL ends here
subtitle: Like Myntra and NoSQL ends here
nodes: Four | Two | Stop
captions: jobs | shapes | no server
pill: ok | focus
step: 1. Four | Remember the map of four jobs. | focus: 0
step: 2. Two | Two shapes of one order, a row and a document. | focus: 1
step: 3. Stop | Stop without a server, with the decision. | focus: 2
:::

The end of this module: four NoSQL shapes, document embed, filter and projection, Redis types, cache lock and rate, topic, partition, group, delivery, and this choice. No program is a broker or a database process. They are concept models where a server would have been needed. The next module is CS fundamentals: process, memory, and the network. There will be a small Java trace there too, not a cluster.

A one minute interview answer: balance in a table, menu in a document, session in a key, events in a log. Then one bad question for each. Then a second store only when the first one hurts. We are not writing their database count. Four lines are enough.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A balance that must stay correct belongs in a table. | Transactions.
line: A menu whose shape changes belongs in a document. | One read.
line: A session is one key. A log is for reading events again. | Do not pop the log.
line: I will not open four databases on day one. | Wait for the pain.
line: A bill reads the source. A screen may read a copy. | One truth.
line: The product name comes after the shape. | Question first.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four jobs.** PickStoreDemo prints four lines. Balances that must stay correct go to relational tables, because of transactions and constraints. A menu whose shape changes goes to a document store, because fields are not the same on every document. A session lookup by one key goes to key-value, because you do not need a query inside. Fan out of order events goes to a log, because many readers will read again. Four lines, four decisions. No port.
- **2. A row or a document.** SqlOrDocDemo prints the row first, then the document. The row has total 180, not the items. The document has items idli, not a balance constraint. Then two lines: choose a row when you join and update a balance. Choose a document when one read should return the whole menu. Both prints are one order. The data is one and the questions are two. You can keep a copy built from the other, but the source should be one. Two sources become two truths.
- **3. More than one.** Keep the first store while it makes the question direct. If a session comes from a table on every request and it is slow, then key-value. If a new menu field asks for ALTER every week, then think about a document. If order events are needed by many services and the table is polled, then a log. Keeping both Redis and Kafka without a signal is for a resume. In an interview, say the signal. The tool name comes after the signal.
- **4. The name comes later.** People start from the product: we will take Kafka. Then they look for a question. Reverse it. The question is reading events again, the shape is a log, and the product can be Kafka or another log. Redis when you need key-value. Mongo when you need a document. Postgres when you need a table. The name can change. The shape stays tied to the question. In an interview, write the shape first.

## Practice Questions

1. Which store would you use for a balance?

:::answer
**Answer:** A relational table, because updates must stay correct.

1. A transaction keeps many rows together.
2. Redis eviction is a loss for a balance.
3. A shared balance on a document risks a lost update.

**Edges:** A menu is not a table for that reason, if the shape changes daily and you want one read.
:::

2. Why can a session live in Redis?

:::answer
**Answer:** A loss is acceptable. The user will log in again. It is the latest value of one key.

1. You do not need a range query inside.
2. Do not keep a balance here.
3. TTL is in words. This program has no clock.

**Edges:** Redis can be the source of a session. Not the source of money.
:::

3. Why do events go on a log?

:::answer
**Answer:** Many readers can read again. A pop will not give them that.

1. Do not fold the log into the latest balance on every request.
2. Fan out means giving it to many services.
3. Delivery can duplicate.

**Edges:** Without an id the second event will change things twice.
:::

4. Why can one order be both a row and a document?

:::answer
**Answer:** There are two questions. A balance update is a row. A whole menu in one read is a document.

1. Keep one source.
2. Do not read a bill from the document.
3. A screen can show an old price.

**Edges:** Two sources are two truths.
:::

5. When will you add a second store?

:::answer
**Answer:** When the first question is expensive: a slow session, a weekly migration, a polled table.

1. Do not open four on day one.
2. A JSON column is a middle path.
3. The operations cost grows.

**Edges:** Redis without a signal is fashion.
:::

6. Why does eventual not mean never?

:::answer
**Answer:** It matches after a delay. How long, there is no number here.

1. A balance wants strong.
2. A menu can be stale.
3. Do not give the whole app one word.

**Edges:** A cache brings stale. A table does not make every screen strong.
:::

## Assignment

Print four lines: balance to a table, a changing menu to a document, a session to key-value, and events to a log. Then show one order as both a row with total 180 and a document with items idli. In a comment, write one bad question for key-value, such as a price range. Do not open a socket. Do not write a company's database count.

## Q&A

:::qa
What is the first question when choosing a store?
---
What you do to the data. Keeping a balance correct is a table. A menu whose shape changes and one read is a document. The latest value of one key is key-value. Old events again are a log.

The product name comes after. Kafka when you need a log. Redis when you need a key. If you start from the name you will go looking for a question. Write the shape first.
:::

:::qa
Why does one order appear in two stores?
---
Because there are two questions. The row total is for an update. The document items are for one read. Both prints share id o1. There should be one source.

Build the bill from the table. A screen can use the document if the price can be a little old. Two sources are two truths. If you sync, add an event id, or it will change twice.
:::

:::qa
Why is Redis not the source of a balance?
---
Eviction removes the copy. A balance must exist. A lost session is acceptable. The user will log in again. So a session can live in Redis, and a balance should not.

A log is also not the source of the latest balance unless you fold every event. Do not run that fold on every request. A table is the source where an update must stay correct.
:::

:::qa
Why not a second database on day one?
---
Backup, monitoring, and failures all grow. Keep the first store while it makes the question direct. A slow session or a weekly ALTER is a signal.

A JSON column can keep a menu inside a table until the load is different. Do not jump straight to a cluster. A new store without a signal is fashion.
:::

:::qa
What does eventual mean?
---
After a delay, two reads match. It does not mean never. How long, there is no number in this chapter. A balance wants strong. A menu can be stale.

Adding a cache means the table's strong consistency does not remain on every screen. Say it per screen. Do not give the whole app one word.
:::

:::qa
Why is this chapter not a company's architecture?
---
There are four lines and two prints. No server. The comment says concept-model. A database count was not invented.

The decision can still be used: from the job to the shape, from the shape to the name. We are not writing their diagram.
:::

