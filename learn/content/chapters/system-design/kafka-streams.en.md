---
title: "Kafka and event streams"
slug: kafka-streams
section: system-design
description: "Key 42 on 8 partitions lands on 2. A log end of 100 and an offset of 88 leave lag 12."
tags: ["kafka","partition","lag"]
template: concept
code: java
---

## Why it matters

A job that vanishes after one reader cannot be read again, and a slow reader has no number for how far behind it is. An interviewer asks where order lives, and what lag means. Where you'll see this in a real job: one customer's updates must stay in order, and a slow reader must show a gap you can measure. The lesson assumption is key 42 on 8 partitions, which lands on 2, and a log end of 100 with offset 88, which leaves lag 12. These figures are not a cluster's traffic.

## Definition

An event stream is an append-only log. You add a record at the end, and you do not rewrite the middle. A topic is the name of that log. A partition is one ordered slice of the topic. A key picks the slice by remainder, so the same key stays in one order. An offset is the position of one record in that partition.

Picture a notebook that only takes a new line at the bottom. A queue is a slip you throw away once the work is marked done, so a second reader cannot see it. The notebook stays until old pages are removed, so you can start again at an older line.

A tiny example: key 42 on 8 partitions is 42 % 8, and `PartitionOf` prints 2. A log end of 100 minus offset 88 is 12, and `ConsumerLag` prints 12.

## How it works

### One key, one slice

Order does not belong to the whole topic. It belongs to one partition, one ordered slice. The key picks that slice with a remainder. `PartitionOf` takes key 42 and 8 partitions and prints `42 % 8`, which is 2, because 8 times 5 is 40 and the leftover is 2. The same key always leaves the same remainder, so every record for key 42 stays on partition 2, in the order they were appended. A different key can land on that same slice. Key 50 also leaves remainder 2. Those two keys share a slice, and the slice still has one order. Key 40 leaves remainder 0, a different slice, and the file does not print 0. It prints 2.

If you change the partition count, the remainder changes and the key moves. Old records stay on the old slice. New records for the same key can land somewhere else, and the single order breaks across two slices. That is why a lesson treats the partition count as fixed while you reason about order. Eight partitions here are a lesson input, not a measured cluster.

### Offset, lag, and a second reading

An offset is a bookmark: the position of one record in that partition. The consumer offset is how far that reader has got. The log end is the position after the newest record. Lag is log end minus the consumer offset. End 100 and offset 88 leave 12. `ConsumerLag` prints 12. Those 12 records are still in the log, waiting. Lag is the sign the consumer is behind. It is not a live metric from a company. Change the end or the offset and the print changes.

A consumer group is a set of readers that share the topic. Each partition is given to one consumer in the group, so two readers in that group do not split one slice and break its order. Another group is a second set of readers, with its own offsets. That is possible only because the log keeps the record. Replay means starting again from an older offset, while the record is still there. Retention is the limit, by time or by size, after which old records are deleted. After retention removes them, that older offset is gone and replay of those records fails.

A traditional queue removes the message after ack. Ack is the consumer's signal that it has taken the message. Once the slip is thrown away, you cannot read it again. The producer would have to send it a second time. The log does not need that. The record stays until retention deletes it, and a new reader, or the same reader moved backward, can start at an older offset.

:::diagram
title: Key 42 stays on one slice
caption: Key 42 with 8 partitions lands on partition 2, and a log end of 100 minus offset 88 leaves a lag of 12.
lane: producer | partition | consumer group
:::

| | queue | append-only log |
| --- | --- | --- |
| What it is | A line of jobs | A topic, the name of a log that only grows at the end |
| After the consumer finishes | Ack removes the message, so it cannot be read again | The record stays until retention deletes it |
| Order | One line, one sequence | Order is inside one partition, and a key stays on key modulo partitions |
| Replay | You cannot start again from a message that is already gone | Start again from an older offset while the log still holds it |
| Common pitfall | Expecting a second reader to see the same job | Expecting order across partitions, or calling lag 12 a live metric |

Which one should I pick? Pick a queue when the job is done once and nobody needs to read it again. Pick an append-only log when you need replay, more than one group of readers, or order by key. `PartitionOf` prints 2. `ConsumerLag` prints 12. Change the key or the end and the print changes.


## Example

The partition first. Then the lag. Guess: 2, then 12.

```java PartitionOf.java run
public class PartitionOf {
    public static void main(String[] args) {
        // key 42 on 8 partitions stays on the remainder
        int key = 42;
        int partitions = 8;
        System.out.println(key % partitions);
    }
}
```

**Expected output**

```output
2
```

Line by line, `key` is 42 and `partitions` is 8. `println` prints `key % partitions`. Eight times 5 is 40, and 42 minus 40 leaves 2, so the line is 2. The comment says the key stays on that remainder. The same key keeps landing on partition 2, which is why its records stay in one order.

```java ConsumerLag.java run
public class ConsumerLag {
    public static void main(String[] args) {
        // log end 100, consumer offset 88
        int end = 100;
        int offset = 88;
        System.out.println(end - offset);
    }
}
```

**Expected output**

```output
12
```

Line by line, `end` is 100, the log end. `offset` is 88, the consumer offset. `println` prints `end - offset`, which is 12. The comment names those two positions. Lag 12 means the reader is 12 records behind the end. The records are still in the log. A queue would have removed them after ack.

Try it yourself. Key 40 on 8 partitions leaves what remainder?

:::answer
0. Eight times 5 is 40, and the remainder is 0, so that key would land on partition 0. The file uses key 42, and `PartitionOf` prints 2. Change the key and the slice changes. The lag program is separate: 100 minus 88 is still 12.
:::


## Common mistakes

- Treating the whole topic as one order. Order lives inside one partition, and key 42 stays on partition 2.
- Expecting a second read after ack. A queue removes the message. The log keeps it until retention.
- Calling lag 12 a live cluster metric. End 100 and offset 88 are lesson inputs.
- Changing the partition count and still expecting the old key on the old slice. The remainder moves.
- Giving one partition to two consumers in the same group, which splits the order of that slice.

## Summary

- **Partition.** Key 42 on 8 partitions leaves remainder 2, and `PartitionOf` prints 2.
- **Order.** The same key stays on that slice, so its records stay in append order.
- **Lag.** Log end 100 minus offset 88 is 12, and `ConsumerLag` prints 12.
- **Replay.** You start again from an older offset while retention still holds the record.
- **Queue.** After ack the message is gone, so a second reader cannot see it.

Lag 12 is the sign the consumer is behind. The next chapter is Backpressure and dead-letter queues. It says what to do when the line is full or a message always fails.

## Practice

1. What does `PartitionOf` print, and where does key 40 go?

:::answer
2. Key 42 modulo 8 is 2, because 8 times 5 is 40 and the leftover is 2. Key 40 modulo 8 is 0, so that key would land on partition 0. The file prints 2 because the key in the file is 42. Same key, same remainder, same slice.
:::


2. How is lag 12 built, and why can the log be read again?

:::answer
Log end 100 minus consumer offset 88 is 12. `ConsumerLag` prints that difference. The records are still in the log until retention deletes them, so replay can start at an older offset. A queue removes the message after ack, and then there is nothing left to read.
:::


## Interview Q&A

:::qa
Why does key 42 land on partition 2?
---
A partition is one ordered slice of the topic, and the key picks the slice by remainder. Eight times 5 is 40, and 42 minus 40 is 2, so `42 % 8` is 2. `PartitionOf` prints 2. The same key always leaves that remainder, so its records stay in one order. Key 40 would leave 0. Change the partition count and the remainder can move the key to another slice.
:::


:::qa
What is lag, and what does 12 mean here?
---
Lag is the log end minus the consumer offset. The offset is the position of the reader in one partition. End 100 and offset 88 leave 12, and `ConsumerLag` prints 12. Those 12 records are still in the log. The number says the reader is behind. It is a lesson assumption, not a measured lag from a cluster. Move the offset forward and the lag shrinks.
:::


:::qa
Why can a log replay a record that a queue cannot?
---
A queue removes the message after ack, the signal that the consumer has taken it. Once the message is gone, a second read has nothing to fetch unless the producer sends it again. An append-only log keeps the record until retention, a time or size limit, deletes it. Replay means starting again from an older offset while the record is still there. After retention, that older offset is gone.
:::


:::qa
Why does one consumer group give each partition to one consumer?
---
Order lives inside one partition. If two consumers in the same group both read that slice, they can split the sequence and the key's order breaks. The group gives each partition to one consumer so that slice stays a single sequence. Another group is a separate set of readers with its own offsets, which works because the log still holds the records. One group does not delete the log for the other.
:::
