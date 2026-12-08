---
title: "Database replication"
slug: databases-replication
section: system-design
description: "A replica at version 34 is 6 behind a primary at 40. Seven of ten reads see lag zero."
tags: ["replication","replica","lag"]
code: java
---

## Why it matters

One database is a single place to lose. A replica is another copy of the same writes. The copy is not magic: if it applies changes after the primary commits, a read on the replica can miss the write you just made. That gap is lag, counted here in versions. Reads that must see their own write stay on the primary. Reads that can tolerate a moment behind can use the replica and spare the primary.

## Definition

ReplicaLag prints 40 minus 34, which is 6. Six versions have committed on the primary and have not applied on the replica. ReplicaReads walks ten lag samples and counts the zeros. Seven reads are safe to serve from a replica under this lesson's rule that lag must be zero. The other three are behind. Asynchronous replication lets the primary answer the writer before the replica has the row. Synchronous replication waits for the replica and raises the latency of the write. A failover promotes a replica. If you promote one that is 6 behind, those 6 versions are the writes you may lose. The program does not perform a failover. It prints the lag you would be promoting.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: The write lands on the primary first
caption: The write lands on the primary first. The replica applies the same change afterwards. A read on the replica can be a moment behind.
lane: write | primary | replica
:::

The primary version is 40. The replica version is 34. The print is the lag.

```java ReplicaLag.java run
public class ReplicaLag {
    public static void main(String[] args) {
        // a replica is a copy; lag is how many versions it is behind
        int primaryVersion = 40;
        int replicaVersion = 34;
        System.out.println(primaryVersion - replicaVersion);
    }
}
```

**Expected output**

```output
6
```

Ten reads carry a lag. A read is counted when that lag is zero.

```java ReplicaReads.java run
public class ReplicaReads {
    public static void main(String[] args) {
        // a read is safe on a replica only when that copy's lag is zero
        int[] lag = {0, 0, 2, 0, 5, 0, 0, 1, 0, 0};
        int safe = 0;
        for (int g : lag) if (g == 0) safe++;
        System.out.println(safe);
    }
}
```

**Expected output**

```output
7
```

Requirements: the service keeps a second copy, and a read of a brand-new write must not land on a stale copy. Estimate: primary 40, replica 34, ten sample lags. High-level design: write, primary, replica. Deep dive: lag is 6. Safe reads are 7. Trade-off: async copies add read capacity and can lag. Sync copies lag less and slow the writer.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

40 minus 34 is 6. Print 6. Lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. The zeros are seven. Print 7. A read with lag 2 is not in that seven. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Reading your own new write from a replica that is still behind.
- Promoting the replica and forgetting the versions it has not applied.
- Calling async and sync the same. Sync waits. Async does not.
- Treating 40 and 34 as live metrics. They are the lesson's versions.

## Summary

- A replica is a copy of the primary. Lag is how far behind that copy is.
- Version 40 against version 34 prints a lag of 6.
- Seven of the ten lesson reads have lag zero. Those are the safe replica reads.
- Async replication answers the writer before the replica applies the change.
- Promoting a lagging replica can drop the versions it never applied.

## Practice

1. What does ReplicaLag print?

:::answer
6. The primary is at 40 and the replica is at 34.
:::

2. What does ReplicaReads print?

:::answer
7. Seven of the ten lag samples are zero.
:::

3. Where should a read of a write you just committed go?

:::answer
To the primary, until you know the replica has applied it. A replica with lag can miss that write.
:::

## Interview Q&A

:::qa
What is replica lag?
---
How many versions the copy is behind the primary. Here that is 40 minus 34, so 6.
:::

:::qa
Why can a user miss their own write?
---
The write committed on the primary. The read went to a replica that had not applied it yet. The row is not missing. It is late.
:::

:::qa
What does synchronous replication change?
---
The primary waits until the replica has the change. The writer pays latency. The lag on that replica stays smaller.
:::

:::qa
What do you risk in a failover?
---
Any version the chosen replica has not applied. Promoting the copy that is 6 behind can lose those 6.
:::

:::qa
When is a replica read acceptable?
---
When the product can show data from a moment ago. The lesson counts that as lag zero only. A product might allow a small lag. Say which you mean.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
