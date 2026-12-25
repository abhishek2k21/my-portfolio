---
title: Concurrency basics
slug: concurrency
section: java-core
description: Use ExecutorService pools to run tasks, consistent lock ordering to prevent deadlocks, ConcurrentHashMap for thread-safe maps, and ReentrantLock for explicit locking.
tags: [executor, lock, concurrenthashmap]
template: concept
---

## Why it matters

Spawning a `new Thread` per request does not scale, plain `HashMap` breaks under concurrent writes, and acquiring two locks in opposite orders deadlocks your service.

Where you'll see this in a real job: running background jobs on bounded worker pools, caching shared config or rate-limit counters in `ConcurrentHashMap`, and avoiding deadlocks when transferring balances between two accounts.

## Definition

Java's `java.util.concurrent` package gives you production-grade concurrency building blocks:
- **`ExecutorService`** manages a pool of reusable worker threads; `submit(Callable)` returns a `Future` whose `get()` waits for the result.
- **Lock ordering** prevents deadlocks by ensuring every thread acquires multiple locks in the exact same order.
- **`ConcurrentHashMap`** is a thread-safe map for high-concurrency reads and writes.
- **`ReentrantLock`** is an explicit lock where you manually call `lock()` and `unlock()` in `finally`.

## How it works

### 1. Thread Pools with `ExecutorService`

`Executors.newSingleThreadExecutor()` creates a pool with one reusable worker thread:

```text
ExecutorService pool = Executors.newSingleThreadExecutor();
Integer value = pool.submit(() -> 21).get(); // blocks until worker returns 21
pool.shutdown(); // stops accepting tasks; lets JVM exit
```

- Always call `shutdown()` when done; otherwise non-daemon pool threads keep the JVM alive indefinitely.

### 2. Preventing Deadlocks via Lock Ordering

A **deadlock** occurs when Thread A holds Lock 1 and waits for Lock 2, while Thread B holds Lock 2 and waits for Lock 1.
- Fix: enforce a single global lock order (always lock `first` before `second`) and keep lock objects `private final` so external callers cannot reorder them.

:::diagram
title: Deadlock vs consistent lock ordering
caption: Acquiring locks in opposite orders creates a circular wait; acquiring first then second across every thread prevents deadlocks.
lane: Deadlock -> Thread-A holds Lock1 (wants Lock2) | Thread-B holds Lock2 (wants Lock1)
lane: Safe -> Thread-A locks Lock1 -> Lock2 | Thread-B waits for Lock1
:::

### 3. `ConcurrentHashMap` vs `HashMap`

A plain `HashMap` is unsafe for concurrent `put()` calls—it can lose entries or corrupt internal state.
- `ConcurrentHashMap` uses fine-grained bucket-level synchronization so multiple threads can safely insert and read different keys concurrently.
- Avoid printing `ConcurrentHashMap` directly in tests if you assert exact string order, as iteration order is not guaranteed.

### 4. Explicit `ReentrantLock`

Use `synchronized` for simple blocks and `ReentrantLock` when you need `tryLock()`, timeouts, or interruptible lock waits. Always pair `lock()` with `unlock()` inside a `finally` block so exceptions never leave the lock stuck held.

| | `synchronized` | `ReentrantLock` | `ConcurrentHashMap` |
| --- | --- | --- | --- |
| What it is | Intrinsic object lock | Explicit lock object | Thread-safe concurrent map |
| Syntax | `synchronized (first)` | `lock.lock()` + `finally { lock.unlock(); }` | `map.put("bus", 40)` |
| When to use | Simple critical sections | Need `tryLock()`, fairness, or timeouts | Shared key-value state across threads |
| Common pitfall | Opposite lock orders causing deadlock | Forgetting `unlock()` in `finally` | Expecting fixed iteration order |

Which one should you pick? Use `ExecutorService` for task execution, `ConcurrentHashMap` for shared maps, `synchronized` for simple locks (with consistent ordering), and `ReentrantLock` when you need `tryLock()` or explicit control.

## Example

These four programs demonstrate a single-thread pool, consistent lock ordering, `ConcurrentHashMap`, and `ReentrantLock`.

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

- `PoolCall` executes the `Callable` on a worker thread (`21`) and shuts down cleanly.
- `SameOrder` acquires `first` then `second` on both threads, reaching `2` with no deadlock.
- `ShareMap` inserts two keys concurrently (`size()` is `2`, sum is `60`).
- `LockOnce` prints `true` inside `try` and `false` after `finally` calls `unlock()`.

### Try it yourself

When both threads in `SameOrder` lock `first` and then `second`, what is `count()` after both `join()` calls complete?

:::answer
`2`. Consistent lock ordering prevents deadlocks, so one thread waits on `first` until the other finishes, and `join()` ensures both increments complete before printing.
:::

## Common mistakes

- **Forgetting `pool.shutdown()`:** Leaves non-daemon worker threads running so the JVM never exits.
- **Inconsistent lock order:** Locking `A` then `B` in one thread and `B` then `A` in another causes deadlocks.
- **Concurrent `put` on `HashMap`:** Can lose entries or corrupt buckets; use `ConcurrentHashMap`.
- **Asserting `ConcurrentHashMap` iteration order:** Order is not guaranteed; check `size()` and specific keys.
- **Calling `unlock()` outside `finally`:** An exception inside `try` leaves the `ReentrantLock` permanently held.

## Summary

- `ExecutorService` reuses worker threads; `submit(Callable)` returns a `Future` and `shutdown()` lets the JVM exit.
- Consistent lock ordering (`first` then `second`) prevents circular-wait deadlocks.
- `ConcurrentHashMap` safely supports concurrent `put()` calls without locking the entire map.
- `ReentrantLock` pairs `lock()` with `unlock()` inside `finally` so exceptions never leak a held lock.
- Use bounded thread pools instead of spawning a raw `new Thread` per task.

Next, `JVM memory` explains where local primitives live (the stack), where objects live (the heap), and why `finalize` is deprecated.

## Practice

1. A single-thread pool submits a `Callable` returning `21`, calls `get()`, and calls `shutdown()`. What is printed?

:::answer
`21`. The worker thread executes `call()`, `get()` blocks until `21` is returned, and `shutdown()` stops the pool so the JVM can exit.
:::

2. Two threads put `"bus"` (`40`) and `"lab"` (`20`) into a `ConcurrentHashMap`, and `main` joins both. What are `size()` and the sum?

:::answer
`2` and `60`. `ConcurrentHashMap` handles concurrent inserts safely, and joining both threads ensures both entries are visible before `get()`.
:::

## Interview Q&A

:::qa
What does ExecutorService add over creating a new Thread?
---
`ExecutorService` reuses a bounded pool of worker threads instead of paying OS thread creation overhead per task. It also supports `Callable` + `Future` for returning results and `shutdown()` for graceful termination.
:::

:::qa
How do two locks cause a deadlock, and how do you prevent it?
---
A deadlock happens when Thread A holds Lock 1 waiting for Lock 2 while Thread B holds Lock 2 waiting for Lock 1. Prevent it by enforcing a single global lock order (always acquire `first` before `second`) across all threads.
:::

:::qa
Why use ConcurrentHashMap instead of HashMap or Hashtable?
---
`HashMap` is not thread-safe under concurrent writes, and `Hashtable` locks the entire map on every call. `ConcurrentHashMap` uses fine-grained bin-level synchronization (CAS + per-bin locks) for safe, high-throughput concurrent access.
:::

:::qa
Why must ReentrantLock.unlock() be placed in a finally block?
---
If an exception is thrown inside the `try` block, `finally` still runs and releases the lock. Without `finally`, the lock would stay held forever and block every other thread.
:::
