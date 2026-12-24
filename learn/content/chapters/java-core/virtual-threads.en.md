---
title: "Virtual threads"
slug: virtual-threads
section: java-core
description: "A virtual thread starts, join waits until it finishes, and main prints done after that."
tags: ["virtual-thread", "join", "atomic"]
code: java
template: concept
---

## Why it matters

A platform thread wraps an OS thread, and each OS thread allocates a large stack, so spinning up thousands of them for waiting tasks quickly gets expensive. A virtual thread is a lightweight JVM-managed thread that runs on a carrier platform thread and can step off that carrier whenever it blocks or waits. Where you'll see this in a real job: thousands of waiting I/O calls can run on virtual threads, while `main` waits with `join()` before printing so the output order never races.

## Definition

A virtual thread is a lightweight `Thread` (finalized in Java 21) started with `Thread.startVirtualThread` and scheduled by the JVM onto a carrier thread. Unlike a platform thread—which ties up an OS thread for its entire lifetime—a virtual thread frees its carrier while waiting. Calling `join()` pauses `main` until that virtual thread finishes.

Tiny example: a virtual worker runs, `join()` waits for it to finish, and `main` prints `done`—the worker itself prints nothing.

## How it works

### start begins the work, and join fixes the order

`Thread.startVirtualThread` creates and immediately starts a virtual thread, returning the `Thread` handle. In the first example, the lambda simply computes `int step = 1 + 1` without printing anything, and `worker.join()` waits until it finishes before `main` prints `done`. If the worker also printed, the scheduler could run the worker's print before or after `main`'s print, creating a race condition; `join()` guarantees `done` prints only after the worker is done.

If two workers both print before `join()`, their output lines can interleave unpredictably. That is why none of the virtual threads on this page print directly—only `main` prints after joining. We also avoid printing the thread id, since it changes on every run. Notice that `main` declares `throws InterruptedException` because `join()` can throw it, even though nothing interrupts the thread here.

### AtomicInteger keeps two adds in one count

In the second program, two virtual threads each call `addAndGet(1)` on an `AtomicInteger` initialized to `0`. After both `join()` calls finish, `main` prints `count.get()`, which is guaranteed to be `2`. Because `addAndGet(1)` performs the read and increment as one atomic step, no update is lost—unlike a plain `int` field, where both threads could read `0` and both write `1`.

Keep in mind that this example demonstrates safe coordination rather than speed: virtual threads do not make tight CPU loops run faster, because CPU-bound work holds onto the carrier thread for the entire calculation. The real benefit appears when tasks block on JDK calls like `Thread.sleep` or socket reads, allowing a waiting virtual thread to release its carrier so other virtual threads can run.

### A platform thread has a different cost

Calling `new Thread(...)` creates a platform thread backed by an OS thread with a large native stack (often around a megabyte), so thousands of waiting platform threads demand gigabytes of stack memory. Virtual threads do not reserve a fixed OS stack of that size, allowing many waiting tasks to share just a few carrier threads. That is a memory and scalability advantage for blocking workloads—not a way to speed up a single CPU calculation.

| | Virtual thread | Platform thread |
| --- | --- | --- |
| What it is | A JVM thread that runs on a carrier | A wrapper around an OS thread |
| Syntax | `Thread.startVirtualThread`, then `join` | `new Thread`, then `start` |
| When you use it | Many tasks wait | A few threads stay on the CPU |
| Speed or memory | Waiting tasks share carriers. A CPU loop does not get faster. A smaller stack | One OS thread and a large stack. A CPU loop is not faster here either |
| Common pitfall | Printing from the worker, so the order races | Starting thousands of OS threads for waiting work |

Which one should you pick? When many tasks wait, pick a virtual thread, because a waiting thread can leave the carrier. When a small calculation stays on the CPU, a platform thread is enough, because a virtual thread does not make that calculation faster.

## Example

The worker starts. Before you look at the output, guess whether `done` arrives before or after `join`, and whether the worker prints anything.

```java VirtualDone.java run
public class VirtualDone {
    public static void main(String[] args) throws InterruptedException {
        // start a virtual thread, wait until it finishes, then print done
        Thread worker = Thread.startVirtualThread(() -> {
            int step = 1 + 1;
        });
        worker.join();
        System.out.println("done");
    }
}
```

**Expected output**

```output
done
```

`startVirtualThread` starts the worker. The lambda does not print. `join` waits until the worker has finished. After that, `main` prints `done`. There is no line from the worker, so the order does not race.

The second program does two adds. Before you look at the output, guess whether `main` prints `1` or `2`.

```java TwoAdds.java run
import java.util.concurrent.atomic.AtomicInteger;

public class TwoAdds {
    public static void main(String[] args) throws InterruptedException {
        // two virtual threads each add one; main prints after both joins
        AtomicInteger count = new AtomicInteger(0);
        Thread first = Thread.startVirtualThread(() -> {
            count.addAndGet(1);
        });
        Thread second = Thread.startVirtualThread(() -> {
            count.addAndGet(1);
        });
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

**Expected output**

```output
2
```

Each thread adds `1`. `addAndGet` does that add in one step, so one update does not wipe the other. Both joins finish before `get`. The print is `2`. Neither thread prints on its own.

Try it yourself. If `done` prints inside the worker and `main` also prints, without `join`, why does the order not stay fixed?

:::answer
The scheduler can run the worker's print first or `main`'s print first. Without `join`, `main` does not see that the worker has finished. That is why the worker on this page does not print. In `VirtualDone`, `join` comes first and `done` comes after it. In `TwoAdds`, the print is also after both joins.
:::

## Common mistakes

- Printing inside the virtual thread. The order of two lines can race.
- Forgetting `join` and letting `main` print first.
- Treating a tight CPU loop as faster on a virtual thread. That loop does not get faster.
- Letting two threads do `+ 1` on a plain `int`. One add can be lost. `addAndGet` stops that.
- Printing the thread id. The id changes every run.

## Summary

- **Start and join.** `startVirtualThread` starts the worker, `join` waits for it, and `main` prints `done`.
- **No worker print.** The worker writes no line, so the order of `done` does not race.
- **Two adds.** Two virtual threads add `1` on an `AtomicInteger`, both join, and `main` prints `2`.
- **Wait.** A waiting virtual thread can leave the carrier. A CPU loop does not get faster.
- **Platform.** A platform thread is an OS thread and takes a large stack. That is expensive for thousands of waiting tasks.

The next chapter is Sequenced collections, where `getFirst`, `getLast`, and `reversed` run on a list of Meera then Asha.

## Practice

1. What does `VirtualDone` print, and why is `done` not inside the worker?

:::answer
The print is `done`. `join` waits until the worker finishes, then `main` prints. A print inside the worker would let the scheduler run that line before or after `main`. On this page the worker only does `1 + 1` and writes nothing.
:::

2. Why does `TwoAdds` print `2`, and why is that promise missing on a plain `int`?

:::answer
Two threads call `addAndGet(1)` and both joins finish before `get`, so the print is `2`. `addAndGet` does the add in one step. On a plain `int`, two threads can both read `0` and one write can wipe the other. A `1` can remain. This program does not measure speed.
:::

## Interview Q&A

:::qa
What do startVirtualThread and join do together?
---
startVirtualThread creates a virtual thread and starts it. join holds main until that thread has finished. In VirtualDone the worker does not print. main prints done after join. A print inside the worker can race the order, so that line is not here. The thread id is not printed either, because it changes every run.
:::

:::qa
How do two virtual threads make 2 on an AtomicInteger?
---
Each thread calls addAndGet(1). That call does the read and the add as one step, so one update does not wipe the other. Both joins return before get, so both adds are visible and the print is 2. On a plain int field both threads can read 0 and one add can be lost. The threads themselves do not print.
:::

:::qa
Why does a virtual thread not make a CPU loop faster?
---
A CPU calculation holds the carrier thread for that whole time. A virtual thread does not make the calculation smaller. The gain is when the task blocks in a JDK call, such as sleep or a socket read. A waiting virtual thread can leave the carrier. The tasks on this page do not block. They show start, join, and a safe add.
:::

:::qa
What is the memory difference from a platform thread?
---
A platform thread is a wrapper around an OS thread and takes a large OS stack. Thousands of waiting tasks ask for thousands of stacks. A virtual thread does not reserve an OS stack of that size, and waiting work can run on a few carrier threads. That is not a faster CPU loop. One small calculation stays the same calculation on both.
:::
