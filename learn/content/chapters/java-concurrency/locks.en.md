---
title: "Locks"
slug: locks
section: java-concurrency
description: "ReentrantLock needs lock and unlock. The same thread must unlock once per lock."
tags: ["reentrant-lock","unlock","hold-count"]
code: java
---

## Why it matters

synchronized releases the monitor when the block ends, including when the block throws. ReentrantLock does not. You call lock, and you must call unlock, or every later thread waits. The usual shape is lock, try, and unlock in finally. The lock is also reentrant. A method that locks can call another method that locks the same ReentrantLock on the same thread. The hold count goes up, and it must come back down. This chapter prints 100 from two locked adds, then prints the hold count 2, 1, 0 so the second unlock is visible.

## Definition

new ReentrantLock() builds an unfair lock. Unfair means a barging thread may acquire the lock even if another thread has been waiting. The constructor argument true asks for a fair lock, which favors the longest waiter under contention. Fairness is not the default, and these files use the default. lock() waits until the lock is free, and it is not interruptible while it waits. lockInterruptibly() is the form that can be interrupted. A sample that blocks forever on lock would hang the build, so LockAdds only locks when it can finish, and both threads unlock in finally. After both joins the lock is not held, so isLocked() prints false. getHoldCount() counts holds by the current thread. HoldCount locks twice on main, prints 2, unlocks once, prints 1, unlocks again, and prints 0. One unlock does not clear a hold count of 2. tryLock() returns immediately instead of waiting. It is the tool when you would rather skip the work than block. It is not in these two files.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

Two threads add 50 under one ReentrantLock. unlock is in finally. The lines are 100 and false.

```java LockAdds.java run
// The build checks this run.
import java.util.concurrent.locks.ReentrantLock;
public class LockAdds {
    static final ReentrantLock lock = new ReentrantLock();
    static int plates = 0;
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates);
        System.out.println(lock.isLocked());
    }
    static void add(int n) {
        lock.lock();
        try {
            plates += n;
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

The same thread locks twice. The hold count prints 2, then 1, then 0.

```java HoldCount.java run
// The build checks this run.
import java.util.concurrent.locks.ReentrantLock;
public class HoldCount {
    public static void main(String[] args) {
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

LockAdds starts at 0. Whichever thread acquires the lock adds 50 and unlocks in finally, even if the add were to throw. The other thread then adds 50. main joins both and prints 100, then prints false because nobody holds the lock. HoldCount never starts a second thread. main locks, locks again, and the count is 2. The first unlock leaves the count at 1, so the same thread still holds the lock. The second unlock leaves 0. If you deleted the second unlock, the count would stay 1 and a later thread that called lock() would wait. That hang is not in the file.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Two adds: 0, then 50, then 100, then isLocked is false. Hold count: lock, lock, print 2, unlock, print 1, unlock, print 0. The false on the second line of LockAdds is not a failed add. It is the lock standing open after both finally blocks.

## Common mistakes

- Calling lock and leaving unlock off the finally path.
- Unlocking once after locking twice. The hold count is still 1.
- Assuming new ReentrantLock() is fair. Fairness is the true argument, and it is not the default.
- Using a blocking lock() in a sample that may never be released. The build would wait with it.

## Summary

- ReentrantLock stays held until unlock. Put unlock in finally.
- The no-argument constructor is unfair. Fairness is an explicit true.
- lock waits and does not respond to interrupt. lockInterruptibly does.
- The same thread may lock twice. HoldCount prints 2, then 1, then 0.
- LockAdds prints 100 and then false, because both threads unlocked.

## Practice

1. What are the two lines from LockAdds?

:::answer
100 and false. The adds total 100. isLocked() is false after both finally blocks unlock.
:::

2. What does HoldCount print after the first unlock?

:::answer
1. Two locks and one unlock leave one hold. The second unlock is what prints 0.
:::

3. Is a new ReentrantLock fair?

:::answer
No. The no-argument constructor does not guarantee an order among waiters. Pass true only when you want the fair policy.
:::

## Interview Q&A

:::qa
How is ReentrantLock different from synchronized on the way out?
---
synchronized releases the monitor when the block exits, including on an exception. ReentrantLock releases only when you call unlock. finally is how you match that promise.
:::

:::qa
What does getHoldCount count?
---
Holds by the current thread, not holds by every thread. After two locks on main the count is 2. A different thread would see its own count.
:::

:::qa
What does isLocked mean in the sample?
---
It is true when any thread holds the lock. LockAdds prints false because both threads have unlocked before the print.
:::

:::qa
What is barging?
---
An unfair lock may grant the lock to a thread that just arrived, ahead of a thread that already waits. That is the default ReentrantLock policy.
:::

:::qa
When would you choose tryLock?
---
When waiting is worse than skipping. tryLock returns false immediately if the lock is held. The adds in this chapter need the lock, so they call lock and unlock.
:::

## Problems

Read these next. They are the Java 21 pages for Thread, wait, happens-before, locks, atomics, pools, concurrent maps, and virtual threads.

1. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
2. [Object.wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
3. [Happens-before](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
4. [ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)
5. [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
6. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
7. [ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html)
8. [Virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)
