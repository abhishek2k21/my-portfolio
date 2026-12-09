---
title: "Latency and throughput"
slug: latency-throughput
section: system-design
description: "Three sequential hops add to 75 ms, and arrivals exceed capacity by 220 each second."
tags: ["latency","throughput","capacity"]
code: java
---

## Why it matters

A user feels the wait of one request. An operator counts how many requests finish in one second. Those are two different questions. A design that improves one can hurt the other. A queue can hold extra arrivals so the service does not fall over. The request at the end of the line waits longer. The first program adds three hops. The second program subtracts capacity from arrivals. Where you'll see this in a real job is a slow screen while the completion count stays flat.

## Definition

Latency is how long one request waits. Throughput is how many requests finish per second.

On a sequential path the waits add. The program prints 20 + 40 + 15. The sum is 75 ms. That sum is wrong for hops that run at the same time. Parallel hops take the slow one. They do not take the total. Read the diagram before you add. These three boxes stand one after another. The sum is the right model here.

Throughput is not the inverse of that 75 ms unless one worker does nothing else. A worker that takes 75 ms and handles one request at a time finishes about 13 in one second. Divide 1000 ms by 75 and you land near that count. Many workers change the throughput. The second program does not convert milliseconds. It takes a capacity of 500 and arrivals of 720. The print is 220. These are lesson assumptions. The gap is how fast a queue grows if nothing else changes.

The requirement is concrete. One request needs a budget you can add. The service must say when arrivals run ahead of what it finishes. The estimate is 20, 40, and 15 ms on one line. Arrivals are 720. Capacity is 500. This is not a company's traffic. Change the inputs and both 75 and 220 change.

## Example

Brute means the first simple try. Here the brute try is one bigger machine. You hope it will cut the wait and also raise the completions. One number is not the answer to both questions.

Better means a step that improves the try and still leaves a problem. The better step lets a queue hold extra arrivals. The service does not fall over. The request at the end of the line waits longer. Completions stay at the speed of the workers.

Optimal means the way you can recompute from the lesson numbers. The optimal step is the diagram plus the programs. One program prints 75. The other program prints 220.

:::diagram
title: The sum of three hops
caption: Latency of this path is 20 + 40 + 15 = 75 ms. Throughput is how many of these paths finish in one second. That is a different number.
lane: app 20 ms | database 40 ms | network 15 ms
:::

The path is sequential. The app takes 20 ms. The database takes 40 ms. The network takes 15 ms.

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

Capacity is 500 finished requests in one second. Arrivals are 720. The print is the gap.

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

The arithmetic in LatencyBudget is a sum. 20 plus 40 is 60. 60 plus 15 is 75. The unit is milliseconds. That is the wait of one request. The three hops run one after another. If a fourth hop runs beside them, do not add it into this 75. Parallel work takes the max. It does not take the sum.

The arithmetic in ThroughputGap is a subtraction. 720 minus 500 is 220. The unit is requests per second. That 220 is not latency. It is the unfinished work of that second. The backlog grows at this rate until arrivals fall or capacity rises.

Read the diagram. The first box is the app at 20 ms. The second box is the database at 40 ms. The third box is the network at 15 ms. The arrow moves one after another. The sum is right. Boxes that run at the same time are not in this picture.

The trade-off has two sides. A queue saves the process from refusing everyone. That saving is spent as extra latency on the requests that wait. Throughput stays at the speed of the workers. The gain is stability. The cost is wait. Name both.

Say the design in this order. The requirement comes first. Add a budget for one request. Show the gap when arrivals run ahead of capacity. Then say the assumptions with units. 20 ms, 40 ms, and 15 ms. 720 arrivals. 500 capacity. Then say the print. 75 is a sum. 220 is a subtraction. Then use the diagram. Put a finger on one box and say how many ms it holds.

If the listener changes 40, do not keep the old 75. Add again. If the listener changes 720, do not keep the old 220. Subtract again. A person who memorizes 7, or 75, or 140, without the inputs, misses as soon as an assumption moves. 75 is the right print here only while the hops are 20, 40, and 15. A person who can recompute has understood the chapter.

Write the unit beside the print. 75 is a wait in milliseconds. 220 is a gap in requests per second. Do not add those two into one total. A vendor name does not make the number more real. 500 is not a benchmark. 720 is not a measured peak.

If a file is only a small stand-in, label it concept-model. A loop that refuses five writes is not a partitioned cluster. This program is not running a cluster. It prints 75 and 220.

## Dry run

Add 20, then 40. The line is 60. Then add 15. The line is 75. Do not add a fourth hop that runs beside these three. Subtract 500 from 720. The line is 220. That 220 is unfinished work for one second. It is not latency. Divide 1000 by 75 and you get about 13. That is one worker's completions, not the service gap. Read the print again. Match each digit to this walk. Look at the diagram after 75 matches.

## Common mistakes

- Adding hops that run at the same time. Parallel work takes the max, not the sum. 20 plus 40 plus 15 is 75 only on a sequence.
- Dividing 1000 by 75 ms and calling that the service throughput while many workers run. About 13 is one worker's count.
- Calling 220 latency. It is arrivals minus capacity. The unit is requests per second.
- Calling 720 a measured peak. It is a lesson assumption, and so is 500.

## Summary

- Latency is the wait of one request. Throughput is how many requests finish in one second. They are different questions.
- Sequential hops add. 20 plus 40 plus 15, and the program prints 75 ms.
- Parallel hops take the slow hop, not the sum. Read the diagram before you add.
- 720 arrivals and a capacity of 500 print a gap of 220 each second. That gap is not a wait.
- A queue can keep that gap from taking the service down, and it slows the requests that wait. Throughput stays with the workers.

The next chapter multiplies assumptions into requests and into bytes.

## Practice

1. What does LatencyBudget print?

:::answer
75. The hops are 20, 40, and 15 ms, one after another. 20 plus 40 plus 15 is 75. That is the wait of one request.
:::

2. What does ThroughputGap print, and what is the unit?

:::answer
220. Those are the requests per second that do not finish, because 720 arrive and 500 finish. They are not milliseconds.
:::

3. When do you not add the hops?

:::answer
When they run at the same time. The request then waits for the slow hop, not for the total. The three boxes in this lesson stand one after another, so the sum is right here.
:::

## Interview Q&A

:::qa
How can latency rise while throughput stays flat?
---
Workers finish a constant number each second. Extra arrivals wait. The wait is latency. The completion rate did not change. A queue keeps the service from falling over and makes the request at the end of the line wait longer.
:::

:::qa
What does the 75 ms path assume?
---
That the app, the database, and the network happen one after another. The hops are 20, 40, and 15. A parallel call is not inside this sum. The diagram shows three boxes in sequence, so the sum is the right model.
:::

:::qa
Is 500 a vendor benchmark?
---
No. It is a lesson assumption, like 720. The useful part is the subtraction. 720 minus 500 is 220. This is a lesson number you can recompute from the inputs. A benchmark name does not make the print more real.
:::

:::qa
What is a capacity gap?
---
Arrivals minus what the service finishes in that same second. Here that is 220. The backlog grows at that rate until arrivals fall or capacity rises. Do not call 220 the wait of one request.
:::

:::qa
How do you spend a latency budget?
---
Give each sequential hop a share of the 75 ms and stop adding hops when the sum passes the budget. In this lesson 20, 40, and 15 already make 75. Parallel work spends the max, not one more addition. Stop a new sequential hop when the sum would pass 75.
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
