---
title: "Profiling"
slug: profiling
section: java-core
description: "A profiler samples a running process. Width on a flame graph is samples, and a heap dump shows retained objects."
tags: ["profiler", "jfr", "jcmd"]
code: none
template: concept
---

## Why it matters

When an application is slow, guessing which method to optimize often leads to changing a method that was not even on the call stack. A profiler inspects a running process periodically and records which methods are actively executing, letting you focus on the frames that appear widest in the samples instead of guessing. Where you'll see this in a real job: you run `jps` to find the Java process ID first, then attach `jcmd` or `asprof` to that `<pid>` without guessing or inventing an ID.

## Definition

A profiler is a diagnostic tool that periodically pauses or samples a running program to record which methods are on the call stack. A frame that appears in more samples renders wider on a flame graph. A heap dump is a snapshot of all objects that are still reachable from GC roots—meaning they are retained in memory and cannot be garbage collected. Tiny example: `jps` lists running Java processes, and subsequent profiling commands use the `<pid>` you copy from that output.

## How it works

### jps gives the id, and jcmd talks to that id

`jps` prints the running Java processes on the machine along with their process IDs, and you copy the target number into `<pid>` for the commands that follow. (This page uses `<pid>` instead of a made-up number like `4242` because no live process is attached here.) Running `jcmd <pid> Thread.print` dumps the thread stacks of that process in the style of `jstack`: each thread name appears first, followed by its stack frames from top to bottom, where the top frame is the currently running method and the frame below it is its caller.

`jcmd <pid> GC.heap_info` prints a brief summary of the heap regions without listing individual objects. To see which objects are actually retained in memory, you take a heap dump with `jcmd <pid> GC.heap_dump filename=lesson.hprof`. An object appears in the dump if a reference chain can reach it from a GC root (such as a live thread or a `static` field), showing why the garbage collector cannot free it.

### JFR and asprof take samples

`jcmd <pid> JFR.start duration=30s filename=lesson.jfr` records a 30-second Java Flight Recorder session into `lesson.jfr`, capturing both events and stack traces that you can inspect later in JDK Mission Control. Similarly, `asprof -d 30 -f flame.html <pid>` runs async-profiler for 30 seconds (`-d 30`) and writes an interactive HTML flame graph (`-f flame.html`). Both tools attach to the same `<pid>` from `jps`, and the duration flag controls how long they record.

Because a sampling profiler sleeps between samples, a very short method that starts and finishes between two samples will not appear in the report. Missing a method does not mean it never ran—only that it was not on the stack at the exact moment a sample was taken. Methods called thousands of times have many chances to be sampled, while a method called once can easily be missed.

### A wide frame is more samples

On a flame graph, each horizontal bar represents a stack frame, with the thread root near the bottom and callees stacked above their callers. The left-to-right axis is not a timeline—width represents how many samples included that frame. A wide frame was on the stack in many samples (either from one slow call or many fast calls), whereas a narrow frame appeared in fewer samples. Do not interpret colors as errors: async-profiler uses colors to distinguish frame types such as Java, native, or kernel code, so red does not mean a bug.

In the sample output below, `Fee.add` sits above `Card.load`, meaning `Card.load` called `Fee.add` and `Fee.add` was running when the sample was captured. This snippet only illustrates stack shape—it is not a measured percentage like 80/20, because real percentages come from the live process you profile.

A heap dump answers the opposite question from a flame graph: a flame graph samples CPU time across methods, while a heap dump snapshots memory and object references. When an app is both slow and running out of memory, you need both—optimizing a wide CPU frame will not fix a memory leak if the heap dump shows retained objects piling up elsewhere.

| | Flame graph | Heap dump |
| --- | --- | --- |
| What it is | A picture of stack samples. Width is more samples | A snapshot of retained objects, the ones reachable from roots |
| Syntax | `asprof -d 30 -f flame.html <pid>`, or a JFR `.jfr` file | `jcmd <pid> GC.heap_dump filename=lesson.hprof` |
| When you use it | You want the method that was on the stack | You want the object that holds the memory |
| Speed or memory | Small signals. A short method between samples can be missed | It pauses the process and writes a large file. `GC.heap_info` is only a summary |
| Common pitfall | Reading width as one long call, or reading color as a mistake | Treating the summary as the full object list |

Which one should you pick? When you want a method name, pick the flame graph, because a wide frame is more samples. When you want an object reference, pick the heap dump, because `GC.heap_info` tells you the regions and not the objects.

## Example

First find the Java process ID with `jps`, then attach `jcmd` or `asprof` to that `<pid>` for thread stacks, heap summary, JFR recording, and a flame graph.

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

To inspect retained objects in memory, take a heap dump with a separate command—`GC.heap_info` is only a region summary, not a replacement for a dump.

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

A thread stack sample from `Thread.print` looks like:

```output
"main" #1
        at Fee.add(Fee.java:12)
        at Card.load(Card.java:4)
```

Here `Fee.add` is on top because it was executing when the sample was taken, and `Card.load` below it is its caller. A real `Thread.print` includes other threads as well, and a flame graph aggregates many such stack samples into horizontal width—so a wide `Fee.add` bar means it appeared in many samples, not necessarily that a single call was slow.

Try it yourself: why does `GC.heap_info` not list retained objects by name, and why is flame-graph width not a left-to-right timeline?

:::answer
`GC.heap_info` only prints a summary of heap regions, whereas object names and the reference chains keeping them alive are written to the `GC.heap_dump` file. On a flame graph, horizontal width represents sample count rather than a clock—a wide frame was on the stack in many samples, a narrow frame in fewer, and colors indicate frame type rather than errors.
:::

## Common mistakes

- Inventing a fake process ID instead of `<pid>` rather than reading the live ID from `jps`.
- Assuming a wide bar on a flame graph always means one slow call; width reflects total sample count (which could be one slow call or many fast ones).
- Treating flame-graph colors as errors or bottlenecks; async-profiler colors frames by kind (Java, native, kernel), so read width instead.
- Treating `GC.heap_info` as a list of retained objects; retained objects and their reference chains require `GC.heap_dump`.
- Assuming a short method missing from a sampling report never executed; it may simply have started and finished between samples.

## Summary

- **Process ID.** `jps` lists running Java processes so you can pass a real `<pid>` to `jcmd` and `asprof`.
- **Thread stacks.** `jcmd <pid> Thread.print` prints thread call stacks, with the active method on top (e.g., `Fee.add` above `Card.load`).
- **Flame graphs.** `asprof -d 30 -f flame.html <pid>` writes an HTML flame graph where frame width represents sample count.
- **JFR recordings.** `JFR.start duration=30s filename=lesson.jfr` captures 30 seconds of events and stack traces.
- **Heap inspection.** `GC.heap_info` summarizes heap regions, while `GC.heap_dump` snapshots objects retained by GC roots.

The next chapter is in the Spring Boot course, and it starts under the name Spring kya hai.

## Practice

1. Where do you get `<pid>` after running `jps`, and why is no numeric PID hardcoded here?

:::answer
You copy the process ID printed by `jps` into the `jcmd` and `asprof` commands in place of `<pid>`. No numeric ID is hardcoded here because no live process is attached, and guessing an ID can target the wrong process.
:::

2. What do the two sample stack frames show, and why doesn't a wide `Fee.add` bar automatically mean one long call?

:::answer
`Fee.add` is on top, meaning it was actively running at the sample moment, and `Card.load` below it is its caller. A wide `Fee.add` bar on a flame graph means it appeared on the stack across many samples—which could come from many short calls just as easily as one long call.
:::

## Interview Q&A

:::qa
What do jps, Thread.print, and GC.heap_info each provide?
---
`jps` lists running Java processes and their IDs so you can supply `<pid>` to diagnostic commands. `jcmd <pid> Thread.print` dumps each thread's call stack (similar to `jstack`), while `jcmd <pid> GC.heap_info` prints a brief summary of heap regions. To see actual retained objects and their reference chains, you need `GC.heap_dump`.
:::

:::qa
What does the width of a flame graph frame measure?
---
Width measures how many stack samples included that frame—a wide frame appeared in more samples, and a narrow frame in fewer. The horizontal axis is not a timeline, and a frame can be wide due to many fast calls as well as one slow call. Colors in `async-profiler` indicate frame types (Java, native, kernel), not errors.
:::

:::qa
What is a retained object in a heap dump?
---
A retained object is an object still reachable from a GC root (such as a live thread or a `static` field), preventing the garbage collector from freeing it. `jcmd <pid> GC.heap_dump filename=lesson.hprof` writes those objects and their reference chains to disk, unlike `GC.heap_info`, which only summarizes heap regions.
:::

:::qa
Why can JFR and asprof miss a method that actually ran?
---
Both `jcmd <pid> JFR.start duration=30s filename=lesson.jfr` and `asprof -d 30 -f flame.html <pid>` sample the call stack periodically over the 30-second window. A very short method that starts and finishes between two samples may not be on the stack when a sample is taken, so its absence does not prove it never ran.
:::
