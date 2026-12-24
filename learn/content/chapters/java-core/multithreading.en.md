---
title: Multithreading
slug: multithreading
section: java-core
description: start runs work on a new thread. run stays on the caller. synchronized makes two enters update one counter.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

Counting entries on a single thread is straightforward, but the count can go wrong the moment a second thread starts adding to it. If both threads read the same number and both write the same new value back, one increment is silently lost. In interviews, you are expected to explain `start` versus `run`, `Runnable` (no return value) versus `Callable` (returns a value), and why `synchronized` is needed on a shared update. Where you'll see this in a real job: two turnstiles updating one shared visitor counter, where the final count is printed after both have finished.

## Definition

A `Thread` is an independent path of execution, while a `Runnable` represents the task to run (`run` returns `void` and cannot throw checked exceptions). Calling `start` asks the JVM to execute `run` on a brand-new thread, whereas calling `run` directly just executes it on the current thread like any normal method. Adding `synchronized` to a method means only one thread at a time can execute it on that object, forcing any other thread to wait until the first finishes updating the shared field.

Tiny example: `worker.run()` prints `main`, whereas `worker.start()` followed by `join()` prints `Thread-0`.

## How it works

### start and run

Creating `new Thread(runnable)` does not start any work yet—it only constructs the `Thread` object. Calling `worker.run()` runs the `Runnable` on the calling thread, so `Thread.currentThread().getName()` prints `main`. Calling `worker.start()` schedules a new thread (named `Thread-0` here, the program's first extra thread) to execute `run`. Calling `join()` makes `main` wait until that thread finishes; without `join()`, `main` could exit before `Thread-0` prints, or lines could appear in an unpredictable order.

The first example uses an anonymous class from the nested-classes chapter so the `run` method is explicit on the page, though a lambda works too because `Runnable` is a functional interface with one abstract method. Never call `start()` twice on the same `Thread` object—that throws `IllegalThreadStateException`; create a new `Thread` if you need to run the task again.

### A shared counter

Inside `Gate.enter()`, `inside = inside + 1` is not a single atomic step: it reads `inside`, adds `1`, and writes the result back. Two threads can interleave those steps, both reading `0` and both writing `1`, which loses an entry. Marking `enter()` as `synchronized` acquires the `Gate` object's lock for the entire method so the second thread must wait. After both `join()` calls finish, `gate.inside()` is guaranteed to be `2`.

Notice that the threads are created with `gate::enter`, a bound method reference where the target `gate` object is already fixed, so both threads call `enter` on that exact same `Gate` instance. Keep in mind that `synchronized` locks on a specific object instance: two separate `Gate` objects have two separate locks and will not block each other.

### Callable, still on this thread

Unlike `Runnable.run`, which returns `void`, `Callable<Integer>` defines a `call()` method that can return a value (like `21`) and throw `Exception`. Calling `task.call()` directly still runs on the `main` thread, just like `run()` did. To run a `Callable` on a background worker thread, you submit it to a thread pool—which is the topic of the next chapter. Here we call it directly so you can see the `Callable` return value before introducing pools.

Never rely on print order across two threads unless you synchronize or `join` before printing. In `WhoRuns`, `run()` completes before `start()`, and `join()` completes before `main` exits, so `main` always prints before `Thread-0`. In `SafeCount`, `main` prints `inside()` only after both worker threads have joined.

| | Runnable | Callable | synchronized |
| --- | --- | --- | --- |
| What it is | Work with no result | Work that returns a value | One thread at a time in a method |
| Syntax | `void run()` | `Integer call()` | `synchronized void enter()` |
| When to use | A side effect, a log line | A fee, a count you need back | A shared counter on one object |
| Performance or memory | A new Thread per start | Same, until a pool exists | The lock is the object |
| Common pitfall | Calling run and thinking you started a thread | Expecting call to start a thread by itself | Forgetting the lock and losing an increment |

Which one should you pick? No result: `Runnable` and `start`. A result on this thread: `Callable.call`. A field two threads update: `synchronized` on the method that updates it.

A data race is not a compile error. The program can look right and still drop a count. The sample uses the lock so the printed 2 is the real total. The next chapter adds a pool and a concurrent map. That does not replace this lock for a simple counter.

## Example

First we check which thread executes `run()` versus `start()`, and then we synchronize a shared counter across two threads. Predict the output before reading below.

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

In `WhoRuns`, `worker.run()` prints `main` because it executes on the calling thread, whereas `worker.start()` followed by `join()` runs on the program's first extra thread and prints `Thread-0`. In `SafeCount`, both threads share a single `Gate` instance, and each `enter()` call increments `inside` under that gate's lock. Waiting on both `join()` calls before printing guarantees the output is `2` rather than a race between `1` and `2`.

Next, `Callable.call()` returns a value while still running on `main` until we introduce a thread pool.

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

Try it yourself: if you call `worker.run()` and then `worker.start()` followed by `join()`, which line prints `main` and which prints `Thread-0`?

:::answer
`worker.run()` prints `main` because it executes directly on the calling thread, while `worker.start()` followed by `join()` prints `Thread-0` from the newly created thread. Calling `join()` ensures `main` waits so the second line is not missed. Remember never to call `start()` twice on the same `Thread`—create a new `Thread` if you want to run it again.
:::

## Common mistakes

- Calling `run()` directly and assuming a new thread was started.
- Calling `start()` twice on the same `Thread` instance, which throws `IllegalThreadStateException`.
- Printing from two concurrent threads without `join()` or synchronization and expecting a fixed output order.
- Updating a shared `int` field across threads without `synchronized` or an atomic type.
- Expecting `Callable.call()` to spawn a background worker on its own without an `ExecutorService`.
- Creating a second `Gate` instance and expecting its lock to protect the first instance's counter.

## Summary

- **Direct `run()`.** `worker.run()` stays on the caller thread and prints `main`.
- **New thread with `start()`.** `worker.start()` followed by `join()` runs on a new thread and prints `Thread-0`.
- **Ordering with `join()`.** `join()` makes `main` wait for the worker thread to finish before continuing.
- **Mutual exclusion with `synchronized`.** Two `enter()` calls on the same `Gate` safely reach `2` because only one thread holds the gate's lock at a time.
- **Returning values with `Callable`.** `Callable.call()` returns `21` on `main` here; running it asynchronously with a thread pool comes in the next chapter.

Next, a pool runs a task, a concurrent map holds two fees, and two locks are always taken in the same order.

## Practice

1. You call `worker.run()`, then `worker.start()` and `worker.join()`, where the `Runnable` prints `Thread.currentThread().getName()`. What are the two printed lines?

:::answer
`main`, followed by `Thread-0`. `run()` executes on the calling thread (`main`), while `start()` creates the program's first extra thread (`Thread-0`). Calling `join()` ensures `main` waits for `Thread-0` to finish printing before moving on.
:::

2. Two threads call `synchronized enter()` on the same `Gate` instance, both join, and then `inside()` is printed. What is the output?

:::answer
`2`. Each `enter()` adds `1`, and the `synchronized` lock prevents both threads from reading `0` and overwriting each other's update. Because `main` prints after both `join()` calls complete, it always observes the final total of `2`.
:::

## Interview Q&A

:::qa
What is the difference between start() and run()?
---
`start()` asks the JVM to create a new thread and execute `run()` on it, whereas calling `run()` directly is just an ordinary method call on the current thread. In `WhoRuns`, `worker.run()` prints `main` and `worker.start()` prints `Thread-0` (with `join()` waiting for it to finish). Calling `start()` twice on the same `Thread` throws `IllegalThreadStateException`; create a new `Thread` to run the task again.
:::

:::qa
Why is enter() marked synchronized?
---
`inside = inside + 1` is a read-modify-write sequence, not a single atomic operation. Without locking, two threads can both read `0` and both write `1`, losing an increment. Marking `enter()` as `synchronized` acquires the `Gate` object's lock for the entire method so the second thread waits, guaranteeing a final count of `2` after both joins. Note that a separate `Gate` object has its own independent lock.
:::

:::qa
How is Callable different from Runnable?
---
`Runnable.run()` returns `void` and cannot throw checked exceptions, whereas `Callable.call()` returns a typed result and can throw `Exception`. In `CallNow`, calling `task.call()` directly still runs on `main` and prints `21` followed by `main`. To run a `Callable` on a background thread and retrieve a `Future`, you submit it to an `ExecutorService` (covered in the next chapter).
:::

:::qa
Why call join() before printing the count?
---
`start()` returns as soon as the thread is scheduled, not when `enter()` has finished. Printing on `main` without `join()` could run before either thread finishes or right between their updates. Waiting on both `join()` calls guarantees that both increments are complete before `inside()` is printed.
:::

:::qa
What does the method reference gate::enter do here?
---
`gate::enter` is a bound method reference tied to the specific `gate` instance, so both threads invoke `enter()` on that exact same object. Because `enter()` takes no arguments and returns `void`, it matches `Runnable`'s `run()` signature. The thread safety still comes from `synchronized` on `enter()`, while the method reference simply supplies the target method.
:::
