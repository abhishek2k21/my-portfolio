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

When two threads acquire two locks in opposite orders, they can end up waiting on each other forever so `join()` never returns. A build would hang on that code, which is why the reversed order is explained here rather than executed. Interviewers ask you to name the cycle, explain lock ordering, and contrast deadlock with livelock. Where you'll see this in a real job: two services lock pairs of accounts during transfers, so every request must acquire account locks in one consistent order to keep the queue from freezing permanently.

## Definition

A **deadlock** is a cycle of waits where each thread holds a lock the next thread needs, and no `unlock` can run because each thread is blocked waiting for the next lock—in English, a **circular wait**. Enforcing one fixed acquisition order—always locking `first` before `second`—breaks that cycle because no thread ever waits on an earlier lock while holding a later one. For example, when both threads follow that order and each adds `50`, `main` prints `100` after both `join()` calls.

## How it works

### The circle appears when the order is reversed

Suppose Thread A holds `first` and waits for `second`, while Thread B holds `second` and waits for `first`. Because both are stuck inside their outer `synchronized` blocks, neither thread can finish and release its first lock, and `join()` waits forever. The JDK does not automatically impose an order on two objects you created with `new`—you must define that order and follow it everywhere. In `SameLockOrder`, both threads lock `first` and then `second`: if one thread already holds `first`, the other waits on `first` until the first thread acquires `second`, adds `50`, exits both blocks, and releases both locks.

The reversed nesting (`second` outside `first`) is intentionally omitted from the runnable code because it would deadlock and hang the build.

### Four conditions, one practical break

Four conditions must all hold for a deadlock to occur: **mutual exclusion** (one thread holds a lock at a time), **hold and wait** (a thread holds one lock while waiting for another), **no preemption** (no outside thread can forcibly take the lock away), and **circular wait** (each thread waits for a lock held by the next). Taking locks in a single global order breaks circular wait because no thread ever holds a later lock while waiting for an earlier one. Using `tryLock()` can break hold-and-wait by releasing the first lock if the second is unavailable—though if two threads keep backing off and retrying in sync, that turns into a livelock (not run here because its termination depends on timing).

Nested `synchronized` blocks always release in reverse order when exiting: `second` is released first, then `first`, and both threads follow that same exit order. Reentrancy does not create a deadlock here because the same thread can re-acquire `first`; a deadlock cycle requires at least two threads.

### Livelock keeps moving and does not move forward

In a **livelock**, threads are not parked or blocked—they keep running and stepping aside in response to each other, keeping the CPU core busy while the shared work never progresses. `PoliteOnce` models this on a single thread: both yield flags start `true`, one step aside is counted, `aYields` is flipped to `false`, and execution reaches `done`. If `aYields` stayed `true` inside a loop, the aside count would climb forever and `done` would never print.

**Starvation** is a third failure mode, where a thread stays runnable or waiting while other threads repeatedly grab the lock ahead of it; a fair `ReentrantLock` helps reduce starvation. Put simply: deadlock is waiting forever, livelock is motion without progress, and starvation is one thread being left behind while others move forward.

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
