---
title: "Partition and offset"
slug: kafka-partitions
section: nosql-kafka
description: "A partition is an ordered slice of a topic. An offset starts at 0 inside that slice. The same key stays on the same slice. No broker process is running."
tags: ["kafka", "partition", "offset", "key"]
code: java
template: concept
---

## Why it matters

One topic can write on many machines, so it has many ordered slices. Saying only offset 0 is incomplete when there are two slices, because each 0 is a different message. Order breaks when one order's events land on different slices. An interviewer asks for the address, the key, and the limit of the hash. Where you'll see this in a real job, an order id chooses one partition, so created stays before paid on that same list.

## Definition

A partition is one ordered slice of a topic. An offset is the position of a message inside that partition, and the English name is offset. Each partition starts its own offset at 0. Offset 0 on the second partition is not offset 0 on the first. The address is two numbers: partition and offset.

A small example: partition 0 has `a` then `c`, and the next offset is 2. Partition 1 has only `b`, and the next offset is 1. The key `order-1` lands on partition 0 both times.

## How it works

### Each slice has its own offset

The first program is two arrays. The first is `a` and `c`. The second is only `b`. The loop prints the partition number and the offset inside it. Next partition 0 offset 2 is there because there are two messages. Next partition 1 offset 1 is there because there is one message. Saying only offset 0 is incomplete. In an interview, write both numbers.

Order exists only inside one partition. `a` is always before `c` on partition 0. There is no promise between `b` and `a`, because they are different lists. If the business needs `b` only after `a`, keep them on one partition. Take many partitions when the order belongs to different keys. Parallelism can break order if you ask for it across slices.

The partition count is a decision. More partitions give more parallel readers, because in the common model one reader reads one partition. Fewer partitions keep order in one place. We have 2, so mod 2 can show. 2 is for study. Saying a thousand is a guess. The count comes from the parallelism you want, and from the need for order. Do not hide both inside one number.

Changing the count can send keys to a new partition. Old `order-1` was on partition 0. A new count can send it to 1. Old history stays on 0 and new events land on 1. A reader who does not look in both places breaks the order. Do not change the count lightly. The demo count is fixed at 2.

### The key chooses the slice

The partition is `abs(hashCode) % n`, with `n` equal to 2. `order-1` is partition 0 both times. `order-2` is partition 1. This is deterministic. It is not random. Kafka's default partitioner is murmur2, not Java `hashCode`. Do not say the broker uses this `hashCode`. Say the same key stays on the same partition, by a hash. Our hash is Java `hashCode`. On a real client the number can differ. The idea should pass. The count is part of the formula. If the count were 3, `n` would be 3 and the numbers would change.

A null key, or no key, lets a broker round-robin. Then two events of `order-1` can land on different partitions and the order breaks. Where you need order, give a key. Let the key be the order id, not the user id, if you want the order of one order's events. A user id key piles every order of that user on one partition. Sometimes that is fine. Sometimes one partition becomes heavy. Say what the key means.

A hot key means one key is so busy that its partition works alone and the others rest. The benefit of parallelism ends. See it by comparing sizes, not by guessing. Our three calls do not show this. An order id is usually small. A broad key such as a country takes one country's traffic onto one slice. Do not make the key that broad. Do not change the key in the middle. Sometimes a user id and sometimes an order id will make two slices. Choose one key. Keep a version in the event, not in the key, unless the version is part of the order.

### Reading is also two numbers

If you give a reader partition 0 offset 1, the message is `c`. Partition 1 offset 1 does not exist yet. Next 1 means offset 0 has been written and 1 is empty. The right offset on the wrong partition is the wrong message or a missing one. A commit should remember both numbers. Committing only an offset drifts across slices. The commit with a group comes in the next chapter.

Lag is also per partition. The formula is next offset minus the reader offset. If partition 0's next is 2 and the reader is at 0, the lag is 2. If partition 1's next is 1 and the reader is at 0, the lag is 1. The total is 3. An average can hide a stuck slice. This metric does not print here.

Rebalance means splitting partitions across readers again. If a reader leaves, its partition moves to another. The new reader continues from the committed offset. If the commit is old, some messages are processed twice. That is at-least-once in the delivery chapter. Here it is only the name. The code is in the next chapter. One partition sits with one reader in a group at a time. If two readers read the same partition, you get both broken order and double work. If there are two groups, both read the whole topic. That is the next decision.

| | One partition | Same key | Null key |
| --- | --- | --- | --- |
| What it is | One ordered list | One slice by a hash | Round-robin |
| Syntax | offset 0 then 1 | `abs(hashCode) % 2` | the key is missing |
| When to use | You need one order | Events of one order id | You do not need order |
| Speed or memory | Fewer parallel readers | One hot key makes a slice heavy | Events land on different slices |
| Common pitfall | Saying only the offset | Changing the count in the middle | The order of `order-1` breaks |

Which one should you pick? If you need the order of one order's events, pick the same order id, a fixed count, and `abs(hashCode) % n`. This is not murmur2. Do not reach for a null key when you need that order. Give a key.

The comment says `concept-model`. There are two arrays and one sum. No port opened. No broker process is running. Replication and disk are not here. The count 2 is for study.

## Example

Two slices keep separate offsets. Is the next offset of partition 1 equal to 2 or 1? Guess.

```java PartitionOffsetDemo.java run
public class PartitionOffsetDemo {
    public static void main(String[] args) {
        // concept-model: offsets start at 0 inside each partition. No Kafka broker.
        String[][] parts = {{"a", "c"}, {"b"}};
        for (int p = 0; p < parts.length; p++) {
            for (int off = 0; off < parts[p].length; off++) {
                System.out.println("partition " + p + " offset " + off + " " + parts[p][off]);
            }
            System.out.println("next partition " + p + " offset=" + parts[p].length);
        }
    }
}
```

Is the second line of partition 0 `c` or `b`? Guess.
**Expected output**

```output
partition 0 offset 0 a
partition 0 offset 1 c
next partition 0 offset=2
partition 1 offset 0 b
next partition 1 offset=1
```

Partition 0 has `a` then `c`. The next is 2. Partition 1 has `b` at offset 0. That is not offset 0 of the first slice. The next is 1, so offset 1 is still empty. The address is partition plus offset.

`order-1` runs twice. Will the second time change partition or stay on 0? Guess.

```java KeyToPartitionDemo.java run
public class KeyToPartitionDemo {
    public static void main(String[] args) {
        // concept-model: partition = abs(hashCode) % n. Not the broker murmur2.
        int n = 2;
        String[] keys = {"order-1", "order-2", "order-1"};
        for (String key : keys) {
            int partition = Math.abs(key.hashCode()) % n;
            System.out.println(key + " -> partition " + partition);
        }
    }
}
```

Is the third line 0 or 1? Guess.
**Expected output**

```output
order-1 -> partition 0
order-2 -> partition 1
order-1 -> partition 0
```

`order-1` is 0 both times. `order-2` is 1. The formula is `abs(hashCode) % 2`. This is not Kafka murmur2. The same key stays on the same slice. The count is fixed at 2, so the third call does not move.

Try it yourself. Send two events of `order-1`, once by user id and once by order id. What happens to the order?

:::answer
Two slices can appear. Created can land on one partition and paid on the other. There is no order promise between them. Choose one key, the order id, and stick to it. A null key can break the same order by round-robin.
:::

## Common mistakes

- Saying only the offset when there are two slices. The address is both partition and offset.
- Calling `hashCode` the broker's murmur2. The number can differ on a real client.
- Leaving a null key where you need one order's order. The events land on different slices.
- Changing the count from 2 to 3 in the middle. Old history stays on the old slice.
- Hiding lag in one average. 2 on partition 0 and 1 on partition 1 are separate.

## Summary

- **Address.** Partition 0 offset 1 is message `c`. Partition 1 offset 0 is message `b`. The two 0s differ.
- **Key.** `order-1` is partition 0 both times. The formula is `abs(hashCode) % 2`, not murmur2.
- **Order.** Inside one slice `a` is before `c`. There is no promise between two slices.
- **Count.** 2 is fixed for study. A change can send an old key to a new slice.
- **Lag.** Next minus the reader offset. 2 on P0 and 1 on P1, total 3. An average can hide one slice.

The next chapter is Consumer group, where several readers split the partitions and a second group reads the same log again.

## Practice

1. What is the next offset of partition 0 and of partition 1?

:::answer
Partition 0's next is 2, because of `a` and `c`. Partition 1's next is 1, because of only `b`. The offset starts at 0 in each slice. Saying only the offset is incomplete.
:::

2. Which partition does `order-1` go to twice?

:::answer
Partition 0. `order-2` goes to partition 1. The formula is `abs(hashCode) % 2`. This is not Kafka's murmur hash. Same key, same slice. A null key can break order.
:::

## Interview Q&A

:::qa
What is the address made of partition and offset?
---
The partition is which list. The offset is the index of that list, from 0. Partition 0 offset 1 is message `c`. Partition 1 offset 0 is message `b`. The two offset 0s are different messages. Saying only the offset is incomplete when there are many slices. A commit should remember both numbers. The right offset on the wrong slice is the wrong message.
:::

:::qa
Why keep the same key on the same partition?
---
So the events of that key stay in order on one list. `order-1` goes to partition 0 twice in this demo. There is no order promise between two slices. Let the key be the order id when you want one order's order. A null key can round-robin and break order. Do not change the key in the middle.
:::

:::qa
Why is this hashCode not Kafka murmur2?
---
A broker uses murmur2. Our picker is `abs(hashCode) % n`. On a real client the partition number can differ. The idea is the same. The number is not always this one. The count is part of the formula. `n` is 2 because there are 2 partitions. If you change the count, keys move. The demo keeps the count fixed.
:::

:::qa
How does a hot key end parallelism?
---
One key's partition works alone and the others stay idle. A broad key such as a country does this. An order id is usually small. See it by comparing sizes, not by guessing. Our three calls do not show it. Lag is also separate per slice, so do not hide it in an average.
:::
