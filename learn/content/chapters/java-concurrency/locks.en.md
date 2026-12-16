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

A `synchronized` block releases the monitor when the block ends, including on an exception. A `ReentrantLock` does not release itself. You call `lock`, and you have to write `unlock`, or every later thread stops on that lock. An interviewer asks about `finally`, the hold count, and the fair flag. Where you'll see this in a real job, one method calls another method that takes the same lock, and one forgotten `unlock` stops the whole queue.

## Definition

A `ReentrantLock` is a lock you take with `lock` and release with `unlock`. In English it is an explicit lock. The same thread can take it again. Each `lock` raises the hold count, and each `unlock` lowers it. At zero the lock is free. Another thread stays inside `lock()` until then. Tiny example: two `lock` calls and one `unlock` move the count from `2` to `1`. One `unlock` does not clear it.

## How it works

### lock, try, finally, unlock

The usual shape is this. Call `lock.lock()`. Change the shared field in `try`. Call `unlock` in `finally`. `finally` is there so `unlock` still runs when the body throws. Without `finally`, an exception leaves the lock held. The next `lock()` never returns. This chapter does not run that hang. `LockAdds` gives both threads a `finally`, joins both, then prints `100` and `false` from `isLocked()`. `false` means no thread holds it.

`unlock` must come from the thread that holds the lock. An `unlock` from another thread throws `IllegalMonitorStateException`. You need one `unlock` for each `lock`. One missing `unlock` leaves the count at `1`. The lock is not free.

An unlock happens-before the next `lock` on that same lock. The first thread's write is visible to the second thread after `lock()` returns. That is the same order a monitor gives. The `+=` stays inside `try` so the read and the write share one hold.

### Hold count and reentrancy

`getHoldCount()` counts the holds of the current thread. It does not report another thread's count. `HoldCount` calls `lock` twice on `main`. The first print is `2`. After one `unlock` it is `1`. The second `unlock` leaves `0`. There is no second thread in that file, so there is no wait. The same thread can take the lock twice so a method that holds it can call another method that calls `lock` on the same `ReentrantLock`. Without reentrancy that call would stick on its own lock. The outer method unlocks once per lock it took, besides the inner unlock.

`isLocked()` reports a hold by any thread. `isHeldByCurrentThread()` reports only the caller. At the end of the sample `isLocked()` is false, because both `finally` blocks have run.

### Fair, tryLock, and Condition

`new ReentrantLock()` builds an unfair lock. Unfair means a thread can take the lock ahead of a thread that is already waiting, if it arrives as the lock is released. Pass `true` to the constructor and the lock is fair. A fair lock hands the lock to the oldest waiter first, and that bookkeeping can make it slower. These files keep the default. Fairness does not change the print here, because the total of the two adds does not depend on order.

`lock()` does not respond to an interrupt while it waits. `lockInterruptibly()` throws `InterruptedException` on an interrupt. `tryLock()` does not wait. `true` means the lock was taken. `false` means someone else holds it, and you can do other work. Between two threads, a `false` from `tryLock` can depend on the clock. This chapter does not print that race.

`newCondition()` returns a `Condition`. `await` sleeps and releases the lock, in the same way `wait` does. `signal` wakes, in the same way `notify` does. A flag and a `while` still belong there. These samples do not run a `Condition`. Their output comes from `lock` and `unlock`, not from waiting on a signal.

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
