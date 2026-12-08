---
title: "wait and notify"
slug: wait-notify
section: java-concurrency
description: "wait sleeps only while the flag is false. notifyAll wakes the waiter, who rechecks the flag."
tags: ["wait","notify","monitor"]
code: java
---

## Why it matters

A server should not burn a core spinning until the cook finishes. wait parks the server and releases the monitor so the cook can enter. notifyAll wakes the parked threads. The wake is not the meal. The server must look at the flag again, because a wake can be spurious and because the cook might have been notifying a different condition. The flag also saves a missed signal. If the cook sets ready before the server waits, the server sees the flag and does not wait at all. Without the flag, a notify that happened too early is gone, and wait can last forever. This build cannot host a forever wait, so both programs finish.

## Definition

Object.wait, notify, and notifyAll must be called by a thread that owns that object's monitor. Otherwise the call throws IllegalMonitorStateException. WaitForPlates calls them inside synchronized (box). wait releases the monitor and parks the caller. The cook can then acquire box, store 100, set ready, and call notifyAll. notifyAll does not hand the monitor to the waiter. The cook leaves the synchronized block first. The waiter then reacquires the monitor and returns from wait. The condition is a while loop, not a single if. The JavaDoc for wait says a thread can wake without notify, interrupt, or timeout. That is a spurious wakeup. The loop waits again if ready is still false. FlagBeforeWait starts with ready already true, so the loop body never runs and the program prints already 100. That is the missed-signal case made safe. A notify with no flag, issued before wait, would leave the waiter parked. This chapter does not run that hang.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

The server waits while ready is false. The cook stores 100, sets ready, and calls notifyAll. The print is 100.

```java WaitForPlates.java run
// The build checks this run.
public class WaitForPlates {
    static final Object box = new Object();
    static int plates = 0;
    static boolean ready = false;
    public static void main(String[] args) throws Exception {
        Thread server = new Thread(() -> {
            synchronized (box) {
                while (!ready) {
                    try {
                        box.wait();
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    }
                }
                System.out.println(plates);
            }
        });
        Thread cook = new Thread(() -> {
            synchronized (box) {
                plates = 100;
                ready = true;
                box.notifyAll();
            }
        });
        server.start();
        cook.start();
        server.join();
        cook.join();
    }
}
```

**Expected output**

```output
100
```

ready is already true, so the while loop never calls wait. The print is already 100.

```java FlagBeforeWait.java run
// The build checks this run.
public class FlagBeforeWait {
    public static void main(String[] args) throws Exception {
        final Object box = new Object();
        boolean ready = true;
        int plates = 100;
        synchronized (box) {
            while (!ready) {
                box.wait();
            }
            System.out.println("already " + plates);
        }
    }
}
```

**Expected output**

```output
already 100
```

Either order of the two threads in WaitForPlates ends at 100. If the server enters first, ready is false, so it waits and releases box. The cook sets plates to 100 and ready to true, notifies, and leaves. The server wakes, sees ready, and prints 100. If the cook enters first, the flag is already true when the server acquires the monitor, so the while loop does not wait, and the print is still 100. FlagBeforeWait is that second path with no second thread. The loop condition fails immediately. Calling wait outside synchronized is the exception path. These files stay inside the block, so they print instead of throwing.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Server path: ready is false, wait, cook writes 100 and ready, notifyAll, server prints 100. Cook-first path: ready is true before the server tests it, the loop does not call wait, the server prints 100. FlagBeforeWait prints already 100 because the flag starts true. No file prints 0, because the print sits after the loop that requires ready.

## Common mistakes

- Calling wait or notify without owning the monitor. That throws IllegalMonitorStateException.
- Using if instead of while. A spurious wake can continue while the flag is still false.
- Believing notifyAll runs the waiter before the notifier leaves the block.
- Notifying with no flag. A signal that arrives before wait is lost, and wait can hang.

## Summary

- wait, notify, and notifyAll require ownership of that object's monitor.
- wait releases the monitor. The waiter must acquire it again after the wake.
- Test the flag in a while loop. An if loses to a spurious wakeup.
- A flag keeps a notify that happened first from becoming a lost signal.
- Both programs print a finished 100. Neither one waits forever.

## Practice

1. What does WaitForPlates print if the server starts first?

:::answer
100. The server waits while ready is false. The cook sets plates and ready, calls notifyAll, and the server prints after it rechecks the flag.
:::

2. What does FlagBeforeWait print, and why does it not hang?

:::answer
It prints already 100. ready starts true, so the while condition is false and wait is never called.
:::

3. Why is the condition a while and not an if?

:::answer
wait can return without a notify. The loop looks at ready again and waits if the meal is still not there.
:::

## Interview Q&A

:::qa
What exception do you get from wait outside synchronized?
---
IllegalMonitorStateException. The caller must own the object's monitor. The same rule applies to notify and notifyAll.
:::

:::qa
Does wait keep the lock?
---
No. wait releases the monitor so another thread can enter the synchronized block and make the condition true.
:::

:::qa
Does notifyAll pass the lock to the waiter?
---
No. The notifying thread still holds the monitor until it leaves the block. The waiter acquires it after that and only then returns from wait.
:::

:::qa
Why keep a boolean next to the signal?
---
notify is not remembered. If it happens before wait, and ready is still false, the waiter has nothing to see and can wait forever. The flag is the memory.
:::

:::qa
What is a spurious wakeup?
---
A return from wait with no notify, no interrupt, and no timeout. The while loop exists so the thread waits again when the condition is still false.
:::

## Problems

Read these next. They are the Java 21 pages for Thread, wait, happens-before, locks, atomics, pools, concurrent maps, and virtual threads.

1. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
2. [Object.wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
3. [Happens-before](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
4. [ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)
5. [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
6. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
7. [ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html)
8. [Virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)
