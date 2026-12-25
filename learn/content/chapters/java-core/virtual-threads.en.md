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

A platform thread wraps an OS thread and reserves a large native stack (~1 MB), so spawning thousands of them for waiting I/O tasks quickly exhausts memory. Virtual threads let the JVM run thousands of concurrent blocking tasks on just a few OS carrier threads.

Where you'll see this in a real job: handling high-concurrency HTTP/gRPC requests, calling downstream databases or REST APIs in parallel, and writing simple blocking code that scales without reactive callbacks.

## Definition

A **virtual thread** (finalized in Java 21) is a lightweight `Thread` scheduled by the JVM onto a small pool of OS **carrier threads**.
- Start one with `Thread.startVirtualThread(runnable)` and wait for completion with `worker.join()`.
- When a virtual thread blocks (e.g., `Thread.sleep`, socket/DB I/O), the JVM unmounts it from its carrier so other virtual threads can run.
- Unlike platform threads, virtual threads do not speed up CPU-bound loops—they scale **blocking/waiting** concurrency.

## How it works

### 1. `startVirtualThread` and `join()`

`Thread.startVirtualThread` creates and immediately starts a virtual thread, returning the `Thread` handle:

```text
Thread worker = Thread.startVirtualThread(() -> {
    // runs on a JVM carrier thread
});
worker.join(); // main waits until worker finishes
```

- Always `join()` (or use a structured/executor scope) before reading results or exiting `main`; otherwise `main` can finish before the virtual thread runs.
- Don't rely on `System.out.println` inside multiple virtual threads for ordering—lines can interleave unless coordinated.

### 2. Thread-Safe State with `AtomicInteger`

Virtual threads still share heap memory, so concurrent mutations still need synchronization or atomic types. Calling `count.addAndGet(1)` on an `AtomicInteger` performs the read and increment atomically—unlike a plain `int`, where two virtual threads could read `0` and overwrite each other.

### 3. Virtual Threads vs Platform Threads

| | Virtual thread | Platform thread |
| --- | --- | --- |
| What it is | JVM-managed thread mounted on a carrier | 1:1 wrapper around an OS thread |
| Syntax | `Thread.startVirtualThread(task)` | `new Thread(task).start()` |
| Best for | High-concurrency blocking I/O (HTTP, DB, sleep) | CPU-bound computation |
| Memory | Tiny heap-allocated stack; scales to thousands+ | Large fixed OS stack (~1 MB) |
| Common pitfall | Expecting CPU loops to run faster | Spawning thousands of OS threads for I/O |

Which one should you pick? Use virtual threads for I/O-heavy workloads where tasks spend time waiting; stick to platform thread pools for pure CPU-bound work.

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

- `worker.join()` ensures `main` waits for the virtual thread to finish before printing `done`.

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

- Each virtual thread calls `addAndGet(1)` atomically, and `main` prints `2` after both `join()` calls complete.

### Try it yourself

If both the worker and `main` printed without `join()`, why would the output order not stay fixed?

:::answer
Without `join()`, `main` does not wait for the worker to finish, so the scheduler can run the worker's print either before or after `main`'s print.
:::

## Common mistakes

- **Skipping `join()`:** `main` can exit before the virtual thread finishes its work.
- **Expecting faster CPU loops:** Virtual threads only scale blocking/waiting I/O; CPU-bound loops hold the carrier thread and run at the same speed.
- **Mutating a plain `int`:** Shared updates across virtual threads still race; use `AtomicInteger` or locks.
- **Pooling virtual threads:** Virtual threads are cheap to create per task—never put them in a fixed-size pool.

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
