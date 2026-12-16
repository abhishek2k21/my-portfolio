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

Har request pe `new Thread` naya stack banata hai, aur bhoola hua non-daemon worker process ko upar rakhta hai. Pool workers ka maalik hai. Aap task submit karte ho, result `Future` se lete ho, aur pool ko shut down karte ho. Interviewer `shutdown` aur `shutdownNow` ka farak, aur `get` ki exception poochta hai. Asli job mein ek server kai requests ek chhoti worker list pe chalata hai, na ki har click pe naya thread.

## Definition

`ExecutorService` tasks ki queue hai aur un workers ka set hai jo queue chalati hai. English mein ise pool kehte hain. `submit` task ko queue mein rakhta hai aur `Future` lautata hai. `Future.get` caller ko tab tak rokta hai jab tak task ka result na aa jaye. `shutdown` naye task reject karta hai aur jo pehle se queue mein hain unhe khatam karne deta hai. Chhota example: `40 + 60` submit karo, `get` `100` dega, `finally` pool ko shut down karega.

## How it works

### Worker aapke haath mein nahi hota

`Executors.newSingleThreadExecutor()` ek worker banata hai. Woh thread daemon nahi hai. `main` return ke baad bhi woh process ko zinda rakh sakta hai, jab tak `shutdown` na ho. `PoolResult` `get` ke baad `finally` mein `shutdown` karta hai, chahe `get` throw kare. `shutdown` naye `submit` ko reject karta hai. Jo tasks pehle se submit ho chuke hain, woh chalte hain. `shutdownNow` chal rahe task ko interrupt karne ki koshish karta hai aur jo tasks start nahi hue unki list lautata hai. Yeh files `shutdown` use karti hain, `shutdownNow` nahi, kyunki dono tasks ko khatam hona hai. Bina `shutdown` wala hang yahan nahi chalta. Build us process ka intezaar karti rehti.

`newFixedThreadPool` kai workers banata hai. Do workers submission order ka promise nahi dete. Doosra task pehle worker pe chal sakta hai jab pehla task abhi busy ho. Isliye `first` phir `second` wali line ek worker se aati hai. Do workers wala program yahan nahi hai, kyunki uski print order har run pe wahi nahi rehti.

### Future result ka wait hai

`submit` ek `Callable` le sakta hai, jo value return kare. `PoolResult` ka task `40 + 60` return karta hai. `get` us `100` ka wait karta hai aur use `main` ko deta hai. Task exception throw kare to `get` `ExecutionException` throw karta hai, aur task ka exception `getCause()` mein hota hai. Sample throw nahi karta, isliye line seedha `100` hai. `get` task ko caller pe nahi chalata. Worker chalata hai. Caller sirf wait karta hai.

Side effect wale task ka result printed word hai. `PoolOrder` do prints submit karta hai, phir dono `Future` pe `get` karta hai. Ek worker pehla task poora karke hi doosra shuru karta hai. Pehli line `first` hai, doosri `second`. `get` is order ko banata nahi. Ek worker ki queue banati hai. `get` `main` ko tab tak rokta hai jab tak woh print ho chuki na ho, aur `shutdown` uske baad worker ko jaane deta hai. Timeout wala wait yahan nahi hai. Output clock pe tikta nahi.

`Runnable` wala `submit` bhi `Future` deta hai. Uska `get` `null` return karta hai, kyunki koi value nahi bani. Sample us `null` ko print nahi karta. Woh `get` sirf wait ke liye hai.

### start se pehle wali baat yahan bhi hai

`submit` se pehle caller ne jo likha, task use dekh sakti hai. Task ki likhai `get` ke return se pehle happen-before hoti hai. Yeh `join` wala hi order hai, jab `Thread` object aapke paas na ho. Shared field ko `get` se pehle padhna wahi race hai jo `join` se pehle padhna tha. `PoolResult` shared field use nahi karta. Result return value hai, aur `get` use laata hai.

Pool `Thread` ki jagah nahi leti jahan ek hi chhota kaam ho aur aap `join` khud karte ho. Pool tab hai jab tasks kai hon aur workers reuse hone chahiye. Har task pe naya `Thread` stack bar-bar banata hai. Ek worker kai tasks ek ke baad ek chalata hai.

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
