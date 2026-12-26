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

Jab production mein Java service slow ho jaaye, to andaza lagana ki kaun sa method slow hoga lagbhag hamesha time barbaad karta hai. Aap ek `for` loop optimize karne mein lag jaoge aur asli bottleneck JSON serialization, lock contention, ya kisi chhipe hue allocation loop mein baitha hoga. Andaze ke bajay profilers aapko live JVM se jod kar saboot dikhate hain ki CPU kahan jal raha hai aur heap memory kaun bhar raha hai.

## Definition

**Profiler** chalte hue JVM ko inspect karke dikhata hai ki CPU time ya heap memory sach mein kahan jaa rahi hai.

Sabse pehle aap **`jps`** chala kar chal rahe Java processes ki list aur target **`<pid>`** nikaalte ho. Uske baad **`jcmd <pid>`** JVM diagnostics chalaata hai (`Thread.print` thread stacks ke liye, `GC.heap_info` heap region summary ke liye, `GC.heap_dump` `.hprof` object snapshot ke liye, aur `JFR.start` Java Flight Recorder ke liye). CPU hotspots ke liye **async-profiler (`asprof`)** ya JFR **flame graph** banata hai, jahan bar ki **width** yeh batati hai ki kitne stack samples mein woh frame aaya—wall-clock time nahi.

## How it works

### Asli `<pid>` nikaalna aur `Thread.print` padhna

Process ID kabhi hardcode ya guess mat karo—pehle `jps` chalao aur apne JVM ka live `<pid>` lo. Uske baad `jcmd <pid> Thread.print` us pal har thread ka call stack dump kar deta hai (`jstack` ki tarah). Stack ko neeche se upar padho: agar `Card.load` ke upar `Fee.add` likha hai, to matlab `Card.load` ne `Fee.add` ko call kiya aur us waqt `Fee.add` sabse upar chal raha tha.

Agar memory regions ka jaldi haal dekhna ho, to `jcmd <pid> GC.heap_info` used aur committed heap ki chhoti summary deta hai. Bas dhyaan rahe: `GC.heap_info` yeh **nahi** batata ki kaun se objects leak ho rahe hain—yeh sirf region totals dikhata hai.

### CPU flame graphs vs heap dumps ko trace karein

**CPU bottlenecks** ke liye JFR (`jcmd <pid> JFR.start duration=30s filename=lesson.jfr`) ya `async-profiler` (`asprof -d 30 -f flame.html <pid>`) lagayein. Dono **sampling** profilers hain: har kuch milliseconds mein JVM ko dekh kar stack note karte hain. Isse do zaroori baatein nikalti hain:
- **Width ka matlab sample count hai, ek call ka time nahi:** Chauda `Fee.add` bar yeh batata hai ki bahut saare samples mein `Fee.add` stack par tha—chahe ek call bahut slow rahi ho, ya tight loop mein woh hazaaron baar chala ho. `async-profiler` mein colors sirf frame type (Java, native, kernel) dikhate hain, errors nahi.
- **Bahut chhoti methods miss ho sakti hain:** Kyunki sampling periodic ticks par hoti hai, do ticks ke beech shuru ho kar khatam hone wali chhoti method profile mein dikhai hi na de aisa ho sakta hai.

**Memory leaks ya `OutOfMemoryError`** ke liye `jcmd <pid> GC.heap_dump filename=lesson.hprof` se **heap dump** lein. Yeh GC roots (running threads, `static` fields) se jude saare live objects aur unki reference chains likh deta hai taaki aap pakad sakein ki memory kaun rok kar baitha hai.

| | Flame graph (`asprof` / JFR) | Heap dump (`GC.heap_dump`) |
| --- | --- | --- |
| Kya dikhata hai | Sampled CPU call stacks | Retained heap objects & GC root chains |
| Command | `asprof -d 30 -f flame.html <pid>` | `jcmd <pid> GC.heap_dump filename=lesson.hprof` |
| Kab use karo | High CPU / slow endpoints | High memory / `OutOfMemoryError` |
| Common pitfall | Width ko single-call duration ya colors ko error samajhna | `GC.heap_info` ko full object dump samajhna |

Jab CPU ya latency spike kare tab **flame graph** (`asprof` ya JFR) nikaalein; jab GC ke baad bhi heap lagataar badhti rahe tab **heap dump** (`GC.heap_dump`) lein.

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

`Fee.add` stack ke sabse upar hai (us pal chal raha tha) aur neeche `Card.load` uska caller hai. Flame graph par chauda `Fee.add` bar ka matlab hai ki woh kai stack samples mein aaya.

### Khud try karo

`GC.heap_info` retained objects ke naam kyun nahi dikhata, aur flame graph ki width left-to-right timeline kyun nahi hai?

:::answer
`GC.heap_info` sirf heap region sizes ki summary deta hai; asli object instances aur GC root reference chains `GC.heap_dump` mein likhi jaati hain. Flame graph par horizontal width sample count (kitni baar frame stack par tha) dikhati hai, chronological time nahi.
:::

## Common mistakes

- `jps` se live process ID lene ke bajay `<pid>` hardcode ya guess kar lena.
- Flame graph ke colors ko error ya warning samajh lena, jabki colors sirf Java, native, aur kernel frames alag dikhate hain.
- Chauda bar dekh kar maan lena ki ek hi slow call hui hogi—width total sample count batati hai, jo ek slow call ya hazaaron fast calls dono se aa sakti hai.
- Retained objects dhoondhne ke liye `GC.heap_info` chala dena; leak analysis ke liye object graph sirf `GC.heap_dump` se milta hai.
- Sampling profile mein koi chhoti method na dikhne par yeh maan lena ki woh kabhi chali hi nahi; woh do sample ticks ke beech chal kar khatam ho sakti hai.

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
