---
title: "Load balancers"
slug: load-balancers
section: system-design
description: "Ten requests across three servers print 4 3 3. The quietest server is index 1."
tags: ["load-balancer","round-robin","health-check"]
code: java
---

## Why it matters

Horizontal scaling is useless if every client memorizes one machine. A load balancer is the shared front door. It must spread work, and it must stop sending work to a machine that failed its health check. Round robin is the simple spread: request i goes to server i mod 3. Least connections is the spread that looks at current work. A machine with zero open jobs should take the next request even if round robin would have skipped it. This chapter prints both decisions.

## Definition

Round robin with 10 requests and 3 servers gives counts 4, 3, and 3. The first server gets one extra because 10 is not divisible by 3. The program stores that in counts[i % servers]. Least connections scans open jobs 2, 0, 1 and keeps the index of the minimum, which is 1. A health check is a separate question: a server that does not answer is removed from the list before either algorithm runs. Sending to a dead server is not balancing. A layer-4 balancer sees the connection. A layer-7 balancer can see the HTTP path and send /health somewhere else. Sticky sessions pin a client to one machine. That helps a memory-only session and hurts the promise that any machine can die.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: Request 1 to A, request 2 to B
caption: Round robin sends request 1 to app A and request 2 to app B. A failed health check takes B out of the rotation.
lane: request 1 | balancer | app A
lane: request 2 | balancer | app B
:::

Ten requests and three servers. Round robin uses the remainder of the request number.

```java RoundRobin.java run
public class RoundRobin {
    public static void main(String[] args) {
        // round robin hands the next request to the next server in order
        int servers = 3;
        int requests = 10;
        int[] counts = new int[servers];
        for (int i = 0; i < requests; i++) counts[i % servers]++;
        System.out.println(counts[0] + " " + counts[1] + " " + counts[2]);
    }
}
```

**Expected output**

```output
4 3 3
```

Open jobs are 2, 0, and 1. The chooser picks the smallest.

```java LeastConn.java run
public class LeastConn {
    public static void main(String[] args) {
        // least connections picks the server with the fewest open jobs
        int[] open = {2, 0, 1};
        int pick = 0;
        for (int i = 1; i < open.length; i++) {
            if (open[i] < open[pick]) pick = i;
        }
        System.out.println(pick);
    }
}
```

**Expected output**

```output
1
```

Requirements: any live machine can take the next request, and a dead one must leave the rotation. Estimate: 10 requests, 3 servers, open jobs 2, 0, 1. High-level design: request, balancer, app A, app B. Deep dive: remainders land 4, 3, 3. The minimum open count is at index 1. Trade-off: round robin is easy and can pile onto a slow server. Least connections reacts to pileups and needs a fresh count of open work.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Requests 0 through 9. Server index is the remainder mod 3. Indexes 0, 3, 6, 9 hit server 0, so that count is 4. The others are 3 and 3. Open jobs: index 0 has 2, index 1 has 0, index 2 has 1. The smallest is index 1. Print 1. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Balancing onto a server that failed its health check.
- Expecting exactly equal counts when the request count is not divisible by the servers.
- Using sticky sessions and still claiming any machine can be killed safely.
- Confusing least connections with round robin. One looks at open work. The other does not.

## Summary

- A load balancer chooses a live machine so clients do not memorize one address.
- Ten requests and three servers print 4 3 3 under round robin.
- Least connections on open jobs 2, 0, 1 prints index 1.
- A failed health check removes a server before the choice runs.
- Sticky sessions protect memory sessions and weaken the chance to kill any machine.

## Practice

1. What does RoundRobin print?

:::answer
4 3 3. Ten requests across three servers leave one extra on the first server.
:::

2. What does LeastConn print?

:::answer
1. The open counts are 2, 0, and 1, and 0 is the smallest.
:::

3. What happens to a server that fails the health check?

:::answer
It leaves the rotation. Neither algorithm should send it the next request.
:::

## Interview Q&A

:::qa
Why is the first server's count 4?
---
Ten is not a multiple of three. The remainder cycle visits server 0 one more time than the others.
:::

:::qa
When is least connections worth the extra count?
---
When servers run at different speeds. Round robin will keep feeding a slow server. Least connections waits until that server's open work drops.
:::

:::qa
What does a layer-7 balancer see that layer-4 does not?
---
The HTTP path and headers. It can route /health differently from a checkout call. Layer-4 sees the connection, not the URL.
:::

:::qa
Why are sticky sessions a trade-off?
---
They keep a client on the machine that holds its session memory. Killing that machine loses the session. A shared store removes the need for the pin.
:::

:::qa
Does the balancer add latency?
---
Yes, one hop. The gain is that clients stop binding to one machine and a dead machine can leave the pool.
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
