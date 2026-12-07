---
title: "Atomics"
slug: atomics
section: java-concurrency
description: "addAndGet of 50 and 50 prints 100. A compareAndSet that expects 0 fails once the value is 100."
tags: ["atomic","compare-and-set","volatile"]
code: java
---

## Why it matters

A lock around one add is correct and sometimes heavier than the hardware step you needed. AtomicInteger.addAndGet does the read, the add, and the write as one atomic update. Two threads can call it and the counter ends at 100 without a synchronized block in your code. volatile is the neighbor people confuse with this. A volatile write happens-before a later volatile read of that same variable, so a flag can publish a value. volatile does not make a compound increment atomic. volatile plates++ can still lose an update. compareAndSet is the tool when the new value depends on the old one and you must notice that someone else changed it.

## Definition

AtomicInteger keeps an int and updates it with compare-and-set. addAndGet(50) loops inside the JDK until it replaces the observed value with that value plus 50. If two threads both observe 0, only one swap succeeds. The other observes 50 and swaps in 100. AtomicAdds joins both threads and prints 100. compareAndSet(expect, update) returns true only when the current value equals expect, and then it stores update. CasPlates starts at 0. The first call expects 0 and stores 100, so it prints true. The second call still expects 0, the value is 100, so it prints false and the value stays 100. A failed compareAndSet does not write. Two separate atomic fields are not one atomic story. Updating price and then quantity can still be seen halfway. volatile is for a single read or a single write. It publishes that write to a later read. It is not a substitute for addAndGet.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

Two threads call addAndGet(50) on one AtomicInteger. main joins them and prints the value.

```java AtomicAdds.java run
// The build checks this run.
import java.util.concurrent.atomic.AtomicInteger;
public class AtomicAdds {
    public static void main(String[] args) throws Exception {
        AtomicInteger plates = new AtomicInteger(0);
        Thread a = new Thread(() -> plates.addAndGet(50));
        Thread b = new Thread(() -> plates.addAndGet(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates.get());
    }
}
```

**Expected output**

```output
100
```

compareAndSet(0, 100) succeeds. compareAndSet(0, 50) fails because the value is already 100.

```java CasPlates.java run
// The build checks this run.
import java.util.concurrent.atomic.AtomicInteger;
public class CasPlates {
    public static void main(String[] args) {
        AtomicInteger plates = new AtomicInteger(0);
        System.out.println(plates.compareAndSet(0, 100));
        System.out.println(plates.compareAndSet(0, 50));
        System.out.println(plates.get());
    }
}
```

**Expected output**

```output
true
false
100
```

AtomicAdds can schedule the threads in either order. The atomic update is why the print does not depend on that order. One add moves 0 to 50. The other moves 50 to 100. join makes the print late enough to see both. CasPlates is single-threaded on purpose. true means the expect matched. false means someone, here the previous line, already changed the 0. The third line is 100, not 50, because the failed call did not store 50. If you needed to retry, you would read the new value and call compareAndSet again. The file shows the failure instead of hiding it in a loop.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Adds: start 0, first successful addAndGet stores 50, second stores 100, print 100. Compare-and-set: expect 0 and store 100, print true. Expect 0 again, observe 100, print false. Print the value, which is still 100. The false line is the missed expect, and the last line shows the stored int did not become 50.

## Common mistakes

- Using volatile++ and calling it atomic. The increment is still a read and a write.
- Ignoring a false compareAndSet. The value changed, and your update did not land.
- Updating two AtomicIntegers and calling the pair one atomic action.
- Skipping join after addAndGet and printing from the caller too early.

## Summary

- addAndGet replaces the int in one atomic step. Two adds of 50 print 100.
- Only one compare-and-set wins when both threads observed the same old value.
- compareAndSet returns false and does not write when the expect is stale.
- volatile orders one write with a later read. It does not make ++ atomic.
- Two atomic fields are still two updates. A reader can see the first alone.

## Practice

1. What does AtomicAdds print?

:::answer
100. Each addAndGet(50) lands, and main prints after both joins.
:::

2. What are the three lines from CasPlates?

:::answer
true, false, and 100. The first expect matches 0. The second expect of 0 does not match 100, so 50 is not stored.
:::

3. Why is volatile plates++ still a race?

:::answer
The volatile rule covers one read or one write. ++ reads, adds, and writes. Another thread can slip between the read and the write.
:::

## Interview Q&A

:::qa
What does addAndGet do if two threads see the same value?
---
One compare-and-set succeeds. The other retries, sees the new value, and adds 50 to that. The sample ends at 100 rather than 50.
:::

:::qa
What does a false compareAndSet mean?
---
The current value was not the expected value, so the method did not store the update. CasPlates leaves the int at 100.
:::

:::qa
What does volatile guarantee?
---
A write to a volatile variable happens-before every later read of that same variable. It does not glue a read and a later write into one atomic update.
:::

:::qa
Can two atomic updates be seen separately?
---
Yes. Each AtomicInteger is atomic by itself. A reader can observe the new price and the old quantity if you wrote them as two calls.
:::

:::qa
Why does AtomicAdds join?
---
The atomic update makes the arithmetic safe. join makes the print happen after both updates. Without join the caller could print 0 or 50.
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
