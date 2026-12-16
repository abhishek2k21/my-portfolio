---
title: "Virtual threads and CompletableFuture"
slug: virtual-threads-and-futures
section: java-concurrency
description: "A virtual thread is a cheap worker for blocking work. CompletableFuture connects a result to the next calculation, and join waits before the print."
tags: ["virtual-thread", "completable-future", "carrier"]
code: java
template: concept
---

## Why it matters

A platform thread is a wrapper around an operating-system thread. One of those for every blocked request is expensive. A virtual thread is still a `java.lang.Thread`, and the JVM mounts it on a carrier. A `CompletableFuture` is the other tool: a value arrives, a function runs, and `join` waits. An interviewer asks about pinning and about forgetting `join`. Where you'll see this in a real job, many requests wait on a database answer, and a carrier can run other work between those waits.

## Definition

A virtual thread is a `Thread` that the JVM runs for short stretches on a platform thread. That platform thread is called a carrier. On blocking IO the virtual thread can unmount, so the carrier can run another virtual thread. In English those two moves are mount and unmount. In Java 21 this thread pins to its carrier inside `synchronized`, inside a native method, or inside a foreign function. Pinning does not make the program wrong. It holds the carrier for the length of that block. Tiny example: on a virtual-thread executor `isVirtual()` is `true`, and `get` of `40 + 60` returns `100`.

## How it works

### Carrier, unmount, and pinning

`new Thread` builds a platform thread. It runs on its own operating-system thread. Its stack often reserves about a megabyte up front, even when the method is not deep yet. A virtual thread's stack starts small and grows when it needs to. That is why a large number of blocked calls fits on virtual threads. On a tight CPU loop that cheap stack does not help, because there is no wait to unmount from. A platform thread or a small pool fits there.

`Executors.newVirtualThreadPerTaskExecutor()` gives each task a new virtual thread. `VirtualScore` prints `isVirtual()` on it. That is `true` only when the task runs on the executor's worker. The same call on `main` is `false`. The sample does not print a name or an id. `get` waits for the return, so `100` comes after `true`. On close of the `try`, the executor shuts down and waits until the tasks have finished. Without that wait the print could race. Here `get` comes first, and close comes after.

Java 21 pins a virtual thread inside a `synchronized` block or method. A native method and a foreign function pin it too. Pinning means the carrier cannot unmount until that block ends. A short `synchronized` is fine. A long blocking call inside it sits on the carrier, and other virtual threads do not move forward on that carrier. Keep the long call outside the block, or use a `ReentrantLock`. In Java 21 a `ReentrantLock` does not pin in that way. Pinning does not erase the lock rule. Happens-before, `join`, and `volatile` stay what the earlier chapters said.

### A CompletableFuture is a chain

`CompletableFuture.supplyAsync` with no executor uses `ForkJoinPool.commonPool()`. Those threads are daemons. If `main` returns, the process can exit before their work finishes. `NextScore` calls `join` first, then prints. `join` is the wait for the stage. If the stage fails, `join` throws `CompletionException`, which is unchecked. `get` throws the checked `ExecutionException`. The sample uses `join` so `main` does not need `throws`, and so the print comes after the addition.

`supplyAsync` returns `40`. `thenApply` takes that number and adds `60`. `join` returns `100`. `main` prints that `100`. Remove `join` and `main` can finish the method before the function runs, and the daemon pool does not hold the process. The line can disappear. The sample does not run that race.

Passing a virtual-thread executor to `supplyAsync` is allowed. This file keeps the default pool, so the two ideas stay in two programs. A virtual thread does not replace `join`. A future does not replace `synchronized`. The two tools are two shapes of waiting: a cheap thread that releases its carrier when it blocks, and a stage that connects the next calculation to the result.

| | Platform thread | Virtual thread |
| --- | --- | --- |
| What it is | A wrapper around an operating-system thread | A `Thread` that mounts on a carrier |
| Syntax | `new Thread` | `newVirtualThreadPerTaskExecutor` |
| When to use | A long calculation on the CPU | Many blocking calls |
| Speed or memory | A large stack, often reserved up front | A small stack that grows |
| Common pitfall | One thread for every blocked request | A long block inside `synchronized` in Java 21 |

Which one should you pick? Use a virtual thread when you have a large number of blocking calls. Use a platform thread or a small pool for a CPU loop. When the result should feed the next calculation, use a `CompletableFuture`, and `join` before the print.

## Example

The task prints `isVirtual` on a virtual thread and returns `100`. `get` makes the second line. Guess both lines.

```java VirtualScore.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class VirtualScore {
    public static void main(String[] args) throws Exception {
        // the worker is a virtual thread, and get waits before the second print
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

`isVirtual` is `true` on the thread the executor started. The task returns `100`. `get` prints after that, so `100` does not arrive before `true`. Close waits for the executor. No id is printed.

`supplyAsync` returns `40`. `thenApply` adds `60`. Guess the line after `join`.

```java NextScore.java run
import java.util.concurrent.CompletableFuture;
public class NextScore {
    public static void main(String[] args) {
        // join waits until 60 has been added, then main prints
        int score = CompletableFuture.supplyAsync(() -> 40)
            .thenApply(n -> n + 60)
            .join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

The common pool runs the supplier and the function. `join` holds `main`. The print is `100`, not `40`. `40` is the input of the next step, not a line. Remove `join` and the daemon pool does not hold the process once `main` finishes.

Try it yourself. Remove `join` from `NextScore` and leave the print off the chain. What happens to the line?

:::answer
`main` does not wait for the stage to finish. Common-pool threads are daemons, so the process can exit before the print. `join` is the wait that makes `100` certain before the print. The sample keeps it.
:::

## Common mistakes

- Using virtual threads to speed up a CPU loop. They help when the work blocks.
- Leaving a long blocking call inside `synchronized` in Java 21. The carrier stays pinned.
- Reading pinning as a wrong answer. The program can still be correct. The limit is scalability.
- Removing `join` or `get`. The caller races the stage, and a daemon pool can exit first.
- Treating a virtual thread as a holiday from happens-before. `join`, locks, and `volatile` still apply.

## Summary

- **Carrier.** A virtual thread mounts on a platform thread and can unmount when it blocks.
- **Pinning.** In Java 21, `synchronized` and native code stick the carrier in place. Do not leave a long call there.
- **VirtualScore.** It prints `true` and then `100`. `get` waits before the second line.
- **Chain.** `supplyAsync`, `thenApply`, and `join` produce `100`. `join` is the wait.
- **Daemon pool.** Without `join`, `main` can finish and the line can disappear.

The next course is NoSQL, Redis and Kafka. There the data leaves this JVM's heap and lives in a store and a log.

## Practice

1. Why is the first line of `VirtualScore` `true`, and why does `100` not arrive before it?

:::answer
The task calls `isVirtual` on the thread the virtual-thread executor started. The same call on `main` is `false`. The task returns `40 + 60`. `get` waits for that return, so `100` prints after `true`. Close then waits for the executor.
:::

2. Why does `NextScore` not print `40`?

:::answer
`40` is the supplier's result. `thenApply` adds `60` to it. `join` returns `100` for the whole chain, and `main` prints that. `40` is a value in the middle, not a line. Remove `join` and the daemon pool will not wait for the print.
:::

## Interview Q&A

:::qa
How is a virtual thread different from a platform thread?
---
A platform thread wraps one operating-system thread, and its stack is often large from the start. A virtual thread is still a `Thread`, but the JVM mounts it on a carrier. On blocking IO it can unmount, so the carrier can run another virtual thread. On a CPU loop there is nothing to unmount from.
:::

:::qa
What is pinning in Java 21?
---
A virtual thread sticks to its carrier inside `synchronized`, inside a native method, or inside a foreign function. The carrier cannot unmount until that code ends. The program is not wrong. A long blocking call can limit scalability. Keep that call outside the block, or use a `ReentrantLock` in Java 21.
:::

:::qa
How is join different from get on a CompletableFuture?
---
Both wait for the stage. `join` throws the unchecked `CompletionException` on failure. `get` throws the checked `ExecutionException`. `NextScore` calls `join`, then prints `100`. Remove `join` and the process can exit before the print, because the common pool is made of daemon threads.
:::

:::qa
Why does a virtual thread not replace a lock or a join?
---
It is a cheap worker, not a new memory-order rule. The happens-before of `start` and `join` is the same. `synchronized` and `volatile` are the same. A `CompletableFuture` connects a result to the next calculation. The two tools do not cancel each other. Put the print after the wait that builds the value.
:::
