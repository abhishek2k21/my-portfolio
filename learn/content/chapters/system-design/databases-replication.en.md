---
title: "Database replication"
slug: databases-replication
section: system-design
description: "A replica at version 34 is 6 behind a primary at 40. Seven of ten reads see lag zero."
tags: ["replication","replica","lag"]
code: java
---

## Why it matters

One database is a single place to lose. Replication means the same data is written to more than one database so a copy survives a failure. The second copy is a replica. The copy is not instant. If the replica applies changes after the primary commits, a read on the replica can miss the write you just made. That gap is lag, counted here in versions. Reads that must see their own write stay on the primary. Reads that can show data from a moment ago can use the replica and spare the primary. Where you'll see this in a real job: a product page can read a replica, and the screen that confirms a payment you just sent stays on the primary.

## Definition

Replication is the same data written to more than one database so a copy survives a failure. The primary is the database that takes the write first. The replica is the other database. Lag is how many versions the replica is behind.

`ReplicaLag` prints 40 minus 34, which is 6. Six versions have committed on the primary and have not applied on the replica. `ReplicaReads` walks ten lag samples and counts the zeros. The samples are 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of them are 0. Under this lesson's rule, a replica read is safe only when lag is 0. The other three are behind: one sample is 2, one is 5, and one is 1.

Asynchronous replication lets the primary answer the writer before the replica has the row. Synchronous replication waits for the replica and raises the latency of the write. A failover promotes a replica. If you promote one that is 6 behind, those 6 versions are the writes you may lose. The program does not perform a failover. It prints the lag you would be promoting.

The prints to recompute here are 6 and 7. A memorized 7, or 75, or 140, needs its own inputs. The 7 in this lesson is the count of zero-lag samples, not a free-floating print. A loop that refuses five writes is a small check. It is a poor picture of a primary and a replica.

## Example

Brute means the first plain try: one database, and a hope that it never fails and never falls behind. Better means you add a replica, and a gap remains, because the copy can lag or a failover can drop versions it never applied. Optimal means the diagram plus the two programs, and a number you can recompute: 40 minus 34 is 6, and seven of the ten samples have lag 0.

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

Say the design in an order a listener can check. The requirement comes first. The service keeps a second copy, so one failure does not erase the data. A read of a brand-new write must land on a copy that already has it. The estimate comes next, with the unit. Primary version 40. Replica version 34. Ten sample lags. Versions are a count of commits. They are a different unit from the count of safe reads.

The diagram is the shape. The write lands on the primary. The replica applies the same change afterwards. A read on the replica can be a moment behind. Point at the primary and say it holds version 40. Point at the replica and say it holds version 34.

The deep dive is the program. `ReplicaLag` prints 6, because 40 minus 34 is 6. `ReplicaReads` prints 7, because seven samples are 0. The samples that are 2, 5, and 1 stay out of that 7. If a listener changes 34, recompute the 6 before you defend it.

The trade-off is the loss that comes with the gain. Async copies add read capacity and can lag. Sync copies keep the replica closer and slow the writer, because the primary waits. Promoting a replica that is 6 behind can drop those 6 versions. Stop there. A vendor name does not make the 6 or the 7 more real.

## Dry run

Start with the versions. The primary is at 40. The replica is at 34. Subtract. 40 minus 34 is 6. Print 6. That 6 is a count of versions the replica has not applied. Then walk the ten lags in order: 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. The first two are safe. The 2 is behind. The next 0 is safe. The 5 is behind. The next two zeros are safe. The 1 is behind. The last two zeros are safe. The zeros are seven. Print 7. A read with lag 2 is not in that seven. Read both prints again and match each digit to this walk before you trust the diagram.

## Common mistakes

- Reading your own new write from a replica that is still behind.
- Promoting the replica and forgetting the versions it has not applied. A replica at 34, against a primary at 40, has not applied 6 versions.
- Calling async and sync the same thing. Sync waits. Async answers before the replica applies the change.
- Treating 40 and 34 as live metrics. They are the lesson's versions.
- Quoting a memorized 75 or 140 for this subtraction. The prints here are 6 and 7.

## Summary

- Replication writes the same data to more than one database so a copy survives a failure. Lag is how far behind that copy is.
- Version 40 against version 34 prints a lag of 6.
- Seven of the ten lesson reads have lag 0. The other three are 2, 5, and 1.
- Async replication answers the writer before the replica applies the change. Sync waits, and the writer pays latency.
- Promoting a replica that is 6 behind can drop the versions it never applied.

The next chapter is sharding: splitting rows across machines by a key, and the queries that then have to ask every machine.

## Practice

1. What does ReplicaLag print?

:::answer
6. The primary is at 40 and the replica is at 34. 40 minus 34 is 6. Those 6 versions are committed on the primary and not yet applied on the replica.
:::

2. What does ReplicaReads print?

:::answer
7. The ten samples are 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of them are 0. The 2, the 5, and the 1 are the three that stay behind.
:::

3. Where should a read of a write you just committed go?

:::answer
To the primary, until you know the replica has applied it. A replica with lag can miss that write. In this lesson a lag of 6 means six versions are still missing on the copy at 34.
:::

4. What changes if the replica version is 40 as well?

:::answer
The lag becomes 0, because 40 minus 40 is 0. The program on disk still prints 6, because the file still sets the replica at 34. Recompute when the input changes. The ten samples are a separate list.
:::

## Interview Q&A

:::qa
What is replica lag?
---
Lag is how many versions the copy is behind the primary. Replication writes the same data to more than one database so a copy survives a failure, and the copy can still be late. Here the lag is 40 minus 34, so 6. Those 6 are lesson versions you can recompute from the two inputs. They are separate from a live metric on a dashboard.
:::

:::qa
Why can a user miss their own write?
---
The write committed on the primary. The read went to a replica that had not applied it yet. The row is late, and the gap is the lag. In this lesson the primary is at version 40 and the replica is at version 34, so the gap is 6. A read that must see its own write stays on the primary until the replica catches up.
:::

:::qa
What does synchronous replication change?
---
The primary waits until the replica has the change. The writer pays latency. The lag on that replica stays smaller, because the answer goes out after the copy has the row. Asynchronous replication answers before the replica applies the change, which is why a read can miss a write that just committed. The lesson still prints 6 when the versions are 40 and 34.
:::

:::qa
What do you risk in a failover?
---
Any version the chosen replica has not applied. Promoting the copy that is 6 behind can lose those 6. The program does not run the failover. It prints the lag you would be promoting, which is 40 minus 34. The ten samples are a different count: seven of them are already at lag 0, and three are not.
:::

:::qa
When is a replica read acceptable?
---
When the product can show data from a moment ago. The lesson counts a replica read as safe only when lag is 0, and seven of the ten samples meet that rule. A product might allow a small lag, such as the sample that is 1, or it might refuse the sample that is 2 or 5. Say which rule you mean. The subtraction 40 minus 34 stays 6 either way.
:::

:::qa
What should you say if someone quotes 75 or 140 here?
---
Ask for the inputs. This lesson prints 6 for 40 minus 34, and 7 for the zero-lag samples in a list of ten. A memorized 75 or 140 belongs to a different assumption. The 7 in this chapter is that safe-read count. A loop that refuses five writes is a small check, and it is a poor picture of this primary and replica. Recompute from 40, 34, and the ten samples.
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
