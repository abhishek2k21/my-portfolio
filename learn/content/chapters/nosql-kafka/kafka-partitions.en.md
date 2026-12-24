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

A topic can span multiple machines by splitting into several ordered slices. Saying "offset 0" alone is ambiguous when there are multiple slices, because each slice starts its own offset at 0. Ordering also breaks if events for the same order land on different slices. Interviewers ask how keys map to partitions, and in production you use the order ID as the key so `created` always lands ahead of `paid` on the same partition.

## Definition

A partition is an ordered slice of a topic, and each partition maintains its own offset starting at `0`. A key is a label attached to a record that the producer uses to pick a partition so that records with the same key stay on the same partition. Kafka's default partitioner hashes the key's bytes (not `String.hashCode`) to ensure the same key consistently maps to that partition.

For example, `order-12:created` and `order-12:paid` land on one partition, while `order-9:created` can land on the other.

## How it works

### Two slices, two offsets

Passing `--partitions 2` gives the topic two independent ordered lists: the first message on partition 0 gets offset `0`, and the first message on partition 1 also gets offset `0`. A message's full address is the partition number plus the offset, because giving only the offset can point to the wrong list.

Ordering is strictly guaranteed within a single partition—whatever is written first on partition 0 is read first—but there is no ordering guarantee across partitions. If `paid` for `order-12` and `created` for `order-9` sit on separate partitions, you cannot assume a single global timeline between them.

### The key chooses the partition

The console producer splits keys and values with `--property parse.key=true` and `key.separator=:`, so `order-12:created` has key `order-12` and value `created`. In Java, `new ProducerRecord<>("orders", "order-12", "created")` sets the same key as the second argument.

Kafka's default partitioner hashes the key bytes using murmur2 and takes modulo by the partition count—which can differ from Java's `String.hashCode`. Never assume `Math.abs(key.hashCode()) % 2` matches the broker; the guarantee is simply "same key, same partition" as long as the partition count stays unchanged. Increasing the partition count later can route existing keys to different slices.

Without a key, the producer spreads batches across partitions (such as round-robin or sticky batching), meaning `created` and `paid` can land on different partitions and `paid` can be read first. Always attach a key to events that belong to the same sequence.

| | With a key | Without a key |
| --- | --- | --- |
| What it is | The key chooses the partition | The producer spreads batches |
| Syntax | `ProducerRecord(topic, key, value)` | `ProducerRecord(topic, value)` |
| When to use | Order of one order's events | When order does not matter |
| Speed or memory | Writes on one partition | Spread across partitions |
| Common pitfall | Treating `hashCode` as the broker | created and paid on different slices |

Which one should you pick? Use the order ID as the key so every event for that order stays on one partition and preserves per-order sequence.

Pick your partition count up front—between 2 and 20 is plenty for a small order topic until metrics justify more, since changing it later shifts key routing. The next chapter's consumer groups will divide these partitions among readers, while here the producer owns the routing choice. Choose a stable key like an order ID rather than a person's name that can change and scatter events across partitions; a `null` key is only safe for independent messages like standalone emails, never for sequences where order matters.

The sample uses a replication factor of `1` so it runs locally on a single broker, whereas production typically uses `3` so a copy survives a disk failure—replication protects durability without changing message order. Finally, even when two messages share the same key, concurrent threads calling `send` without coordination can interleave their arrival order, so keep sequence-sensitive sends on a single thread. Keeping one thread, one key, and one partition preserves the exact sequence from producer to consumer without any unexpected reordering, ensuring `created` always lands before `paid` for downstream readers even under heavy traffic, network retries, or broker restarts.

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
