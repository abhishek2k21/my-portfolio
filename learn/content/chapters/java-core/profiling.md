---
title: "Profiling"
slug: profiling
section: java-core
description: "Live JVM processes se CPU flame graphs aur heap dumps lene ke liye jps, jcmd, JFR, aur async-profiler (asprof) use karein."
tags: ["profiler", "jfr", "jcmd"]
code: none
template: concept
---

## Why it matters

Production mein kaun si method slow hai iska andaza lagana waqt barbaad karta hai—bottleneck aksar serialization, lock contention, ya kisi chhipe hue allocation loop mein hota hai. Profilers live JVM ko sample karte hain taaki aap andaze ke bajay data par optimize karein.

Asli job mein yeh yahan dikhega: CPU spike (flame graph) ya `OutOfMemoryError` (heap dump) diagnose karne ke liye container ke Java `<pid>` par `jcmd` ya `asprof` attach karna.

## Definition

**Profiler** chalte hue JVM ko sample ya instrument karke dikhata hai ki CPU time ya memory kahan jaa rahi hai:
- **`jps`** chal rahe Java processes aur unke process IDs (`<pid>`) list karta hai.
- **`jcmd <pid>`** live JVM par diagnostics chalata hai (`Thread.print`, `GC.heap_info`, `GC.heap_dump`, `JFR.start`).
- **Flame graph** (`asprof` / JFR) stack samples dikhata hai—**width** sample count (hotness) batati hai, wall-clock time nahi.
- **Heap dump** (`.hprof`) GC roots se reachable live objects ka snapshot leta hai.

## How it works

### 1. `<pid>` Dhoondhna aur Threads Dekhna

Andaza lagane ke bajay pehle `jps` chalakar asli `<pid>` nikaalein:
- `jcmd <pid> Thread.print` har thread ka stack dump karta hai (`jstack` ki tarah), jisme chal rahi method sabse upar hoti hai (`Card.load` ke upar `Fee.add`).
- `jcmd <pid> GC.heap_info` heap regions ki chhoti summary deta hai; yeh retained objects **nahi** dikhata.

### 2. CPU Flame Graphs vs Heap Dumps

- **CPU profiling:** `jcmd <pid> JFR.start duration=30s filename=lesson.jfr` Java Flight Recorder events record karta hai, aur `asprof -d 30 -f flame.html <pid>` interactive HTML flame graph likhta hai. Dhyaan rahe ki sampling profilers do samples ke beech chalne wali bahut chhoti methods ko miss kar sakte hain.
- **Flame graphs padhna:** Horizontal **width** yeh batati hai ki kitne stack samples mein woh frame tha (ek slow call ya kai fast calls). `async-profiler` mein colors frame type (Java, native, kernel) batate hain—errors nahi.
- **Memory profiling:** `jcmd <pid> GC.heap_dump filename=lesson.hprof` GC roots (threads, `static` fields) se reachable saare objects likhta hai taaki aap memory leaks dhoondh sakein.

| | Flame graph (`asprof` / JFR) | Heap dump (`GC.heap_dump`) |
| --- | --- | --- |
| Kya dikhata hai | Sampled CPU call stacks | Retained heap objects & GC root chains |
| Command | `asprof -d 30 -f flame.html <pid>` | `jcmd <pid> GC.heap_dump filename=lesson.hprof` |
| Kab use karo | High CPU / slow endpoints | High memory / `OutOfMemoryError` |
| Common pitfall | Width ko single-call duration ya colors ko error samajhna | `GC.heap_info` ko full object dump samajhna |

Kaun sa chunein? Jab CPU ya latency high ho tab **flame graph** (`asprof` ya JFR) use karein; jab heap usage lagataar badh rahi ho tab **heap dump** (`GC.heap_dump`) lein.

## Example

`jps` se Java `<pid>` nikaalein, phir us `<pid>` par `jcmd` ya `asprof` chalayein:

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

Memory mein retained objects dekhne ke liye heap dump capture karein:

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

**Expected output** (`jcmd <pid> Thread.print` se sample)

```output
"main" #1
        at Fee.add(Fee.java:12)
        at Card.load(Card.java:4)
```

- `Fee.add` sabse upar hai (us waqt chal rahi thi) aur neeche `Card.load` uski caller hai. Flame graph par wide `Fee.add` bar ka matlab hai ki woh kai samples mein aayi.

### Khud try karo

`GC.heap_info` retained objects ke naam kyun nahi dikhata, aur flame graph ki width left-to-right timeline kyun nahi hai?

:::answer
`GC.heap_info` sirf heap region sizes ki summary deta hai; asli object instances aur GC root reference chains `GC.heap_dump` mein likhi jaati hain. Flame graph par horizontal width sample count (kitni baar frame stack par tha) dikhati hai, chronological time nahi.
:::

## Common mistakes

- **Fake `<pid>` hardcode karna:** Hamesha `jps` se live process ID lein.
- **Flame-graph colors ko error samajhna:** Colors Java, native, aur kernel frames alag karte hain—bar width dekhein.
- **Wide bar = ek slow call maan lena:** Width total samples hai, jo ek slow call ya hazaaron fast calls se aa sakti hai.
- **`GC.heap_info` ko heap dump samajhna:** Leak analysis ke liye retained objects sirf `GC.heap_dump` se milte hain.
- **Missing chhoti method ko never-ran samajhna:** Sampling profilers sample ticks ke beech ki ultra-short methods miss kar sakte hain.

## Summary

- `jps` chal rahe Java processes list karta hai taaki aap sahi `<pid>` par `jcmd` ya `asprof` attach kar sakein.
- `jcmd <pid> Thread.print` thread call stacks dump karta hai (`Card.load` ke upar `Fee.add`).
- `asprof -d 30 -f flame.html <pid>` CPU flame graph banata hai jahan frame width sample count ke barabar hoti hai.
- `jcmd <pid> JFR.start duration=30s filename=lesson.jfr` 30 second ke JVM events aur stack samples record karta hai.
- `GC.heap_info` heap regions summarize karta hai, jabki `GC.heap_dump` GC roots se retained objects ka snapshot leta hai.

Ab aap Spring Boot course ke liye taiyaar hain, jo *Spring kya hai* se shuru hota hai.

## Practice

1. `jps` chalane ke baad `<pid>` kahan se milta hai, aur yahan koi numeric PID hardcode kyun nahi hai?

:::answer
`jps` output se live Java process ID copy karke `<pid>` mein daalein. PID hardcode karna unsafe hai kyunki process IDs har run mein badalti hain aur galat JVM target ho sakti hai.
:::

2. `Thread.print` output mein do frames kya dikhate hain, aur wide `Fee.add` bar ek slow call prove kyun nahi karta?

:::answer
`Fee.add` sabse upar hai (sample ke waqt chal rahi thi) aur `Card.load` uski caller hai. Wide bar ka matlab hai ki kai samples `Fee.add` par hit hue—jo ek slow call ya kai tez calls se ho sakta hai.
:::

## Interview Q&A

:::qa
jps, Thread.print, aur GC.heap_info kya-kya dete hain?
---
`jps` chal rahe Java process IDs list karta hai. `jcmd <pid> Thread.print` thread call stacks dump karta hai (`jstack` ki tarah). `jcmd <pid> GC.heap_info` heap region summary deta hai (jabki `GC.heap_dump` retained objects export karta hai).
:::

:::qa
Flame graph frame ki width kya maapti hai?
---
Width yeh maapti hai ki kitne stack samples mein woh frame shaamil tha—elapsed wall-clock time nahi. `async-profiler` mein colors frame type (Java, native, kernel) batate hain, errors nahi.
:::

:::qa
Heap dump mein retained object kya hota hai?
---
Retained object woh hai jo ab bhi kisi GC root (live thread, `static` field) se reachable hai, jisse GC use reclaim nahi kar sakta. `GC.heap_dump` in objects aur unki reference chains ko `.hprof` file mein capture karta hai.
:::

:::qa
JFR aur asprof kisi chali hui method ko miss kyun kar sakte hain?
---
Sampling profilers periodic intervals par stack inspect karte hain. Do sample ticks ke beech shuru ho kar khatam hone wali bahut chhoti method profile mein nahi dikh sakti.
:::
