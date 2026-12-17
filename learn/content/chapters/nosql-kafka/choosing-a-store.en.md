---
title: "How to choose a store"
slug: choosing-a-store
section: nosql-kafka
description: "The question comes first. A balance is a table, a menu is a document, a session is a key, and events are a log."
tags: ["nosql", "choice", "store"]
code: none
template: concept
---

## Why it matters

One order holds a balance, a menu, a session, and events. Put all four in one database and either the join hurts or reading again breaks. Different questions want different shapes. An interviewer does not ask for four stores because you named four facts. They ask which fact is direct with which command. Where you'll see this in a real job, the bill comes from a table, the screen from a document, login from a key, and the paid event from a log.

## Definition

Choosing a store means writing the command for the daily question first, and the product name after. A balance update is a row. A menu is a JSON document. A session is a key. Events are an append-only log. In English this choice is a data model choice. One id, such as `o1`, can appear in several shapes. There should be one source.

A small example: `SELECT balance FROM accounts WHERE id = 7` is the bill. `findOne` is the menu. `GET session:s1` is login. The consumer reads `paid`.

## How it works

### Four questions

A balance must not be wrong. If two updates lose one of them, the money is wrong. A table and a transaction are what save it. A Redis key is loss here, because eviction can delete the copy. A shared balance on a document also risks a lost update. So the balance stays in a relational table.

A menu asks for a name and prices together on one screen. `findOne` returns that document. In a table the same menu can become several joins. A document fits when the menu is small and belongs to this restaurant. If the city is shared, point at it with an id. That is the rule from the earlier chapter.

A session asks for one user id from one key. `GET session:s1` is direct. Keep it in a table and every request reads a row with a short life. Put `EX` on the key and the session dies by itself.

Events have to be read again. Billing and analytics both want `paid`. `LPOP` gives it to one and deletes it. A topic keeps the message when you read it. So events live in a log.

### One id, one source

`o1` can be a balance in a table and a menu in a document. Do not read the bill from both. The menu price is for the screen. The firm balance is the table. Two sources become two truths. A cache can be a copy. It is not the source. A log is a record of events, not a place for the balance.

When a new feature arrives, write the question first. "Will I read this again?" If yes, it is a log. "Is this one key?" If yes, it is Redis. "Is this one screen's record?" If yes, it is a document. "Is a wrong update damage?" If yes, it is a table.

| | Table | Document | Key | Log |
| --- | --- | --- | --- | --- |
| What it is | A row and a transaction | A JSON record | One key, one value | Append-only events |
| Syntax | `SELECT` | `findOne` | `GET` | a consumer |
| When to use | A balance | A menu | A session | `paid`, read again |
| Speed or memory | The update stays right | One read | Direct | Two readers |
| Common pitfall | Five joins for a menu | Copying the balance | A city search | Treating the log as a queue |

Which one should you pick? Write a separate question for each fact. One database is not a requirement for all four.

A small app often needs two stores: a table and Redis. Add a document and a log when the menu gets fat or two consumers need the events. Do not open four products on day one. Each new store brings a backup, a password, and an on-call. Write the question first. If `SELECT` and `GET` are enough, stop. Cassandra arrives when many ordered rows sit under one key and you do not need a join. The next chapter is that partition key and clustering. Do not memorize the product name here until the question is a long timeline of events. A graph arrives when the daily question is who is connected to whom. A menu and a balance are not that question.

## Example

Four commands, four questions. Guess which command is the balance.

```sql
CREATE TABLE accounts (id INTEGER PRIMARY KEY, balance INTEGER NOT NULL);
INSERT INTO accounts (id, balance) VALUES (7, 40);
SELECT balance FROM accounts WHERE id = 7;
```

```output
balance
40
```

```javascript
db.restaurants.findOne({ _id: "r1" }, { menu: 1 })
```

```sh
GET session:s1
```

```output
user42
```

```sh
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --group billing --from-beginning
```

```output
created
paid
```

`SELECT` returns balance 40. `findOne` returns the menu. `GET` returns the user id of the session. The consumer shows `created` then `paid`, and does not delete the message. The bill comes from `SELECT`, not from the menu document.

Try it yourself. The session is in Redis and you also put the balance in Redis. What can go wrong?

:::answer
Eviction, or EX, can delete the balance key the way it deletes a session. The money disappears. Losing a session is fixed by logging in again. Losing a balance is not. Keep the balance in a table.
:::

## Common mistakes

- Putting all four facts in one product.
- Reading the bill from the menu document when the balance is in the table.
- Making a session a table row.
- Reading events with `LPOP` when there are two consumers.
- Calling a cache copy the source.

## Summary

- **Question.** Write the command first, then the product name.
- **Balance.** `SELECT` comes from a table, because the update must not be wrong.
- **Menu.** `findOne` returns one document.
- **Session.** `GET session:s1` returns a user id, and `EX` can delete it.
- **Events.** The consumer reads `paid` and keeps the message.

The next chapter is Cassandra, where the partition key chooses the node and clustering orders the rows.

## Practice

1. Why are the balance and the session in different stores?

:::answer
A balance must not be wrong, so it uses the table behind SELECT. A session is one key and can die soon, so GET and EX fit. Redis eviction is loss for a balance. For a session, logging in again is enough.
:::

2. If `o1` is in both a document and a table, where do you read the bill?

:::answer
From the table. The document is for showing the menu. The source of the balance is the table. Read the bill from the document and you can show an old price. Keep one source for one fact.
:::

## Interview Q&A

:::qa
What is the first step in choosing a store?
---
Write the daily question and its command. A balance is SELECT. A menu is findOne. A session is GET. Events are a consumer. The product name comes after the command. One database is not required for all four questions.
:::

:::qa
Why not put the balance in Redis?
---
A Redis key can disappear through eviction or EX. That is fine for a session, because the user logs in again. For a balance it deletes money. A table transaction keeps two updates together. A shared balance on a document also risks a lost update.
:::

:::qa
Why not put events in a list?
---
LPOP deletes the item. Billing and analytics both need paid. A topic consumer keeps the message and a second group reads it again. A queue is for one worker. A log is for two readers.
:::

:::qa
If one id is in several shapes, which one is the source?
---
Each fact has one source. The balance of o1 is the table. The menu is the document. A cache can be a copy. It is not the source. A log is a record of events, not a place for the balance. Read the bill from two places and you get two truths.
:::
