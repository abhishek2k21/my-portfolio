---
title: Multithreading
slug: multithreading
section: java-core
description: start runs work on a new thread while run stays on the caller; synchronized protects compound updates and volatile guarantees visibility.
tags: [thread, runnable, synchronized, volatile]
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
- Marking a field `volatile` gives a *happens-before* visibility guarantee without locking: a read that comes after a `volatile` write sees that write. It promises ordering and visibility, not instant timing.

## How it works

### Why `start()` creates a thread and `run()` does not

When you write `new Thread(task)`, Java only allocates a `Thread` object on the heap—no new execution thread exists yet. Everything depends on which method you call next:

```java
worker.run();   // normal method call on the caller thread (e.g. "main")
worker.start(); // asks the JVM/OS for a new thread (e.g. "Thread-0") to run()
worker.join();  // caller pauses here until worker finishes
```

Think of `worker.run()` like reading a recipe yourself—`main` does the work and nothing runs in parallel. Calling `worker.start()` hires a second cook (`Thread-0`) and returns immediately, so `main` keeps moving unless you call `worker.join()` to wait for the cook to finish. Also, a `Thread` can only be started once; calling `start()` a second time throws `IllegalThreadStateException`.

### Tracing a race condition and how `synchronized` fixes it

Why does `inside = inside + 1` break when two threads call it at once? Because in bytecode it isn't one atomic step—it's three: read `inside` from memory, add `1` in a CPU register, and write the result back.

If `Thread-0` and `Thread-1` both enter at the same instant, `Thread-0` reads `0`, gets paused by the OS scheduler, and `Thread-1` also reads `0`. Both compute `1` and write `1`. Two people walked through the gate, yet `inside` says `1`. That bug is a **race condition**.

Adding `synchronized` to `enter()` puts an intrinsic lock on the `Gate` instance (`this`). Now `Thread-0` grabs the key, reads `0`, writes `1`, and hands the key back—only then can `Thread-1` enter, read `1`, and write `2`. Keep in mind that locks are **per object instance**: two different `Gate` objects have two separate keys and never block each other.

### `static synchronized` and reentrancy

A `static synchronized` method has no `this`, so it locks the **`Class` object** (`LockRules.class`). There is one such lock per class, shared by every caller. Intrinsic locks are also **reentrant**: a thread that already holds a lock can acquire it again, so a `synchronized` method can call another `synchronized` method on the same object without deadlocking itself.

```java LockRules.java run
public class LockRules {
    static int total;

    // static synchronized locks LockRules.class, not an instance
    static synchronized void add() { total = total + 1; }

    static synchronized void showClassLock() {
        System.out.println("class lock held: " + Thread.holdsLock(LockRules.class));
    }

    // outer() holds the lock on this and re-enters it through inner()
    synchronized void outer() { inner(); }

    synchronized void inner() {
        System.out.println("re-entered same lock: " + Thread.holdsLock(this));
    }

    public static void main(String[] args) throws Exception {
        Runnable work = () -> { for (int i = 0; i < 1000; i++) add(); };
        Thread a = new Thread(work);
        Thread b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("total=" + total);
        showClassLock();
        new LockRules().outer();
    }
}
```

**Expected output**

```output
total=2000
class lock held: true
re-entered same lock: true
```

:::diagram
title: How synchronized prevents a race condition
caption: Only one thread can hold the object's intrinsic lock at a time; Thread-1 waits until Thread-0 exits the synchronized block.
lane: Thread-0 | acquires lock (this) | read 0 -> write 1 | releases lock -> Thread-1 enters
:::

### Visibility, `volatile`, and happens-before

Mutual exclusion is only half of thread safety—the other half is **memory visibility**. Modern CPUs keep values in per-core caches and registers, and the JIT compiler can hoist repeated reads out of a loop. If Thread A writes `ready = true` to a plain non-`volatile` `boolean`, Thread B spinning on `while (!ready)` might read a stale `false` from its core cache forever and never notice the change.

Marking the field `private static volatile boolean ready` fixes visibility:
- The JIT may not cache a `volatile` read in a register, so a reader cannot get stuck on an old value forever. Once the `volatile` write has happened, a read that comes after it is guaranteed to see it. This is a visibility guarantee, not a promise about instant timing.
- In the Java Memory Model, a `volatile` write establishes a **happens-before** edge to any subsequent `volatile` read of that field that observes the write. Any plain fields written *before* `ready = true` (like `payload = 42`) are guaranteed visible to the thread that reads `ready == true`.

However, `volatile` **does not make `count++` atomic**. Because `count++` is still a three-step read-modify-write, two threads can both read the same value `0`, both compute `1`, and both write `1`. Use `volatile` for one-writer status flags (`ready`, `shutdownRequested`); use `synchronized` (or `AtomicInteger`) for compound updates. `AtomicInteger` is covered in detail in ch49; for now, just remember the name.

### `Runnable` vs `Callable`

`Runnable.run()` returns `void` and cannot throw checked exceptions—it's for fire-and-forget work. `Callable<V>.call()` returns a typed value `V` and can declare `throws Exception`. Note that calling `task.call()` directly still runs on the caller's thread (`main`); to run a `Callable` in the background and collect its result later, you submit it to an `ExecutorService` (covered in the next chapter).

| | `Runnable` | `Callable<V>` | `synchronized` | `volatile` |
| --- | --- | --- | --- | --- |
| What it is | Task with no return value | Task returning a value | Mutual-exclusion lock + visibility | Visibility + *happens-before* (no lock) |
| Signature | `void run()` | `V call() throws Exception` | `synchronized void enter()` | `private volatile boolean ready` |
| Typical use | Background work, logging | Computing a result asynchronously | Compound updates (`count++`) | Status flags read across threads |
| Common pitfall | Calling `run()` instead of `start()` | Expecting `call()` to spawn a thread | Synchronizing on different instances | Assuming `volatile` makes `count++` atomic |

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

And here, a `volatile boolean` flag hands off `payload = 42` safely from `writer` to `reader` via *happens-before*.

```java VolatileFlagDemo.java run
public class VolatileFlagDemo {
    private static int payload = 0;
    private static volatile boolean ready = false;

    public static void main(String[] args) throws Exception {
        // volatile write to ready happens-before a volatile read that sees true
        Thread writer = new Thread(() -> {
            payload = 42;
            ready = true;
        });
        Thread reader = new Thread(() -> {
            while (!ready) {
                Thread.onSpinWait();
            }
            System.out.println("ready=" + ready + ", payload=" + payload);
        });
        reader.start();
        writer.start();
        writer.join();
        reader.join();
    }
}
```

**Expected output**

```output
ready=true, payload=42
```

- Because `ready` is `volatile`, `payload = 42` happens-before `ready = true`, which happens-before `reader` seeing `ready == true`—guaranteeing `payload` prints `42`.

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
- Marking a counter `volatile` and assuming `count++` is thread-safe—`volatile` only guarantees visibility, not atomic read-modify-write.

## Summary

- `worker.run()` runs on the caller thread (`main`), while `worker.start()` spawns a new thread once (a second `start()` throws `IllegalThreadStateException`).
- `join()` pauses the caller until the worker thread finishes so downstream reads see complete results.
- `synchronized` acquires the target object's intrinsic lock so compound updates like `inside = inside + 1` never lose increments; `static synchronized` locks the `Class` object, and a thread can re-acquire a lock it already holds (reentrancy).
- `volatile` guarantees cross-thread visibility and a *happens-before* write-to-read edge for flags, but does not make `count++` atomic.
- `Runnable` returns `void`, while `Callable<V>` returns a value and can throw checked exceptions.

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

:::qa
What does volatile guarantee, and why doesn't it make count++ thread-safe?
---
`volatile` creates a *happens-before* relationship: a `volatile` read that comes after a `volatile` write is guaranteed to see that write (and the plain writes made before it). It is about visibility and ordering, not instant timing. However, `count++` is a three-step read-modify-write: two threads can still read the same value and overwrite each other, so compound updates require `synchronized` or `AtomicInteger`.
:::

### Say this in the interview:

- "Calling `thread.start()` spawns a new execution stack that runs `run()`, whereas calling `thread.run()` directly executes synchronously on the caller's thread."
- "`volatile` guarantees cross-thread visibility and a *happens-before* edge from write to read, though compound updates like `count++` still require `synchronized` or `AtomicInteger`."
- "`Callable<V>` improves on `Runnable` when background work needs to return a typed value or throw checked exceptions."
