---
title: "Process and thread"
slug: process-and-thread
section: cs-fundamentals
description: "A process owns an isolated virtual address space, while a thread keeps a private stack inside that space and shares the heap."
tags: [process, thread, os, stack]
template: concept
code: none
---

## Why it matters

Every time you run a backend service in production, open a new browser tab, or size a JVM worker pool, your first architectural choice is whether work needs a separate process or multiple threads inside one process. If one worker crashes and must not bring down the rest of the system, a process boundary protects you. If workers must share an in-memory cache or connection pool with low overhead, threads are faster and cheaper. Interviewers check whether you can connect textbook definitions to context switching, memory isolation, and real Linux inspection with `ps -eLf`.

## Definition

A process is a running program to which the operating system assigns an isolated virtual address space, open file descriptors, and a unique process ID (PID). A thread is the smallest unit of execution inside a process; each thread has its own call stack, program counter, and CPU registers, while sharing the heap, code segment, and open files with other threads in the same process.

Think of a restaurant kitchen (process) with its own walls, refrigerator, and menu board (heap). Inside that kitchen, two chefs (threads) work concurrently: one chops vegetables and one packs boxes. Each chef has a private cutting board (stack), while both read and update the same menu board and refrigerator.

## How it works

### Address space and isolation

The operating system builds a virtual memory wall around every process. If PID 1842 writes to virtual address `0x7ffd1020`, PID 1905 maps that same virtual address to a completely different physical RAM page. One process cannot read or corrupt another process's heap through a raw pointer. When two processes need to exchange data, they must ask the OS for an IPC mechanism such as a pipe, Unix domain socket, shared memory segment, or TCP socket.

This is why modern browsers use a multi-process architecture: if one tab's renderer crashes, the remaining tabs and the browser shell keep running. By contrast, a microservice's request handlers usually run as multiple threads inside one process so the runtime does not allocate a fresh address space per request and threads can read shared caches without serialization overhead.

### Thread states and context switching

A thread moves through standard OS states during its lifetime: `NEW` (created, not yet queued), `RUNNABLE` / `READY` (ready to run and waiting for a CPU core), `RUNNING` (currently executing on a core), `BLOCKED` / `WAITING` (paused for I/O, sleep, or a mutex lock), and `TERMINATED` (finished). Note that Java's `Thread.State.RUNNABLE` groups both OS ready and OS running states under one enum value, so in interviews you should explicitly state whether you mean OS states or JVM states.

When the CPU stops executing one thread and picks up another, it performs a context switch. The OS saves the outgoing thread's CPU registers, program counter, and stack pointer, then restores those of the incoming thread. When both threads belong to the same process, the virtual memory mapping (page table base register) stays unchanged and the TLB does not need to be flushed. Switching between threads of two different processes changes the address space, invalidates TLB entries, and triggers more CPU cache misses, making cross-process switches noticeably more expensive.

:::diagram
title: Process memory layout and thread stacks
caption: One process shares its code, heap, and file descriptors across threads while each thread owns a private stack.
lane: Process PID 1842 | Shared Heap + Code + Open FDs | Thread 1 Stack (SP1) | Thread 2 Stack (SP2)
:::

:::diagram
title: Thread lifecycle transitions
caption: The OS scheduler dispatches ready threads onto a CPU core; I/O or lock contention moves a thread to blocked.
node: new | NEW
node: ready | READY / RUNNABLE | new
node: running | RUNNING | ready
node: blocked | BLOCKED / WAITING | running
node: done | TERMINATED | running
link: blocked | ready | I/O complete / Lock acquired
:::

### Process vs Thread comparison

| Aspect | Process | Thread |
| --- | --- | --- |
| Memory space | Own isolated virtual address space | Shares parent process heap and code |
| Private data | Everything (heap, stack, file descriptors) | Only stack, registers, and thread-local storage |
| Creation cost | High (`fork` / `exec`, page tables, OS tables) | Low (allocates only a stack and TCB) |
| Context switch | Heavy (address space and TLB flush possible) | Light (same page table remains active) |
| Communication | Requires IPC (pipe, socket, shared memory) | Shared heap variables (synchronization required) |
| Fault isolation | One crash does not kill other processes | An unhandled crash can kill the whole process |

## Example

On Linux, you can inspect any running process and its kernel threads with `ps -eLf`. Here `PID` is the process ID, `LWP` (Light Weight Process) is the kernel thread ID, and `NLWP` shows how many threads belong to that process.

```sh
ps -eLf | grep -E "PID|java" | head -n 6
```

```output
UID        PID  PPID   LWP  C NLWP STIME TTY          TIME CMD
appuser   1842     1  1842  0   14 10:12 ?        00:00:01 java -jar orders.jar
appuser   1842     1  1843  1   14 10:12 ?        00:00:04 java -jar orders.jar
appuser   1842     1  1844  0   14 10:12 ?        00:00:02 java -jar orders.jar
appuser   1842     1  1845  2   14 10:12 ?        00:00:05 java -jar orders.jar
appuser   1842     1  1846  0   14 10:12 ?        00:00:00 java -jar orders.jar
```

Look closely at the columns: every row shares `PID` `1842` because all threads live inside the same JVM process, and `NLWP` `14` confirms 14 active threads. However, `LWP` differs on every row (`1842`, `1843`, `1844`, `1845`, `1846`) because the Linux kernel schedules each thread as its own task. If you want to watch live per-thread CPU consumption for this process, you can run `top -H -p 1842`.

## Common mistakes

- Assuming threads share everything with zero private state. Each thread owns its own call stack and registers, so local variables stay isolated unless you publish a reference onto the heap.
- Treating Java's `RUNNABLE` state as identical to the OS `RUNNING` state. In Java, a `RUNNABLE` thread may either be executing on a core or waiting in the OS ready queue.
- Spawning thousands of threads for every task. Excessive threads consume megabytes of stack memory and waste CPU cycles on context switching.
- Forgetting that an unhandled segmentation fault or fatal error in one thread terminates the entire process because all threads share the same address space.

## Summary

- **Process isolation.** Each process has its own virtual address space and PID, preventing one crashing process from directly corrupting another.
- **Shared heap, private stack.** Threads in the same process share the heap, code, and open file descriptors while keeping private stacks and registers.
- **Context switch cost.** Switching between threads of the same process avoids page-table swaps and TLB flushes, making it cheaper than switching processes.
- **Thread lifecycle.** Threads move across `NEW`, `READY/RUNNABLE`, `RUNNING`, `BLOCKED/WAITING`, and `TERMINATED` states under OS scheduling.
- **Real inspection.** Commands like `ps -eLf` and `top -H -p <PID>` expose multiple `LWP` thread IDs inside a single `PID` on Linux.

## Practice

1. If four threads run inside one process and one thread writes to a shared `HashMap` without a lock while the other three read from it, will process isolation prevent the bug? Why or why not?

:::answer
No. Process isolation only separates distinct processes. Because all four threads run inside the same process and share the same heap memory, unsynchronized writes to a shared `HashMap` can corrupt its internal buckets or cause infinite loops. You need a `ConcurrentHashMap`, a lock, or proper synchronization.
:::

2. In the output of `ps -eLf`, you see `PID=2410`, `NLWP=8`, and `LWP=2415`. What does each number tell you?

:::answer
`PID=2410` is the process ID that owns the virtual address space. `NLWP=8` means that process currently has 8 kernel threads. `LWP=2415` is the kernel-level scheduling ID for one specific thread among those 8 threads.
:::

## Interview Q&A

:::qa
What is the main difference between a process and a thread?
---
A process is an independent execution unit with its own isolated virtual address space, file descriptors, and PID. A thread is an execution path inside a process that shares the heap, code, and open files with sibling threads while maintaining its own private stack, registers, and program counter.
:::

:::qa
Why is a thread context switch faster than a process context switch?
---
Threads in the same process share the same virtual address space and page table, so switching between them only swaps CPU registers, the stack pointer, and the program counter. Switching between two different processes requires changing the active page table, which can flush TLB entries and increase CPU cache misses.
:::

:::qa
Why do browsers like Chrome use multiple processes for tabs instead of only threads?
---
Browsers prioritize fault isolation and security. Running tabs in separate processes ensures that a crash or memory corruption bug in one tab does not take down other tabs or the main browser UI, and prevents one tab from directly reading another tab's memory.
:::

:::qa
What do threads share and what do they keep private?
---
Threads share the process's code segment, global and static variables, heap memory, and open file descriptors. Each thread keeps its own call stack (local variables and frames), CPU registers, program counter, and thread-local storage (TLS).
:::
