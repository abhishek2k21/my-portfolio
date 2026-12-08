---
title: "Deadlock and livelock"
slug: deadlock-and-livelock
section: java-concurrency
description: "One lock order lets both adds finish at 100. A polite step-aside is not progress until someone stops yielding."
tags: ["deadlock","livelock","lock-order"]
code: java
---

## Why it matters

Deadlock is two people in a doorway, each holding the side the other wants, each waiting. Thread A holds lock first and waits for lock second. Thread B holds lock second and waits for lock first. Neither call returns. join on either thread would not return, and the build would time out. The cure is a lock order you choose and every thread obeys. SameLockOrder locks first, then second, on both threads, and prints 100. Livelock is different. The threads are not parked. Each keeps stepping aside because the other stepped aside. They burn time and the plate is never served. PoliteOnce is a one-thread picture of one aside, then a stop, then served. A real livelock has no stop unless you add one.

## Definition

Deadlock is a cycle of waits. Each thread holds a lock the next thread wants, and none of them can unlock because each is stuck inside the call that wants the next lock. The JDK does not invent an order for two objects you created. You do. A total order, such as always lock first before second, breaks the cycle because nobody holds the later lock while waiting for the earlier one. SameLockOrder uses that order in both threads. The adds are inside both monitors, then both threads join, and the print is 100. The file does not start a thread that locks second before first. That program would be the deadlock, and it would not finish. Livelock is progress that never arrives. The threads are runnable. Each responds to the other by backing off, so the shared step never happens. PoliteOnce records one aside and then clears the yield. The print is aside 1, then served. Starvation is a third story: a thread stays runnable, or waiting, and other threads keep taking the lock first. This chapter does not run a starvation schedule.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

Both threads lock first and then second, add 50, and main prints 100. The opposite order is not executed.

```java SameLockOrder.java run
// The build checks this run.
public class SameLockOrder {
    static final Object first = new Object();
    static final Object second = new Object();
    static int plates = 0;
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates);
    }
    static void add(int n) {
        synchronized (first) {
            synchronized (second) {
                plates += n;
            }
        }
    }
}
```

**Expected output**

```output
100
```

Both sides would step aside. The picture counts one aside, then stops yielding and prints served.

```java PoliteOnce.java run
// The build checks this run.
public class PoliteOnce {
    public static void main(String[] args) {
        boolean aYields = true;
        boolean bYields = true;
        int asides = 0;
        if (aYields && bYields) {
            asides += 1;
            aYields = false;
        }
        System.out.println("aside " + asides);
        System.out.println("served");
    }
}
```

**Expected output**

```output
aside 1
served
```

Pick the names first and second and refuse the other order in every method. Thread A and thread B both enter first, then second, add 50, and leave second before first. The nested unlock is the end of the synchronized blocks. main sees 100 after both joins. If one thread had nested them the other way, that thread could hold second while the other held first, and both joins would sit there. PoliteOnce is not two threads. It is the story with the hang removed. asides becomes 1, aYields becomes false, and the next line is served. Leaving aYields true forever would be the livelock. The file does not do that, because the lesson has to end.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Lock order: both threads acquire first, then second, add 50 each, release, join, print 100. The forbidden schedule, not run, is one thread in second waiting for first and the other in first waiting for second. Polite picture: both would yield, count one aside, stop yielding, print served.

## Common mistakes

- Running the opposite lock order in CI. The joins never return and the build fails.
- Assuming the JDK orders two of your objects. You choose the order.
- Calling livelock a deadlock. Deadlock waits. Livelock keeps moving and does not finish.
- A polite retry with no bound. Without a stop, the aside can repeat forever.

## Summary

- Deadlock is a cycle: each thread holds a lock the next thread wants.
- A single lock order, first then second, breaks that cycle. The sample prints 100.
- The opposite order is described and not executed, because it would not finish.
- Livelock is motion without progress. PoliteOnce counts one aside and then serves.
- Starvation is a thread that keeps losing the lock to others. This chapter does not schedule it.

## Practice

1. What does SameLockOrder print, and which lock is acquired first?

:::answer
It prints 100. Both threads acquire first and only then second. Each adds 50 inside both locks.
:::

2. Why is the opposite order absent from the file?

:::answer
That order can deadlock. join would not return, and the build would fail the run. The prose names it so you can still recognize it.
:::

3. What do the two lines of PoliteOnce mean?

:::answer
aside 1 is one polite yield. served is the stop. A livelock is the yield with no served line.
:::

## Interview Q&A

:::qa
How do you recognize a deadlock?
---
Threads are stuck in lock calls, each holding a lock another one needs. Nothing is spinning. The stack would show them waiting on each other's monitors.
:::

:::qa
How do you recognize a livelock?
---
Threads stay runnable and keep changing course because of each other. CPU is used. The plate is never taken. There is no monitor wait cycle.
:::

:::qa
What lock order does the sample use?
---
first, then second, in every thread. Nested synchronized blocks leave in reverse, which is the normal end of the blocks, and the acquire order is what matters.
:::

:::qa
Who assigns the order of two new objects?
---
You do. The identity of the objects does not come with a locking sequence. Write the order down and use it in every method that needs both.
:::

:::qa
What is starvation?
---
A thread that is ready, or waiting, and other threads keep acquiring the lock ahead of it. Fair locks change the policy. This chapter's sample does not demonstrate a starved thread.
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
