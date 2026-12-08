---
title: "Locks"
slug: locks
section: java-concurrency
description: "ReentrantLock lock aur unlock maangta hai. Wahi thread har lock ke liye ek unlock kare."
tags: ["reentrant-lock","unlock","hold-count"]
code: java
---

## Why it matters

synchronized block khatam hone pe monitor chhodta hai, tab bhi jab block throw kare. ReentrantLock nahi chhodta. Aap lock call karte ho, aur unlock call karna hota hai, warna baad ka har thread wait karta hai. Aam shape lock, try, aur finally mein unlock hai. Lock reentrant bhi hai. Jo method lock kare woh doosre method ko call kar sakta hai jo same ReentrantLock ko same thread pe lock kare. Hold count upar jata hai, aur use neeche aana hota hai. Yeh chapter do locked adds se 100 print karta hai, phir hold count 2, 1, 0 print karta hai taaki doosra unlock dikhe.

## Definition

new ReentrantLock() unfair lock banata hai. Unfair ka matlab hai barging thread lock le sakta hai chahe doosra thread wait kar raha ho. Constructor argument true fair lock maangta hai, jo contention pe sabse lambe waiter ko favour karta hai. Fairness default nahi hai, aur yeh files default use karti hain. lock() tab tak wait karta hai jab tak lock free na ho, aur wait ke dauran woh interruptible nahi hai. lockInterruptibly() woh form hai jo interrupt ho sakta hai. Jo sample lock pe hamesha block kare woh build ko hang kar deta, isliye LockAdds tab lock karta hai jab woh khatam ho sake, aur dono threads finally mein unlock karte hain. Dono joins ke baad lock held nahi hai, isliye isLocked() false print karta hai. getHoldCount() current thread ke holds ginta hai. HoldCount main pe do baar lock karta hai, 2 print karta hai, ek baar unlock karta hai, 1 print karta hai, phir unlock karta hai, aur 0 print karta hai. Ek unlock hold count 2 ko clear nahi karta. tryLock() wait karne ki jagah turant return hota hai. Woh tab ka tool hai jab aap block karne se kaam skip karna chahte ho. Woh in do files mein nahi hai.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Do threads ek ReentrantLock ke neeche 50 jodte hain. unlock finally mein hai. Lines 100 aur false hain.

```java LockAdds.java run
// The build checks this run.
import java.util.concurrent.locks.ReentrantLock;
public class LockAdds {
    static final ReentrantLock lock = new ReentrantLock();
    static int plates = 0;
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates);
        System.out.println(lock.isLocked());
    }
    static void add(int n) {
        lock.lock();
        try {
            plates += n;
        } finally {
            lock.unlock();
        }
    }
}
```

**Expected output**

```output
100
false
```

Wahi thread do baar lock karta hai. Hold count 2 print hota hai, phir 1, phir 0.

```java HoldCount.java run
// The build checks this run.
import java.util.concurrent.locks.ReentrantLock;
public class HoldCount {
    public static void main(String[] args) {
        ReentrantLock lock = new ReentrantLock();
        lock.lock();
        lock.lock();
        System.out.println(lock.getHoldCount());
        lock.unlock();
        System.out.println(lock.getHoldCount());
        lock.unlock();
        System.out.println(lock.getHoldCount());
    }
}
```

**Expected output**

```output
2
1
0
```

LockAdds 0 se shuru hota hai. Jo thread lock acquire karta hai woh 50 jodta hai aur finally mein unlock karta hai, chahe add throw kare. Doosra thread phir 50 jodta hai. main dono ko join karta hai aur 100 print karta hai, phir false print karta hai kyunki lock kisi ke paas nahi hai. HoldCount doosra thread start nahi karta. main lock karta hai, phir lock karta hai, aur count 2 hai. Pehla unlock count ko 1 pe chhodta hai, isliye wahi thread lock ab bhi hold karta hai. Doosra unlock 0 chhodta hai. Agar doosra unlock hata do, count 1 pe rehta aur baad ka thread jo lock() call kare wait karta. Woh hang file mein nahi hai.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

Do adds: 0, phir 50, phir 100, phir isLocked false hai. Hold count: lock, lock, print 2, unlock, print 1, unlock, print 0. LockAdds ki doosri line ka false failed add nahi hai. Woh lock hai jo dono finally blocks ke baad khula khada hai.

## Common mistakes

- lock call karke unlock ko finally path se hata dena.
- Do baar lock ke baad ek baar unlock karna. Hold count phir bhi 1 rehta hai.
- Yeh maan lena ki new ReentrantLock() fair hai. Fairness true argument hai, aur woh default nahi hai.
- Aise sample mein blocking lock() use karna jo release hi na ho. Build uske saath wait karti rahegi.

## Summary

- ReentrantLock tab tak held rehta hai jab tak unlock na ho. unlock finally mein rakho.
- Bina argument wala constructor unfair hai. Fairness seedha true hai.
- lock wait karta hai aur interrupt pe jawab nahi deta. lockInterruptibly deta hai.
- Wahi thread do baar lock kar sakta hai. HoldCount 2, phir 1, phir 0 print karta hai.
- LockAdds 100 aur phir false print karta hai, kyunki dono threads ne unlock kiya.

## Practice

1. LockAdds ki do lines kya hain?

:::answer
100 aur false. Adds ka total 100 hai. isLocked() false hai jab dono finally blocks unlock kar chuke hon.
:::

2. Pehle unlock ke baad HoldCount kya print karta hai?

:::answer
1. Do lock aur ek unlock ek hold chhodte hain. Doosra unlock woh hai jo 0 print karta hai.
:::

3. Kya naya ReentrantLock fair hai?

:::answer
Nahi. Bina argument wala constructor waiters ka order promise nahi karta. true tabhi do jab fair policy chahiye.
:::

## Interview Q&A

:::qa
Bahar nikalte waqt ReentrantLock synchronized se kaise alag hai?
---
synchronized block se nikalte hi monitor chhodta hai, exception pe bhi. ReentrantLock tab chhodta hai jab aap unlock call karo. finally us promise ko match karti hai.
:::

:::qa
getHoldCount kya ginta hai?
---
Current thread ke holds, har thread ke holds nahi. main pe do lock ke baad count 2 hai. Doosra thread apna count dekhta.
:::

:::qa
Sample mein isLocked ka matlab kya hai?
---
Woh true hai jab koi bhi thread lock hold kare. LockAdds false print karta hai kyunki dono threads print se pehle unlock kar chuke hain.
:::

:::qa
Barging kya hai?
---
Unfair lock us thread ko lock de sakta hai jo abhi aaya, us thread se pehle jo pehle se wait kar raha hai. Yahi default ReentrantLock policy hai.
:::

:::qa
tryLock kab chuno ge?
---
Jab wait karna skip karne se bura ho. tryLock turant false return karta hai agar lock held hai. Is chapter ke adds ko lock chahiye, isliye woh lock aur unlock call karte hain.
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
