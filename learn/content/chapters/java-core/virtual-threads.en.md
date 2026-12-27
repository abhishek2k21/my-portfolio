---
title: "Virtual threads"
slug: virtual-threads
section: java-core
description: "Virtual threads are lightweight JVM-managed threads (Java 21+) that yield their carrier thread on most blocking I/O (such as socket I/O and Thread.sleep)."
tags: ["virtual-thread", "join", "atomic"]
code: java
template: concept
---

## Why it matters

Think about what happens when a traditional Java web server handles 10,000 incoming requests at once. Each classic **platform thread** wraps a 1:1 OS thread and typically reserves roughly 1 MB of **virtual address space** for its native thread stack (not 10 GB of physical RAM committed upfront—physical pages commit as stack depth grows, yet 10,000 OS threads still carry heavy stack memory footprint and kernel context-switching overhead), even though most of that time they are just sitting idle waiting for a database query or REST API to respond.

Virtual threads solve that bottleneck: they let you write simple, readable blocking code while the JVM multiplexes thousands—or even millions—of waiting tasks onto a tiny pool of OS carrier threads.

## Definition

A **virtual thread** (finalized in **Java 21**) is a lightweight `Thread` scheduled by the JVM rather than the operating system, mounted onto a small pool of OS **carrier threads**.

You launch one with `Thread.startVirtualThread(runnable)` and wait for it to finish with `worker.join()`. Whenever a virtual thread hits a JDK-managed blocking operation like `Thread.sleep`, `ReentrantLock`, or socket I/O, the JVM **unmounts** it from its carrier thread so another virtual thread can immediately use that carrier (note that some file I/O or native calls can still block/pin a carrier). Because of that, virtual threads scale **waiting/I/O concurrency**, not CPU-bound math loops.

## How it works

### Stepping through `startVirtualThread`, carrier unmounting, and `join()`

Let's trace what the JVM actually does when you run `Thread.startVirtualThread(task)`:

```java
Thread worker = Thread.startVirtualThread(() -> {
    // mounted on a carrier thread from ForkJoinPool
});
worker.join(); // main pauses here until worker finishes
```

1. `startVirtualThread` creates a virtual `Thread` with a tiny, growable stack in the Java heap and schedules it onto the JVM's carrier pool (backed by a `ForkJoinPool`).
2. While `worker` runs Java code, it sits on one OS carrier thread. The moment it blocks on `Thread.sleep(...)`, a socket read, or `join()`, the JVM parks `worker`'s stack in the heap and frees the carrier thread for another virtual thread.
3. Once the I/O finishes, the JVM remounts `worker` onto an available carrier thread and resumes right where it left off.

Always call `worker.join()` (or use a structured scope/executor) before reading results or exiting `main`. Virtual threads are daemon threads by default, so if `main` finishes first, the JVM shuts down immediately without waiting for `worker` to complete. Also, never rely on `System.out.println` inside multiple virtual threads for ordering—each `println` is synchronized internally so characters do not interleave mid-line, yet lines can still appear in any order unless `main` prints after `join()`.

### Carrier thread pinning (`synchronized` in Java 21 vs `ReentrantLock`)

Unmounting has one famous catch in **Java 21**: **pinning**. If a virtual thread blocks (for example, on socket/DB I/O or `Thread.sleep`) while inside a `synchronized` block or method—or during a native/JNI call—it becomes **pinned** to its OS carrier thread and *cannot* unmount. That carrier thread stays blocked until the I/O finishes, starving other virtual threads if many requests pin carriers at once.

To avoid pinning on Java 21, guard blocking I/O sections with `ReentrantLock` instead of `synchronized`—waiting on or blocking inside a `ReentrantLock` lets the virtual thread unmount cleanly. (Keep short, pure in-memory `synchronized` blocks if they never block, and note that `synchronized` pinning was fixed in **Java 24** via JEP 491—though native/JNI frames on the stack can still pin the carrier.)

### Sharing heap state safely with `AtomicInteger`

Even though virtual threads are lightweight, they still share the exact same heap memory as platform threads. If two virtual threads both run `count++` on a plain `int`, both can read `0` at the same time, add `1`, and write `1` back—losing an update.

Calling `count.addAndGet(1)` on an `AtomicInteger` safely increments without locks: the Java spec guarantees atomic read-modify-write semantics (on x86-64, HotSpot commonly compiles it to a single `LOCK XADD` instruction rather than a CAS loop), so two concurrent virtual threads always land on `2`.

| | Virtual thread | Platform thread |
| --- | --- | --- |
| What it is | JVM-managed thread mounted on a carrier | 1:1 wrapper around an OS thread |
| Syntax | `Thread.startVirtualThread(task)` | `new Thread(task).start()` |
| Best for | High-concurrency blocking I/O (HTTP, DB, sleep) | CPU-bound computation |
| Memory | Tiny heap-allocated stack; scales to thousands+ | ~1 MB reserved virtual stack space per OS thread |
| Common pitfall | Pinning carrier via blocking I/O in `synchronized` (Java 21) | Spawning thousands of OS threads for I/O |

Use virtual threads whenever tasks spend most of their time waiting on network I/O, `Thread.sleep`, or `java.util.concurrent` locks like `ReentrantLock` (which unmount cleanly, unlike `synchronized` in Java 21 or certain file/native calls); keep fixed platform thread pools for pure CPU-heavy number crunching.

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
- Performing blocking I/O inside a `synchronized` block on Java 21, which pins the virtual thread to its OS carrier thread—use `ReentrantLock` around blocking I/O instead (`synchronized` pinning was removed in Java 24 via JEP 491, though native/JNI frames can still pin).

## Summary

- `Thread.startVirtualThread` launches a lightweight JVM-managed thread (Java 21+) and `join()` waits for it to finish deterministically.
- Virtual threads share heap state, and `AtomicInteger.addAndGet(1)` reaches `2` safely via atomic hardware primitives (e.g., `LOCK XADD` on x86-64).
- Virtual threads on JDK-managed blocking operations (like socket I/O, `Thread.sleep`, or `ReentrantLock`) unmount from their OS carrier thread, letting thousands of waiting tasks share a small carrier pool (though some file I/O and native calls can still block/pin).
- In Java 21, blocking inside `synchronized` (or native code) **pins** the carrier thread—prefer `ReentrantLock` around blocking I/O (Java 24 JEP 491 fixes `synchronized` pinning, though native/JNI frames can still pin).
- Virtual threads do not speed up CPU-bound work; their win is low stack footprint and high-concurrency I/O scalability.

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
`addAndGet(1)` performs an atomic read-modify-write (the Java spec guarantees atomicity; on x86-64 HotSpot commonly emits a single `LOCK XADD` instruction rather than a CAS retry loop), and `join()` ensures both threads finish before `main` reads `count.get()`.
:::

:::qa
Why doesn't a virtual thread make a CPU-bound loop faster?
---
A CPU-bound loop keeps its carrier thread busy the entire time. Virtual threads only improve throughput when tasks unmount while waiting (such as on socket I/O, `Thread.sleep`, or `ReentrantLock`—not all file or native I/O unmounts), letting another virtual thread use the carrier.
:::

:::qa
What is carrier thread pinning in Java 21, and how do you avoid it?
---
In Java 21, if a virtual thread blocks on I/O or `sleep` while inside a `synchronized` block/method (or a native call), it is **pinned** to its OS carrier thread and cannot unmount, holding up that carrier. Avoid it by replacing `synchronized` around blocking I/O with `ReentrantLock`, which unmounts cleanly (`synchronized` pinning was fixed in Java 24 via JEP 491, though native/JNI frames can still pin).
:::

:::qa
What is the memory difference between a virtual thread and a platform thread?
---
A platform thread reserves roughly 1 MB of virtual address space for its OS stack (committing physical RAM pages as stack depth grows) plus kernel scheduling state, making thousands of idle threads costly. A virtual thread uses a small, growable heap-allocated stack, allowing massive numbers of concurrent waiting tasks on a small carrier pool.
:::

### Say this in the interview:

- "Virtual threads (final in Java 21) are lightweight JVM-managed threads ideal for high-concurrency blocking I/O, unmounting from OS carrier threads on JDK-managed blocking calls (like sockets, `Thread.sleep`, and `ReentrantLock`, though some file/native calls can still pin)."
- "In Java 21, blocking inside a `synchronized` block pins the virtual thread to its carrier OS thread, so prefer `ReentrantLock` around blocking I/O (Java 24 JEP 491 lifted `synchronized` pinning, though native/JNI frames can still pin)."
- "Never pool virtual threads—create one per task via `Executors.newVirtualThreadPerTaskExecutor()` and bound downstream DB/API concurrency with a `Semaphore`."
