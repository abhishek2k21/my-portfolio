---
title: Concurrency basics
slug: concurrency
section: java-core
description: A single-thread pool runs a Callable and returns its value. Two threads that lock in the same order both finish. A ConcurrentHashMap keeps two puts.
tags: [executor, lock, concurrenthashmap]
template: concept
---

## Why it matters

Creating a `new Thread` for every single task does not scale, and acquiring two locks in opposite orders can leave threads waiting forever. A thread pool reuses worker threads, taking locks in a consistent order lets every thread finish, and `ConcurrentHashMap` safely accepts concurrent updates from multiple threads. In interviews, you will be asked about `ExecutorService`, why deadlocks require a cycle of locks, and why a plain `HashMap` is unsafe when shared across threads. Where you'll see this in a real job: a worker thread computes a fee of `21`, two gates safely increment a shared count, and bus and lab fees live in one shared map.

## Definition

An `ExecutorService` manages a pool of worker threads to run submitted tasks; submitting a `Callable` returns a `Future`, and calling `get()` waits for its result. A `ConcurrentHashMap` is a thread-safe map built for concurrent reads and writes. Using `synchronized` on two objects stays safe as long as every thread acquires them in the same order—if two threads lock them in opposite orders, each holds one and waits for the other in a deadlock. Finally, a `ReentrantLock` is an explicit lock that you manually `lock()` and `unlock()`.

Tiny example: a single-thread pool runs a `Callable` that returns `21`, prints `21`, and then shuts down.

## How it works

### A pool and a future

`Executors.newSingleThreadExecutor()` creates a pool with one reusable worker thread. `submit` accepts a `Callable<Integer>`—here an anonymous class returning `21`—and returns a `Future<Integer>`. Calling `get()` blocks `main` until the worker finishes and hands back `21`. Calling `shutdown()` tells the pool to stop accepting new tasks and exit once current work finishes; if you forget `shutdown()`, the non-daemon worker thread keeps the JVM alive and the program hangs.

This is the pool previewed in the multithreading chapter: instead of running `call()` on `main`, the pool's worker thread runs `call()` while `main` waits on `get()`. With one worker, submitted tasks queue up one after another.

### Same order, no deadlock

A deadlock is a cycle of waiting: Thread A holds lock 1 and waits for lock 2, while Thread B holds lock 2 and waits for lock 1, so neither can move. `SameOrder` avoids that cycle because both threads call `enter()`, which always locks `first` before `second`. The second thread simply waits on `first` instead of grabbing `second` first. After both `join()` calls complete, `count()` is `2`.

We explain the reversed-order deadlock rather than running it, because a deadlocked program never prints and hangs until killed. Whenever you need two locks, pick one global order, document it next to the fields, and use `private final` lock objects so outside callers cannot lock them in a different order.

### A map two threads can put into

A plain `HashMap` is unsafe for concurrent `put` calls without external locking—it can lose entries or, in older implementations, even loop forever. `ConcurrentHashMap` allows two threads to put different keys safely at the same time. Here, one thread puts `"bus" -> 40` and another puts `"lab" -> 20`; after both join, `size()` is `2` and the sum of the two `get` calls is `60`. We do not print the map directly because a concurrent map does not guarantee a fixed iteration order.

The lambdas `() -> fee.put("bus", 40)` match `Runnable`, and `fee` is effectively final because the `put` calls mutate the map's contents without reassigning the variable. New multi-threaded code should always use `ConcurrentHashMap`, never the legacy `Hashtable`.

### An explicit lock

`ReentrantLock` is an explicit lock object rather than the intrinsic lock behind `synchronized`. You acquire it with `lock.lock()` and must release it with `lock.unlock()` inside a `finally` block so an exception between `lock` and `unlock` never leaves the lock stuck held. In `LockOnce`, `isHeldByCurrentThread()` prints `true` inside `try` and `false` after `finally` unlocks it.

Use `synchronized` for simple blocks or whole methods, and reach for `ReentrantLock` when you need explicit features like `tryLock()`, interruptible waiting, or inspecting lock state.

| | synchronized | ReentrantLock | ConcurrentHashMap |
| --- | --- | --- | --- |
| What it is | The object's intrinsic lock | A lock you lock and unlock | A map for concurrent puts |
| Syntax | `synchronized (first)` | `lock.lock()` then `unlock()` in finally | `fee.put("bus", 40)` |
| When to use | A short update, a fixed order | When you must unlock in a finally you can see | Two threads putting different keys |
| Performance or memory | No extra object | One lock object | Built for concurrent access |
| Common pitfall | Opposite lock order, a deadlock | unlock forgotten on the throw path | Printing the map and expecting key order |

Which one should you pick? One counter: `synchronized`. Two locks: the same order every time. A shared lookup that other threads update: `ConcurrentHashMap`. When you have tasks, use a pool. Do not use a new `Thread` for every task.

`Future.get` throws checked exceptions. `main` says `throws Exception`. `get` on an empty pool waits. This task returns at once.

## Example

These four programs demonstrate a single-thread pool, consistent lock ordering, `ConcurrentHashMap`, and `ReentrantLock`. Predict the output before reading below.

```java PoolCall.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class PoolCall {
    public static void main(String[] args) throws Exception {
        // one task, then the pool stops
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Integer value = pool.submit(new java.util.concurrent.Callable<Integer>() {
            public Integer call() { return 21; }
        }).get();
        pool.shutdown();
        System.out.println(value);
    }
}
```

**Expected output**

```output
21
```

```java SameOrder.java run
public class SameOrder {
    public static void main(String[] args) throws Exception {
        // both threads take first, then second
        LockPair locks = new LockPair();
        Thread a = new Thread(locks::enter);
        Thread b = new Thread(locks::enter);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(locks.count());
    }
}

class LockPair {
    private final Object first = new Object();
    private final Object second = new Object();
    private int count;
    void enter() {
        synchronized (first) {
            synchronized (second) {
                count = count + 1;
            }
        }
    }
    int count() { return count; }
}
```

**Expected output**

```output
2
```

```java ShareMap.java run
import java.util.concurrent.ConcurrentHashMap;

public class ShareMap {
    public static void main(String[] args) throws Exception {
        // different keys, then one size
        ConcurrentHashMap<String, Integer> fee = new ConcurrentHashMap<String, Integer>();
        Thread a = new Thread(() -> fee.put("bus", 40));
        Thread b = new Thread(() -> fee.put("lab", 20));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(fee.size());
        System.out.println(fee.get("bus") + fee.get("lab"));
    }
}
```

**Expected output**

```output
2
60
```

```java LockOnce.java run
import java.util.concurrent.locks.ReentrantLock;

public class LockOnce {
    public static void main(String[] args) {
        // unlock sits in finally so the lock is released
        ReentrantLock lock = new ReentrantLock();
        lock.lock();
        try {
            System.out.println(lock.isHeldByCurrentThread());
        } finally {
            lock.unlock();
        }
        System.out.println(lock.isHeldByCurrentThread());
    }
}
```

**Expected output**

```output
true
false
```

In `PoolCall`, `get()` waits for the worker thread and returns `21`, and `shutdown()` allows the JVM to exit once the task finishes. In `SameOrder`, both threads acquire `first` before `second`, so the count reaches `2` cleanly without risking a deadlock. `ShareMap` stores two keys concurrently (`40 + 20 = 60`), and `LockOnce` prints `true` while holding the `ReentrantLock` and `false` after `finally` releases it.

Try it yourself: when both threads lock `first` and then `second`, what is `count()` after both `join()` calls complete?

:::answer
`2`. Each `enter()` increments `count` by `1`, and because both threads acquire the locks in the same order, one thread simply waits for `first` rather than deadlocking. Calling `join()` on both threads ensures `main` prints after both updates are complete.
:::

## Common mistakes

- Creating a new `Thread` for every task instead of reusing an `ExecutorService` pool.
- Forgetting to call `shutdown()` on the pool, leaving non-daemon worker threads keeping the JVM alive.
- Acquiring two locks in opposite orders across threads, which can cause a deadlock.
- Calling `put` on a plain `HashMap` concurrently from multiple threads without external synchronization.
- Printing a `ConcurrentHashMap` directly and expecting a guaranteed key order.
- Calling `unlock()` outside a `finally` block, which leaves the lock held if an exception is thrown.

## Summary

- **Thread pool.** `ExecutorService` runs the `Callable`, `get()` returns `21`, and `shutdown()` cleanly stops the pool.
- **Lock ordering.** Acquiring `first` then `second` in every thread prevents deadlocks and brings `count` to `2`.
- **Deadlock avoidance.** Opposite lock orders create a waiting cycle where neither thread can proceed.
- **Concurrent map.** Two threads safely put distinct keys into `ConcurrentHashMap`, resulting in `size()` `2` and sum `60`.
- **Explicit lock.** `ReentrantLock` pairs `lock()` with `unlock()` inside `finally`, printing `true` then `false`.

Next, a local `int` lives with the call, the object lives on the heap, and `finalize` is not a tool you call.

## Practice

1. A single-thread pool submits a `Callable` returning `21`, calls `get()`, and then calls `shutdown()`. What is printed?

:::answer
`21`. The pool's worker executes `call()`, and `get()` hands the `Integer` result back to `main`. Calling `shutdown()` rejects new tasks and lets the JVM exit once the worker finishes—whereas in the multithreading chapter, `call()` ran directly on `main`.
:::

2. Two threads put `"bus"` (`40`) and `"lab"` (`20`) into a `ConcurrentHashMap`, and `main` joins both. What are the printed `size()` and sum?

:::answer
`2` and `60`. Different keys can be inserted concurrently without conflict, and joining both threads before calling `get()` ensures both values are present. We avoid printing the map itself because `ConcurrentHashMap` does not guarantee iteration order, and we avoid `HashMap` because concurrent `put` calls on it are unsafe.
:::

## Interview Q&A

:::qa
What does ExecutorService add over creating a new Thread?
---
`ExecutorService` reuses a pool of worker threads instead of allocating a new OS thread for every task. With `Executors.newSingleThreadExecutor()`, `submit()` accepts a `Callable` and returns a `Future`; `get()` blocks until the result (`21`) is ready, and `shutdown()` stops the pool so the JVM can exit. Spawning a new `Thread` per task adds setup overhead and forces you to manage joining each thread manually.
:::

:::qa
How do two locks cause a deadlock?
---
A deadlock happens when threads form a circular wait: Thread A holds lock 1 and waits for lock 2, while Thread B holds lock 2 and waits for lock 1, so neither can proceed. `SameOrder` prevents this by ensuring every thread locks `first` before `second`, so the second thread simply waits on `first` until the first thread finishes and `count` reaches `2`.
:::

:::qa
Why use ConcurrentHashMap instead of HashMap?
---
`HashMap` is not thread-safe for concurrent `put` calls without external locking—concurrent writes can lose entries or corrupt internal state. `ConcurrentHashMap` is designed for safe concurrent access, allowing both threads to insert `"bus"` and `"lab"` and reliably report `size()` `2` and sum `60` after joining. Unlike the legacy `Hashtable`, which synchronizes every method call, `ConcurrentHashMap` uses finer-grained synchronization for better concurrency.
:::

:::qa
Why must unlock() be placed in a finally block?
---
Every `lock()` must be paired with an `unlock()` on all execution paths, including when an exception is thrown. Because `finally` runs whether `try` completes normally or throws, placing `unlock()` there guarantees the lock is released—as shown when `LockOnce` prints `true` inside `try` and `false` afterward. Without `finally`, an exception would leave the lock held forever, blocking every other thread.
:::

:::qa
Why avoid printing a ConcurrentHashMap directly in tests or examples?
---
`ConcurrentHashMap` does not guarantee a fixed key order in its `toString()` or iteration, so asserting on a specific string representation can be flaky. Checking `size()` (`2`) and the sum of known keys (`60`) verifies the exact contents without depending on iteration order.
:::
