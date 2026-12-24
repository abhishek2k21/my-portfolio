---
title: Concurrency basics
slug: concurrency
section: java-core
description: Single-thread pool Callable chalata hai aur uski value return karta hai. Do threads ek hi order mein lock lein to dono khatam hoti hain. ConcurrentHashMap do puts rakhta hai.
tags: [executor, lock, concurrenthashmap]
template: concept
---

## Why it matters

Har kaam ke liye ek `new Thread` banana scale nahi karta, aur agar do locks ulte order mein liye jayein to threads hamesha ke liye atak sakte hain. Ek thread pool workers ko dubara use karta hai, ek hi lock order rakhne se dono threads apna kaam khatam kar paate hain, aur `ConcurrentHashMap` alag-alag threads se safe updates accept karta hai. Interview mein aapse `ExecutorService`, deadlock mein cycle kyun banti hai, aur shared data ke liye plain `HashMap` galat kyun hai, yeh sab poocha jata hai. Asli job mein: ek worker `21` ki fee calculate karta hai, do gates ek shared counter badhate hain, aur bus aur lab ki fees ek hi shared map mein rakhi jati hain.

## Definition

`ExecutorService` ek thread pool hai jo submit kiye gaye tasks chalata hai; `Callable` submit karne par ek `Future` milta hai aur `get()` uske result ka intezaar karta hai. `ConcurrentHashMap` ek thread-safe map hai jo concurrent `put` operations ke liye bana hai. Do objects par `synchronized` tab tak safe hai jab tak har thread unhe ek hi order mein lock kare—agar do threads unhe ulte order mein lock karein, to har thread ek lock pakad kar doosre ka intezaar karta rahega aur deadlock ho jayega. `ReentrantLock` ek explicit lock hai jise aap khud `lock()` aur `unlock()` karte ho.

Chhota example: ek single-thread pool aisa `Callable` chalata hai jo `21` return karta hai, `21` print hota hai, aur phir pool band ho jata hai.

## How it works

### Pool aur future

`Executors.newSingleThreadExecutor()` ek worker wala pool banata hai. `submit` ek `Callable<Integer>` leta hai—yahan ek anonymous class jo `21` return karti hai—aur ek `Future<Integer>` deta hai. `get()` `main` thread ko tab tak rokta hai jab tak worker value na de de, aur phir `21` print hota hai. `shutdown()` pool se kehta hai ki naye tasks mat lo aur bacha hua kaam khatam karke band ho jao; agar `shutdown()` bhool jao, to non-daemon worker chalta rahega aur program exit nahi karega.

Yeh wahi pool hai jiski baat multithreading chapter mein hui thi: wahan `call()` `main` par chala tha, jabki yahan pool ka worker `call()` chalata hai aur `main` sirf `get()` par rukta hai. Ek worker hone ka matlab hai ki tasks ek queue mein lag kar ek-ek karke chalte hain.

### Wahi order, deadlock nahi

Deadlock intezaar ki ek cycle hai: Thread A lock 1 pakde hai aur lock 2 maang raha hai, jabki Thread B lock 2 pakde hai aur lock 1 maang raha hai—isliye koi aage nahi badh paata. `SameOrder` is cycle se bachta hai kyunki dono threads `enter()` call karte hain, jo hamesha pehle `first` ko lock karta hai aur phir `second` ko. Doosra thread `first` par hi ruk jata hai, `second` ko pehle nahi pakadta. Dono `join()` ke baad `count()` `2` milta hai.

Ulte order wala deadlock yahan sirf samjhaya gaya hai, chalaya nahi gaya—kyunki deadlock hone par program kuch print nahi karta aur atak jata hai. Jab bhi do locks ki zaroorat ho, ek fixed order chuno, fields ke paas likho, aur lock objects ko `private final` rakho taaki bahar se koi unhe alag order mein lock na kar sake.

### Map jisme do threads put kar sakein

Bina bahar ke lock ke plain `HashMap` do threads ke `put` ke liye safe nahi hai—entry kho sakti hai ya purani implementations mein infinite loop bhi lag sakta hai. `ConcurrentHashMap` do threads ko alag-alag keys ek saath put karne deta hai. Yahan ek thread `"bus"` ko `40` aur doosra `"lab"` ko `20` put karta hai; dono ke `join()` ke baad `size()` `2` aur dono `get` ka sum `60` print hota hai. Map khud print nahi kiya gaya kyunki concurrent map kisi fixed iteration order ki guarantee nahi deta.

`() -> fee.put("bus", 40)` wale lambdas `Runnable` se match karte hain, aur `fee` effectively final hai kyunki `put` map ke andar data badalta hai, `fee` variable ko reassign nahi karta. Naye multi-threaded code mein hamesha `ConcurrentHashMap` use karo, purana `Hashtable` nahi.

### Explicit lock

`ReentrantLock` ek explicit lock object hai, `synchronized` wala intrinsic lock nahi. Ise `lock.lock()` se pakadte hain aur `finally` block ke andar `lock.unlock()` se chhodte hain, taaki `lock` aur `unlock` ke beech koi exception aane par bhi lock hamesha release ho jaaye. `LockOnce` mein `isHeldByCurrentThread()` `try` ke andar `true` aur `finally` ke baad `false` print karta hai.

Chhote blocks ya poore method ke liye `synchronized` simple rehta hai, jabki `ReentrantLock` tab kaam aata hai jab aapko `tryLock()`, interruptible wait, ya lock state check karne jaise controls chahiye hon.

| | synchronized | ReentrantLock | ConcurrentHashMap |
| --- | --- | --- | --- |
| Kya hai | Object ka intrinsic lock | Lock jise aap lock aur unlock karo | Concurrent puts ke liye map |
| Syntax | `synchronized (first)` | `lock.lock()` phir finally mein `unlock()` | `fee.put("bus", 40)` |
| Kab use karo | Chhota update, fixed order | Jab unlock finally mein dikhna chahiye | Do threads alag keys put karein |
| Speed ya memory | Extra object nahi | Ek lock object | Concurrent access ke liye bana |
| Common pitfall | Ulta lock order, deadlock | Throw path pe unlock bhoolna | Map print karke key order ki ummeed |

Kaun sa chunoon? Ek counter ho to `synchronized`. Do locks hon to har baar wahi order. Shared lookup jise doosri threads update karein, `ConcurrentHashMap`. Tasks hon to pool. Har kaam pe naya `Thread` nahi.

`Future.get` checked exceptions throw karta hai. `main` `throws Exception` likhta hai. Khali pool ka `get` rukta hai. Yeh task turant return karti hai.

## Example

Pool, shared count, shared map, aur lock jo chhoot jaaye. Lines guess karo.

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

`PoolCall` mein `get()` worker thread se `21` laata hai aur `shutdown()` program ko cleanly band hone deta hai. `SameOrder` mein dono threads pehle `first` aur phir `second` lock karti hain, isliye bina deadlock ke count `2` tak pahunchta hai. `ShareMap` ek saath do keys store karta hai (`40 + 20 = 60`), aur `LockOnce` lock pakde hone par `true` aur `finally` mein `unlock()` ke baad `false` print karta hai.

Khud try karo: jab dono threads pehle `first` aur phir `second` lock karti hain, to dono `join()` poore hone ke baad `count()` kya hoga?

:::answer
`2`. Har `enter()` `count` ko `1` badhata hai, aur kyunki dono threads ek hi order mein locks leti hain, ek thread deadlock mein phansne ke bajay `first` par intezaar karti hai. Dono threads par `join()` call karne se `main` dono updates poore hone ke baad hi print karta hai.
:::

## Common mistakes

- Pool maujood hone ke baad bhi har task ke liye naya `Thread` banana.
- Pool par `shutdown()` call karna bhoolna, jisse non-daemon worker JVM ko chalata rehta hai.
- Alag threads mein do locks ulte order mein lena, jisse deadlock ho sakta hai.
- Bina external locking ke ek shared `HashMap` par multiple threads se `put()` karna.
- `ConcurrentHashMap` ko seedha print karke kisi fixed key order ki ummeed rakhna.
- `unlock()` ko `finally` block ke bahar likhna, jisse `try` mein exception aane par lock release na ho.

## Summary

- **Thread pool.** `ExecutorService` `Callable` chalata hai, `get()` `21` return karta hai, aur `shutdown()` pool ko band karta hai.
- **Lock order.** Har thread mein pehle `first` aur phir `second` lock karne se deadlock nahi hota aur `count` `2` ho jata hai.
- **Deadlock se bachav.** Ulte order mein locks lene par intezaar ki cycle ban jati hai jisme koi thread aage nahi badh paata.
- **Concurrent map.** Do threads safely `ConcurrentHashMap` mein alag keys daalti hain, jisse `size()` `2` aur sum `60` milta hai.
- **Explicit lock.** `ReentrantLock` mein `lock()` ke saath `finally` mein `unlock()` likha jata hai, jisse pehle `true` aur baad mein `false` print hota hai.

Aage local `int` call ke saath rehta hai, object heap par rehta hai, aur `finalize` woh tool nahi hai jise aap call karein.

## Practice

1. Ek single-thread pool `21` return karne wala `Callable` submit karta hai, `get()` par intezaar karta hai, aur phir `shutdown()` call karta hai. Kya print hoga?

:::answer
`21`. Pool ka worker thread `call()` chalata hai aur `get()` woh `Integer` value `main` ko deta hai. `shutdown()` naye tasks lena band karta hai aur kaam khatam hone par JVM ko exit karne deta hai—jabki multithreading chapter mein `call()` seedha `main` par chala tha.
:::

2. Do threads ek `ConcurrentHashMap` mein `"bus"` (`40`) aur `"lab"` (`20`) put karti hain, aur `main` dono par `join()` karta hai. Print hone wala `size()` aur sum kya hoga?

:::answer
`2` aur `60`. Alag-alag keys ek saath safely insert hoti hain, aur `get()` se pehle dono threads par `join()` karne se pakka dono values mil jati hain. Map khud print nahi kiya gaya kyunki `ConcurrentHashMap` iteration order ki guarantee nahi deta, aur plain `HashMap` concurrent `put` ke liye safe nahi hai.
:::

## Interview Q&A

:::qa
ExecutorService naya Thread banane se kya behtar karta hai?
---
`ExecutorService` har task ke liye naya OS thread banane ke bajay worker threads ke pool ko reuse karta hai. `Executors.newSingleThreadExecutor()` mein `submit()` ek `Callable` lekar `Future` deta hai; `get()` result (`21`) aane tak block karta hai, aur `shutdown()` pool ko band karta hai taaki JVM exit ho sake. Har task par naya `Thread` banane se setup overhead badhta hai aur har thread ko manually `join()` karna padta hai.
:::

:::qa
Do locks deadlock kaise karte hain?
---
Deadlock tab hota hai jab threads intezaar ki ek cycle bana lein: Thread A lock 1 pakde ho aur lock 2 ka intezaar kare, jabki Thread B lock 2 pakde ho aur lock 1 ka intezaar kare—to dono mein se koi aage nahi badh paata. `SameOrder` ise rokta hai kyunki har thread pehle `first` aur phir `second` lock karta hai, isliye doosra thread `first` par intezaar karta hai aur count `2` tak pahunch jata hai.
:::

:::qa
HashMap ki jagah ConcurrentHashMap kyun use karein?
---
Bina external lock ke `HashMap` concurrent `put()` calls ke liye thread-safe nahi hai—ek saath likhne par entries kho sakti hain ya state corrupt ho sakti hai. `ConcurrentHashMap` concurrent access ke liye hi bana hai, jisse dono threads `"bus"` aur `"lab"` safely insert kar paati hain aur join ke baad `size()` `2` aur sum `60` milta hai. Purane `Hashtable` ke muqable (jo har method synchronize karta tha), `ConcurrentHashMap` behtar concurrency deta hai.
:::

:::qa
unlock() ko finally block mein rakhna kyun zaroori hai?
---
Har `lock()` ke saath har execution path par `unlock()` chalna zaroori hai, chahe exception hi kyun na aa jaaye. Kyunki `finally` block `try` ke normal complete hone aur exception throw karne dono cases mein chalta hai, wahan `unlock()` rakhne se lock pakka release hota hai—jaisa `LockOnce` mein `true` aur phir `false` print hone se dikhta hai. `finally` ke bina exception aane par lock hamesha ke liye atka reh jayega.
:::

:::qa
Tests ya examples mein ConcurrentHashMap ko seedha print kyun nahi karte?
---
`ConcurrentHashMap` apne `toString()` ya iteration mein keys ka koi fixed order promise nahi karta, isliye kisi fixed string output par assert karne se test flaky ho sakta hai. `size()` (`2`) aur known keys ke sum (`60`) ko check karne se bina iteration order par depend kiye sahi data verify ho jata hai.
:::
