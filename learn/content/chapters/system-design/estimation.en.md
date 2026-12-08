---
title: "Back-of-the-envelope estimation"
slug: estimation
section: system-design
description: "1000 users taking 20 actions print 20000 requests. 20000 rows, 500 bytes, and 2 copies print 20000000 bytes."
tags: ["estimation","assumption","storage"]
code: java
---

## Why it matters

A design without a number cannot choose a database, a cache, or a machine count. Estimation is the multiply you show, with every input labeled as an assumption. 1000 users times 20 actions is 20000 requests in this lesson. It is not a measurement. 20000 rows times 500 bytes times 2 copies is 20000000 bytes. Change an assumption and the product changes. That is the skill. A round number you cannot derive is a guess wearing a unit.

## Definition

DailyRequests multiplies 1000 by 20 and prints 20000. Say the unit: requests in the period you assumed, here a day only if you said the 20 actions are daily. The file does not say per second. Do not divide by 86400 unless you add that step out loud. StorageBytes multiplies 20000 rows by 500 bytes by 2 copies and prints 20000000. The 2 is a primary plus one replica. A third copy would change the product. Powers of ten keep the arithmetic checkable. Round after the multiply, not before, or you hide the assumption inside the rounding. Every earlier chapter's 2500, 75 ms, and 5 tokens was this same habit: label the input, run the operation, read the print.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: Lesson numbers, not a company's traffic
caption: These are lesson assumptions. If 10 percent of 1 million accounts are active in a day, that is 100 thousand daily actives. The rest of the estimate starts from that number.
lane: 1 million users | 10 percent active | 100 thousand a day
:::

Lesson assumption: 1000 users, 20 actions each. The print is the product.

```java DailyRequests.java run
public class DailyRequests {
    public static void main(String[] args) {
        // lesson assumption, not a company's private traffic
        int users = 1000;
        int actions = 20;
        int requests = users * actions;
        System.out.println(requests);
    }
}
```

**Expected output**

```output
20000
```

Lesson assumption: 20000 rows, 500 bytes each, a primary and one replica.

```java StorageBytes.java run
public class StorageBytes {
    public static void main(String[] args) {
        // lesson assumption: 20000 rows, 500 bytes each, primary plus one replica
        long records = 20000L;
        int bytesEach = 500;
        int copies = 2;
        System.out.println(records * bytesEach * copies);
    }
}
```

**Expected output**

```output
20000000
```

Requirements: you can defend a machine count or a disk size from inputs a listener can change. Estimate: 1000, 20, 20000 rows, 500 bytes, 2 copies. High-level design: users become requests, rows become bytes, copies multiply the bytes. Deep dive: 20000 requests, 20000000 bytes. Trade-off: a rough multiply is fast to argue and wrong when an assumption is wrong. Measuring later replaces the assumption. It does not replace the habit of writing it down.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

1000 times 20 is 20000. Print 20000. 20000 times 500 is 10000000. Times 2 is 20000000. Print 20000000. If the replica disappears, drop the 2 and the bytes halve. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Stating 20000 as observed traffic. The program multiplied two assumptions.
- Dividing by 86400 without saying you wanted requests per second.
- Rounding each input before the multiply, which hides the real product.
- Forgetting the replica in the byte count. Two copies are the 2 in the program.

## Summary

- An estimate is a labeled multiply. The inputs are lesson assumptions.
- 1000 users times 20 actions prints 20000 requests.
- 20000 rows times 500 bytes times 2 copies prints 20000000 bytes.
- Do not turn the daily product into per second unless you add that division.
- Change one assumption and say the new product. That is the whole method.

## Practice

1. What does DailyRequests print?

:::answer
20000. It is 1000 times 20, a lesson count of requests, not a measured peak.
:::

2. What does StorageBytes print?

:::answer
20000000. That is 20000 rows times 500 bytes times 2 copies.
:::

3. What changes if you drop the replica?

:::answer
The copies input becomes 1, and the byte product halves to 10000000. Say the new assumption out loud.
:::

## Interview Q&A

:::qa
What is an estimate in this course?
---
A multiply of inputs you wrote down. 1000 times 20 prints 20000. The inputs are lesson assumptions, not a company's traffic.
:::

:::qa
How many machines cover 2500 at 400 each?
---
7. Six machines cover 2400. The program rounds up so the remainder still has a machine.
:::

:::qa
What is the latency of the sequential path?
---
75 ms. The hops are 20, 40, and 15, one after another. Parallel hops would take the max instead.
:::

:::qa
What does round robin print for 10 requests and 3 servers?
---
4 3 3. Ten is not divisible by three, so the first server receives one extra request.
:::

:::qa
Which server does least connections pick?
---
Index 1. The open jobs are 2, 0, and 1, and 0 is the smallest. The lesson number is an assumption you can recompute from the inputs.
:::

:::qa
What does the TTL cache print?
---
1 3. Only the menu lookup at tick 2 is still fresh. The other three lookups miss.
:::

:::qa
How many lesson lookups reach the CDN origin?
---
2. Two of the five edge flags are misses. Six hits of a 200 KB file avoid 1200 KB.
:::

:::qa
What is the replica lag in the lesson?
---
6 versions. The primary is at 40 and the replica is at 34. Seven of ten sample reads have lag zero.
:::

:::qa
Where does user 42 live with 4 shards?
---
Shard 2, because 42 mod 4 is 2. The six sample users put 3 keys on the hottest shard.
:::

:::qa
What do the two CAP stand-ins print?
---
Both print 5. One refuses 5 writes. The other accepts 5 and calls that the divergence. They are concept models, not a cluster.
:::

:::qa
What is a majority of 5?
---
3. That is floor of 5 over 2, plus 1. R + W greater than N is the extra overlap rule, and 3 + 3 is greater than 5.
:::

:::qa
How long does a backlog of 300 take to drain at 25 a second?
---
12 seconds. The queue stores the overflow. It does not by itself finish more jobs per second.
:::

:::qa
What does the token bucket print?
---
5 2. Five calls are allowed and two are rejected. The leaky bucket then prints 3 spilled and 4 held.
:::

:::qa
What does StatusClass print?
---
3 2 1. Three codes are successes, two are client errors, and one is a server error.
:::

:::qa
Why is the idempotent total 140?
---
The second 100 uses the same key and does not add. 100 plus 40 is 140. Without a key the same amounts print 240.
:::

:::qa
What do you say after every number?
---
The assumption that produced it, and the trade-off. A cache is faster and staler. A replica reads more and can lag. A shard shrinks a machine and spreads queries.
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
