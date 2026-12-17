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

A Redis list deletes the item on `LPOP`. An order event is needed by two consumers, billing and analytics. One pop leaves the other hungry. A Kafka topic keeps the message. Reading does not delete it. An interviewer asks for append, offset, and replay. Where you'll see this in a real job, `created` then `paid` live in this log, and a new consumer can start from the beginning.

## Definition

A topic is a named log. A log means messages are only added at the end. A line in the middle is not updated. An offset is the position of a message, starting at 0. In English this structure is an append-only log. The first message is offset 0. The second is offset 1. The consumer remembers the offset and moves forward.

A small example: the producer sends `created` then `paid`. A new consumer with `--from-beginning` reads both, created first, then paid.

## How it works

### Creating a topic and writing

`kafka-topics.sh --create` creates the topic. `--topic orders` is the name. `--partitions 1` is one slice in this chapter, so the offset is easy to see. `--replication-factor 1` is one copy. The full question of copies is not here. `--bootstrap-server localhost:9092` is the broker address.

The producer appends. Each line in `kafka-console-producer.sh` becomes one message. The line `created` takes offset 0. The line `paid` takes offset 1. You do not edit a line in the middle. You fix a wrong message with a new message, not by changing the old line.

### Reading, and reading again

`kafka-console-consumer.sh --from-beginning` reads from offset 0. The output is `created` then `paid`. The consumer does not delete the message. A second consumer can read the same topic with `--from-beginning` again. A list `LPOP` cannot do that, because pop already deleted the item.

The Java client does the same work. `KafkaProducer.send` sends a `ProducerRecord`. After `assign` or `subscribe`, `KafkaConsumer.poll` returns records. `seek` moves to offset 0 when you want to read from the start. `poll` reads from the broker. It is not `get` on a local list.

Durability is the broker's job. With `acks=all` the producer waits until the broker has written the message. The sample here shows one partition and one copy. Disk and replication come with partitions and delivery in the later chapters.

| | Kafka topic | Redis list |
| --- | --- | --- |
| What it is | An append-only log | A queue that deletes on pop |
| Syntax | producer / consumer | `LPUSH` / `LPOP` |
| When to use | Two readers, read again | One worker, the item once |
| Speed or memory | The log only grows | The item is gone when it leaves |
| Common pitfall | Treating the log as a queue | Expecting to read again |

Which one should you pick? When two services read the same events, take a topic. When one worker takes an item and deletes it, take a list.

The offset is remembered with the consumer's group. A new process with no group and `--from-beginning` reads from 0. With a group it moves forward from the committed offset. The detail of a group is the later chapter. Here, the log itself does not delete a message when you read it. Retention is a separate setting. `retention.ms` can drop old messages by time. That setting is not in the sample, so `created` stays until you delete the topic. A producer empties its buffer on `flush` or close. The console producer sends each line. A Java producer can send a batch, but order inside one partition stays the same. The key chooses a partition in the next chapter. This chapter's single list does not need a key, because there is one slice. Still, keep the value meaningful. `created` and `paid` are plain strings so the sample is easy to read. In production the value is JSON, such as an order id and an amount. JSON lives in the log because the consumer can be another language. A Java producer and a Python consumer both read those bytes. A schema is a later decision. A string is enough in this chapter, because the question is the offset, not the fields. The broker treats the message as bytes. It does not validate JSON. Bad JSON shows up when the consumer parses it. Test the producer. Do not hope the broker will catch it.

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
