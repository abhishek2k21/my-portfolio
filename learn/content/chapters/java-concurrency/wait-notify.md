---
title: "wait aur notify"
slug: wait-notify
section: java-concurrency
description: "wait tab sota hai jab flag false ho. notifyAll waiter ko jagata hai, jo flag phir se check karta hai."
tags: ["wait","notify","monitor"]
code: java
---

## Why it matters

Server ko cook ke khatam hone tak core jala kar spin nahi karna chahiye. wait server ko park karta hai aur monitor chhodta hai taaki cook andar aa sake. notifyAll parked threads ko jagata hai. Jagana khaana nahi hai. Server ko flag phir se dekhna chahiye, kyunki wake spurious ho sakti hai aur kyunki cook kisi aur condition ke liye notify kar raha ho sakta hai. Flag missed signal ko bhi bachata hai. Agar cook ready ko server ke wait se pehle set kar de, to server flag dekh kar wait karta hi nahi. Bina flag ke, jo notify jaldi ho chuka hai woh gayab hai, aur wait hamesha ke liye ruk sakta hai. Yeh build forever wait nahi rakh sakti, isliye dono programs khatam hote hain.

## Definition

Object.wait, notify, aur notifyAll us thread ko call karna chahiye jo us object ka monitor own karta ho. Warna call IllegalMonitorStateException deti hai. WaitForPlates unhe synchronized (box) ke andar call karta hai. wait monitor chhodta hai aur caller ko park karta hai. Cook phir box acquire kar sakta hai, 100 store kar sakta hai, ready set kar sakta hai, aur notifyAll call kar sakta hai. notifyAll monitor waiter ko nahi deta. Cook pehle synchronized block chhodta hai. Waiter phir monitor dubara acquire karta hai aur wait se return hota hai. Condition while loop hai, ek if nahi. wait ka JavaDoc kehta hai ki thread bina notify, interrupt, ya timeout ke jag sakta hai. Yahi spurious wakeup hai. Loop phir wait karta hai agar ready ab bhi false ho. FlagBeforeWait ready ko pehle se true lekar shuru hota hai, isliye loop ka body kabhi nahi chalta aur program already 100 print karta hai. Yahi missed-signal case safe bana hai. Bina flag ke notify, jo wait se pehle ho, waiter ko parked chhod deta. Yeh chapter woh hang nahi chalata.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Server tab wait karta hai jab ready false ho. Cook 100 rakhta hai, ready set karta hai, aur notifyAll call karta hai. Print 100 hai.

```java WaitForPlates.java run
// The build checks this run.
public class WaitForPlates {
    static final Object box = new Object();
    static int plates = 0;
    static boolean ready = false;
    public static void main(String[] args) throws Exception {
        Thread server = new Thread(() -> {
            synchronized (box) {
                while (!ready) {
                    try {
                        box.wait();
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    }
                }
                System.out.println(plates);
            }
        });
        Thread cook = new Thread(() -> {
            synchronized (box) {
                plates = 100;
                ready = true;
                box.notifyAll();
            }
        });
        server.start();
        cook.start();
        server.join();
        cook.join();
    }
}
```

**Expected output**

```output
100
```

ready pehle se true hai, isliye while loop wait call hi nahi karta. Print already 100 hai.

```java FlagBeforeWait.java run
// The build checks this run.
public class FlagBeforeWait {
    public static void main(String[] args) throws Exception {
        final Object box = new Object();
        boolean ready = true;
        int plates = 100;
        synchronized (box) {
            while (!ready) {
                box.wait();
            }
            System.out.println("already " + plates);
        }
    }
}
```

**Expected output**

```output
already 100
```

WaitForPlates ke dono threads ka koi bhi order 100 pe khatam hota hai. Agar server pehle jata hai, ready false hai, isliye woh wait karta hai aur box chhodta hai. Cook plates ko 100 aur ready ko true karta hai, notify karta hai, aur nikalta hai. Server jagta hai, ready dekhta hai, aur 100 print karta hai. Agar cook pehle jata hai, server jab monitor acquire karta hai tab flag pehle se true hota hai, isliye while loop wait nahi karta, aur print phir bhi 100 hai. FlagBeforeWait wahi doosra path hai, bina doosre thread ke. Loop ki condition turant fail hoti hai. synchronized ke bahar wait call karna exception path hai. Yeh files block ke andar rehti hain, isliye woh throw karne ki jagah print karti hain.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

Server path: ready false hai, wait, cook 100 aur ready likhta hai, notifyAll, server 100 print karta hai. Cook-first path: ready server ke test se pehle true hai, loop wait call nahi karta, server 100 print karta hai. FlagBeforeWait already 100 print karta hai kyunki flag true se shuru hota hai. Koi file 0 print nahi karti, kyunki print us loop ke baad hai jo ready maangta hai.

## Common mistakes

- Monitor own kiye bina wait ya notify call karna. Woh IllegalMonitorStateException deta hai.
- while ki jagah if use karna. Spurious wake flag false rehne pe bhi aage badh sakti hai.
- Yeh maan lena ki notifyAll waiter ko tab chalata hai jab notifier abhi block mein hai.
- Bina flag ke notify karna. Jo signal wait se pehle aaye woh lost hai, aur wait hang ho sakta hai.

## Summary

- wait, notify, aur notifyAll ko us object ke monitor ki ownership chahiye.
- wait monitor chhodta hai. Waiter ko wake ke baad use phir se acquire karna hota hai.
- Flag ko while loop mein check karo. if spurious wakeup se haar jata hai.
- Flag us notify ko bachata hai jo pehle ho chuka ho, taaki signal lost na ho.
- Dono programs khatam 100 print karte hain. Koi bhi hamesha wait nahi karta.

## Practice

1. Agar server pehle start ho to WaitForPlates kya print karta hai?

:::answer
100. Server tab wait karta hai jab ready false ho. Cook plates aur ready set karta hai, notifyAll call karta hai, aur server flag phir se check karke print karta hai.
:::

2. FlagBeforeWait kya print karta hai, aur hang kyun nahi hota?

:::answer
Woh already 100 print karta hai. ready true se shuru hota hai, isliye while ki condition false hai aur wait kabhi call nahi hota.
:::

3. Condition while kyun hai, if kyun nahi?

:::answer
wait bina notify ke return ho sakta hai. Loop ready ko phir dekhta hai aur wait karta hai agar khaana ab bhi nahi aaya.
:::

## Interview Q&A

:::qa
synchronized ke bahar wait se kaun sa exception milta hai?
---
IllegalMonitorStateException. Caller ko object ka monitor own karna hota hai. Wahi rule notify aur notifyAll pe lagta hai.
:::

:::qa
Kya wait lock rakhta hai?
---
Nahi. wait monitor chhodta hai taaki doosra thread synchronized block mein aa sake aur condition true kar sake.
:::

:::qa
Kya notifyAll lock waiter ko de deta hai?
---
Nahi. Notify karne wala thread monitor tab tak rakhta hai jab tak woh block na chhode. Waiter uske baad acquire karta hai aur tab wait se return hota hai.
:::

:::qa
Signal ke saath boolean kyun rakhte hain?
---
notify yaad nahi rehta. Agar woh wait se pehle ho, aur ready ab bhi false ho, to waiter ke paas dekhne ko kuch nahi aur woh hamesha wait kar sakta hai. Flag hi memory hai.
:::

:::qa
Spurious wakeup kya hai?
---
wait se aisa return jisme notify nahi, interrupt nahi, aur timeout nahi. while loop isliye hai taaki thread phir wait kare jab condition ab bhi false ho.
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
