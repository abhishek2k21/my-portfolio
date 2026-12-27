---
title: "Profiling"
slug: profiling
section: java-core
description: "Use jps, jcmd, JFR, and async-profiler (asprof) to capture CPU flame graphs and heap dumps from live JVM processes."
tags: ["profiler", "jfr", "jcmd"]
code: none
template: concept
---

## Why it matters

When a Java service turns slow in production, guessing which method is the culprit almost always sends you in the wrong direction. You might rewrite a `for` loop while the real bottleneck is JSON serialization, lock contention, or a hidden allocation storm. Instead of guessing, profilers let you attach to a live JVM and see—with hard evidence—which call stacks are burning CPU and which objects are filling up the heap.

## Definition

A **profiler** inspects a running JVM to measure where CPU time or heap memory is actually going.

You start by running **`jps`** to list live Java processes and grab the target **`<pid>`**. From there, **`jcmd <pid>`** triggers built-in JVM diagnostics (`Thread.print` for thread stacks, `GC.heap_info` for heap region sizes, `GC.heap_dump` for a `.hprof` object snapshot, and `JFR.start` for Java Flight Recorder). For CPU hotspots, **async-profiler (`asprof`)** or JFR generates a **flame graph**, where bar **width** shows how many stack samples hit that frame—not elapsed wall-clock time.

## How it works

### Finding the real `<pid>` and reading `Thread.print`

Never hardcode or guess a process ID—run `jps` first and copy the live `<pid>` for your JVM. Once you have it, `jcmd <pid> Thread.print` dumps every thread's call stack at that instant (much like `jstack`). Read each stack from bottom to top: if `Card.load` appears below `Fee.add`, it means `Card.load` called `Fee.add`, and `Fee.add` is the method currently executing at the top.

If you want a quick check on memory regions, `jcmd <pid> GC.heap_info` prints a compact summary of used and committed heap space. Just remember: `GC.heap_info` does **not** tell you which objects are leaking—it only gives region totals.

### Tracing CPU flame graphs vs heap dumps

For **CPU bottlenecks**, attach JFR (`jcmd <pid> JFR.start duration=30s filename=lesson.jfr`) or `async-profiler` (`asprof -d 30 -f flame.html <pid>`). Both **JFR** and **`async-profiler`** are low-overhead sampling profilers that avoid full debugger pauses, though they sample differently: in JDK 21, JFR execution sampling records Java stacks at **safepoints** (which can introduce safepoint bias), whereas **`async-profiler` (`asprof`)** uses OS/hardware perf timers and `AsyncGetCallTrace` to sample **without waiting for safepoints**. Note platform support before choosing: **`async-profiler` (`asprof`) runs on Linux and macOS, NOT Windows**—on Windows, use built-in JFR (`jcmd <pid> JFR.start`). Once recorded, open `lesson.jfr` in **JDK Mission Control (`jmc`)**, **IntelliJ Profiler**, or inspect it from the terminal with **`jfr print lesson.jfr`**. Keep two sampling rules in mind:
- **Width means sample count, not single-call duration:** A wide `Fee.add` bar means `Fee.add` showed up in a large share of samples—either because one call was slow, or because it was called thousands of times in a tight loop. Colors in `async-profiler` only distinguish frame types (Java, native, kernel), never errors.
- **Ultra-short methods can be missed:** Because sampling happens at periodic ticks, a tiny method that starts and finishes between two ticks may not show up in the profile at all.

For **memory leaks or `OutOfMemoryError`**, take a **heap dump** with `jcmd <pid> GC.heap_dump filename=lesson.hprof` and open `lesson.hprof` in **Eclipse MAT (Memory Analyzer Tool)** or **VisualVM**. Note that unlike JFR/`asprof` sampling, `GC.heap_dump` triggers a **stop-the-world pause** (and typically a full GC) while writing live objects. That snapshot shows all live objects still reachable from GC roots (running threads, `static` fields) along with their dominator trees and reference chains so you can see exactly what is retaining memory.

| | Flame graph (`asprof` / JFR) | Heap dump (`GC.heap_dump`) |
| --- | --- | --- |
| What it shows | Sampled CPU call stacks (`asprof` async; JFR safepoint-based in JDK 21) | Retained heap objects & GC root chains |
| Command & viewer | `JFR.start` (`jmc`, IntelliJ, `jfr print`) or `asprof` (Linux/macOS only) | `jcmd <pid> GC.heap_dump filename=lesson.hprof` (Eclipse MAT, VisualVM) |
| When to use | High CPU / slow endpoints | High memory / `OutOfMemoryError` |
| Common pitfall | Reading width as single-call duration, or colors as errors | Mistaking `GC.heap_info` for a full object dump |

Reach for a **flame graph** (`asprof` or JFR) when CPU or request latency spikes; reach for a **heap dump** (`GC.heap_dump`) when heap usage keeps climbing after GC.

## Example

First, here is a runnable deterministic CPU workload (`Card.load` calling `Fee.add` 200,000 times). By default (`seconds = 0`), it finishes in a few milliseconds; locally, pass `15` or `30` as a CLI argument (`java CpuHotspotDemo 20`) to run a `System.nanoTime()` loop long enough to run `jps` and attach `jcmd` or `asprof`.

```java CpuHotspotDemo.java run
public class CpuHotspotDemo {
    public static void main(String[] args) {
        // pass seconds (e.g. 20) locally to keep CPU busy for jps/jcmd/asprof; default 0 runs fast
        long seconds = args.length > 0 ? Long.parseLong(args[0]) : 0;
        long total = 0;
        if (seconds > 0) {
            long deadline = System.nanoTime() + seconds * 1_000_000_000L;
            while (System.nanoTime() < deadline) {
                total += Card.load(200_000);
            }
        } else {
            total = Card.load(200_000);
        }
        System.out.println("Checksum: " + total);
    }
}

class Card {
    static long load(int steps) {
        long sum = 0;
        for (int i = 1; i <= steps; i++) {
            sum = Fee.add(sum, i);
        }
        return sum;
    }
}

class Fee {
    static long add(long sum, int step) {
        return sum + (step * 31L) % 97;
    }
}
```

**Expected output**

```output
Checksum: 9600098
```

Next, find the live Java `<pid>` with `jps`, attach `jcmd` or `asprof` (Linux/macOS only), and inspect the output files:

```sh
jps
```

```sh
jcmd <pid> Thread.print
```

```sh
jcmd <pid> GC.heap_info
```

```sh
jcmd <pid> JFR.start duration=30s filename=lesson.jfr
# Wait 30s for the recording to finish (or dump early with JFR.dump) before printing:
jfr print lesson.jfr
```

```sh
# Linux and macOS only (not supported on Windows)
asprof -d 30 -f flame.html <pid>
```

To inspect retained objects in memory, capture a heap dump and open `lesson.hprof` in Eclipse MAT or VisualVM:

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

**Expected output** (sample from `jcmd <pid> Thread.print`)

```output
"main" #1
        at Fee.add(CpuHotspotDemo.java:21)
        at Card.load(CpuHotspotDemo.java:13)
        at CpuHotspotDemo.main(CpuHotspotDemo.java:4)
```

`Fee.add` sits at the top of the stack (executing at that moment) and `Card.load` underneath is its caller. On a flame graph, a wide `Fee.add` bar means it appeared across many stack samples.

### Try it yourself

Why doesn't `GC.heap_info` list retained objects by name, and why isn't flame-graph width a left-to-right timeline?

:::answer
`GC.heap_info` only summarizes heap region sizes; actual object instances and GC root reference chains are written to `GC.heap_dump`. On a flame graph, horizontal width represents sample count (how often that frame was on the stack), not chronological time.
:::

## Common mistakes

- Hardcoding or guessing `<pid>` instead of reading the live process ID from `jps`.
- Treating flame-graph colors as errors or warnings, when colors only separate Java, native, and kernel frames.
- Assuming a wide bar on a flame graph proves a single slow call—it measures total sample count, which can come from one slow call or thousands of fast calls.
- Running `GC.heap_info` expecting to find retained objects; only `GC.heap_dump` captures object graphs for leak analysis.
- Concluding a tiny method never executed just because it is missing from a sampling profile; it may have run between sample ticks.

## Summary

- `jps` lists running Java processes so you can attach `jcmd` or `asprof` to the right `<pid>`.
- `jcmd <pid> Thread.print` dumps thread call stacks (`Fee.add` on top of `Card.load`).
- `async-profiler` (`asprof`, Linux/macOS only—not Windows) samples asynchronously without safepoints, while JFR in JDK 21 samples execution at safepoints (both avoid full debugger pauses, and flame-graph width equals sample count).
- Record JFR profiles with `jcmd <pid> JFR.start duration=30s filename=lesson.jfr` and open `.jfr` files in JDK Mission Control (`jmc`), IntelliJ Profiler, or `jfr print`.
- `GC.heap_info` summarizes heap regions, whereas `GC.heap_dump` writes `.hprof` snapshots you inspect in Eclipse MAT or VisualVM.

## Practice

1. Where do you get `<pid>` after running `jps`, and why isn't a numeric PID hardcoded here?

:::answer
Copy the live Java process ID from `jps` output into `<pid>`. Hardcoding a PID is unsafe because process IDs change on every run and could target the wrong JVM.
:::

2. In the `Thread.print` output, what do the two frames show, and why doesn't a wide `Fee.add` bar prove one slow call?

:::answer
`Fee.add` is on top (executing at the sample moment) and `Card.load` is its caller. A wide bar means many samples hit `Fee.add`—which could be one slow call or many rapid calls.
:::

## Interview Q&A

:::qa
What do jps, Thread.print, and GC.heap_info each provide?
---
`jps` lists running Java process IDs. `jcmd <pid> Thread.print` dumps thread call stacks (like `jstack`). `jcmd <pid> GC.heap_info` prints a brief heap region summary (whereas `GC.heap_dump` exports retained objects).
:::

:::qa
What does the width of a flame graph frame measure?
---
Width measures how many stack samples included that frame—not elapsed wall-clock time. Colors in `async-profiler` indicate frame type (Java, native, kernel), not errors.
:::

:::qa
What is a retained object in a heap dump?
---
A retained object is an object still reachable from a GC root (live thread, `static` field), preventing GC from reclaiming it. `GC.heap_dump` captures these objects and their reference chains into a `.hprof` file.
:::

:::qa
Why can JFR and asprof miss a method that actually ran?
---
Sampling profilers inspect the stack at periodic intervals. A very short method that starts and finishes between two sample ticks may not appear in the profile.
:::

### Say this in the interview:

- "Measure before guessing: use `jps` and `jcmd` to capture low-overhead JFR recordings (note: JFR execution sampling is safepoint-based in JDK 21, unlike `async-profiler` which samples asynchronously without safepoints), or `GC.heap_dump` (`.hprof`, which causes a stop-the-world pause) from a live JVM."
- "Inspect `.jfr` CPU/allocation recordings in JDK Mission Control (`jmc`) or IntelliJ Profiler, and analyze `.hprof` memory leaks in Eclipse MAT or VisualVM."
- "`async-profiler` (`asprof`) produces accurate native + Java flame graphs on Linux and macOS (it is not supported on Windows)."
