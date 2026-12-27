---
title: Concurrency basics
slug: concurrency
section: java-core
description: Tasks ke liye ExecutorService pools, deadlocks rokne ke liye fixed lock order, lock-free CAS counters ke liye AtomicInteger, thread-safe map ke liye ConcurrentHashMap, aur explicit locking ke liye ReentrantLock use karein.
tags: [executor, lock, atomic, concurrenthashmap]
template: concept
---

## Why it matters

Har task ke liye naya `new Thread(...)` banana OS ki memory aur CPU ko jaldi thaka deta hai. Upar se agar do threads ek saath normal `HashMap` mein likhein to data toot jaata hai, aur agar do locks ulte order mein pakde jaayein to poori service deadlock mein atak jaati hai.

Single `Thread` se aage badhne par `java.util.concurrent` aapko paanch seedhe tools deta hai jo inhi problems ko solve karte hain: thread pools, consistent lock ordering, lock-free atomics (`AtomicInteger`), `ConcurrentHashMap`, aur `ReentrantLock`.

## Definition

`java.util.concurrent` package concurrent kaam ko safely chalane ke liye core building blocks deta hai:
- `ExecutorService` reusable worker threads ka pool manage karta hai; `submit(Callable)` ek `Future` deta hai jiska `get()` result aane tak wait karta hai.
- Consistent lock ordering har thread ko ek hi sequence mein locks lene par majboor karke deadlocks rokta hai.
- `AtomicInteger` (`java.util.concurrent.atomic`) hardware CAS aur `volatile` visibility se bina lock ke atomic counter updates deta hai.
- `ConcurrentHashMap` ek thread-safe map hai jahan multiple threads bina poora map lock kiye read aur write kar sakti hain.
- `ReentrantLock` ek explicit lock hai jahan aap khud `lock()` call karte ho aur `finally` mein `unlock()` karte ho.

## How it works

### `ExecutorService` se worker threads reuse karna

Har baar naya OS thread banana mehnga padta hai. `Executors.newSingleThreadExecutor()` ek worker thread zinda rakhta hai aur queue se aane wale tasks usi par chalata rehta hai:

```java
ExecutorService pool = Executors.newSingleThreadExecutor();
Integer value = pool.submit(() -> 21).get(); // worker ke 21 return karne tak rukta hai
pool.shutdown(); // naye tasks band karta hai; JVM exit ho sakti hai
```

Yahan `pool.shutdown()` par dhyan do. Pool threads default mein non-daemon hote hain—agar aap `shutdown()` bhool gaye, to `main` khatam hone ke baad bhi JVM us idle worker thread ke intezaar mein hamesha chalti rahegi.

### Do locks deadlock kaise karte hain, aur lock ordering ise kaise rokti hai

Socho do threads do locks (`first` aur `second`) lena chahti hain. Agar Thread A `first` pakad kar `second` maange, aur usi pal Thread B `second` pakad kar `first` maange, to dono ek doosre ka rasta rok kar hamesha ke liye atak jayengi. Yahi **deadlock** hai.

Iska ilaaj bilkul simple hai: ek global order fix kar do (`first` hamesha `second` se pehle) aur lock fields ko `private final` rakho taaki bahar se koi order na bigaad sake. Jab dono threads pehle `first` maangti hain, to ek ko mil jaata hai, woh dono locks lekar kaam khatam karti hai, aur doosri thread thodi der wait karke aaram se aage badh jaati hai.

:::diagram
title: Deadlock vs consistent lock ordering
caption: Ulte order mein locks lene se circular wait banta hai; har thread mein pehle first phir second lock karne se deadlock nahi hota.
lane: Deadlock -> Thread-A holds Lock1 (wants Lock2) | Thread-B holds Lock2 (wants Lock1)
lane: Safe -> Thread-A locks Lock1 -> Lock2 | Thread-B waits for Lock1
:::

### `AtomicInteger` aur CAS se lock-free counters

Jab aapko sirf ek shared counter badhana ho, to `synchronized` lagane se contention par threads block aur context-switch hone lagti hain. `java.util.concurrent.atomic` package (jaise `AtomicInteger`) bina kisi lock ke yeh kaam karta hai.

`AtomicInteger` ke andar value `volatile` semantics ke saath rehti hai, aur `counter.incrementAndGet()` ek hardware **CAS (`compare-and-swap`) retry loop** chalaata hai:
1. Current `volatile` value `v` padho (maan lo `10`).
2. CPU se ek atomic hardware step mein kaho: *"Agar memory mein abhi bhi `10` hai, to use `11` kar do."*
3. Agar beech mein kisi doosre thread ne `10` ko `11` bana diya tha, to CAS fail ho jaata hai—par koi lock nahi tha, isliye loop turant nayi value `11` padh kar `11 -> 12` try karta hai jab tak update safal na ho jaaye.

Is tarah `AtomicInteger` lock-free atomic updates ke saath `volatile` **happens-before** visibility bhi deta hai—baad ke reads ko updated count pakka dikhta hai (yeh visibility/ordering guarantee hai, instant timing nahi), aur na update khota hai na deadlock hota hai. Jab sirf ek single-writer stop flag chahiye ho aur koi arithmetic na ho, to akela `volatile boolean` kaafi hota hai.

### `ConcurrentHashMap` aur `ReentrantLock`

Normal `HashMap` concurrent `put()` calls ke liye safe nahi hai—do threads ek saath likhein to entries kho sakti hain ya internal buckets corrupt ho sakti hain. `ConcurrentHashMap` fine-grained locking (CAS aur per-bin locks) use karta hai taaki multiple threads alag keys par ek saath kaam kar sakein. Bas tests mein iska exact iteration order assert mat karna—`size()` aur specific keys check karo.

Locking ke liye simple blocks mein `synchronized` kaafi hai, par jab `tryLock()`, timeouts, ya explicit control chahiye ho tab `ReentrantLock` use karte hain. Iska ek pakka niyam hai: `lock.unlock()` ko hamesha `finally` block mein rakho. Agar `try` ke andar exception aa bhi jaaye, to `finally` pakka chalega aur lock khol dega, warna baaki saare threads hamesha ke liye atke rahenge.

| | `synchronized` | `ReentrantLock` | `AtomicInteger` | `ConcurrentHashMap` |
| --- | --- | --- | --- | --- |
| Kya hai | Intrinsic object lock | Explicit lock object | Lock-free atomic `int` (CAS) | Thread-safe concurrent map |
| Syntax | `synchronized (first)` | `lock.lock()` + `finally { lock.unlock(); }` | `counter.incrementAndGet()` | `map.put("bus", 40)` |
| Kab use karo | Simple critical sections | Jab `tryLock()`, fairness, ya timeouts chahiye | Single shared counter / sequence | Threads ke beech shared key-value state |
| Common pitfall | Ulte lock order se deadlock | `finally` mein `unlock()` bhoolna | Check aur update do alag calls mein todna | Fixed iteration order ki ummeed |

## Example

Yeh chhah programs single-thread pool, fixed lock ordering, `AtomicInteger`, ek standalone `volatile` stop flag, `ConcurrentHashMap`, aur `ReentrantLock` dikhate hain.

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

```java AtomicCounterDemo.java run
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicCounterDemo {
    public static void main(String[] args) throws Exception {
        // lock-free CAS increments across two threads reach 2000
        AtomicInteger counter = new AtomicInteger(0);
        Runnable work = () -> {
            for (int i = 0; i < 1000; i++) {
                counter.incrementAndGet();
            }
        };
        Thread a = new Thread(work);
        Thread b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(counter.get());
    }
}
```

**Expected output**

```output
2000
```

```java VolatileStopDemo.java run
public class VolatileStopDemo {
    private static volatile boolean stopped = false;

    public static void main(String[] args) throws Exception {
        // volatile guarantees the worker sees stopped = true via happens-before
        Thread worker = new Thread(() -> {
            while (!stopped) {
                Thread.onSpinWait();
            }
            System.out.println("worker stopped");
        });
        worker.start();
        stopped = true;
        worker.join();
    }
}
```

**Expected output**

```output
worker stopped
```

- `PoolCall` worker thread par `Callable` chalakar `21` deta hai aur cleanly shut down hota hai.
- `SameOrder` dono threads par pehle `first` phir `second` lock karta hai, jisse bina deadlock ke `2` milta hai.
- `ShareMap` ek saath do keys insert karta hai (`size()` `2`, sum `60`).
- `LockOnce` `try` mein `true` aur `finally` mein `unlock()` ke baad `false` print karta hai.
- `AtomicCounterDemo` dono threads par 1,000 lock-free `incrementAndGet()` calls chala kar hamesha `2000` print karta hai.
- `VolatileStopDemo` standalone `volatile boolean` stop flag use karta hai taaki `worker` `stopped = true` dekh kar cleanly ruk jaaye.

### Khud try karo

Jab `SameOrder` mein dono threads pehle `first` aur phir `second` lock karti hain, to dono `join()` poore hone par `count()` kya hoga?

:::answer
`2`. Fixed lock ordering deadlock rokti hai, isliye ek thread `first` par wait karti hai jab tak doosri finish na kare, aur `join()` print se pehle dono increments poori hone deta hai.
:::

## Common mistakes

- `pool.shutdown()` call karna bhool jaana, jisse non-daemon worker threads zinda rehte hain aur JVM exit nahi hoti.
- Ek thread mein `A` phir `B` aur doosre mein `B` phir `A` lock karna, jisse circular-wait deadlock ho jaata hai.
- Concurrent writes ke liye `ConcurrentHashMap` ke bajay plain `HashMap` use karna, jo entries kho sakta hai ya state corrupt kar sakta hai.
- `ConcurrentHashMap` par fixed iteration order ki ummeed rakhna, jabki `size()` aur specific keys check karni chahiye.
- `ReentrantLock` ka `unlock()` `finally` ke bahar rakhna, jisse `try` mein exception aane par lock hamesha ke liye held reh jaata hai.
- Do alag `AtomicInteger` calls (`if (c.get() < 10) c.incrementAndGet()`) ko milakar atomic maan lena—ek hi atomic call jaise `incrementAndGet()` ya `compareAndSet()` use karein.

## Summary

- `ExecutorService` worker threads reuse karta hai (`newFixedThreadPool`/`newSingleThreadExecutor` ki queue aur `newCachedThreadPool` ke threads unbounded hote hain—strict bounds ke liye `ThreadPoolExecutor` configure karo); `submit(Callable)` `Future` deta hai aur `shutdown()` JVM ko exit karne deta hai.
- Fixed lock ordering (`first` phir `second`) circular-wait deadlocks ko rokti hai.
- `AtomicInteger.incrementAndGet()` CAS retry loop aur `volatile` *happens-before* visibility se bina lock ke counter badhata hai.
- `ConcurrentHashMap` poore map ko lock kiye bina concurrent `put()` calls safely handle karta hai.
- `ReentrantLock` mein `lock()` ke saath `finally` mein `unlock()` lagta hai taaki exception par lock leak na ho.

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
`ExecutorService` har task par OS thread creation overhead dene ke bajay worker threads ka pool reuse karta hai (`Executors.newFixedThreadPool` ki queue aur `newCachedThreadPool` ke threads unbounded hote hain—strict bounds ke liye `ThreadPoolExecutor` configure karo). Yeh results ke liye `Callable` + `Future` aur graceful exit ke liye `shutdown()` bhi deta hai.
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

:::qa
AtomicInteger.incrementAndGet() bina synchronized ke thread-safe kaise rehta hai?
---
`AtomicInteger` value ko `volatile` visibility (*happens-before* guarantee) ke saath rakhta hai aur lock-free hardware CAS (`compare-and-swap`) retry loop se update karta hai: yeh current value `v` padhta hai, atomically `v` ko `v + 1` se swap karne ki koshish karta hai, aur agar beech mein kisi thread ne value badal di ho to turant nayi value lekar retry karta hai.
:::

### Interview me ye bolo:

- "`Executors.newFixedThreadPool` ki queue unbounded hoti hai aur `newCachedThreadPool` ke threads unbounded—production mein bounded `ThreadPoolExecutor` configure karna chahiye."
- "`AtomicInteger` bina lock ke hardware CAS (`compare-and-swap`) retry loop aur `volatile` visibility se thread-safe counting deta hai."
- "Deadlock rokne ka sabse pakka rule hai ki har thread locks ko hamesha ek hi fixed global order mein acquire kare."
