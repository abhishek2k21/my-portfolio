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

Every design improves one thing and makes another worse. An interviewer wants you to name the loss. Not only the gain. Where you'll see this in a real job is a fast copy that can show an old value. If you say only the speed, the design is unfinished. This chapter does the arithmetic on two lesson assumptions. `TradeoffTime` prints 960. `StaleRead` prints 1. Neither number is a company's traffic. They are the lesson inputs. You can change them and compute again.

## Definition

A trade-off is a choice where one thing improves and another gets worse. You name both. Then you say which side wins under which condition.

The choice in this lesson is a copy. The copy is fast. The copy can be old. The origin is slow. The origin gives the current value. Do not say only fast. Name the old value too.

Here is the small arithmetic. 80 hits, 2 ms each, and 20 misses, 40 ms each, sum to 960 ms. That is the added time of 100 requests. It is not one user's wait. An age of 10 seconds, inside a TTL of 30 seconds, is still inside the window. The value can be stale.

## How it works

### The speed arithmetic

With no copy, every request goes to the origin. The lesson assumption is this. 100 requests, 40 ms each. That is 4000 ms. With a copy, 80 requests take 2 ms. 20 still take 40 ms. The program does `80 * 2 + 20 * 40`. 160 plus 800 is 960. The gain is the drop from 4000 to 960. The difference is a sum of 3040 ms. The loss is that some of the 80 hits can be old.

The program does not say that 960 ms is one user's wait. It is the added time of 100 requests, one after another, so the comparison stays direct. Parallel workers do not turn this number into wall-clock time. The unit is a sum of milliseconds. Not a count of machines. Not a count of users.

The hit rate is an assumption. If the hits become 50 and the misses become 50, the sum changes. 50 times 2 is 100. 50 times 40 is 2000. The sum is 2100 ms. In an interview, say the inputs first. Then multiply. A person who memorized 960 without 80 and 20 will miss the next question.

### The stale arithmetic

`StaleRead` takes a TTL of 30 seconds and a read age of 10 seconds. `age < ttl` is true. The print is 1. 1 means this read is still inside the window. The value can be stale. The print would be 0 if the age were outside the TTL. Then the lesson rule is to treat the copy as a miss. At age 30 the comparison is false. At age 31 it is false too. The print is 0.

This program does not read a clock. Age and TTL are inputs. In production, a shorter TTL means less stale data. Misses rise. The 20 in `TradeoffTime` gets bigger. 960 rises. That is the same trade-off. You give up speed to gain freshness.

:::diagram
title: A hit skips the shelf
caption: The counter answers from the list. A miss still walks to the shelf. The list is faster and can be old.
lane: reader | counter list | shelf
:::

The diagram shows three boxes. The reader asks. The counter list is the fast copy. The shelf is the origin. A hit answers from the list. It does not reach the shelf. A miss walks to the shelf. The list is fast and can be old. The shelf is slow and gives the current value. Do not erase the box names. The reader, the list, and the shelf do different work.

Other choices are said the same way. A replica adds reads and brings lag. A shard makes one machine's set smaller and makes a join ask in many places. A queue holds a burst and gives a long wait to the request at the end of the line. Each time, two sentences. What you gained. What you lost. Then one number, with the inputs.

| | cache hit | origin read |
| --- | --- | --- |
| What it is | An answer from the list | An answer from the shelf |
| Syntax | 2 ms, a lesson input | 40 ms, a lesson input |
| When to use | When an old value is acceptable | When the value must be current |
| Speed or memory | Fast, and it uses list memory | Slow, and it loads the origin |
| Common pitfall | Treating every hit as correct | Sending every read to the origin |

Which one should you pick? A copy for data like a menu, where 10 seconds old is acceptable. The origin for a fee or a seat lock, where an old value sells the wrong ticket. `TradeoffTime` is the menu arithmetic. A seat lock is not justified by this number. If the wrong seat is sold, the speed of 960 does not cover that loss.

## Example

First the added time. Then the stale window. The guess is 960, then 1.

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

80 times 2 is 160. 20 times 40 is 800. 160 plus 800 is 960. With no copy, 100 times 40 is 4000. The difference is a sum of 3040 ms. Not one user's latency. The age is 10. The TTL is 30. The comparison is true. The print is 1. If the age were 30 or more, the print would be 0. At age 31 it is 0 as well.

Try it yourself. If the hits are 50 and the misses are 50, what is the sum?

:::answer
50 times 2 is 100. 50 times 40 is 2000. The sum is 2100 ms. The hit rate fell, so the gain from the copy got smaller. The 1 from the TTL does not change in this question.
:::

## Common mistakes

- Naming only the gain and leaving out the loss. The loss of a fast copy is an old value.
- Calling 960 one user's wait. It is the added time of 100 requests. The difference of 3040 is a sum too.
- Calling 960 a measured number from a company. The inputs 80, 2, 20, and 40 are lesson assumptions.
- Treating a read inside the TTL as always fresh. Age 10, TTL 30, print 1, which means it can be stale.
- Justifying a seat lock with this copy. An old value sells the wrong thing there. 960 does not cover that loss.
- Leaving the boxes in the diagram unnamed. The reader, the list, and the shelf do different work.

## Summary

- A copy is fast and can show an old value. Name both sides, not only the speed.
- 960 is the sum of 80 hits at 2 ms and 20 misses at 40 ms. 160 plus 800 is 960.
- Without a copy, the same 100 requests are a sum of 4000 ms. The difference is a sum of 3040 ms, not one user's wait.
- Age 10 is still inside a TTL of 30, so the value can be stale. The program prints 1. At age 30 or 31 the print is 0.
- Change the inputs and the print changes. At 50 hits and 50 misses the sum is 2100. Memorizing 960 is not enough.

The next chapter does the arithmetic of a short code and a redirect. A copy shows up there too, one hop on a hit and two hops on a miss.

## Practice

1. How does `TradeoffTime` become 960?

:::answer
80 hits, 2 ms each, sum to 160. 20 misses, 40 ms each, sum to 800. 160 plus 800 is 960. That is the added time of 100 requests, not one user's wait. Without a copy those same 100 requests are 4000 ms.
:::

2. When does `StaleRead` print 0?

:::answer
When the age is not smaller than the TTL. At age 30 or 31 the comparison is false and the print is 0. The lesson rule is to treat that read as a miss. At age 10 the print stays 1, because 10 is smaller than 30.
:::

## Interview Q&A

:::qa
When is a trade-off answer unfinished?
---
When you name only the win. The win of a copy is speed, the sum of 960 versus 4000 in TradeoffTime. The loss is that a hit can be old. StaleRead prints 1 at age 10 and a TTL of 30, which means the window is still open. Without both sentences the design is a feature list, not a pitch. Say the difference of 3040 too, with the unit.
:::

:::qa
Why not call 960 ms latency?
---
Latency is the wait of one request. 960 is the added time of one hundred requests, one after another. Parallel workers do not turn this sum into wall-clock time. In an interview, say the unit. A sum of milliseconds, not a count of users, not a count of machines. The inputs are 80, 2, 20, and 40. Without them 960 has no meaning.
:::

:::qa
What changes when you shorten the TTL?
---
The stale window gets smaller. The age falls outside the TTL sooner. StaleRead moves toward 0. At age 30 or 31 the print is already 0. Misses rise, so the second term in TradeoffTime gets bigger and 960 rises. You gained freshness and lost speed. That is the choice. One TTL is not right for every kind of data.
:::

:::qa
Which data is wrong to copy?
---
Data where an old value causes harm. A seat or a fee stays on the origin in this lesson. A menu or a poster can be 10 seconds old, so a copy is acceptable. TradeoffTime is menu-style arithmetic. Do not use it as proof for a seat lock. If the wrong seat is sold, the speed of 960 does not cover that loss.
:::

:::qa
How do you say the assumptions in an interview?
---
First the numbers and the units. 80 hits, 2 ms, 20 misses, 40 ms. Then multiply. 160 plus 800 is 960. Then say this is a lesson assumption, not a live graph from a service. If the listener changes the hits to 50, compute 2100, and do not stay stuck on 960. 50 times 2 is 100. 50 times 40 is 2000. A person who can recompute has understood the trade-off.
:::
