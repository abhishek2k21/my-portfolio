---
title: "Virtual memory"
slug: virtual-memory
section: cs-fundamentals
description: "Virtual memory gives each process a private contiguous address space while the MMU and page tables map virtual pages to physical RAM frames."
tags: [virtual-memory, page-fault, fifo, os]
template: concept
code: none
---

## Why it matters

When a JVM requests a 4 GB heap on a host alongside a database and monitoring agents, every process still sees its own clean, contiguous address space. If physical RAM runs short or a service leaks memory, Linux OOM kills or disk thrashing can freeze the entire machine. Interviewers use virtual memory questions to check whether you understand virtual size (VSZ), resident physical RAM (RSS), page tables, the TLB, and page faults.

## Definition

Virtual memory is an OS and hardware (MMU) abstraction that gives each process a private, contiguous virtual address space even when its data sits in scattered physical RAM frames or on swap storage. The OS divides memory into fixed-size blocks called **pages** (commonly 4 KB) in virtual memory and **frames** in physical RAM.

Think of a library catalog (the page table): every chapter number (virtual page number) maps to a specific shelf location (physical frame number). A reader sees chapters in continuous order, even though the physical shelves live in different rooms.

## How it works

### Address translation, MMU, and TLB

When the CPU accesses a virtual address, the Memory Management Unit (MMU) splits it into a Virtual Page Number (VPN) and a Page Offset. For a 4 KB (`4096 = 2^12` bytes) page size, the lower 12 bits form the offset and the upper bits form the VPN. Translation never alters the offset — the MMU only translates the VPN into a Physical Frame Number (PFN) via the page table and combines `PFN + Offset` to reach physical RAM.

Reading a page table in RAM on every memory instruction would be far too slow, so the CPU includes a small, fast hardware cache called the **TLB (Translation Lookaside Buffer)**. On a TLB hit, address translation finishes in a single CPU cycle. On a TLB miss, the hardware or OS walks the page table and caches the resulting mapping in the TLB.

### Page faults and replacement policies

If a page table entry's valid/present bit is `0`, the hardware raises a **page fault** trap and hands control to the OS kernel. There are two kinds: a **minor (soft) fault**, where the page is already in RAM (such as a shared library or copy-on-write page) and only needs a page-table link; and a **major (hard) fault**, where the OS must read the page from disk or swap into a free RAM frame.

When all physical frames are full, the OS must evict an existing page. **FIFO** evicts the oldest loaded page, **LRU (Least Recently Used)** evicts the page untouched for the longest time, and real kernels (like Linux) use Clock / Second-Chance and active/inactive lists. If the active working set exceeds physical RAM, the system spends most of its time swapping pages in and out — a state called **thrashing**, which collapses CPU utilization.

:::diagram
title: Virtual address translation via TLB and Page Table
caption: The MMU translates the virtual page number through the TLB or page table into a physical frame number while keeping the offset intact.
lane: Virtual Address (VPN \| Offset) | TLB Cache (Fast Lookup) | Page Table (VPN -> PFN) | Physical RAM (PFN \| Offset)
:::

### Paging vs Segmentation comparison

| Aspect | Paging | Segmentation |
| --- | --- | --- |
| Block size | Fixed-size pages and frames (e.g., 4 KB) | Variable-size logical segments (code, stack, heap) |
| External fragmentation | None (any free frame fits any page) | Yes (variable-size gaps between segments) |
| Internal fragmentation | Small (last page may be partially unused) | None for exact segment size |
| Address split | Virtual Page Number + Offset | Segment Selector + Offset |
| Modern OS usage | Primary mechanism in Linux, Windows, macOS | Minimal; mostly flat segments on x86-64 |

## Example

On Linux, `ps` lets you inspect each process's virtual memory (`VSZ`), resident physical memory (`RSS`), minor page faults (`min_flt`), and major disk faults (`maj_flt`) side by side.

```sh
ps -eo pid,vsz,rss,min_flt,maj_flt,comm --sort=-rss | head -n 6
```

```output
  PID    VSZ   RSS MIN_FLT MAJ_FLT COMMAND
 1842 4285400 1248320 48210   12 java
 2104 1894200  612480 19400    4 postgres
  912  412800   48120  3210    0 nginx
 3105  298400   31240  1840    0 node
  418   98240   12400   950    0 sshd
```

Here `java` (PID `1842`) shows a `VSZ` of roughly 4.28 GB (reserved virtual address space, shared libraries, and uncommitted heap regions), while its `RSS` is 1.24 GB — the physical RAM frames actually resident right now. `MIN_FLT` is `48210`, showing 48,210 minor faults resolved purely in RAM during lazy allocation, whereas `MAJ_FLT` is only `12` (very few disk reads). If `MAJ_FLT` climbs rapidly, the host is hitting RAM pressure or swapping.

## Common mistakes

- Mistaking `VSZ` for actual physical RAM usage. `VSZ` is only reserved virtual address space; `RSS` reports how many physical RAM frames the process actually occupies.
- Assuming every page fault triggers disk I/O. Minor page faults resolve inside RAM (such as demand-zero pages or shared libraries); only major page faults read from disk or swap.
- Confusing the TLB with a disk cache. The TLB is a small CPU hardware cache that stores recent virtual-to-physical page translations, not file data.
- Diagnosing thrashing as a CPU bottleneck. When a host swaps heavily, CPU user time drops while threads block waiting on disk I/O.

## Summary

- **Address isolation.** Virtual memory gives each process a private contiguous virtual space mapped onto physical RAM frames by the MMU.
- **Page and offset.** A virtual address splits into VPN and Offset; translation replaces only the VPN while the offset inside the page stays unchanged.
- **TLB speedup.** The Translation Lookaside Buffer caches recent VPN-to-PFN mappings so most instructions avoid a full page-table walk.
- **Minor vs Major fault.** Minor faults resolve in RAM without disk reads, whereas major faults fetch pages from disk or swap.
- **VSZ vs RSS.** In `ps`, `VSZ` is virtual reservation and `RSS` is actual resident RAM; rising `MAJ_FLT` signals memory pressure and potential thrashing.

## Practice

1. If a system uses a 4 KB (`4096`-byte) page size and a process accesses virtual address `10250`, what are its Virtual Page Number (VPN) and page offset?

:::answer
`10250 / 4096 = 2` (integer quotient) and `10250 % 4096 = 2058`. So the VPN is `2` and the offset inside the page is `2058` bytes. During translation, `2058` remains unchanged while VPN `2` is replaced by the Physical Frame Number from the page table.
:::

2. On a production host, `ps -eo pid,vsz,rss,min_flt,maj_flt,comm` shows `MAJ_FLT` climbing by thousands per second while request latency spikes. What does this indicate, and what should you check next?

:::answer
Rapidly rising `MAJ_FLT` means the system is swapping or thrashing — the active working set no longer fits in physical RAM (`RSS`), forcing the OS to read pages from disk. You should run `free -h` and `vmstat 1` (checking `si`/`so`) and inspect the top `RSS` processes.
:::

## Interview Q&A

:::qa
What are the two biggest benefits of virtual memory?
---
First, isolation and security: each process gets its own virtual address space, so one process cannot read or corrupt another's memory. Second, flexibility and efficiency: programs see a contiguous address space larger than physical RAM while the OS keeps only actively used pages resident in physical frames.
:::

:::qa
What is the TLB, and what happens to it on a context switch?
---
The TLB (Translation Lookaside Buffer) is a fast hardware cache inside the CPU's MMU that stores recent virtual-to-physical page translations. When the OS switches between two different processes, old TLB entries become invalid for the new address space (or are tagged by ASID/PCID), causing extra TLB misses until warmed up.
:::

:::qa
How does a minor page fault differ from a major page fault?
---
A minor page fault happens when the target page is already in physical RAM (for example, a shared library or zeroed page) but not yet linked in the process's page table; the OS just updates the table. A major page fault happens when the page is not in RAM and must be loaded from disk or swap, costing milliseconds.
:::

:::qa
What is thrashing and how do you spot it?
---
Thrashing occurs when the combined working set of active processes exceeds available physical RAM. The OS continuously swaps pages between RAM and disk, driving disk I/O near 100%, spiking `maj_flt` and `vmstat` `si`/`so` counters, and causing useful CPU work to collapse.
:::
