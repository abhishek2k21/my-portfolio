---
title: "Queues"
slug: queues
section: system-design
description: "The deepest lesson queue holds 3. A backlog of 300 at 25 a second drains in 12 seconds."
tags: ["queue","backlog","drain"]
code: java
---

## Why it matters

If the program that accepts work waits for a slow worker, the user waits too. The work can sit in one place, and a worker can take it later. The line gets longer when arrivals beat completions. An interviewer wants that length and the time it takes to finish. Where you'll see this in a real job: an HTTP call can return when the work is accepted, not when it is finished. The deepest length in this lesson is 3. A backlog of 300, at 25 a second, finishes in 12 seconds. These numbers are assumptions, not a company's traffic.

## Definition

A queue is a buffer that holds work until a worker takes it. The producer finishes when the buffer accepts the message. The consumer works later. Depth is the length of that buffer. Drain time divides depth by how many the consumer finishes each second. A queue does not make the work faster. It moves the wait from the request onto the line.

QueueDepth uses 1 to enqueue and -1 to dequeue. Enqueue means put into the buffer. Dequeue means take out of the buffer. The sequence 1, 1, 1, -1, 1, -1 reaches size 3 and never goes higher. The print is 3. DrainTime takes a lesson backlog of 300 and 25 completions a second. 300 / 25 is 12 exactly, and the ceiling division still prints 12.

At-least-once means the message may arrive twice, so the handler must be safe if it runs twice. Otherwise it does the work twice. The queue chapter does not charge a card. Idempotency is a later chapter: if it runs a second time, there is no new effect. A poison message that always fails needs a place to go after retries, or it blocks the line. A retry means try again after a failure.

The requirement is this: the HTTP call returns when the work is accepted, not when it is finished. The estimate is the sample events, then 300 jobs and 25 a second. The diagram is producer, queue, consumer. The deep dive is a max depth of 3 and a drain of 12 seconds. The trade-off: the producer is fast, and the user does not see the result until the consumer runs. The line can grow without a bound if arrivals stay ahead.

## Example

Brute means the first rough try: one bigger box, and a hope that it keeps up. Better means you split the work and still leave a hole, such as one hot piece, one old copy, or a retry that does the work twice. Optimal means the shape you would actually run: the diagram, plus a number you can compute again from the lesson inputs.

In this chapter brute holds the caller until the worker finishes. Better puts the work in a buffer and never says the depth or the drain time, so a growing line stays invisible. Optimal is the diagram, the 3 from QueueDepth, and the 12 from DrainTime. You can compute both again from the events and from 300 / 25.

:::diagram
title: The producer finishes at the queue
caption: The producer finishes when the queue accepts the message. The consumer works later. A slow consumer makes the queue longer. In this picture it does not slow the producer's HTTP response.
lane: producer | queue | consumer
:::

The events are enqueue, enqueue, enqueue, dequeue, enqueue, dequeue. The print is the deepest size.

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

300 jobs are waiting. 25 finish each second. The print is the drain in seconds, rounded up.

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

The first three events take the size to 1, then 2, then 3. Max becomes 3. Then -1 takes the size to 2. Then 1 takes the size to 3, and max stays 3. The last -1 takes the size to 2. The print is 3, not the final size. DrainTime computes `(300 + 25 - 1) / 25`. 324 / 25 in integer division is 12. 300 / 25 is also 12, so the ceiling is the same number here. If the consumer is 20, `(300 + 20 - 1) / 20 = 15`. Do not repeat the old 12. Do not tell the user the work is finished. The buffer accepted it.

## Dry run

Enqueue three times: size 1, then 2, then 3. Max is 3. Dequeue: size 2. Max stays 3. Enqueue: size 3. Max stays 3. Dequeue: size 2. The deepest was 3, so the print is 3. Then divide 300 by 25. 25 times 12 = 300, the remainder is 0, so the seconds are 12. The ceiling formula also gives 12. Match both prints to this walk before you trust the diagram alone. 3 is a count of jobs. 12 is seconds.

## Common mistakes

- Telling the user the work is finished when the queue has only accepted it.
- Ignoring a handler that can see the message twice. At least once can bring a second delivery.
- Leaving a poison message at the head of the line forever.
- Expecting a queue to raise throughput. It stores the overflow.
- Calling 12 a measured drain time from a company. It is 300 / 25.

## Summary

- **Queue.** The buffer holds work until a worker takes it. The producer finishes on accept.
- **Depth.** The sample events reach size 3 and print 3.
- **Drain.** 300 jobs at 25 a second finish in 12 seconds.
- **Twice.** At least once can bring the message twice, so the handler must be safe if it runs twice.
- **Throughput.** A queue moves the wait. It does not itself finish more jobs in one second.

## Practice

1. What does QueueDepth print?

:::answer
3. That is the largest size while the six events run: three enqueues, one dequeue, one enqueue, one dequeue. The final size is 2. The print is the max, not the end.
:::

2. What does DrainTime print?

:::answer
12. Dividing 300 by 25 is 12 seconds in this lesson. The ceiling formula `(300 + 25 - 1) / 25` also gives 12, because the remainder is 0. A slower consumer changes 12.
:::

3. Why must the handler tolerate a repeated message?

:::answer
At least once can hand the same message out again. That means the message may arrive twice, so the handler must be safe if it runs twice. The second run must not do the side effect twice. This chapter does not charge a card. That work belongs to a later idempotency key.
:::

## Interview Q&A

:::qa
What does the producer wait for?
---
The queue accepting the message, not the consumer finishing the job. A queue is a buffer that holds work until a worker takes it. That is why the HTTP call can return early. The user still does not get the result until the consumer runs. Accept and done are different. In the diagram the producer stops at the queue, not at the consumer.
:::

:::qa
Where do the 12 seconds come from?
---
Divide 300 jobs by 25 jobs a second. 25 times 12 = 300, so the seconds are 12. The ceiling division `(depth + perSecond - 1) / perSecond` also gives 12 here. The numbers are lesson assumptions, not a company's traffic. A slower consumer changes 12. At 20 completions the formula gives 15. Do not repeat the old 12.
:::

:::qa
What is a poison message?
---
One that fails every time. A retry means try again after a failure. Retries put it back. Without a separate place it sits at the head and blocks everyone behind it. A queue does not make that message faster. It keeps it on the line. Remove it, or the depth does not fall.
:::

:::qa
What does at-least-once mean?
---
The message may arrive twice, so the handler must be safe if it runs twice. It does not mean the card is charged more than once. That is why a later chapter keeps an idempotency key: if it runs a second time, there is no new effect. The queue chapter does not do that charge. It only shows depth 3 and drain 12.
:::

:::qa
Can the queue grow forever?
---
Yes, if arrivals stay above the drain rate. Depth is a signal to add consumers or to slow the producer, not a place to ignore. 300 jobs at 25 a second are 12 seconds. If arrivals stay above 25, that 12 keeps growing. A queue does not raise throughput. It moves the wait from the request onto the line.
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
