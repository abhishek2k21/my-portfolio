---
title: Concurrency basics
slug: concurrency
section: java-core
description: A single-thread pool runs a Callable and returns its value. Two threads that lock in the same order both finish. A ConcurrentHashMap keeps two puts.
tags: [executor, lock, concurrenthashmap]
template: concept
---

## Why it matters

`new Thread` for every task does not scale. Two locks taken in opposite orders can wait forever. A pool reuses the worker. The same lock order lets both threads finish. A `ConcurrentHashMap` accepts puts of different keys from two threads. Interviewers want `ExecutorService`. They want why a deadlock needs a cycle. They want why a plain `HashMap` is wrong for a shared board. Where you'll see this in a real job: one worker computes a fee of 21. Two gates raise a shared count. The bus fee and the lab fee sit in one map.

## Definition

An `ExecutorService` runs the tasks you submit. `submit` of a `Callable` returns a `Future`. `get` waits for the value. A `ConcurrentHashMap` is a map built for concurrent puts. `synchronized` on two objects is safe when every thread takes them in the same order. A `ReentrantLock` is an explicit lock you lock and unlock. If two threads lock two objects in opposite orders, each holds one and waits for the other. The same order, first then second, lets both finish.

Tiny example: a one-thread pool submits a callable that returns 21. The print is 21. Then the pool shuts down.

## How it works

### A pool and a future

`Executors.newSingleThreadExecutor()` builds a pool with one worker. `submit` takes a `Callable<Integer>`. The anonymous class returns 21 from `call`. `get` blocks the main thread until the value is there. The print is 21. `shutdown` tells the pool to take no more tasks and to finish the work it has. Forget `shutdown` and the non-daemon worker keeps running. A small program cannot exit. This sample shuts the pool down before the end. `shutdown` does not mean "kill the task." The task has already been received by `get`.

This is the pool the multithreading chapter pointed at. There, `call` ran on main. Here the pool's worker runs `call`. Main only waits on `get`. One worker means tasks queue. This program submits one task.

### Same order, no deadlock

A deadlock is a cycle of waiting. Thread A holds lock 1 and wants lock 2. Thread B holds lock 2 and wants lock 1. Nobody moves. The sample does not build that cycle. Both threads call `enter`. `enter` always synchronizes on `first` first, then on `second`. The second thread waits for `first`. It does not grab `second` and wait the other way. After both joins, `count()` is 2.

The opposite order is explained here. It is not run. A program that deadlocks does not print. The build waits until that program is killed. When you need two locks, choose one order and use it in every method. Write it next to the fields.

`synchronized (first)` is the block form. The method itself is not synchronized. The lock objects are private final fields, so no caller outside can lock them in a different order. That is the usual way to keep the order in one place.

### A map two threads can put into

A `HashMap` is not safe for `put` from two threads when there is no lock outside. The map can lose an entry. In an old implementation it can also loop. A `ConcurrentHashMap` allows concurrent puts of different keys. This program puts `bus` at 40 and `lab` at 20 on two threads, joins both, then prints `size` and the sum of the two gets. The lines are 2 and 60. The map itself is not printed. A concurrent map does not promise an iteration order you can lock in a test.

The lambdas `() -> fee.put("bus", 40)` match `Runnable`. The map variable is effectively final. The puts change the map. They do not assign `fee` again.

`Hashtable` is the old synchronized map. New code uses `ConcurrentHashMap`. The maps chapter named both and left the real use for here.

### An explicit lock

A `ReentrantLock` is a lock object. It is not the intrinsic lock of `synchronized`. `lock` takes it. `unlock` must sit in `finally`, because the lock must be released even when something throws between `lock` and `unlock`. The sample locks, prints that the current thread holds it (`true`), unlocks in `finally`, and prints again (`false`). `isHeldByCurrentThread` does not depend on a race. There is one thread. There is no second locker.

`synchronized` is the short form when the lock is the whole method. `ReentrantLock` is the one you can try, interrupt, or inspect. This chapter shows the lock and the unlock that finishes. It does not show the timing of `tryLock`.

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
