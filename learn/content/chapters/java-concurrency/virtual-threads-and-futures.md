---
title: "Virtual threads aur CompletableFuture"
slug: virtual-threads-and-futures
section: java-concurrency
description: "Virtual thread blocking kaam ke liye sasta worker hai. CompletableFuture result ko agli calculation se jodta hai, aur join print se pehle wait karta hai."
tags: ["virtual-thread", "completable-future", "carrier"]
code: java
template: concept
---

## Why it matters

Platform thread ek operating-system thread ka wrapper hota hai, isliye har blocked request ke liye ek naya platform thread rakhna kaafi mehnga padta hai. Virtual thread bhi `java.lang.Thread` hi hai, lekin JVM use sirf kaam ke waqt ek carrier thread par mount karta hai. `CompletableFuture` doosra tool hai: jab async value aati hai to agla function chalta hai aur `join()` final result ka intezaar karta hai. Interviewer aksar Java 21 mein pinning aur `join()` bhoolne ke asar ke baare mein poochta hai. Asli job mein hazaaron requests database ke jawab ka intezaar karti hain, aur carrier threads un waits ke beech doosre kaam chala sakti hain.

## Definition

**Virtual thread** ek halka `Thread` hai jise JVM ek platform thread—jise **carrier** kehte hain—par tabhi chalata hai jab uske paas CPU ka kaam ho. Blocking I/O aane par virtual thread **unmount** ho jaata hai taaki carrier kisi aur virtual thread ko chala sake, aur I/O poora hone par wapas **mount** ho jaata hai. Java 21 mein `synchronized` block, native method, ya foreign function ke andar virtual thread apne carrier par **pin** ho jaata hai, yani us block ke khatam hone tak carrier ko nahi chhodta (program galat nahi hota, bas scalability rukti hai). Chhota example: virtual-thread executor par `isVirtual()` `true` deta hai, aur `40 + 60` ka `get()` `100` lautaata hai.

## How it works

### Carrier, unmount, aur pinning

`new Thread(...)` ek platform thread banata hai jo apne operating-system thread par chalta hai aur aksar shuru se hi lagbhag ek megabyte stack reserve kar leta hai. Iske ulta, virtual thread ka stack bahut chhota shuru hota hai aur zaroorat padne par badhta hai, isliye ek hi JVM mein laakhon blocked calls virtual threads par fit ho sakti hain. Lekin tight CPU loop par virtual threads ka koi faayda nahi hota kyunki wahan unmount karne ke liye koi blocking wait hai hi nahi—CPU-heavy kaam ke liye platform thread ya chhota pool behtar rehta hai.

`Executors.newVirtualThreadPerTaskExecutor()` har submitted task ke liye ek naya virtual thread banata hai. `VirtualScore` mein task ke andar `isVirtual()` `true` print hota hai (jabki `main` par wahi call `false` hoti), aur `future.get()` `100` ka wait karta hai taaki `100` hamesha `true` ke baad print ho. `try`-with-resources block band hote hi executor shut down hota hai aur saare tasks khatam hone ka wait karta hai.

Java 21 mein virtual thread `synchronized` block ya method, native method, ya foreign function ke andar apne carrier par pin ho jaata hai, jisse block khatam hone tak carrier unmount nahi ho paata. Chhota `synchronized` block theek hai, lekin uske andar lambi blocking I/O call rakhne se carrier atka rehta hai aur baaki virtual threads aage nahi badh paatin—isliye Java 21 mein lambi call ko `synchronized` se bahar rakho ya `ReentrantLock` use karo. Pinning memory visibility ya locking ke rules ko nahi badalta: happens-before, `join()`, aur `volatile` bilkul pehle ki tarah hi kaam karte hain.

### CompletableFuture chain hai

Bina executor diye `CompletableFuture.supplyAsync(...)` call karne par woh `ForkJoinPool.commonPool()` use karta hai, jiske threads daemon hote hain. Agar `main` unka kaam poora hone se pehle return ho jaye, to JVM turant exit kar sakti hai aur output gayab ho sakta hai. `NextScore` mein `supplyAsync(() -> 40)` `40` deta hai, `.thenApply(n -> n + 60)` use `100` banata hai, aur `.join()` `main` ko tab tak rokta hai jab tak `100` mil na jaye. Fail hone par `join()` unchecked `CompletionException` throw karta hai (jabki `Future.get()` checked `ExecutionException` deta hai), isliye `main` par `throws` likhna zaroori nahi hota.

Aap chaho to `supplyAsync` ko virtual-thread executor bhi de sakte ho, halanki yeh file default pool rakhti hai taaki dono concepts alag-alag saaf dikhein. Virtual thread `join()` ki jagah nahi leta aur `CompletableFuture` `synchronized` ki jagah nahi leta: ek blocking par carrier chhodne wala sasta thread hai, aur doosra async stages ko aapas mein jodne ka tarika.

| | Platform thread | Virtual thread |
| --- | --- | --- |
| Kya hai | Operating-system thread ka wrapper | Carrier pe mount hone wala `Thread` |
| Syntax | `new Thread` | `newVirtualThreadPerTaskExecutor` |
| Kab use karo | CPU pe lamba hisaab | Kai blocking calls |
| Speed ya memory | Bada stack aksar shuru se | Chhota stack, jo badhta hai |
| Common pitfall | Har blocked request pe ek thread | Java 21 mein `synchronized` ke andar lamba block |

Kaun sa chunoon? Blocking calls ki badi sankhya ho to virtual thread. CPU loop ho to platform thread ya chhota pool. Result ko agli calculation se jodna ho to `CompletableFuture`, aur print se pehle `join`.

## Example

Task virtual thread pe `isVirtual` print karti hai aur `100` return karti hai. `get` doosri line karta hai. Dono lines guess karo.

```java VirtualScore.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
public class VirtualScore {
    public static void main(String[] args) throws Exception {
        // the worker is a virtual thread, and get waits before the second print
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

`isVirtual` us thread pe `true` hai jise executor ne start kiya. Task `100` return karti hai. `get` uske baad print karta hai, isliye `100` `true` se pehle nahi aata. Close executor ka wait karta hai. Id print nahi hoti.

`supplyAsync` `40` deta hai. `thenApply` `60` jodta hai. `join` ke baad wali line guess karo.

```java NextScore.java run
import java.util.concurrent.CompletableFuture;
public class NextScore {
    public static void main(String[] args) {
        // join waits until 60 has been added, then main prints
        int score = CompletableFuture.supplyAsync(() -> 40)
            .thenApply(n -> n + 60)
            .join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

Common pool supplier aur function chalata hai. `join` `main` ko rokta hai. Print `100` hai, `40` nahi. `40` agli step ka input hai, line nahi. `join` hataoge to daemon pool `main` ke khatam hote hi process ko nahi rokta.

Khud try karo. `NextScore` se `join` hata do aur `System.out.println` ko chain ke bina chhod do. Line ka kya banta hai?

:::answer
`main` stage ke khatam hone ka wait nahi karta. Common-pool threads daemon hain, isliye process print se pehle exit kar sakta hai. `join` wahi wait hai jo `100` ko print se pehle pakka karta hai. Sample use rakhta hai.
:::

## Common mistakes

- CPU loop tez karne ke liye virtual threads use karna. Woh tab madad karte hain jab kaam block kare.
- Java 21 mein `synchronized` ke andar lambi blocking call chhodna. Carrier pin ho jata hai.
- Pinning ko galat jawab padhna. Program sahi reh sakta hai. Seemaa scalability pe hai.
- `join` ya `get` hata dena. Caller stage se race karta hai, aur daemon pool pehle exit kar sakta hai.
- Virtual thread ko happens-before ki chhutti samajhna. `join`, lock, aur `volatile` ab bhi lagu hain.

## Summary

- **Carrier.** Virtual thread platform thread pe mount hota hai aur blocking pe unmount ho sakta hai.
- **Pinning.** Java 21 mein `synchronized` aur native code carrier ko chipka dete hain. Lambi call wahan mat rakho.
- **VirtualScore.** `true` phir `100` print hota hai. `get` doosri line se pehle wait karta hai.
- **Chain.** `supplyAsync`, `thenApply`, aur `join` `100` dete hain. `join` wait hai.
- **Daemon pool.** Bina `join` ke `main` khatam ho sakta hai aur line gayab ho sakti hai.

Agla course NoSQL, Redis and Kafka hai. Wahan data is JVM ki heap se bahar, store aur log mein, jaata hai.

## Practice

1. `VirtualScore` pehli line `true` kyun hai, aur doosri `100` usse pehle kyun nahi aati?

:::answer
Task `isVirtual` us thread pe call karti hai jise virtual-thread executor ne start kiya. `main` pe yahi call `false` hoti. Task `40 + 60` return karti hai. `get` us return ka wait karta hai, isliye `100` `true` ke baad print hota hai. Close phir executor ka wait karta hai.
:::

2. `NextScore` `40` print kyun nahi karta?

:::answer
`40` supplier ka result hai. `thenApply` usme `60` jodta hai. `join` poori chain ka `100` deta hai, aur `main` wahi print karta hai. `40` beech ki value hai, line nahi. `join` hataoge to daemon pool print ka wait nahi karega.
:::

## Interview Q&A

:::qa
Virtual thread platform thread se kaise alag hai?
---
Platform thread ek operating-system thread wrap karta hai, aur uska stack aksar shuru se bada hota hai. Virtual thread `Thread` hi hai, par JVM use carrier pe mount karta hai. Blocking IO pe woh unmount ho sakta hai, taaki carrier doosra virtual thread chala sake. CPU loop pe unmount hone ko kuch hai hi nahi.
:::

:::qa
Java 21 mein pinning kya hai?
---
Virtual thread `synchronized` ke andar, native method mein, ya foreign function mein carrier pe chipak jata hai. Carrier unmount nahi kar sakta jab tak woh code khatam na ho. Program galat nahi hota. Lambi blocking call scalability rok sakti hai. Us call ko block se bahar rakho, ya Java 21 mein `ReentrantLock` use karo.
:::

:::qa
CompletableFuture mein join get se kaise alag hai?
---
Dono stage ka wait karte hain. `join` fail pe unchecked `CompletionException` throw karta hai. `get` checked `ExecutionException` throw karta hai. `NextScore` `join` karta hai, phir `100` print karta hai. `join` hataoge to common pool daemon hone ki wajah se process print se pehle exit kar sakta hai.
:::

:::qa
Virtual thread lock aur join ki jagah kyun nahi leta?
---
Yeh sasta worker hai, memory order ka naya rule nahi. `start` aur `join` ka happens-before wahi hai. `synchronized` aur `volatile` wahi hain. `CompletableFuture` result ko agli calculation se jodta hai. Dono tools ek doosre ko cancel nahi karte. Print us wait ke baad rakho jo value banata hai.
:::
