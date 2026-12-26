---
title: "Virtual threads"
slug: virtual-threads
section: java-core
description: "Virtual threads are lightweight JVM-managed threads (Java 21+) that yield their carrier thread while waiting on I/O."
tags: ["virtual-thread", "join", "atomic"]
code: java
template: concept
---

## Why it matters

Think about what happens when a traditional Java web server handles 10,000 incoming requests at once. Each classic **platform thread** wraps a 1:1 OS thread and reserves roughly 1 MB of native stack memory—so 10,000 threads burn ~10 GB of RAM before doing any real work, and most of that time they are just sitting idle waiting for a database query or REST API to respond.

Virtual threads solve that bottleneck: they let you write simple, readable blocking code while the JVM multiplexes thousands—or even millions—of waiting tasks onto a tiny pool of OS carrier threads.

## Definition

A **virtual thread** (finalized in **Java 21**) is a lightweight `Thread` scheduled by the JVM rather than the operating system, mounted onto a small pool of OS **carrier threads**.

You launch one with `Thread.startVirtualThread(runnable)` and wait for it to finish with `worker.join()`. Whenever a virtual thread hits a blocking operation like `Thread.sleep` or network/DB I/O, the JVM **unmounts** it from its carrier thread so another virtual thread can immediately use that carrier. Because of that, virtual threads scale **waiting/I/O concurrency**, not CPU-bound math loops.

## How it works

### Stepping through `startVirtualThread`, carrier unmounting, and `join()`

Let's trace what the JVM actually does when you run `Thread.startVirtualThread(task)`:

```text
Thread worker = Thread.startVirtualThread(() -> {
    // mounted on a carrier thread from ForkJoinPool
});
worker.join(); // main pauses here until worker finishes
```

1. `startVirtualThread` creates a virtual `Thread` with a tiny, growable stack in the Java heap and schedules it onto the JVM's carrier pool (backed by a `ForkJoinPool`).
2. While `worker` runs Java code, it sits on one OS carrier thread. The moment it blocks on `Thread.sleep(...)`, a socket read, or `join()`, the JVM parks `worker`'s stack in the heap and frees the carrier thread for another virtual thread.
3. Once the I/O finishes, the JVM remounts `worker` onto an available carrier thread and resumes right where it left off.

Always call `worker.join()` (or use a structured scope/executor) before reading results or exiting `main`. Virtual threads are daemon threads by default, so if `main` finishes first, the JVM shuts down immediately without waiting for `worker` to complete. Also, never rely on `System.out.println` inside multiple virtual threads for ordering—lines can interleave in any order unless `main` prints after `join()`.

### Sharing heap state safely with `AtomicInteger`

Even though virtual threads are lightweight, they still share the exact same heap memory as platform threads. If two virtual threads both run `count++` on a plain `int`, both can read `0` at the same time, add `1`, and write `1` back—losing an update.

Calling `count.addAndGet(1)` on an `AtomicInteger` performs the read and increment as a single unbreakable CPU instruction (CAS), so two concurrent virtual threads always land on `2`.

| | Virtual thread | Platform thread |
| --- | --- | --- |
| What it is | JVM-managed thread mounted on a carrier | 1:1 wrapper around an OS thread |
| Syntax | `Thread.startVirtualThread(task)` | `new Thread(task).start()` |
| Best for | High-concurrency blocking I/O (HTTP, DB, sleep) | CPU-bound computation |
| Memory | Tiny heap-allocated stack; scales to thousands+ | Large fixed OS stack (~1 MB) |
| Common pitfall | Expecting CPU loops to run faster | Spawning thousands of OS threads for I/O |

Use virtual threads whenever tasks spend most of their time waiting on network, disk, or locks; keep fixed platform thread pools for pure CPU-heavy number crunching.

## Example

First, start a virtual thread, wait with `join()`, and print `done` from `main`.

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

`worker.join()` blocks `main` until the virtual thread finishes computing `step`, guaranteeing `done` prints only after `worker` completes.

Next, two virtual threads safely increment an `AtomicInteger` concurrently.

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

Each virtual thread calls `addAndGet(1)` atomically, and `main` waits for both `first.join()` and `second.join()` before printing `2`.

### Try it yourself

If both the worker and `main` printed without `join()`, why would the output order not stay fixed?

:::answer
Without `join()`, `main` does not wait for the worker to finish, so the scheduler can run the worker's print either before or after `main`'s print.
:::

## Common mistakes

- Skipping `join()`, which lets `main` exit and kill virtual threads (since they are daemon threads) before they finish.
- Expecting CPU-bound `for` loops to run faster on virtual threads—a tight CPU loop never yields its carrier thread.
- Mutating a plain `int` across virtual threads instead of using `AtomicInteger` or proper synchronization.
- Putting virtual threads into a fixed-size thread pool; they are meant to be created fresh per task and discarded when done.

## Summary

- `Thread.startVirtualThread` launches a lightweight JVM-managed thread (Java 21+) and `join()` waits for it to finish.
- Keeping output in `main` after `join()` ensures deterministic ordering (`done`).
- Virtual threads still share heap state, so use `AtomicInteger.addAndGet(1)` to safely reach `2` across concurrent threads.
- Blocking virtual threads unmount from their OS carrier thread, letting thousands of waiting I/O tasks share a few carriers.
- Virtual threads do not speed up CPU-bound work; their win is memory efficiency and I/O scalability.

Next, `Sequenced collections` shows how Java 21 adds `getFirst()`, `getLast()`, and `reversed()` to ordered collections.

## Practice

1. What does `VirtualDone` print, and why is `done` printed on `main` after `join()`?

:::answer
It prints `done`. Calling `worker.join()` guarantees the virtual thread finishes before `main` prints, preventing any output race.
:::

2. Why does `TwoAdds` print `2`, and why wouldn't a plain `int` give that same guarantee?

:::answer
Both virtual threads call `addAndGet(1)` atomically and `main` waits for both `join()` calls before reading `count.get()`. A plain `int` could lose an update if both threads read `0` at the same time.
:::

## Interview Q&A

:::qa
What do startVirtualThread and join do together?
---
`Thread.startVirtualThread` creates and immediately starts a virtual thread, while `join()` blocks the caller until that virtual thread finishes, ensuring deterministic ordering.
:::

:::qa
How do two virtual threads reliably produce 2 on an AtomicInteger?
---
`addAndGet(1)` performs the read and increment as a single atomic operation, and `join()` ensures both threads finish before `main` reads `count.get()`.
:::

:::qa
Why doesn't a virtual thread make a CPU-bound loop faster?
---
A CPU-bound loop keeps its carrier thread busy the entire time. Virtual threads only improve throughput when tasks block on I/O or `Thread.sleep`, because the JVM unmounts the waiting virtual thread so another can use the carrier.
:::

:::qa
What is the memory difference between a virtual thread and a platform thread?
---
A platform thread reserves a large fixed OS stack (often ~1 MB), making thousands of waiting threads expensive. A virtual thread uses a small, growable heap-allocated stack, allowing millions of concurrent waiting tasks on a small carrier pool.
:::
