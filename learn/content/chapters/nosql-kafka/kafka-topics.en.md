---
title: "A topic is a log"
slug: kafka-topics
section: nosql-kafka
description: "A topic is an append-only log. A consumer does not delete a message by reading it. You can read again from offset 0."
tags: ["kafka", "topic", "offset", "log"]
code: none
template: concept
---

## Why it matters

A Redis list deletes an item on `LPOP`, so when both billing and analytics need the same order event, one consumer popping it leaves the other empty-handed. A Kafka topic keeps messages after they are read, allowing multiple readers to replay the stream. Interviewers frequently ask about append-only logs, offsets, and replay, and in production events like `created` and `paid` sit in this log so any new consumer can read from the start.

## Definition

A topic is a named, append-only log where new messages are added only at the end and existing entries are never edited in place. Each message gets a sequential position called an offset starting at `0`, and consumers track their own offset as they move forward.

For example, if a producer sends `created` and then `paid`, a new consumer running with `--from-beginning` reads `created` at offset `0` followed by `paid` at offset `1`.

## How it works

### Creating a topic and writing

`kafka-topics.sh --create` creates a topic named with `--topic orders` on the broker at `--bootstrap-server localhost:9092`. Setting `--partitions 1` gives it a single slice so offsets are easy to follow here, and `--replication-factor 1` keeps one copy locally (multi-partition scaling and replication come in the next chapters).

The producer only appends: each line typed into `kafka-console-producer.sh` becomes a new message, placing `created` at offset `0` and `paid` at offset `1`. You never edit a message in the middle of the log; to correct a mistake, you append a new compensating event.

### Reading, and reading again

Running `kafka-console-consumer.sh --from-beginning` starts at offset `0` and prints `created` then `paid` without deleting them, so a second consumer can run `--from-beginning` and read the exact same messages again. A Redis list's `LPOP` cannot do this because popping removes the item.

The Java client follows the same model: `KafkaProducer.send` dispatches a `ProducerRecord`, and after `assign` or `subscribe`, `KafkaConsumer.poll` fetches records from the broker (unlike a local `list.get`), with `seek` letting you jump back to offset `0`. Durability is handled by the broker—with `acks=all`, the producer waits until the broker writes the message.

| | Kafka topic | Redis list |
| --- | --- | --- |
| What it is | An append-only log | A queue that deletes on pop |
| Syntax | producer / consumer | `LPUSH` / `LPOP` |
| When to use | Two readers, read again | One worker, the item once |
| Speed or memory | The log only grows | The item is gone when it leaves |
| Common pitfall | Treating the log as a queue | Expecting to read again |

Which one should you pick? Choose a topic when multiple services need to read the same events, and choose a list when one worker should pop an item once.

A consumer without a group using `--from-beginning` starts at `0`, while a consumer in a group resumes from its committed offset (covered in Consumer groups). Reading never deletes messages—only retention policies like `retention.ms` expire old messages over time, which is omitted here so `created` stays until you delete the topic.

A producer flushes its internal buffer on `flush()` or `close()`; while the console producer sends each line immediately, a Java producer batches records for throughput while preserving order within a partition. Keys choose partitions (covered in the next chapter), though with one partition here every record lands in the same slice.

While the sample uses plain strings `created` and `paid` so offsets stay easy to follow, production messages typically carry JSON payloads containing fields like an order ID and amount so Java producers and Python consumers can share the same bytes before you introduce a formal schema. Keep in mind that the broker treats payloads as raw bytes and never validates JSON—malformed JSON only surfaces when a consumer parses it, so test your producer rather than relying on the broker. In this log, `created` sits at offset `0` and `paid` sits at offset `1` with no gaps unless log compaction is enabled, and every consumer reading from offset `0` sees those exact same records in the exact same order without deleting them for other services. You can replay the entire topic from offset `0` as many times as needed within the configured retention window, which is why new downstream services can backfill historical state safely without bothering the producer or pausing live traffic, and without risking lost events between services.

## Example

Guess first: does the second consumer still see `created`?

```sh
kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 1 --replication-factor 1
kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders
```

The producer lines:

```output
created
paid
```

The consumer reads from the start.

```sh
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning
```

Sample:

```output
created
paid
```

The Java producer sends those two values.

```java
try (Producer<String, String> producer = new KafkaProducer<>(props)) {
    producer.send(new ProducerRecord<>("orders", "created"));
    producer.send(new ProducerRecord<>("orders", "paid"));
}
```

`created` is offset 0. `paid` is offset 1. The consumer with `--from-beginning` returns both. The same command starts at `created` again the next time, because the log did not delete the message.

Try it yourself. Analytics has already read the messages. Billing starts now. Does it get `created`?

:::answer
Yes, if it reads with --from-beginning or seeks to offset 0. The topic did not delete the messages. With Redis LPOP the first consumer would have taken the item and billing would get nothing.
:::

## Common mistakes

- Treating a topic like a Redis list and expecting a read to delete.
- Editing a wrong message in the middle. Send a new message.
- Forgetting `--from-beginning` and thinking the old events are gone.
- Calling one partition a cluster. Replication-factor 1 is one copy.
- Treating `poll` as `get` on a local list.

## Summary

- **Log.** A topic only appends messages. A line in the middle is not updated.
- **Offset.** `created` is 0. `paid` is 1.
- **Create.** `kafka-topics.sh --create --topic orders --partitions 1`.
- **Replay.** `--from-beginning` shows `created` again.
- **Two readers.** Analytics and billing can both read the same log.

The next chapter is Partition and offset, where each slice starts its offset at 0 and the same key stays on the same slice.

## Practice

1. The producer sends `created` then `paid`. What does a new consumer with `--from-beginning` show?

:::answer
created, then paid. created is offset 0 and paid is offset 1. The consumer does not delete the message, so another new consumer sees the same two lines.
:::

2. Why does Redis `LPOP` not work here?

:::answer
LPOP deletes the item. Billing and analytics both need the same event. Pop lets the first reader take it and leaves the second hungry. A topic keeps the message when you read it.
:::

## Interview Q&A

:::qa
Why is a topic called a log?
---
Messages are only added at the end. A line in the middle is not edited. Offset 0 is the first message and 1 is the second. The consumer remembers the offset. A wrong fact is fixed by a new message, not by changing the old line.
:::

:::qa
What does --from-beginning do?
---
The consumer reads from offset 0. created then paid come back, even if another consumer already read them. Without this flag a new consumer sees only new messages. The log did not delete the old ones.
:::

:::qa
What does KafkaProducer send?
---
A ProducerRecord takes the topic name and the value. send delivers it to the broker. The first value, created, takes offset 0. The second, paid, takes offset 1. That is the same work as two lines in the console producer.
:::

:::qa
What is the difference between a list and a topic?
---
LPOP deletes the item, so only one worker takes it. A topic keeps the message when you read it, so billing and analytics can both read. Use a list for a queue. Use a topic for two readers.
:::
