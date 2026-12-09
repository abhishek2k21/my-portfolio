---
title: Bulkheads
slug: bulkheads
section: system-design
description: The pay pool is exhausted at 0, and the search pool still has 4 permits of its own.
tags: [bulkhead, pool, permits]
template: concept
code: java
---

## Why it matters

If one slow dependency takes every thread in a shared pool, the work that is healthy stops too. An interviewer asks why you keep the pools apart, and why a slow call must not take every thread. Where you will see this in a real job: payment can hang while search can still answer. The lesson assumption is that the pay pool is exhausted, the program prints 0, and the search pool still has 4 permits. Do not treat these numbers as a thread count a company measured.

## Definition

A bulkhead is a wall between two pools. Pay has its own permits. Search has its own permits. When pay reaches 0, search still works with its 4. A shared pool does not do that, because the slow call takes every permit.

Think of the rooms on a ship. One room fills with water and the next room stays shut. Without the wall, the whole ship floods.

A tiny example: pay prints 0. Search prints 4. The slow dependency does not take every thread.

## How it works

### A shared pool

With one pool, pay and search ask the same desk for a permit. Pay is slow, and each call holds a permit while it waits. If there are four permits, all four can sit with pay. Search gets 0, even though the search dependency is fine. The user thinks the whole app is gone. It is not. One pool is gone. That is the bulkhead question: keep the damage in the room that caused it.

A queue with no limit is worse. Pay work grows in memory, and the process still suffers. A wall is a wall when the other side cannot hand over a permit. This lesson does not print a queue length. It prints the permits that remain.

### Two pools

`PayEmpty` sets pay to 0 and prints 0. That means the pay pool is exhausted. A new pay call will not take a permit from that pool. It cannot steal the 4 that belong to search. `SearchLeft` sets search to 4 and prints 4. The two programs are one story: 0 on one side, 4 on the other. Do not read them as separate facts. The gap is the design.

A permit is the right to run one call. 0 means the right is gone. 4 means four search calls can still run. That is the lesson size. You are looking at 4 because the file says 4. It is not a production graph. If the capacity were 10, the print would be 10, and the point would stay: pay must not be able to take it.

After pay is at 0, what does a new pay call do? It can wait a short time in a bounded queue, or it can fail at once. Both choices sit inside the wall. An unbounded queue is a hole in the wall, because the work goes into memory and the process can still fall over. This chapter does not count the queue. It shows that the search permits are still there.

### Different from a breaker

A circuit breaker stops the call when a dependency is failing. A bulkhead keeps the threads apart when one dependency is slow, even if it has not failed. You want both. A breaker on pay, and a pool that belongs to pay. When the breaker is open you do not send the call at all. When the pool is separate, a call that did go does not take a search thread. The programs in this chapter do not open a breaker. They only print permits.

One large mistake: making the pool so big that the wall is useless. Give pay 1000 permits and search 4, and pay can still eat the machine. The size of the wall should be the share you are willing to give that dependency. 4 is the search share in this lesson. Do not memorize it as if someone counted servers.


| | shared pool | bulkhead |
| --- | --- | --- |
| Pools | Pay and search share one pool | Pay has a pool, search has another |
| Pay is slow | Search permits can fall to 0 too | Pay stays at 0, and search keeps 4 |
| Lesson print | Both would show 0, and these files do not | PayEmpty prints 0, SearchLeft prints 4 |
| Thread | One dependency takes every thread | Work outside the wall keeps running |
| Mistake | Treating this as only a breaker | A pool so large the wall does nothing |

Which one should you pick? Where one slow dependency can kill other work, use a separate pool. A small app with one dependency can live with a shared pool. Two dependencies in one process need the wall. Do not call 0 and 4 a company measurement. Change the inputs and the print changes. The point does not: a slow call will not take every thread.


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

`PayEmpty` does no arithmetic. Pay is already 0, and the print is 0. That 0 says pay has no permit left. `SearchLeft` keeps search at 4. The 0 from pay cannot touch it, and the print is 4. If both were one shared number, search would be 0 too. The file keeps them in separate variables for that reason. Do not read 4 as "search is fast." 4 is the rights that remain. Pay being slow did not take those rights.

Read the two prints together. The exhausted pool is 0. The healthy pool is 4. That is the bulkhead. It is a lesson assumption, not a measured capacity.


## Common mistakes

- Calling a shared pool a bulkhead when pay can still take the search threads.
- Calling 0 and 4 a measured thread count from a company.
- Treating a bulkhead and a circuit breaker as the same thing.
- Keeping an unbounded queue, so memory fills even after the wall.
- Making the pay pool so large that it can still eat the machine.
- Reading the 4 search permits as proof of speed. They are a remaining count.

## Summary

- **Wall.** The pay pool and the search pool are separate, so one does not fill the other.
- **Pay.** The pool is exhausted. `PayEmpty` prints 0. A new call takes no permit from here.
- **Search.** Its own 4 permits remain. `SearchLeft` prints 4.
- **Difference.** A breaker stops the call. A bulkhead keeps the thread out of the other room.
- **Assumption.** 0 and 4 are lesson inputs. They are not a size measured on a fleet.

## Practice

1. What does `PayEmpty` print, and what does 0 mean?

:::answer
0. The pay pool is exhausted, and no permit is left. A new pay call cannot steal a search permit. This is not a thread graph from a company. 0 is the lesson input in this file.
:::

2. How many permits does search still show, and why does a shared pool not give you that?

:::answer
4. `SearchLeft` prints its own number. In a shared pool the slow pay calls would take those 4 as well. Because of the wall, the search rights remain. Change 4 and the print changes. The separate pool does not.
:::

## Interview Q&A

:::qa
Why is a bulkhead different from a shared pool?
---
In a shared pool, pay and search ask for the same permits. When pay is slow it takes every thread into the wait, and search gets 0 even though search is fine. A bulkhead keeps two pools. In this lesson pay is 0 and search is 4. `PayEmpty` prints 0 and `SearchLeft` prints 4. The slow dependency stays in its own room. The other room keeps running.
:::

:::qa
What is the difference between a circuit breaker and a bulkhead?
---
A breaker stops the call after failures cross a threshold. In the open state you do not call the dependency at all. A bulkhead does not wait for a failure. It keeps the threads apart from the start, so one slow call cannot take a permit from the other pool. You want both. The programs in this chapter only print permits. They do not open a breaker. 0 and 4 are that permit story.
:::

:::qa
When pay has 0 permits, what does a new pay call do?
---
It does not take a permit from search. It can wait a short time in a bounded queue, or it can fail at once. Both decisions stay inside the pay wall. An unbounded queue is a hole, because the work grows in memory and the process can still fall over. This lesson does not print the queue. It prints 0, which means the pay right is gone, and the 4 on search is a separate decision.
:::

:::qa
Is 4 a production measurement?
---
No. 4 is the lesson input in this file. `SearchLeft` prints that number. If you change it to 10, the print is 10, and the point stays: pay cannot take that number. In an interview, say separate pools, the exhausted side is 0, and the healthy side still has permits. Do not claim that a company measured four threads. Change the number and the print changes.
:::
