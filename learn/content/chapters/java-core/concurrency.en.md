---
title: Concurrency basics
slug: concurrency
section: java-core
description: Use ExecutorService pools to run tasks, consistent lock ordering to prevent deadlocks, AtomicInteger for lock-free CAS counters, ConcurrentHashMap for thread-safe maps, and ReentrantLock for explicit locking.
tags: [executor, lock, atomic, concurrenthashmap]
template: concept
---

## Why it matters

Spawning a raw `new Thread(...)` for every incoming request quickly exhausts OS memory and CPU context-switching budgets. On top of that, a plain `HashMap` breaks silently under concurrent writes, and grabbing two locks in opposite orders freezes your entire service in a deadlock.

Once you move past single `Thread` examples, `java.util.concurrent` gives you production building blocks that solve these failures cleanly: thread pools, consistent lock ordering, lock-free atomics (`AtomicInteger`), `ConcurrentHashMap`, and `ReentrantLock`.

## Definition

The `java.util.concurrent` package provides production-ready primitives for running and coordinating concurrent work:
- `ExecutorService` manages a pool of reusable worker threads (configure bounded queues/max threads explicitly with `ThreadPoolExecutor` when you need backpressure); `submit(Callable)` returns a `Future` whose `get()` waits for the result.
- Consistent lock ordering prevents deadlocks by forcing every thread to acquire multiple locks in the exact same sequence.
- `ConcurrentHashMap` is a thread-safe map built for concurrent reads and writes without locking the entire table.
- `AtomicInteger` (`java.util.concurrent.atomic`) provides lock-free atomic counter updates via hardware CAS plus `volatile` visibility.
- `ReentrantLock` is an explicit lock where you manually call `lock()` and pair it with `unlock()` inside `finally`.

## How it works

### Reusing worker threads with `ExecutorService`

Creating an OS thread is expensive. Instead of building and throwing away threads per task, `Executors.newSingleThreadExecutor()` keeps one worker thread alive and feeds it tasks from a queue:

```java
ExecutorService pool = Executors.newSingleThreadExecutor();
Integer value = pool.submit(() -> 21).get(); // blocks until worker returns 21
pool.shutdown(); // stops accepting new tasks; lets JVM exit
```

Notice `pool.shutdown()`. Pool threads are non-daemon by default, which means if you forget `shutdown()`, your `main` method finishes and yet the JVM hangs forever waiting for that idle worker thread to die.

### How two locks deadlock—and why lock ordering stops it

Imagine transferring money between two accounts, or updating two shared resources protected by `first` and `second`. If Thread A grabs `first` and then asks for `second`, while at the exact same moment Thread B grabs `second` and asks for `first`, neither thread can ever move forward. Both wait forever—a **deadlock**.

The fix is simple and mechanical: establish one global order (`first` always before `second`) and keep the lock fields `private final` so no caller can grab them out of order. With a single order, one thread wins `first`, finishes both steps, and releases; the other thread waits briefly on `first` and then proceeds cleanly.

:::diagram
title: Deadlock vs consistent lock ordering
caption: Acquiring locks in opposite orders creates a circular wait; acquiring first then second across every thread prevents deadlocks.
lane: Deadlock -> Thread-A holds Lock1 (wants Lock2) | Thread-B holds Lock2 (wants Lock1)
lane: Safe -> Thread-A locks Lock1 -> Lock2 | Thread-B waits for Lock1
:::

### Lock-free counters with `AtomicInteger` and CAS

When all you need is a thread-safe counter or accumulator, acquiring an OS monitor with `synchronized` can force threads to block and context-switch under contention. Classes in `java.util.concurrent.atomic`—such as `AtomicInteger`—avoid locks completely.

Inside `AtomicInteger`, the `int` value is backed by `volatile` memory semantics, and `counter.incrementAndGet()` runs a hardware **CAS (`compare-and-swap`) retry loop**:
1. Read the current `volatile` value `v` (for example, `10`).
2. Ask the CPU in one atomic primitive: *"If the memory location still holds `10`, replace it with `11`."*
3. If another thread slipped in and changed `10` to `11` first, the CAS check fails—no lock was held, so the loop immediately re-reads `11` and tries `11 -> 12` until it succeeds.

Because `AtomicInteger` combines lock-free CAS updates with `volatile` **happens-before** visibility, subsequent reads see the updated count without risking deadlocks or lost increments (a visibility/ordering guarantee, not instant timing). For a simple single-writer stop flag where no arithmetic is needed, a standalone `volatile boolean` is enough.

### `ConcurrentHashMap` and `ReentrantLock`

A regular `HashMap` is not thread-safe: two threads calling `put()` at once can overwrite each other or corrupt internal buckets. `ConcurrentHashMap` uses fine-grained synchronization (CAS and per-bin locks) so multiple threads can safely insert and read different keys in parallel. Just remember not to assert exact iteration order when printing a `ConcurrentHashMap` in tests—check `size()` and specific keys instead.

For locking, `synchronized` handles simple critical sections well, while `ReentrantLock` steps in when you need explicit control like `tryLock()`, timeouts, or interruptible waits. The golden rule with `ReentrantLock` is non-negotiable: always put `lock.unlock()` inside a `finally` block. If an exception is thrown inside `try`, `finally` still runs and releases the lock so other threads don't hang forever.

| | `synchronized` | `ReentrantLock` | `AtomicInteger` | `ConcurrentHashMap` |
| --- | --- | --- | --- | --- |
| What it is | Intrinsic object lock | Explicit lock object | Lock-free atomic `int` (CAS) | Thread-safe concurrent map |
| Syntax | `synchronized (first)` | `lock.lock()` + `finally { lock.unlock(); }` | `counter.incrementAndGet()` | `map.put("bus", 40)` |
| Best suited for | Simple critical sections | Need `tryLock()`, fairness, or timeouts | Single shared counter / sequence | Shared key-value state across threads |
| Common pitfall | Opposite lock orders causing deadlock | Forgetting `unlock()` in `finally` | Splitting check + update across two calls | Expecting fixed iteration order |

## Example

These six programs demonstrate a single-thread pool, consistent lock ordering, `AtomicInteger`, a standalone `volatile` stop flag, `ConcurrentHashMap`, and `ReentrantLock`.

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

```java AtomicCounterDemo.java run
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicCounterDemo {
    public static void main(String[] args) throws Exception {
        // lock-free CAS increments across two threads reach 2000
        AtomicInteger counter = new AtomicInteger(0);
        Runnable work = () -> {
            for (int i = 0; i < 1000; i++) {
                counter.incrementAndGet();
            }
        };
        Thread a = new Thread(work);
        Thread b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(counter.get());
    }
}
```

**Expected output**

```output
2000
```

```java VolatileStopDemo.java run
public class VolatileStopDemo {
    private static volatile boolean stopped = false;

    public static void main(String[] args) throws Exception {
        // volatile guarantees the worker sees stopped = true via happens-before
        Thread worker = new Thread(() -> {
            while (!stopped) {
                Thread.onSpinWait();
            }
            System.out.println("worker stopped");
        });
        worker.start();
        stopped = true;
        worker.join();
    }
}
```

**Expected output**

```output
worker stopped
```

- `PoolCall` executes the `Callable` on a worker thread (`21`) and shuts down cleanly.
- `SameOrder` acquires `first` then `second` on both threads, reaching `2` with no deadlock.
- `ShareMap` inserts two keys concurrently (`size()` is `2`, sum is `60`).
- `LockOnce` prints `true` inside `try` and `false` after `finally` calls `unlock()`.
- `AtomicCounterDemo` runs 1,000 lock-free `incrementAndGet()` calls on each thread and deterministically prints `2000`.
- `VolatileStopDemo` uses a standalone `volatile boolean` stop flag so `worker` observes `stopped = true` and exits cleanly.

### Try it yourself

When both threads in `SameOrder` lock `first` and then `second`, what is `count()` after both `join()` calls complete?

:::answer
`2`. Consistent lock ordering prevents deadlocks, so one thread waits on `first` until the other finishes, and `join()` ensures both increments complete before printing.
:::

## Common mistakes

- Forgetting `pool.shutdown()`, which leaves non-daemon worker threads alive so the JVM process never exits.
- Acquiring two locks in opposite orders (`A` then `B` in one path, `B` then `A` in another), creating a circular-wait deadlock.
- Using a plain `HashMap` for concurrent `put()` calls instead of `ConcurrentHashMap`, risking lost entries or corrupted state.
- Asserting exact iteration order on a `ConcurrentHashMap` in tests instead of checking `size()` and individual keys.
- Calling `lock.unlock()` outside a `finally` block, which leaves a `ReentrantLock` permanently locked if an exception occurs inside `try`.
- Combining two separate `AtomicInteger` calls (`if (c.get() < 10) c.incrementAndGet()`) expecting the pair to be atomic—use a single atomic method like `incrementAndGet()` or `compareAndSet()`.

## Summary

- `ExecutorService` reuses worker threads (note that `newFixedThreadPool`/`newSingleThreadExecutor` use unbounded queues and `newCachedThreadPool` uses unbounded threads—configure `ThreadPoolExecutor` for strict bounds); `submit(Callable)` returns a `Future` and `shutdown()` lets the JVM exit.
- Consistent lock ordering (`first` then `second`) eliminates circular-wait deadlocks.
- `AtomicInteger.incrementAndGet()` updates a counter without locks using a CAS retry loop plus `volatile` *happens-before* visibility.
- `ConcurrentHashMap` supports concurrent `put()` calls safely without locking the entire map.
- `ReentrantLock` pairs `lock()` with `unlock()` inside `finally` so exceptions never leak a held lock.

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
`ExecutorService` reuses a pool of worker threads instead of paying OS thread creation overhead per task (remember that `Executors.newFixedThreadPool` has an unbounded queue and `newCachedThreadPool` has unbounded threads—configure `ThreadPoolExecutor` when you need strict bounds). It also supports `Callable` + `Future` for returning results and `shutdown()` for graceful termination.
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

:::qa
How does AtomicInteger.incrementAndGet() stay thread-safe without using synchronized?
---
`AtomicInteger` stores its value with `volatile` visibility (*happens-before* guarantees) and updates it via a lock-free hardware CAS (`compare-and-swap`) retry loop: it reads the current value `v`, attempts to atomically swap `v` with `v + 1`, and retries immediately if another thread modified the value first.
:::

### Say this in the interview:

- "Avoid unbounded `Executors` factories under untrusted load—fixed/single pools use unbounded queues and cached pools spawn unbounded threads, so production services configure bounded `ThreadPoolExecutor`s."
- "`AtomicInteger` provides lock-free atomic counters using a hardware CAS (`compare-and-swap`) retry loop paired with `volatile` visibility."
- "Prevent multi-lock deadlocks by enforcing one global lock-acquisition order across every thread, or use `ConcurrentHashMap` / `ReentrantLock.tryLock`."
