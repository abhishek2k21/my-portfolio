---
title: "Partition and offset"
slug: kafka-partitions
section: nosql-kafka
description: "Each partition starts its offset at 0. The same key stays on the same partition. Kafka's partitioner is not String.hashCode."
tags: ["kafka", "partition", "key", "offset"]
code: none
template: concept
---

## Why it matters

A topic can be written across machines, so it has several ordered slices. Saying only offset 0 is incomplete when there are two slices, because each slice has its own 0. Order breaks when one order's events land on different slices. An interviewer asks for the key and the partition. Where you'll see this in a real job, the order id chooses one partition, so created stays ahead of paid in that same list.

## Definition

A partition is one ordered slice of a topic. Each partition has its own offset, starting at 0. A key is the name on the record that the producer uses to choose a partition. The same key stays on the same partition. In English the slice is a partition and the position is an offset. Kafka's default partitioner is not `String.hashCode`. It chooses a partition from the key bytes, and that same key keeps that partition.

A small example: `order-12:created` and `order-12:paid` are on one partition. `order-9:created` can be on the other.

## How it works

### Two slices, two offsets

`--partitions 2` gives the topic two ordered lists. The first message on partition 0 is offset 0. The first message on partition 1 is also offset 0. The address is the partition number and the offset together. Saying only the offset can open the wrong list.

Inside one partition the order is firm. What was written first on partition 0 is read first. There is no promise of order between two partitions. If `paid` for `order-12` and `created` for `order-9` sit on different lists, you cannot treat them as one global time.

### The key chooses the partition

The console producer splits key and value with `--property parse.key=true` and `key.separator=:`. On the line `order-12:created` the key is `order-12` and the value is `created`. In Java, `new ProducerRecord<>("orders", "order-12", "created")` does the same work. The second argument is the key.

The default partitioner hashes the key bytes and mods by the partition count. That hash is not `String.hashCode`. Java's `hashCode` and Kafka's murmur2 can produce different numbers. So do not call `Math.abs(key.hashCode()) % 2` the broker's rule. The rule is: same key, same partition, until the partition count changes. Change the count and old keys can move to a new slice.

Without a key the producer can spread batches round-robin. Then `created` and `paid` can land on different partitions, and paid can show up first. Put a key on an order's events.

| | With a key | Without a key |
| --- | --- | --- |
| What it is | The key chooses the partition | The producer spreads batches |
| Syntax | `ProducerRecord(topic, key, value)` | `ProducerRecord(topic, value)` |
| When to use | Order of one order's events | When order does not matter |
| Speed or memory | Writes on one partition | Spread across partitions |
| Common pitfall | Treating `hashCode` as the broker | created and paid on different slices |

Which one should you pick? Make the order id the key, so that order's events stay on one partition.

Choose the partition count at the start. Two to twenty is enough for a small order topic until you measure. Changing the count can move old keys, so it is not a daily task. The next chapter's consumer group will split these slices across members. Here the decision belongs to the writer. The key should be stable. Do not use a person's name as the key, because a name changes and the events scatter onto two partitions. An order id does not change. A null key is fine when messages are independent of each other, such as separate emails to send. Do not leave a null key on facts that have a sequence. The replication factor in this sample is 1 so the command can run on one machine. In production the factor is often 3, so a copy survives one dead disk. The factor does not change order. Order comes from the key and the partition. Inside one partition, two `send` calls keep their order when one thread sends them and the key is the same. Several threads sending the same key without a lock can break the order themselves. The broker did not do that.

## Example

Guess first: do the two events for `order-12` share a partition?

```sh
kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 2 --replication-factor 1
kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders --property parse.key=true --property key.separator=:
```

Lines:

```output
order-12:created
order-12:paid
order-9:created
```

Java:

```java
producer.send(new ProducerRecord<>("orders", "order-12", "created"));
producer.send(new ProducerRecord<>("orders", "order-12", "paid"));
producer.send(new ProducerRecord<>("orders", "order-9", "created"));
```

Sample when you read partition 0 and the key `order-12` landed there:

```output
created
paid
```

Both values for `order-12` are on that partition, created first, then paid. `order-9` can be on the other list. That list also starts its offset at 0. Do not compute the number with `hashCode % 2`. The broker's partitioner chooses from the bytes, and the same key keeps the same number.

Try it yourself. Send `created` and `paid` with no key. What promise is left?

:::answer
Order inside a partition remains, but the promise that both messages share a partition does not. Without a key they can land on different slices, and paid can show up first. Add the key.
:::

## Common mistakes

- Saying only the offset when there are two partitions. The address includes the partition number.
- Calling `String.hashCode` Kafka's partitioner.
- Changing the partition count and assuming old keys stay on the same slice.
- Sending an order's events with no key.
- Expecting one global order across two partitions.

## Summary

- **Two lists.** Each partition starts its offset at 0.
- **Address.** You need the partition number and the offset.
- **Key.** The key on `ProducerRecord` chooses the same partition.
- **Partitioner.** Kafka chooses from the bytes. `hashCode` is not that number.
- **Order.** `created` and `paid` for one order stay on that list.

The next chapter is Consumer group, where several readers split the partitions and a second group reads the same log again.

## Practice

1. Why do `order-12:created` and `order-12:paid` not go to different partitions?

:::answer
Both have the key order-12. The default partitioner sends that key to the same partition until the partition count changes. Inside the list, created is first and paid is later. order-9 has a different key, so it can land on the other partition.
:::

2. Why is `Math.abs(key.hashCode()) % 2` not the broker's rule?

:::answer
Java hashCode and Kafka's murmur2 can produce different numbers. The broker chooses a partition from the key bytes. The same key keeps the same partition. A number from hashCode can break that promise.
:::

## Interview Q&A

:::qa
What is the address of a partition and an offset?
---
Each partition has its own list, and its offset starts at 0. Two offsets of 0 on two partitions are different messages. The address is the partition number and the offset together. Saying only the offset can open the wrong list.
:::

:::qa
How does a key choose a partition?
---
The key argument of ProducerRecord becomes bytes and goes into the default partitioner. It picks a number from the partition count. The same key keeps that number until the count changes. This is not String.hashCode. Change the count and old keys can move.
:::

:::qa
What happens with no key?
---
The producer can spread batches across partitions. created and paid can land on different lists. Then paid can show up first. If you need the sequence of an order, its id has to be the key.
:::

:::qa
Why is there no order between two partitions?
---
Inside one partition, write order is read order. Between two lists the broker does not promise one global time. If order-12 and order-9 are on different partitions, do not treat their events as one line.
:::
