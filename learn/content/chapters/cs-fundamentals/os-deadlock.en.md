---
title: Deadlock
slug: os-deadlock
section: cs-fundamentals
description: "When two or more threads wait forever for resources held by each other, the system stalls permanently unless one of the four Coffman conditions is broken."
tags: [deadlock, locks, coffman, os]
template: concept
code: none
---

## Why it matters

In production, a deadlocked service often shows `0%` CPU, throws zero exceptions, and still times out every incoming request. If two database transactions lock rows in opposite order or two services make synchronous cyclic calls, threads block forever. Interviewers ask about deadlocks to verify that you know the four Coffman conditions, can prevent cycles with lock ordering, and can diagnose a real hang using a thread dump like `jstack`.

## Definition

A deadlock is a permanent blocking state in which two or more threads or processes wait indefinitely for resources held by one another, so none of them can proceed. A deadlock is only possible when all four Coffman conditions hold simultaneously: **Mutual Exclusion**, **Hold and Wait**, **No Preemption**, and **Circular Wait**.

Imagine two cars meeting head-on in a single-lane tunnel: each driver occupies one end and refuses to back up until the other moves first. Neither car can advance, and traffic stays frozen forever.

## How it works

### The four Coffman conditions

All four conditions must hold at the same time for a deadlock to occur — breaking even one makes deadlock impossible:

1. **Mutual Exclusion:** The resource is non-shareable; only one thread can hold it at a time (such as a mutex lock).
2. **Hold and Wait:** A thread holds at least one resource while waiting to acquire another resource held by someone else.
3. **No Preemption:** The OS or another thread cannot forcibly take a held resource away; the owner must release it voluntarily.
4. **Circular Wait:** A closed chain of threads exists where Thread A waits for a lock held by Thread B, and Thread B waits for a lock held by Thread A.

### Prevention, Avoidance, and Detection

**Deadlock Prevention** designs the system so at least one Coffman condition never holds. The most practical approach breaks **Circular Wait**: assign every lock a global order (such as an account ID) and require every thread to acquire locks in strictly ascending order (`Lock 1` before `Lock 2`). Another approach uses `tryLock(timeout)` to break **Hold and Wait**: if the second lock is unavailable, release the first lock, back off, and retry.

**Deadlock Avoidance** (such as the Banker's Algorithm) checks before each allocation whether the system stays in a safe state, but it requires knowing maximum future resource demands upfront, so general-purpose OSes rarely use it. **Deadlock Detection** scans a wait-for graph for cycles — databases like PostgreSQL and MySQL InnoDB detect cycles and abort one victim transaction so the others can commit.

In distributed systems, deadlocks can also span multiple services when Service A holds a database row lock or thread-pool slot while making a synchronous RPC to Service B, and Service B calls back into Service A. Enforcing strict RPC timeouts, avoiding cyclic service dependencies, and keeping database transactions short (never holding locks across external network calls) are essential to prevent distributed hangs.

:::diagram
title: Circular wait deadlock cycle
caption: Thread A holds Lock 1 and waits for Lock 2, while Thread B holds Lock 2 and waits for Lock 1.
node: ta | Thread A (holds Lock 1)
node: l2 | Lock 2 | ta
node: tb | Thread B (holds Lock 2) | l2
node: l1 | Lock 1 | tb
link: l1 | ta | Held by Thread A
:::

### Handling strategies comparison

| Strategy | Condition targeted | Runtime cost | Real-world usage |
| --- | --- | --- | --- |
| Lock ordering | Breaks Circular Wait | Zero runtime overhead | Kernel locks, multi-account transfers |
| `tryLock` + timeout | Breaks Hold and Wait | Retry / backoff overhead | Distributed locks, high-contention code |
| Banker's Algorithm | Avoids unsafe state | High (needs max demand upfront) | Embedded / static resource systems |
| Wait-for graph + abort | Recovers after cycle forms | Periodic cycle detection scan | Databases (PostgreSQL, MySQL InnoDB) |

## Example

When a JVM service hangs with near-zero CPU, you capture a thread dump with `jstack <pid>`. The JVM detects monitor and `ReentrantLock` cycles and prints them at the bottom of the dump.

```sh
jstack 1842 | tail -n 22
```

```output
Found one Java-level deadlock:
=============================
"worker-2":
  waiting to lock monitor 0x00007f9a1c004a20 (object 0x0000000712008b10, a java.lang.Object),
  which is held by "worker-1"

"worker-1":
  waiting to lock monitor 0x00007f9a1c004c80 (object 0x0000000712008b20, a java.lang.Object),
  which is held by "worker-2"

Java stack information for the threads listed above:
===================================================
"worker-2":
        at com.app.TransferService.transfer(TransferService.java:42)
        - waiting to lock <0x0000000712008b10> (a java.lang.Object)
        - locked <0x0000000712008b20> (a java.lang.Object)
"worker-1":
        at com.app.TransferService.transfer(TransferService.java:42)
        - waiting to lock <0x0000000712008b20> (a java.lang.Object)
        - locked <0x0000000712008b10> (a java.lang.Object)
```

The cycle in this `jstack` output is unmistakable: `"worker-1"` locked `<0x0000000712008b10>` and is waiting for `<0x0000000712008b20>`, while `"worker-2"` locked `<0x0000000712008b20>` and is waiting for `<0x0000000712008b10>`. The fix is straightforward: acquire both account locks in `min(fromId, toId)` order inside `TransferService.transfer` so a circular wait can never form.

## Common mistakes

- Confusing deadlock with livelock. In a deadlock, threads sit `BLOCKED` at 0% CPU; in a livelock, threads stay active and keep changing state (for example, repeatedly releasing and retrying locks) without making progress.
- Assuming two threads acquiring locks in opposite order will deadlock on every run. Deadlocks are timing-dependent races: if Thread A acquires and releases both locks before Thread B reaches the first lock, that run succeeds.
- Looking for a deadlock when only one lock exists. Single-lock contention causes slowdowns or starvation, but circular wait requires at least two resources.
- Retrying `tryLock` immediately without jittered backoff, which can turn a prevented deadlock into a CPU-burning livelock.

## Summary

- **Four Coffman conditions.** Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait must all hold simultaneously for a deadlock to happen.
- **Break one condition.** Eliminating any single Coffman condition makes deadlock mathematically impossible.
- **Lock ordering.** Acquiring multiple locks in a fixed global order (such as ascending ID) is the simplest zero-overhead prevention strategy.
- **Deadlock vs Livelock.** Deadlocked threads stay permanently blocked, whereas livelocked threads stay active and repeatedly yield to each other without progressing.
- **Production debugging.** Tools like `jstack <pid>` or database wait-for graphs expose `waiting to lock` and `locked` cycles directly.

## Practice

1. In a banking app, `transfer(fromAccount, toAccount, amount)` locks `fromAccount` and then `toAccount`. If Thread 1 calls `transfer(A, B, 500)` while Thread 2 calls `transfer(B, A, 200)`, how does a deadlock occur and how do you fix it?

:::answer
Thread 1 acquires lock `A` and waits for `B`, while Thread 2 acquires lock `B` and waits for `A`, forming a circular wait cycle. To fix it, always acquire locks in ascending account ID order: lock `min(fromId, toId)` first and `max(fromId, toId)` second.
:::

2. A service stops responding while `top` shows `0%` CPU. Running `jstack` shows two worker threads `BLOCKED` on each other's monitors. Is this starvation or deadlock?

:::answer
This is a deadlock. In starvation, threads remain `RUNNABLE` but are denied CPU time by higher-priority work; here, both threads are permanently `BLOCKED` in a circular wait cycle reported by `jstack`.
:::

## Interview Q&A

:::qa
What are the four Coffman conditions required for a deadlock?
---
The four conditions are Mutual Exclusion (a resource can be held by only one thread at a time), Hold and Wait (a thread holds one resource while waiting for another), No Preemption (resources cannot be forcibly taken away), and Circular Wait (a closed chain of threads each waiting on the next).
:::

:::qa
What is the most practical way to prevent deadlocks in application code?
---
Enforce a global lock ordering, which breaks Circular Wait. Whenever a thread must acquire multiple locks, always acquire them in a consistent canonical order such as ascending resource ID. Alternatively, use `tryLock` with a timeout and randomized backoff.
:::

:::qa
How do deadlock, livelock, and starvation differ?
---
In a deadlock, threads are permanently blocked and consume no CPU. In a livelock, threads are not blocked but continuously react to each other and retry without making forward progress. In starvation, a runnable thread is repeatedly overlooked by the scheduler or lock queue due to higher-priority traffic.
:::

:::qa
How do databases like PostgreSQL or MySQL handle deadlocks?
---
Instead of forcing applications to order every row lock, databases run periodic cycle detection on an internal wait-for graph. When a circular wait is detected, the database picks a victim transaction, aborts and rolls it back with a deadlock error, and lets the remaining transactions proceed.
:::
