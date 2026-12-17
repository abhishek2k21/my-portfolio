---
title: "Three kinds of delivery"
slug: kafka-delivery
section: nosql-kafka
description: "A commit first can lose a message. Work first can repeat a message. The same payment id is ignored the second time."
tags: ["kafka", "delivery", "commit", "idempotent"]
code: none
template: concept
---

## Why it matters

The consumer writes the payment, then commits the offset. If the commit happens first and the process crashes, the message is lost. If the work happens first and the crash is before the commit, the message can repeat. The second time, `pay-12` must not take the money again. An interviewer asks for at most once, at least once, and an idempotent effect. Where you'll see this in a real job, the producer uses `acks=all` and the consumer calls `commitSync` after the work.

## Definition

Delivery means how many times the effect of a message happens. At most once means the commit is first, so a crash can lose the message and does not repeat it. At least once means the work is first, so the message can repeat and is not lost. An idempotent effect means the second delivery does no new work. In English the three are at most once, at least once, and idempotent.

A small example: the first delivery writes `pay-12`. The second time that id is already in the set and is ignored.

## How it works

### The order of the commit

`enable.auto.commit=true` commits the offset after poll, before the work finishes. A crash in that window loses the message. That behaves like at most once. `enable.auto.commit=false` turns auto commit off. You write the payment, then call `commitSync`. If the crash is before the commit, the broker sends that offset again. The message can repeat. It is not lost. That is at least once.

`acks=all` holds the producer until the replicas have written the message. `acks=0` lets the producer go immediately, and the message can be lost before it reaches the broker. On a money topic, keep `all`.

### Ignore the second time

At least once brings duplicates. The consumer remembers `pay-12` in a set, or as a primary key in a table. On the second delivery the key is found and the effect does not run. The first time the money moves. The second time the method returns. That is the idempotent effect. A broker promise of exactly once is still tied to your database commit. A Kafka setting alone does not stop the database from writing twice.

Spring's properties are these two flags. `enable-auto-commit: false` and `acks: all`. The Java consumer calls `commitSync` after the database write.

| | At most once | At least once | Idempotent effect |
| --- | --- | --- | --- |
| What it is | Commit first | Work first | The second time does no new work |
| Syntax | auto commit true | `commitSync` after the work | Remember the payment id |
| When to use | Loss is acceptable | Loss is not acceptable | Money, stock |
| Speed or memory | Less waiting | A duplicate is possible | A store for one key |
| Common pitfall | Losing a payment | Charging twice | Trusting only the Kafka setting |

Which one should you pick? For a payment, use at least once and ignore the second time by id.

`commitSync` once per batch is fine when every record in that batch has been written. A commit on every record adds extra writes on the broker, and the crash window gets smaller. For a start, one commit per batch is enough. The `poll` timeout of 200 milliseconds is only this sample. In production that number comes from the load. Do not copy it as a rule. Replace `seen` with a unique key in the database. A second insert into `payments(id primary key)` fails, and that failure is the ignore. Joining a Kafka transaction and a database transaction is a separate design. The promise in this chapter is smaller: work first, commit after, and stop the second time with the key.

## Example

Guess first: if auto commit is true and the process dies in the middle, does the message survive?

```yaml
spring:
  kafka:
    producer:
      acks: all
    consumer:
      enable-auto-commit: false
      group-id: billing
```

The consumer commits after the work.

```java
ConsumerRecords<String, String> records = consumer.poll(Duration.ofMillis(200));
for (ConsumerRecord<String, String> record : records) {
    String paymentId = record.key();
    if (seen.add(paymentId)) {
        ledger.charge(paymentId);
    }
}
consumer.commitSync();
```

Sample when `pay-12` arrives twice:

```output
charged pay-12
ignored pay-12
```

`seen.add` is true the first time, so the charge runs. It is false the second time, so the call is ignored. `commitSync` runs after both. If the crash is after the charge and before the commit, `pay-12` arrives again and `seen` ignores it, when that memory is in the database. A set that lives only in the process dies on a crash. In production the id should be a primary key in the database.

Try it yourself. Put `commitSync` before `charge` and let the process die in the middle. What happens to the message?

:::answer
The offset is already committed and the work did not happen. The broker does not send that message again. The payment is lost. That is at most once. Charge first, then commitSync.
:::

## Common mistakes

- Leaving `enable.auto.commit=true` when you are writing a payment.
- Running `commitSync` before the work.
- Stopping a duplicate with an in-memory set that dies on a crash.
- Setting `acks=0` on a money topic.
- Treating a Kafka setting as the fix for a double write in the database.

## Summary

- **At most once.** A commit first means a crash can lose the message.
- **At least once.** `commitSync` is after the work, so the message can repeat.
- **acks.** `all` holds the producer until the replicas have written.
- **Id.** The second time, `pay-12` is already in `seen` and the charge does not run.
- **Store.** The memory should be a database key, not only a process set.

The next chapter is How to choose a store, where a balance goes in a table, a menu in a document, a session in a key, and events in a log.

## Practice

1. `enable-auto-commit` is false and `commitSync` is after the loop. The crash is after the charge. Does the message come again?

:::answer
Yes. The offset is not committed yet, so the broker sends that record again. seen, or a database key, recognizes pay-12 and does not charge a second time. Without that key the money moves twice.
:::

2. What does `acks=all` wait for?

:::answer
The producer does not return until the leader and the replicas have written the message. acks=0 lets the producer go at once, and the message can be lost before it reaches the broker. Keep all on a payment topic.
:::

## Interview Q&A

:::qa
What is the difference between at most once and at least once?
---
At most once commits first. A crash can lose the message and does not repeat it. At least once does the work first and calls commitSync later. On a crash the message comes again. It is not lost. For a payment, pick the second, and ignore the second delivery by id.
:::

:::qa
Why is enable.auto.commit false?
---
True commits the offset after poll, before the charge. A crash in that window loses the payment. False lets you call commitSync yourself, after the ledger has been written. The order is charge, then commit.
:::

:::qa
What is an idempotent effect?
---
The second delivery does no new work. pay-12 is charged the first time. The second time the same key is found and the method returns. The memory should be a primary key in the database. A local set in the process dies on a crash and does not stop the second charge.
:::

:::qa
How does Kafka exactly once save the database?
---
acks and commit alone do not stop the database from writing twice. You make the payment id a key in the ledger. The second delivery stops on that key. A Kafka transaction feature is a separate question. The key for the effect still has to live in your database.
:::
