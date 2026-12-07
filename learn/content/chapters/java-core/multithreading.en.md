---
title: Multithreading
slug: multithreading
section: java-core
description: Thread, start versus run, join, and synchronized so a count stays exact.
tags: [thread, synchronized, join]
---

## Why it matters

Two people can work from the same pot in one kitchen. They are not two separate restaurants. A process is a separate program, with its own memory. A thread is another stream of work inside that same program. Both threads share the heap. That is why both can see the same `count`. Sharing is fast, and it is also a source of mistakes.

This chapter asks three questions. Why does `start` create a new thread, and why is a direct call to `run` not the same thing? Why does `join` stop `main` until the worker is finished? Why can two threads lose updates on the same `count = count + 1`, and why does `synchronized` bring the result to 2000 in the sample?

There are two programs. The first makes a worker print `worker`, calls `join`, then prints `main`. That order stays. The second adds 1000 and 1000 from two threads and prints `2000`. `sleep` is not in this sample. Never call `Thread.stop`.

In a backend, two requests can change a counter at the same time. The next chapter has the larger form: a pool and locks. Here, first see how a new thread starts, how `main` waits for it, and how a shared number stays exact.

## Definition

A Thread runs a Runnable. start begins the new thread. run would run the body on the caller instead. join waits until that thread finishes. synchronized lets only one thread at a time run a block, so a shared counter does not lose updates. ThreadLocal gives each thread its own slot. set and get on one thread do not see another thread's value. remove clears the slot.

## Example

Brute force starts a thread and prints the shared counter without waiting and without a lock. The number is sometimes short. The better step adds join so main waits, and synchronized so the increments are not lost. The optimal place for a value that must not leak across tasks on a pool is ThreadLocal, plus remove when the task ends. A pool thread is reused. A forgotten ThreadLocal value rides into the next task.

#### 1.1 A thread is not a process

. Picturing many workers during that sale is an analogy for threads.. This section does not claim a private thread model.

#### 1.2 start not run

`start` happens once on a `Thread` object. A second time throws `IllegalThreadStateException`. If there is new work, build a new `Thread`. A terminated thread does not start again.

#### 2.1 Wait until work finishes

`join` can throw the checked `InterruptedException`. If someone interrupts the thread, the wait can break. `main` in the sample says `throws Exception`, so that exception is declared. For a lesson that is enough. `SafeCount` also says `throws Exception` because it has two `join` calls.

`main` is itself a thread. `println` happens on the line where you write it. Reaching the return of the method is not a promise about print order, because the worker can print before or after that. If you need an order, write `join`.

```java JoinDemo.java run
public class JoinDemo {
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println("worker"));
        worker.start();
        // main waits here until worker has printed
        worker.join();
        System.out.println("main");
    }
}
```

**Expected output**

```output
worker
main
```

Until `new Thread`, the state is new. After `start`, the worker is runnable. During `join`, main is waiting. The worker prints and becomes terminated. Then main writes `main` on the next line. The two lines are in this order because the second line is after `join`.

```bash
javac JoinDemo.java
java JoinDemo
```

The lambda's `println` happens once. A second thread does not write `worker` a second time. If `main` appears first in the output, `join` has been removed or something other than `start` happened. In the sample the order is `start`, then `join`, then print.

... `JoinDemo` is that lesson..

#### 2.2 sleep only mentioned

`sleep` can also throw `InterruptedException`. The sample does not use it, so there is no separate catch for that exception. The exception from `join` is covered by `throws Exception`. This is enough here: sleep is a pause, not a promise that work has finished. There is no pause in the sample.

> Remember: a new thread is created by start, not by run. Wait for the finish with join. Never call Thread.stop.

#### 3.1 A race in words

`volatile` does not save this lost update. It helps the latest value become visible to threads. Read, add, and write are still three steps. Two threads can still read the same 10. The cure in this program is not `volatile`. The cure is that only one thread runs `add` at a time.

The shared-count picture is an analogy... The sample's 2000 is the lesson's arithmetic, 1000 plus 1000..

#### 3.2 synchronized

```java SafeCount.java run
public class SafeCount {
    static int count = 0;

    static synchronized void add() {
        // Only one thread runs this body at a time
        count = count + 1;
    }

    public static void main(String[] args) throws Exception {
        Thread first = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(count);
    }
}
```

**Expected output**

```output
2000
```

`first.start()` and `second.start()` are both new threads. `run()` was not called directly. Both loops pass through `add`. `count` is printed only after both `join` calls. 1000 and 1000 make 2000. That number is this program's promise, not a lucky run.

### ThreadLocal

Each thread gets its own slot. `set` on one thread does not change `get` on another. `remove` clears the slot so a pooled thread does not keep an old value.

```java ThreadLocalDemo.java run
public class ThreadLocalDemo {
    static final ThreadLocal<String> user = new ThreadLocal<>();

    public static void main(String[] args) throws Exception {
        // the worker's value stays on the worker
        user.set("main-user");
        Thread worker = new Thread(() -> {
            user.set("worker-user");
            System.out.println(user.get());
        });
        worker.start();
        worker.join();
        System.out.println(user.get());
        user.remove();
        System.out.println(String.valueOf(user.get()));
    }
}
```

**Expected output**

```output
worker-user
main-user
null
```


## Dry run

JoinDemo prints worker. main started the thread, join waited, and the word worker was printed by the worker before main continued. SafeCount prints 2000. Two tasks added 1000 each, and the lock kept every add. ThreadLocalDemo prints worker-user, then main-user, then null. The worker set its own slot. main's slot was still main-user after join. remove made the next get null.

## Common mistakes

- Calling run instead of start. No new thread begins.
- A shared counter with no synchronized and no atomic, then trusting 2000.
- join missing, so main prints before the worker has finished.
- set on a ThreadLocal in a pool and no remove. The next task sees the old user.

## Summary

- **1. Thread and Runnable.** Another process does not write that memory directly.
- **2. join.** `worker.join()` says: stay on this line until the worker is terminated.
- **3. Shared data.** Two threads can do these three steps at the same time.
- a new thread is created by start, not by run. Wait for the finish with join. Never call Thread.stop.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. How is a thread different from a process? Why does `count` look like one variable to two threads?

:::answer
**Answer:** A thread is one path of execution inside a process. A process is the running program, with its own heap. Two threads of that one process share the heap, so the static `count` is one variable, not a private copy in each thread.

```java ThreadShareAnswer.java run
public class ThreadShareAnswer {
    static int count = 7;

    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println(count));
        worker.start();
        // Same process, so the static count is one variable for both threads
        worker.join();
        System.out.println(count);
    }
}
```

```output
7
7
```
:::

2. When do `new`, `runnable`, `blocked`, `waiting`, and `terminated` apply in this program?

:::answer
**Answer:** `new` is the `Thread` object before `start`. `runnable` means the thread is running or ready to run. `blocked` means it is waiting to enter a monitor another thread still holds. `waiting` means it is parked with no timeout, as `Object.wait` and `join` do.

```java ThreadStateAnswer.java run
public class ThreadStateAnswer {
    public static void main(String[] args) throws Exception {
        Thread fresh = new Thread(() -> { });
        // Sample each state name without leaving a thread parked
        System.out.println(fresh.getState());
        System.out.println(Thread.currentThread().getState());
        Object gate = new Object();
        Thread blocked = new Thread(() -> {
            synchronized (gate) {
                gate.notifyAll();
            }
        });
        synchronized (gate) {
            blocked.start();
            while (blocked.getState() != Thread.State.BLOCKED) {
                Thread.onSpinWait();
            }
            System.out.println(blocked.getState());
        }
        blocked.join();
        Object lock = new Object();
        Thread parked = new Thread(() -> {
            synchronized (lock) {
                lock.notifyAll();
                try {
                    lock.wait();
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        synchronized (lock) {
            parked.start();
            lock.wait();
        }
        while (parked.getState() != Thread.State.WAITING) {
            Thread.onSpinWait();
        }
        System.out.println(parked.getState());
        synchronized (lock) {
            lock.notifyAll();
        }
        parked.join();
        fresh.start();
        fresh.join();
        System.out.println(fresh.getState());
    }
}
```

```output
NEW
RUNNABLE
BLOCKED
WAITING
TERMINATED
```
:::

3. What is the difference between `start` and `run`? Why can the output still show `worker` then `main` when you call `run` directly, and still be wrong?

:::answer
**Answer:** `start` asks the JVM to run the body on a new thread. `run` is an ordinary call on the current thread.

```java StartVsRunAnswer.java run
public class StartVsRunAnswer {
    public static void main(String[] args) throws Exception {
        Thread direct = new Thread(() -> System.out.println("direct:" + Thread.currentThread().getName()));
        // run stays on the caller. start schedules the body on a new thread.
        direct.run();
        Thread started = new Thread(() -> System.out.println("started:" + Thread.currentThread().getName()));
        started.start();
        started.join();
        System.out.println("main:" + Thread.currentThread().getName());
    }
}
```

```output
direct:main
started:Thread-1
main:main
```
:::

## Interview Q&A

:::qa
What is the difference between a thread and a process?
---
A process is the whole program, with its own memory. Another process does not see its `count` directly. A thread is another stream of work inside that same process. The heap is shared, and the stack is separate. That is why two threads see one static `count` and can also damage it.
:::

:::qa
What is the difference between start and run?
---
`start` asks for a new thread, and `run` executes on that thread. `main` can move to the next line even while the worker is still working. A direct call to `run` does the work on the same thread that called it. No new thread is created.
:::

:::qa
Why does join make the output worker then main?
---
`join` does not return until the worker is terminated. The worker prints first, then finishes. Only after that does `main` run its `println`. The order is a promise. During `join`, main is waiting. The worker goes from runnable to terminated. Without `join`, `main` can print first. A small race hides many times and shows up once.
:::

:::qa
Why is sleep absent from the samples in this chapter?
---
`sleep` pauses the current thread for a time. That is timed waiting. It is not proof that another thread has finished. People hope that after sleep the worker will have printed. On a slow run that hope breaks. The expected output starts to depend on time. Waiting is done with `join`.
:::

:::qa
How does a race condition happen on count?
---
`count = count + 1` is read, add, write. Two threads can read the same number and both write the same next number. One of the two adds is lost. Instead of 2000 you can see a smaller number, and a different one on the next run.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Concurrency](https://docs.oracle.com/javase/tutorial/essential/concurrency/index.html)
2. [Defining and starting a thread](https://docs.oracle.com/javase/tutorial/essential/concurrency/runthread.html)
3. [Synchronization](https://docs.oracle.com/javase/tutorial/essential/concurrency/sync.html)
4. [ThreadLocal](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/ThreadLocal.html)
5. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
6. [Join](https://docs.oracle.com/javase/tutorial/essential/concurrency/join.html)
