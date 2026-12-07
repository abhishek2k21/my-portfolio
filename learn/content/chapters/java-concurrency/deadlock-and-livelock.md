---
title: "Deadlock aur livelock"
slug: deadlock-and-livelock
section: java-concurrency
description: "Ek lock order dono adds ko 100 pe khatam karta hai. Polite step-aside tab tak progress nahi jab tak koi yield karna na roke."
tags: ["deadlock","livelock","lock-order"]
code: java
---

## Why it matters

Deadlock do log hain ek darwaze mein, har ek woh side pakde hai jo doosra chahta hai, har ek wait kar raha hai. Thread A lock first hold karta hai aur lock second ka wait karta hai. Thread B lock second hold karta hai aur lock first ka wait karta hai. Koi call return nahi hoti. Kisi bhi thread pe join return nahi hota, aur build time out ho jati. Ilaaj woh lock order hai jo aap chuno aur har thread maane. SameLockOrder dono threads pe pehle first, phir second lock karta hai, aur 100 print karta hai. Livelock alag hai. Threads park nahi hote. Har ek isliye aside hota rehta hai kyunki doosra aside hua. Woh time jalate hain aur plate serve nahi hoti. PoliteOnce ek thread ki picture hai: ek aside, phir rukna, phir served. Asli livelock mein rukna tabhi hai jab aap use jod do.

## Definition

Deadlock waits ka cycle hai. Har thread woh lock hold karta hai jo agla thread chahta hai, aur koi unlock nahi kar sakta kyunki har ek us call ke andar atka hai jo agla lock chahta hai. JDK un do objects ka order nahi banata jo aapne create kiye. Aap banate ho. Ek total order, jaise hamesha second se pehle first lock karo, cycle todta hai kyunki koi baad wala lock hold karke pehle wale ka wait nahi karta. SameLockOrder woh order dono threads mein use karta hai. Adds dono monitors ke andar hain, phir dono threads join hote hain, aur print 100 hai. File woh thread start nahi karti jo first se pehle second lock kare. Woh program deadlock hota, aur khatam nahi hota. Livelock woh progress hai jo aati nahi. Threads runnable hain. Har ek doosre ke jawab mein peeche hata hai, isliye shared step hota hi nahi. PoliteOnce ek aside record karta hai aur phir yield hata deta hai. Print aside 1 hai, phir served. Starvation teesri kahani hai: ek thread runnable rehta hai, ya waiting, aur doosre threads lock pehle lete rehte hain. Yeh chapter starvation schedule nahi chalata.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Dono threads pehle first aur phir second lock karte hain, 50 jodte hain, aur main 100 print karta hai. Ulta order execute nahi hota.

```java SameLockOrder.java run
// The build checks this run.
public class SameLockOrder {
    static final Object first = new Object();
    static final Object second = new Object();
    static int plates = 0;
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates);
    }
    static void add(int n) {
        synchronized (first) {
            synchronized (second) {
                plates += n;
            }
        }
    }
}
```

**Expected output**

```output
100
```

Dono taraf step aside karte. Picture ek aside ginti hai, phir yield rok kar served print karti hai.

```java PoliteOnce.java run
// The build checks this run.
public class PoliteOnce {
    public static void main(String[] args) {
        boolean aYields = true;
        boolean bYields = true;
        int asides = 0;
        if (aYields && bYields) {
            asides += 1;
            aYields = false;
        }
        System.out.println("aside " + asides);
        System.out.println("served");
    }
}
```

**Expected output**

```output
aside 1
served
```

Naam first aur second chuno aur har method mein doosra order mana karo. Thread A aur thread B dono pehle first mein jate hain, phir second, 50 jodte hain, aur first se pehle second chhodte hain. Nested unlock synchronized blocks ka ant hai. main dono joins ke baad 100 dekhta hai. Agar ek thread unhe ulta nest kare, woh thread second hold kar sakta hai jab doosra first hold kare, aur dono joins wahi baithe rehte. PoliteOnce do threads nahi hai. Woh kahani hai jisme hang hata diya gaya hai. asides 1 banta hai, aYields false hota hai, aur agali line served hai. aYields ko hamesha true chhodna livelock hota. File woh nahi karti, kyunki lesson ko khatam hona hai.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

Lock order: dono threads pehle first acquire karte hain, phir second, har ek 50 jodta hai, release, join, 100 print. Mana hua schedule, jo chala nahi, ek thread hai jo second mein first ka wait kare aur doosra first mein second ka wait kare. Polite picture: dono yield karte, ek aside gino, yield roko, served print karo.

## Common mistakes

- CI mein ulta lock order chalana. joins kabhi return nahi hote aur build fail hoti hai.
- Yeh maan lena ki JDK aapke do objects ka order banata hai. Order aap chunte ho.
- Livelock ko deadlock kehna. Deadlock wait karta hai. Livelock chalta rehta hai aur khatam nahi hota.
- Bina bound ke polite retry. Bina ruke, aside hamesha dohra sakta hai.

## Summary

- Deadlock ek cycle hai: har thread woh lock hold karta hai jo agla thread chahta hai.
- Ek lock order, pehle first phir second, woh cycle todta hai. Sample 100 print karta hai.
- Ulta order bataya gaya hai aur execute nahi hua, kyunki woh khatam nahi hota.
- Livelock bina progress ke motion hai. PoliteOnce ek aside ginta hai aur phir serve karta hai.
- Starvation woh thread hai jo lock doosron se haarta rehta hai. Yeh chapter use schedule nahi karta.

## Practice

1. SameLockOrder kya print karta hai, aur kaun sa lock pehle acquire hota hai?

:::answer
Woh 100 print karta hai. Dono threads pehle first acquire karte hain aur tab second. Har ek dono locks ke andar 50 jodta hai.
:::

2. Ulta order file mein kyun nahi hai?

:::answer
Woh order deadlock kar sakta hai. join return nahi hota, aur build run fail kar deti. Prose use naam deti hai taaki aap use pehchan sako.
:::

3. PoliteOnce ki do lines ka matlab kya hai?

:::answer
aside 1 ek polite yield hai. served rukna hai. Livelock woh yield hai jiski served line nahi.
:::

## Interview Q&A

:::qa
Deadlock ko kaise pehchano?
---
Threads lock calls mein atke hain, har ek woh lock hold karta hai jo doosre ko chahiye. Koi spin nahi kar raha. Stack unhe ek doosre ke monitors pe wait karte dikhata.
:::

:::qa
Livelock ko kaise pehchano?
---
Threads runnable rehte hain aur ek doosre ki wajah se raasta badalte rehte hain. CPU use hota hai. Plate kabhi nahi uthti. Monitor wait ka cycle nahi hota.
:::

:::qa
Sample kaun sa lock order use karta hai?
---
Pehle first, phir second, har thread mein. Nested synchronized blocks ulta chhodte hain, jo blocks ka aam ant hai, aur acquire order woh hai jo matter karta hai.
:::

:::qa
Do naye objects ka order kaun deta hai?
---
Aap dete ho. Objects ki identity ke saath locking sequence nahi aati. Order likho aur har method mein use karo jise dono chahiye.
:::

:::qa
Starvation kya hai?
---
Ek thread jo ready hai, ya waiting, aur doosre threads lock usse pehle lete rehte hain. Fair locks policy badalte hain. Is chapter ka sample starved thread nahi dikhata.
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
