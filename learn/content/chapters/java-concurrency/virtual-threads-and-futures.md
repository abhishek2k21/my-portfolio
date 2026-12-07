---
title: "Virtual threads aur CompletableFuture"
slug: virtual-threads-and-futures
section: java-concurrency
description: "Virtual thread true print karta hai aur 100 return karta hai. Future 40 aur 60 jodta hai, aur join 100 print karta hai."
tags: ["virtual-thread","completable-future","carrier"]
code: java
---

## Why it matters

Platform thread operating-system thread ka wrapper hai. Aap blocked request ke liye unmein se ek afford nahi kar sakte. Virtual thread phir bhi java.lang.Thread hai, jise JVM carrier platform thread pe schedule karta hai. Blocking IO virtual thread ko unmount kar sakta hai taaki carrier kuch aur chalaye. Yahi wajah hai unhe waits ke liye use karne ki, tight CPU loop ke liye nahi. CompletableFuture alag tool hai. Woh pipeline hai: value aati hai, function chalta hai, join wait karta hai. join bhoolne se kuch useful print nahi hota aur caller stage se race karta hai. Yeh aakhri chapter dono tools chalata hai, phir un sawalon ke jawab deta hai jo pehle chapters ne khole.

## Definition

Java 21 ka virtual-thread page kehta hai ki platform thread apne OS thread pe chalta hai, aur virtual thread carrier platform thread pe mount hota hai. Kuch code ke baad virtual thread unmount ho sakta hai, aam taur pe blocking IO pe, aur carrier free ho jata hai. Java 21 mein virtual thread apne carrier pe pin hota hai jab woh synchronized ke andar chale, ya native method mein, ya foreign function mein. Pinning program ko galat nahi banata. Woh yeh seema laga sakta hai ki kitne virtual threads aage badhein, kyunki carrier unmount nahi kar sakta. synchronized ke andar lambi blocking call woh case hai jise chhota karo ya ReentrantLock pe le jao, jo us tarah pin nahi karta. VirtualPlate newVirtualThreadPerTaskExecutor use karta hai. Task Thread.currentThread().isVirtual() print karta hai, jo true hai, aur 100 return karta hai. future.get 100 print karta hai. try-with-resources close call karta hai, jo executor ko shut down karta hai aur wait karta hai. CompletableFuture.supplyAsync bina executor ke common pool use karta hai. thenApply 40 leta hai aur 100 return karta hai. join wait karta hai aur CompletionException throw karta hai, jo unchecked hai, agar stage fail ho. get checked ExecutionException throw karta hai. Sample join karta hai, isliye print addition ke baad hai. supplyAsync ko virtual-thread executor dena allowed hai. Yeh file default pool use karti hai taaki do ideas do programs mein rahein.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Task virtual thread pe chalta hai, true print karta hai, aur 100 return karta hai. get woh 100 print karta hai. close executor ka wait karta hai.

```java VirtualPlate.java run
// The build checks this run.
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class VirtualPlate {
    public static void main(String[] args) throws Exception {
        try (ExecutorService exec = Executors.newVirtualThreadPerTaskExecutor()) {
            Future<Integer> future = exec.submit(() -> {
                System.out.println(Thread.currentThread().isVirtual());
                return 40 + 60;
            });
            System.out.println(future.get());
        }
    }
}
```

**Expected output**

```output
true
100
```

supplyAsync 40 return karta hai. thenApply 60 jodta hai. join wait karta hai aur print 100 hai.

```java NextPlate.java run
// The build checks this run.
import java.util.concurrent.CompletableFuture;
public class NextPlate {
    public static void main(String[] args) {
        int plates = CompletableFuture.supplyAsync(() -> 40)
            .thenApply(n -> n + 60)
            .join();
        System.out.println(plates);
    }
}
```

**Expected output**

```output
100
```

VirtualPlate ka task main pe true print nahi kar sakta. isVirtual tabhi true hai jab executor ne worker start kiya ho. main pe get us return ka wait karta hai, isliye doosri line 100 hai aur woh true se pehle nahi aa sakti. close phir executor ke terminate hone ka wait karta hai. NextPlate mein printed true nahi hai. Common pool supplier aur function chalata hai, join main ko rokta hai, aur main 100 print karta hai. Agar join hata do, main function chalne se pehle method khatam kar sakta hai, aur process bina line ke exit kar sakta hai, kyunki common-pool threads daemon hain. Sample join rakhta hai. Virtual thread happens-before ki jagah nahi leta. start, join, unlock, aur volatile ka matlab wahi hai jo pehle chapters ne kaha. Pinning lock ko cancel nahi karta. Woh sirf pin ki lambai tak carrier ko virtual thread ke neeche chipkaata hai.



## Dry run

Virtual task: carrier lambda chalata hai, isVirtual true print karta hai, lambda 100 return karta hai, get 100 print karta hai, close return hota hai. Future: supplier 40 return karta hai, thenApply 60 jodta hai, join 100 return karta hai, main 100 print karta hai. Koi file 40 print nahi karti. 40 agle step ka input hai, line nahi.

## Common mistakes

- CPU loop tez karne ke liye virtual threads use karna. Woh tab madad karte hain jab kaam block kare.
- Virtual thread pe synchronized ke andar lamba block chhodna. Java 21 mein woh carrier ko pin karta hai.
- Pinning ko galat jawab padhna. Page kehta hai program phir bhi sahi ho sakta hai.
- join ya get hata dena. Caller phir stage se race karta hai, aur daemon pool pehle exit kar sakta hai.

## Summary

- Platform thread OS thread ko wrap karta hai. Virtual thread carrier pe mount hota hai.
- Java 21 virtual thread ko synchronized ke andar aur native code mein pin karta hai. Pinning scalability ki seema hai.
- VirtualPlate true aur phir 100 print karta hai. close executor ko shut down karta hai aur wait karta hai.
- supplyAsync, thenApply, aur join 100 print karte hain. join wait karta hai. Bina uske caller stage se race karta hai.
- Virtual threads join, locks, ya volatile ki jagah nahi lete. Woh rules ab bhi hain.

## Practice

1. VirtualPlate kya print karta hai, aur pehli line true kyun hai?

:::answer
true, phir 100. Task isVirtual us thread pe call karta hai jise virtual-thread executor ne start kiya. get return hua 100 print karta hai.
:::

2. NextPlate kya print karta hai, aur kaun si call wait karti hai?

:::answer
100. join wait karta hai jab tak thenApply 40 mein 60 na jod de. 40 apni output line nahi hai.
:::

3. Kya pinning locked program ko galat banati hai?

:::answer
Nahi. Java 21 ka page kehta hai pinning application ko incorrect nahi banati. Woh carrier ko doosra virtual thread chalane se rok sakti hai jab tak pin khatam na ho.
:::

## Interview Q&A

:::qa
Platform thread kya hai?
---
Platform thread java.lang.Thread hai jo operating-system thread ka patla wrapper hai. Woh Java code us OS thread pe chalata hai.
:::

:::qa
Virtual thread kya hai?
---
Virtual thread bhi java.lang.Thread hai. JVM use carrier platform thread pe mount karta hai aur unmount kar sakta hai, aam taur pe jab woh IO pe block kare.
:::

:::qa
Java 21 virtual thread ko kab pin karta hai?
---
Woh virtual thread ko carrier pe pin karta hai jab woh synchronized block ya method ke andar ho, aur jab native method ya foreign function ke andar ho. Pinning program ko galat nahi banata.
:::

:::qa
VirtualPlate kya print karta hai?
---
Task true print karta hai kyunki us worker pe isVirtual true hai. get phir 100 print karta hai, jo 40 plus 60 hai.
:::

:::qa
ExecutorService pe close kya karta hai?
---
try-with-resources close call karta hai. close executor ko shut down karta hai aur submitted tasks ka wait karta hai. Sample block khatam hone se pehle get bhi call karta hai.
:::

:::qa
CompletableFuture.join kis ka wait karta hai?
---
Woh stage ke complete hone ka wait karta hai aur value return karta hai. NextPlate ka stage 40 hai, phir 60 juda, isliye join ka caller 100 print karta hai.
:::

:::qa
join Future.get se kaise alag hai?
---
join unchecked CompletionException throw karta hai agar stage fail ho. get checked ExecutionException throw karta hai. Dono wait karte hain.
:::

:::qa
Future sample join kyun call karta hai?
---
Bina join caller aage badh sakta hai jab stage abhi chal raha ho. Common-pool threads daemon hain, isliye process print se pehle exit kar sakta hai.
:::

:::qa
Kya virtual thread lock ki jagah hai?
---
Nahi. Mutual exclusion aur happens-before ab bhi synchronized, ReentrantLock, volatile, aur join se aate hain. Virtual thread scheduler ka choice hai.
:::

:::qa
static field kahan rehta hai?
---
Process ke har thread ke shared heap pe, virtual threads ke saath bhi. Local phir bhi us thread ke stack pe rehta hai jo woh method chala raha hai.
:::

:::qa
start woh kya karta hai jo run nahi karta?
---
start task ko naye thread pe schedule karta hai. run task ko caller pe call karta hai. StartVersusRun isliye pehle task main aur phir task Thread-0 print karta hai.
:::

:::qa
Lost update ne 50 kyun print kiya?
---
Dono reads ne 0 pakda, isliye dono writes ne 50 store kiya. Doosre write ne pehle ko replace kiya. Poore add ke ird-gird lock woh hai jo LockedAdds ko 100 print karwata hai.
:::

:::qa
wait ki condition loop kyun hai?
---
wait bina notify ke return ho sakta hai. Loop flag ko phir test karta hai. Flag us notify ko bhi bachata hai jo wait se pehle ho chuka ho, warna woh lost rehta.
:::

:::qa
false compareAndSet ka matlab kya hai?
---
Value expected value nahi thi, isliye update store nahi hua. CasPlates false print karta hai aur int ko 100 pe chhodta hai.
:::

:::qa
Pool ko shut down kyun karna hai?
---
newSingleThreadExecutor non-daemon worker use karta hai. shutdown submitted kaam khatam karne deta hai aur phir process ko exit. Bhoolne se JVM zinda reh sakta hai.
:::

:::qa
putIfAbsent null aur phir 100 kyun print karta hai?
---
Pehli call 100 store karti hai aur null return karti hai kyunki key absent thi. Doosri call 100 dhoondhti hai aur use return karti hai, isliye 50 store nahi hota.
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
