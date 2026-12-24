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

A single order touches a balance, a menu, a session, and events. Forcing all four into one database means either complex joins slow you down or replaying events breaks. Different access patterns need different shapes. An interviewer does not ask for four stores just because you memorized four names—they ask which fact maps cleanly to which command. In production, the bill comes from a table, the screen from a document, login from a key, and the `paid` event from a log.

## Definition

Choosing a store means writing the command for your daily question first, and picking the product name second. In data modeling, a balance update belongs in a row, a menu in a JSON document, a session in a key, and events in an append-only log. Even if one ID like `o1` appears across several shapes, there should be only one source of truth for each fact.

For example, `SELECT balance FROM accounts WHERE id = 7` fetches the bill, `findOne` loads the menu, `GET session:s1` checks login, and a consumer reads `paid`.

## How it works

### Four questions

A balance must never be wrong—if two concurrent updates overwrite each other, the money is off. A relational table with transactions protects that invariant. Keeping a balance in a Redis key is risky because eviction can drop it, and a shared balance inside a document risks lost updates, so the balance stays in a relational table.

A menu needs its item names and prices together on one screen, which `findOne` returns in a single document read instead of scattering across multiple table joins. A document fits well when the menu is compact and belongs to that restaurant; if data like a city is shared across records, reference it by ID as covered in the earlier chapter.

A session only needs a user ID for a given key, making `GET session:s1` direct. Storing short-lived sessions in a table forces every request to query a row, whereas setting `EX` on a Redis key lets the session expire automatically.

Events often need to be read by more than one consumer—both billing and analytics want `paid`. `LPOP` hands a message to one reader and deletes it, whereas a topic keeps the message after reading, so events belong in a log.

### One id, one source

`o1` can have a balance in a table and a menu in a document, but you must never read the bill from both. The menu price is for display; the authoritative balance lives in the table. Having two sources creates two conflicting truths—a cache can hold a copy, never the source of truth, and a log records events rather than storing current balances.

Whenever a new feature arrives, write the question first: "Will multiple consumers read this again?" means a log; "Is this a single-key lookup?" points to Redis; "Is this one screen's self-contained record?" fits a document; and "Would a lost update cause real damage?" calls for a table.

| | Table | Document | Key | Log |
| --- | --- | --- | --- | --- |
| What it is | A row and a transaction | A JSON record | One key, one value | Append-only events |
| Syntax | `SELECT` | `findOne` | `GET` | a consumer |
| When to use | A balance | A menu | A session | `paid`, read again |
| Speed or memory | The update stays right | One read | Direct | Two readers |
| Common pitfall | Five joins for a menu | Copying the balance | A city search | Treating the log as a queue |

Which one should you pick? Write a separate question for each fact—there is no rule that one database must hold all four.

A small app often needs just two stores: a relational table and Redis. Add a document store or a log only when menus grow complex or multiple consumers need the same events, rather than spinning up four products on day one. Every extra store adds backups, credentials, and on-call overhead. If `SELECT` and `GET` cover your needs, stop there. Cassandra enters the picture when many ordered rows sit under one key without joins (covered in the next chapter), and a graph database fits when your daily query is who connects to whom—neither of which applies to a simple menu and balance.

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
