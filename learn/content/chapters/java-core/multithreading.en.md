---
title: Multithreading
slug: multithreading
section: java-core
description: start runs work on a new thread. run stays on the caller. synchronized makes two enters update one counter. Callable.call returns a value on the current thread.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

A gate that counts entries on one thread is easy to read and easy to get wrong the moment a second thread adds too. The count can skip a value if both threads read the same number and both write it back. Interviewers want `start` versus `run`, a `Runnable` with no return value, a `Callable` that returns one, and `synchronized` on the shared update. Where you'll see this in a real job: two turnstiles, one counter, and a print that happens only after both have entered.

## Definition

A `Thread` is a path of execution. A `Runnable` is the work, a `run` method with no result and no checked exception. `start` asks the runtime to call `run` on a new thread. Calling `run` yourself stays on the current thread. `synchronized` means only one thread at a time may be inside that method on that object.

Think of two people writing the same tally mark on one slip. If they both read "1" and both write "2", the slip says 2 and one person was not counted. A lock on the slip means the second person waits until the first has finished the mark.

Tiny example: `worker.run()` prints `main`. `worker.start()` then `join` prints `Thread-0`.

## How it works

### start and run

`new Thread(runnable)` does not run the work. It only builds the thread object. `run()` on that object calls the runnable on the current thread, so `Thread.currentThread().getName()` is `main`. `start()` schedules the work. The new thread's name is `Thread-0` for the first thread this program starts. `join()` waits until that thread's `run` has returned, so the print is not a race. Without `join`, the main thread could end before the line appears, or the lines could arrive in an order a test cannot lock. This sample joins, then the program ends.

The anonymous class is the form from the nested-classes chapter. The runnable has one method. A lambda would also match `Runnable`, because `run` is the single abstract method. This first program uses the anonymous class so the `run` method is visible on the page.

`start` twice on the same `Thread` throws `IllegalThreadStateException`. You build a new `Thread` for a second run. The sample starts once.

### A shared counter

`Gate.enter` does `inside = inside + 1`. Two threads can interleave that read and that write. Both can read 0, both can write 1, and the gate reports 1 person. `synchronized` on `enter` takes the lock of the gate object for the whole method. The second thread waits. After both `join` calls, `inside()` is 2. The print is outside the threads, on main, after both joins, so it is a single line and it is 2.

The threads are built with `gate::enter`. That method reference is the bound form from the method-references chapter. The gate object is already chosen. Each thread calls `enter` on that same gate.

`synchronized` is not a magic stamp on the class. It guards the method, or a block, on one object. A second gate has a second lock. Two threads on two gates do not wait for each other. This program has one gate.

### Callable, still on this thread

`Runnable.run` returns void. `Callable<Integer>` has `call` and may return 21. Calling `task.call()` yourself runs on `main`, the same way `run()` did. The name prints `main`. A pool that runs `call` on a worker is the next chapter. This chapter shows the interface and the direct call so you can see the return value without a pool. `call` is allowed to throw `Exception`. `main` declares `throws Exception`.

Do not print from two threads and expect a fixed order unless you `join` first and print after. The safe-count program prints once, after both joins. The who-runs program prints inside `run`, but `run()` happens before `start()`, and `join()` happens before main continues, so the two names are ordered.

| | Runnable | Callable | synchronized |
| --- | --- | --- | --- |
| What it is | Work with no result | Work that returns a value | One thread at a time in a method |
| Syntax | `void run()` | `Integer call()` | `synchronized void enter()` |
| When to use | A side effect, a log line | A fee, a count you need back | A shared counter on one object |
| Performance or memory | A new Thread per start | Same, until a pool exists | The lock is the object |
| Common pitfall | Calling run and thinking you started a thread | Expecting call to start a thread by itself | Forgetting the lock and losing an increment |

Which one should you pick? No result, `Runnable` and `start`. A result you need on this thread, `Callable.call`. A field two threads update, `synchronized` on the method that updates it.

A data race is not a compile error. The program can look right and still drop a count. The sample uses the lock so the printed 2 is the real total. The next chapter adds a pool and a concurrent map. It does not replace this lock for a simple counter.

## Example

The thread name, then a locked count. Guess the lines.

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

`run()` prints `main` because the caller is main. `start()` then `join()` prints `Thread-0`, the first thread this program starts. `SafeCount` shares one gate. Each `enter` adds one under the gate's lock. Both joins finish before the print, so the line is 2, not a race between 1 and 2.

`call` returns a value and stays on main until a pool exists.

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

Try it yourself. `worker.run()` versus `worker.start()` followed by `join()`. Which line is `main`, and which is `Thread-0`?

:::answer
run() prints main, because it uses the current thread. start() then join() prints Thread-0, the new thread. join waits so the second line is not lost. Calling start twice on that same Thread throws. A second run needs a new Thread.
:::

## Common mistakes

- Calling `run` and believing a new thread started.
- Calling `start` twice on one `Thread`.
- Printing from two threads and treating the order as a contract.
- Updating a shared `int` with no `synchronized`.
- Expecting `Callable.call` to start a worker by itself.
- A second gate, and surprise that its lock does not cover the first.

## Summary

- **run.** `worker.run()` prints `main`. You stayed on the caller.
- **start.** `start` then `join` prints `Thread-0`. The work ran on a new thread.
- **join.** The wait makes the print ordered. Without it the line can vanish.
- **synchronized.** Two enters on one gate finish at 2. The lock is the gate.
- **call.** `Callable.call` returns 21 on `main`. A pool is the next chapter.

Next, a pool runs the task, a concurrent map holds two fees, and two locks are always taken in the same order.

## Practice

1. `worker.run()` then `worker.start()` and `worker.join()`, and the runnable prints the current thread name. What are the two lines?

:::answer
main, then Thread-0. run uses the thread that called it, which is main. start creates the first extra thread in this program, named Thread-0. join waits for that thread so the second print happens before main moves on. The names are stable because each program runs in its own process.
:::

2. Two threads call `synchronized enter` on one gate, then both are joined, then `inside()` is printed. What is the number?

:::answer
2. Each enter adds one, and the lock stops the two adds from collapsing into one write. The print is on main after both joins, so it is not interleaved with the updates. A gate with no synchronized method can lose a count. This one does not.
:::

## Interview Q&A

:::qa
What is the difference between start and run?
---
start asks the runtime to call run on a new thread. run is an ordinary method call on the current thread. In WhoRuns, run prints main and start prints Thread-0. join waits for the new thread so the second line is part of the output. start twice on the same Thread throws IllegalThreadStateException. Build a new Thread if the work must run again.
:::

:::qa
Why is enter synchronized?
---
inside = inside + 1 reads a field and writes it back. Two threads can both read the old value and both write the same new value, so one entry disappears. synchronized on enter holds the gate object's lock for the whole method. The second thread waits. After both joins the count is 2. A different gate object has a different lock and does not protect this field.
:::

:::qa
How is Callable different from Runnable?
---
Runnable.run returns void and does not throw a checked exception. Callable.call returns a value and may throw Exception. CallNow calls call on the main thread and prints 21, then main. The call does not start a worker. ExecutorService, which submits a Callable and returns a Future, is the next chapter. This chapter only shows the interface and the direct call.
:::

:::qa
Why join before printing the count?
---
start returns as soon as the thread is scheduled, not when enter has finished. A print on main without join can run before either add, or between them. join blocks until that thread's run returns. Two joins, then one println, make the line 2 a fact instead of a race. The who-runs program also joins so Thread-0 is printed before main ends.
:::

:::qa
What does a method reference do on a Thread?
---
gate::enter is a bound reference. The gate is chosen, and the thread calls enter on it. That matches Runnable, because enter returns void and takes no arguments. It is the same idea as System.out::println in the method-references chapter. The lock is still the synchronized method. The reference only chooses which method runs.
:::
