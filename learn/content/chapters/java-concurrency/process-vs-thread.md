---
title: "Process aur thread"
slug: process-vs-thread
section: java-concurrency
description: "Ek JVM ke threads heap share karte hain. Har thread ka apna stack hota hai."
tags: ["process","thread","heap","stack"]
code: java
---

## Why it matters

Ek kitchen mein ek fridge hai aur kai cooks hain. Fridge heap hai. Har cook ka cutting board us thread ka stack hai. Agar aap new Thread ko naya operating-system process samajh lo, to aap private plates expect karoge aur galat hoge. JVM ek process hai. Jo thread aap start karte ho woh usi ke andar rehta hai aur wahi static field padh sakta hai. Isliye class ka counter har request thread ko dikhta hai, aur local int nahi dikhta. Yeh chapter har lock se pehle wali picture hai. Bina iske synchronized mantra lagta hai, shared memory ka rule nahi.

## Definition

Process ka apna address space hota hai. Operating system ek process ko doosre process ki memory nahi padhne deta, jab tak woh jaan kar shared memory na banayein. Java ka Thread woh nahi hai. Thread.start fork nahi bulata. Woh JVM process ke andar execution ka thread banata hai. Us process ke threads heap share karte hain. Static fields class ke saath us shared heap pe rehte hain, isliye SharedPlates.plates har thread ke liye ek hi int hai. Har thread ka apna stack hota hai. mine jaisa local tab banta hai jab woh method us thread pe chale. Worker ka mine aur main ka mine naam share karte hain, aur kuch nahi. Jo lambda local ka naam leta hai woh effectively final value ki copy pakadta hai. Woh aapka stack slot doosre thread ko nahi deta. Program counter bhi har thread ka alag hota hai, isliye do threads same method ki alag lines pe ho sakte hain.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Ek static field. Pehla thread 40 rakhta hai aur join hota hai. Doosra thread 60 jodta hai. Dono threads ne wahi plates use kiye.

```java SharedPlates.java run
// The build checks this run.
public class SharedPlates {
    static int plates = 0;
    public static void main(String[] args) throws Exception {
        Thread first = new Thread(() -> plates = 40);
        first.start();
        first.join();
        Thread second = new Thread(() -> plates = plates + 60);
        second.start();
        second.join();
        System.out.println(plates);
    }
}
```

**Expected output**

```output
100
```

shared ek field hai. Worker ke andar ka mine, main ke mine se alag local hai.

```java TwoStacks.java run
// The build checks this run.
public class TwoStacks {
    static int shared = 1;
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> {
            int mine = 2;
            System.out.println(shared + mine);
        });
        worker.start();
        worker.join();
        int mine = 3;
        System.out.println(shared + mine);
    }
}
```

**Expected output**

```output
3
4
```

SharedPlates 100 print karta hai. Pehla thread 40 assign karta hai, aur main use join karta hai, isliye assignment doosre thread ke start se pehle happen-before hai. Doosra thread woh 40 padhta hai aur 100 likhta hai. Join ki wajah se number stable hai. TwoStacks pehle 3 print karta hai, phir 4. Worker shared 1 aur apna 2 jodta hai. main wahi shared 1 aur alag local 3 jodta hai. Agar plates main ke andar local hota aur worker ko milta hi nahi, to worker main ke stack ko update nahi kar pata. Static field shared fridge hai. Locals cutting boards hain.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

plates 0 se shuru karo. Thread ek plates = 40 karta hai aur khatam hota hai. main join se return hota hai. Thread do plates = plates + 60 karta hai, yaani 40 + 60, aur khatam hota hai. main use join karta hai aur 100 print karta hai. Doosri file mein shared 1 hai. Worker ka mine 2 hai, isliye pehli line 3 hai. main ka mine 3 hai, isliye doosri line 4 hai. Worker main ke mine ko nahi badalta.

## Common mistakes

- new Thread ko naya process kehna. Woh usi JVM ka doosra thread hai.
- Yeh expect karna ki local int doosre thread ko dikhe. Woh local caller ke stack pe rehta hai.
- Do threads se static field padhna, bina join aur bina lock ke, phir ek lucky 100 pe bharosa karna.
- Yeh samajhna ki lambda stack slot share karta hai. Woh value capture karta hai, aur woh value effectively final honi chahiye.

## Summary

- JVM ek process hai. Thread.start operating-system process nahi banata.
- Static fields shared heap pe hain. Har thread SharedPlates.plates dekh sakta hai.
- Har thread ka apna stack hota hai. mine naam ke do locals do variables hain.
- Successful join worker ke writes ko join ke baad ke code tak visible karta hai.
- Lambda value capture karta hai. Woh aapka stack slot publish nahi karta.

## Practice

1. SharedPlates kya print karta hai, aur woh 40 kyun nahi hai?

:::answer
Woh 100 print karta hai. Pehla thread 40 rakhta hai, main join karta hai, aur doosra thread 60 jodta hai. Dono threads ne ek hi static field use kiya.
:::

2. TwoStacks do alag sums kyun print karta hai?

:::answer
shared dono lines ke liye 1 hai. Worker ka local mine 2 hai, isliye line 3 hai. main ka local mine 3 hai, isliye line 4 hai.
:::

3. Agar dono join hata do aur phir bhi 100 expect karo, to kya bigadta hai?

:::answer
Print dono writes se pehle chal sakta hai. Join is run ko stable banata hai. Bina uske yeh race hota, aur build ek output pe bharosa nahi kar sakti.
:::

## Interview Q&A

:::qa
Kya Thread.start process banata hai?
---
Nahi. JVM pehle se ek process hai. start us process ke andar doosra thread schedule karta hai. Naya thread heap share karta hai aur apna stack rakhta hai.
:::

:::qa
static int kahan rehta hai?
---
Woh class ke saath rehta hai, us heap pe jise threads share karte hain. SharedPlates.plates ek int hai. Isliye doosra thread pehle thread ke 40 mein 60 jod sakta hai.
:::

:::qa
local int kahan rehta hai?
---
Woh us thread ke stack pe rehta hai jo woh method chala raha hai. Worker ka mine aur main ka mine alag variables hain jin ka naam ek jaisa hai.
:::

:::qa
Successful join kya promise karta hai?
---
Joined thread ki har action caller ke aage badhne se pehle happen-before hoti hai. Isliye main doosre join ke baad 100 print kar sakta hai aur build wahi line dekhti hai.
:::

:::qa
Lambda kya capture karta hai?
---
Woh ek local ki value capture karta hai jo effectively final ho. Woh doosre thread ko aapke stack slot mein likhne nahi deta. Shared counter chahiye to field use karo.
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
