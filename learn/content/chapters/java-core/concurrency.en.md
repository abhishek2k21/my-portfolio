---
title: Concurrency
slug: concurrency
section: java-core
description: ExecutorService, AtomicInteger, and how lock order avoids deadlock.
tags: [executor, atomic, deadlock]
---

## Introduction

In the multithreading chapter you built one `Thread` and waited for it with `join`. Concurrency takes that same idea and gives it the shape of everyday backend work. Creating a new thread for every small request is expensive. If two people increase one shared counter at the same time, one count can disappear. If you take two locks in opposite order, the program can stop forever.

This chapter asks three questions. How does `ExecutorService` run a pool, and how does `Future` hold the result? How does `AtomicInteger` turn an increment into one safe step? How does the order of two locks create a deadlock, and how does one shared order break that circle?

The programs are small, and both of them finish. The output is written below. I will explain deadlock with a story: two friends, two pens. That scene does not become a program that runs here, because that scene never returns. The code on this page prints and then stops. Think first, then match the output.

The same three things show up again and again in a backend job. A web server keeps a pool. An order count is a shared number. If the order of locks on two database rows is wrong, a request sticks and a health check can be late too. This chapter is not only a list of definitions. The mistake here becomes a quiet hang in production.

Amazon keeps a pool of packers and an atomic counter for packed work. The samples are that lesson. They are not a private Amazon pool size, order count, or lock protocol.

## 1. A pool of threads

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: packers ka pool rakhe, har order pe naya insaan hire kiye bina.
en: Google Maps keeps a pool of packers and reuse them instead of hiring a new one for every order. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Packer pool
subtitle: Like Google Maps keeping a line of packers
nodes: Order | Pool | Packer
captions: task | queue | reused worker
pill: ok | reused
step: 1. An order arrives | The task is submitted to the pool | focus: 0
step: 2. A packer does it | The worker returns to the line when the task ends | focus: 1
step: 3. Packer | In "Packer pool", Packer is the last stop, after Pool. The note "reused worker" is what you check on this stop: Packer means reused worker at this moment. | focus: 2
:::

### 1.1 ExecutorService

:::steps
title: ExecutorService
subtitle: Like a worked trace of ExecutorService
nodes: ExecutorService | new Thread | Executors.newSingleThreadExe | newFixedThreadPool
captions: start | check | result | edge
pill: ok | trace
step: 1. ExecutorService | Hiring a new cook for every customer is expensive, and the customer waits during the hiring. | focus: 0
step: 2. new Thread | It is better if two cooks are already standing there, and the orders form one line. | focus: 1
step: 3. Executors.newSingleThreadExe | A thread inside the pool is already alive. | focus: 2
step: 4. newFixedThreadPool | It picks up the task, does it, and waits for the next task. | focus: 3
:::

Picture a tea shop. Hiring a new cook for every customer is expensive, and the customer waits during the hiring. It is better if two cooks are already standing there, and the orders form one line. `ExecutorService` is that line. You submit a task. A thread inside the pool is already alive. It picks up the task, does it, and waits for the next task.

`new Thread` asks the operating system for a new thread every time. For small work that is heavy. Creating a thread costs memory, and too many threads slow the machine down. A pool reuses the thread. When the work ends, the thread does not die. It goes back to the line. That reuse is the first practical tool of concurrency.

`Executors.newSingleThreadExecutor()` keeps a single worker. Tasks sit in a queue. The task submitted first runs first, because there is one worker. Later, `newFixedThreadPool` is the same idea, with more workers. One worker is enough in this chapter. The output stays easy to guess, and you can see the pool's contract without a race.

`ExecutorService` is an interface. `Executors` is a helper class that builds common pools. You write your code against the interface. If the pool size changes later, the `submit` line can stay the same. That small habit helps in a large service, because the thread policy stays in one place and the business code stays in another.

The task below is a lambda that returns `21`. Lambdas were a topic in an earlier chapter. Here you only need to see this: that small function does not run on your `main` thread. It runs on the pool's worker. `main` only hands over the task and asks for the result.

Amazon keeps a pool of packers this way, reusing workers instead of hiring a new one for every order. The sample uses one worker so the lesson stays easy to read. That one is not a private Amazon pool size.

### 1.2 Future and shutdown

`submit` returns a `Future` at once. A `Future` is a receipt. Whether the work has started or is still in the queue, the receipt is already in your hand. `get` waits on that receipt and brings the result. In this program the result is `21`. `get` does not move to the next line until the task returns.

If an exception happens inside the task, `get` wraps it in `ExecutionException` and throws that. In this file the lambda only returns a number, so that wrapping is not visible. `main` says `throws Exception` because `get` can throw a checked exception. You catch it, or you declare it on the method. Declaring it is enough here.

`shutdown` tells the pool: do not take a new task. Let the work already inside finish. After that the JVM can stop. A pool worker is a normal user thread. If you forget `shutdown`, the print can already have appeared and the terminal still does not come back, because the worker keeps waiting for tasks. That is a very common beginner bug. The output is right, and the program is still alive.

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

`21` is the return value of the lambda. `println` writes that number on one line. No extra log appears. The pool has been shut down, so the command ends. If you change `21` to `22`, the output is `22`. The type of the `Future` is `Integer`, because the lambda returns an integer. Boxing was discussed in the wrapper chapter. Here the result is the same number you returned.

One more point. `get` blocks. If the task never returns, `main` stays on that same line. In this file the task returns at once, so the wait is short. In a real server you place every `get` with care, because one stuck task can hold a whole request. For now this is enough: the receipt does not give a result until the work is finished.

## 2. Atomics

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: packed orders ka shared counter AtomicInteger se badhaye.
en: Zomato raises a shared packed-order counter with AtomicInteger so two packers do not lose an update. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Atomic counter
subtitle: Like Zomato raising a packed count safely
nodes: Packer | Atomic | Total
captions: two workers | increment | exact sum
pill: ok | no lost add
step: 1. Both increase it | incrementAndGet writes in one step | focus: 0
step: 2. After join | The print happens when both loops have finished | focus: 1
step: 3. Total | In "Atomic counter", Total is the last stop, after Atomic. The note "exact sum" is what you check on this stop: Total means exact sum at this moment. | focus: 2
:::

### 2.1 incrementAndGet

:::steps
title: incrementAndGet
subtitle: Like a worked trace of incrementAndGet
nodes: count++ | 10 | 11 | AtomicInteger
captions: start | check | result | edge
pill: ok | trace
step: 1. count++ | On the machine it is three steps: read the old number, add one, write the new number back. | focus: 0
step: 2. 10 | Two threads can read at the same time. | focus: 1
step: 3. 11 | One increment disappears. | focus: 2
step: 4. AtomicInteger | That lost update is called a race. | focus: 3
:::

`count++` looks like one step. On the machine it is three steps: read the old number, add one, write the new number back. Two threads can read at the same time. Both see `10`. Both write `11`. One increment disappears. That lost update is called a race. The program does not crash. It quietly gives the wrong total, which is worse.

`AtomicInteger` turns those three steps into one atomic step. Another thread cannot see a half-finished update in the middle. `incrementAndGet` reads, adds, writes, and returns the new number. We do not use the return value here. We only increase the counter. The class lives in the package `java.util.concurrent.atomic`. Atomic in the name means this step will not appear cut in half.

There are two threads. Each loop calls `incrementAndGet` `500` times. `500 + 500` is `1000`. `join` is on both threads, so `println` runs when both loops have finished. Without `join` you can see a middle number, because `main` will print too early. A measurement without the wait tells a lie.

There is no `ExecutorService` here. We build a `Thread` directly, because the question is not the pool. The question is the shared counter. A pool divides work. An atomic number keeps a divided piece of work safe in one place. The two tools meet in a real server, but while you are learning it stays clearer to see them apart.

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

Every run should print `1000`. `incrementAndGet` stops the race, and `join` holds the print until the end. If you replace the atomic with an ordinary `int` and `count++`, the result can sometimes be less than `1000`, because that output is not the same on every run. A running example on this site has to be exact. Remember the idea: if the counter is shared, the update should be atomic, and both workers should be joined before the print.

`new AtomicInteger()` starts at zero. `get` reads the current value. A loop of `500` is small, so the program ends quickly. If an interview asks whether atomic is slow, the direct answer is this: for one counter it is the right tool. A whole list or a whole map does not become safe because of one atomic integer. Different structures come in there. One number is enough for now.

Amazon raises a shared packed-order counter with `AtomicInteger` so two packers do not lose an update. The sample's `1000` is 500 plus 500 in the lesson. It is not a private Amazon order count.

### 2.2 volatile

`volatile` is a promise about a field: a value written by one thread will be read as the latest value by another thread, not as an old cached copy. It is a tool for visibility. It does not make `count++` atomic, because read, add, and write are still three separate steps, and two threads can still lose an increment in the middle. `volatile` fits a flag, such as setting `running` to `false`, where one thread writes and the others only read. For a shared counter, `AtomicInteger` is the right choice. That is why the program above does not use `volatile int`.

## 3. Locks and deadlock

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: do locks ko ek hi order mein le, taaki packers ek doosre ka wait na karte rahein.
en: Swiggy takes two locks in one shared order so packers do not wait on each other forever. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One lock order
subtitle: Like Swiggy keeping blue then red as one shared order
nodes: Blue | Red | Done
captions: first lock | second lock | no circle
pill: warn | opposite order waits
step: 1. Write the order | Both ask for the blue lock first | focus: 0
step: 2. Then red | Take the second lock only after the first is held | focus: 1
step: 3. Done | In "One lock order", Done is the last stop, after Red. The note "no circle" is what you check on this stop: Done means no circle at this moment. | focus: 2
:::

### 3.1 Two locks in opposite order

:::steps
title: Two locks in opposite order
subtitle: Like a worked trace of Two locks in opposite order
nodes: synchronized | Two | locks | opposite
captions: start | check | result | edge
pill: ok | trace
step: 1. synchronized | A lock means: only one thread is inside that part at a time. | focus: 0
step: 2. Two | A second thread that arrives on the same object waits until the first thread releases the lock. | focus: 1
step: 3. locks | One lock is often enough. | focus: 2
step: 4. opposite | The problem starts when one thread needs two locks, and another thread needs those same two locks in the opposite order. | focus: 3
:::

A lock means: only one thread is inside that part at a time. `synchronized` locks an object. A second thread that arrives on the same object waits until the first thread releases the lock. One lock is often enough. The problem starts when one thread needs two locks, and another thread needs those same two locks in the opposite order.

A deadlock happens when the waits form a circle. The story is a table at home. Two friends are sitting there. Two pens are on the table, blue and red. Both friends need both pens to sign. The first friend picks up the blue pen and waits for the red pen. The second friend picks up the red pen and waits for the blue pen. Blue is in the first friend's hand. Red is in the second friend's hand. Both wait. Neither pen goes back on the table. Evening comes, and the signature does not happen.

That same circle is a deadlock in threads. Thread A holds the blue lock and asks for the red lock. Thread B holds the red lock and asks for the blue lock. Both stay stuck inside `synchronized`. The CPU is not running fast. The logs stop. The request times out. From the outside the server looks asleep. Inside, the two threads are waiting for each other.

I am not writing that program on this page. That program does not finish, and every running file here has a fixed output and then stops. Look at the circle in the story. The sketch below is only for reading. Do not copy it and run it, because the opposite order is that stuck scene.

```text
first friend:  lock(blue) then lock(red)
second friend: lock(red)  then lock(blue)
```

Each line looks correct on its own. Each friend thinks: pick up the pen that is near you first. Together these two lines are a circle. The one with blue waits for red, and the one with red waits for blue. Nobody moves forward. The fear in a deadlock is a fear about order, not about the pen.

Amazon hits the same circle if two packers take two locks in opposite order. The pens are a teaching story. They are not Amazon's private lock protocol.

### 3.2 One shared order

:::steps
title: One shared order
subtitle: Like a worked trace of One shared order
nodes: ExecutorService | Thread | Future.get | shutdown
captions: start | check | result | edge
pill: ok | trace
step: 1. ExecutorService | The cure is to break the circle. | focus: 0
step: 2. Thread | Write one shared order, and have both friends follow it. | focus: 1
step: 3. Future.get | The rule is: blue pen first, then red pen. | focus: 2
step: 4. shutdown | The first friend picks up blue, then red, signs, and puts both pens back. | focus: 3
:::

The cure is to break the circle. Write one shared order, and have both friends follow it. The rule is: blue pen first, then red pen. The first friend picks up blue, then red, signs, and puts both pens back. The second friend waits on blue. That friend does not touch red until blue has arrived. When the first friend releases both pens, the second takes blue, then red. The wait becomes a line. It does not become a circle.

```text
both friends: lock(blue) then lock(red)
```

The same rule helps in an account transfer. Always lock the account with the smaller id first, and the larger id after. Both threads follow the same order. The circle from the opposite order never forms. The rule should be written down for the team, or each developer will use "whatever I met first" and the server will stick sometimes.

Hold a lock for a short time. Do not pick up the pen and walk off to drink tea. Finish the work, release the lock, so the other friend does not sit in the wait. A long lock is not a deadlock, but it makes the line slow. Do not put a network call or a long calculation in the code that sits inside the lock. The pen should be in the hand only while you sign.

> Remember: a deadlock is a circle of waits. The circle forms when two threads ask for two locks in opposite order. One written order, on both threads, breaks the circle. The programs that run on this page print and then finish.

## Summary

- **1. A pool of threads.** Hiring a new cook for every customer is expensive, and the customer waits during the hiring.
- **2. Atomics.** On the machine it is three steps: read the old number, add one, write the new number back.
- **3. Locks and deadlock.** A lock means: only one thread is inside that part at a time.
- a deadlock is a circle of waits. The circle forms when two threads ask for two locks in opposite order. One written order, on both threads, breaks the circle. The programs that run on this page print and then finish.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. How is `ExecutorService` different from building a new `Thread` for every task?

:::answer
**Answer:** An `ExecutorService` is a set of worker threads plus a queue of tasks. Building a new `Thread` for every task creates an operating-system thread, runs one piece of work, and drops that thread. The pool keeps the worker and hands it the next task.

`submit` places a task on the queue and returns a `Future`, a handle you can wait on. The pool in this run has one worker, so both tasks share that worker's name.

Walk the prints. `newFixedThreadPool(1)` builds one worker. Each task stores `Thread.currentThread().getName()`, and `get` waits for that task. The names are equal, so the first line is `true`. The second line is `tasks:2`. `shutdown` lets the worker exit so the process can end.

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

**Edges:** One task still needs `shutdown` afterward. An empty batch submits nothing, and the pool thread can still keep the process alive until `shutdown`. A `null` task is rejected. The limit of `new Thread` per task is the cost of creating and destroying a thread every time, which the matching names avoid.
:::

2. What does `Future.get` wait for, and why can the process stay alive if you forget `shutdown`?

:::answer
**Answer:** `Future.get` waits until the task finishes, then returns its value, or throws if the task failed. Forgetting `shutdown` can leave the process alive because a pool worker is a non-daemon user thread, and the JVM stays up while a user thread is still running.

A daemon thread would not pin the process. Pool threads are not daemons. `shutdown` refuses new tasks and lets the workers end after the work they already have.

Walk the prints. `newSingleThreadExecutor` builds the pool. `submit(() -> 21)` queues a task that returns 21. `get` blocks until that return, and the first line is `21`. `shutdown` runs. `isShutdown()` prints `true`. The process can end because the worker is allowed to stop.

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

**Edges:** One completed task can be read with `get` again and still returns 21. An empty pool with no `shutdown` is a live thread after `main` returns. A task that throws makes `get` throw `ExecutionException`. The limit is a task that never returns: `get` stays on that line, and `shutdown` does not interrupt it unless you call `shutdownNow`.
:::

3. How does `count++` become three steps on the machine?

:::answer
**Answer:** `count++` becomes three steps on the machine: read the old number, add one, write the result back. The source looks like one step. Two threads can both finish the read before either finishes the write, and both will write the same next number.

An atomic update would make those three steps look like one step to other threads. A plain `int` increment does not.

Walk the prints. `count` is 10. `read` copies 10, `sum` is 11, and `count` is stored as 11. Those lines are `10`, `11`, and `11`. Then `shared` is 10, and `aRead` and `bRead` both copy 10 before any store. The store uses `bRead + 1`, so `shared` becomes 11. The fourth line is `11`. Two increments, one surviving write.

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

**Edges:** One increment from 0 lands on 1. Zero increments leave the old number. An `int` has no `null`. The limit is the gap between the read and the write: that is where the second thread fits. Close the gap with an atomic increment or a lock. A comment that says `++` is one step does not close it.
:::

4. Why does removing `join` from `AtomicDemo` remove the guarantee of `1000`?

:::answer
**Answer:** Removing `join` from an atomic counter demo removes the guarantee of `1000` because `main` can print the counter before both loops have finished. `incrementAndGet` keeps each add intact. It does not wait for the loops. Only `join` does that.

`AtomicInteger` holds an int that other threads update as one step. `incrementAndGet` adds one and returns the new value. The starting value of `new AtomicInteger()` is 0.

Walk the prints. Two threads each call `incrementAndGet` 500 times. `start` schedules them. Both `join` calls return only after those loops return. `get` then prints `1000`.

```java AtomicJoinAnswer.java run
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicJoinAnswer {
    public static void main(String[] args) throws Exception {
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
        // join waits until both loops have stored their adds
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

```output
1000
```

**Edges:** One thread and 500 increments, with `join`, prints 500. Zero increments, with `join`, prints 0. Drop either `join` and the print can be any value from 0 through 1000, including a lucky 1000 that is not a promise. The limit is printing from `main` as soon as `start` returns.
:::

5. `volatile` shows the latest value. Why is that not enough for a shared counter?

:::answer
**Answer:** `volatile` shows a reader the latest write instead of a stale cached copy. That is not enough for a shared counter. `count++` is still read, add, and write. Both threads can read the latest value, and that latest value can be the same number, before either write lands.

Visibility means a reader will not keep an old published value. Atomicity means the whole update happens as one step. `volatile` is only the first of those.

Walk the prints. `visible` is 10, standing in for a field both threads have just read. `readA` and `readB` are both 10, so both are looking at the latest value. Each adds 1. The lines are `10`, `11`, and `11`. Nothing in `volatile` glues the add to the write, so one of those 11s overwrites the other if both store.

```java VolatileGapAnswer.java run
public class VolatileGapAnswer {
    public static void main(String[] args) {
        int visible = 10;
        int readA = visible;
        int readB = visible;
        // A fresh read still does not glue read, add, and write into one step
        System.out.println(readA);
        System.out.println(readA + 1);
        System.out.println(readB + 1);
    }
}
```

```output
10
11
11
```

**Edges:** One writer of a boolean flag, with other threads only reading, is the case `volatile` fits. One increment done by one thread is already safe without it. Two increments are the limit. This counter is a primitive, so a `null` reference is a different story.
:::

6. Where does the circle form in the two-pen story, and how does the blue-then-red rule break it?

:::answer
**Answer:** In the two-pen story the circle forms when one thread holds blue and waits for red, while the other holds red and waits for blue. Neither can move. The blue-then-red rule breaks the circle: both threads take blue first and only then take red, so the second thread waits in a line and does not hold the lock the first thread still needs.

A deadlock is a cycle of waits. A lock is the right to be the only thread inside a block. Opposite order is what closes the cycle. One shared order opens it.

Walk the prints. `blue` and `red` are two lock objects. This thread enters `synchronized (blue)`, then `synchronized (red)`, prints `blue-then-red`, and releases both. The next line is `done`. A second thread that uses the same order waits on blue and does not pick up red early. The opposite order is not executed here, because that program would sit forever and never reach a print.

```java LockOrderAnswer.java run
public class LockOrderAnswer {
    public static void main(String[] args) {
        Object blue = new Object();
        Object red = new Object();
        // Both workers take blue first, then red, so the waits form a line
        synchronized (blue) {
            synchronized (red) {
                System.out.println("blue-then-red");
            }
        }
        System.out.println("done");
    }
}
```

```output
blue-then-red
done
```

**Edges:** One lock cannot form a two-lock circle. An empty critical section still needs one order if a second lock shows up later. `synchronized` on a `null` reference throws. The limit is opposite order: blue-then-red in one thread and red-then-blue in the other. The same order turns the wait into a line.
:::

## Assignment

Write `CounterNote.java`. Keep a single thread, and let that thread be `main`. Build an `AtomicInteger`, call `incrementAndGet` three times, then print `get`. The program should finish by itself.

Example shape:

```text
3
```

Rules:

- Do not build a second `Thread`. This assignment is not trying to show a race.
- Do not write the two-lock deadlock scene. That program does not return.
- Use a pool only if you also write `shutdown`. A pool is not required in this assignment.
- Keep the file name and the public class name the same.
- The output should be one line, `3`.

Bonus: at the top of the file, write the lock order in a comment, blue then red. A comment does not run, so there is no wait. You are only keeping the rule in front of your eyes.

Amazon counts packed work with an atomic counter and could keep one lock order for two resources. Your file prints `3` from one thread. It does not invent an Amazon warehouse number.

## Q&A

:::qa
What is the difference between ExecutorService and a manual new Thread?
---
`new Thread` asks for a new thread for every task. Creation has a cost, and too many threads tire the machine. `ExecutorService` keeps some workers already and keeps a queue of tasks. A worker finishes a task and comes back to the line.

The pool in this chapter has one worker, so the order stays simple. A real server has more workers, but your code still only calls `submit`. The thread policy stays in one place. `new Thread` is not hidden inside every method. Amazon reuses a pool of packers the same way. The sample's one worker is not a private pool size.
:::

:::qa
What is the right order of Future.get and shutdown?
---
`submit` gives a receipt. `get` waits on that receipt until the task gives a result. Once the result is in hand, `shutdown` tells the pool to refuse new tasks and lets the work inside finish. With that order the program prints the result and the process stops.

If you forget `shutdown`, the worker can stay alive as a user thread. The number can already be on the terminal, and the command still does not return. `shutdownNow` is different. It tries to cut work that is in progress. The demo on this page uses a soft `shutdown`, after the result.
:::

:::qa
How is AtomicInteger safer than an ordinary int?
---
An ordinary `count++` is read, add, write. Two threads can read the same old number and both write the same new number. One increment disappears. The program does not crash. The total stays smaller.

`incrementAndGet` turns those three steps into one atomic step. The other thread does not see a half-finished update. In `AtomicDemo` two threads add 500 each, and after `join` the print is `1000`. That is the promise: if the counter is shared, use an atomic update, and wait before you print. The `1000` is lesson arithmetic, not a private order count.
:::

:::qa
What is the practical difference between volatile and atomic?
---
`volatile` gives visibility. What one thread writes, another thread reads as the latest value, not an old cache. That is enough for a flag, where there is one writer and the rest are readers.

`volatile` does not make an increment atomic. Another thread can step in between the read and the write. A counter needs `AtomicInteger`. The two words sit next to each other in interviews. Do not describe them as one thing. One shows the latest value. The other does the update in one step.
:::

:::qa
What is a deadlock, told through the two-pen story?
---
There are two friends and two pens, blue and red. Both need both pens. The first picks up blue and waits for red. The second picks up red and waits for blue. Both hands stop. Neither pen goes back. That circle of waits is a deadlock.

In threads, blue and red are two locks. The opposite order builds the circle. That program does not run on this page, because it does not finish. Remember the story, and remember that the running files here print and then stop. Amazon avoids that circle by sharing one lock order. The pens are a teaching story, not a private protocol.
:::

:::qa
How does lock order stop a deadlock?
---
Write one shared rule: blue first, then red. Both threads ask for the locks in that order. The second thread waits on blue. It does not take red until blue is in hand. The first thread finishes the work and releases both locks. After that the second thread moves forward. The wait is a line, not a circle.

In a bank transfer the same idea sits on the account id. The smaller id comes first, and the larger id comes after. The rule should be in the team's notebook. Without a rule, each developer picks an order, and a circle forms sometimes. Hold the lock for a short time, so the line stays short.
:::
