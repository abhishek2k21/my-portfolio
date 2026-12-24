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

A thread's name, then a locked count. Guess the lines.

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

`run()` prints `main` because the caller is main. `start()` then `join()` prints `Thread-0`. That is this program's first extra thread. `SafeCount` shares one gate. Each `enter` adds one under the gate's lock. Both joins finish before the print. The line is 2. It is not a race between 1 and 2.

`call` returns a value and stays on main until there is a pool.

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

Try it yourself. `worker.run()` and `worker.start()` followed by `join()`. Which line is `main`? Which line is `Thread-0`?

:::answer
run() prints main, because it uses the current thread. start() then join() prints Thread-0, the new thread. join waits so the second line is not lost. start twice on the same Thread throws. A second run needs a new Thread.
:::

## Common mistakes

- Calling `run` and believing a new thread started.
- Calling `start` twice on one `Thread`.
- Printing from two threads and treating the order as a contract.
- Updating a shared `int` without `synchronized`.
- Expecting `Callable.call` to start a worker by itself.
- A second gate, and surprise that its lock does not cover the first.

## Summary

- **run.** `worker.run()` prints `main`. You stayed on the caller.
- **start.** `start` then `join` prints `Thread-0`. The work ran on a new thread.
- **join.** The wait gives the print an order. Without it the line can vanish.
- **synchronized.** Two enters on one gate finish at 2. The lock is the gate.
- **call.** `Callable.call` returns 21 on `main`. The pool is the next chapter.

Next, a pool runs a task. A concurrent map holds two fees. Two locks are always taken in the same order.

## Practice

1. `worker.run()` then `worker.start()` and `worker.join()`, and the runnable prints the current thread's name. What are the two lines?

:::answer
main, then Thread-0. run uses the thread that called it, which is main. start creates this program's first extra thread, named Thread-0. join waits for that thread so the second print happens before main moves on. The names are stable because each program runs in its own process.
:::

2. Two threads call `synchronized enter` on one gate, then both join, then `inside()` is printed. What is the number?

:::answer
2. Each enter adds one, and the lock stops the two adds from collapsing into one write. The print is on main after both joins, so it does not land between the updates. A gate without the synchronized method can lose the count. This one does not.
:::

## Interview Q&A

:::qa
What is the difference between start and run?
---
start tells the runtime to run run on a new thread. run is an ordinary method call on the current thread. In WhoRuns, run prints main and start prints Thread-0. join waits for the new thread so the second line is part of the output. start twice on the same Thread throws IllegalThreadStateException. Build a new Thread when the work must run again.
:::

:::qa
Why is enter synchronized?
---
inside = inside + 1 reads the field and writes it back. Two threads can both read the old value and both write the same new value, so one entry disappears. synchronized on enter holds the gate object's lock for the whole method. The second thread waits. After both joins the count is 2. A second gate object has a second lock, and this field is not safe from that other lock.
:::

:::qa
How is Callable different from Runnable?
---
Runnable.run returns void and does not throw a checked exception. Callable.call returns a value and can throw Exception. CallNow calls call on the main thread and prints 21, then main. The call does not start a worker. ExecutorService, which submits a Callable and returns a Future, is the next chapter. This chapter shows only the interface and the direct call.
:::

:::qa
Why join before printing the count?
---
start returns when the thread is scheduled, not when enter has finished. A print on main without join can run before both adds, or between them. join waits until that thread's run returns. Two joins, then one println, make the line 2 a fact instead of a race. The who-runs program also joins so Thread-0 prints before main finishes.
:::

:::qa
What does the method reference on the thread do?
---
gate::enter is a bound reference. The gate is chosen, and the thread calls enter on it. That matches Runnable, because enter returns void and takes no argument. It is the same idea as System.out::println in the method-references chapter. The lock is still the synchronized method. The reference only chooses which method runs.
:::
