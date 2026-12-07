---
title: "Race and synchronized"
slug: race-and-synchronized
section: java-concurrency
description: "Two reads of 0 can both write 50. The same lock makes the two adds print 100."
tags: ["race","synchronized","happens-before"]
code: java
---

## Why it matters

Two cooks read a slip that says 0. Each adds 50 in their head and writes 50. The slip ends at 50, and one cook's work vanished. That is a lost update. The program does not throw. A green test can hide it, because a lucky schedule still prints 100. synchronized is the door on that slip. One thread holds the lock, does the read and the write, and releases the lock. The other thread waits. The counter then moves from 0 to 50 to 100. This chapter shows the lost update as a fixed trace, then the locked adds that print 100.

## Definition

plates += 50 is three steps: read the int, add 50, write the int back. If two threads do those steps on the same field with no happens-before between them, both can read 0 and both can write 50. LostUpdateSim performs that interleaving on purpose, on one thread, so the output is 50 every time. A real race is the same steps on two threads, and one run can still print 100. One lucky 100 is not a proof. synchronized (lock) means the running thread acquires that object's monitor. Another thread that synchronizes on the same object waits. An unlock on a monitor happens-before every later lock on that same monitor. The lock is the object's identity. A different object is a different lock, and two different locks do not exclude each other. The same thread may enter a monitor it already holds. That is reentrancy. LockedAdds uses one lock for both adds, then joins, and prints 100.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

Both reads capture 0. The second write stores 50. The first write of 50 is gone. This file does the interleaving on one thread so the lost update is stable.

```java LostUpdateSim.java run
// The build checks this run.
public class LostUpdateSim {
    public static void main(String[] args) {
        int plates = 0;
        int readA = plates;
        int readB = plates;
        plates = readA + 50;
        plates = readB + 50;
        System.out.println(plates);
    }
}
```

**Expected output**

```output
50
```

Both threads add 50 inside synchronized on one lock, then main joins them.

```java LockedAdds.java run
// The build checks this run.
public class LockedAdds {
    static int plates = 0;
    static final Object lock = new Object();
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> { synchronized (lock) { plates += 50; } });
        Thread b = new Thread(() -> { synchronized (lock) { plates += 50; } });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates);
    }
}
```

**Expected output**

```output
100
```

Walk the lost update with numbers. plates is 0. readA stores 0. readB stores 0. The first assignment writes 0 + 50. The second assignment writes 0 + 50 again. The printed value is 50, and the expected 100 never existed in this trace. Now walk the lock. Thread A or thread B acquires lock first. It adds 50. It releases the lock. The other thread acquires the same lock and adds 50. main joins both, so the print sees 100. The print is outside the lock and is still safe here because it is after both joins. A read that did not share the lock and did not join could still be a race.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Lost update: start at 0, both readers keep 0, both writers store 50, print 50. Locked adds: start at 0, the first thread to enter the monitor writes 50, the second writes 100, both joins return, print 100. The monitor in the second file is the one object named lock. A second object would be a second door, and the lost update could return.

## Common mistakes

- Treating one run that printed 100 as proof that the race is gone.
- Synchronizing on two different objects and expecting one door.
- Leaving the read outside the block and only locking the write.
- Calling synchronized a join. The lock excludes. join waits for termination.

## Summary

- plates += 50 is a read, an add, and a write. Two threads can both read 0.
- The fixed trace prints 50. A lucky real race can still print 100.
- synchronized acquires one object's monitor. A different object is a different lock.
- Unlock happens-before a later lock on that same monitor.
- LockedAdds prints 100 because both adds use one lock and main joins both threads.

## Practice

1. What does LostUpdateSim print, and which write survives?

:::answer
It prints 50. Both reads saw 0, so the second write stores 50 and the first write of 50 is replaced.
:::

2. What does LockedAdds print?

:::answer
It prints 100. Each thread adds 50 while holding the same lock, and main prints after both joins.
:::

3. Why is a different lock object not enough?

:::answer
Exclusion is per object. Two threads that synchronize on two objects can still both read 0 and both write 50.
:::

## Interview Q&A

:::qa
What is a lost update?
---
Both threads read the old value and both write a new value computed from that old value. One write replaces the other. The counter can stay at 50 when the story expected 100.
:::

:::qa
Why does the lost-update file use one thread?
---
So the interleaving is the lesson, not a schedule. The output is 50 on every run. A real race would sometimes print 100, and the build could not check a single fence.
:::

:::qa
What does synchronized actually lock?
---
It locks the monitor of one object. The variable's type is not the lock. Two instances mean two monitors.
:::

:::qa
What is the happens-before for a monitor?
---
An unlock happens-before every subsequent lock of that same monitor. Actions inside the first block are visible to the thread that later enters the same block.
:::

:::qa
Is synchronized reentrant?
---
Yes. The thread that holds the monitor can enter it again. A different thread cannot enter until the hold count returns to zero.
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
