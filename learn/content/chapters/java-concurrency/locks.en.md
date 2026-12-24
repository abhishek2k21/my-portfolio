---
title: "Locks"
slug: locks
section: java-concurrency
description: "ReentrantLock asks for lock and unlock. finally keeps the unlock from being skipped. The same thread unlocks once per lock."
tags: ["reentrant-lock", "unlock", "hold-count"]
code: java
template: concept
---

## Why it matters

A `synchronized` block automatically releases its monitor when execution leaves the block, even if an exception is thrown. A `ReentrantLock` does not release itself: you call `lock()`, and you must explicitly call `unlock()`, or every other waiting thread stays stuck forever. Interviewers ask why `unlock()` belongs in `finally`, how the hold count works, and what the fair flag does. Where you'll see this in a real job: one method calls another method that acquires the same lock, and a single forgotten `unlock()` stalls the entire request queue.

## Definition

A `ReentrantLock` is an explicit lock that you acquire with `lock()` and release with `unlock()`. In English, it is called an **explicit lock** because you manage both ends yourself. The same thread can acquire it multiple times: each `lock()` increments the hold count, and each `unlock()` decrements it until the count reaches zero and the lock becomes free for another thread. For example, two `lock()` calls followed by one `unlock()` drop the hold count from `2` to `1`, so the lock is still held.

## How it works

### lock, try, finally, unlock

The standard pattern is to call `lock.lock()`, update the shared state inside `try`, and call `lock.unlock()` inside `finally`. Putting `unlock()` in `finally` guarantees the lock is released even if the body throws an exception; without `finally`, a thrown exception leaves the lock held and the next `lock()` call hangs forever. `LockAdds` puts `finally` in both threads, joins both, and prints `100` followed by `false` from `isLocked()` to confirm no thread still holds the lock.

Only the thread that currently holds the lock may call `unlock()`; calling it from any other thread throws `IllegalMonitorStateException`. You also need one `unlock()` for every `lock()`—missing even one leaves the hold count at `1` and keeps other threads blocked.

An `unlock()` happens-before the next `lock()` on that same `ReentrantLock`, so writes made by the first thread are visible to the second thread as soon as `lock()` returns. Keeping the entire `+=` inside `try` ensures the read and write share one lock hold.

### Hold count and reentrancy

`getHoldCount()` returns how many times the current thread has locked this `ReentrantLock` (it does not report another thread's count). In `HoldCount`, `main` calls `lock()` twice so `getHoldCount()` prints `2`, then `1` after the first `unlock()`, and `0` after the second `unlock()`. Reentrancy lets a method that already holds a lock call another method that locks the same `ReentrantLock` without deadlocking on itself; each method simply pairs its own `lock()` with its own `unlock()`.

`isLocked()` checks whether *any* thread currently holds the lock, whereas `isHeldByCurrentThread()` checks only the calling thread. At the end of `LockAdds`, `isLocked()` returns `false` because both `finally` blocks have run.

### Fair, tryLock, and Condition

`new ReentrantLock()` creates an unfair lock by default, meaning a newly arriving thread can jump ahead of waiting threads if it happens to arrive right as the lock is released. Passing `true` (`new ReentrantLock(true)`) creates a fair lock that hands the lock to the longest-waiting thread first, though that extra ordering bookkeeping can reduce throughput. These examples keep the default unfair mode because the final sum does not depend on which thread enters first.

A plain `lock()` ignores interrupts while waiting, whereas `lockInterruptibly()` throws `InterruptedException` if the thread is interrupted. `tryLock()` does not block at all: it returns `true` if it grabbed the lock immediately, or `false` if another thread holds it so you can do other work instead. Because a `false` return from `tryLock()` depends on runtime timing, this chapter does not print that race.

Calling `newCondition()` creates a `Condition` object whose `await()` and `signal()` work like `wait()` and `notify()` (still requiring a flag and a `while` loop). These examples stick to `lock()` and `unlock()` so the output comes purely from lock ownership rather than signal timing.

| | synchronized | ReentrantLock |
| --- | --- | --- |
| What it is | A block's monitor, released at the end | A lock with `lock` and `unlock` |
| Syntax | `synchronized (obj) { }` | `lock.lock()` and `unlock` in `finally` |
| When to use | The whole critical section is one block | You need `tryLock`, a fair flag, or several conditions |
| Speed or memory | The JVM monitor | One lock object, plus a hold count |
| Common pitfall | Treating two objects as one lock | Forgetting `finally`, so the count stays at one |

Which one should you pick? Use `synchronized` when the block should always release. Use `ReentrantLock` when you need `tryLock` or separate conditions, and put one `unlock` in `finally` for each `lock`.

## Example

Two threads add `50` under one `ReentrantLock`. `unlock` is in `finally`. Guess both lines.

```java LockAdds.java run
import java.util.concurrent.locks.ReentrantLock;
public class LockAdds {
    static final ReentrantLock lock = new ReentrantLock();
    static int score = 0;
    public static void main(String[] args) throws Exception {
        // both adds unlock in finally, and the print is after both joins
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score);
        System.out.println(lock.isLocked());
    }
    static void add(int n) {
        lock.lock();
        try {
            score += n;
        } finally {
            lock.unlock();
        }
    }
}
```

**Expected output**

```output
100
false
```

The thread that returns from `lock()` first adds `50`. `finally` releases the lock. The other thread reads `50` and writes `100`. Both joins happen before the print. `isLocked()` is `false` because the hold count is zero. The total does not depend on which thread takes the lock first.

The same thread locks twice. Guess the three numbers.

```java HoldCount.java run
import java.util.concurrent.locks.ReentrantLock;
public class HoldCount {
    public static void main(String[] args) {
        // two locks on one thread need two unlocks before the count is 0
        ReentrantLock lock = new ReentrantLock();
        lock.lock();
        lock.lock();
        System.out.println(lock.getHoldCount());
        lock.unlock();
        System.out.println(lock.getHoldCount());
        lock.unlock();
        System.out.println(lock.getHoldCount());
    }
}
```

**Expected output**

```output
2
1
0
```

The first `lock` makes the count `1`. The second makes it `2`. The first `unlock` leaves `1`, so this same thread still holds the lock. The second `unlock` makes it `0`. One `unlock` does not clear two holds. Remove the second `unlock` and the next thread that calls `lock()` waits. That hang is not in this file.

Try it yourself. Remove the second `unlock` in `HoldCount`. What is the last `getHoldCount()`, and is the lock free?

:::answer
The last count is `1`. One `unlock` removes one of the two holds. The lock is free when the count is `0`. The next thread that calls `lock()` will wait. The sample keeps the second `unlock`, and that wait does not run here.
:::

## Common mistakes

- Leaving `unlock` outside `finally`. After an exception the lock stays held.
- Calling `lock` twice and `unlock` once. The count stays at `1`.
- Calling `unlock` from the other thread. That throws `IllegalMonitorStateException`.
- Treating a `false` from `tryLock` as the same on every run. It depends on whether the lock was free at that moment.
- Treating `getHoldCount` as the other thread's count. It is the current thread's number.

## Summary

- **Explicit unlock.** A `ReentrantLock` does not release at the end of a block. Write `unlock` in `finally`.
- **Hold count.** The same thread raises the count on each `lock`, and needs that many `unlock` calls.
- **Happens-before.** `unlock` happens before the next `lock`, so `LockAdds` prints `100`.
- **Free at the end.** After both joins, `isLocked()` is `false`.
- **Fair and tryLock.** The default is unfair. `tryLock` does not wait, and its `false` is not printed here.

The next chapter is Atomics. There one add is one step, and `volatile` does not make that step atomic.

## Practice

1. What are the two lines of `LockAdds`, and what does `false` mean?

:::answer
The first line is `100`. Both threads add `50` on one lock, and `main` prints after both joins. The second line is `false`. `isLocked()` is false when every thread's hold count is zero. Both `finally` blocks have already called `unlock`.
:::

2. Why does `HoldCount` print `2`, then `1`, then `0`?

:::answer
Two `lock` calls set the current thread's count to `2`. The first `unlock` makes it `1`, so the lock is still held by that thread. The second `unlock` makes it `0`. One `unlock` does not drop two holds at once.
:::

## Interview Q&A

:::qa
How is ReentrantLock different from synchronized?
---
`synchronized` releases the monitor at the end of the block, including on an exception. A `ReentrantLock` releases when you call `unlock`. The usual shape is `lock`, `try`, and `unlock` in `finally`. Without `finally`, an exception leaves the lock held, and the next thread keeps waiting.
:::

:::qa
What does the hold count say?
---
`getHoldCount()` counts the current thread's `lock` calls that have not been matched by `unlock`. Two `lock` calls make the count `2`. One `unlock` leaves it at `1`. The lock is free when the count is `0`. Another thread's count is not in this method.
:::

:::qa
Why can the same thread lock twice?
---
A method that holds the lock can call another method that takes the same lock. Without reentrancy that call would stick on its own wait. Each `lock` needs one `unlock`. The outer unlock comes after the inner unlock, once the nested call has returned.
:::

:::qa
What do a fair lock and tryLock do?
---
The default lock is unfair, so a thread can take the lock ahead of an older waiter. `new ReentrantLock(true)` gives the lock to the waiter that has waited longest. `tryLock` does not wait. `true` means the lock was taken. `false` means someone else holds it now. These samples do not print fairness or `tryLock`, because the total does not depend on them.
:::
