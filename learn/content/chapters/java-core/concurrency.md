---
title: Concurrency basics
slug: concurrency
section: java-core
description: Single-thread pool Callable chalata hai aur uski value return karta hai. Jo do threads ek hi order mein lock lein, dono khatam hoti hain. ConcurrentHashMap do puts rakhta hai.
tags: [executor, lock, concurrenthashmap]
template: concept
---

## Why it matters

Har slip ke liye `new Thread` scale nahi karta, aur do locks ulta order mein liye jaayein to intezaar hamesha ka ho sakta hai. Pool worker ko dobara use karta hai. Wahi lock order dono threads ko khatam karne deta hai. `ConcurrentHashMap` do threads se alag keys ke puts leta hai. Interviewer `ExecutorService` chahta hai, deadlock ko cycle kyun chahiye, aur plain `HashMap` shared board ke liye galat kyun hai. Asli job mein: ek worker 21 ki fee nikalta hai, do gates shared count badhate hain, aur bus aur lab ki fees ek map mein baithti hain.

## Definition

`ExecutorService` woh tasks chalata hai jo aap submit karte ho. `Callable` ka `submit` `Future` return karta hai. `get` value ka intezaar karta hai. `ConcurrentHashMap` aisa map hai jo concurrent puts ke liye bana hai. Do objects pe `synchronized` tab safe hai jab har thread unhe ek hi order mein le. `ReentrantLock` explicit lock hai jise aap lock aur unlock karte ho.

Mess ki khidki pe ek clerk socho. Aap slip dete ho aur number ka intezaar karte ho. Do log cash box aur stamp ulta order mein pakdein to har ek ek cheez pakde doosri ka intezaar kare. "Pehle box, phir stamp" pe razi hona matlab dono khatam karein.

Chhota example: ek-thread pool aisa callable submit karta hai jo 21 return kare. Print 21 hai. Phir pool band hota hai.

## How it works

### Pool aur future

`Executors.newSingleThreadExecutor()` ek worker wala pool banata hai. `submit` `Callable<Integer>` leta hai. Anonymous class `call` se 21 return karti hai. `get` main thread ko tab tak rokta hai jab tak value na ho. Print 21 hai. `shutdown` pool se kehta hai ki aur tasks mat lo aur jo hai use khatam karo. `shutdown` bhoolne se non-daemon worker chalta rehta hai, aur chhota program exit nahi kar pata. Yeh sample pool ko end se pehle band karta hai. `shutdown` ka matlab "task ko maar do" nahi hai. Task `get` se pehle hi mil chuki hai.

Yeh woh pool hai jis ki taraf multithreading chapter ne ishara kiya. Wahan `call` main pe chala. Yahan pool ka worker `call` chalata hai, aur main sirf `get` pe rukta hai. Ek worker ka matlab tasks queue hoti. Yeh program ek task submit karta hai.

### Wahi order, deadlock nahi

Deadlock intezaar ka cycle hai. Thread A lock 1 pakde hai aur lock 2 chahti hai. Thread B lock 2 pakde hai aur lock 1 chahti hai. Koi aage nahi badhta. Sample woh cycle nahi banata. Dono threads `enter` call karti hain, aur `enter` hamesha pehle `first` pe synchronize karta hai, phir `second` pe. Doosri thread `first` ka intezaar karti hai, `second` pakad kar ulta intezaar karne ki jagah. Dono join ke baad `count()` 2 hai.

Ulta order yahan samjhaya gaya hai aur chalaaya nahi gaya. Jo program deadlock kare woh print nahi karta, aur build tab tak rukti jab tak use maara na jaaye. Do locks chahiye to ek order chuno aur har method mein wahi use karo. Fields ke paas use likh do.

`synchronized (first)` block form hai. Method khud synchronized nahi hai. Lock objects private final fields hain, isliye bahar se koi caller unhe alag order mein lock nahi kar sakta. Order ko imaan daar rakhne ka yahi aam tareeka hai.

### Map jisme do threads put kar saken

`HashMap` do threads ke `put` ke liye safe nahi hai jab bahar koi lock na ho. Map entry kho sakta hai, ya purani implementation mein loop kar sakta hai. `ConcurrentHashMap` alag keys ke concurrent puts allow karta hai. Yeh program do threads pe `bus` ko 40 aur `lab` ko 20 put karta hai, dono ko join karta hai, phir `size` aur dono get ka sum print karta hai. Lines 2 aur 60 hain. Map khud print nahi hota. Concurrent map iteration order ka woh vaada nahi karta jise test mein jam karo.

Lambdas `() -> fee.put("bus", 40)` `Runnable` se milte hain. Map variable effectively final hai. Puts map badalte hain. Woh `fee` ko dubara assign nahi karte.

`Hashtable` purana synchronized map hai. Naya code `ConcurrentHashMap` use karta hai. Maps chapter ne dono ka naam liya aur asli use yahan chhoda.

### Explicit lock

`ReentrantLock` lock object hai, `synchronized` ka intrinsic lock nahi. `lock` use leta hai. `unlock` `finally` mein hona chahiye, kyunki `lock` aur `unlock` ke beech throw hone pe bhi use chhodna hai. Sample lock karta hai, print karta hai ki current thread use pakde hai (`true`), `finally` mein unlock karta hai, aur phir print karta hai (`false`). `isHeldByCurrentThread` race pe depend nahi karta. Ek thread, doosra locker nahi.

`synchronized` chhota hai jab lock poori method ho. `ReentrantLock` woh hai jise aap try kar sako, interrupt kar sako, ya dekh sako. Yeh chapter lock aur woh unlock dikhata hai jo khatam hota hai. Yeh `tryLock` ka timing nahi dikhata.

| | synchronized | ReentrantLock | ConcurrentHashMap |
| --- | --- | --- | --- |
| Kya hai | Object ka intrinsic lock | Lock jise aap lock aur unlock karo | Concurrent puts ke liye map |
| Syntax | `synchronized (first)` | `lock.lock()` phir finally mein `unlock()` | `fee.put("bus", 40)` |
| Kab use karo | Chhota update, fixed order | Jab unlock finally mein dikhna chahiye | Do threads alag keys put karein |
| Speed ya memory | Extra object nahi | Ek lock object | Concurrent access ke liye bana |
| Common pitfall | Ulta lock order, deadlock | Throw path pe unlock bhoolna | Map print karke key order ki ummeed |

Kaun sa chunoon? Ek counter, `synchronized`. Do locks, har baar wahi order. Shared lookup jise doosri threads update karein, `ConcurrentHashMap`. Tasks hon to pool, har slip pe naya `Thread` nahi.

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

`get` worker se 21 return karta hai, aur `shutdown` program ko khatam hone deta hai. Dono threads pehle `first` lock karti hain phir `second`, isliye count 2 tak pahunchta hai. Map do keys rakhta hai. 40 + 20 = 60. Lock pakde hone pe true print karta hai aur `unlock` ke baad false. Deadlock woh kahani hai jisme ek thread order ulta kar de. Yeh woh program nahi hai jo yeh chapter chalata hai.

Khud try karo. Dono threads `first` phir `second` lock karti hain. Dono join ke baad `count()` kya hai?

:::answer
2. Har enter ek jodta hai, aur shared order ka matlab hai ek thread intezaar kare, doosra lock pakadne ki jagah. Ulta order deadlock kar sakta hai aur yahan nahi chalta. join print ko dono adds ke baad karta hai.
:::

## Common mistakes

- Pool maujood ho to bhi har task pe naya `Thread`.
- `shutdown` bhoolna, isliye worker process ko zinda rakhe.
- Do objects ko ulta order mein lock karke us deadlock ko chalana.
- Do threads se shared `HashMap` pe `put`.
- `ConcurrentHashMap` print karke key order ki ummeed.
- `unlock` `finally` ke bahar, jo try throw kare to skip ho jaaye.

## Summary

- **Pool.** Ek worker callable chalata hai. `get` 21 return karta hai. Phir `shutdown`.
- **Order.** Dono threads pehle `first`, phir `second` leti hain. Count 2 hai.
- **Deadlock.** Ulta order intezaar ka cycle hai. Yeh chapter use nahi chalata.
- **Map.** Do puts, phir size 2 aur sum 60. Map print nahi hota.
- **Lock.** `lock`, kaam, `finally` mein `unlock`. Held true hai, phir false.

Aage local int kahan rehta hai, aur `finalize` woh tool kyun nahi jise aap call karo.

## Practice

1. Single-thread pool aisa callable submit karta hai jo 21 return kare, `get` rukta hai, phir `shutdown`. Kya print hota hai?

:::answer
21. Worker call chalata hai, aur get woh Integer main ko deta hai. shutdown naye tasks mana karta hai aur process ko exit karne deta hai. shutdown ke bina non-daemon worker program ko zinda rakh sakta hai. Multithreading chapter ne call main pe kiya. Is chapter ka call pool thread pe chalta hai.
:::

2. Do threads ek `ConcurrentHashMap` mein `bus` 40 aur `lab` 20 put karti hain, phir dono join. Size aur dono get ka sum kya hai?

:::answer
2 aur 60. Alag keys takrati nahi. get dono join ke baad values deta hai, isliye koi get apne put se pehle nahi chalta. Map print nahi hota, kyunki iteration order contract nahi hai. Plain HashMap galat type hai jab do threads put call karein.
:::

## Interview Q&A

:::qa
ExecutorService new Thread se kya jodta hai?
---
Pool workers ko dobara use karta hai. newSingleThreadExecutor ke paas ek worker hai. submit Callable leta hai aur Future return karta hai. get value ka intezaar karta hai, yahan 21. shutdown pool se kehta hai ki naya kaam mat lo taaki process exit kar sake. Har slip pe Thread banana setup pe zyada kharch karta hai aur har thread ko join karna aapka kaam bana deta hai. Pool woh tool hai jab kaam result wala task ho.
:::

:::qa
Do locks deadlock kaise karte hain?
---
Deadlock cycle hai. Ek thread pehla lock pakde hai aur doosre ka intezaar karti hai. Doosri doosra lock pakde hai aur pehle ka intezaar karti hai. Koi inner block mein nahi ghus sakti. SameOrder woh shape mana karta hai: dono threads pehle first pe synchronize karti hain, phir second pe. Doosri thread outer lock pe rukti hai. Dono join ke baad count 2 hai. Ulta program nahi chalta, kyunki woh khatam nahi hota aur build ko output ki line nahi milti.
:::

:::qa
HashMap ki jagah ConcurrentHashMap kyun?
---
HashMap bina bahar ke lock ke concurrent puts allow nahi karta. Do threads entry kho sakti hain. ConcurrentHashMap us kaam ke liye bana hai. Yeh program do alag keys put karta hai aur join ke baad size 2 aur sum 60 print karta hai. Map print nahi hota. Hashtable purana map hai jo har call synchronize karta hai. Naye shared maps ConcurrentHashMap use karte hain. Single-threaded lookup HashMap reh sakta hai.
:::

:::qa
unlock finally mein kyun hai?
---
lock ka pair unlock se hona chahiye har path pe, throw pe bhi. finally try ke baad chalta hai, chahe try return kare ya throw. Sample lock pakadta hai, true print karta hai, unlock karta hai, aur false print karta hai. Try ke baad unlock, bina finally ke, try throw kare to skip ho jata hai, aur baad wala har locker rukta hai. synchronized block se bahar aate hi apna lock chhod deta hai, isliye block form ko unlock line nahi chahiye.
:::

:::qa
Concurrent map print kyun nahi?
---
ConcurrentHashMap apne toString mein keys ka order ka vaada nahi karta. Jo test {bus=40, lab=20} expect kare woh flake karega. Dono puts ke baad size 2 hai, aur dono get ka sum 60 hai. Woh do numbers order pe depend nahi karte. Yahi rule maps chapter mein HashMap pe laga. Jo keys aap jaante ho, unhe nikalo.
:::
