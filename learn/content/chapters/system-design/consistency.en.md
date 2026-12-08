---
title: "Consistency models"
slug: consistency
section: system-design
description: "A majority of 5 nodes is 3. Two of four copies are behind the primary."
tags: ["consistency","quorum","stale"]
code: java
---

## Why it matters

Strong consistency means a read sees the latest write. Eventual consistency means copies catch up later, and a read in the gap is old. A quorum is how many copies must agree before you call the operation done. For five nodes, a majority is three. Two stale copies in a set of four are the gap you can still observe. Say which read you promise. 'Usually latest' is not a model.

## Definition

QuorumSize prints nodes / 2 + 1 for 5, which is 3. That is a majority. It is not the full overlap rule. If readers need R copies and writers wait for W, and R + W is greater than N, a read quorum overlaps a write quorum. With N = 5, R = 3 and W = 3 overlap because 6 is greater than 5. The program prints only the majority, 3. StaleCopies compares each copy with primary version 10. Versions 9 and 8 are behind, so the print is 2. A stale read is not a failed read. It returned an older value on purpose if you allowed it.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: The replica can still show v1
caption: The write v2 is on the primary. The replica can still return v1 until replication catches up. That gap is the consistency window.
lane: write v2 | primary | replica still v1 | replica v2
:::

Five nodes. A majority quorum is floor of n over 2, plus 1.

```java QuorumSize.java run
public class QuorumSize {
    public static void main(String[] args) {
        // a quorum is a majority: floor(n/2)+1 copies must agree
        int nodes = 5;
        int quorum = nodes / 2 + 1;
        System.out.println(quorum);
    }
}
```

**Expected output**

```output
3
```

The primary is version 10. Copies are 10, 10, 9, and 8. Count the ones behind.

```java StaleCopies.java run
public class StaleCopies {
    public static void main(String[] args) {
        // a copy is stale when its version is behind the primary
        int primary = 10;
        int[] versions = {10, 10, 9, 8};
        int stale = 0;
        for (int version : versions) if (version < primary) stale++;
        System.out.println(stale);
    }
}
```

**Expected output**

```output
2
```

Requirements: say whether a read may return an older version. Estimate: 5 nodes, versions 10, 10, 9, 8 against primary 10. High-level design: write v2 on the primary, replica still on v1, then replica on v2. Deep dive: quorum 3, stale copies 2. Trade-off: waiting for a quorum of 3 is slower and overlaps. Returning the first copy is faster and can be the version 8.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

5 / 2 is 2 in integer division, plus 1 is 3. Print 3. Compare 10, 10, 9, 8 with 10. Two are smaller. Print 2. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Calling majority the same thing as R + W greater than N. The program prints only the majority.
- Treating a stale read as an error. It is an older value you allowed.
- Promising the latest write while reading a single replica that can lag.
- Using version 10 as a live metric. It is the lesson's primary.

## Summary

- A strong read sees the latest write. An eventual read can see an older copy.
- A majority of 5 is 3. The program prints 3.
- R + W greater than N is the overlap rule. 3 + 3 is greater than 5.
- Two of the four copies are behind version 10. The print is 2.
- A stale read returned an older value. It did not have to throw.

## Practice

1. What does QuorumSize print?

:::answer
3. Five nodes need a majority of floor(5/2)+1.
:::

2. What does StaleCopies print?

:::answer
2. Versions 9 and 8 are behind the primary at 10.
:::

3. What extra rule makes a read overlap a write?

:::answer
R + W greater than N. With 3, 3, and 5, the quorums overlap. The program itself prints only the majority.
:::

## Interview Q&A

:::qa
What is a quorum?
---
The number of copies that must take part before you accept the operation. A majority of 5 is 3.
:::

:::qa
What is the overlap rule?
---
Choose R and W so R + W is greater than N. Then a read set and a write set share a copy. 3 + 3 is greater than 5.
:::

:::qa
Why can version 8 still be returned?
---
That copy has not caught up. If your read does not require a quorum, the first answer can be the old one.
:::

:::qa
Is eventual consistency a bug?
---
It is a choice. You gain speed by not waiting for every copy. You lose the promise that every read sees the latest write.
:::

:::qa
What should you say in an interview when you mean latest?
---
Say strong, or linearizable, or read-your-writes, and say which copies you wait for. Do not say usually.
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
