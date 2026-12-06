---
title: Multithreading
slug: multithreading
section: java-core
description: Thread, start versus run, join, and synchronized so a count stays exact.
tags: [thread, synchronized, join]
---

## Introduction

Two people can work from the same pot in one kitchen. They are not two separate restaurants. A process is a separate program, with its own memory. A thread is another stream of work inside that same program. Both threads share the heap. That is why both can see the same `count`. Sharing is fast, and it is also a source of mistakes.

This chapter asks three questions. Why does `start` create a new thread, and why is a direct call to `run` not the same thing? Why does `join` stop `main` until the worker is finished? Why can two threads lose updates on the same `count = count + 1`, and why does `synchronized` bring the result to 2000 in the sample?

There are two programs. The first makes a worker print `worker`, calls `join`, then prints `main`. That order stays. The second adds 1000 and 1000 from two threads and prints `2000`. `sleep` is not in this sample. Never call `Thread.stop`.

In a backend, two requests can change a counter at the same time. The next chapter has the larger form: a pool and locks. Here, first see how a new thread starts, how `main` waits for it, and how a shared number stays exact.

Big Billion Days is a public sale name used by Flipkart. The threading picture in this chapter is an analogy. Flipkart gives work to many workers during a busy sale. The samples do not describe Flipkart's private thread code, scheduler, or counters. The numbers 1000 and 2000 belong to the lesson program, not to a sale.

## 1. Thread and Runnable

:::company
name: Google Maps
hi: Big Billion Days Google Maps ka public sale naam hai. Thread wali tasveer sirf analogy hai. Google Maps kai workers se kaam baant hai. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Big Billion Days is a public sale name. The threading picture is an analogy. Google Maps gives work to many workers during that sale. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Many workers
subtitle: Like Google Maps sending work to many workers in an analogy
nodes: Sale | Worker | Task
captions: public name | thread | Runnable
pill: ok | analogy
step: 1. The sale name | Big Billion Days is a public name | focus: 0
step: 2. A separate worker | start asks for a new thread, run does not | focus: 1
step: 3. Task | In "Many workers", Task is the last stop, after Worker. The note "Runnable" is what you check on this stop: Task means Runnable at this moment. | focus: 2
:::

### 1.1 A thread is not a process

:::steps
title: A thread is not a process
subtitle: Like a worked trace of A thread is not a process
nodes: JoinDemo | main | new Thread(...) | System.out
captions: start | check | result | edge
pill: ok | trace
step: 1. JoinDemo | A process means the whole program. | focus: 0
step: 2. main | It has its own address space. | focus: 1
step: 3. new Thread(...) | Another process does not write that memory directly. | focus: 2
step: 4. System.out | A thread lives inside that process. | focus: 3
:::

A process means the whole program. It has its own address space. Another process does not write that memory directly. A thread lives inside that process. `JoinDemo` is one process. A `main` thread is already inside it, because the `main` method runs on a thread. `new Thread(...)` is the preparation for a second thread. Both can see the same `System.out`. Both can see the same static `count`, when that variable exists.

Each thread has its own stack. Method calls go on that stack. The heap is shared. Objects and static fields live on the heap. That is why `SafeCount.count` is one variable for both threads, not two copies. That is also why, without a rule, both can damage the number. A separate process would not share this `count` at all. A separate process also costs more. A thread is lighter because it is not a whole new world of memory. Lighter does not mean lawless.

Remember the names of a Java thread's states. `new`: the object exists, and `start` has not happened yet. `runnable`: `start` has happened, and the thread is running or can run. Java does not show a separate name for "on the CPU right now". That is still called runnable. `blocked`: the thread wants the lock of a `synchronized` block and someone else holds it. `waiting`: the thread is paused with no time limit. `join` without a timeout puts it in that state. `terminated`: `run` has finished. `start` does not happen again on the same object.

| State | When |
| --- | --- |
| new | after `new Thread`, before `start` |
| runnable | after `start`, while the work is running or can run |
| blocked | waiting to acquire a `synchronized` lock |
| waiting | a wait such as `join`, with no time limit |
| terminated | the work is finished |

`sleep` goes into timed waiting. That is a sixth state, waiting with a time. The sample in this chapter does not use `sleep`. The name is here so that later, if a stack trace shows `TIMED_WAITING`, you can recognize `sleep` or a timed `join`. The five names above are the table. Timed waiting is their relative that carries a time.

`Runnable` is an interface, with one method, `run`. The lambda `() -> System.out.println("worker")` is the body of that method, because you have already studied lambdas. The `Thread` constructor takes this `Runnable`. The thread itself is what gets scheduled. `Runnable` only describes the work. Do not call them the same thing. The work is the `Runnable`. The hand that runs it is the `Thread`.

Big Billion Days is a public sale name. Picturing many workers during that sale is an analogy for threads. Flipkart splits work across workers. This section does not claim a private thread model.

### 1.2 start not run

`worker.start()` asks the JVM for a new thread. That thread will call `run`, which reaches your lambda. After `start`, `main` can move to the next line while the worker is still running. Both can be in progress together. In this program the next line is `join`, so `main` does not print further until the worker is finished. `start` itself does not print. The lambda prints, on the new thread.

`worker.run()` is a direct call. No new thread is created. `run` runs on the same thread that called it, here on `main`. The screen can still show `worker` and then `main`, because the call order is that order. You cannot look at the output and say a second thread was created. This is the place where a wrong call gives the right-looking output and you learn the wrong lesson. If you want a new thread, use `start`. Use `run` when you deliberately want the work on this same thread. The sample only calls `start`.

`start` happens once on a `Thread` object. A second time throws `IllegalThreadStateException`. If there is new work, build a new `Thread`. A terminated thread does not start again.

Do not call `Thread.stop`. It is an old method, it is deprecated, and it is unsafe. It can break a thread in the middle of a line. `count` can be left half updated. A lock can be released while the data is still incomplete. Another thread will treat that incomplete number as true. If you need to stop, let the work return. Let the loop finish. In the sample the loop is a fixed 1000, and it stops by itself. There is no `stop` from outside.

## 2. join

:::company
name: Zomato
hi: Big Billion Days Zomato ka public sale naam hai. Join wali tasveer analogy hai. Zomato main ko tab tak rok sake jab tak worker khatam na ho. Yeh khule mein dikhta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai.
en: Big Billion Days is a public sale name. The join picture is an analogy. Zomato waits until a worker finishes before the main flow continues. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Wait for the worker
subtitle: Like Zomato waiting until a worker finishes in an analogy
nodes: Start | Join | Main
captions: worker | wait | then print
pill: ok | order held
step: 1. The worker starts | After start the worker writes its word | focus: 0
step: 2. Join waits | main prints only after the worker has finished | focus: 1
step: 3. Main | In "Wait for the worker", Main is the last stop, after Join. The note "then print" is what you check on this stop: Main means then print at this moment. | focus: 2
:::

### 2.1 Wait until work finishes

:::steps
title: Wait until work finishes
subtitle: Like a worked trace of Wait until work finishes
nodes: worker.join() | worker | join | main
captions: start | check | result | edge
pill: ok | trace
step: 1. worker.join() | says: stay on this line until the worker is terminated. | focus: 0
step: 2. worker | The worker's lambda prints worker, then the method ends, then the thread is terminated. | focus: 1
step: 3. join | So the first line of output is worker and the second is main. | focus: 2
step: 4. main | That order is the promise of join, not luck. | focus: 3
:::

`worker.join()` says: stay on this line until the worker is terminated. The worker's lambda prints `worker`, then the method ends, then the thread is terminated. Then `join` returns. After that, `main` prints `main`. So the first line of output is `worker` and the second is `main`. That order is the promise of `join`, not luck.

Without `join`, `main` might print before the worker, after the worker, or in between. On a tiny print you will often see the "right" order and think everything is fine. On a slow machine the order will change. The lesson's expected output would then be false. That is why the sample keeps `join`. We do not make a running program that prints without `join`, because those lines are not fixed.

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

The picture of waiting for a worker during Big Billion Days is an analogy. Big Billion Days is a public sale name. Flipkart waits until a worker finishes before the main flow continues. `JoinDemo` is that lesson. It is not Flipkart's scheduler.

### 2.2 sleep only mentioned

`Thread.sleep` pauses the current thread for some number of milliseconds. That is timed waiting. It does not finish another thread's work. People use it in the hope that "the other thread will have printed by now". On a fast machine the hope comes true. On a slow machine `main` wakes up and the worker is still unfinished. The order is still broken. Do not turn sleep into a bad substitute for join.

`sleep` is not in the samples of this chapter. Not in `JoinDemo`, and not in `SafeCount`. The right method for waiting is `join`, when you are waiting for a thread to finish. Sleep has a separate purpose when you deliberately want to pause for a short time, such as before a retry. That purpose is not here. "Fixing" the output with sleep makes the lesson weak, because the expected lines start to depend on time.

`sleep` can also throw `InterruptedException`. The sample does not use it, so there is no separate catch for that exception. The exception from `join` is covered by `throws Exception`. This is enough here: sleep is a pause, not a promise that work has finished. There is no pause in the sample.

> Remember: a new thread is created by start, not by run. Wait for the finish with join. Never call Thread.stop.

## 3. Shared data

:::company
name: Swiggy
hi: Big Billion Days Swiggy ka public sale naam hai. Shared count ki tasveer analogy hai. Swiggy ek counter ko synchronized se exact rakhe. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Big Billion Days is a public sale name. The shared-count picture is an analogy. Swiggy keeps one counter exact with synchronized. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One exact count
subtitle: Like Swiggy keeping one count exact across workers in an analogy
nodes: Workers | Lock | Count
captions: two threads | synchronized | exact total
pill: ok | no lost update
step: 1. Both add | Each add runs inside one lock | focus: 0
step: 2. After join | The print happens when both loops have finished | focus: 1
step: 3. Count | In "One exact count", Count is the last stop, after Lock. The note "exact total" is what you check on this stop: Count means exact total at this moment. | focus: 2
:::

### 3.1 A race in words

:::steps
title: A race in words
subtitle: Like a worked trace of A race in words
nodes: count = count + 1 | SafeCount | synchronized | JoinDemo
captions: start | check | result | edge
pill: ok | trace
step: 1. count = count + 1 | For the CPU it is three steps. | focus: 0
step: 2. SafeCount | Two threads can do these three steps at the same time. | focus: 1
step: 3. synchronized | Two adds should have happened, and the number grew only once. | focus: 2
step: 4. JoinDemo | The result depends on how the steps interleave this time. | focus: 3
:::

`count = count + 1` looks like one line. For the CPU it is three steps. Read the number. Add one. Write it back. Two threads can do these three steps at the same time. Both read 10. Both write 11. Two adds should have happened, and the number grew only once. One update was lost. That is called a race. The result depends on how the steps interleave this time.

In `SafeCount` each thread adds 1000 times. The total should be 2000. Without a lock, several adds can be lost. The print might be 2000, or 1864, or something else on the next run. The number is not fixed, so we do not keep a running sample without `synchronized`. The expected output is written once. A race will not give that same output on every run.

A race exists when both threads write the same variable. Only reading, into separate variables, is not a race. `JoinDemo` has no shared number. Both only print, and `println` writes its line whole. There the problem was order, and `join` settled it. Here the problem is a lost update. Both problems are together in `SafeCount`, so it has a lock and it has `join`.

`volatile` does not save this lost update. It helps the latest value become visible to threads. Read, add, and write are still three steps. Two threads can still read the same 10. The cure in this program is not `volatile`. The cure is that only one thread runs `add` at a time.

The shared-count picture is an analogy. Big Billion Days is a public sale name. Flipkart keeps one counter exact when many workers update it. The sample's 2000 is the lesson's arithmetic, 1000 plus 1000. It is not a Flipkart figure.

### 3.2 synchronized

:::steps
title: synchronized
subtitle: Like a worked trace of synchronized
nodes: static synchronized void add | SafeCount | this | add
captions: start | check | result | edge
pill: ok | trace
step: 1. static synchronized void add | means: the body of this method is inside a lock, and the lock is the class object. | focus: 0
step: 2. SafeCount | On a static method the lock is not this, because there is no instance. | focus: 1
step: 3. this | The lock is the class object. | focus: 2
step: 4. add | The thread that is inside makes the other one wait at the door. | focus: 3
:::

`static synchronized void add` means: the body of this method is inside a lock, and the lock is the `SafeCount` class object. On a static method the lock is not `this`, because there is no instance. The lock is the class object. The thread that is inside `add` makes the other one wait at the door. Its state can be blocked until the first thread leaves the method. Then the second one enters. The read and the write are not split by the other thread in the middle. Every `+ 1` survives.

Two threads call `add` 1000 times each. That is 2000 calls, one after another inside the lock. Then `main` calls `join` on both. `join` is necessary because the lock alone does not stop the print. Without `join`, `println(count)` can run while the threads are still at 400. The lock will keep those 400 correct, but the total is not 2000 yet. `synchronized` keeps the updates whole. `join` holds the print until both loops are finished. Together they produce `2000`.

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

An instance `synchronized` method takes a different lock, the `this` of that object. A static method's lock is the class. The two locks are different. If you synchronize an instance method and leave static `add` separate, they do not stop each other. In this file only one static method takes the lock, so both threads meet on that one lock. Locking the wrong object, such as a new `Object` on every call, stops nothing. Each thread grabs its own new lock. The sample locks the class object, which is one lock for both.

`Thread.stop` is forbidden here too. If you break a thread in the middle, `count` can be left in a state the other thread reads. Let the loop reach 1000 by itself. Let `join` wait for that finish. The next chapter has a pool, atomic numbers, and deadlock when two locks are taken in opposite order. Today one lock and one `join` are enough.

## Summary

- **1. Thread and Runnable.** Another process does not write that memory directly.
- **2. join.** `worker.join()` says: stay on this line until the worker is terminated.
- **3. Shared data.** Two threads can do these three steps at the same time.
- a new thread is created by start, not by run. Wait for the finish with join. Never call Thread.stop.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. How is a thread different from a process? Why does `count` look like one variable to two threads?

:::answer
**Answer:** A thread is one path of execution inside a process. A process is the running program, with its own heap. Two threads of that one process share the heap, so the static `count` is one variable, not a private copy in each thread.

A static field lives with the class, on the shared heap. Each thread has a private stack for locals. `count` is not a local, so both threads read the same cell.

Walk the prints. `count` is set to 7 before the worker starts. The worker reads that static and prints `7`. `join` waits until the print has happened. `main` then reads the same static and prints `7` again. Nothing copied the field into the worker.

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

**Edges:** One extra thread still sees the single static. Zero extra threads leaves `main` as the only reader, and the value is still 7. An `int` cell has no `null`. The limit is two threads writing that one cell with no lock: they share it, and both updates can overlap.
:::

2. When do `new`, `runnable`, `blocked`, `waiting`, and `terminated` apply in this program?

:::answer
**Answer:** `new` is the `Thread` object before `start`. `runnable` means the thread is running or ready to run. `blocked` means it is waiting to enter a monitor another thread still holds. `waiting` means it is parked with no timeout, as `Object.wait` and `join` do. `terminated` means the body has returned.

These are the names on `Thread.State`. The program forces each one for a moment and prints it. In a `join` demo, the worker is `new` until `start`, then runnable, `main` is waiting inside `join`, and the worker is terminated after it prints.

Walk the prints. A thread that was built and not started prints `NEW`. `main` is inside this method, so its own state prints `RUNNABLE`. `main` holds `gate` and starts another thread that tries to enter `synchronized (gate)`. It cannot, so the third line is `BLOCKED`. After that lock is released, a second worker notifies and then calls `lock.wait()` with no timeout. The loop waits until the state is `WAITING`, and that word is the fourth line. `notifyAll` plus `join` lets it finish. `fresh` is started and joined, and the last line is `TERMINATED`.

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

**Edges:** One thread that has never been started stays `NEW`. `join` on an already terminated thread returns at once. This run does not use a `null` thread. The limit of `sleep` is a different state, `TIMED_WAITING`: a pause of the current thread, not a wait until another thread has finished.
:::

3. What is the difference between `start` and `run`? Why can the output still show `worker` then `main` when you call `run` directly, and still be wrong?

:::answer
**Answer:** `start` asks the JVM to run the body on a new thread. `run` is an ordinary call on the current thread. Output that shows the worker line and then `main` can still be wrong when you called `run` directly, because that order is just two statements on one thread.

`start` schedules a second path. `run` does not. A tidy order on the screen is not proof that a second thread existed.

Walk the prints. `direct` is constructed first, so the object would be named `Thread-0`, but `direct.run()` executes the lambda on `main`. The first line is `direct:main`. `started` is the second `Thread` object, so its name is `Thread-1`. `start` and `join` run the lambda there, and the second line is `started:Thread-1`. The last line is `main:main`. The lines are in a neat order, and the names show that the first body never left `main`.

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

**Edges:** One `start` creates one extra thread. Zero `start` calls mean the lambda rides on `main` even though a `Thread` object exists. A `null` task cannot be started. The limit is trusting line order alone: worker-before-main from a direct `run()` is the bug, not evidence that `start` was used.
:::

4. Why are the lines of `JoinDemo` not fixed without `join`? Why is `sleep` not a substitute for that wait?

:::answer
**Answer:** Without `join`, the lines of a start-then-print demo are not fixed, because `start` returns as soon as the worker is scheduled, not after it has printed. `main` can print first. `sleep` is not a substitute: it pauses the current thread for a length of time and does not wait until the other thread has terminated.

`join` blocks the caller until the target thread's state is terminated.

Walk the prints. The worker is started, then `join` holds `main` on that line. The worker prints `worker` and returns. `join` returns. `main` prints `main`. The last line is `TERMINATED`, read from the worker after its body ended. The order comes from `join`, not from a pause and not from luck.

```java JoinWaitAnswer.java run
public class JoinWaitAnswer {
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println("worker"));
        worker.start();
        // join returns only after the worker has terminated
        worker.join();
        System.out.println("main");
        System.out.println(worker.getState());
    }
}
```

```output
worker
main
TERMINATED
```

**Edges:** One worker plus `join` fixes this order. `join` on a thread that is already terminated returns immediately. This run has no `null` worker. The limit is `sleep`: a short sleep can look right on a fast machine and still let `main` win on a slow one. A worker that never returns makes `join` wait with no timeout.
:::

5. How is an update lost on `count = count + 1`? Why does `volatile` not save it?

:::answer
**Answer:** An update is lost on `count = count + 1` when two threads both read the old number before either writes. Both compute the same next value, the second write keeps it, and one add disappears. `volatile` does not save that, because it only makes a read see the latest stored value. The read, the add, and the write stay three separate steps.

`volatile` is a visibility promise on a field. It is not a lock and it is not an atomic add.

Walk the prints. `shared` starts at 10. The two reads are shown as locals, both 10. Each adds 1 and gets 11. The first store sets `shared` to 11. The second store sets `shared` to 11 again. The lines are `10`, `11`, and `11`. Two adds, one surviving change. A `volatile int` still allows both reads to observe 10 when both reads happen before either write.

```java LostUpdateAnswer.java run
public class LostUpdateAnswer {
    public static void main(String[] args) {
        int shared = 10;
        int readA = shared;
        int readB = shared;
        int writeA = readA + 1;
        int writeB = readB + 1;
        shared = writeA;
        shared = writeB;
        // Both reads saw 10, so the second write keeps 11 and one add is gone
        System.out.println(readA);
        System.out.println(writeA);
        System.out.println(shared);
    }
}
```

```output
10
11
11
```

**Edges:** One thread doing one add moves 10 to 11. Zero adds leave 10. An `int` has no `null`. The limit is two overlapping read-add-write sequences. A flag that one thread writes and other threads only read is the case `volatile` fits. A shared counter is not that case.
:::

6. Why does `SafeCount` print 2000 when `synchronized` and both `join` calls are together? Why is `Thread.stop` forbidden?

:::answer
**Answer:** `SafeCount` prints 2000 when `add` is `synchronized` and both `join` calls have returned. The lock lets each `count = count + 1` finish before the other thread starts one, so none of the 2000 adds is stored on top of a stale read. The joins put the print after both loops. `Thread.stop` is forbidden because it kills a thread at an arbitrary bytecode, which can leave `count` half updated or a lock still held.

`synchronized` on a static method locks the class object. Both threads share that one lock.

Walk the prints. `count` starts at 0. Each of two threads calls `add` 1000 times. The class lock admits one `add` body at a time. `first.join()` and `second.join()` both return. The only line is `2000`.

```java SafeTwoKAnswer.java run
public class SafeTwoKAnswer {
    static int count = 0;

    static synchronized void add() {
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
        // Both joins, plus one shared lock, make 2000 a promise
        first.join();
        second.join();
        System.out.println(count);
    }
}
```

```output
2000
```

**Edges:** One thread and 1000 calls would print 1000. Zero calls would print 0. A brand-new lock object on every call would protect nothing, because each thread would lock a different object. The limit is dropping `synchronized` or dropping one `join`: the printed number stops being a promise. `Thread.stop` stays out of this program on purpose.
:::

## Assignment

Build one thread that prints one word, such as `worker` or `done`. Call `start`, then `join`, then print a second word from `main`. Do not call `run` directly. Do not use `sleep`. Do not write `Thread.stop`. The first line of output should be the worker's word, and the second should be main's word. You may keep `throws Exception` on `main` because `join` can be interrupted.

In a second file, keep a static `count` and a `static synchronized` method that increases it by one. Build two threads, and have each one call that method 1000 times in a loop. `start` both, `join` both, then print `count`. The number should be 2000. Do not put the lock on a new object for every call. `synchronized` on the method is enough.

Bonus: in a comment, write the five state names and one line about which state main is in during `join`. If you want to run a version without the lock and look at the number, do not make that the final file, because that number will not be a stable expected output. Both final files should give the same lines on every run.

The many-workers picture is an analogy. Big Billion Days is a public sale name. Flipkart keeps a shared counter exact with `synchronized` and wait with `join`. Your assignment is that lesson. It is not a Flipkart workload.

## Q&A

:::qa
What is the difference between a thread and a process?
---
A process is the whole program, with its own memory. Another process does not see its `count` directly. A thread is another stream of work inside that same process. The heap is shared, and the stack is separate. That is why two threads see one static `count` and can also damage it.

`main` also runs on a thread. `new Thread` is the preparation for a second one. `Runnable` describes the work, and `Thread` runs it. Being lighter does not mean a shared write is safe without a lock. Sharing is cheaper than a separate process, and it still needs a rule. Big Billion Days is a public sale name, and a picture of many workers there is only an analogy.
:::

:::qa
What is the difference between start and run?
---
`start` asks for a new thread, and `run` executes on that thread. `main` can move to the next line even while the worker is still working. A direct call to `run` does the work on the same thread that called it. No new thread is created. The screen can show the same order, so the output alone is not proof.

`start` happens once on a thread object. A second time throws. New work needs a new `Thread`. Do not use `Thread.stop`. It breaks the work in the middle and can leave shared data incomplete. Let the work return.
:::

:::qa
Why does join make the output worker then main?
---
`join` does not return until the worker is terminated. The worker prints first, then finishes. Only after that does `main` run its `println`. The order is a promise. During `join`, main is waiting. The worker goes from runnable to terminated.

Without `join`, `main` can print first. A small race hides many times and shows up once. `sleep` does not make this promise. It only pauses the current thread. There is no sleep in the sample. `join` can throw on interrupt, so `main` declares throws.
:::

:::qa
Why is sleep absent from the samples in this chapter?
---
`sleep` pauses the current thread for a time. That is timed waiting. It is not proof that another thread has finished. People hope that after sleep the worker will have printed. On a slow run that hope breaks. The expected output starts to depend on time.

Waiting is done with `join`. Sleep can have a separate purpose, such as a retry after a short pause. That is not the purpose of this lesson. Neither running program contains `sleep`. Neither contains `Thread.stop`. A pause and a forced break are both outside this sample.
:::

:::qa
How does a race condition happen on count?
---
`count = count + 1` is read, add, write. Two threads can read the same number and both write the same next number. One of the two adds is lost. Instead of 2000 you can see a smaller number, and a different one on the next run. That is why a program without a lock is not the running sample here.

`volatile` shows the latest value. It does not make the three steps one step. Threads that only read do not create this race. Threads that write do, when they write the same variable. `JoinDemo` has no such number. There the only issue was print order. The shared-count picture is an analogy, and Big Billion Days is a public sale name.
:::

:::qa
Why do synchronized and join together produce 2000?
---
The lock of a `static synchronized` method is the class object. One thread is inside `add` at a time. The other can be blocked. Every increment completes. 1000 and 1000 make 2000 calls, and no call writes in the middle of another.

`join` holds the print until both loops have finished. If there is only a lock and no `join`, the print can show a middle number. That number can be correct for that moment, and still not be 2000. You need both. A wrong lock, such as a new object every time, stops nothing. `Thread.stop` in the middle breaks the promise. Do not call it. Flipkart keeps one counter exact this way. The sample's 2000 is lesson arithmetic, not a private counter.
:::
