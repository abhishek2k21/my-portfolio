---
title: "CAP"
slug: cap
section: system-design
description: "A partitioned stand-in that prefers consistency refuses 5 writes. One that prefers availability diverges by 5."
tags: ["cap","partition","availability"]
code: java
---

## Why it matters

CAP is a choice you face when the network splits, not a slogan for a normal afternoon. During a partition, the two sides cannot talk. If both sides accept writes, the copies can disagree. If you refuse writes on a side that cannot check the other, the copies that still answer stay equal and some clients get a refusal. You do not get every client served and a single up-to-date value while the split lasts. The programs are concept models: one loop, a boolean, a count. They are not a cluster.

## Definition

CapRefuse sets partition and preferConsistency. All 5 writes take the refuse branch. The print is 5. CapDiverge turns the preference off, so the condition that refuses is false, all 5 writes are accepted, and divergence is 5 because a partition is on. Consistency here means a single value, not 'the replicas usually catch up.' Availability here means the side answers, not 'the vendor dashboard is green.' When there is no partition, CAP does not force the choice. PACELC is the reminder that even then you trade latency against consistency. The files do not model PACELC. They model the partition branch only.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: One choice during a partition
caption: During a partition, serving both sides lets the copies diverge. Refusing one side keeps the copies that still answer equal.
lane: partition | answer both sides | copies may differ
lane: partition | stop one side | copies stay equal
:::

This is a stand-in, not a cluster. A partition and a preference for consistency refuse every write in the loop.

```java CapRefuse.java run
public class CapRefuse {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers consistency
        boolean partition = true;
        boolean preferConsistency = true;
        int writes = 5;
        int refused = 0;
        for (int i = 0; i < writes; i++) {
            if (partition && preferConsistency) refused++;
        }
        System.out.println(refused);
    }
}
```

**Expected output**

```output
5
```

The same loop with consistency turned off accepts the writes. The print is how far the copies may diverge.

```java CapDiverge.java run
public class CapDiverge {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers availability
        boolean partition = true;
        boolean preferConsistency = false;
        int writes = 5;
        int accepted = 0;
        for (int i = 0; i < writes; i++) {
            if (!(partition && preferConsistency)) accepted++;
        }
        int divergence = partition ? accepted : 0;
        System.out.println(divergence);
    }
}
```

**Expected output**

```output
5
```

Requirements: during a split, say whether a side may answer. Estimate: 5 writes, one boolean. High-level design: partition, answer both sides, or stop one side. Deep dive: refuse prints 5. Diverge prints 5. Trade-off: refusing protects one value and turns clients away. Answering serves clients and lets the copies disagree until they can talk again.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Partition true, prefer consistency true, five passes, each pass increments refused. Print 5. Then prefer consistency false, five passes, each pass accepts, divergence equals the accepted count because the partition is on. Print 5. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Applying CAP on a quiet network. The choice is about a partition.
- Using the word availability for a green dashboard. Here it means the partitioned side answers.
- Treating the loop as a real cluster. The comment says concept-model.
- Promising both a refusal-free service and identical copies while the split lasts.

## Summary

- CAP is a partition choice: answer on both sides, or keep one value.
- The consistency stand-in refuses 5 writes and prints 5.
- The availability stand-in accepts 5 writes and prints a divergence of 5.
- These files are concept models. They are not a running cluster.
- With no partition, CAP does not force that choice. Latency versus consistency remains.

## Practice

1. What does CapRefuse print?

:::answer
5. All five writes are refused because the stand-in is partitioned and prefers consistency.
:::

2. What does CapDiverge print?

:::answer
5. All five writes are accepted, and that count is the divergence while the partition is on.
:::

3. Why are these programs marked concept-model?

:::answer
A loop and a boolean stand in for a cluster. The build runs them. They do not open sockets or lose packets.
:::

## Interview Q&A

:::qa
When does CAP apply?
---
When a partition stops sides from talking. On a healthy network you still choose latency against consistency, and that choice has another name.
:::

:::qa
What does the refuse path protect?
---
A single value among the copies that still answer. Clients on the refused side do not get a write.
:::

:::qa
What does the diverge path allow?
---
Both sides answer. The copies can hold different writes until the partition heals. The print is the count of those accepted writes.
:::

:::qa
Why not call this a cluster test?
---
Nothing connects two processes. The boolean is the partition. The page should say concept model, and it does.
:::

:::qa
What is left when the network is fine?
---
A trade of latency against how soon a read sees a write. PACELC names that 'else' case. These files do not compute it.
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
