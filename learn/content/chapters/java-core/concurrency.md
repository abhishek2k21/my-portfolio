---
title: Concurrency
slug: concurrency
section: java-core
description: ExecutorService, AtomicInteger, and how lock order avoids deadlock.
tags: [executor, atomic, deadlock]
---

## Why it matters

Multithreading wale chapter mein aapne ek `Thread` banayi aur `join` se uska wait kiya. Concurrency usi idea ko roz ke backend kaam ke shape mein laati hai. Har chhoti request pe naya thread banana mehnga padta hai. Ek shared counter ko do log ek saath badhaenge to ek count gayab ho sakta hai. Do locks ulta order mein loge to program hamesha ke liye ruk sakta hai.

Is chapter mein teen sawal hain. `ExecutorService` ek pool ko kaise chalata hai, aur `Future` result ko kaise pakadta hai? `AtomicInteger` increment ko ek safe step kaise banata hai? Do locks ka order deadlock ko kaise banata hai, aur ek shared order use kaise todta hai?

Programs chhote hain, aur dono khatam hote hain. Output neeche likha hai. Deadlock ko main ek kahani se samjhaunga: do dost, do pen. Woh scene yahan program bankar nahi chalega, kyunki woh scene kabhi return nahi karta. Is page ka code print karke band hota hai. Pehle khud socho, phir output se match karo.

## Definition

ExecutorService threads ka pool hai. Aap kaam submit karte ho aur har task ke liye new Thread nahi call karte. AtomicInteger bina khoi update ke increment karta hai. Lock ek block ki hifazat karta hai. Do locks ulta order mein deadlock kar sakte hain: har thread ek pakde aur doosre ka wait kare. shutdown pool se naya kaam lena band karwata hai.

## Example

Brute force har task ke liye thread banata hai aur int share karta hai. Better step pool plus atomic counter hai. Optimal lock order ek order hai, likha hua, har jagah use. Ek thread ka pool submit seekhne ke liye kaafi hai. Bada pool call nahi badalta. Deadlock lambi wait se theek nahi hota. Woh tab theek hota hai jab locks do orders mein na liye jayein.

#### 1.1 ExecutorService

`ExecutorService` ek interface hai. `Executors` ek helper class hai jo aam pools banati hai. Aap apna code interface pe likhte ho. Kal ko pool ka size badlega, to `submit` wali line same reh sakti hai. Yeh chhoti aadat badi service mein kaam aati hai, kyunki thread policy ek jagah rehti hai aur business code doosri jagah.

Neeche wali task ek lambda hai jo `21` return karti hai. Lambda pehle ke chapter ka topic hai. Yahan sirf itna dekhna hai: woh chhota function aapke `main` thread pe nahi chalta. Woh pool ke worker pe chalta hai. `main` sirf task deta hai aur result maangta hai.

#### 1.2 Future and shutdown

Order yaad rakho: pehle `submit`, phir `get`, phir `shutdown`. Result le lo, uske baad pool ko band karo. `shutdownNow` alag hai. Woh chalu kaam ko interrupt karne ki koshish karta hai. Is file mein soft `shutdown` hai, taaki task apna `21` de sake aur program khatam ho.

```java PoolDemo.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class PoolDemo {
    public static void main(String[] args) throws Exception {
        // One worker runs the task. get waits, then the pool can stop.
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Future<Integer> later = pool.submit(() -> 21);
        System.out.println(later.get());
        pool.shutdown();
    }
}
```

**Expected output**

```output
21
```

#### 2.1 incrementAndGet

Do threads hain. Har ek loop `500` baar `incrementAndGet` karta hai. `500 + 500` milkar `1000` hai. `join` dono threads pe hai, isliye `println` tab chalta hai jab dono loops khatam ho chuke hain. Bina `join` ke aap beech ka number dekh sakte ho, kyunki `main` jaldi print kar dega. Wait ke bina measurement jhoot bolti hai.

Yahan `ExecutorService` nahi hai. Hum seedha `Thread` banate hain, kyunki sawal pool ka nahi hai. Sawal shared counter ka hai. Pool kaam baantta hai. Atomic number baanta hua kaam ek jagah safe rakhta hai. Dono tools ek saath real server mein milte hain, lekin seekhte waqt unhe alag dekhna saaf rehta hai.

```java AtomicDemo.java run
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicDemo {
    public static void main(String[] args) throws Exception {
        // Two threads each add 500. The total must stay 1000.
        AtomicInteger count = new AtomicInteger();
        Thread first = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

**Expected output**

```output
1000
```

#### 3.1 Two locks in opposite order

Is page pe main woh program nahi likh raha. Woh program finish nahi karta, aur yahan har running file ka output fixed hai aur program band hota hai. Aap circle kahani se dekho. Neeche ka sketch sirf padhne ke liye hai. Use copy karke chalana nahi hai, kyunki opposite order wahi phansa hua scene hai.

```text
pehla dost:  lock(blue) phir lock(red)
doosra dost: lock(red)  phir lock(blue)
```

Dono lines akeli dekho to sahi lagti hain. Har dost sochta hai: pehle jo pen paas hai, use utha lo. Saath mein yeh do lines ek circle hain. Blue wala red ka wait kare, red wala blue ka wait kare. Koi aage nahi badhta. Deadlock ka dar asal mein order ka dar hai, pen ka nahi.

#### 3.2 One shared order

```text
dono dost: lock(blue) phir lock(red)
```

Account transfer mein yahi rule kaam aata hai. Hamesha chhote id wale account ko pehle lock karo, bade id ko baad mein. Dono threads same order maante hain. Opposite order wala circle banta hi nahi. Team mein yeh rule likha hona chahiye, varna har developer apna "pehla jo mile" order laga dega aur kabhi kabhi server atak jayega.

> Yaad rakho: deadlock wait ka circle hai. Circle tab banta hai jab do threads do locks ko ulta order mein maangte hain. Ek likha hua order, dono threads pe, circle tod deta hai. Jo program is page pe chalta hai, woh print karke khatam hota hai.

## Dry run

PoolDemo 21 print karta hai. Ek worker ne submitted task chalaya, aur 21 woh number hai jo task ne nikala. Submitted body padho aur khud jodo. AtomicDemo 1000 print karta hai. Do tasks ne ek atomic counter mein joda aur koi update nahi khoya. Agar counter plain int hota bina atomic aur bina lock, 1000 ummeed hoti, result nahi.

## Common mistakes

- Har request ke andar new Thread. Pool isliye hai taaki aap yeh band karo.
- shutdown bhoolna, jis se JVM non-daemon pool threads pe khada rahe.
- Do methods mein do locks ka ulta order.
- AtomicInteger ke saath side pe plain field padhna aur sirf ek ko update karna.

## Summary

- **1. A pool of threads.** Har customer ke liye naya cook hire karna mehnga hai, aur hire karte waqt customer wait karta hai.
- **2. Atomics.** Machine pe yeh teen step hain: purana number padho, usme ek jodo, naya number wapas likho.
- **3. Locks and deadlock.** Lock ka matlab hai: ek waqt pe ek hi thread us hisse ke andar hai.
- deadlock wait ka circle hai. Circle tab banta hai jab do threads do locks ko ulta order mein maangte hain. Ek likha hua order, dono threads pe, circle tod deta hai. Jo program is page pe chalta hai, woh print karke khatam hota hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `ExecutorService` ek naya `Thread` har task pe banane se kaise alag hai?

:::answer
**Jawab:** `ExecutorService` workers ka set hai aur tasks ki queue. Har task pe naya `Thread` operating-system thread banata hai, ek kaam karta hai, aur us thread ko chhod deta hai. Pool worker ko rakhta hai aur agla task use de deta hai.

```java PoolVsThreadAnswer.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class PoolVsThreadAnswer {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(1);
        String[] names = new String[2];
        pool.submit(() -> names[0] = Thread.currentThread().getName()).get();
        pool.submit(() -> names[1] = Thread.currentThread().getName()).get();
        // One pooled worker runs both tasks, so the thread name matches
        System.out.println(names[0].equals(names[1]));
        System.out.println("tasks:2");
        pool.shutdown();
    }
}
```

```output
true
tasks:2
```
:::

2. `Future.get` kya wait karta hai, aur `shutdown` bhoolne pe process kyun zinda reh sakta hai?

:::answer
**Jawab:** `Future.get` tab tak wait karta hai jab tak task khatam na ho, phir value deta hai. Task fail ho to throw karta hai. `shutdown` bhoolne pe process zinda reh sakta hai, kyunki pool ka worker non-daemon user thread hota hai.

```java FutureShutdownAnswer.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class FutureShutdownAnswer {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Future<Integer> later = pool.submit(() -> 21);
        // get blocks until the task returns. shutdown lets the pool threads exit.
        System.out.println(later.get());
        pool.shutdown();
        System.out.println(pool.isShutdown());
    }
}
```

```output
21
true
```
:::

3. `count++` machine pe teen step kaise ban jaata hai?

:::answer
**Jawab:** `count++` machine pe teen step hai: purana number padho, ek jodo, result wapas likho. Source mein ek step dikhta hai. Do threads dono read khatam kar sakte hain usse pehle ki koi write khatam kare, aur dono wahi agla number likh denge.

```java ThreeStepIncAnswer.java run
public class ThreeStepIncAnswer {
    public static void main(String[] args) {
        int count = 10;
        int read = count;
        int sum = read + 1;
        count = sum;
        System.out.println(read);
        System.out.println(sum);
        System.out.println(count);
        int shared = 10;
        int aRead = shared;
        int bRead = shared;
        shared = bRead + 1;
        // Two threads that both read 10 both write 11
        System.out.println(shared);
    }
}
```

```output
10
11
11
11
```
:::

## Interview Q&A

:::qa
ExecutorService aur manually new Thread mein farak kya hai?
---
`new Thread` har task ke liye naya thread maangta hai. Banate waqt cost lagti hai, aur bahut threads machine ko thaka dete hain. `ExecutorService` pehle se kuch workers rakhta hai aur tasks ki queue rakhta hai. Worker task khatam karke wapas line pe aa jaata hai.
:::

:::qa
Future.get aur shutdown ka sahi order kya hai?
---
`submit` receipt deta hai. `get` us receipt pe tab tak rukta hai jab tak task result na de de. Result haath mein aa jaaye, uske baad `shutdown` pool ko nayi task lene se mana karta hai aur andar ke kaam ko khatam hone deta hai.
:::

:::qa
AtomicInteger ordinary int se safe kaise hai?
---
Ordinary `count++` padho, jodo, likho. Do threads ek hi purana number padh sakte hain aur dono ek hi naya number likh sakte hain. Ek increment gayab ho jaata hai. Program crash nahi karta, total chhota reh jaata hai. `incrementAndGet` un teen steps ko ek atomic step bana deta hai. Doosra thread beech ka adhoora update nahi dekhta.
:::

:::qa
volatile aur atomic mein kaam ka farak kya hai?
---
`volatile` visibility deta hai. Ek thread jo likhe, doosra thread latest value padhe, purani cache nahi. Yeh ek flag ke liye kaafi hota hai, jahan ek writer hai aur baaki readers hain. `volatile` increment ko atomic nahi banata. Padho aur likho ke beech doosra thread ghus sakta hai. Counter ke liye `AtomicInteger` chahiye.
:::

:::qa
Deadlock hota kya hai, do pen wali kahani se?
---
Do dost hain aur do pen, blue aur red. Dono ko dono pen chahiye. Pehla blue utha ke red ka wait karta hai. Doosra red utha ke blue ka wait karta hai. Dono ke haath ruk jaate hain. Koi pen wapas nahi rakhta. Yahi wait ka circle deadlock hai. Threads mein blue aur red do locks hain.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Executors](https://docs.oracle.com/javase/tutorial/essential/concurrency/executors.html)
2. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
3. [Atomic variables](https://docs.oracle.com/javase/tutorial/essential/concurrency/atomic.html)
4. [Locks](https://docs.oracle.com/javase/tutorial/essential/concurrency/newlocks.html)
5. [Concurrency](https://docs.oracle.com/javase/tutorial/essential/concurrency/index.html)
6. [Thread pools](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Executors.html)
