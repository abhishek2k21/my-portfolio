---
title: Multithreading
slug: multithreading
section: java-core
description: start runs work on a new thread while run stays on the caller; synchronized protects shared state updates.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

Updating a shared counter on one thread is trivial, but two threads running concurrently can read the same value, increment it, and overwrite each other—silently losing updates.

Where you'll see this in a real job: processing background webhook events, updating in-memory metrics or rate-limit counters, and understanding why raw threads need `synchronized` or thread-safe primitives.

## Definition

A **`Thread`** is an independent execution path; **`Runnable`** (`void run()`) and **`Callable<V>`** (`V call()`) represent tasks.
- Calling `worker.start()` spawns a new OS/JVM thread and runs `run()` on it; calling `worker.run()` executes on the caller's thread.
- Calling `worker.join()` blocks the current thread until `worker` finishes.
- Marking a method `synchronized` acquires the object's intrinsic lock so only one thread executes it at a time.

## How it works

### 1. `start()` vs `run()` and `join()`

`new Thread(task)` only allocates the `Thread` object. Nothing runs concurrently until you call `start()`:

```text
worker.run();   // runs synchronously on the calling thread (e.g. "main")
worker.start(); // spawns a new thread (e.g. "Thread-0") to execute run()
worker.join();  // caller waits until worker finishes
```

- **Never call `start()` twice:** Calling `start()` again on the same `Thread` throws `IllegalThreadStateException`.
- **Unpredictable ordering:** Without `join()`, `main` can print or exit before the worker thread finishes.

### 2. Race Conditions and `synchronized`

`inside = inside + 1` is three steps: read `inside`, add `1`, and write back. Without locking, two threads can both read `0` and both write `1`—a **race condition**.
- Marking `enter()` as `synchronized` locks on the `Gate` instance (`this`), forcing the second thread to wait.
- Locks are **per instance**: two separate `Gate` objects have separate locks and do not block each other.

:::diagram
title: How synchronized prevents a race condition
caption: Only one thread can hold the object's intrinsic lock at a time; Thread-1 waits until Thread-0 exits the synchronized block.
lane: Thread-0 | acquires lock (this) | read 0 -> write 1 | releases lock -> Thread-1 enters
:::

### 3. `Runnable` vs `Callable`

`Runnable.run()` returns `void` and cannot throw checked exceptions. `Callable<V>.call()` returns a typed value and can throw `Exception`. Calling `task.call()` directly still runs on the caller thread—to run it asynchronously, submit it to an `ExecutorService` (next chapter).

| | `Runnable` | `Callable<V>` | `synchronized` |
| --- | --- | --- | --- |
| What it is | Fire-and-forget task | Task returning a value | Mutual-exclusion lock on an object |
| Signature | `void run()` | `V call() throws Exception` | `synchronized void enter()` |
| When to use | Side effects, logging, workers | Computing a result asynchronously | Protecting shared mutable state |
| Common pitfall | Calling `run()` instead of `start()` | Expecting `call()` to spawn a thread | Forgetting the lock and losing updates |

Which one should you pick? Use `Runnable` for no-return tasks, `Callable` when you need a result (via a thread pool), and `synchronized` (or `AtomicInteger`) whenever multiple threads mutate the same field.

## Example

First, compare `worker.run()` (runs on `main`) against `worker.start()` + `join()` (runs on `Thread-0`).

```java WhoRuns.java run
public class WhoRuns {
    public static void main(String[] args) throws Exception {
        // run stays on main; start uses the new thread
        Thread worker = new Thread(new Runnable() {
            public void run() {
                System.out.println(Thread.currentThread().getName());
            }
        });
        worker.run();
        worker.start();
        worker.join();
    }
}
```

**Expected output**

```output
main
Thread-0
```

- `worker.run()` executed on `main`; `worker.start()` launched `Thread-0`, and `join()` waited for it.

Next, two threads safely increment a shared `Gate` counter using `synchronized`.

```java SafeCount.java run
public class SafeCount {
    public static void main(String[] args) throws Exception {
        // both enters finish before the print
        Gate gate = new Gate();
        Thread a = new Thread(gate::enter);
        Thread b = new Thread(gate::enter);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(gate.inside());
    }
}

class Gate {
    private int inside;
    synchronized void enter() { inside = inside + 1; }
    int inside() { return inside; }
}
```

**Expected output**

```output
2
```

- `gate::enter` binds both threads to the same `Gate` instance, and `synchronized` guarantees `inside()` reaches `2`.

Finally, `Callable.call()` returns `21` on the current thread before introducing thread pools.

```java CallNow.java run
import java.util.concurrent.Callable;

public class CallNow {
    public static void main(String[] args) throws Exception {
        // call runs on this thread; no pool yet
        Callable<Integer> task = new Callable<Integer>() {
            public Integer call() {
                return 21;
            }
        };
        System.out.println(task.call());
        System.out.println(Thread.currentThread().getName());
    }
}
```

**Expected output**

```output
21
main
```

### Try it yourself

If you call `worker.run()` and then `worker.start()` followed by `join()`, which line prints `main` and which prints `Thread-0`?

:::answer
`worker.run()` prints `main` (it runs on the caller thread), and `worker.start()` followed by `join()` prints `Thread-0` from the new thread.
:::

## Common mistakes

- **Calling `run()` instead of `start()`:** Executes on the caller thread with no concurrency.
- **Calling `start()` twice:** Throws `IllegalThreadStateException`; create a new `Thread` instead.
- **Skipping `join()`:** Reading shared state or printing before worker threads finish causes race conditions.
- **Unprotected read-modify-write:** Incrementing a shared `int` without `synchronized` or `AtomicInteger` loses updates.
- **Locking different instances:** Two `Gate` objects have separate locks and will not synchronize with each other.

## Summary

- `worker.run()` executes on the calling thread (`main`); `worker.start()` spawns a new thread (`Thread-0`).
- `join()` blocks the caller until the target thread finishes, ensuring deterministic ordering.
- `synchronized` locks on the target object instance so `inside = inside + 1` never loses updates across threads.
- `Runnable` returns `void`, whereas `Callable<V>` returns a value and can throw checked exceptions.
- Never call `start()` twice on the same `Thread` instance (`IllegalThreadStateException`).

Next, `Concurrency basics` introduces `ExecutorService` thread pools, deadlock-free lock ordering, `ConcurrentHashMap`, and `ReentrantLock`.

## Practice

1. You call `worker.run()`, then `worker.start()` and `worker.join()`, where `run()` prints `Thread.currentThread().getName()`. What is printed?

:::answer
`main`, then `Thread-0`. `run()` executes on `main`, while `start()` creates `Thread-0` and `join()` waits for it to finish.
:::

2. Two threads call `synchronized enter()` on the same `Gate` instance, both join, and `inside()` is printed. What is the output?

:::answer
`2`. `synchronized` serializes access to `inside` on that `Gate`, and `join()` ensures both increments finish before printing.
:::

## Interview Q&A

:::qa
What is the difference between start() and run()?
---
`start()` asks the JVM to create a new thread and invoke `run()` on it. Calling `run()` directly is a normal method call on the current thread. Calling `start()` twice on the same `Thread` throws `IllegalThreadStateException`.
:::

:::qa
Why is enter() marked synchronized?
---
`inside = inside + 1` is a non-atomic read-modify-write sequence. Without `synchronized`, two threads can both read `0` and both write `1`, losing an update. `synchronized` acquires the `Gate` instance's intrinsic lock so only one thread executes `enter()` at a time.
:::

:::qa
How is Callable different from Runnable?
---
`Runnable.run()` returns `void` and cannot throw checked exceptions. `Callable<V>.call()` returns a typed result `V` and can throw `Exception`. To execute a `Callable` asynchronously, submit it to an `ExecutorService`.
:::

:::qa
Why call join() before reading the shared counter?
---
`start()` returns immediately after scheduling the thread, not when the work finishes. `join()` blocks `main` until the worker thread completes so `inside()` reflects all updates.
:::
