---
title: "How to choose a store"
slug: choosing-a-store
section: nosql-kafka
description: "A balance goes in a table, a menu that changes shape goes in a document, a session goes in one key, and events go in a log. No database process is running."
tags: ["nosql", "sql", "redis", "kafka"]
code: java
template: concept
---

## Why it matters

If you say the product name first, you have to hunt for the question afterwards. If the balance goes wrong, the bill is wrong. If the menu's shape changes every week, a table migration starts to hurt. If the session comes from the table on every request, that read becomes slow. An interviewer wants the job first and the name later. Where you'll see this in a real job, one order is both a row and a document, but the source stays one and the bill is not built from the copy.

## Definition

The question of choosing a store is what you do to the data. The English name is choosing a store. If a balance must stay correct when many updates happen, use a table. If a menu's shape changes and one screen wants one read, use a document. If you only need the latest value by one key, use key-value. If old events must be read again, use a log.

A small example: `o1` Asha total 180 is a row. The same id is `items=idli` in a document. Both prints are one order, and they are two questions.

## How it works

### The job first, the name later

Four jobs join four stores. A balance that must stay correct goes to a relational table, because of transactions and constraints. A menu whose shape changes goes to a document store, because fields are not the same on every document. A session by one key goes to key-value, because you do not need a query inside. Giving order events to many readers is a log, because they will read again. No port opens.

Do not open all four on day one. The biggest question first. If the balance is the business, start with a table, and a session can become key-value when load arrives. Add a second store when the first one makes the question expensive.

Remember one bad question for each store. A flexible nested menu fits a document. A shared balance on a document risks a lost update. A price range on key-value reads every value. The latest session on a log means walking offsets. A graph is not one of these four jobs. Use it at two or three hops, such as items often bought together. One hop is a foreign key.

### One order, two questions, one source

The row has total 180, and no items. The document has items idli, and no balance constraint. Choose the row when you join and update a balance. Choose the document when one read should return the whole menu. The data is one. The questions are two. A copy can be built from the other, but the source must be one. Two sources make two truths.

A sync between two stores can be an event, and it can be at least once, so the document update should be idempotent. Without an id the second event changes the menu twice. Use an id such as `pay-9`. This program has no sync code.

The source of the balance is the table. A menu screen can read the document if a slightly old price is acceptable. When you make a bill, read the table, not the document, or the total is wrong. This is the denormalize trade. You can write under the screen that the price can be a few seconds old. Do not write that line on a bill.

The source of a session can be key-value because a loss is acceptable. The user will log in again. The source of a balance is not key-value, because eviction is data loss in a cache. A log is the source of history, not of the latest balance, unless you replay every event. Do not run that replay on every request.

### A second store needs a signal

Keep the first store while it makes the question direct. If the session comes from the table on every request and it is slow, then key-value. If a new menu field asks the table to change every week, then a document. If order events are needed by many services and the table is polled, then a log. Without a signal, a second store is for a resume. Say the tool name after the signal.

A second store grows backup, monitoring, and on-call. For a small team one table can go further, and a JSON column can hold a menu until the load is separate. Do not jump straight to a cluster.

Consistency here means whether two reads match. A balance wants strong. A menu can be stale. A cache brings a stale screen, so say it per screen. Do not call the whole app strong or eventual. Eventual means a match after a delay, not never. There is no number for how long.

A table transaction keeps many rows correct together. One document can be atomic. Many documents are not one transaction in many engines. A balance that touches many rows belongs in a table. A menu that is one document belongs in a document. If a balance across many documents wants one transaction, you are heading back to a table.

Start from the question, not the product. Reading events again is a log, and the product can be Kafka or another log. Redis is for key-value, Mongo for a document, and Postgres for a table. The name can change. Version and license are not here. The comment says `concept-model`. No database process is running.

| | Table | Document | Key-value | Log |
| --- | --- | --- | --- | --- |
| What it is | Rows, joins, a transaction | Flexible fields, one read | One key, the latest value | Append-only events |
| Syntax | a row with `total=180` | `items=idli` | a session as one key | fan out of order events |
| When to use | The balance must stay correct | The menu shape changes | A loss is acceptable, such as login | Many readers will read again |
| Speed or memory | Many rows together | The whole document is lifted | A large value is copied on every get | History lasts while retention keeps it |
| Common pitfall | A new column every week | A lost update on a shared balance | A price range | The latest value by walking offsets |

Which one should you pick? A balance is a table. A menu that changes shape is a document, or a JSON column first. A session is key-value. Events are a log. A second store arrives when the first one hurts.

## Example

Four jobs are four lines. Is the session key-value or a log? Guess.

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

Is the third line key-value or a table? Guess.
**Expected output**

```output
job=balances that must stay correct -> relational tables
job=menu whose shape changes -> document store
job=session lookup by one key -> key-value
job=fan out order events -> log
```

The balance is a table. A menu that changes shape is a document. The session is one key. The events are a log. No cluster ran. The product name is not on these lines. The shape is.

One order prints two ways. Does the row hold items or a total? Guess.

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

Is the document line total 180 or items idli? Guess.
**Expected output**

```output
row orders id=o1 user=Asha total=180
document id=o1 user=Asha items=idli
choose row when you join and update a balance
choose document when one read should return the whole menu
```

Both have id `o1`. The row keeps the total, for a balance update. The document keeps the items, for one read. Build the bill from the row. The screen can use the document if the price can be a little old. Do not open two sources.

Try it yourself. Put the balance in Redis, because the session already worked there. What happens on eviction?

:::answer
Eviction can delete the balance. A lost session is acceptable, and the user logs in again. The source of money is the table. A log is not the latest balance either, unless you replay every event. Do not run that replay on every request.
:::

## Common mistakes

- Starting from the product name, then hunting for a question. Write the shape first.
- Opening four databases on day one. Keep the first store while it makes the question direct.
- Reading the bill from the document when the price can be a little old. The bill is built from the source.
- Keeping the balance in key-value. Eviction removes the copy.
- Leaving a sync between two stores without an id. The second event changes the menu twice.

## Summary

- **Job.** A balance is a table, a menu that changes shape is a document, a session is key-value, and events are a log.
- **Source.** One order can have two prints. The bill is built from the table. A screen can read a copy.
- **Bad question.** A shared balance on a document, a range on key-value, and the latest session is not direct on a log.
- **Signal.** A second store arrives when the first is slow, a migration hurts, or a poll appears.
- **Eventual.** It matches after a delay, and that is not never. A balance wants strong. A menu can be stale.

The next chapter is Cassandra, where the partition key chooses the machine and the table is built for one query.

## Practice

1. Where will you keep a balance, and where can a session live?

:::answer
A balance belongs in a relational table, because updates must stay correct. A session can live in key-value, because on a loss the user logs in again. Eviction is a loss for a balance. A shared balance on a document risks a lost update.
:::

2. Why can one order be both a row and a document?

:::answer
There are two questions. A balance update is the row. The whole menu in one read is the document. The id `o1` is on both. Keep one source. Do not read the bill from the document. A screen can show an old price. Two sources are two truths.
:::

## Interview Q&A

:::qa
What is the first question when you choose a store?
---
What you do to the data. Keeping a balance correct is a table. A menu whose shape changes, plus one read, is a document. The latest value of one key is key-value. Old events read again are a log. The product name comes later. Kafka when you need a log. Redis when you need a key. If you start from the name, you will hunt for a question. Write the shape first.
:::

:::qa
Why does one order appear in two stores?
---
Because there are two questions. The row total is for the update. The document items are for one read. Both prints share id `o1`. The source must be one. Build the bill from the table. The screen can use the document if the price can be a little old. If there is a sync, attach an event id, or it will change twice.
:::

:::qa
Why is key-value not the source of a balance?
---
Eviction removes the copy. The balance has to exist. A lost session is acceptable, and the user logs in again. So a session can live in key-value, and a balance cannot. A log is not the source of the latest balance either, unless you replay every event. Do not run that replay on every request. The table is the source where the update must stay correct.
:::

:::qa
What does eventual mean?
---
Two reads match after a delay. It does not mean never. How long, this chapter has no number. A balance wants strong. A menu can be stale. Adding a cache does not keep the table's strong consistency on every screen. Say it per screen. Do not give the whole app one word.
:::
