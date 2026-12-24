---
title: "ExecutorService"
slug: executor-service
section: java-concurrency
description: "A pool accepts a task. Future.get waits for the result. shutdown lets the worker exit with the process."
tags: ["executor", "future", "shutdown"]
code: java
template: concept
---

## Why it matters

Creating `new Thread` for every request allocates a fresh stack each time, and a forgotten non-daemon thread keeps the JVM alive. A thread pool owns and reuses a fixed set of workers: you submit a task, read its result from a `Future`, and shut the pool down when you are done. Interviewers ask about the difference between `shutdown()` and `shutdownNow()`, and how `Future.get()` wraps task exceptions. Where you'll see this in a real job: a web server handles thousands of requests on a small pool of worker threads instead of spawning a new thread per click.

## Definition

An `ExecutorService` pairs a task queue with a set of worker threads that pull tasks from that queue—in English, a **thread pool**. Calling `submit()` places a task on the queue and returns a `Future`, while `Future.get()` blocks the caller until the task's result arrives. Calling `shutdown()` stops accepting new tasks and lets already-queued tasks finish so the pool's workers can exit. For example, submitting `40 + 60` lets `get()` return `100`, and `finally` shuts the pool down cleanly.

## How it works

### The worker is not in your hands

`Executors.newSingleThreadExecutor()` creates a pool with one non-daemon worker thread. Because it is non-daemon, that worker can keep the JVM alive even after `main` returns unless you call `shutdown()`. `PoolResult` puts `shutdown()` inside `finally` right after `get()`, so the pool still closes if `get()` throws. Calling `shutdown()` rejects any later `submit()` calls while letting already-submitted tasks finish; by contrast, `shutdownNow()` attempts to interrupt running tasks and returns the list of queued tasks that never started. Both examples use `shutdown()` because every submitted task should complete.

`newFixedThreadPool(n)` creates multiple workers, which means tasks do not guarantee submission-order completion: a second task can finish on a free worker while the first task is still busy. That is why `PoolOrder` uses a single-thread executor to guarantee `first` prints before `second` on every run.

### A Future is the wait for the result

`submit()` accepts a `Callable`, which returns a value—in `PoolResult`, the task computes `40 + 60` and `get()` waits for `100` before handing it to `main`. If the task throws an exception, `get()` wraps and throws it as an `ExecutionException`, with the original exception available via `getCause()`. Remember that `get()` does not execute the task on the caller; the pool's worker runs it, and the caller simply waits for the result.

When a task performs a side effect like printing, its result is the printed output. `PoolOrder` submits two print tasks and calls `get()` on both futures. The single worker starts the second task only after the first has returned, so `first` always prints before `second`—the queue enforces that order, while `get()` pauses `main` until both prints are done and `shutdown()` lets the worker exit.

Submitting a `Runnable` also returns a `Future`, whose `get()` returns `null` upon completion because a `Runnable` produces no value. `PoolOrder` ignores that `null` and calls `get()` purely to wait for completion.

### The rule from before start still holds

Anything the caller writes before calling `submit()` is visible to the task, and the task's writes happen-before `get()` returns—giving you the same memory-visibility guarantee as `join()` without holding the `Thread` object directly. Reading a shared field before `get()` returns is the same race as reading it before `join()`. `PoolResult` avoids shared fields altogether by returning the value directly through `Future.get()`.

A pool is not a replacement for `Thread` when you have one small one-off job that you `join()` yourself. Pools pay off when you have many tasks and want to reuse existing worker threads instead of allocating a fresh stack on every task.

| | new Thread | ExecutorService |
| --- | --- | --- |
| What it is | One task, one worker, you call join | A queue and workers, you call submit |
| Syntax | `start` and `join` | `submit`, `get`, `shutdown` |
| When to use | One worker, and you hold its object | Many tasks, and the workers are reused |
| Speed or memory | A new stack on every start | Workers stay with the queue |
| Common pitfall | Leaving a non-daemon running | Forgetting `shutdown`, so the process stays up |

Which one should you pick? Use a pool, `get`, then `shutdown` when many tasks share a small worker list. A plain `Thread` is enough for one thread you `join` yourself.

## Example

`submit` hands over the calculation. `get` waits for the result. `shutdown` is in `finally`. Guess the line.

```java PoolResult.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class PoolResult {
    public static void main(String[] args) throws Exception {
        // get waits for 100, and shutdown lets the worker exit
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

The worker computes `100`. `get` gives that number to `main`. The print comes after that. `finally` shuts the pool down, so the non-daemon worker does not sit there holding the process. Remove `get` and `main` does not have `100`.

One worker runs the queue in submission order. Guess both lines.

```java PoolOrder.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class PoolOrder {
    public static void main(String[] args) throws Exception {
        // one worker runs the queued tasks in submission order
        ExecutorService pool = Executors.newSingleThreadExecutor();
        try {
            Future<?> first = pool.submit(() -> System.out.println("first"));
            Future<?> second = pool.submit(() -> System.out.println("second"));
            first.get();
            second.get();
        } finally {
            pool.shutdown();
        }
    }
}
```

**Expected output**

```output
first
second
```

The first task prints `first` and returns. Only then does that same worker run `second`. Two workers do not give this order. Both `get` calls hold `main` until the prints have happened. `shutdown` lets the worker exit.

Try it yourself. Remove `shutdown` from `PoolResult` and let `main` return. Why does the process not stop at once?

:::answer
The worker in a single-thread pool is not a daemon. Without `shutdown`, that thread keeps the process alive even after `main` has returned. `shutdown` stops new tasks and lets the worker exit after the work. The sample puts `shutdown` in `finally` for that reason.
:::

## Common mistakes

- Forgetting `shutdown` on a non-daemon pool. The process stays up after `main`.
- Calling `shutdownNow` when the queued tasks should still run.
- Expecting submission order from two workers. That order comes from one worker.
- Looking for the task's exception without the `ExecutionException` from `get`. The cause is inside it.
- Reading a shared field the task writes, before `get`. `get` is that wait.

## Summary

- **Pool.** An `ExecutorService` keeps a queue of tasks and reuses workers.
- **get.** `Future.get` waits for the result. `PoolResult` prints `100`.
- **One worker.** A single-thread pool runs `first`, then `second`.
- **shutdown.** New tasks stop, queued tasks finish, and the worker can exit.
- **shutdownNow.** It tries to interrupt and returns tasks that did not start. These samples do not use it.

The next chapter is Concurrent collections. There a `ConcurrentHashMap` keeps a merge on one key atomic.

## Practice

1. Where does `PoolResult` print `100` from, and which block holds `shutdown`?

:::answer
The task returns `40 + 60`. `get` waits for that result and gives `100` to `main`. `shutdown` is in `finally`, so the pool still closes if `get` throws. The worker is not a daemon, so `shutdown` is what lets the process stop.
:::

2. Why can `PoolOrder` not print `second` before `first`?

:::answer
The pool has one worker. It runs the queue in submission order. The second task starts only after the first has returned, and the first print happens before that return. Two workers do not make this promise. Both `get` calls let `main` move on after the prints.
:::

## Interview Q&A

:::qa
What does an ExecutorService do that new Thread does not?
---
`new Thread` builds a new stack for each task, and you call `join`. A pool reuses workers and keeps tasks on a queue. `submit` returns a `Future`. `get` is the wait for the result. When the work is done, `shutdown` lets the worker exit.
:::

:::qa
What is the difference between shutdown and shutdownNow?
---
`shutdown` rejects new tasks and runs the ones already submitted. `shutdownNow` tries to interrupt the running task and returns the tasks that never started. These samples use `shutdown`, because both `first` and `second` should finish.
:::

:::qa
How does Future.get surface an exception?
---
If the task throws, `get` throws `ExecutionException`. The task's exception is `getCause()`. `get` does not run the task on the caller. The worker runs it, and the caller waits. `PoolResult` does not throw, so the line is `100`.
:::

:::qa
Why does a single-thread pool give an order?
---
One worker runs one task at a time, in the order of `submit`. The second task does not start before the first returns. That is why `PoolOrder` prints `first` and then `second`. A pool with two workers does not give that order. The sample keeps the one worker.
:::
