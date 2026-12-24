---
title: "Latency and throughput"
slug: latency-throughput
section: system-design
description: "Three sequential hops add to 75 ms, and arrivals exceed capacity by 220 each second."
tags: ["latency","throughput","capacity"]
code: none
---

## Why it matters

A user experiences the wait time of a single request, while an operator tracks how many requests the system finishes every second. Those are two distinct metrics, and optimizing one can easily hurt the other. For instance, adding a queue absorbs traffic spikes so the service does not crash, but requests at the back of the line wait much longer. In this lesson, we add three sequential hops to compute latency and subtract capacity from arrivals to see queue growth — a split you see in production whenever a screen feels sluggish even though overall completion rates look flat.

## Definition

**Latency** is how long a single request takes from start to finish, whereas **throughput** is how many requests the system completes per second.

On a sequential path, hop latencies add up: `20 + 40 + 15 = 75 ms`. Keep in mind that adding latencies only works for sequential steps; parallel hops are bounded by the slowest branch rather than the sum, so always check the diagram before adding. Here, the three stages run one after another, making the sum the right model.

Throughput is not simply the inverse of 75 ms unless a single worker handles everything sequentially with zero concurrency. A lone worker taking 75 ms per request finishes roughly 13 requests per second (`1000 / 75`), while adding concurrent workers scales throughput up. Rather than converting milliseconds, our capacity model compares an arrival rate of 720 req/s against a service capacity of 500 req/s, leaving a 220 req/s surplus that shows how fast a queue grows if nothing changes.

The core requirement is to budget both dimensions separately: one request needs an additive latency budget (`20, 40, and 15 ms`), and the service must detect when arrivals (`720 req/s`) exceed capacity (`500 req/s`). Change any of these baseline assumptions and both 75 ms and 220 req/s move accordingly.

## Example

Brute means the first simple try. Here the brute try is one bigger machine. You hope it will cut the wait and also raise the completions. One number is not the answer to both questions.

Better means a step that improves the try and still leaves a problem. The better step lets a queue hold extra arrivals. The service does not fall over. The request at the end of the line waits longer. Completions stay at the speed of the workers.

Optimal means the way you can recompute from the lesson numbers. The optimal step pairs the diagram with a YAML latency/capacity contract and a math table showing 75 ms and the 220 req/s gap.

:::diagram
title: The sum of three hops
caption: Latency of this path is 20 + 40 + 15 = 75 ms. Throughput is how many of these paths finish in one second. That is a different number.
lane: app 20 ms | database 40 ms | network 15 ms
:::

Here is the request latency budget and service capacity contract:

```yaml
service: checkout-api
latency_budget_ms:
  app: 20
  database: 40
  network: 15
  total_sequential: 75
capacity_model:
  max_rps: 500
  arrival_rps: 720
  overflow_action: queue_with_bound
```

```json
{
  "sequential_latency_ms": 75,
  "parallel_latency_ms": 40,
  "single_worker_rps": 13.3,
  "capacity_gap_rps": 220,
  "backlog_after_10s": 2200
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Sequential latency | 20 ms + 40 ms + 15 ms in series | 75 ms |
| Parallel latency | max(20 ms, 40 ms, 15 ms) | 40 ms |
| Single-worker throughput | 1,000 ms / 75 ms per request | 13.3 req/s |
| Capacity gap | 720 arrival req/s - 500 max req/s | 220 req/s backlog growth |
| 10-second burst backlog | 220 req/s × 10 s | 2,200 queued requests |

The arithmetic in the latency budget is a sum. 20 plus 40 is 60. 60 plus 15 is 75. The unit is milliseconds. That is the wait of one request. The three hops run one after another. If a fourth hop runs beside them, do not add it into this 75. Parallel work takes the max. It does not take the sum.

The arithmetic in the capacity gap is a subtraction. 720 minus 500 is 220. The unit is requests per second. That 220 is not latency. It is the unfinished work of that second. The backlog grows at this rate until arrivals fall or capacity rises.

Read the diagram. The first box is the app at 20 ms. The second box is the database at 40 ms. The third box is the network at 15 ms. The arrow moves one after another. The sum is right. Boxes that run at the same time are not in this picture.

The trade-off has two sides. A queue saves the process from refusing everyone. That saving is spent as extra latency on the requests that wait. Throughput stays at the speed of the workers. The gain is stability. The cost is wait. Name both.

Say the design in this order. The requirement comes first. Add a budget for one request. Show the gap when arrivals run ahead of capacity. Then say the assumptions with units. 20 ms, 40 ms, and 15 ms. 720 arrivals. 500 capacity. Then say the print. 75 is a sum. 220 is a subtraction. Then use the diagram. Put a finger on one box and say how many ms it holds.

If the listener changes 40, do not keep the old 75. Add again. If the listener changes 720, do not keep the old 220. Subtract again. A person who memorizes 7, or 75, or 140, without the inputs, misses as soon as an assumption moves. 75 is the right print here only while the hops are 20, 40, and 15. A person who can recompute has understood the chapter.

Write the unit beside the print. 75 is a wait in milliseconds. 220 is a gap in requests per second. Do not add those two into one total. A vendor name does not make the number more real. 500 is not a benchmark. 720 is not a measured peak.

This simplified model shows how 75 ms and 220 req/s are computed rather than simulating a full cluster benchmark.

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

1. What is the sequential latency budget?

:::answer
75 ms. The hops are 20, 40, and 15 ms, one after another. 20 plus 40 plus 15 is 75. That is the wait of one request.
:::

2. What is the capacity gap, and what is the unit?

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
