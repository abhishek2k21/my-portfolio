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

`new Thread` on every request builds a new stack, and a forgotten non-daemon worker keeps the process up. A pool owns the workers. You submit a task, take the result from a `Future`, and shut the pool down. An interviewer asks for the split between `shutdown` and `shutdownNow`, and for the exception from `get`. Where you'll see this in a real job, one server runs many requests on a small list of workers, instead of a new thread for every click.

## Definition

An `ExecutorService` is a queue of tasks and the set of workers that run that queue. In English it is a pool. `submit` places a task on the queue and returns a `Future`. `Future.get` holds the caller until the task's result arrives. `shutdown` rejects new tasks and lets the tasks already queued finish. The worker that runs the task is not the caller. The pool can reuse that worker for the next task. Tiny example: submit `40 + 60`, `get` returns `100`, and `finally` shuts the pool down.

## How it works

### The worker is not in your hands

`Executors.newSingleThreadExecutor()` builds one worker. That thread is not a daemon. After `main` returns it can keep the process alive until `shutdown`. `PoolResult` calls `shutdown` in `finally` after `get`, even if `get` throws. `shutdown` rejects a later `submit`. Tasks that were already submitted still run. `shutdownNow` tries to interrupt the running task and returns the list of tasks that never started. These files use `shutdown`, not `shutdownNow`, because both tasks should finish. The hang with no `shutdown` does not run here. A build would keep waiting on that process.

`newFixedThreadPool` builds several workers. Two workers do not promise submission order. The second task can run on a free worker while the first task is still busy. That is why the line `first` then `second` comes from one worker. A two-worker program is not here, because its print order is not the same on every run.

### A Future is the wait for the result

`submit` can take a `Callable`, which returns a value. The task in `PoolResult` returns `40 + 60`. `get` waits for that `100` and gives it to `main`. If the task throws, `get` throws `ExecutionException`, and the task's exception is `getCause()`. The sample does not throw, so the line is simply `100`. `get` does not run the task on the caller. The worker runs it. The caller only waits.

The result of a side-effect task is the printed word. `PoolOrder` submits two prints, then calls `get` on both futures. One worker starts the second task only after the first task has returned. The first line is `first`. The second line is `second`. `get` does not create that order. The single worker's queue does. `get` holds `main` until those prints have happened, and `shutdown` then lets the worker leave. There is no timed wait here. The output does not depend on a clock.

`submit` of a `Runnable` also returns a `Future`. Its `get` returns `null`, because no value was produced. The sample does not print that `null`. That `get` is only the wait.

### The rule from before start still holds

A task can see what the caller wrote before `submit`. The task's writes happen-before `get` returns. That is the same order as `join`, for the case where you do not hold the `Thread` object. Reading a shared field before `get` is the same race as reading it before `join`. `PoolResult` does not use a shared field. The result is the return value, and `get` brings it back.

A pool does not replace `Thread` when there is one small job and you `join` it yourself. A pool is for many tasks whose workers should be reused. A new `Thread` per task builds a stack again and again. One worker runs many tasks one after another.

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
