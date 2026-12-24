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

Take the id first. Then stacks, the heap summary, JFR, and the flame graph attach to that same `<pid>`.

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

The dump file comes from a separate command. `GC.heap_info` is not a stand-in for that file.

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

The two frames below are a sample.

```output
"main" #1
        at Fee.add(Fee.java:12)
        at Card.load(Card.java:4)
```

`Fee.add` is on top and `Card.load` is below it. The top frame was running at the moment of the sample. The frame below called it. This is not a measurement of a `<pid>`. These two lines only show the shape. A real `Thread.print` has more threads as well. A flame graph merges stacks like these into width. A wide `Fee.add` means that frame was in more samples, not that one call was long by itself.

Try it yourself. Why does `GC.heap_info` not name a retained object, and why is the width of a flame graph not a left-to-right clock?

:::answer
`GC.heap_info` is a summary of regions. The object's name and the chain that holds it live in the `GC.heap_dump` file. Width on a flame graph is the count of samples. Left to right is not time. A wide frame was on the stack in more samples. A narrow frame was in fewer samples. Color is not a verdict of a mistake.
:::

## Common mistakes

- Writing a made-up number in place of `<pid>`, as if this page had measured it.
- Reading the width of a flame graph as one long call. Width is samples.
- Reading color as a speed mistake. Read the width.
- Treating `GC.heap_info` as the full object list. Retained objects are in the dump file.
- Reading a short method that finished between samples as "it never ran". A sample can miss it.

## Summary

- **pid.** `jps` lists Java processes. The later commands use `<pid>`, not a made-up number.
- **Stacks.** `jcmd <pid> Thread.print` writes frames. In the sample, `Fee.add` is above `Card.load`.
- **Flame.** `asprof -d 30 -f flame.html <pid>` writes HTML. A wide frame is more samples.
- **JFR.** `JFR.start duration=30s filename=lesson.jfr` writes a thirty-second recording.
- **Heap.** `GC.heap_info` is a summary. `GC.heap_dump` writes retained objects, the ones reachable from roots.

The next chapter is in the Spring Boot course, and it starts under the name Spring kya hai.

## Practice

1. Where does `<pid>` go after `jps`, and why is no number written on this page?

:::answer
You copy the id that `jps` shows into `jcmd` and `asprof`. `<pid>` stands in for that copy. This page has no number, because no process was attached here. A made-up id can send the command to the wrong process. Read the list first, then use that id.
:::

2. What do the two sample frames say, and why is a wide `Fee.add` not one long call?

:::answer
`Fee.add` is on top, so it was running at the moment of the sample. `Card.load` is below, so it called `Fee.add`. This is the shape of one sample, not a percentage. A wide frame means the method was on the stack in more samples. It is not the length of one call. Many short calls also make a frame wide.
:::

## Interview Q&A

:::qa
What do jps, Thread.print, and GC.heap_info each give you?
---
jps writes the Java processes and their ids. You copy that number into the place of pid. jcmd pid Thread.print writes stacks, in the style of jstack. jcmd pid GC.heap_info gives a short summary of the heap regions. It does not name every retained object. The object chain is in the heap dump. This page has no made-up pid.
:::

:::qa
What does the width of a flame graph measure?
---
Width is the count of samples for that frame. A wide frame was on the stack in more samples. A narrow frame was in fewer samples. Left to right is not a clock. A method can be wide from many short calls. Do not read color as a mistake. async-profiler uses color to show a kind such as Java, native, or kernel. Read the width.
:::

:::qa
What is a retained object in a heap dump?
---
A retained object is one that is still reachable from a GC root. A root is a hold such as a thread or a static field. The dump shows the chain that keeps the collector from freeing the object. jcmd pid GC.heap_dump filename=lesson.hprof writes that file. GC.heap_info is only a summary of regions. Do not read one as the other.
:::

:::qa
How can JFR and asprof miss a sample?
---
jcmd pid JFR.start duration=30s filename=lesson.jfr records for thirty seconds. asprof -d 30 -f flame.html pid samples for the same number of seconds and writes HTML. Both look at the stack from time to time. A method that starts and finishes between two samples does not appear in the report. A miss does not mean the method never ran. It means the sample was not on the stack at that moment.
:::
