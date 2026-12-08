---
title: "ExecutorService"
slug: executor-service
section: java-concurrency
description: "Single-thread pool tasks ko order mein chalata hai. shutdown process ko khatam hone deta hai. Future.get 100 return karta hai."
tags: ["executor","future","shutdown"]
code: java
---

## Why it matters

Har request ke liye new Thread ek worker banata hai jise aapko join karna hota hai, aur bhoola hua thread process ko upar rakh sakta hai. Pool workers ka maalik hai. Aap task submit karte ho. Aap pool ko shut down karte ho jab aur tasks accept nahi hone chahiye. Future us result ka handle hai jo abhi ready nahi. get caller pe wait karta hai. Woh task caller pe nahi chalata. Single-thread pool order bhi deta hai: tasks ek samay pe ek chalte hain, jis order mein submit hue. Isliye PoolOrder tasks mein lock ke bina pehle first aur phir second print kar sakta hai.

## Definition

Executors.newSingleThreadExecutor() ek worker thread wala pool banata hai. Woh thread daemon nahi hai. Agar aap pool ko shut down na karo, process main return ke baad bhi zinda reh sakta hai. PoolResult finally block mein shutdown call karta hai taaki task ke baad worker exit kar sake. shutdown naye tasks ko reject karta hai aur jo tasks pehle se submit ho chuke hain unhe chalata hai. shutdownNow chal rahe tasks ko interrupt karne ki koshish karta hai aur jo tasks start nahi hue unhe chhod deta hai. Yeh files shutdown use karti hain, shutdownNow nahi, kyunki tasks khatam hone chahiye. submit Future return karta hai. Future.get result ka wait karta hai aur use return karta hai. Agar task throw kare, get ExecutionException throw karta hai, aur task ka exception cause hota hai. PoolResult ka task 40 + 60 return karta hai, isliye get 100 print karta hai. PoolOrder do prints submit karta hai aur phir shutdown, phir awaitTermination. Single worker pehla task poora karke doosra chalata hai, isliye output pehle first hai, phir second. awaitTermination yahan do second ke andar true return karta hai. File late tab print karti hai jab woh na kare.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

submit Future return karta hai. get 40 + 60 ka wait karta hai. shutdown finally mein chalta hai.

```java PoolResult.java run
// The build checks this run.
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class PoolResult {
    public static void main(String[] args) throws Exception {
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

Ek worker queue ko submission order mein chalata hai, isliye lines pehle first hain aur phir second.

```java PoolOrder.java run
// The build checks this run.
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
public class PoolOrder {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        pool.submit(() -> System.out.println("first"));
        pool.submit(() -> System.out.println("second"));
        pool.shutdown();
        if (!pool.awaitTermination(2, TimeUnit.SECONDS)) {
            System.out.println("late");
        }
    }
}
```

**Expected output**

```output
first
second
```

PoolResult ka caller addition submit karta hai aur phir get mein block hota hai. Worker 100 nikalta hai. get woh 100 main ko return karta hai, jo use print karta hai. finally block phir pool shut down karta hai. Agar get na ho, main kuch useful print nahi kar pata aur, shutdown ke bina, worker thread process ko chala sakta hai. PoolOrder ko Future nahi chahiye kyunki result printed word hai. Submission order queue ka order hai. Single thread second ko tab tak nahi chala sakta jab tak first return na ho. Do threads ka pool woh promise nahi deta. awaitTermination woh wait hai jo join ki jagah hai jab worker Thread aapke haath mein na ho.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

Result: 40 + 60 submit karo, get 100 return karta hai, 100 print karo, shutdown. Order: pehle first queue karo, phir second, ek worker first print karta hai, phir second, shutdown, awaitTermination return hota hai. Teesri line nahi hai jab tak wait do second se aage na badhe, aur yeh task aisa nahi karta.

## Common mistakes

- Non-daemon threads ke pool pe shutdown bhoolna. Process upar reh sakta hai.
- shutdownNow call karna jab queued tasks ko chalna ab bhi chahiye.
- Do pool threads se submission order mein print expect karna. Woh order ek worker deta hai.
- get ki ExecutionException ko ignore karna. Task fail hua, aur cause uske andar hai.

## Summary

- Pool worker threads ka maalik hai. Aap new Thread ki jagah tasks submit karte ho.
- shutdown naya kaam reject karta hai aur jo pehle se submit hai use khatam karta hai.
- Future.get wait karta hai aur value return karta hai, ya ExecutionException throw karta hai.
- Ek worker tasks ko submission order mein chalata hai. PoolOrder pehle first, phir second print karta hai.
- awaitTermination pool ka wait karta hai. Yahi join hai jab Thread aapke haath mein na ho.

## Practice

1. PoolResult kya print karta hai, aur kaun si call number return karti hai?

:::answer
Woh 100 print karta hai. future.get() 40 + 60 return karta hai. shutdown finally mein hai taaki worker exit kar sake.
:::

2. PoolOrder second se pehle first kyun print karta hai?

:::answer
Pool mein ek thread hai. Woh pehla submitted task khatam karta hai, phir doosra shuru karta hai.
:::

3. shutdown kya refuse karta hai?

:::answer
Naye tasks. Jo tasks pehle se submit hain woh chalte hain. shutdownNow woh call hai jo kaam rokne ki koshish karti hai.
:::

## Interview Q&A

:::qa
Pool JVM ko zinda kyun rakh sakta hai?
---
newSingleThreadExecutor ka worker daemon nahi hai. shutdown, ya executor pe close, woh hai jo worker ko khatam hone deta hai aur process ko exit.
:::

:::qa
shutdown aur shutdownNow mein kya farak hai?
---
shutdown naye tasks lena band karta hai aur jo queue mein hain unhe chalata hai. shutdownNow chal rahe tasks ko interrupt karne ki koshish bhi karta hai aur jo start nahi hue unhe chhod deta hai.
:::

:::qa
Task kahan chalta hai, aur get kahan?
---
Task pool thread pe chalta hai. get caller pe chalta hai aur sirf wait karta hai. get ke caller ke andar print task wala thread nahi hai.
:::

:::qa
awaitTermination kis ka wait karta hai?
---
Woh tab tak wait karta hai jab tak shutdown ke baad maujood tasks khatam na hon, ya timeout na ho. PoolOrder do second use karta hai, aur yeh do prints uske andar khatam hote hain.
:::

:::qa
Task exception kaise dikhta hai?
---
Future.get ExecutionException throw karta hai. getCause call karo taaki woh exception dikhe jo task ne throw kiya. Jo Future aap kabhi na padho woh failure chhupa sakta hai.
:::

## Problems

Ab yeh padho. Yeh Java 21 ke pages hain: Thread, wait, happens-before, locks, atomics, pools, concurrent maps, aur virtual threads.

1. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
2. [Object.wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
3. [Happens-before](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
4. [ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)
5. [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
6. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
7. [ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html)
8. [Virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)
