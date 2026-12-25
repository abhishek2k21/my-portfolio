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

Guessing which method is slow in production wastes time—the bottleneck is often in serialization, lock contention, or a hidden allocation loop. Profilers sample a live JVM so you optimize based on evidence, not hunches.

Where you'll see this in a real job: attaching `jcmd` or `asprof` to a container's Java `<pid>` to diagnose a CPU spike (flame graph) or an `OutOfMemoryError` (heap dump).

## Definition

A **profiler** samples or instruments a running JVM to show where CPU time or memory is going:
- **`jps`** lists running Java processes and their process IDs (`<pid>`).
- **`jcmd <pid>`** triggers diagnostics on a live JVM (`Thread.print`, `GC.heap_info`, `GC.heap_dump`, `JFR.start`).
- **Flame graph** (`asprof` / JFR) visualizes stack samples—**width** equals sample count (hotness), not wall-clock time.
- **Heap dump** (`.hprof`) snapshots live objects reachable from GC roots.

## How it works

### 1. Finding `<pid>` and Inspecting Threads

Run `jps` first to get the real `<pid>` instead of guessing:
- `jcmd <pid> Thread.print` dumps every thread's stack (like `jstack`), with the currently executing method on top (`Fee.add` called by `Card.load`).
- `jcmd <pid> GC.heap_info` prints a quick summary of heap regions; it does **not** list retained objects.

### 2. CPU Flame Graphs vs Heap Dumps

- **CPU profiling:** `jcmd <pid> JFR.start duration=30s filename=lesson.jfr` records Java Flight Recorder events, and `asprof -d 30 -f flame.html <pid>` writes an interactive HTML flame graph. Note that sampling profilers can miss very short methods that run between samples.
- **Reading flame graphs:** Horizontal **width** is the number of stack samples containing that frame (either one slow call or many fast calls). Colors in `async-profiler` denote frame type (Java, native, kernel)—not errors.
- **Memory profiling:** `jcmd <pid> GC.heap_dump filename=lesson.hprof` writes all objects still reachable from GC roots (threads, `static` fields) so you can find memory leaks.

| | Flame graph (`asprof` / JFR) | Heap dump (`GC.heap_dump`) |
| --- | --- | --- |
| What it shows | Sampled CPU call stacks | Retained heap objects & GC root chains |
| Command | `asprof -d 30 -f flame.html <pid>` | `jcmd <pid> GC.heap_dump filename=lesson.hprof` |
| When to use | High CPU / slow endpoints | High memory / `OutOfMemoryError` |
| Common pitfall | Reading width as single-call duration, or colors as errors | Mistaking `GC.heap_info` for a full object dump |

Which one should you pick? Use a **flame graph** (`asprof` or JFR) when CPU or latency is high; take a **heap dump** (`GC.heap_dump`) when heap usage keeps climbing.

## Example

Find the Java `<pid>` with `jps`, then run `jcmd` or `asprof` against that `<pid>`:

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
```

```sh
asprof -d 30 -f flame.html <pid>
```

To inspect retained objects in memory, capture a heap dump:

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

**Expected output** (sample from `jcmd <pid> Thread.print`)

```output
"main" #1
        at Fee.add(Fee.java:12)
        at Card.load(Card.java:4)
```

- `Fee.add` is on top (currently executing) and `Card.load` below it is its caller. A wide `Fee.add` bar on a flame graph means it appeared in many samples.

### Try it yourself

Why doesn't `GC.heap_info` list retained objects by name, and why isn't flame-graph width a left-to-right timeline?

:::answer
`GC.heap_info` only summarizes heap region sizes; actual object instances and GC root reference chains are written to `GC.heap_dump`. On a flame graph, horizontal width represents sample count (how often that frame was on the stack), not chronological time.
:::

## Common mistakes

- **Hardcoding a fake `<pid>`:** Always read the live process ID from `jps`.
- **Reading flame-graph colors as errors:** Colors distinguish Java, native, and kernel frames—read bar width instead.
- **Assuming wide bar = one slow call:** Width is total samples, which can come from one slow call or thousands of fast calls.
- **Treating `GC.heap_info` as a heap dump:** Only `GC.heap_dump` captures retained objects for leak analysis.
- **Assuming an absent short method never ran:** Sampling profilers can miss ultra-short methods between sample ticks.

## Summary

- `jps` lists running Java processes so you can attach `jcmd` or `asprof` to the right `<pid>`.
- `jcmd <pid> Thread.print` dumps thread call stacks (`Fee.add` on top of `Card.load`).
- `asprof -d 30 -f flame.html <pid>` generates a CPU flame graph where frame width equals sample count.
- `jcmd <pid> JFR.start duration=30s filename=lesson.jfr` records 30 seconds of JVM events and stack samples.
- `GC.heap_info` summarizes heap regions, whereas `GC.heap_dump` snapshots objects retained by GC roots.

Next, you're ready for the Spring Boot course, starting with *What is Spring?*.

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
