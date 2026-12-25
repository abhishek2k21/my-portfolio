---
title: Concurrency basics
slug: concurrency
section: java-core
description: Tasks ke liye ExecutorService pools, deadlocks rokne ke liye fixed lock order, thread-safe map ke liye ConcurrentHashMap, aur explicit locking ke liye ReentrantLock use karein.
tags: [executor, lock, concurrenthashmap]
template: concept
---

## Why it matters

Har request par `new Thread` banana scale nahi karta, plain `HashMap` concurrent writes mein toot jaata hai, aur do locks ulte order mein lene par service deadlock mein atak jaati hai.

Asli job mein yeh yahan dikhega: bounded worker pools par background jobs chalana, `ConcurrentHashMap` mein shared config ya rate-limit counters rakhna, aur do accounts ke beech balance transfer karte waqt deadlocks se bachna.

## Definition

Java ka `java.util.concurrent` package production-grade concurrency tools deta hai:
- **`ExecutorService`** reusable worker threads ka pool manage karta hai; `submit(Callable)` ek `Future` deta hai jiska `get()` result ka intezaar karta hai.
- **Lock ordering** har thread ko ek hi order mein locks lene par majboor karke deadlocks rokta hai.
- **`ConcurrentHashMap`** high-concurrency reads aur writes ke liye thread-safe map hai.
- **`ReentrantLock`** ek explicit lock hai jahan aap khud `lock()` aur `finally` mein `unlock()` call karte ho.

## How it works

### 1. `ExecutorService` ke Saath Thread Pools

`Executors.newSingleThreadExecutor()` ek reusable worker thread wala pool banata hai:

```text
ExecutorService pool = Executors.newSingleThreadExecutor();
Integer value = pool.submit(() -> 21).get(); // worker ke 21 return karne tak rukta hai
pool.shutdown(); // naye tasks band karta hai; JVM exit ho sakti hai
```

- Kaam khatam hone par hamesha `shutdown()` call karein; warna non-daemon pool threads JVM ko chalate rehte hain.

### 2. Lock Ordering se Deadlock Rokna

**Deadlock** tab hota hai jab Thread A Lock 1 pakad kar Lock 2 ka wait kare, aur Thread B Lock 2 pakad kar Lock 1 ka wait kare.
- Fix: ek global lock order rakho (hamesha `first` ke baad `second` lock karo) aur lock objects ko `private final` rakho taaki bahar se koi order na badal sake.

:::diagram
title: Deadlock vs consistent lock ordering
caption: Ulte order mein locks lene se circular wait banta hai; har thread mein pehle first phir second lock karne se deadlock nahi hota.
lane: Deadlock -> Thread-A holds Lock1 (wants Lock2) | Thread-B holds Lock2 (wants Lock1)
lane: Safe -> Thread-A locks Lock1 -> Lock2 | Thread-B waits for Lock1
:::

### 3. `ConcurrentHashMap` vs `HashMap`

Plain `HashMap` concurrent `put()` calls ke liye safe nahi hai—entries kho sakti hain ya state corrupt ho sakti hai.
- `ConcurrentHashMap` fine-grained bucket-level locking use karta hai taaki multiple threads alag keys ek saath safely read/write kar sakein.
- Tests mein `ConcurrentHashMap` ko seedha print karke exact string order assert na karein, kyunki iteration order guaranteed nahi hota.

### 4. Explicit `ReentrantLock`

Simple blocks ke liye `synchronized` aur jab `tryLock()`, timeouts, ya interruptible wait chahiye ho tab `ReentrantLock` use karein. `lock()` ko hamesha `finally` mein `unlock()` ke saath pair karein taaki exception aane par bhi lock na atke.

| | `synchronized` | `ReentrantLock` | `ConcurrentHashMap` |
| --- | --- | --- | --- |
| Kya hai | Intrinsic object lock | Explicit lock object | Thread-safe concurrent map |
| Syntax | `synchronized (first)` | `lock.lock()` + `finally { lock.unlock(); }` | `map.put("bus", 40)` |
| Kab use karo | Simple critical sections | Jab `tryLock()`, fairness, ya timeouts chahiye | Threads ke beech shared key-value state |
| Common pitfall | Ulte lock order se deadlock | `finally` mein `unlock()` bhoolna | Fixed iteration order ki ummeed |

Kaun sa chunein? Task execution ke liye `ExecutorService`, shared maps ke liye `ConcurrentHashMap`, simple locks ke liye `synchronized` (fixed order ke saath), aur explicit control ke liye `ReentrantLock` chunein.

## Example

Yeh chaar programs single-thread pool, fixed lock ordering, `ConcurrentHashMap`, aur `ReentrantLock` dikhate hain.

```java PoolCall.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class PoolCall {
    public static void main(String[] args) throws Exception {
        // one task, then the pool stops
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Integer value = pool.submit(new java.util.concurrent.Callable<Integer>() {
            public Integer call() { return 21; }
        }).get();
        pool.shutdown();
        System.out.println(value);
    }
}
```

**Expected output**

```output
21
```

```java SameOrder.java run
public class SameOrder {
    public static void main(String[] args) throws Exception {
        // both threads take first, then second
        LockPair locks = new LockPair();
        Thread a = new Thread(locks::enter);
        Thread b = new Thread(locks::enter);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(locks.count());
    }
}

class LockPair {
    private final Object first = new Object();
    private final Object second = new Object();
    private int count;
    void enter() {
        synchronized (first) {
            synchronized (second) {
                count = count + 1;
            }
        }
    }
    int count() { return count; }
}
```

**Expected output**

```output
2
```

```java ShareMap.java run
import java.util.concurrent.ConcurrentHashMap;

public class ShareMap {
    public static void main(String[] args) throws Exception {
        // different keys, then one size
        ConcurrentHashMap<String, Integer> fee = new ConcurrentHashMap<String, Integer>();
        Thread a = new Thread(() -> fee.put("bus", 40));
        Thread b = new Thread(() -> fee.put("lab", 20));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(fee.size());
        System.out.println(fee.get("bus") + fee.get("lab"));
    }
}
```

**Expected output**

```output
2
60
```

```java LockOnce.java run
import java.util.concurrent.locks.ReentrantLock;

public class LockOnce {
    public static void main(String[] args) {
        // unlock sits in finally so the lock is released
        ReentrantLock lock = new ReentrantLock();
        lock.lock();
        try {
            System.out.println(lock.isHeldByCurrentThread());
        } finally {
            lock.unlock();
        }
        System.out.println(lock.isHeldByCurrentThread());
    }
}
```

**Expected output**

```output
true
false
```

- `PoolCall` worker thread par `Callable` chalakar `21` deta hai aur cleanly shut down hota hai.
- `SameOrder` dono threads par pehle `first` phir `second` lock karta hai, jisse bina deadlock ke `2` milta hai.
- `ShareMap` ek saath do keys insert karta hai (`size()` `2`, sum `60`).
- `LockOnce` `try` mein `true` aur `finally` mein `unlock()` ke baad `false` print karta hai.

### Khud try karo

Jab `SameOrder` mein dono threads pehle `first` aur phir `second` lock karti hain, to dono `join()` poore hone par `count()` kya hoga?

:::answer
`2`. Fixed lock ordering deadlock rokti hai, isliye ek thread `first` par wait karti hai jab tak doosri finish na kare, aur `join()` print se pehle dono increments poori hone deta hai.
:::

## Common mistakes

- **`pool.shutdown()` bhoolna:** Non-daemon worker threads chalte rehte hain aur JVM exit nahi hoti.
- **Alag lock order rakhna:** Ek thread mein `A` phir `B` aur doosre mein `B` phir `A` lock karne se deadlock hota hai.
- **`HashMap` par concurrent `put`:** Entries kho sakti hain ya buckets corrupt ho sakti hain; `ConcurrentHashMap` use karein.
- **`ConcurrentHashMap` ka iteration order assert karna:** Order guaranteed nahi hai; `size()` aur specific keys check karein.
- **`finally` ke bahar `unlock()`:** `try` mein exception aane par `ReentrantLock` hamesha ke liye locked reh jaata hai.

## Summary

- `ExecutorService` worker threads reuse karta hai; `submit(Callable)` `Future` deta hai aur `shutdown()` JVM ko exit karne deta hai.
- Fixed lock ordering (`first` phir `second`) circular-wait deadlocks ko rokti hai.
- `ConcurrentHashMap` poore map ko lock kiye bina concurrent `put()` calls safely handle karta hai.
- `ReentrantLock` mein `lock()` ke saath `finally` mein `unlock()` lagta hai taaki exception par lock leak na ho.
- Har task ke liye raw `new Thread` banane ke bajay bounded thread pools use karein.

Aage `JVM memory` batayega ki local primitives kahan rehte hain (stack), objects kahan rehte hain (heap), aur `finalize` kyun deprecated hai.

## Practice

1. Ek single-thread pool `21` return karne wala `Callable` submit karta hai, `get()` call karta hai, aur phir `shutdown()` karta hai. Kya print hoga?

:::answer
`21`. Worker thread `call()` chalata hai, `get()` `21` aane tak block karta hai, aur `shutdown()` pool band karke JVM ko exit hone deta hai.
:::

2. Do threads `ConcurrentHashMap` mein `"bus"` (`40`) aur `"lab"` (`20`) put karti hain, aur `main` dono par `join()` karta hai. `size()` aur sum kya honge?

:::answer
`2` aur `60`. `ConcurrentHashMap` concurrent inserts safely handle karta hai, aur dono threads ko join karne se `get()` se pehle dono entries visible hoti hain.
:::

## Interview Q&A

:::qa
ExecutorService naya Thread banane se kya behtar karta hai?
---
`ExecutorService` har task par OS thread creation overhead dene ke bajay worker threads ka bounded pool reuse karta hai. Yeh results ke liye `Callable` + `Future` aur graceful exit ke liye `shutdown()` bhi deta hai.
:::

:::qa
Do locks deadlock kaise karte hain, aur ise kaise rokein?
---
Deadlock tab hota hai jab Thread A Lock 1 pakad kar Lock 2 ka wait kare aur Thread B Lock 2 pakad kar Lock 1 ka wait kare. Ise rokne ke liye saare threads mein ek hi global lock order (hamesha `first` ke baad `second`) follow karein.
:::

:::qa
HashMap ya Hashtable ki jagah ConcurrentHashMap kyun use karein?
---
`HashMap` concurrent writes ke liye thread-safe nahi hai, aur `Hashtable` har call par poora map lock karta hai. `ConcurrentHashMap` safe aur high-throughput concurrent access ke liye fine-grained bin-level synchronization (CAS + per-bin locks) use karta hai.
:::

:::qa
ReentrantLock.unlock() ko finally block mein rakhna kyun zaroori hai?
---
Agar `try` block mein exception aaye, to bhi `finally` chalta hai aur lock release kar deta hai. `finally` ke bina lock hamesha ke liye held reh jaayega aur baaki saare threads block ho jayenge.
:::
