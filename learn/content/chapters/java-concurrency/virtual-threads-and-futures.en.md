---
title: "Virtual threads and CompletableFuture"
slug: virtual-threads-and-futures
section: java-concurrency
description: "A virtual thread prints true and returns 100. A future adds 40 and 60, and join prints 100."
tags: ["virtual-thread","completable-future","carrier"]
code: java
---

## Why it matters

A platform thread is a wrapper around an operating-system thread. You cannot afford one of those per blocked request. A virtual thread is still a java.lang.Thread, scheduled by the JVM onto a carrier platform thread. Blocking IO can unmount the virtual thread so the carrier runs something else. That is the reason to use them for waits, not for a tight CPU loop. CompletableFuture is a different tool. It is a pipeline: a value arrives, a function runs, join waits. Forgetting join prints nothing useful and lets the caller race the stage. This last chapter runs both tools, then answers the questions the earlier chapters opened.

## Definition

The Java 21 virtual-thread page says a platform thread runs on its OS thread, and a virtual thread is mounted on a carrier platform thread. After some code, the virtual thread can unmount, usually on blocking IO, and the carrier is free. In Java 21 a virtual thread is pinned to its carrier when it runs inside synchronized or in a native method or a foreign function. Pinning does not make the program incorrect. It can limit how many virtual threads make progress, because the carrier cannot unmount. A long blocking call inside synchronized is the case to shorten or to move onto a ReentrantLock, which does not pin in that way. VirtualPlate uses newVirtualThreadPerTaskExecutor. The task prints Thread.currentThread().isVirtual(), which is true, and returns 100. future.get prints 100. try-with-resources calls close, which shuts the executor down and waits. CompletableFuture.supplyAsync without an executor uses the common pool. thenApply receives 40 and returns 100. join waits and throws CompletionException, unchecked, if the stage failed. get throws the checked ExecutionException instead. The sample joins, so the print is after the addition. Passing a virtual-thread executor to supplyAsync is allowed. This file uses the default pool so the two ideas stay in two programs.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

The task runs on a virtual thread, prints true, and returns 100. get prints that 100. close waits for the executor.

```java VirtualPlate.java run
// The build checks this run.
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class VirtualPlate {
    public static void main(String[] args) throws Exception {
        try (ExecutorService exec = Executors.newVirtualThreadPerTaskExecutor()) {
            Future<Integer> future = exec.submit(() -> {
                System.out.println(Thread.currentThread().isVirtual());
                return 40 + 60;
            });
            System.out.println(future.get());
        }
    }
}
```

**Expected output**

```output
true
100
```

supplyAsync returns 40. thenApply adds 60. join waits and the print is 100.

```java NextPlate.java run
// The build checks this run.
import java.util.concurrent.CompletableFuture;
public class NextPlate {
    public static void main(String[] args) {
        int plates = CompletableFuture.supplyAsync(() -> 40)
            .thenApply(n -> n + 60)
            .join();
        System.out.println(plates);
    }
}
```

**Expected output**

```output
100
```

VirtualPlate's task cannot print true on main. isVirtual is true only for the worker the executor started. get on main waits for that return, so the second line is 100 and it cannot appear before true. close then waits for the executor to terminate. NextPlate has no printed true. The common pool runs the supplier and the function, join blocks main, and main prints 100. If you removed join, main could finish the method before the function ran, and the process might exit with no line, because common-pool threads are daemons. The sample keeps join. A virtual thread does not replace happens-before. start, join, unlock, and volatile still mean what the earlier chapters said. Pinning does not cancel a lock. It only sticks a carrier under a virtual thread for the length of the pin.



## Dry run

Virtual task: the carrier runs the lambda, isVirtual prints true, the lambda returns 100, get prints 100, close returns. Future: supplier returns 40, thenApply adds 60, join returns 100, main prints 100. Neither file prints 40. The 40 is an input to the next step, not a line.

## Common mistakes

- Using virtual threads to speed a CPU loop. They help when the work blocks.
- Leaving a long block inside synchronized on a virtual thread. In Java 21 that pins the carrier.
- Reading pinning as a wrong answer. The page says the program can still be correct.
- Dropping join or get. The caller then races the stage, and a daemon pool may exit first.

## Summary

- A platform thread wraps an OS thread. A virtual thread mounts on a carrier.
- Java 21 pins a virtual thread inside synchronized and in native code. Pinning is a scalability limit.
- VirtualPlate prints true and then 100. close shuts the executor down and waits.
- supplyAsync, thenApply, and join print 100. join waits. Without it the caller races the stage.
- Virtual threads do not replace join, locks, or volatile. Those rules still hold.

## Practice

1. What does VirtualPlate print, and why is the first line true?

:::answer
true, then 100. The task calls isVirtual on the thread the virtual-thread executor started. get prints the returned 100.
:::

2. What does NextPlate print, and which call waits?

:::answer
100. join waits for thenApply to add 60 to 40. The 40 is not its own output line.
:::

3. Does pinning make the locked program wrong?

:::answer
No. The Java 21 page says pinning does not make an application incorrect. It can stop a carrier from running another virtual thread until the pin ends.
:::

## Interview Q&A

:::qa
What is a platform thread?
---
A platform thread is a java.lang.Thread implemented as a thin wrapper around an operating-system thread. It runs Java code on that OS thread.
:::

:::qa
What is a virtual thread?
---
A virtual thread is also a java.lang.Thread. The JVM mounts it on a carrier platform thread and can unmount it, usually when it blocks on IO.
:::

:::qa
When does Java 21 pin a virtual thread?
---
It pins the virtual thread to its carrier inside a synchronized block or method, and inside a native method or a foreign function. Pinning does not make the program incorrect.
:::

:::qa
What does VirtualPlate print?
---
The task prints true because isVirtual is true on that worker. get then prints 100, which is 40 plus 60.
:::

:::qa
What does close do on an ExecutorService?
---
try-with-resources calls close. close shuts the executor down and waits for submitted tasks. The sample also calls get before the block ends.
:::

:::qa
What does CompletableFuture.join wait for?
---
It waits for the stage to complete and returns the value. NextPlate's stage is 40, then 60 added, so join's caller prints 100.
:::

:::qa
How is join different from Future.get?
---
join throws the unchecked CompletionException if the stage failed. get throws the checked ExecutionException. Both wait.
:::

:::qa
Why does the future sample call join?
---
Without join the caller can continue while the stage is still running. Common-pool threads are daemons, so the process can exit before the print.
:::

:::qa
Does a virtual thread replace a lock?
---
No. Mutual exclusion and happens-before still come from synchronized, from ReentrantLock, from volatile, and from join. A virtual thread is a scheduler choice.
:::

:::qa
Where does a static field live?
---
On the heap shared by every thread in the process, including virtual threads. A local still lives on the stack of the thread that is running that method.
:::

:::qa
What does start do that run does not?
---
start schedules the task on a new thread. run calls the task on the caller. StartVersusRun prints task main and then task Thread-0 for that reason.
:::

:::qa
Why did the lost update print 50?
---
Both reads captured 0, so both writes stored 50. The second write replaced the first. A lock around the whole add is what lets LockedAdds print 100.
:::

:::qa
Why is the wait condition a loop?
---
wait can return without notify. The loop tests the flag again. A flag also saves a notify that happened before wait, which would otherwise be lost.
:::

:::qa
What does a false compareAndSet mean?
---
The value was not the expected one, so the update was not stored. CasPlates prints false and leaves the int at 100.
:::

:::qa
Why must a pool be shut down?
---
newSingleThreadExecutor uses a non-daemon worker. shutdown lets submitted work finish and then lets the process exit. Forgetting it can keep the JVM alive.
:::

:::qa
Why does putIfAbsent print null and then 100?
---
The first call stores 100 and returns null because the key was absent. The second call finds 100 and returns it, so 50 is not stored.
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
