---
title: "ExecutorService"
slug: executor-service
section: java-concurrency
description: "Pool task leta hai. Future.get result ka wait karta hai. shutdown worker ko process ke saath khatam hone deta hai."
tags: ["executor", "future", "shutdown"]
code: java
template: concept
---

## Why it matters

Har request par `new Thread` banane se har baar naya stack allocate hota hai, aur agar koi non-daemon worker band karna bhool jaao to woh JVM process ko chalu rakhta hai. Thread pool workers ko khud manage aur reuse karta hai: aap task submit karte ho, `Future` se result lete ho, aur kaam khatam hone par pool ko shut down kar dete ho. Interviewer aksar `shutdown()` aur `shutdownNow()` ka farak, aur `get()` mein aane wali exception ke baare mein poochta hai. Asli job mein ek server har click par naya thread banane ke bajaye ek chhoti worker pool par hazaaron requests chalata hai.

## Definition

`ExecutorService` tasks ki ek queue aur un workers ka set hai jo us queue se tasks utha kar chalate hain—English mein ise **thread pool** kehte hain. `submit()` task ko queue mein daal kar ek `Future` deta hai, aur `Future.get()` caller ko tab tak rokta hai jab tak task ka result na aa jaye. `shutdown()` naye tasks lena band karta hai aur pehle se queue mein pade tasks ko poora hone deta hai. Chhota example: `40 + 60` submit karo, `get()` `100` lautaata hai, aur `finally` pool ko shut down kar deta hai.

## How it works

### Worker aapke haath mein nahi hota

`Executors.newSingleThreadExecutor()` ek single non-daemon worker thread banata hai. Kyunki woh daemon nahi hai, `main` return hone ke baad bhi woh JVM ko zinda rakhta hai jab tak `shutdown()` call na ho. `PoolResult` `get()` ke baad `finally` mein `shutdown()` call karta hai taaki `get()` throw kare tab bhi pool band ho jaye. `shutdown()` aage ke `submit()` reject karta hai lekin pehle se submitted tasks ko poora hone deta hai; iske ulta, `shutdownNow()` chal rahe task ko interrupt karne ki koshish karta hai aur jo tasks shuru nahi hue unki list lautaata hai. Yeh examples `shutdown()` use karte hain kyunki yahan har submitted task ko poora hona hai.

`newFixedThreadPool` kai workers banata hai, jahan submission order ki guarantee nahi hoti: doosra task kisi free worker par chal sakta hai jabki pehla task abhi busy ho. Isi liye `PoolOrder` single-thread executor use karta hai taaki har run par `first` pehle aur `second` baad mein print ho.

### Future result ka wait hai

`submit()` ek `Callable` le sakta hai jo koi value return kare—`PoolResult` mein task `40 + 60` return karta hai aur `get()` `100` aane tak wait karke use `main` ko deta hai. Agar task ke andar exception aaye, to `get()` use `ExecutionException` mein wrap karke throw karta hai jiska asli cause `getCause()` se milta hai. Dhyan rahe ki `get()` task ko caller par nahi chalata; task pool ka worker hi chalata hai, aur caller sirf result ka wait karta hai.

Side-effect wale task ka result uska printed output hota hai. `PoolOrder` do prints submit karta hai aur phir dono `Future` par `get()` call karta hai. Ek akela worker pehla task return hone ke baad hi doosra shuru karta hai, isliye pehle `first` aur phir `second` print hota hai—yeh order queue banati hai, jabki `get()` `main` ko prints poore hone tak rokta hai aur `shutdown()` worker ko exit hone deta hai. Yahan timeout wala wait nahi hai taaki output clock par depend na kare.

`Runnable` ko `submit()` karne par bhi ek `Future` milta hai, jiska `get()` kaam poora hone par `null` deta hai kyunki `Runnable` koi value return nahi karta. `PoolOrder` us `null` ko ignore karta hai aur `get()` ko sirf wait karne ke liye use karta hai.

### start se pehle wali baat yahan bhi hai

`submit()` se pehle caller ne jo kuch likha hai woh task ko dikhta hai, aur task ki likhai `get()` return hone se pehle happen-before hoti hai—bilkul `join()` jaisa memory-visibility order, bas bina `Thread` object pakde. `get()` se pehle kisi shared field ko padhna wahi race hai jo `join()` se pehle padhne mein thi; `PoolResult` shared field ke bajaye seedha return value `get()` se laata hai.

Pool `Thread` ki jagah tab nahi leta jab sirf ek chhota kaam ho jise aap khud `join()` kar sako. Pool tab kaam aata hai jab tasks kai hon aur aap har baar naya stack banane ke bajaye workers ko reuse karna chahte ho.

| | new Thread | ExecutorService |
| --- | --- | --- |
| Kya hai | Ek task, ek worker, aap join karte ho | Queue aur workers, aap submit karte ho |
| Syntax | `start` aur `join` | `submit`, `get`, `shutdown` |
| Kab use karo | Ek worker, uska object aapke paas ho | Kai tasks, workers reuse hon |
| Speed ya memory | Har start pe naya stack | Workers queue pe tike rehte hain |
| Common pitfall | Non-daemon ko chhod dena | `shutdown` bhoolna, process ruk jana |

Kaun sa chunoon? Kai tasks ek chhoti worker list pe hon to pool, `get`, phir `shutdown`. Ek hi thread jise aap khud `join` karte ho, seedha `Thread` theek hai.

## Example

`submit` calculation deta hai. `get` result ka wait karta hai. `shutdown` `finally` mein hai. Line guess karo.

```java PoolResult.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class PoolResult {
    public static void main(String[] args) throws Exception {
        // get waits for 100, and shutdown lets the worker exit
        ExecutorService pool = Executors.newSingleThreadExecutor();
        try {
            Future<Integer> future = pool.submit(() -> 40 + 60);
            System.out.println(future.get());
        } finally {
            pool.shutdown();
        }
    }
}
```

**Expected output**

```output
100
```

Worker `100` nikalta hai. `get` woh number `main` ko deta hai. Print uske baad hai. `finally` pool shut down karta hai, isliye non-daemon worker process ko pakad kar nahi baithta. `get` hata do to `main` ke paas `100` hai hi nahi.

Ek worker queue ko submission order mein chalata hai. Dono lines guess karo.

```java PoolOrder.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class PoolOrder {
    public static void main(String[] args) throws Exception {
        // one worker runs the queued tasks in submission order
        ExecutorService pool = Executors.newSingleThreadExecutor();
        try {
            Future<?> first = pool.submit(() -> System.out.println("first"));
            Future<?> second = pool.submit(() -> System.out.println("second"));
            first.get();
            second.get();
        } finally {
            pool.shutdown();
        }
    }
}
```

**Expected output**

```output
first
second
```

Pehla task `first` print karke return hota hai. Uske baad hi wahi worker `second` chalata hai. Do workers yeh order nahi dete. Dono `get` `main` ko tab tak rokte hain jab tak prints ho chuke hon. `shutdown` worker ko exit karne deta hai.

Khud try karo. `PoolResult` mein `shutdown` hata do aur `main` return ho jaye. Process turant kyun nahi rukta?

:::answer
Single-thread pool ka worker daemon nahi hai. Bina `shutdown` ke woh thread process ko zinda rakhta hai, chahe `main` return ho chuka ho. `shutdown` naye task rokta hai aur worker ko kaam ke baad exit karne deta hai. Sample `finally` mein isi liye `shutdown` rakhta hai.
:::

## Common mistakes

- Non-daemon pool pe `shutdown` bhoolna. Process `main` ke baad bhi rukta nahi.
- `shutdownNow` tab call karna jab queued tasks ko ab bhi chalna ho.
- Do workers se submission order ki lines expect karna. Woh order ek worker deta hai.
- Task ki exception ko `get` ke `ExecutionException` ke bina dhundhna. Cause andar hota hai.
- `get` se pehle shared field padhna jo task likhti hai. `get` hi woh wait hai.

## Summary

- **Pool.** `ExecutorService` tasks ki queue rakhta hai aur workers reuse karta hai.
- **get.** `Future.get` result ka wait karta hai. `PoolResult` `100` print karta hai.
- **Ek worker.** Single-thread pool pehle `first` chalata hai, phir `second`.
- **shutdown.** Naye task rukte hain, purane khatam hote hain, aur worker exit kar sakta hai.
- **shutdownNow.** Woh interrupt karta hai aur na chale tasks lautata hai. Yeh samples use nahi karte.

Agla chapter Concurrent collections hai. Wahan `ConcurrentHashMap` ek key ka merge atomic rakhta hai.

## Practice

1. `PoolResult` `100` kahan se print karta hai, aur `shutdown` kis block mein hai?

:::answer
Task `40 + 60` return karta hai. `get` us result ka wait karta hai aur `100` `main` ko deta hai. `shutdown` `finally` mein hai, isliye `get` throw kare tab bhi pool band hota hai. Worker daemon nahi hai, isliye `shutdown` process ko rukne deta hai.
:::

2. `PoolOrder` `second` ko `first` se pehle kyun nahi chhap sakta?

:::answer
Pool mein ek worker hai. Woh queue ko submission order mein chalata hai. Doosra task tab start hota hai jab pehla return ho chuka ho, aur pehli print us return se pehle hai. Do workers yeh promise nahi dete. Dono `get` `main` ko prints ke baad aage badhne dete hain.
:::

## Interview Q&A

:::qa
ExecutorService new Thread se alag kya karta hai?
---
`new Thread` har task ke liye naya stack banata hai, aur aap `join` karte ho. Pool workers reuse karta hai aur task queue mein rakhta hai. `submit` `Future` deta hai. `get` result ka wait hai. Kaam khatam hone pe `shutdown` worker ko exit karne deta hai.
:::

:::qa
shutdown aur shutdownNow mein kya farak hai?
---
`shutdown` naye task reject karta hai aur jo submit ho chuke hain unhe chalata hai. `shutdownNow` chal rahe task ko interrupt karne ki koshish karta hai aur jo start nahi hue unhe list mein lautata hai. Yeh samples `shutdown` use karte hain, kyunki `first` aur `second` dono ko khatam hona hai.
:::

:::qa
Future.get exception ko kaise dikhata hai?
---
Task throw kare to `get` `ExecutionException` throw karta hai. Task wali exception `getCause()` mein hoti hai. `get` task ko caller pe nahi chalata. Worker chalata hai, caller wait karta hai. `PoolResult` throw nahi karta, isliye line `100` hai.
:::

:::qa
Single-thread pool order kyun deta hai?
---
Ek worker ek waqt pe ek task chalata hai, jis order mein `submit` hua. Doosra task pehle ke return se pehle start nahi hota. `PoolOrder` isliye `first` phir `second` print karta hai. Do workers wala pool yeh order nahi deta. Sample wahi ek worker rakhta hai.
:::
