---
title: "CAP"
slug: cap
section: system-design
description: "A partitioned stand-in that wants the newest data refuses 5 writes. One that always answers diverges by 5."
tags: ["cap","partition","availability"]
code: java
---

## Why it matters

When the network is cut in the middle, the two sides cannot talk. You choose between answering with the newest data and always answering. That choice is called CAP. It is not a slogan for an ordinary afternoon. An interviewer wants the decision during the split, not a poster for a healthy network. Where you'll see this in a real job: one write sits on two copies and the line between them breaks, so you either refuse one side or you let the copies disagree. This lesson has 5 writes. If you choose the newest data, 5 are refused. If you choose to always answer, the divergence is 5. These programs are concept models: one loop, one boolean, one count. They are not a cluster.

## Definition

CAP means that during a network split you choose between answering with the newest data and always answering. That split is called a partition. Consistency here is whether readers see the latest write, which is the newest data. Availability here means the partitioned side still answers. It is not a green dashboard.

CapRefuse sets partition and preferConsistency. All 5 writes take the refuse branch. The print is 5. CapDiverge turns the preference off, so the condition that refuses is false, all 5 writes are accepted, and divergence is 5 because a partition is on. When there is no partition, CAP does not force the choice. PACELC is the reminder that even then you trade latency against consistency. Latency is the wait the caller feels. The files do not model PACELC. They model the partition branch only.

The requirement is this: during the split, say whether a side can answer. The estimate is 5 writes and one boolean. That is not a company's traffic. The high-level design is two lanes: answer both sides, and the copies may differ; stop one side, and the copies that still answer stay equal. The deep dive is the two programs. The trade-off comes after the number. Refusing saves one value and turns clients away. Answering serves the clients and lets the copies stay apart until they can talk again. If you cannot name the loss, the drawing is unfinished.

## Example

Brute means the first rough try: one bigger box, and a hope that it keeps up. Better means you split the work and still leave a hole, such as one hot piece, one old copy, or a retry that does the work twice. Optimal means the shape you would actually run: the diagram, plus a number you can compute again from the lesson inputs.

In this chapter the brute hope is that every client still gets the newest data during the split. Better stops one side or answers both, and never says the print, so the choice stays a slogan. Optimal is the two programs. Refuse prints 5. Diverge prints 5. You can compute both again from 5 writes.

:::diagram
title: One choice during a partition
caption: During a partition, serving both sides lets the copies diverge. Refusing one side keeps the copies that still answer equal.
lane: partition | answer both sides | copies may differ
lane: partition | stop one side | copies stay equal
:::

This is a stand-in, not a cluster. A partition plus the consistency preference refuses every write in the loop.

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

The same loop accepts writes when consistency is off. The print is how far the copies can diverge.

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

In CapRefuse, `partition` is true and `preferConsistency` is true. The loop runs `i` from 0 through 4. Each pass adds 1 to `refused`. The end is 5, and the print is 5. These are not 5 machines. These are 5 refused writes. In CapDiverge the preference is false, so `partition && preferConsistency` is false, and the opposite of that is true. All 5 writes are accepted. The partition is on, so divergence equals the accepted count, and the print is 5 again. If the partition were false, divergence would be 0, because the line is `partition ? accepted : 0`. The file does not print that case. The comment says concept-model. Do not call the loop a cluster.

Say the design in this order. The requirement: during the split, newest data or always an answer. The estimate: 5 writes, one boolean. The diagram: partition, answer both sides, or stop one side. The deep dive: refuse 5, diverge 5. The trade-off: refusing turns clients away. Answering lets the copies stay apart. A vendor name does not make the number more real. If the listener changes the writes to 7, do not repeat the old 5. With the same boolean, 7 are refused or the divergence is 7.

## Dry run

Partition is true, prefer consistency is true, and the loop runs 5 times. Each pass adds 1 to refused. After 0 the count is 1, then 2, then 3, then 4, then 5. The print is 5. Then prefer consistency is false. The same 5 passes are accepted, because the condition that refuses is false. Divergence equals the accepted count, because the partition is on. The print is 5 again. Match both prints to this walk before you trust the diagram alone. The unit is writes, not machines.

## Common mistakes

- Applying CAP to a quiet network. The choice is about a partition.
- Using the word availability for a green dashboard. Here it means the partitioned side answers.
- Treating the loop as a real cluster. The comment says concept-model.
- Promising both an unrefused service and the same copies during the split.
- Calling 5 a measured outage count from a company. These are the lesson's writes.

## Summary

- **CAP.** During a network split you choose between answering with the newest data and always answering.
- **Refuse.** The stand-in that wants consistency refuses 5 writes and prints 5.
- **Diverge.** The stand-in that wants availability accepts 5 writes and prints a divergence of 5.
- **Model.** These files are concept models. They are not a running cluster.
- **No partition.** CAP does not force that choice. A trade of latency against consistency remains, and these files do not compute it.

## Practice

1. What does CapRefuse print?

:::answer
5. All five writes are refused because the stand-in is partitioned and wants the newest data. Consistency here is whether a reader sees the latest write. The loop adds to refused on every pass, from 0 to 5.
:::

2. What does CapDiverge print?

:::answer
5. All five writes are accepted, and that count is the divergence while the partition is on. The preference is false, so the condition that refuses does not run. The choice to always answer lets the copies stay apart.
:::

3. Why are these programs a concept model?

:::answer
One loop and one boolean stand in for a cluster. The build runs them. They do not open sockets and they do not drop packets. The comment itself says concept-model. Do not call 5 a running fleet.
:::

## Interview Q&A

:::qa
When does CAP apply?
---
When a partition stops the two sides from talking. CAP means that during that split you choose between answering with the newest data and always answering. On a healthy network you still choose latency against consistency, and that choice is named PACELC. These files do not compute that else case. They only show the partition branch, with 5 writes.
:::

:::qa
What does the refuse path save?
---
One value in the copies that still answer. A reader sees the latest write, because the refused side does not write. Clients on the refused side do not get the write. In this lesson all 5 writes are refused, and the print is 5. These are not 5 machines. These are 5 refused writes. The loss is that some clients get a refusal.
:::

:::qa
What does the diverge path allow?
---
Both sides answer. The copies can hold different writes until the partition heals. The print is the count of those accepted writes. In this file the preference is false, all 5 are accepted, and the divergence is 5 because the partition is on. An answer always arrives. The newest data does not arrive on both sides at once.
:::

:::qa
Why not call this a cluster test?
---
Nothing connects two processes. The boolean is the partition. The page should say concept model, and the comment does say that. A loop that refuses five writes is not a partitioned cluster. Calling it a cluster is a bigger mistake than the refusal. Write the unit with the print: these are writes.
:::

:::qa
What is left when the network is fine?
---
A trade of latency against how soon a read sees a write. Latency is the wait the caller feels. PACELC names that else case. These files do not compute it. CAP does not force the choice when there is no partition. If the partition were false, CapDiverge's divergence would be 0, because the line checks the partition. The file does not print that case.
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
