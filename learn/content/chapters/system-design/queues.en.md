---
title: "Queues"
slug: queues
section: system-design
description: "The deepest lesson queue holds 3. A backlog of 300 at 25 a second drains in 12 seconds."
tags: ["queue","backlog","drain"]
code: java
---

## Why it matters

A producer that waits for a slow consumer makes the user wait too. A queue lets the producer finish when the message is stored, and the consumer works later. The queue gets longer when arrivals beat completions. Depth is that length. Drain time is depth divided by how many the consumer finishes each second. A queue does not make the work faster. It moves the wait from the request to the line.

## Definition

QueueDepth uses 1 to enqueue and -1 to dequeue. The sequence 1, 1, 1, -1, 1, -1 reaches size 3 and never higher. The print is 3. DrainTime takes a lesson backlog of 300 and 25 completions a second. 300 / 25 is 12 exactly, and the ceiling division still prints 12. A consumer that can see the same message twice, which at-least-once delivery allows, must be idempotent or it will do the work twice. The queue chapter does not charge a card. The idempotency chapter does. A poison message that always fails needs a place to go after retries, or it blocks the line.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: The producer finishes at the queue
caption: The producer finishes when the queue accepts the message. The consumer works later. A slow consumer makes the queue longer. In this picture it does not slow the producer's HTTP response.
lane: producer | queue | consumer
:::

Events are enqueue, enqueue, enqueue, dequeue, enqueue, dequeue. The print is the deepest size.

```java QueueDepth.java run
public class QueueDepth {
    public static void main(String[] args) {
        // 1 enqueues a job, -1 dequeues one, and we keep the deepest size
        java.util.ArrayDeque<Integer> queue = new java.util.ArrayDeque<Integer>();
        int[] events = {1, 1, 1, -1, 1, -1};
        int max = 0;
        for (int event : events) {
            if (event == 1) queue.add(event);
            else if (!queue.isEmpty()) queue.removeFirst();
            if (queue.size() > max) max = queue.size();
        }
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

300 jobs wait. 25 finish each second. The print is the seconds to drain, rounded up.

```java DrainTime.java run
public class DrainTime {
    public static void main(String[] args) {
        // lesson assumption: 300 jobs wait and 25 finish each second
        int depth = 300;
        int perSecond = 25;
        int seconds = (depth + perSecond - 1) / perSecond;
        System.out.println(seconds);
    }
}
```

**Expected output**

```output
12
```

Requirements: the HTTP call returns when the work is accepted, not when it is finished. Estimate: the sample events, then 300 jobs and 25 a second. High-level design: producer, queue, consumer. Deep dive: max depth 3, drain 12 seconds. Trade-off: the producer is fast and the user may not see the result until the consumer runs. The line can grow without a bound if arrivals stay ahead.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Enqueue three times: size 1, 2, 3. Dequeue: size 2. Enqueue: size 3. Dequeue: size 2. The deepest was 3. Print 3. Then 300 divided by 25 is 12. Print 12. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Telling the user the work is finished when only the queue accepted it.
- Ignoring a consumer that sees a message twice.
- Leaving a poison message at the head of the line forever.
- Expecting the queue to raise throughput. It stores the overflow.

## Summary

- A queue lets the producer finish before the consumer works.
- The sample events reach a depth of 3 and print 3.
- 300 jobs at 25 a second drain in 12 seconds.
- At-least-once delivery can run the work twice unless the consumer is idempotent.
- A queue moves the wait. It does not finish more jobs per second by itself.

## Practice

1. What does QueueDepth print?

:::answer
3. That is the largest size while the six events run.
:::

2. What does DrainTime print?

:::answer
12. 300 divided by 25 is 12 seconds in this lesson.
:::

3. Why must the consumer tolerate a repeated message?

:::answer
At-least-once delivery can hand the same message over again. A second run should not do the side effect twice.
:::

## Interview Q&A

:::qa
What does the producer wait for?
---
The queue accepting the message, not the consumer finishing the job. That is why the HTTP call can return early.
:::

:::qa
How do you get 12 seconds?
---
300 jobs divided by 25 jobs a second. The numbers are lesson assumptions. A slower consumer changes the 12.
:::

:::qa
What is a poison message?
---
One that fails every time. Retries put it back. Without a dead-letter place it sits at the head and blocks everyone behind it.
:::

:::qa
What does at-least-once mean?
---
The consumer might see the message more than once. It should not mean the card is charged more than once. That is why the later chapter keeps an idempotency key.
:::

:::qa
Can the queue grow forever?
---
Yes, if arrivals stay above the drain rate. Depth is a signal to add consumers or to slow the producer, not a place to ignore.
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
