---
title: "CPU scheduling"
slug: cpu-scheduling
section: cs-fundamentals
description: "The OS scheduler picks runnable threads from the ready queue for CPU cores. FCFS, SJF, Round Robin, and MLFQ balance wait time and responsiveness."
tags: [scheduler, fcfs, round-robin, os]
template: concept
code: none
---

## Why it matters

When 500 threads are runnable on a production machine with only 8 CPU cores, the OS scheduler decides which thread gets the next millisecond and which ones wait. A poor scheduling policy or unpreempted CPU-bound work can push interactive API tail latency (p99) into seconds. Interviewers ask about FCFS, SJF, Round Robin, and Linux CFS to test whether you understand the real trade-off between throughput and responsiveness.

## Definition

CPU scheduling is the operating system mechanism that selects a runnable thread from the ready queue and assigns it to an available CPU core. Its goal is to balance four metrics: throughput (jobs completed per second), turnaround time (total time from arrival to completion), waiting time (time spent waiting in the ready queue), and response time (time from arrival until the thread first runs).

Imagine a bank counter (CPU core) where one customer needs 30 minutes of loan paperwork (a CPU-bound job) and another needs a 10-second passbook stamp (an interactive job). If the counter serves the first customer completely, the quick task waits 30 minutes; if the counter switches every 2 minutes, both tasks make steady progress.

## How it works

### Preemptive vs Non-preemptive scheduling

In non-preemptive scheduling, once a thread gets a CPU core, it keeps running until it finishes or blocks on I/O. First-Come First-Served (FCFS) and non-preemptive Shortest Job First (SJF) work this way. Context-switch overhead stays low, but one long CPU-bound job stalls all short interactive jobs behind it — a problem known as the convoy effect.

In preemptive scheduling, the OS sets a hardware timer interrupt (tick). When a thread's time slice (quantum) expires or a higher-priority thread becomes ready, the scheduler pauses the running thread, returns it to the ready queue, and dispatches the next thread. Round Robin (RR) and Multi-Level Feedback Queues (MLFQ) are preemptive, keeping interactive systems responsive.

### Classic algorithms and Linux CFS

FCFS uses a strict FIFO queue: whichever thread arrives first runs first. If P1 has a 24 ms burst and P2, P3 have 3 ms bursts, P2 and P3 wait 24 ms and 27 ms respectively. SJF runs the shortest burst next, which mathematically minimizes average waiting time, but a real OS cannot know future CPU bursts in advance and long jobs can starve.

Round Robin gives each thread a fixed time quantum `q` (for example, 10 ms) and rotates it to the back of the queue if it has not finished. If `q` is too large, Round Robin degrades into FCFS; if `q` is too small (such as 0.1 ms), context switches consume most of the CPU time. Modern general-purpose systems like Linux CFS (Completely Fair Scheduler) track virtual runtime (`vruntime`) to divide CPU time fairly, while MLFQ boosts I/O-bound interactive threads over long CPU-bound ones.

:::diagram
title: Preemptive Round Robin scheduler loop
caption: Threads move from the ready queue to a CPU core and return to the tail of the queue when their quantum expires.
node: rq | Ready Queue (FIFO)
node: cpu | CPU Core (Quantum q) | rq
node: io | I/O Wait Queue | cpu
node: done | Terminated | cpu
link: cpu | rq | Quantum expired
link: io | rq | I/O complete
:::

### Scheduling algorithms comparison

| Algorithm | Preemptive? | Main strength | Main drawback | Best suited for |
| --- | --- | --- | --- | --- |
| FCFS | No | Zero starvation, simple FIFO queue | Convoy effect, high average wait | Batch jobs with similar runtimes |
| SJF / SRTF | Optional | Minimum average waiting time | Starvation for long jobs; burst unknown | Known short tasks / theoretical baseline |
| Round Robin | Yes | Fair CPU share, bounded response time | High context switches if quantum is tiny | Time-sharing, interactive APIs |
| MLFQ / CFS | Yes | Balances interactive latency and fairness | Complex tuning across priority queues | General-purpose OS (Linux, macOS) |

## Example

On Linux, running `vmstat 1 4` lets you observe how many runnable threads are queued (`r`), how many context switches per second (`cs`) occur, and how CPU time splits across user (`us`), kernel (`sy`), and idle (`id`).

```sh
vmstat 1 4
```

```output
procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st
 6  1      0 842120 112400 945320    0    0    12    48 4120 9840 62 18 16  4  0
 8  0      0 841800 112400 945400    0    0     0    24 4890 12450 74 16 10  0  0
 5  1      0 841950 112400 945410    0    0     8    16 3910 8720 58 14 25  3  0
 7  0      0 842010 112400 945410    0    0     0     0 4510 11100 68 15 17  0  0
```

Look at the `r` column: on the second line `r = 8`, meaning 8 threads are runnable and competing for CPU cores. If your host has 4 cores and `r` stays at 8 or 16, threads are queuing up for CPU time (CPU saturation). The `cs` column shows context switches per second (8,720 to 12,450/sec here). If `cs` spikes 10x while `sy` (kernel system time) climbs sharply, the scheduler is spending excessive time switching threads rather than running application code.

## Common mistakes

- Assuming a smaller time quantum always improves response time. A quantum that is too small drives up context-switch overhead and hurts both throughput and latency.
- Presenting SJF as a drop-in production scheduler without caveats. A real OS does not know exact future CPU bursts, so it relies on heuristics like MLFQ or fair runtime accounting.
- Confusing waiting time with turnaround time. Turnaround time spans arrival to completion (waiting plus execution), whereas waiting time counts only time spent in the ready queue.
- Ignoring starvation in priority scheduling. If high-priority jobs keep arriving, low-priority jobs may never run unless the scheduler uses aging.

## Summary

- **Scheduler's job.** Pick a runnable thread from the ready queue for a CPU core while balancing throughput, wait time, and response time.
- **Convoy effect.** In non-preemptive FCFS, one long CPU-bound job blocks every short interactive job queued behind it.
- **Round Robin trade-off.** A fixed quantum gives every thread a fair turn, but making the quantum too small wastes CPU cycles on context switches.
- **MLFQ and aging.** Multi-level queues favor I/O-bound interactive threads while aging prevents low-priority threads from starving.
- **Linux inspection.** In `vmstat 1`, the `r` (runnable count), `cs` (context switches/sec), and `us`/`sy` columns reveal CPU scheduling pressure immediately.

## Practice

1. Three jobs P1 (burst 12 ms), P2 (burst 2 ms), and P3 (burst 2 ms) arrive at time 0 in that order. What is the average waiting time under FCFS, and how much does P2's waiting time drop under Round Robin with quantum = 4 ms?

:::answer
Under FCFS, P1 waits 0 ms, P2 waits 12 ms, and P3 waits 14 ms, giving an average waiting time of `(0 + 12 + 14) / 3 = 8.67 ms`. Under Round Robin (`q = 4 ms`), P1 runs for 4 ms first, then P2 runs at `t = 4` and finishes at `t = 6`. P2's waiting time drops from 12 ms down to 4 ms.
:::

2. On a 4-core server, `vmstat 1` reports `r = 24`, `us = 55`, `sy = 38`, and `cs = 90000`. What does this tell you about CPU scheduling?

:::answer
With `r = 24` on 4 cores, roughly 6 runnable threads are competing per core (CPU saturation). The high `sy = 38` and `90,000` context switches per second indicate heavy kernel scheduling and lock/syscall overhead, meaning you should likely reduce the worker thread pool size.
:::

## Interview Q&A

:::qa
What is the convoy effect and which scheduling algorithm suffers from it?
---
The convoy effect happens when one long CPU-bound process holds the CPU core while many short I/O-bound or interactive processes sit waiting behind it in the ready queue. Non-preemptive FCFS suffers most from it, whereas preemptive Round Robin and MLFQ prevent it by switching after a time quantum.
:::

:::qa
What is the trade-off when choosing a time quantum in Round Robin?
---
If the time quantum is too large, Round Robin behaves like FCFS and interactive response times suffer. If the quantum is too small, the OS performs thousands of extra context switches per second, wasting CPU cycles on saving/restoring registers and warming caches.
:::

:::qa
What is starvation in priority scheduling, and how does aging solve it?
---
Starvation occurs when a stream of high-priority threads keeps arriving and prevents a low-priority thread from ever getting CPU time. Aging solves this by gradually increasing the priority of any thread the longer it waits in the ready queue, guaranteeing it eventually runs.
:::

:::qa
How do turnaround time, waiting time, and response time differ?
---
Turnaround time is the total duration from a process's arrival to its completion. Waiting time is only the time spent sitting in the ready queue waiting for a core. Response time is the delay from arrival until the thread first gets the CPU (or produces its first response).
:::
