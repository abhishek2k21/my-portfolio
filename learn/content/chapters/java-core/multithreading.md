---
title: Multithreading
slug: multithreading
section: java-core
description: start naye thread par kaam chalaata hai jabki run caller thread par rehta hai; synchronized shared state updates ko safe rakhta hai.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

Ek single thread par shared counter badhana aasaan hai, par do threads ek saath chalne par dono ek hi value padh kar ek doosre ka update overwrite kar sakte hain—jisse count chupchap kho jaata hai.

Asli job mein yeh yahan dikhega: background webhook events process karna, in-memory metrics ya rate-limit counters update karna, aur samajhna ki raw threads ko `synchronized` ya thread-safe classes kyun chahiye.

## Definition

**`Thread`** execution ka ek independent rasta hai; **`Runnable`** (`void run()`) aur **`Callable<V>`** (`V call()`) tasks ko represent karte hain.
- `worker.start()` naya OS/JVM thread banakar us par `run()` chalaata hai; `worker.run()` seedha caller thread par chalta hai.
- `worker.join()` current thread ko tab tak rokta hai jab tak `worker` khatam na ho jaaye.
- Method par `synchronized` lagane se us object ka intrinsic lock milta hai, taaki ek waqt par sirf ek thread andar ja sake.

## How it works

### 1. `start()` vs `run()` aur `join()`

`new Thread(task)` sirf `Thread` object banata hai. `start()` call karne tak koi naya thread nahi chalta:

```text
worker.run();   // caller thread (jaise "main") par synchronously chalta hai
worker.start(); // run() chalane ke liye naya thread (jaise "Thread-0") banata hai
worker.join();  // caller tab tak wait karta hai jab tak worker khatam na ho
```

- **`start()` do baar mat call karo:** Ek hi `Thread` par dubara `start()` call karne se `IllegalThreadStateException` aata hai.
- **Unpredictable order:** `join()` ke bina `main` worker thread ke khatam hone se pehle hi print ya exit kar sakta hai.

### 2. Race Conditions aur `synchronized`

`inside = inside + 1` teen steps hain: `inside` padhna, `1` jodna, aur wapas likhna. Lock ke bina do threads ek saath `0` padh kar `1` likh sakti hain—ise **race condition** kehte hain.
- `enter()` ko `synchronized` karne se `Gate` instance (`this`) lock hota hai, aur doosre thread ko wait karna padta hai.
- Locks **per instance** hote hain: do alag `Gate` objects ke alag locks hote hain aur woh ek doosre ko block nahi karte.

:::diagram
title: synchronized race condition kaise rokta hai
caption: Ek waqt par sirf ek thread object ka intrinsic lock pakad sakta hai; Thread-1 tab tak wait karta hai jab tak Thread-0 block se bahar na nikle.
lane: Thread-0 | lock leta hai (this) | read 0 -> write 1 | lock chhodta hai -> Thread-1 aata hai
:::

### 3. `Runnable` vs `Callable`

`Runnable.run()` `void` return karta hai aur checked exception throw nahi kar sakta. `Callable<V>.call()` ek typed value return karta hai aur `Exception` throw kar sakta hai. `task.call()` seedha call karne par woh caller thread par hi chalta hai—ise background mein chalane ke liye `ExecutorService` (agla chapter) mein submit karte hain.

| | `Runnable` | `Callable<V>` | `synchronized` |
| --- | --- | --- | --- |
| Kya hai | Bina return value wala task | Value return karne wala task | Object par mutual-exclusion lock |
| Signature | `void run()` | `V call() throws Exception` | `synchronized void enter()` |
| Kab use karo | Side effects, logging, workers | Asynchronously result nikaalna | Shared mutable state bachana |
| Common pitfall | `start()` ki jagah `run()` call karna | Sochna ki `call()` khud thread banayega | Lock bhoolna aur updates khona |

Kaun sa chunein? Result nahi chahiye to `Runnable`, result chahiye (thread pool ke saath) to `Callable`, aur jab multiple threads ek hi field badlein to `synchronized` (ya `AtomicInteger`) use karein.

## Example

Pehle `worker.run()` (`main` par chalta hai) aur `worker.start()` + `join()` (`Thread-0` par chalta hai) ka farak dekho.

```java WhoRuns.java run
public class WhoRuns {
    public static void main(String[] args) throws Exception {
        // run stays on main; start uses the new thread
        Thread worker = new Thread(new Runnable() {
            public void run() {
                System.out.println(Thread.currentThread().getName());
            }
        });
        worker.run();
        worker.start();
        worker.join();
    }
}
```

**Expected output**

```output
main
Thread-0
```

- `worker.run()` `main` par chala; `worker.start()` ne `Thread-0` banaya, aur `join()` ne uska intezaar kiya.

Ab do threads `synchronized` ke saath ek shared `Gate` counter safely badhate hain.

```java SafeCount.java run
public class SafeCount {
    public static void main(String[] args) throws Exception {
        // both enters finish before the print
        Gate gate = new Gate();
        Thread a = new Thread(gate::enter);
        Thread b = new Thread(gate::enter);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(gate.inside());
    }
}

class Gate {
    private int inside;
    synchronized void enter() { inside = inside + 1; }
    int inside() { return inside; }
}
```

**Expected output**

```output
2
```

- `gate::enter` dono threads ko usi `Gate` instance se jodta hai, aur `synchronized` guarantee karta hai ki `inside()` `2` ho.

Aakhir mein, thread pools se pehle `Callable.call()` current thread par `21` return karta hai.

```java CallNow.java run
import java.util.concurrent.Callable;

public class CallNow {
    public static void main(String[] args) throws Exception {
        // call runs on this thread; no pool yet
        Callable<Integer> task = new Callable<Integer>() {
            public Integer call() {
                return 21;
            }
        };
        System.out.println(task.call());
        System.out.println(Thread.currentThread().getName());
    }
}
```

**Expected output**

```output
21
main
```

### Khud try karo

Agar aap `worker.run()` aur phir `worker.start()` ke saath `join()` call karo, to kaun si line `main` aur kaun si `Thread-0` print karegi?

:::answer
`worker.run()` `main` print karta hai (caller thread par chalta hai), aur `worker.start()` ke baad `join()` naye thread se `Thread-0` print karta hai.
:::

## Common mistakes

- **`start()` ki jagah `run()` call karna:** Isse koi naya thread nahi banta; code caller thread par hi chalta hai.
- **Do baar `start()` call karna:** `IllegalThreadStateException` aata hai; dubara chalane ke liye naya `Thread` banayein.
- **`join()` skip karna:** Worker threads khatam hone se pehle shared state padhne se race conditions aati hain.
- **Unprotected read-modify-write:** Bina `synchronized` ya `AtomicInteger` ke shared `int` badhane se updates kho jaati hain.
- **Alag instances par lock:** Do `Gate` objects ke locks alag hote hain aur ek doosre ko block nahi karte.

## Summary

- `worker.run()` caller thread (`main`) par chalta hai; `worker.start()` naya thread (`Thread-0`) banata hai.
- `join()` caller ko worker khatam hone tak rokta hai taaki order deterministic rahe.
- `synchronized` target object par lock lagata hai taaki `inside = inside + 1` mein updates na kho jayein.
- `Runnable` `void` return karta hai, jabki `Callable<V>` value return karta hai aur checked exceptions throw kar sakta hai.
- Ek hi `Thread` par kabhi do baar `start()` call na karein (`IllegalThreadStateException`).

Aage `Concurrency basics` mein `ExecutorService` thread pools, deadlock-free lock ordering, `ConcurrentHashMap`, aur `ReentrantLock` dekhenge.

## Practice

1. Aap `worker.run()`, phir `worker.start()` aur `worker.join()` call karte ho, jahan `run()` `Thread.currentThread().getName()` print karta hai. Kya print hoga?

:::answer
Pehle `main`, phir `Thread-0`. `run()` `main` par chalta hai, jabki `start()` `Thread-0` banata hai aur `join()` uske khatam hone ka intezaar karta hai.
:::

2. Do threads ek hi `Gate` instance par `synchronized enter()` call karti hain, dono join hoti hain, aur `inside()` print hota hai. Output kya hoga?

:::answer
`2`. `synchronized` us `Gate` par `inside` ka access serialize karta hai, aur `join()` ensure karta hai ki print se pehle dono increments poore hon.
:::

## Interview Q&A

:::qa
start() aur run() mein kya farak hai?
---
`start()` JVM se naya thread banakar us par `run()` chalane ko kehta hai. `run()` ko seedha call karna current thread par ek normal method call hai. Ek hi `Thread` par do baar `start()` call karne se `IllegalThreadStateException` aata hai.
:::

:::qa
enter() ko synchronized kyun mark kiya gaya hai?
---
`inside = inside + 1` ek non-atomic read-modify-write step hai. `synchronized` ke bina do threads ek saath `0` padh kar `1` likh sakti hain, jisse update kho jaati hai. `synchronized` `Gate` instance ka intrinsic lock leta hai taaki ek waqt par sirf ek thread `enter()` chalaye.
:::

:::qa
Callable Runnable se kaise alag hai?
---
`Runnable.run()` `void` return karta hai aur checked exceptions throw nahi kar sakta. `Callable<V>.call()` ek typed result `V` return karta hai aur `Exception` throw kar sakta hai. `Callable` ko asynchronously chalane ke liye ise `ExecutorService` mein submit karte hain.
:::

:::qa
Shared counter padhne se pehle join() kyun call karte hain?
---
`start()` thread schedule hote hi return ho jaata hai, kaam khatam hone par nahi. `join()` `main` ko worker khatam hone tak rokta hai taaki `inside()` mein saare updates dikhein.
:::
