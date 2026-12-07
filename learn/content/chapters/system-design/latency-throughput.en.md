---
title: "Latency and throughput"
slug: latency-throughput
section: system-design
description: "Three sequential hops add to 75 ms. Arrivals exceed capacity by 220 each second."
tags: ["latency","throughput","capacity"]
code: java
---

## Why it matters

A user feels one request. The operator counts how many requests finish. Those are different questions, and a design that improves one can hurt the other. Latency is the wait for a single request. Throughput is completions per second. A queue can hold the extra arrivals so the service does not fall over, and the requests at the back of the queue wait longer. Latency went up. Throughput stayed at the speed of the workers. This chapter adds a sequential path, then subtracts capacity from arrivals.

## Definition

On a sequential path, the waits add. The program prints 20 + 40 + 15, which is 75 ms. That sum is wrong for hops that run at the same time. Parallel hops take the slower one, not the total. Read the diagram before you add: these three boxes are one after another, so the sum is the right model. Throughput is not the inverse of that 75 ms unless one worker does nothing else. A worker that takes 75 ms and does one request at a time finishes about 13 a second. Many workers change the throughput. The second program does not convert milliseconds. It takes a stated capacity of 500 and arrivals of 720 and prints 220. Those are lesson assumptions. The gap is how fast a queue would grow if nothing else changed.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: The sum of three hops
caption: Latency of this path is 20 + 40 + 15 = 75 ms. Throughput is how many of these paths finish in one second. That is a different number.
lane: app 20 ms | database 40 ms | network 15 ms
:::

The path is sequential: 20 ms in the app, 40 ms in the database, 15 ms on the network.

```java LatencyBudget.java run
public class LatencyBudget {
    public static void main(String[] args) {
        // latency is the wait for one request, summed across hops in milliseconds
        int app = 20;
        int database = 40;
        int network = 15;
        System.out.println(app + database + network);
    }
}
```

**Expected output**

```output
75
```

Capacity is 500 finished requests a second. Arrivals are 720. The print is the gap.

```java ThroughputGap.java run
public class ThroughputGap {
    public static void main(String[] args) {
        // throughput is how many requests finish per second
        int capacity = 500;
        int arrival = 720;
        System.out.println(arrival - capacity);
    }
}
```

**Expected output**

```output
220
```

Requirements: one request should have a budget you can add up, and the service should say when arrivals exceed what it finishes. Estimate: 20, 40, and 15 ms in a line, and 720 against 500. High-level design: app, then database, then network, as three boxes. Deep dive: the sum is 75. The gap is 220 a second. Trade-off: adding a queue saves the process from refusing everyone, and it spends that saving as extra latency for the requests that wait.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Add 20, then 40, then 15. The line is 75. Do not add a fourth hop that runs beside these three. Subtract 500 from 720. The line is 220. That 220 is unfinished work per second, not a latency. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Adding hops that run at the same time. Parallel work takes the max, not the sum.
- Treating 1000 divided by 75 ms as the service throughput when many workers run.
- Calling the 220 a latency. It is arrivals minus capacity.
- Using 720 as a measured peak. It is a lesson assumption.

## Summary

- Latency is the wait for one request. Throughput is how many finish per second.
- Sequential hops add. The lesson path prints 75 ms.
- Parallel hops take the slower hop, not the sum.
- 720 arrivals and 500 capacity print a gap of 220 each second.
- A queue can absorb that gap and makes the waiting requests slower.

## Practice

1. What does LatencyBudget print?

:::answer
75. The hops are 20, 40, and 15 ms, one after another.
:::

2. What does ThroughputGap print, and what unit is it?

:::answer
220. It is requests per second that do not finish, because 720 arrive and 500 finish.
:::

3. When would you not add the hops?

:::answer
When they run at the same time. The request then waits for the slower hop, not for the total.
:::

## Interview Q&A

:::qa
Why can latency rise while throughput stays flat?
---
The workers finish a constant number per second. Extra arrivals wait. Waiting is latency. The completion rate did not change.
:::

:::qa
What does the 75 ms assume about the path?
---
That the app, the database, and the network happen one after another. A parallel call would not be added in.
:::

:::qa
Is 500 a benchmark from a vendor?
---
No. It is a lesson assumption, like 720. The useful part is the subtraction. The lesson number is an assumption you can recompute from the inputs.
:::

:::qa
What is a capacity gap?
---
Arrivals minus what the service finishes in the same second. Here that is 220. A backlog grows at that rate until arrivals fall or capacity rises.
:::

:::qa
How do you spend a latency budget?
---
Give each sequential hop a share of the 75 ms and stop adding hops when the sum would pass the budget. Parallel work spends the max, not another addition.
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
