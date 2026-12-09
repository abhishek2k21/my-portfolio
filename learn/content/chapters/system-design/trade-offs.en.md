---
title: Trade-offs
slug: trade-offs
section: system-design
description: Eighty hits and twenty misses sum to 960 ms. A read at age 10 is still inside a 30 second TTL, so it can be stale.
tags: [trade-off, cache, latency]
template: concept
code: java
---

## Why it matters

Every design makes one thing better and another thing worse. An interviewer wants the loss named, not only the gain. Where you'll see this in a real job: a cache feels fast and can show an old value. If you only say speed, the design is unfinished. This chapter does the arithmetic on two lesson assumptions. `TradeoffTime` prints 960. `StaleRead` prints 1. Neither number is a company's traffic. They are inputs for the lesson, so you can change them and compute again.

## Definition

A trade-off is a choice where one thing gets better and another gets worse. You name both, then you say which condition makes which side win.

Think of the library counter. Keep a list at the counter and the line looks short, but the list can be old after a book has already come back. Walking to the shelf is slower and it is correct.

A tiny example: 80 hits at 2 ms and 20 misses at 40 ms sum to 960 ms.

## How it works

### The speed sum

Without a cache, every request goes to the origin. The lesson assumption is 100 requests at 40 ms each. That sum is 4000 ms. With a cache, 80 requests take 2 ms and 20 still take 40 ms. The program computes `80 * 2 + 20 * 40`. 160 plus 800 is 960. The gain is the drop from 4000 to 960. The loss is that some of those 80 hits can be old. The program does not say that 960 ms is one user's wait. It is the added time of 100 requests, one after another, so the comparison stays plain. Parallel workers do not turn this sum into wall-clock time. The unit is a sum of milliseconds, not a count of machines.

The hit rate is an assumption. If the hits become 50, the sum changes. So in an interview you say the inputs first, then you multiply. Someone who remembers 960 without 80 and 20 will miss the next question.

### The stale sum

`StaleRead` takes a TTL of 30 seconds and a read age of 10 seconds. `age < ttl` is true, so the print is 1. The 1 means this read is still inside the window, so the value can be old. It would be 0 if the age were outside the TTL, and then a cache miss is the better call. This program does not read a clock. Age and TTL are inputs. In production a shorter TTL means less staleness and more misses, so the 20 in `TradeoffTime` grows and 960 grows. That is the same trade-off: you pay speed to buy freshness.

:::diagram
title: A hit skips the shelf
caption: The counter answers from the list. A miss still walks to the shelf. The list is faster and can be old.
lane: reader | counter list | shelf
:::

You say other choices the same way. A replica adds reads and adds lag. A shard makes one machine's set smaller and forces a join to ask several places. A queue stops a burst and gives the request at the back of the line a long wait. Each time, two sentences: what you gained, what you lost. Then one number, with its inputs.

| | cache hit | origin read |
| --- | --- | --- |
| What it is | An answer from the list | An answer from the shelf |
| Syntax | 2 ms, a lesson input | 40 ms, a lesson input |
| When to use | When an old value is acceptable | When the value must be current |
| Speed or memory | Fast, and it uses list memory | Slow, and it loads the origin |
| Common pitfall | Treating every hit as correct | Sending every read to the origin |

Which one should you pick? A cache for data like a menu, where 10 seconds old is fine. The origin for a fee or a seat lock, where an old value sells the wrong ticket. `TradeoffTime` is the menu arithmetic. It does not justify a seat lock.

## Example

The summed time first. Then the stale window. Guess: 960, then 1.

```java TradeoffTime.java run
public class TradeoffTime {
    public static void main(String[] args) {
        // lesson assumption: 80 hits at 2 ms and 20 misses at 40 ms
        int total = 80 * 2 + 20 * 40;
        System.out.println(total);
    }
}
```

**Expected output**

```output
960
```

```java StaleRead.java run
public class StaleRead {
    public static void main(String[] args) {
        // a read at age 10 is still inside a 30 second TTL, so it can be stale
        int ttl = 30;
        int age = 10;
        System.out.println(age < ttl ? 1 : 0);
    }
}
```

**Expected output**

```output
1
```

80 times 2 is 160. 20 times 40 is 800. 160 plus 800 is 960. Without a cache, 100 times 40 is 4000. The difference is a sum of 3040 ms, not one user's latency. Age 10 and TTL 30 make the comparison true, so the print is 1. If the age were 30 or more, the print would be 0.

Try it yourself. What is the sum if the hits are 50 and the misses are 50?

:::answer
50 times 2 is 100. 50 times 40 is 2000. The sum is 2100 ms. The hit rate fell, so the cache's gain got smaller. The TTL result of 1 does not change in this question.
:::

## Common mistakes

- Naming only the gain and leaving out the loss.
- Calling 960 one user's wait. It is the added time of 100 requests.
- Calling 960 a measured number from a company. The inputs are lesson assumptions.
- Treating a read inside the TTL as always fresh.
- Justifying a seat lock with this cache. An old value sells the wrong seat there.
- Leaving the boxes unnamed. The reader, the list, and the shelf do different work.

## Summary

- **The other side.** A cache is fast and can show an old value.
- **960.** That is 80 hits at 2 ms plus 20 misses at 40 ms.
- **4000.** The same 100 requests sum to 4000 ms with no cache.
- **1.** Age 10 is still inside a TTL of 30, so the value can be stale.
- **Assumption.** Change the inputs and the print changes. Remembering 960 is not enough.

The next chapter does the arithmetic for a short code and a redirect, and then the cache comes back.

## Practice

1. How does `TradeoffTime` produce 960?

:::answer
80 hits at 2 ms sum to 160. 20 misses at 40 ms sum to 800. 160 plus 800 is 960. That is the added time of 100 requests, not one user's wait.
:::

2. When does `StaleRead` print 0?

:::answer
When the age is not less than the TTL. At age 30 or 31 the comparison is false and the print is 0. This lesson then treats the read as a miss.
:::

## Interview Q&A

:::qa
When is a trade-off answer unfinished?
---
When you only report the win. The cache's win is speed, the drop from a 4000 ms sum to 960 in TradeoffTime. The loss is that a hit can be old. StaleRead prints 1 for age 10 and a TTL of 30, which means the window is still open. Without both sentences the design is a feature list, not a pitch.
:::

:::qa
Why is 960 ms not a latency?
---
Latency is the wait of one request. 960 is the added time of one hundred requests, one after another. Parallel workers do not turn that sum into wall-clock time. In an interview, say the unit: a sum of milliseconds, not a count of users and not a count of machines. The inputs are 80, 2, 20, and 40. Without them, 960 means nothing.
:::

:::qa
What changes when you shorten the TTL?
---
The stale window gets shorter. The age falls outside the TTL sooner, so StaleRead moves toward 0. Misses rise, so the second term in TradeoffTime grows and 960 grows. You gained freshness and lost speed. That is the choice. One TTL is not right for every kind of data.
:::

:::qa
Which data is a bad fit for this cache?
---
Data where an old value does harm. A seat or a fee stays on the origin in this lesson. A menu or a poster can be 10 seconds old, so a cache is fine. TradeoffTime is menu arithmetic. Do not use it as proof for a seat lock. If the wrong seat is sold, the speed sum of 960 does not pay for that loss.
:::

:::qa
How do you say the assumptions in an interview?
---
Start with the numbers and the units: 80 hits, 2 ms, 20 misses, 40 ms. Then multiply. Then say these are lesson assumptions, not a live graph from a service. If the listener changes the hits to 50, compute 2100. Do not stay stuck on 960. The person who can recompute has understood the trade-off.
:::
