---
title: "Deadlock and livelock"
slug: deadlock-and-livelock
section: java-concurrency
description: "Deadlock is a circle of waits. One lock order breaks it. In livelock the threads keep moving and the work does not move forward."
tags: ["deadlock", "livelock", "lock-order"]
code: java
template: concept
---

## Why it matters

When two locks are taken in opposite orders, both threads wait for each other and `join` never returns. A build sticks on that program, so the opposite order does not run here. An interviewer asks for the circle, the lock order, and the difference from livelock. Where you'll see this in a real job, two services lock each other's accounts, and every request takes the locks in one order so the queue does not stop for good.

## Definition

A deadlock is a circle of waits. Each thread holds the lock the next thread wants, and no `unlock` runs because each one is stuck inside the call that wants the next lock. In English this circle is a circular wait. One fixed order, always `first` then `second`, breaks the circle. No thread waits for an earlier lock while holding a later one. Tiny sample: both threads use that order, add `50` twice, and the line after `join` is `100`.

## How it works

### The circle appears when the order is reversed

Thread A holds `first` and waits for `second`. Thread B holds `second` and waits for `first`. Both are inside `synchronized`. The outer block never ends, so the first lock is never released. `join` keeps waiting on both. The JDK does not invent an order for the two objects you created with `new`. You choose the order, and every method follows it. `SameLockOrder` locks `first` and then `second` from both threads. If one thread already took `first`, the other waits on `first`. The first thread also takes `second`, adds `50`, the blocks end, the locks release, and the other thread enters. Both joins happen before the print. The total is `100`.

The reversed nest, `first` inside `second` in one place, is not in this file. That program would deadlock and would not finish. The lesson keeps it in words. It does not run it.

### Four conditions, one practical break

Three more conditions sit with the circle. Mutual exclusion: one thread at a time holds the lock. Hold and wait: a thread holds one lock and waits for another. No preemption: nobody outside can take its lock away. Circular wait: each thread wants the next thread's resource. When all four hold, a deadlock is possible. Lock order breaks circular wait, because no thread waits for an earlier lock while holding a later one. `tryLock` can break hold-and-wait: if the second lock is not available, release the first. If both threads keep releasing, that can become a livelock. This chapter does not run that `tryLock` loop, because its end can depend on a clock.

Nested `synchronized` releases in reverse at the end. `second` is released first, then `first`. Both threads do that release from the same order too. Reentrancy does not build the circle here. The same thread can take `first` again. The circle belongs to two threads.

### Livelock keeps moving and does not move forward

In livelock the threads are not parked. Each one steps aside because the other stepped aside. The core stays busy and the shared step never happens. `PoliteOnce` is a picture on one thread. Both flags start true, one aside is counted, `aYields` becomes false, and the next line is `done`. If `aYields` stayed true and this check kept repeating, the aside count would grow and `done` would never arrive. The file does not loop. The lesson has to finish.

Starvation is a third story. A thread stays runnable or waiting, and other threads keep taking the lock first. A fair `ReentrantLock` reduces that hunger. This chapter does not run that schedule. Deadlock is waiting. Livelock is motion without progress. Starvation is one thread left behind while the others move.

| | Deadlock | Livelock |
| --- | --- | --- |
| What it is | A circle of waits, and no unlock runs | Threads keep stepping aside, and the step never happens |
| Syntax | A reversed `synchronized` nest | Both flags yield forever |
| When to use | Do not run it, keep one order | Step aside once, then stop |
| Speed or memory | Threads are parked, and `join` does not return | The core stays busy, and the work does not finish |
| Common pitfall | Leaving the order of two objects to the JDK | A polite retry with no stop |

Which one should you pick? When there are two locks, every thread takes `first`, then `second`. When you step aside, do it once and set the flag false, so `done` can arrive.

## Example

Both threads lock `first` and then `second`, add `50`, and `main` prints. Guess the line. The reversed order does not run.

```java SameLockOrder.java run
public class SameLockOrder {
    static final Object first = new Object();
    static final Object second = new Object();
    static int score = 0;
    public static void main(String[] args) throws Exception {
        // both threads lock first, then second, so the adds can finish
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score);
    }
    static void add(int n) {
        synchronized (first) {
            synchronized (second) {
                score += n;
            }
        }
    }
}
```

**Expected output**

```output
100
```

The thread that takes `first` first also takes `second`, adds `50`, and leaves both blocks. The other thread then takes `first`. No thread waits for `first` while holding `second`. After both joins, `100` is visible. The reversed nest is not written in this method.

The picture counts one aside, stops the yield, and prints `done`. Guess both lines.

```java PoliteOnce.java run
public class PoliteOnce {
    public static void main(String[] args) {
        // one step aside, then stop yielding so the work can finish
        boolean aYields = true;
        boolean bYields = true;
        int asides = 0;
        if (aYields && bYields) {
            asides += 1;
            aYields = false;
        }
        System.out.println("aside " + asides);
        System.out.println("done");
    }
}
```

**Expected output**

```output
aside 1
done
```

`asides` becomes `1` and `aYields` becomes false. The next line is `done`. These are not two threads. This is the story with the repeating yield removed. Leaving the flags true and adding a loop would be a livelock. The file does not run that.

Try it yourself. One copy of `add` locks `first` inside `second`, and the other copy keeps the original order. What happens to `join`?

:::answer
That can deadlock. One thread holds `second` and waits for `first`, and the other holds `first` and waits for `second`. Neither `join` returns. That is why the sample keeps one order for both threads and does not run the reversed nest.
:::

## Common mistakes

- Running the reversed lock order in a test. `join` does not return and the run sticks.
- Assuming the JDK will order the two objects you created. You write the order.
- Calling livelock a deadlock. Deadlock parks. Livelock keeps running and does not finish.
- A polite retry with no bound. If the flag stays true, the aside does not stop.
- Fixing the order in only one thread. If the other method nests the locks the other way, the circle can come back.

## Summary

- **Circle.** In a deadlock each thread holds the lock the next one wants, and unlock does not run.
- **One order.** `SameLockOrder` locks `first` and then `second`, so it prints `100`.
- **Do not run it.** The reversed nest is not executed in this chapter, because `join` would not come back.
- **Livelock.** The threads keep stepping aside and the shared step never happens. `PoliteOnce` prints `done` after one aside.
- **Starvation.** One thread stays behind while others keep taking the lock. That schedule does not run here.

The next chapter is Virtual threads and CompletableFuture. There a cheap worker is for blocking work, and a future connects to the next calculation.

## Practice

1. Why does `SameLockOrder` print `100`, and why is the reversed order not in the file?

:::answer
Both threads lock `first`, then `second`, and add `50`. Nobody waits for `first` while holding `second`, so the circle does not form. Both joins happen before the print. The reversed nest can deadlock, so it does not run.
:::

2. Why does `PoliteOnce` print `done` after `aside 1`?

:::answer
Both flags start true, so one aside is counted and `aYields` becomes false. The next line is `done`. There is no loop. If the flags stayed true and the check repeated, `done` would not arrive. That livelock does not run here.
:::

## Interview Q&A

:::qa
What is a deadlock?
---
It is a circle of waits. Each thread holds the lock the next thread wants, and unlock is stuck inside the call that asks for the next lock. `join` does not return. The JDK does not order the two objects you created. You choose one order and every thread follows it.
:::

:::qa
How does lock order break the circle?
---
Every thread locks `first`, then `second`. No thread waits for an earlier lock while holding a later one. `SameLockOrder` does this, both adds reach `100`, and both joins happen before the print. The reversed nest does not run in this file.
:::

:::qa
How is livelock different from deadlock?
---
In a deadlock the threads are parked and waiting. In a livelock the threads keep running, each one steps aside because of the other, and the shared step never happens. `PoliteOnce` counts one aside, sets the flag false, and prints `done`. A loop that yields forever does not run here.
:::

:::qa
Why can tryLock remove a deadlock and still create a livelock?
---
`tryLock` can release the first lock when the second is not available, so hold-and-wait breaks. If both threads keep releasing and trying again, the work does not move forward. That is a livelock. The sample in this chapter keeps a fixed order and does not run that retry loop.
:::
