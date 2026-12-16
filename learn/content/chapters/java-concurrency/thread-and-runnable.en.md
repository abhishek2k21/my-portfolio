---
title: "Thread and Runnable"
slug: thread-and-runnable
section: java-concurrency
description: "Runnable is the task. start schedules it. run stays on the caller. join waits for the worker."
tags: ["thread", "runnable", "start", "join"]
code: java
template: concept
---

## Why it matters

In Java Core, `run` printed the caller's name and `start` printed the new thread's name. Here that same split is a boolean, so the line does not depend on a generated name. The task and the worker are different objects. A direct `run` does not build a schedule. Without `join`, the next line races the worker's write. An interviewer wants `start`, `run`, and `join` as three separate calls. Where you'll see this in a real job, the request's work sits in a task object, and the thread that runs it can change later.

## Definition

A `Runnable` is the work. It has a `run` method and no result. A `Thread` is the worker that can run that work. In English those are the task and the worker. `new Thread(task)` only builds an object. The work does not run yet. `worker.run()` calls the task on the same thread that wrote `run`. `worker.start()` asks the scheduler for a new thread and runs that task there. `worker.join()` holds the caller until the worker has finished. Tiny example: the first call records `true` on the caller, and the call after `start` records `false`.

## How it works

### The object comes first, the schedule comes after

The `Thread` constructor stores the task. The state stays `NEW`. In that state the task has not run. `start` moves the state forward and asks the runtime for a thread. A second `start` throws `IllegalThreadStateException`, because a thread is started once. After it finishes, the state is `TERMINATED`. That same object cannot start again. A second run needs a new `Thread`. These samples do not call `start` twice, so the exception is not printed here.

`Thread` itself implements `Runnable`. That is why a `Thread` has a `run` method. That method calls the task stored inside. If you call `run` yourself, it is an ordinary method call. The call stack stays the caller's stack. No new thread appears. In Java Core the name was `main` for that reason. Here `Thread.currentThread() == caller` is `true`. After `start` the same comparison is `false`, because the task ran on the other thread. The samples do not print the name. The comparison is the same on every run.

Writes the caller made before `start` happen-before the new thread's first action. A task can see fields that were set before `start`. The scheduler does not promise the instant the thread will run. Do not assume, in the next line after `start`, that the task has already written.

### join is the wait that keeps the print stable

`join` returns when the worker's `run` has returned, or the worker has died from an exception. Every action in the worker happens-before that return. `JoinSequence` depends on this. The worker appends `saved`. `main` appends ` sent` only after `join`. `StringBuilder` is not safe for overlapping calls. Here the two appends do not overlap, because the second append is after `join`. Move that append above `join` and the promise of `saved sent` can break. Sometimes `sent` could land first, and sometimes the builder could break in the middle. The sample does not run that order.

`join()` waits with no time limit. The form with a timeout asks for milliseconds. This chapter does not use it, because the output must not depend on a clock. The worker finishes, then the line is built. `join` can throw `InterruptedException`. `main` says `throws Exception`, so the sample does not catch it.

An exception inside the task does not arrive on `main` as an ordinary throw. The worker thread ends. `join` still returns. The exception object is not in the caller's hands. A result that comes back with its exception is the pool's `Future`. That belongs to a later chapter. Here `join` is the wait for the end, not a box for the result.

### A daemon does not keep the process alive

`setDaemon(true)` is called before `start`. A daemon thread does not keep the JVM alive. When only daemon threads remain, the process can exit, even if their `run` is in the middle. A non-daemon thread holds the process until it finishes. These samples are not daemons. They are joined, so `main` does not move on before the work is done. A daemon fits a hidden logger, not the answer to a request. The worker for a request should stay non-daemon, or you should take its answer with `join`.

Do not subclass `Thread` when the work is only `run`. A `Runnable` is a separate object. Later you can hand that same task to another worker. The worker changes, the work's code does not. A lambda is a `Runnable` when there is one method. `run` is that method. The first program uses a lambda for that reason.

| | run | start | join |
| --- | --- | --- | --- |
| What it is | The task on this thread | The task scheduled on a new thread | A wait until the worker finishes |
| Syntax | `worker.run()` | `worker.start()` | `worker.join()` |
| When to use | The work should stay on the caller | The work needs another stack | You will read what the worker wrote |
| Speed or memory | No new stack | A new stack | The caller stays paused |
| Common pitfall | Believing a thread was created | A second call throws | Reading shared text before `join` |

Which one should you pick? When you need another stack, call `start`, then `join`, then the print that depends on the worker. Call `run` when the task should stay on this thread.

## Example

The first line is after `run`. The second line is after `start` and `join`. Guess both booleans. `true` means the task ran on the caller.

```java StartVersusRun.java run
public class StartVersusRun {
    public static void main(String[] args) throws Exception {
        // run stays on the caller; start moves the task off the caller
        Thread caller = Thread.currentThread();
        boolean[] onCaller = new boolean[1];
        Thread worker = new Thread(() -> onCaller[0] = Thread.currentThread() == caller);
        worker.run();
        System.out.println(onCaller[0]);
        worker.start();
        worker.join();
        System.out.println(onCaller[0]);
    }
}
```

**Expected output**

```output
true
false
```

`worker.run()` runs the lambda on `main`. The comparison is `true`. Then `start` runs that lambda on a new thread. The comparison is `false`. `join` is before the second print, so `false` is printed after the assignment has happened. `run` left the state at `NEW`, so `start` is still allowed once after it.

The worker writes `saved`. `main` adds a space and `sent` when `join` returns. Guess the whole line.

```java JoinSequence.java run
public class JoinSequence {
    public static void main(String[] args) throws Exception {
        // the second append happens after join, so the text is stable
        StringBuilder box = new StringBuilder();
        Thread worker = new Thread(() -> box.append("saved"));
        worker.start();
        worker.join();
        box.append(" sent");
        System.out.println(box);
    }
}
```

**Expected output**

```output
saved sent
```

The worker runs, then `main` continues. `join` is the name of that wait. The second append cannot run first, because it is the line after `join`. The builder's text is `saved sent`. This file has no other order.

Try it yourself. Remove `start` from `StartVersusRun` and leave only `run`. What would the second line be, and does the task run on a new thread?

:::answer
There is no second line, because the second assignment lives in the task that `start` runs. `run` alone records `true` on the caller. No new thread appears. A constructed `Thread` object is not a schedule. `start` is the schedule.
:::

## Common mistakes

- Calling `run` and treating that as a started worker. The comparison stays `true` on the caller.
- Calling `start` twice on one `Thread`. The second call throws `IllegalThreadStateException`.
- Reading a shared builder before `join`. The worker may not have written yet.
- Calling `setDaemon(true)` after `start`. That throws `IllegalThreadStateException`.
- Leaving a non-daemon worker running and expecting the process to exit.

## Summary

- **Task and worker.** A `Runnable` is the work. A `Thread` can run it. The constructor alone does not run the work.
- **run.** A direct `run` stays on the caller. No new stack appears.
- **start.** `start` schedules the task on a new thread, and one object can take that call only once.
- **join.** A successful `join` comes after every action in the worker, so the next write is safe.
- **Daemon.** A daemon does not keep the JVM alive. These samples call `join` and stay non-daemon.

The next chapter is Race and synchronized. There two threads read the same old number and one update disappears.

## Practice

1. Which call in `StartVersusRun` leads to `true`, and which leads to `false`?

:::answer
`worker.run()` runs on the caller, so the first line is `true`. `worker.start()` takes the task to the other thread, so the comparison is `false`. `join` makes that `false` certain before the print. The name is not printed here.
:::

2. Why does `JoinSequence` print `saved sent`, and not `sent saved`?

:::answer
The worker appends `saved` first. `main` appends ` sent` only after `join` has returned. The second append is not an earlier line. The `StringBuilder` is safe here because the two appends do not run together.
:::

## Interview Q&A

:::qa
What is the difference between the task and the worker?
---
The task is a `Runnable`, or the lambda that becomes `run`. The worker is a `Thread`. The constructor stores the task and does not run it. `start` asks the worker to run the task. Later that same task can be given to another worker. The task does not schedule itself.
:::

:::qa
Why does a direct call to run not create a new thread?
---
`run` is an ordinary method. The call stays on the thread that called the method. The `Thread` object can already exist, and the state still stays `NEW` until `start`. In this sample the first comparison is `true` because the task ran on the caller.
:::

:::qa
Why is start allowed once, and why does join come before the print?
---
A second `start` throws `IllegalThreadStateException`. The thread has already left `NEW`. `join` returns when the worker has finished, and the worker's writes are visible before that return. Reading the result earlier is a race, even if one run looked fine.
:::

:::qa
How does a daemon thread let the process exit?
---
A daemon thread does not keep the JVM alive. When the non-daemon threads have finished, the process can exit. `setDaemon` happens before `start`. These samples stay non-daemon and call `join`, so the work is finished before the print.
:::
