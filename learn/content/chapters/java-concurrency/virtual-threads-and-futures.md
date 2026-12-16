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

Platform thread operating-system thread ka wrapper hai. Har blocked request ke liye ek aisa thread mehnga padta hai. Virtual thread phir bhi `java.lang.Thread` hai, aur JVM use carrier pe mount karta hai. `CompletableFuture` doosra tool hai: value aati hai, function chalta hai, `join` wait karta hai. Interviewer pinning aur `join` bhoolne ka sawal karta hai. Asli job mein kai requests database ka jawab so kar maangti hain, aur carrier unke beech doosra kaam chala sakta hai.

## Definition

Virtual thread ek `Thread` hai jise JVM ek platform thread pe chhoti chhoti der ke liye chalata hai. Us platform thread ko carrier kehte hain. Blocking IO pe virtual thread unmount ho sakta hai, taaki carrier koi aur virtual thread chala sake. English mein yahi mount aur unmount hai. Java 21 mein `synchronized` ke andar, native method mein, ya foreign function mein yeh thread carrier pe pin ho jata hai. Pinning program ko galat nahi banata. Woh carrier ko us block ki lambai tak rok deta hai. Chhota example: virtual-thread executor pe `isVirtual()` `true` hai, aur `40 + 60` ka `get` `100` deta hai.

## How it works

### Carrier, unmount, aur pinning

`new Thread` platform thread banata hai. Woh apne operating-system thread pe chalta hai. Uska stack aksar shuru se kareeb ek megabyte reserve karta hai, chahe method abhi gehra na ho. Virtual thread ka stack chhota shuru hota hai aur zarurat pe badhta hai. Isliye blocked calls ki badi ginti virtual threads pe fit hoti hai. Tight CPU loop pe yeh sasta stack madad nahi karta, kyunki unmount hone ko koi wait hai hi nahi. Wahan platform thread ya chhota pool theek hai.

`Executors.newVirtualThreadPerTaskExecutor()` har task pe naya virtual thread deta hai. `VirtualScore` uspe `isVirtual()` print karta hai. Woh `true` tabhi hai jab task us executor ke worker pe chale. `main` pe yahi call `false` hoti. Sample naam ya id print nahi karta. `get` return ka wait karta hai, isliye `100` `true` ke baad aata hai. `try` ke close pe executor shut down hota hai aur tasks ke khatam hone ka wait karta hai. Bina us wait ke print race ho sakti thi. Yahan `get` pehle, close baad mein.

Java 21 virtual thread ko `synchronized` block ya method ke andar pin karta hai. Native method aur foreign function bhi pin karte hain. Pin ka matlab carrier unmount nahi kar sakta jab tak woh block khatam na ho. Chhota `synchronized` theek hai. Lambi blocking call uske andar carrier ko pakad kar baithti hai, aur doosre virtual threads us carrier pe aage nahi badhte. Lambi call ko block se bahar rakho, ya `ReentrantLock` use karo. Java 21 mein `ReentrantLock` is tarah pin nahi karta. Pinning lock ka rule nahi mitaata. Happens-before, `join`, aur `volatile` wahi rehte hain jo pehle chapters ne kahe.

### CompletableFuture chain hai

`CompletableFuture.supplyAsync` bina executor ke `ForkJoinPool.commonPool()` use karta hai. Woh threads daemon hain. `main` return ho jaye to process unka kaam khatam hue bina exit kar sakta hai. `NextScore` pehle `join` karta hai, phir print. `join` stage ka wait hai. Stage fail ho to `join` `CompletionException` throw karta hai, jo unchecked hai. `get` checked `ExecutionException` throw karta hai. Sample `join` isliye rakhta hai taaki `main` pe `throws` na likhna pade, aur print addition ke baad ho.

`supplyAsync` `40` return karta hai. `thenApply` woh number lekar `60` jodta hai. `join` `100` deta hai. `main` wahi `100` print karta hai. `join` hata do to `main` function chalne se pehle method khatam kar sakta hai, aur daemon pool process ko rokta nahi. Line gayab ho sakti hai. Sample woh race nahi chalata.

`supplyAsync` ko virtual-thread executor dena allowed hai. Yeh file default pool rakhti hai, taaki do ideas do programs mein rahein. Virtual thread `join` ki jagah nahi leta. Future `synchronized` ki jagah nahi leta. Dono tools wait ke do roop hain: ek sasta thread jo block hone pe carrier chhodta hai, aur ek stage jo agli calculation ko result se jodta hai.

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
