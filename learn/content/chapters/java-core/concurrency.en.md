---
title: Concurrency
slug: concurrency
section: java-core
description: ExecutorService, AtomicInteger, and how lock order avoids deadlock.
tags: [executor, atomic, deadlock]
---

## Why it matters

In the multithreading chapter you built one `Thread` and waited for it with `join`. Concurrency takes that same idea and gives it the shape of everyday backend work. Creating a new thread for every small request is expensive. If two people increase one shared counter at the same time, one count can disappear. If you take two locks in opposite order, the program can stop forever.

This chapter asks three questions. How does `ExecutorService` run a pool, and how does `Future` hold the result? How does `AtomicInteger` turn an increment into one safe step? How does the order of two locks create a deadlock, and how does one shared order break that circle?

The programs are small, and both of them finish. The output is written below. I will explain deadlock with a story: two friends, two pens. That scene does not become a program that runs here, because that scene never returns. The code on this page prints and then stops. Think first, then match the output.

## Definition

ExecutorService is a pool of threads. You submit work and you do not call new Thread for every task. An AtomicInteger increments without a lost update. A lock guards a block. Two locks taken in opposite orders can deadlock: each thread holds one and waits for the other. shutdown asks the pool to stop taking work.

## Example

Brute force creates a thread per task and shares an int. The better step is a pool plus an atomic counter. The optimal lock order is one order, written down, used everywhere. A pool of one thread is enough to learn submit. A larger pool does not change the call. Deadlock is not fixed by waiting longer. It is fixed by not taking the locks in two orders.

#### 1.1 ExecutorService

`Executors.newSingleThreadExecutor()` keeps a single worker. Tasks sit in a queue. The task submitted first runs first, because there is one worker. Later, `newFixedThreadPool` is the same idea, with more workers. One worker is enough in this chapter. The output stays easy to guess, and you can see the pool's contract without a race.

`ExecutorService` is an interface. `Executors` is a helper class that builds common pools. You write your code against the interface. If the pool size changes later, the `submit` line can stay the same. That small habit helps in a large service, because the thread policy stays in one place and the business code stays in another.

The task below is a lambda that returns `21`. Lambdas were a topic in an earlier chapter. Here you only need to see this: that small function does not run on your `main` thread. It runs on the pool's worker. `main` only hands over the task and asks for the result.

. The sample uses one worker so the lesson stays easy to read..

#### 1.2 Future and shutdown

`submit` returns a `Future` at once. A `Future` is a receipt. Whether the work has started or is still in the queue, the receipt is already in your hand. `get` waits on that receipt and brings the result. In this program the result is `21`. `get` does not move to the next line until the task returns.

If an exception happens inside the task, `get` wraps it in `ExecutionException` and throws that. In this file the lambda only returns a number, so that wrapping is not visible. `main` says `throws Exception` because `get` can throw a checked exception. You catch it, or you declare it on the method. Declaring it is enough here.

Remember the order: first `submit`, then `get`, then `shutdown`. Take the result, then stop the pool. `shutdownNow` is different. It tries to interrupt work that is in progress. This file uses a soft `shutdown`, so the task can give its `21` and the program can end.

```java PoolDemo.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class PoolDemo {
    public static void main(String[] args) throws Exception {
        // One worker runs the task. get waits, then the pool can stop.
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Future<Integer> later = pool.submit(() -> 21);
        System.out.println(later.get());
        pool.shutdown();
    }
}
```

**Expected output**

```output
21
```

#### 2.1 incrementAndGet

There are two threads. Each loop calls `incrementAndGet` `500` times. `500 + 500` is `1000`. `join` is on both threads, so `println` runs when both loops have finished. Without `join` you can see a middle number, because `main` will print too early. A measurement without the wait tells a lie.

```java AtomicDemo.java run
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicDemo {
    public static void main(String[] args) throws Exception {
        // Two threads each add 500. The total must stay 1000.
        AtomicInteger count = new AtomicInteger();
        Thread first = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

**Expected output**

```output
1000
```

. The sample's `1000` is 500 plus 500 in the lesson..

#### 3.1 Two locks in opposite order

I am not writing that program on this page. That program does not finish, and every running file here has a fixed output and then stops. Look at the circle in the story. The sketch below is only for reading. Do not copy it and run it, because the opposite order is that stuck scene.

```text
first friend:  lock(blue) then lock(red)
second friend: lock(red)  then lock(blue)
```

. The pens are a teaching story..

#### 3.2 One shared order

```text
both friends: lock(blue) then lock(red)
```

> Remember: a deadlock is a circle of waits. The circle forms when two threads ask for two locks in opposite order. One written order, on both threads, breaks the circle. The programs that run on this page print and then finish.

## Dry run

PoolDemo prints 21. One worker ran the submitted task, and 21 is the number that task computed. Read the submitted body and add it yourself. AtomicDemo prints 1000. Two tasks added to one atomic counter and neither update was lost. If the counter were a plain int with no atomic and no lock, 1000 would be a hope, not a result.

## Common mistakes

- new Thread inside every request. The pool exists so you stop doing that.
- Forgetting shutdown, so the JVM stays up on non-daemon pool threads.
- Two locks in opposite orders in two methods.
- Reading an AtomicInteger with a plain field on the side and updating only one of them.

## Summary

- **1. A pool of threads.** Hiring a new cook for every customer is expensive, and the customer waits during the hiring.
- **2. Atomics.** On the machine it is three steps: read the old number, add one, write the new number back.
- **3. Locks and deadlock.** A lock means: only one thread is inside that part at a time.
- a deadlock is a circle of waits. The circle forms when two threads ask for two locks in opposite order. One written order, on both threads, breaks the circle. The programs that run on this page print and then finish.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. How is `ExecutorService` different from building a new `Thread` for every task?

:::answer
**Answer:** An `ExecutorService` is a set of worker threads plus a queue of tasks. Building a new `Thread` for every task creates an operating-system thread, runs one piece of work, and drops that thread. The pool keeps the worker and hands it the next task.

```java PoolVsThreadAnswer.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class PoolVsThreadAnswer {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(1);
        String[] names = new String[2];
        pool.submit(() -> names[0] = Thread.currentThread().getName()).get();
        pool.submit(() -> names[1] = Thread.currentThread().getName()).get();
        // One pooled worker runs both tasks, so the thread name matches
        System.out.println(names[0].equals(names[1]));
        System.out.println("tasks:2");
        pool.shutdown();
    }
}
```

```output
true
tasks:2
```
:::

2. What does `Future.get` wait for, and why can the process stay alive if you forget `shutdown`?

:::answer
**Answer:** `Future.get` waits until the task finishes, then returns its value, or throws if the task failed. Forgetting `shutdown` can leave the process alive because a pool worker is a non-daemon user thread, and the JVM stays up while a user thread is still running.

```java FutureShutdownAnswer.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class FutureShutdownAnswer {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Future<Integer> later = pool.submit(() -> 21);
        // get blocks until the task returns. shutdown lets the pool threads exit.
        System.out.println(later.get());
        pool.shutdown();
        System.out.println(pool.isShutdown());
    }
}
```

```output
21
true
```
:::

3. How does `count++` become three steps on the machine?

:::answer
**Answer:** `count++` becomes three steps on the machine: read the old number, add one, write the result back. The source looks like one step. Two threads can both finish the read before either finishes the write, and both will write the same next number.

```java ThreeStepIncAnswer.java run
public class ThreeStepIncAnswer {
    public static void main(String[] args) {
        int count = 10;
        int read = count;
        int sum = read + 1;
        count = sum;
        System.out.println(read);
        System.out.println(sum);
        System.out.println(count);
        int shared = 10;
        int aRead = shared;
        int bRead = shared;
        shared = bRead + 1;
        // Two threads that both read 10 both write 11
        System.out.println(shared);
    }
}
```

```output
10
11
11
11
```
:::

## Interview Q&A

:::qa
What is the difference between ExecutorService and a manual new Thread?
---
`new Thread` asks for a new thread for every task. Creation has a cost, and too many threads tire the machine. `ExecutorService` keeps some workers already and keeps a queue of tasks. A worker finishes a task and comes back to the line. The pool in this chapter has one worker, so the order stays simple.
:::

:::qa
What is the right order of Future.get and shutdown?
---
`submit` gives a receipt. `get` waits on that receipt until the task gives a result. Once the result is in hand, `shutdown` tells the pool to refuse new tasks and lets the work inside finish. With that order the program prints the result and the process stops.
:::

:::qa
How is AtomicInteger safer than an ordinary int?
---
An ordinary `count++` is read, add, write. Two threads can read the same old number and both write the same new number. One increment disappears. The program does not crash. The total stays smaller. `incrementAndGet` turns those three steps into one atomic step. The other thread does not see a half-finished update.
:::

:::qa
What is the practical difference between volatile and atomic?
---
`volatile` gives visibility. What one thread writes, another thread reads as the latest value, not an old cache. That is enough for a flag, where there is one writer and the rest are readers. `volatile` does not make an increment atomic. Another thread can step in between the read and the write. A counter needs `AtomicInteger`.
:::

:::qa
What is a deadlock, told through the two-pen story?
---
There are two friends and two pens, blue and red. Both need both pens. The first picks up blue and waits for red. The second picks up red and waits for blue. Both hands stop. Neither pen goes back. That circle of waits is a deadlock. In threads, blue and red are two locks.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Executors](https://docs.oracle.com/javase/tutorial/essential/concurrency/executors.html)
2. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
3. [Atomic variables](https://docs.oracle.com/javase/tutorial/essential/concurrency/atomic.html)
4. [Locks](https://docs.oracle.com/javase/tutorial/essential/concurrency/newlocks.html)
5. [Concurrency](https://docs.oracle.com/javase/tutorial/essential/concurrency/index.html)
6. [Thread pools](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Executors.html)
