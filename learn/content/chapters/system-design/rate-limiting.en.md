---
title: "Rate limiting"
slug: rate-limiting
section: system-design
description: "Five tokens and seven calls print 5 allowed and 2 rejected. A leaky bucket spills 3 and holds 4."
tags: ["rate-limit","token-bucket","leaky-bucket"]
code: java
---

## Why it matters

One caller can send enough requests to crowd everyone else out. A rate limit is a cap on how many requests one caller may make in a window of time. Past the cap, the extra calls are refused. A token bucket spends one token per allowed call and rejects a call when the bucket is empty. A leaky bucket lets work out at a steady rate and spills what does not fit. HTTP uses 429 when there are too many requests. A 500 would look like a bug in the service. Where you'll see this in a real job: a public write endpoint needs a cap so one caller cannot consume the whole service.

## Definition

A rate limit is a cap on how many requests one caller may make in a window of time. The window is the stretch of time the cap covers. This lesson's token program does not refill, so you can see the moment the bucket is empty. A production token bucket adds tokens as time passes, up to a burst size. Say that refill when you describe a real limiter. This file only spends.

`TokenBucket` starts at 5 tokens and sees 7 calls. Five calls spend a token. Two find the bucket empty. The print is 5 2. The token walk is 5, 4, 3, 2, 1, then 0, then 0. Allowed is 5. Rejected is 2.

`LeakyBucket` starts empty, with capacity 4, leak 1 each tick, and arrivals 3, 3, and 3. The first tick takes 3, so water is 3. The second tick leaks to 2 and takes 2 of 3, so 1 spills and water is 4. The third tick leaks to 3 and takes 1 of 3, so 2 more spill. Spilled is 3 and water is 4. The print is 3 4.

Refusing with 429 tells the caller to slow down. A silent drop hides the limit. The prints to recompute here are 5 2 and 3 4. A memorized 7, or 75, or 140, belongs to a different input. A loop that refuses five writes is a small check. It is a poor picture of these two buckets.

## Example

Brute means the first plain try: a bigger service, and a hope that one caller will be polite. Better means you count and refuse, and a gap remains, such as a limit so loose that the caller still crowds the others, or a drop with no status. Optimal means the diagram plus the two programs, and a number you can recompute: 5 tokens and 7 calls print 5 2, and the leaky walk prints 3 4.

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

Say the design in an order a listener can check. The requirement comes first. One caller must not consume the whole service, and a refusal should be visible. The estimate comes next. 5 tokens. 7 calls. Capacity 4. Leak 1. Arrivals 3, 3, and 3.

The diagram shows calls 1 to 5 spending a token, and calls 6 and 7 finding no token. The deep dive is the program. `TokenBucket` prints 5 2. `LeakyBucket` prints 3 4. If a listener changes the token count, recompute the 5 2 before you defend it.

The trade-off is the loss that comes with the gain. A hard reject protects everyone else and gives the caller a 429. A queue instead of a reject hides the overload until the line is huge. A limit keyed only by IP makes many callers share one bucket when they share one address. Stop there.

## Dry run

Start the token bucket at 5. Call 1 spends it to 4. Call 2 spends it to 3. Call 3 spends it to 2. Call 4 spends it to 1. Call 5 spends it to 0. Calls 6 and 7 find 0 and are rejected. Allowed is 5. Rejected is 2. Print 5 2. Then the leaky bucket, capacity 4, water 0, leak 1. Arrival 3 on an empty bucket takes 3, so water is 3 and spill is 0. The next tick leaks to 2, room is 2, arrival 3 takes 2 and spills 1, and water is 4. The last tick leaks to 3, room is 1, arrival 3 takes 1 and spills 2. Spilled is 1 plus 2, which is 3. Water ends at 4. Print 3 4. Read both prints again and match each digit to this walk before you trust the diagram.

## Common mistakes

- Treating this token program as a bucket that refills. It only spends 5 tokens across 7 calls.
- Dropping the extra call with no status. 429 tells the caller what happened. A 500 would look like a bug.
- Limiting so loosely that one caller still crowds the others.
- Describing a refill the program never does. A production bucket adds tokens over time, up to a burst.
- Quoting a memorized 75 or 140 for these prints. The prints here are 5 2 and 3 4.

## Summary

- A rate limit is a cap on how many requests one caller may make in a window of time.
- A token bucket spends one token per allowed call. Five tokens and seven calls print 5 allowed and 2 rejected.
- A leaky bucket leaks 1 each tick and spills what does not fit. Capacity 4 and arrivals 3, 3, 3 print 3 4.
- 429 is the status that tells the caller the limit was hit. A 500 would look like a bug in the service.
- This token program does not refill. A production bucket adds tokens over time, up to a burst.

The next chapter places that cap: one counter shared by every machine, or a private counter on each machine.

## Practice

1. What does TokenBucket print?

:::answer
5 2. Five calls spend a token and two find the bucket empty. The walk is 5, 4, 3, 2, 1, then 0, then 0. The inputs are 5 tokens and 7 calls.
:::

2. What does LeakyBucket print?

:::answer
3 4. Three units spill across the ticks, and the bucket ends full at 4. Capacity is 4, leak is 1, and the arrivals are 3, 3, and 3.
:::

3. What status should a rejected HTTP call use?

:::answer
429, so the caller can tell a limit from a crash. A dropped connection does not say that. A 500 would look like a bug in the service. The token print 5 2 is the count, and 429 is the status you attach to the 2 rejected calls.
:::

4. What happens if the limit is per IP and many callers share one address?

:::answer
They share one bucket and crowd each other. A limit needs a key that matches the thing you are protecting, such as a caller id. The lesson's 5 tokens would then be one shared cap, and the 2 rejects would hit whoever arrives after the bucket is empty.
:::

## Interview Q&A

:::qa
What is the difference between the two buckets?
---
A rate limit is a cap on how many requests one caller may make in a window of time. The token bucket counts permission to send: 5 tokens and 7 calls print 5 allowed and 2 rejected. The leaky bucket smooths how fast water leaves and spills the rest. Capacity 4, leak 1, and arrivals 3, 3, 3 print 3 4. The token file does not refill. A production token bucket adds tokens as time passes, up to a burst.
:::

:::qa
Why does the token program not refill?
---
So the empty moment is obvious. The walk goes 5, 4, 3, 2, 1, then 0, then 0, and the print is 5 2. A real bucket adds tokens as time passes, up to a burst size, which is the window of time in the definition of a rate limit. Say that refill if you describe a production limiter. This file only spends the 5 tokens it was given.
:::

:::qa
Why 429?
---
It is the HTTP status for too many requests. The caller can back off. A 500 would look like a bug in the service. A silent drop hides the limit. In this lesson the 2 rejected calls, out of 7, are the ones that should carry 429. The 5 allowed calls spent a token and do not need that status.
:::

:::qa
What happens if the limit is per IP and many callers share one address?
---
They share one bucket and crowd each other. A limit needs a key that matches the thing you are protecting, such as a caller id. If the shared bucket starts at 5 tokens, the first 5 calls across all those callers are allowed and the next calls are the 2-style rejects once the bucket is empty. The leaky print 3 4 is a different bucket and a different key question.
:::

:::qa
When would you queue instead of reject?
---
When a short delay is acceptable and a refusal is not. The queue then has a depth, and the rate-limit chapter's reject becomes a wait. A queue can hide overload until the line is huge. The hard reject protects everyone else and returns 429. This lesson's token program rejects 2 of 7 calls. It does not enqueue them.
:::

:::qa
What should you say if someone quotes 75 or 140 for these buckets?
---
Ask for the inputs. This lesson prints 5 2 for 5 tokens and 7 calls, and 3 4 for capacity 4 with arrivals 3, 3, and 3. A memorized 7, or 75, or 140, belongs to a different assumption. The 7 here is the call count, not a free-floating print. A loop that refuses five writes is a small check, and it is a poor picture of these buckets. Recompute from 5, from 7, and from the leaky ticks.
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
