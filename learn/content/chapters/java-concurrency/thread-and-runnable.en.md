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

In Java Core, `run()` printed the caller's name and `start()` printed the new thread's name. Here that same split produces a boolean so the output does not depend on a generated thread name. The task and the worker are separate objects: calling `run()` directly does not schedule a thread, and without `join()` the next line races against the worker's write. Interviewers expect you to explain `start()`, `run()`, and `join()` as three distinct calls. Where you'll see this in a real job: a request's work lives inside a task object, so you can change which thread or pool runs it later without rewriting the task.

## Definition

A `Runnable` represents the work—it has a `run()` method and returns no value—while a `Thread` is the worker that executes that work. In English, these two roles are the **task** and the **worker**. Calling `new Thread(task)` only constructs an object; nothing runs yet. Calling `worker.run()` executes the task on the same thread that made the call, whereas `worker.start()` asks the scheduler for a new thread and runs the task there. Calling `worker.join()` pauses the caller until the worker finishes. For example, `worker.run()` records `true` for running on the caller thread, while `worker.start()` records `false`.

## How it works

### The object comes first, the schedule comes after

The `Thread` constructor stores the task and leaves the thread in the `NEW` state, meaning nothing has run yet. Calling `start()` advances the state and asks the runtime for a new thread. A second call to `start()` throws `IllegalThreadStateException` because a `Thread` can only be started once; once it finishes, it enters `TERMINATED` and cannot be restarted, so running the task again requires a new `Thread` object.

Because `Thread` itself implements `Runnable`, it has a `run()` method that delegates to the stored task. If you call `run()` directly, it behaves like an ordinary method call on the caller's stack and no new thread is created. That is why `Thread.currentThread() == caller` evaluates to `true` after `worker.run()`, and `false` after `worker.start()` runs the lambda on the new thread. Comparing thread references instead of printing thread names keeps the output identical on every run.

Any writes the caller performs before `start()` happen-before the new thread's first action, so the task can safely read fields initialized before `start()`. However, the scheduler does not guarantee the exact moment the new thread will begin running, so never assume on the very next line after `start()` that the task has already written its result.

### join is the wait that keeps the print stable

`join()` returns only after the worker's `run()` method returns or the worker terminates with an exception, and every action inside the worker happens-before `join()` returns. `JoinSequence` relies on this guarantee: the worker appends `"saved"`, and `main` appends `" sent"` only after `join()` completes. Because `StringBuilder` is not safe for concurrent calls, moving that second append above `join()` would break the guarantee of `"saved sent"`—sometimes `"sent"` could arrive first, or the builder could corrupt mid-write.

A bare `join()` waits without a time limit, while the overload with a timeout takes milliseconds (avoided here so output never depends on a clock). Because `join()` can throw `InterruptedException`, `main` declares `throws Exception` to keep the example concise.

An uncaught exception inside the worker's task does not propagate to `main` as a normal throw: the worker thread ends, `join()` still returns, and the caller does not receive the exception object. Returning a result together with any thrown exception is what `Future` does in a thread pool, which you will see in a later chapter.

### A daemon does not keep the process alive

Calling `setDaemon(true)` before `start()` marks a thread as a daemon, which means it will not keep the JVM alive on its own. When only daemon threads remain, the process can exit immediately even if those threads are halfway through `run()`. Non-daemon threads keep the JVM running until they finish. The workers in these examples are non-daemon and joined so `main` waits for their work; a daemon fits background tasks like a silent logger, not a request worker whose answer you need.

Avoid subclassing `Thread` when all you need is to define `run()`. Keeping `Runnable` as a separate task object lets you pass the same work to a different worker or pool later without touching the task's code. Because `Runnable` has a single abstract method (`run`), a lambda works directly as a `Runnable`, which is why the first example uses one.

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
