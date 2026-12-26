---
title: Multithreading
slug: multithreading
section: java-core
description: start runs work on a new thread while run stays on the caller; synchronized protects shared state updates.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

Updating a counter in a single-threaded program is effortless: `inside = inside + 1` always adds one. But the moment two threads run at the same time on the same object, both can read `0`, both can add `1`, and both can write `1` back—silently losing an update without throwing any error.

Before you reach for thread pools or fancy concurrent collections, you need to see on a whiteboard what `start()` actually asks the OS to do, why `run()` is a trap, and how a single lock (`synchronized`) serializes overlapping steps.

## Definition

A `Thread` is an independent path of execution with its own call stack, while `Runnable` (`void run()`) and `Callable<V>` (`V call()`) represent the task you want to run.
- Calling `worker.start()` asks the JVM to spin up a new thread and invoke `run()` there; calling `worker.run()` executes it synchronously on the caller's thread.
- Calling `worker.join()` pauses the current thread until `worker` finishes.
- Marking a method `synchronized` acquires the object's intrinsic lock (monitor) so only one thread can execute it at a time.

## How it works

### Why `start()` creates a thread and `run()` does not

When you write `new Thread(task)`, Java only allocates a `Thread` object on the heap—no new execution thread exists yet. Everything depends on which method you call next:

```text
worker.run();   // normal method call on the caller thread (e.g. "main")
worker.start(); // asks the JVM/OS for a new thread (e.g. "Thread-0") to run()
worker.join();  // caller pauses here until worker finishes
```

Think of `worker.run()` like reading a recipe yourself—`main` does the work and nothing runs in parallel. Calling `worker.start()` hires a second cook (`Thread-0`) and returns immediately, so `main` keeps moving unless you call `worker.join()` to wait for the cook to finish. Also, a `Thread` can only be started once; calling `start()` a second time throws `IllegalThreadStateException`.

### Tracing a race condition and how `synchronized` fixes it

Why does `inside = inside + 1` break when two threads call it at once? Because in bytecode it isn't one atomic step—it's three: read `inside` from memory, add `1` in a CPU register, and write the result back.

If `Thread-0` and `Thread-1` both enter at the same instant, `Thread-0` reads `0`, gets paused by the OS scheduler, and `Thread-1` also reads `0`. Both compute `1` and write `1`. Two people walked through the gate, yet `inside` says `1`. That bug is a **race condition**.

Adding `synchronized` to `enter()` puts an intrinsic lock on the `Gate` instance (`this`). Now `Thread-0` grabs the key, reads `0`, writes `1`, and hands the key back—only then can `Thread-1` enter, read `1`, and write `2`. Keep in mind that locks are **per object instance**: two different `Gate` objects have two separate keys and never block each other.

:::diagram
title: How synchronized prevents a race condition
caption: Only one thread can hold the object's intrinsic lock at a time; Thread-1 waits until Thread-0 exits the synchronized block.
lane: Thread-0 | acquires lock (this) | read 0 -> write 1 | releases lock -> Thread-1 enters
:::

### `Runnable` vs `Callable`

`Runnable.run()` returns `void` and cannot throw checked exceptions—it's for fire-and-forget work. `Callable<V>.call()` returns a typed value `V` and can declare `throws Exception`. Note that calling `task.call()` directly still runs on the caller's thread (`main`); to run a `Callable` in the background and collect its result later, you submit it to an `ExecutorService` (covered in the next chapter).

| | `Runnable` | `Callable<V>` | `synchronized` |
| --- | --- | --- | --- |
| What it is | Task with no return value | Task returning a value | Mutual-exclusion lock on an object |
| Signature | `void run()` | `V call() throws Exception` | `synchronized void enter()` |
| Typical use | Background work, logging | Computing a result asynchronously | Protecting shared mutable state |
| Common pitfall | Calling `run()` instead of `start()` | Expecting `call()` to spawn a thread | Forgetting the lock and losing updates |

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

- Calling `worker.run()` instead of `worker.start()`, which runs everything sequentially on `main` with zero concurrency.
- Calling `start()` twice on the same `Thread` object, which throws `IllegalThreadStateException` instead of restarting the task.
- Forgetting `join()` before printing or asserting shared state, causing `main` to read `inside()` before the worker threads have finished.
- Mutating a shared `int` across threads without `synchronized` (or `AtomicInteger`), silently losing updates in a race condition.
- Synchronizing on two different `Gate` instances while thinking they share one lock—each object has its own independent monitor.

## Summary

- `worker.run()` executes on the calling thread (`main`), whereas `worker.start()` creates a new thread (`Thread-0`).
- `join()` pauses the caller until the worker thread finishes so downstream reads see complete results.
- `synchronized` acquires the target object's intrinsic lock so `inside = inside + 1` never loses updates across threads.
- `Runnable` returns `void`, while `Callable<V>` returns a value and can throw checked exceptions.
- Calling `start()` more than once on the same `Thread` instance throws `IllegalThreadStateException`.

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
