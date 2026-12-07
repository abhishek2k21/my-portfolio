---
title: "Atomics"
slug: atomics
section: java-concurrency
description: "50 aur 50 ka addAndGet 100 print karta hai. compareAndSet jo 0 expect kare, value 100 hone ke baad fail hota hai."
tags: ["atomic","compare-and-set","volatile"]
code: java
---

## Why it matters

Ek add ke ird-gird lock sahi hai aur kabhi us hardware step se bhaari hota hai jo aapko chahiye tha. AtomicInteger.addAndGet read, add, aur write ko ek atomic update banata hai. Do threads use call kar sakte hain aur counter 100 pe khatam hota hai, aapke code mein synchronized block ke bina. volatile padosi hai jise log isse confuse karte hain. volatile write usi variable ke baad ke volatile read se pehle happen-before hota hai, isliye flag value publish kar sakta hai. volatile compound increment ko atomic nahi banata. volatile plates++ phir bhi update kho sakta hai. compareAndSet woh tool hai jab nayi value purani pe depend kare aur aapko pata chalna chahiye ki kisi aur ne use badal diya.

## Definition

AtomicInteger ek int rakhta hai aur use compare-and-set se update karta hai. addAndGet(50) JDK ke andar tab tak loop karta hai jab tak woh dekhi hui value ko us value plus 50 se replace na kar de. Agar do threads dono 0 dekhein, sirf ek swap safal hota hai. Doosra 50 dekhta hai aur 100 swap karta hai. AtomicAdds dono threads ko join karta hai aur 100 print karta hai. compareAndSet(expect, update) true tabhi return karta hai jab current value expect ke barabar ho, aur tab woh update store karta hai. CasPlates 0 se shuru hota hai. Pehli call 0 expect karti hai aur 100 store karti hai, isliye true print hota hai. Doosri call phir 0 expect karti hai, value 100 hai, isliye false print hota hai aur value 100 rehti hai. Failed compareAndSet likhta nahi. Do alag atomic fields ek atomic kahani nahi hain. price update karke phir quantity update karna beech mein dikh sakta hai. volatile ek read ya ek write ke liye hai. Woh us write ko baad ke read tak publish karta hai. Woh addAndGet ka badal nahi hai.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Do threads ek AtomicInteger pe addAndGet(50) call karte hain. main unhe join karta hai aur value print karta hai.

```java AtomicAdds.java run
// The build checks this run.
import java.util.concurrent.atomic.AtomicInteger;
public class AtomicAdds {
    public static void main(String[] args) throws Exception {
        AtomicInteger plates = new AtomicInteger(0);
        Thread a = new Thread(() -> plates.addAndGet(50));
        Thread b = new Thread(() -> plates.addAndGet(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates.get());
    }
}
```

**Expected output**

```output
100
```

compareAndSet(0, 100) safal hota hai. compareAndSet(0, 50) fail hota hai kyunki value pehle se 100 hai.

```java CasPlates.java run
// The build checks this run.
import java.util.concurrent.atomic.AtomicInteger;
public class CasPlates {
    public static void main(String[] args) {
        AtomicInteger plates = new AtomicInteger(0);
        System.out.println(plates.compareAndSet(0, 100));
        System.out.println(plates.compareAndSet(0, 50));
        System.out.println(plates.get());
    }
}
```

**Expected output**

```output
true
false
100
```

AtomicAdds threads ko kisi bhi order mein schedule kar sakta hai. Atomic update ki wajah se print us order pe depend nahi karta. Ek add 0 ko 50 karta hai. Doosra 50 ko 100 karta hai. join print ko itna late karta hai ki dono dikhein. CasPlates jaan kar single-threaded hai. true ka matlab expect match hua. false ka matlab kisi ne, yahan pichhli line ne, 0 pehle hi badal diya. Teesri line 100 hai, 50 nahi, kyunki failed call ne 50 store nahi kiya. Retry chahiye to nayi value padho aur compareAndSet phir call karo. File failure dikhati hai, use loop mein chhupati nahi.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

Adds: shuru 0, pehla safal addAndGet 50 store karta hai, doosra 100 store karta hai, print 100. Compare-and-set: 0 expect karo aur 100 store karo, true print karo. Phir 0 expect karo, 100 dekho, false print karo. Value print karo, jo ab bhi 100 hai.

## Common mistakes

- volatile++ use karke use atomic kehna. Increment phir bhi read aur write hai.
- false compareAndSet ko ignore karna. Value badal chuki hai, aur aapka update nahi laga.
- Do AtomicInteger update karke us pair ko ek atomic action kehna.
- addAndGet ke baad join chhod dena aur caller se bahut jaldi print karna.

## Summary

- addAndGet int ko ek atomic step mein replace karta hai. 50 ke do adds 100 print karte hain.
- Jab dono threads ne wahi purani value dekhi, sirf ek compare-and-set jeetta hai.
- compareAndSet false return karta hai aur likhta nahi jab expect purana ho.
- volatile ek write ko baad ke read ke saath order karta hai. Woh ++ ko atomic nahi banata.
- Do atomic fields phir bhi do updates hain. Reader sirf pehla dekh sakta hai.

## Practice

1. AtomicAdds kya print karta hai?

:::answer
100. Har addAndGet(50) lagta hai, aur main dono joins ke baad print karta hai.
:::

2. CasPlates ki teen lines kya hain?

:::answer
true, false, aur 100. Pehla expect 0 se milta hai. 0 ka doosra expect 100 se nahi milta, isliye 50 store nahi hota.
:::

3. volatile plates++ phir bhi race kyun hai?

:::answer
volatile ka rule ek read ya ek write cover karta hai. ++ padhta hai, jodta hai, aur likhta hai. Doosra thread read aur write ke beech aa sakta hai.
:::

## Interview Q&A

:::qa
addAndGet kya karta hai agar do threads same value dekhein?
---
Ek compare-and-set safal hota hai. Doosra retry karta hai, nayi value dekhta hai, aur usme 50 jodta hai. Sample 50 ki jagah 100 pe khatam hota hai.
:::

:::qa
false compareAndSet ka matlab kya hai?
---
Current value expected value nahi thi, isliye method ne update store nahi kiya. CasPlates int ko 100 pe chhodta hai.
:::

:::qa
volatile kya guarantee karta hai?
---
volatile variable ka write usi variable ke har baad ke read se pehle happen-before hota hai. Woh read aur baad ke write ko ek atomic update nahi banata.
:::

:::qa
Kya do atomic updates alag dikh sakte hain?
---
Haan. Har AtomicInteger apne aap mein atomic hai. Reader naya price aur purani quantity dekh sakta hai agar aapne unhe do calls se likha.
:::

:::qa
AtomicAdds join kyun karta hai?
---
Atomic update hisaab ko safe banata hai. join print ko dono updates ke baad karta hai. Bina join caller 0 ya 50 print kar sakta tha.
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
