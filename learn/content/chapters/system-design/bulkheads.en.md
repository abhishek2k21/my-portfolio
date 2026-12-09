---
title: Bulkheads
slug: bulkheads
section: system-design
description: The pay pool is at 0, so search still has its own 4 permits.
tags: [bulkhead, pool, permits]
template: concept
code: java
---

## Why it matters

One slow call can take every thread in a shared pool, and the healthy work stops with it. You cannot stop that without a separate limit. Where you'll see this in a real job, payment can stall while search should still answer. An interviewer asks why the pools are separate. In this lesson the pay pool is 0 and search still has 4 permits. Do not treat those numbers as a measured thread count from a company.

## Definition

One failing part, or one slow part, has its own limit. That limit is there so the part cannot use up every thread. That is a bulkhead.

The pay pool is separate. The search pool is separate. When pay permits hit 0, search still works with its own 4. A shared pool does not do this. The slow call takes every permit there.

Here is the tiny example. `PayEmpty` prints 0. `SearchLeft` prints 4. The 0 means pay has no permit left. The 4 means four search calls can still run. These are lesson inputs.

## How it works

### A shared pool

With one pool, pay and search ask the same place for a permit. A permit is the right to run one call. Pay is slow. Each pay call holds a permit and waits. If there are four permits, all four can sit with pay. Search then gets 0. The search dependency can be fine. The user still thinks the whole app died. It did not. One pool died.

That is the question. The damage should stay in the part that caused it. A queue with no limit is worse. Pay work grows in memory. The process is still crushed. The limit works when the other side cannot reach that permit.

This lesson does not print the queue length. It leaves the permits that remain. Those remaining search permits are what you see here.

### Two pools

`PayEmpty` sets pay to 0 and prints 0. That means the pay pool is exhausted. A new pay call will not take a permit from that pool. It cannot take the 4 that belong to search. `SearchLeft` sets search to 4 and prints 4. One side is 0. The other side is 4. Read them together. The difference is the design.

You see 4 because the file says 4. This is not a production graph. If the capacity were 10, the print would be 10. The point would stay the same. Pay could not take that number.

What should a new pay call do after pay is at 0? It can wait a short time in a bounded queue, or it can fail at once. Both choices stay inside the pay limit. An unbounded queue is a hole in the limit. The work goes into memory. The process can still fall. This chapter does not count the queue. It shows that the search permits remain.

### Different from a breaker

A circuit breaker stops the call when the dependency fails. A bulkhead keeps the threads apart when one dependency is slow. You still want the separate pool when it has not failed yet. You want both. Put a breaker on pay. Give pay its own pool too.

When the breaker is open, you do not send the call. When the pool is separate, a call that did go out does not take a search thread. The programs in this chapter do not open a breaker. They only print permits. The 0 and the 4 are that permit count.

One large mistake is a pool so big that the limit does nothing. Give pay 1000 permits and give search 4. Pay can still eat the machine. The size of the limit should be the share you are willing to give that dependency. The 4 is the search share in this lesson. Do not remember it as if someone counted servers.

| | shared pool | bulkhead |
| --- | --- | --- |
| Pools | Pay and search share one pool | Pay has a pool, search has another |
| Pay is slow | Search permits can fall to 0 too | Pay stays at 0, and search keeps 4 |
| Lesson print | Both would show 0, and these files do not | PayEmpty prints 0, SearchLeft prints 4 |
| Thread | One dependency takes every thread | Work outside the wall keeps running |
| Mistake | Treating this as only a breaker | A pool so large the wall does nothing |

Which one should you pick? Use a separate pool where one slow dependency can stop other work. A small app with one dependency can keep a shared pool. When two dependencies sit in one process, keep a separate limit. The 0 and the 4 are not a company measurement. Change the input and the print changes. The point does not. A slow call will not take every thread.

## Example

First the pay pool. Then the search pool. The guess is 0, then 4.

```java PayEmpty.java run
public class PayEmpty {
    public static void main(String[] args) {
        // the pay pool is exhausted
        int pay = 0;
        System.out.println(pay);
    }
}
```

**Expected output**

```output
0
```

```java SearchLeft.java run
public class SearchLeft {
    public static void main(String[] args) {
        // the search pool still has its own permits
        int search = 4;
        System.out.println(search);
    }
}
```

**Expected output**

```output
4
```

`PayEmpty` does no arithmetic. Pay is already 0. The print is 0. That 0 says pay has no permit left. A new pay call does not take a right from here.

`SearchLeft` holds search at 4. The pay value 0 cannot touch it. The print is 4. If both sides shared one number, search would be 0 too. The file keeps them in separate variables for that reason.

Do not read 4 as "search is fast." The 4 is remaining rights. The slowness of pay did not take those rights. Read both prints together. The exhausted pool is 0. The other pool is 4. That is the bulkhead. This is a lesson assumption. It is not a measured capacity.

## Common mistakes

- Calling a shared pool a bulkhead when pay can still take the search threads.
- Calling 0 and 4 a measured thread count from a company.
- Treating a bulkhead and a circuit breaker as the same thing.
- Keeping an unbounded queue, so memory fills even after the limit.
- Making the pay pool so large that it still eats the machine. 1000 permits is a sample of that mistake.
- Reading the 4 search permits as proof of speed. They are a remaining count.

## Summary

- **Separate limit.** The pay pool and the search pool are separate, so one does not fill the other.
- **Pay.** The pool is exhausted. `PayEmpty` prints 0. A new call does not take a permit from there.
- **Search.** Its own 4 permits remain. `SearchLeft` prints 4.
- **Breaker.** A breaker stops the call. A bulkhead keeps the thread out of the other pool.
- **Assumption.** 0, 4, and 10 are lesson inputs. A limit of 1000 permits can do nothing.

## Practice

1. What does `PayEmpty` print, and what does 0 mean?

:::answer
0. The pay pool is exhausted. No permit remains. A new pay call cannot take the search permits. This is not a thread graph from a company. The 0 is the lesson input in this file.
:::

2. How many permits does search still show, and why does a shared pool not leave them?

:::answer
4. `SearchLeft` prints its own number. In a shared pool the slow pay calls would take those 4 as well. The separate limit leaves the search rights in place. Change 4 and the print changes. If the capacity were 10, the print would be 10. The separate pool would still be the point.
:::

## Interview Q&A

:::qa
Why is a bulkhead different from a shared pool?
---
In a shared pool, pay and search ask for the same permits. When pay is slow, it takes every thread into the wait. Search gets 0 even when search is fine. A bulkhead keeps two pools. In this lesson pay is 0 and search is 4. `PayEmpty` prints 0. `SearchLeft` prints 4. The slow dependency stays inside its own limit. The other pool keeps running.
:::

:::qa
What is the difference between a circuit breaker and a bulkhead?
---
A breaker stops the call when failures cross a threshold. In the open state you do not call the dependency at all. A bulkhead does not wait for a failure. It keeps the threads apart from the start, so one slow call cannot take a permit from the other pool. You want both. The programs in this chapter only print permits. They do not open a breaker. The 0 and the 4 are that permit story.
:::

:::qa
What should a new pay call do when pay permits are 0?
---
It does not take a permit from search. It can wait a short time in a bounded queue, or it can fail at once. Both choices stay inside the pay limit. An unbounded queue is a hole, because the work grows in memory and the process can still fall. This lesson does not print a queue. It prints 0. That means the pay right is gone. The search 4 stays apart from that choice.
:::

:::qa
Is 4 a production measurement?
---
No. The 4 is the lesson input in this file. `SearchLeft` prints that same number. If you set it to 10, the print is 10. The point stays: pay cannot take that number. If pay has 1000 permits, the limit can do nothing, because pay can still eat the machine. In an interview, say separate pools, exhausted side 0, healthy side still holding permits. Do not claim that a company measured four threads.
:::
