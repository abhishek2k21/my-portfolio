---
title: "ExecutorService"
slug: executor-service
section: java-concurrency
description: "A single-thread pool runs tasks in order. shutdown lets the process end. Future.get returns 100."
tags: ["executor","future","shutdown"]
code: java
---

## Why it matters

new Thread for every request builds a worker you then have to join, and a forgotten thread can keep the process up. A pool owns the workers. You submit a task. You shut the pool down when no more tasks should be accepted. Future is the handle for a result that is not ready yet. get waits on the caller. It does not run the task on the caller. A single-thread pool also gives you an order: tasks run one at a time, in the order they were submitted. That is why PoolOrder can print first and then second without a lock in the tasks.

## Definition

Executors.newSingleThreadExecutor() creates a pool with one worker thread. That thread is not a daemon. If you never shut the pool down, the process can stay alive after main returns. PoolResult calls shutdown in a finally block so the worker can exit after the task. shutdown rejects new tasks and still runs tasks that were already submitted. shutdownNow tries to interrupt running tasks and drops tasks that have not started. These files use shutdown, not shutdownNow, because the tasks should finish. submit returns a Future. Future.get waits for the result and returns it. If the task throws, get throws ExecutionException, and the task's exception is the cause. PoolResult's task returns 40 + 60, so get prints 100. PoolOrder submits two prints and then shutdown, then awaitTermination. The single worker runs the first task to completion before the second, so the output is first, then second. awaitTermination returns true here well inside two seconds. The file prints late only if it does not.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

submit returns a Future. get waits for 40 + 60. shutdown runs in finally.

```java PoolResult.java run
// The build checks this run.
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class PoolResult {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        try {
            Future<Integer> future = pool.submit(() -> 40 + 60);
            System.out.println(future.get());
        } finally {
            pool.shutdown();
        }
    }
}
```

**Expected output**

```output
100
```

One worker runs the queue in submission order, so the lines are first and then second.

```java PoolOrder.java run
// The build checks this run.
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
public class PoolOrder {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        pool.submit(() -> System.out.println("first"));
        pool.submit(() -> System.out.println("second"));
        pool.shutdown();
        if (!pool.awaitTermination(2, TimeUnit.SECONDS)) {
            System.out.println("late");
        }
    }
}
```

**Expected output**

```output
first
second
```

PoolResult's caller submits the addition and then blocks in get. The worker computes 100. get returns that 100 to main, which prints it. The finally block then shuts the pool down. If get were omitted, main could print nothing useful and, without shutdown, the worker thread could keep the process running. PoolOrder does not need a Future because the result is the printed word. Submission order is the queue order. The single thread cannot run second before first has returned. A pool of two threads would not give you that promise. awaitTermination is the wait that replaces join when you do not hold the worker Thread yourself.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Result: submit 40 + 60, get returns 100, print 100, shutdown. Order: queue first, queue second, the one worker prints first, then second, shutdown, awaitTermination returns. There is no third line unless the wait exceeds two seconds, and this task does not.

## Common mistakes

- Forgetting shutdown on a pool of non-daemon threads. The process can stay up.
- Calling shutdownNow when you still need the queued tasks to run.
- Expecting two pool threads to print in submission order. Only one worker gives that order.
- Ignoring ExecutionException from get. The task failed, and the cause is inside it.

## Summary

- A pool owns the worker threads. You submit tasks instead of calling new Thread.
- shutdown rejects new work and finishes what was already submitted.
- Future.get waits and returns the value, or throws ExecutionException.
- One worker runs tasks in submission order. PoolOrder prints first, then second.
- awaitTermination waits for the pool. It is the join you use when you do not hold the Thread.

## Practice

1. What does PoolResult print, and which call returns the number?

:::answer
It prints 100. future.get() returns 40 + 60. shutdown is in finally so the worker can exit.
:::

2. Why does PoolOrder print first before second?

:::answer
The pool has one thread. It finishes the first submitted task before it starts the second.
:::

3. What does shutdown refuse?

:::answer
New tasks. Tasks already submitted still run. shutdownNow is the call that tries to stop work instead.
:::

## Interview Q&A

:::qa
Why can a pool keep the JVM alive?
---
The worker from newSingleThreadExecutor is not a daemon. shutdown, or close on the executor, is what lets that worker finish and the process exit.
:::

:::qa
What is the difference between shutdown and shutdownNow?
---
shutdown stops accepting tasks and runs the ones already queued. shutdownNow also tries to interrupt tasks that are running and skips tasks that have not started.
:::

:::qa
Where does the task run, and where does get run?
---
The task runs on the pool thread. get runs on the caller and only waits. Printing inside get's caller is not the same thread as the task.
:::

:::qa
What does awaitTermination wait for?
---
It waits until existing tasks end after a shutdown, or until the timeout. PoolOrder uses two seconds, and these two prints finish inside that.
:::

:::qa
How do you see a task exception?
---
Future.get throws ExecutionException. Call getCause on it to see the exception the task threw. A Future you never read can hide that failure.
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
