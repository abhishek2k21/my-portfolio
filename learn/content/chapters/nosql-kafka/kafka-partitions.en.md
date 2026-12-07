---
title: "Partition and offset"
slug: kafka-partitions
section: nosql-kafka
description: "A partition is an ordered slice of a topic. An offset starts at 0 inside that slice. The same key stays on the same slice."
tags: [kafka, partition, offset, key]
---

## Introduction

A partition is one ordered slice of a topic. One topic can keep many partitions so many machines can write. An offset is the position of a message inside that partition, and each partition starts its own offset at 0. Offset 0 on the second partition is not offset 0 on the first. This file is not an order pipeline from Amazon. The program is a concept model. No broker is running.

The first program shows two slices. Partition 0 has a then c, so offsets 0 and 1, and the next offset is 2. Partition 1 has only b, offset 0, and the next offset is 1. The second program lets the key choose the partition. The formula is abs(hashCode) % n, with n = 2. order-1 always lands on partition 0 and order-2 always lands on partition 1. This is Java String.hashCode, not Kafka murmur2. A real broker uses a different hash. The idea is the same: same key, same slice.

:::diagram
title: One partition stays in offset order
caption: Records in partition 0 stay in offset order. In this teaching map key 12 always uses partition 0. Key 7 uses partition 1. There is no single order across the two partitions.
lane: key 12 | partition 0 | offset 0 | offset 1
lane: key 7 | partition 1 | offset 0
:::

## 1. Two slices

### 1.1 Each slice has an offset

PartitionOffsetDemo is two arrays. The first is a and c. The second is only b. The loop prints the partition number and the offset inside it. next partition 0 offset=2 because there are two messages. next partition 1 offset=1 because there is one message. Do not treat the offset as topic-wide. The address is two numbers: partition and offset. Saying only offset 0 is incomplete when there are two slices. In an interview, write both.

Order exists only inside one partition. a is always before c on partition 0. There is no promise between b and a, because they are different slices. If your business needs b only after a, keep them on one partition. Take many partitions when the order belongs to different keys. That is the next section. For now: parallelism can break order if you ask for it across slices.

Partition 0 has offsets 0 and 1. Partition 1 has its own offset 0.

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

**Expected output**

```output
partition 0 offset 0 a
partition 0 offset 1 c
next partition 0 offset=2
partition 1 offset 0 b
next partition 1 offset=1
```

### 1.2 How many partitions

The partition count is a decision. More partitions give more parallel readers, because one reader reads one partition in the common model. Fewer partitions keep order in one place. We have 2, so mod 2 can show. A production number is not here. 2 is for study. Saying a thousand is a guess. In an interview, say: the count comes from the parallelism you want, and from the need for order. Do not hide both inside one number.

Changing the count can send keys to a new partition. order-1 was on partition 0, and a new count can send it to 1. Old history stays on 0 and new events land on 1. A reader who does not look in both places breaks the order. So do not change the count lightly. When you change it, say the plan. In this demo the count is fixed at 2. We do not change it in the middle.

## 2. The key chooses the slice

### 2.1 abs(hash) mod n

KeyToPartitionDemo runs order-1, order-2, and order-1 again. The partition is abs(hashCode) % n, with n = 2. order-1 is partition 0 both times. order-2 is partition 1. This is deterministic. It is not random. Kafka's default partitioner is murmur2, not Java hashCode. In an interview, do not say the broker uses this hashCode. Say: the same key stays on the same partition, by a hash. Our hash is Java hashCode.

A null key, or no key, lets a broker round-robin. Then two events of order-1 can land on different partitions and the order breaks. So where you need order, give a key. Let the key be the order id, not the user id, if you want the order of one order's events. A user id key piles every order of that user on one partition, which is sometimes fine and sometimes makes one partition heavy. Say what the key means.

order-1 is always partition 0. order-2 is partition 1. abs(hashCode) % 2, not Kafka murmur2.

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

**Expected output**

```output
order-1 -> partition 0
order-2 -> partition 1
order-1 -> partition 0
```

### 2.2 A hot key

A hot key means one key is so busy that its partition works alone and the others rest. The benefit of parallelism ends. The way to see it is to compare sizes, not to guess. Our three keys do not show this. Remember the name. If the key is an order id and one order does not have a thousand events, a hot key is rare. If the key is a country and one country takes all the traffic, you are left with one partition. Do not make the key that broad.

Changing the key can break order. Sending order-1 sometimes by user id and sometimes by order id will make two slices. Choose one key and stick to it. Keep a version in the event, not in the key, unless the version is part of the order. This is a small rule. In the demo the key is stable across three calls. order-1 returns 0 twice. That is the test.

## 3. Reading is also by slice

### 3.1 The address is two numbers

If you give a reader partition 0 offset 1, the message is c. Partition 1 offset 1 does not exist yet. The next is 1, which means offset 0 has been written and 1 is empty. The right offset on the wrong partition is the wrong message or a missing one. So a commit should remember both numbers. Committing only an offset drifts across slices. The next chapter will bring the commit idea with a group. Here, learn the address.

Lag is also per partition. If partition 0's next offset is 2 and the reader is at 0, the lag is 2. If partition 1's next offset is 1 and the reader is at 0, the lag is 1. Add them and the total lag is 3. Lag means how many messages are still unread. The formula is next offset minus the reader offset. This metric does not print here. The arithmetic is enough. Do not average it into one number and hide a stuck slice.

### 3.2 The name rebalance

Rebalance means splitting partitions across readers again. If a reader leaves, its partition moves to another. The new reader continues from the committed offset. If the commit is old, some messages are processed twice. That is at-least-once in the delivery chapter. Here it is only the name. The code is in the next chapter, a print of two members and one leaving. For now, understand partitions as an address.

One partition sits with one reader in a group at a time, in the common model. If two readers read the same partition, you get both broken order and double work. So inside a group the work is shared, not copied. If there are two groups, both read the whole topic. That is the next decision. In this section one point: a slice has one owner when you want to process it once.

## 4. Do not lie about the hash

### 4.1 Add it on paper

Students name a hash without reading the broker source and then predict the wrong output. Our program predicts because the sum is small. order-1 is 0 twice. That is the test. When you run a real client, the partition number can differ. The idea should pass. The number will not always be this one. The concept-model comment is this limit. The page will know this is not a broker.

The partition count 2 is part of the formula. n is 2 because of that. If the count were 3, n would be 3 and the numbers would change. That is why a count change moves keys. The demo keeps the count constant. Do not memorize the output apart from the formula. Remember the formula: abs(hashCode) % n. Then the number comes out by itself.

### 4.2 Next is a group

The account of the partition chapter: two slices, separate offsets, order-1 always on 0, order-2 always on 1. The address is partition plus offset. A hot key makes one slice heavy. Keep the count fixed until there is a plan. The next chapter is a consumer group. There several readers split the partitions, and a second group reads the same log again.

In an interview, first say the order inside one partition, then do not claim order between slices. Then give the example of order-1 twice. Then say our sum is not the broker's hash. Three lines. We are not writing their partition count.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A partition is an ordered slice. Each slice has its own offset starting at 0. | Two addresses.
line: Partition 0 offset 1 is not partition 1 offset 1. | Do not say only the offset.
line: The same key stays on the same partition. order-1 stays on 0. | Twice.
line: abs(hashCode) % 2 is not the broker murmur2. | Say the limit.
line: There is no order promise between two partitions. | Order is inside one slice.
line: A hot key makes one slice busy and the others idle. | Do not use a country as the key.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two slices.** PartitionOffsetDemo is two arrays. The first is a and c. The second is only b. The loop prints the partition number and the offset inside it. next partition 0 offset=2 because there are two messages. next partition 1 offset=1 because there is one message. Do not treat the offset as topic-wide. The address is two numbers: partition and offset. Saying only offset 0 is incomplete when there are two slices. In an interview, write both.
- **2. The key chooses the slice.** KeyToPartitionDemo runs order-1, order-2, and order-1 again. The partition is abs(hashCode) % n, with n = 2. order-1 is partition 0 both times. order-2 is partition 1. This is deterministic. It is not random. Kafka's default partitioner is murmur2, not Java hashCode. In an interview, do not say the broker uses this hashCode. Say: the same key stays on the same partition, by a hash. Our hash is Java hashCode.
- **3. Reading is also by slice.** If you give a reader partition 0 offset 1, the message is c. Partition 1 offset 1 does not exist yet. The next is 1, which means offset 0 has been written and 1 is empty. The right offset on the wrong partition is the wrong message or a missing one. So a commit should remember both numbers. Committing only an offset drifts across slices. The next chapter will bring the commit idea with a group. Here, learn the address.
- **4. Do not lie about the hash.** Students name a hash without reading the broker source and then predict the wrong output. Our program predicts because the sum is small. order-1 is 0 twice. That is the test. When you run a real client, the partition number can differ. The idea should pass. The number will not always be this one. The concept-model comment is this limit. The page will know this is not a broker.
- **5. Edge.** Saying only the offset is incomplete.

## Practice Questions

1. What is the next offset of partition 0 and of partition 1?

:::answer
**Answer:** P0 is 2, because of a and c. P1 is 1, because of only b.

1. The offset starts at 0 in each slice.
2. P1's 0 is not P0's 0.
3. The address is two numbers.

**Edges:** Saying only the offset is incomplete.
:::

2. Which partition does order-1 go to twice?

:::answer
**Answer:** Partition 0. order-2 goes to partition 1.

1. abs(hashCode) % 2.
2. This is not Kafka's murmur hash.
3. Same key, same slice.

**Edges:** A null key can break order.
:::

3. Why is there no order between two partitions?

:::answer
**Answer:** They are different lists. There is no promise between a and b.

1. Inside one slice, a is before c.
2. If the business needs one order, use one partition.
3. Parallelism across slices can break order.

**Edges:** Keep the key whose order you need.
:::

4. What does a hot key do?

:::answer
**Answer:** One partition becomes heavy and the others rest.

1. A broad key such as a country can do this.
2. An order id is usually small.
3. Compare sizes. Do not guess.

**Edges:** Do not change the key in the middle.
:::

5. What is the formula for lag?

:::answer
**Answer:** Next offset minus the reader offset, on each partition.

1. P0 next 2 and reader 0, lag 2.
2. P1 next 1 and reader 0, lag 1.
3. The total is 3. Do not hide one slice.

**Edges:** The metric does not print in this program.
:::

6. What moves if you change the count from 2 to 3?

:::answer
**Answer:** The mod changes, and an old key can move to a new slice.

1. Old history stays on the old slice.
2. Do not change the count without a plan.
3. The demo count is fixed.

**Edges:** The formula is the sum, then the remainder by the count.
:::

## Assignment

Build partition 0 and 1 from two arrays, messages a,c and b. Print each offset and the next offset. Then compute the partition of order-1 and order-2 as abs(hashCode) % 2, and run order-1 twice. In a comment, say this is not the broker's hash, and there is no order between two slices. Do not open a socket.

## Q&A

:::qa
What is the address made of partition and offset?
---
The partition is which list. The offset is the index of that list, from 0. Partition 0 offset 1 is message c. Partition 1 offset 0 is message b. The two offset 0s are different messages.

Saying only the offset is incomplete when there are many slices. A commit should remember both numbers. The right offset on the wrong slice is the wrong message.
:::

:::qa
Why keep the same key on the same partition?
---
So the events of that key stay in order on one list. order-1 goes to partition 0 twice in this demo. There is no order promise between two slices.

Let the key be the order id when you want one order's order. A null key can round-robin and break order. Do not change the key in the middle.
:::

:::qa
Why is this hashCode not Kafka murmur2?
---
A broker uses murmur2. Our picker is abs(hashCode) % n. On a real client the partition number can differ. The idea is the same. The number is not always this one.

The count is part of the formula. n is 2 because there are 2 partitions. If you change the count, keys move. The demo keeps the count fixed.
:::

:::qa
How does a hot key end parallelism?
---
One key's partition works alone and the others stay idle. A broad key such as a country does this. An order id is usually small.

See it by comparing sizes, not by guessing. Our three calls do not show it. Say the name when one slice is heavy.
:::

:::qa
Why not hide lag in one number?
---
Each partition's lag is separate. 2 on P0 and 1 on P1, total 3. An average can hide a stuck slice. The formula is next minus the reader offset.

The metric does not print in this program. The arithmetic is enough. Rebalance continues a new reader from an old commit. That is the next chapter.
:::

:::qa
Why is this not a broker?
---
There are two arrays and one sum. No port opened. The comment says concept-model. Replication and disk are not here.

The count 2 is for study. It is not a company's partition count. Use the name hash when the source is that hash. Here it is a sum.
:::

