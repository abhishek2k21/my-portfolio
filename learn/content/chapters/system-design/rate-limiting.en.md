---
title: "Rate limiting"
slug: rate-limiting
section: system-design
description: "Five tokens and seven calls print 5 allowed and 2 rejected. A leaky bucket spills 3 and holds 4."
tags: ["rate-limit","token-bucket","leaky-bucket"]
code: java
---

## Why it matters

One client can send enough calls to crowd everyone else out. A rate limit counts and refuses the overflow. A token bucket spends a token per allowed call and rejects a call when the bucket is empty. A leaky bucket lets water out at a steady rate and spills what does not fit. HTTP uses 429 for too many requests. The lesson numbers are small on purpose so you can recompute them: 5 and 7, then a capacity of 4.

## Definition

TokenBucket starts at 5 tokens. Seven calls spend five and reject two. The print is 5 2. The program does not refill. A real token bucket adds tokens as time passes, up to a burst. This file is the empty-bucket moment only. LeakyBucket starts empty, capacity 4, leak 1 each tick, arrivals 3, 3, 3. First tick takes 3, water is 3. Second tick leaks to 2 and takes 2 of 3, so 1 spills and water is 4. Third tick leaks to 3 and takes 1 of 3, so 2 more spill. Spilled is 3 and water is 4. The print is 3 4. Refusing with 429 tells the client to slow down. A silent drop hides the limit.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: Two calls find an empty bucket
caption: This lesson bucket starts with 5 tokens and sees 7 calls. Five calls are allowed and two are rejected. A rejected call is the one that finds no token.
lane: calls 1 to 5 | token spent | allowed
lane: calls 6 and 7 | no token | rejected
:::

The bucket starts with 5 tokens and sees 7 calls. Each allowed call spends one.

```java TokenBucket.java run
public class TokenBucket {
    public static void main(String[] args) {
        // each allowed call spends one token; a call with zero tokens is rejected
        int tokens = 5;
        int requests = 7;
        int allowed = 0;
        int rejected = 0;
        for (int i = 0; i < requests; i++) {
            if (tokens > 0) {
                tokens--;
                allowed++;
            } else {
                rejected++;
            }
        }
        System.out.println(allowed + " " + rejected);
    }
}
```

**Expected output**

```output
5 2
```

Capacity is 4. Each tick leaks 1, then arrivals of 3, 3, and 3 try to fill it.

```java LeakyBucket.java run
public class LeakyBucket {
    public static void main(String[] args) {
        // each tick leaks one unit, then new arrivals fill what room is left
        int capacity = 4;
        int water = 0;
        int leakPerTick = 1;
        int[] arrivals = {3, 3, 3};
        int spilled = 0;
        for (int arrival : arrivals) {
            water = Math.max(0, water - leakPerTick);
            int room = capacity - water;
            int take = Math.min(room, arrival);
            spilled += arrival - take;
            water += take;
        }
        System.out.println(spilled + " " + water);
    }
}
```

**Expected output**

```output
3 4
```

Requirements: one client cannot consume the whole service, and a refusal should be visible. Estimate: 5 tokens, 7 calls, capacity 4, leak 1, arrivals 3, 3, 3. High-level design: allowed calls spend a token, the empty calls are rejected. Deep dive: 5 2, then 3 4. Trade-off: a hard reject protects everyone else and gives the client a 429. A queue instead of a reject hides the overload until the line is huge.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Tokens 5, 4, 3, 2, 1, then 0, then 0. Allowed is 5. Rejected is 2. Print 5 2. Leaky: water 3, then 4 with 1 spilled, then 4 with 2 more spilled. Print 3 4. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Treating this token program as a bucket that refills. It only spends.
- Dropping the extra call with no status. 429 tells the client what happened.
- Limiting so loosely that one client still crowds the others.
- Describing a refill the program never does. This file only spends 5 tokens.

## Summary

- A token bucket spends one token per allowed call and rejects when empty.
- Five tokens and seven calls print 5 allowed and 2 rejected.
- A leaky bucket leaks on a tick and spills what does not fit. The print is 3 4.
- 429 is the status that tells the client the limit was hit.
- This token program does not refill. A production bucket adds tokens over time.

## Practice

1. What does TokenBucket print?

:::answer
5 2. Five calls spend a token and two find the bucket empty.
:::

2. What does LeakyBucket print?

:::answer
3 4. Three units spill across the ticks, and the bucket ends full at 4.
:::

3. What status should a rejected HTTP call use?

:::answer
429, so the client can tell a limit from a crash. A dropped connection does not say that.
:::

## Interview Q&A

:::qa
What is the difference between the two buckets?
---
The token bucket counts permission to send. The leaky bucket smooths how fast water leaves and spills the rest. The prints are 5 2 and 3 4.
:::

:::qa
Why does the token program not refill?
---
So the empty moment is obvious. A real bucket adds tokens as time passes, up to a burst size. Say that if you describe a production limiter.
:::

:::qa
Why 429?
---
It is the HTTP status for too many requests. The client can back off. A 500 would look like your bug.
:::

:::qa
What happens if the limit is per IP and many users share one address?
---
They share one bucket and crowd each other. A limit needs a key that matches the thing you are protecting, such as a user id.
:::

:::qa
When would you queue instead of reject?
---
When a short delay is acceptable and a refusal is not. The queue then has a depth, and the rate-limit chapter's reject becomes the queue chapter's wait.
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
