---
title: Concurrency basics
slug: concurrency
section: java-core
description: A single-thread pool runs a Callable and returns its value. Two threads that lock in the same order both finish. A ConcurrentHashMap keeps two puts.
tags: [executor, lock, concurrenthashmap]
template: concept
---

## Why it matters

`new Thread` for every slip does not scale, and two locks taken in opposite orders can wait forever. A pool reuses a worker. The same lock order lets both threads finish. A `ConcurrentHashMap` accepts puts of different keys from two threads. Interviewers want `ExecutorService`, why a deadlock needs a cycle, and why a plain `HashMap` is the wrong shared board. Where you'll see this in a real job: one worker computes a fee of 21, two gates increment a shared count, and bus and lab fees land in one map.

## Definition

`ExecutorService` runs tasks you submit. `submit` of a `Callable` returns a `Future`. `get` waits for the value. A `ConcurrentHashMap` is a map built for concurrent puts. `synchronized` on two objects is safe when every thread takes them in the same order. `ReentrantLock` is an explicit lock you lock and unlock.

Think of a single clerk at the mess window. You hand in a slip and wait for the number. Two people grabbing the cash box and the stamp in opposite orders can each hold one and wait for the other. Agreeing on "box, then stamp" means both finish.

Tiny example: a one-thread pool submits a callable that returns 21. The print is 21. Then the pool is shut down.

## How it works

### A pool and a future

`Executors.newSingleThreadExecutor()` builds a pool with one worker. `submit` takes a `Callable<Integer>`. The anonymous class returns 21 from `call`. `get` blocks the main thread until that value exists. The print is 21. `shutdown` tells the pool not to accept more tasks and to finish what it has. Forgetting `shutdown` leaves a non-daemon worker running, and a small program can fail to exit. This sample shuts the pool down before it ends. `shutdown` does not mean "kill the task." The task has already been retrieved with `get`.

This is the pool the multithreading chapter pointed at. `call` there ran on main. Here the pool's worker runs `call`, and main only waits on `get`. One worker means the tasks would queue. This program submits one task.

### Same order, no deadlock

A deadlock is a cycle of waits. Thread A holds lock 1 and wants lock 2. Thread B holds lock 2 and wants lock 1. Neither proceeds. The sample does not build that cycle. Both threads call `enter`, and `enter` always synchronizes on `first`, then on `second`. The second thread waits for `first` instead of holding `second` and waiting the other way. After both joins, `count()` is 2.

The opposite order is explained here and not executed. A program that deadlocks never prints, and the build would wait until it is killed. If you need two locks, pick an order and use it in every method. Document it next to the fields.

`synchronized (first)` is the block form. The method itself is not synchronized. The lock objects are private final fields, so no caller can lock them in a different order from outside. That is the usual way to keep the order honest.

### A map two threads can put into

`HashMap` is not safe for two threads calling `put` with no external lock. The map can lose an entry or, in older implementations, loop. `ConcurrentHashMap` allows concurrent puts of different keys. This program puts `bus` to 40 and `lab` to 20 on two threads, joins both, then prints `size` and the sum of the two gets. The lines are 2 and 60. The map itself is not printed. A concurrent map does not promise an iteration order you should freeze into a test.

The lambdas `() -> fee.put("bus", 40)` match `Runnable`. The map variable is effectively final. The puts change the map. They do not reassign `fee`.

`Hashtable` is the old synchronized map. New code uses `ConcurrentHashMap`. The maps chapter named both and left the real use for here.

### An explicit lock

`ReentrantLock` is a lock object, not the intrinsic lock of `synchronized`. `lock` takes it. `unlock` belongs in `finally`, because a throw between `lock` and `unlock` must still release it. The sample locks, prints whether the current thread holds it (`true`), unlocks in `finally`, and prints again (`false`). `isHeldByCurrentThread` does not depend on a race. One thread, no second locker.

`synchronized` is shorter when the lock is the whole method. `ReentrantLock` is the one you can try, or interrupt, or inspect. This chapter shows the lock and the unlock that finishes. It does not show `tryLock` timing.

| | synchronized | ReentrantLock | ConcurrentHashMap |
| --- | --- | --- | --- |
| What it is | The object's intrinsic lock | A lock you lock and unlock | A map for concurrent puts |
| Syntax | `synchronized (first)` | `lock.lock()` then `unlock()` in finally | `fee.put("bus", 40)` |
| When to use | A short update, a fixed order | When you must unlock in a finally you can see | Two threads putting different keys |
| Performance or memory | No extra object | One lock object | Built for concurrent access |
| Common pitfall | Opposite lock order, a deadlock | unlock forgotten on the throw path | Printing the map and expecting key order |

Which one should you pick? One counter, `synchronized`. Two locks, the same order every time. A shared lookup other threads update, `ConcurrentHashMap`. A pool when you have tasks, not a new `Thread` per slip.

`Future.get` throws checked exceptions. `main` declares `throws Exception`. An empty pool `get` waits. This task returns at once.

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

`get` returns 21 from the worker, and `shutdown` lets the program end. Both threads lock `first` then `second`, so the count reaches 2. The map holds two keys. 40 + 20 is 60. The lock prints true while held and false after `unlock`. A deadlock is the story where one thread reverses that order. It is not a program this chapter runs.

Try it yourself. Both threads lock `first` then `second`. After both joins, what is `count()`?

:::answer
2. Each enter adds one, and the shared order means one thread waits instead of holding the other lock. The opposite order can deadlock and is not run here. join makes the print happen after both adds.
:::

## Common mistakes

- A new `Thread` per task when a pool already exists for that work.
- Forgetting `shutdown`, so the worker keeps the process alive.
- Locking two objects in opposite orders and running that deadlock.
- `put` on a shared `HashMap` from two threads.
- Printing a `ConcurrentHashMap` and expecting key order.
- `unlock` outside `finally`, skipped when the try throws.

## Summary

- **Pool.** One worker runs the callable. `get` returns 21. Then `shutdown`.
- **Order.** Both threads take `first`, then `second`. The count is 2.
- **Deadlock.** The reversed order is a cycle of waits. This chapter does not run it.
- **Map.** Two puts, then size 2 and sum 60. The map is not printed.
- **Lock.** `lock`, work, `unlock` in `finally`. Held is true, then false.

Next, where the local int lives, and why `finalize` is not a tool you call.

## Practice

1. A single-thread pool submits a callable that returns 21, `get` waits, then `shutdown`. What is printed?

:::answer
21. The worker runs call, and get returns that Integer to main. shutdown rejects new tasks and lets the process exit. Without shutdown a non-daemon worker can keep the program alive. The multithreading chapter called call on main. This chapter's call runs on the pool thread.
:::

2. Two threads put `bus` 40 and `lab` 20 into one `ConcurrentHashMap`, then both join. What are size and the sum of the two gets?

:::answer
2 and 60. Different keys do not collide. get returns the values after both joins, so neither get runs before its put. The map is not printed, because iteration order is not a contract. A plain HashMap is the wrong type for two threads calling put.
:::

## Interview Q&A

:::qa
What does ExecutorService add over new Thread?
---
A pool reuses workers. newSingleThreadExecutor has one worker. submit takes a Callable and returns a Future. get waits for the value, here 21. shutdown tells the pool to stop accepting work so the process can exit. Creating a Thread per slip spends more on setup and makes joining every thread your job. The pool is the tool when the work is a task with a result.
:::

:::qa
How do two locks deadlock?
---
Deadlock is a cycle. One thread holds the first lock and waits for the second. The other holds the second and waits for the first. Neither can enter the inner block. SameOrder refuses that shape: both threads synchronize on first, then on second. The second thread waits at the outer lock. After both joins the count is 2. The reversed program is not run, because it would not finish and the build would not see a line of output.
:::

:::qa
Why ConcurrentHashMap instead of HashMap?
---
HashMap does not allow concurrent puts without an external lock. Two threads can lose an entry. ConcurrentHashMap is built for that use. This program puts two different keys and, after join, prints size 2 and the sum 60. The map is not printed. Hashtable is the older map that synchronizes every call. New shared maps use ConcurrentHashMap. A single-threaded lookup can stay a HashMap.
:::

:::qa
Why is unlock in finally?
---
lock must be paired with unlock on every path, including a throw. finally runs after the try whether the try returns or throws. The sample holds the lock, prints true, unlocks, and prints false. An unlock after the try, with no finally, is skipped when the try throws, and every later locker waits. synchronized releases its lock when the block exits, which is why the block form does not need an unlock line.
:::

:::qa
Why not print the concurrent map?
---
A ConcurrentHashMap does not promise the order of keys in its toString. A test that expects {bus=40, lab=20} will flake. size is 2 after both puts, and the sum of the two gets is 60. Those two numbers do not depend on order. The same rule applied to HashMap in the maps chapter. Pull the keys you know.
:::
