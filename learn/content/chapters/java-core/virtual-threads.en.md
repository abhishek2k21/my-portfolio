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

First we start a virtual thread and wait for it with `join()`. Predict whether `done` prints before or after `join()`, and whether the worker prints anything.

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

`startVirtualThread` creates and starts the worker, which performs `1 + 1` without printing. `worker.join()` pauses `main` until the worker finishes, and only then does `main` print `done`, so the output order never races.

The second program performs two concurrent increments. Predict whether `main` prints `1` or `2`.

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

Each virtual thread calls `addAndGet(1)`, which performs the read and increment atomically so neither update overwrites the other. Waiting on both `join()` calls before calling `count.get()` guarantees `main` prints `2`.

Try it yourself: if both the worker and `main` printed without `join()`, why would the output order not stay fixed?

:::answer
Without `join()`, the scheduler can run the worker's print either before or after `main`'s print, because `main` does not wait for the worker to finish. Keeping printing inside `main` after `join()` in `VirtualDone` and `TwoAdds` guarantees deterministic output.
:::

## Common mistakes

- Printing directly from inside virtual threads and expecting a fixed line order across runs.
- Forgetting `join()` and allowing `main` to print or exit before the virtual thread finishes.
- Assuming a tight CPU-bound loop runs faster on a virtual thread than on a platform thread.
- Incrementing a plain `int` from two virtual threads instead of using `AtomicInteger.addAndGet(1)` or synchronization, which can lose an update.
- Printing the virtual thread's ID, which changes on every run.

## Summary

- **Start and join.** `Thread.startVirtualThread` starts the worker, `join()` waits for it to complete, and `main` prints `done`.
- **Deterministic output.** Keeping output in `main` after `join()` prevents the worker from racing with `main`.
- **Atomic updates.** Two virtual threads safely increment an `AtomicInteger` via `addAndGet(1)`, and `main` prints `2` after both joins.
- **Blocking vs. CPU.** A waiting virtual thread yields its carrier thread to other tasks, whereas a CPU-bound loop holds the carrier and runs at the same speed.
- **Lower memory footprint.** Unlike platform threads backed by large OS stacks, virtual threads do not reserve a fixed OS stack, making thousands of waiting tasks practical.

The next chapter is Sequenced collections, where `getFirst`, `getLast`, and `reversed` run on a list of Meera then Asha.

## Practice

1. What does `VirtualDone` print, and why is `done` printed on `main` rather than inside the worker?

:::answer
It prints `done`. `join()` waits until the worker finishes before `main` prints. If the worker printed instead, the scheduler could interleave its output before or after other lines on `main`; here the worker only computes `1 + 1` and prints nothing.
:::

2. Why does `TwoAdds` print `2`, and why doesn't a plain `int` give that same guarantee?

:::answer
Both virtual threads call `addAndGet(1)` and both `join()` calls finish before `count.get()`, so the output is `2`. `addAndGet(1)` performs the read and add as a single atomic step. On a plain `int`, both threads could read `0` simultaneously and overwrite each other, leaving `1` instead of `2`.
:::

## Interview Q&A

:::qa
What do startVirtualThread and join do together?
---
`Thread.startVirtualThread` creates and immediately starts a virtual thread, while `join()` pauses `main` until that virtual thread finishes. In `VirtualDone`, the worker performs its work silently and `main` prints `done` after `join()`, avoiding any output race or changing thread IDs.
:::

:::qa
How do two virtual threads reliably produce 2 on an AtomicInteger?
---
Each virtual thread calls `addAndGet(1)`, which executes the read and increment as one atomic operation so neither update is lost. Calling `join()` on both threads before `count.get()` ensures both increments are complete and visible when `main` prints `2`. A plain `int` could lose an update if both threads read `0` at the same time.
:::

:::qa
Why doesn't a virtual thread make a CPU-bound loop faster?
---
A CPU-bound calculation keeps the underlying carrier thread busy the entire time and does not become shorter on a virtual thread. Virtual threads improve scalability when tasks block on JDK operations like `Thread.sleep` or socket I/O, because the waiting virtual thread steps off its carrier so other virtual threads can run.
:::

:::qa
What is the memory difference between a virtual thread and a platform thread?
---
A platform thread wraps an OS thread and reserves a large native stack, which becomes expensive when thousands of tasks are waiting simultaneously. A virtual thread does not reserve a large fixed OS stack and lets many waiting tasks share a small pool of carrier threads—though for a single CPU-bound calculation, both behave the same.
:::
