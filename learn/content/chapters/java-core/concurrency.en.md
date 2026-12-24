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

A pool, a shared count, a shared map, and a lock that is released. Guess the lines.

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

`get` returns 21 from the worker. `shutdown` lets the program finish. Both threads lock `first` and then `second`, so the count reaches 2. The map keeps two keys. 40 + 20 is 60. The lock prints true while it is held and false after `unlock`. A deadlock is the story where one thread reverses the order. That is not a program this chapter runs.

Try it yourself. Both threads lock `first` then `second`. What is `count()` after both joins?

:::answer
2. Each enter adds one. The shared order means one thread waits instead of grabbing the other lock. The opposite order can deadlock and is not run here. join places the print after both adds.
:::

## Common mistakes

- A new `Thread` for every task even when a pool exists.
- Forgetting `shutdown`, so the worker keeps the process alive.
- Locking two objects in opposite orders and running that deadlock.
- `put` on a shared `HashMap` from two threads.
- Printing a `ConcurrentHashMap` and expecting key order.
- `unlock` outside `finally`, so a throw from try skips it.

## Summary

- **Pool.** One worker runs the callable. `get` returns 21. Then `shutdown`.
- **Order.** Both threads take `first`, then `second`. The count is 2.
- **Deadlock.** The opposite order is a cycle of waiting. This chapter does not run it.
- **Map.** Two puts, then size 2 and sum 60. The map is not printed.
- **Lock.** `lock`, the work, `unlock` in `finally`. Held is true, then false.

Next, a local int lives with the call. The object lives on the heap. `finalize` is not a tool you call.

## Practice

1. A single-thread pool submits a callable that returns 21, `get` waits, then `shutdown`. What is printed?

:::answer
21. The worker runs call, and get hands that Integer to main. shutdown refuses new tasks and lets the process exit. Without shutdown the non-daemon worker can keep the program alive. The multithreading chapter called call on main. The call in this chapter runs on the pool thread.
:::

2. Two threads put `bus` 40 and `lab` 20 into one `ConcurrentHashMap`, then both join. What are the size and the sum of the two gets?

:::answer
2 and 60. Different keys do not collide. get returns the values after both joins, so no get runs before its put. The map is not printed, because iteration order is not a contract. A plain HashMap is the wrong type when two threads call put.
:::

## Interview Q&A

:::qa
What does ExecutorService add over new Thread?
---
A pool reuses workers. newSingleThreadExecutor has one worker. submit takes a Callable and returns a Future. get waits for the value, here 21. shutdown tells the pool to take no new work so the process can exit. Building a Thread for every task spends more on setup and makes joining every thread your job. The pool is the tool when the work is a task with a result.
:::

:::qa
How do two locks deadlock?
---
A deadlock is a cycle. One thread holds the first lock and waits for the second. The other holds the second lock and waits for the first. Neither can enter the inner block. SameOrder refuses that shape. Both threads synchronize on first, then on second. The second thread waits on the outer lock. After both joins the count is 2. The reversed program is not run, because it does not finish and the build gets no output line.
:::

:::qa
Why ConcurrentHashMap instead of HashMap?
---
HashMap does not allow concurrent puts without a lock outside. Two threads can lose an entry. ConcurrentHashMap is built for that work. This program puts two different keys and, after the joins, prints size 2 and sum 60. The map is not printed. Hashtable is the old map that synchronizes every call. New shared maps use ConcurrentHashMap. A single-threaded lookup can stay a HashMap.
:::

:::qa
Why is unlock in finally?
---
lock must be paired with unlock on every path, including a throw. finally runs after try, whether try returns or throws. The sample takes the lock, prints true, unlocks, and prints false. An unlock after try, with no finally, is skipped when try throws, and every later locker waits. A synchronized block releases its lock on the way out, so the block form does not need an unlock line.
:::

:::qa
Why not print the concurrent map?
---
ConcurrentHashMap does not promise an order of keys in its toString. A test that expects bus=40 and lab=20 in one fixed order will flake. After both puts the size is 2, and the sum of the two gets is 60. Those two numbers do not depend on order. The same rule applied to HashMap in the maps chapter. Pull out the keys you know.
:::
