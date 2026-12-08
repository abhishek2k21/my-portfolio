---
title: "Thread and Runnable"
slug: thread-and-runnable
section: java-concurrency
description: "Runnable is the task. start schedules it. run calls it on the caller. join waits."
tags: ["thread","runnable","start","join"]
code: java
---

## Why it matters

A task and a worker are different objects. Runnable, or the lambda you pass to the Thread constructor, is the task. Thread is the worker that can run it. People call run and think they started a worker. They did not. run is an ordinary method call on the current thread. start is the request that creates the schedule. join is the wait. If you print a result before join, you are racing the worker even when the task itself is correct. This chapter separates those three calls with two programs whose lines cannot swap.

## Definition

Thread implements Runnable, so a Thread has a run method too. Calling that method does not ask the runtime for a new thread. StartVersusRun shows the difference in the printed name. The first task line says main, because worker.run() ran on main. The second task line says Thread-0, because start scheduled the same task on a new thread. You may call start only once. A second start throws IllegalThreadStateException. This file does not do that. A thread that is constructed and never started never runs its task. join blocks the caller until the worker terminates. The worker's actions happen-before join returns. That is why JoinSequence can append served after cooked and the line is cooked served, not a coin flip. setDaemon(true) marks a thread that must not keep the JVM alive. These samples are not daemons. They are joined, so the process ends after the work.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

run prints task main, because the caller invoked the task. start then prints task Thread-0.

```java StartVersusRun.java run
// The build checks this run.
public class StartVersusRun {
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println("task " + Thread.currentThread().getName()));
        System.out.println("caller " + Thread.currentThread().getName());
        worker.run();
        worker.start();
        worker.join();
    }
}
```

**Expected output**

```output
caller main
task main
task Thread-0
```

The worker appends cooked. main appends served only after join returns.

```java JoinSequence.java run
// The build checks this run.
public class JoinSequence {
    public static void main(String[] args) throws Exception {
        StringBuilder box = new StringBuilder();
        Thread worker = new Thread(() -> box.append("cooked"));
        worker.start();
        worker.join();
        box.append(" served");
        System.out.println(box);
    }
}
```

**Expected output**

```output
cooked served
```

Read StartVersusRun in order. The first print is the caller, and the name is main. worker.run() then prints task main. Only worker.start() prints task Thread-0, and main joins so the process does not exit early. JoinSequence is the other half. The worker appends the word cooked into a shared StringBuilder. main does not append served until join returns. StringBuilder itself is not a concurrent collection. It is safe here only because the appends do not overlap: the second append is after join. If you moved the served append above join, the build could not promise one line.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Caller prints caller main. The direct run prints task main. start schedules the task, the new thread prints task Thread-0, and join returns. The second program starts the worker, waits, then appends a space and served. The builder's text is cooked served. There is no path in this file that prints served first, because that append is a later statement on main.

## Common mistakes

- Calling run and believing a new thread started. The printed name is still main.
- Calling start twice. The second call throws IllegalThreadStateException.
- Appending a result before join. The worker may not have written yet.
- Leaving a non-daemon thread running and expecting the process to end.

## Summary

- Runnable is the task. Thread is the worker that can run that task.
- run executes on the caller. start schedules the task on a new thread.
- start is allowed once. A second start throws IllegalThreadStateException.
- A successful join happens-after every action in the worker.
- JoinSequence prints cooked served because served is appended after join.

## Practice

1. Which call prints task main, and which call prints task Thread-0?

:::answer
worker.run() prints task main. worker.start() prints task Thread-0. The first print, caller main, is main itself before either call.
:::

2. Why is the second program's line cooked served and not served cooked?

:::answer
The worker appends cooked. main appends served after join returns. The second append cannot run first.
:::

3. What happens if you never call start?

:::answer
The task does not run. Constructing a Thread only builds the object. start is the request that schedules it.
:::

## Interview Q&A

:::qa
What is the difference between the task and the worker?
---
The task is the Runnable or the lambda. The worker is the Thread. You can hand the same kind of task to a pool later. The task does not schedule itself.
:::

:::qa
Why does run print main?
---
Because the caller invoked run as a normal method. No new thread is created. The thread name in that line is the caller's name.
:::

:::qa
What does start promise about the new thread?
---
The actions in the caller before start happen-before any action in the started thread. The new thread then runs the task. You do not pick the exact instant it is scheduled.
:::

:::qa
Why call join before using the worker's result?
---
join returns only after the worker has terminated, and the worker's writes happen-before that return. Using the result earlier is a race even if one run looked fine.
:::

:::qa
What is a daemon thread?
---
A daemon does not keep the JVM alive. When only daemon threads remain, the process can exit. These samples stay non-daemon and join, so the work finishes before the process ends.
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
