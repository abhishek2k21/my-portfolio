---
title: "Consistency models"
slug: consistency
section: system-design
description: "A majority of 5 nodes is 3. Two of four copies are behind the primary."
tags: ["consistency","quorum","stale"]
code: java
---

## Why it matters

A reader sometimes sees the new write and sometimes sees the old one. Copies can catch up later, and a read in the gap can be old. An interviewer asks which promise you are making, and how many copies must agree before you call the operation done. Where you'll see this in a real job: a read of a balance cannot see an old copy, and a feed can run a moment behind. For five nodes a majority is three. Two of four copies are behind primary version 10. These are the lesson's numbers, not a measured lag from a company.

## Definition

Consistency here is whether readers see the latest write. Strong consistency means a read sees the latest write. Eventual consistency means copies catch up later, and a read in the gap is old. A quorum is how many copies must agree before you call the operation done. Usually latest is not a model.

QuorumSize prints nodes / 2 + 1 for 5, which is 3. That is a majority. It is not the full overlap rule. If readers need R copies and writers wait for W, and R + W is greater than N, a read quorum overlaps a write quorum. With N = 5, R = 3 and W = 3 overlap because 6 is greater than 5. The program prints only the majority, 3. StaleCopies compares each copy with primary version 10. The primary is the copy that has the new write. Versions 9 and 8 are behind, so the print is 2. A stale read is not a failed read. It returned an older value on purpose if you allowed it.

The requirement is this: say whether a read can return an old version. The estimate is 5 nodes, and versions 10, 10, 9, and 8 against primary 10. That is not a company's traffic. In the diagram, write v2 is on the primary, a replica can still show v1, and then the replica reaches v2. A replica is a copy. The deep dive is quorum 3 and stale copies 2. The trade-off: a wait for 3 is slower and it overlaps. Returning the first copy is fast and can be version 8.

## Example

Brute means the first rough try: one bigger box, and a hope that it keeps up. Better means you split the work and still leave a hole, such as one hot piece, one old copy, or a retry that does the work twice. Optimal means the shape you would actually run: the diagram, plus a number you can compute again from the lesson inputs.

In this chapter brute calls any copy the latest write. Better waits for some copies and does not say how many, so "usually latest" is the hole. Optimal is a quorum of 3 on 5 nodes, and 2 of 4 copies are behind version 10. You can compute both prints again from the inputs.

:::diagram
title: The replica can still show v1
caption: The write v2 is on the primary. The replica can still return v1 until replication catches up. That gap is the consistency window.
lane: write v2 | primary | replica still v1 | replica v2
:::

Five nodes. A majority quorum is the floor of n over 2, plus 1.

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

The primary version is 10. The copies are 10, 10, 9, and 8. Count the ones that are behind.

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

In QuorumSize, integer division turns 5 / 2 into 2, then plus 1 makes 3. The print is 3. That is a majority. R + W > N is a separate rule: 3 + 3 = 6, and 6 > 5, so the read set and the write set share one copy. The program does not print that overlap. StaleCopies compares 10, 10, 9, and 8 with 10. Two are smaller, 9 and 8. The print is 2. A 10 is equal, so it is not stale. A stale read is not an error. It handed back an old value, because you allowed the first copy. Version 10 is the lesson's primary, not a live metric.

Say the design in this order. The requirement: the read sees the latest write, or an old copy is allowed. The estimate: 5 nodes, versions 10, 10, 9, 8. The diagram: v2 on the primary, the replica still on v1. The deep dive: quorum 3, stale 2. The trade-off: overlap is slower. The first copy is fast and can be version 8. If you make the nodes 7, the majority is 7 / 2 + 1 = 4. Do not repeat the old 3.

## Dry run

5 / 2 in integer division is 2, plus 1 is 3. Print 3. Then compare 10, 10, 9, and 8 with primary 10. The first 10 is equal. The second 10 is equal. 9 is smaller, so stale is 1. 8 is smaller, so stale is 2. Print 2. Match both prints to this walk before you trust the diagram alone. 3 is a count of copies. 2 is a count of copies that are behind.

## Common mistakes

- Calling the majority the rule R + W greater than N. The program prints only the majority.
- Treating a stale read as an error. It is an old value you allowed.
- Reading a replica that can lag while you promise the latest write.
- Turning version 10 into a live metric. It is the lesson's primary.
- Saying usually latest. That is not a model.

## Summary

- **Consistency.** Here it is whether a reader sees the latest write.
- **Majority.** A majority of 5 is 3. The program prints 3.
- **Overlap.** R + W greater than N is the overlap rule. 3 + 3 is greater than 5.
- **Stale.** Two of four copies are behind version 10. The print is 2.
- **Old value.** A stale read returned an old value. It did not have to throw.

## Practice

1. What does QuorumSize print?

:::answer
3. Five nodes need a majority of floor(5/2)+1. 5 / 2 in integer division is 2, and plus 1 makes 3. That is the count of copies that must agree before the operation is done.
:::

2. What does StaleCopies print?

:::answer
2. Versions 9 and 8 are behind primary 10. Two copies are on 10, so they are not stale. A stale read is not a failed read. It handed back an old value on purpose.
:::

3. Which extra rule makes a read overlap a write?

:::answer
R + W greater than N. With 3, 3, and 5 the quorums overlap, because 6 is greater than 5. The program itself prints only the majority, which is 3. Overlap is a separate sentence.
:::

## Interview Q&A

:::qa
What is a quorum?
---
The copies that must take part before you accept the operation. Consistency here is whether a reader sees the latest write. A majority of 5 is 3, because floor(5/2)+1 = 3. The program prints that 3. This is not the full overlap rule. Overlap is when R + W is greater than N.
:::

:::qa
What is the overlap rule?
---
Choose R and W so that R + W is greater than N. Then the read set and the write set share one copy. 3 + 3 = 6, and 6 is greater than 5, so with N = 5 they overlap. The program prints only the majority. Do not read the overlap inside that print. Say it as its own sentence.
:::

:::qa
Why can version 8 still be returned?
---
That copy has not caught up. The primary is 10, and versions 9 and 8 are behind, so the stale count is 2. If your read does not require a quorum, the first answer can be the old one. In the diagram a replica can still show v1 while v2 is on the primary. That is not an error when you allowed an old copy.
:::

:::qa
Is eventual consistency a bug?
---
It is a choice. Copies meet later, and a read in the gap can be old. You gain speed by not waiting for every copy. You lose the promise that every read sees the latest write. A strong read keeps that promise, and it is slower because of the quorum wait. Do not say usually latest. That is not a model.
:::

:::qa
What should you say in an interview when you mean latest?
---
Say strong, or linearizable, or read-your-writes, and say which copies you wait for. Consistency here is whether a reader sees the latest write. Do not say usually. On 5 nodes a majority is 3. R = 3 and W = 3 overlap because 6 is greater than 5. Version 8 shows up when you take the answer from the first copy.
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
