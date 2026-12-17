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

On a slow page any method can be the one you change, and often that method was not even on the stack. A profiler looks at a running process from time to time and records which method was on the stack. You read the method that is wide in the samples. Without a sample you are guessing. Where you'll see this in a real job: `jps` gives you the process id first, then `jcmd` and `asprof` attach to that `<pid>`. This page does not invent an id.

## Definition

A profiler stops a running program from time to time and records which method was on the stack. The English name is profiler. A frame that appears in more samples is wide on a flame graph. A heap dump is a snapshot of the objects that are still reachable, which means they are retained. Tiny example: `jps` lists processes, and the later commands use the `<pid>` you copied from that list. The number is not written on this page.

## How it works

### jps gives the id, and jcmd talks to that id

`jps` writes the Java processes on this machine and their ids. You copy that number. In the later commands, `<pid>` stands in for that number. This page does not write a number such as `4242`, because that would be a measurement that never happened here. `jcmd <pid> Thread.print` writes the stacks of that process, in the style of `jstack`. Each thread name arrives, then the frames from top to bottom. The frame on top is the method that was running. The frame below it is the method that called it.

`jcmd <pid> GC.heap_info` gives a short summary of the heap regions. It does not write every object's name. It says which region holds the heap's accounting. Retained objects need a dump. `jcmd <pid> GC.heap_dump filename=lesson.hprof` writes that file. An object stays in the dump when some reference can reach it from a GC root. A root is a thread, a static field, or a hold of that kind. An object that no root can reach is not retained, and it is not the dump's question. The chain shows which object holds which, so the collector cannot free it.

### JFR and asprof take samples

`jcmd <pid> JFR.start duration=30s filename=lesson.jfr` writes a thirty-second recording into `lesson.jfr`. Java Flight Recorder can keep both events and stacks. The file opens later in JDK Mission Control. `asprof -d 30 -f flame.html <pid>` is async-profiler. `-d 30` is a thirty-second sample. `-f flame.html` writes an HTML flame graph. Both commands attach to the same `<pid>` that `jps` gave you. The duration is not part of the file name. It says how long to record.

A sampling profiler is asleep between two samples. A method that starts and finishes between those two samples does not appear in the report. A very short method can be missed. A miss does not mean the method never ran. It means the sample was not on the stack at that moment. A method that runs a thousand times has many chances to be seen. A method that runs once can stay hidden.

### A wide frame is more samples

On a flame graph each row is one level of the stack. The bottom is often the thread's root. Above a caller sits the callee. Left to right is not a clock. Width is the count of samples for that frame. A wide frame was on the stack in more samples. A narrow frame was in fewer samples. A method can be wide because it ran many times, not because one call was long. Do not read color as a verdict. async-profiler uses color to show the kind of frame, such as Java, native, or kernel. Red does not mean a mistake. Read the width.

The two frames in the sample are `Fee.add` and `Card.load`. `Fee.add` is on top, so it was running at the moment of the sample. `Card.load` is below it, so it called `Fee.add`. This is the shape of one sample. It is not a percentage this page measured. Do not turn these two names into `80` and `20`. The real count comes from the run you attached to.

A heap dump is the opposite question from a flame graph. A flame graph is a sample of time, on method names. A dump is a snapshot of memory, on object references. You want both when the page is slow and memory is also full. Do not change only the wide method when the dump says the retained objects are somewhere else. Do not read only the dump when the CPU sample is stuck on one method.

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
