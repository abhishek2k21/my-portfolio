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

**CPU bottlenecks** ke liye JFR (`jcmd <pid> JFR.start duration=30s filename=lesson.jfr`) ya `async-profiler` (`asprof -d 30 -f flame.html <pid>`) lagayein. **JFR** aur **`async-profiler`** dono low-overhead sampling profilers hain jo full debugger pause se bachte hain, par unka tareeka alag hai: JDK 21 mein JFR execution sampling Java stacks ko **safepoints** par record karta hai (jisse safepoint bias aa sakta hai), jabki **`async-profiler` (`asprof`)** OS/hardware timers aur `AsyncGetCallTrace` se **bina safepoint ke wait kiye** async sample karta hai. OS support ka khaas dhyaan rakhein: **`async-profiler` (`asprof`) sirf Linux aur macOS par chalta hai, Windows par NAHI**—Windows par built-in JFR (`jcmd <pid> JFR.start`) use karein. Recording ke baad `lesson.jfr` ko **JDK Mission Control (`jmc`)**, **IntelliJ Profiler**, ya terminal mein **`jfr print lesson.jfr`** se kholein. Sampling ke do rules yaad rakhein:
- **Width ka matlab sample count hai, ek call ka time nahi:** Chauda `Fee.add` bar yeh batata hai ki bahut saare samples mein `Fee.add` stack par tha—chahe ek call bahut slow rahi ho, ya tight loop mein woh hazaaron baar chala ho. `async-profiler` mein colors sirf frame type (Java, native, kernel) dikhate hain, errors nahi.
- **Bahut chhoti methods miss ho sakti hain:** Kyunki sampling periodic ticks par hoti hai, do ticks ke beech shuru ho kar khatam hone wali chhoti method profile mein dikhai hi na de aisa ho sakta hai.

**Memory leaks ya `OutOfMemoryError`** ke liye `jcmd <pid> GC.heap_dump filename=lesson.hprof` se **heap dump** lein aur `lesson.hprof` ko **Eclipse MAT (Memory Analyzer Tool)** ya **VisualVM** mein kholein. Dhyan dein ki JFR/`asprof` sampling ke ulta, `GC.heap_dump` live objects likhte waqt **stop-the-world pause** (aur aksar full GC) trigger karta hai. Yeh GC roots (running threads, `static` fields) se jude saare live objects, dominator trees, aur reference chains dikhata hai taaki aap pakad sakein ki memory kaun rok kar baitha hai.

| | Flame graph (`asprof` / JFR) | Heap dump (`GC.heap_dump`) |
| --- | --- | --- |
| Kya dikhata hai | Sampled CPU call stacks (`asprof` async; JDK 21 JFR safepoint-based) | Retained heap objects & GC root chains |
| Command aur viewer | `JFR.start` (`jmc`, IntelliJ, `jfr print`) ya `asprof` (sirf Linux/macOS) | `jcmd <pid> GC.heap_dump filename=lesson.hprof` (Eclipse MAT, VisualVM) |
| Kab use karo | High CPU / slow endpoints | High memory / `OutOfMemoryError` |
| Common pitfall | Width ko single-call duration ya colors ko error samajhna | `GC.heap_info` ko full object dump samajhna |

Jab CPU ya latency spike kare tab **flame graph** (`asprof` ya JFR) nikaalein; jab GC ke baad bhi heap lagataar badhti rahe tab **heap dump** (`GC.heap_dump`) lein.

## Example

Pehle ek runnable deterministic CPU workload dekhein (`Card.load` `Fee.add` ko 200,000 baar call karta hai). Default mein (`seconds = 0`) yeh kuch milliseconds mein khatam ho jaata hai; local machine par `jps` chalakar `jcmd` ya `asprof` attach karne ke liye CLI argument mein `15` ya `30` pass karein (`java CpuHotspotDemo 20`), jo `System.nanoTime()` loop chala kar CPU ko busy rakhega.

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

Ab `jps` se live Java `<pid>` nikaalein, us `<pid>` par `jcmd` ya `asprof` (sirf Linux/macOS) lagayein, aur output files inspect karein:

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
# 30s recording poori hone ka wait karein (ya JFR.dump se pehle dump lein), phir print karein:
jfr print lesson.jfr
```

```sh
# Sirf Linux aur macOS par (Windows par supported nahi hai)
asprof -d 30 -f flame.html <pid>
```

Memory mein retained objects dekhne ke liye heap dump lein aur `lesson.hprof` ko Eclipse MAT ya VisualVM mein kholein:

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

**Expected output** (`jcmd <pid> Thread.print` se sample)

```output
"main" #1
        at Fee.add(CpuHotspotDemo.java:21)
        at Card.load(CpuHotspotDemo.java:13)
        at CpuHotspotDemo.main(CpuHotspotDemo.java:4)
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
- `async-profiler` (`asprof`, sirf Linux/macOS—Windows par nahi) bina safepoint ke async sample karta hai, jabki JDK 21 mein JFR execution sampling safepoint-based hoti hai (dono full debugger pause se bachte hain, aur width sample count dikhati hai).
- `jcmd <pid> JFR.start duration=30s filename=lesson.jfr` se JFR profile record karein aur `.jfr` files JDK Mission Control (`jmc`), IntelliJ Profiler, ya `jfr print` mein kholein.
- `GC.heap_info` heap regions summarize karta hai, jabki `GC.heap_dump` `.hprof` snapshot banata hai jise Eclipse MAT ya VisualVM mein inspect karte hain.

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

### Interview me ye bolo:

- "Performance fix andaze se nahi, measurement se karo: `jps` aur `jcmd` se live JVM par low-overhead JFR recording ya `.hprof` heap dump lo."
- "`.jfr` files ko JDK Mission Control (`jmc`) ya IntelliJ mein kholte hain, aur `.hprof` memory leaks ko Eclipse MAT ya VisualVM mein."
- "`async-profiler` (`asprof`) Linux aur macOS par bina safepoint ke async flame graphs banata hai (Windows par supported nahi hai), jabki JDK 21 mein JFR execution sampling safepoint-based hoti hai (aur `GC.heap_dump` stop-the-world pause karta hai)."
