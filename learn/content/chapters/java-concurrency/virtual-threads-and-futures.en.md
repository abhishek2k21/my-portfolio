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

A platform thread wraps an operating-system thread, so dedicating one to every blocked request gets expensive quickly. A virtual thread is still a `java.lang.Thread`, but the JVM mounts it onto a carrier thread only while it is actively running. `CompletableFuture` solves a complementary problem: when a value arrives asynchronously, a function transforms it and `join()` waits for the final result. Interviewers ask about carrier pinning in Java 21 and what happens if you forget `join()`. Where you'll see this in a real job: thousands of requests block waiting on database responses, and virtual threads let a small set of carrier threads handle other work during those waits.

## Definition

A **virtual thread** is a lightweight `Thread` that the JVM runs on a platform thread—called a **carrier**—only when it has CPU work to do. When the virtual thread hits blocking I/O, it **unmounts** so the carrier can run another virtual thread, and **mounts** again when the I/O finishes. In Java 21, a virtual thread **pins** to its carrier inside a `synchronized` block, native method, or foreign function, holding that carrier until the block exits without making the program incorrect. For example, on a virtual-thread executor, `isVirtual()` returns `true` and `future.get()` of `40 + 60` returns `100`.

## How it works

### Carrier, unmount, and pinning

Calling `new Thread(...)` creates a platform thread backed by an operating-system thread, which typically reserves around a megabyte of stack memory up front even for shallow calls. A virtual thread starts with a tiny stack that grows on demand, which is why a single JVM can hold huge numbers of blocked virtual threads. On a tight CPU-bound loop, however, virtual threads offer no advantage because there is no blocking wait where the thread can unmount—a platform thread or a small fixed pool fits CPU work better.

`Executors.newVirtualThreadPerTaskExecutor()` starts a fresh virtual thread for every submitted task. In `VirtualScore`, `Thread.currentThread().isVirtual()` prints `true` inside the task (whereas on `main` it would print `false`), and `future.get()` waits for `100` so `100` always prints after `true`. When the `try`-with-resources block closes, the executor shuts down and waits for its tasks to finish.

In Java 21, a virtual thread pins to its carrier while inside a `synchronized` block or method, a native method, or a foreign function, preventing the carrier from unmounting until that block exits. A brief `synchronized` block is fine, but a long blocking I/O call inside `synchronized` hogs the carrier and blocks other virtual threads from using it; moving the blocking call outside `synchronized` or switching to `ReentrantLock` avoids pinning in Java 21. Pinning never changes happens-before rules: `join()`, locks, and `volatile` work the exact same way as before.

### A CompletableFuture is a chain

Calling `CompletableFuture.supplyAsync(...)` without an explicit executor runs on `ForkJoinPool.commonPool()`, whose threads are daemon threads. If `main` returns before those daemon tasks finish, the JVM can exit immediately and drop the output. In `NextScore`, `supplyAsync(() -> 40)` produces `40`, `.thenApply(n -> n + 60)` transforms it to `100`, and `.join()` pauses `main` until `100` is ready. On failure, `join()` throws an unchecked `CompletionException` (whereas `Future.get()` throws a checked `ExecutionException`), so `main` does not need a `throws` clause.

You can pass a virtual-thread executor to `supplyAsync`, though `NextScore` keeps the default pool so the two concepts stay isolated. Virtual threads do not replace `join()`, and `CompletableFuture` does not replace `synchronized`—one gives you cheap threads that yield their carriers while blocking, and the other chains asynchronous stages together.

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
