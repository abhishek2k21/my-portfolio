---
title: "Thread aur Runnable"
slug: thread-and-runnable
section: java-concurrency
description: "Runnable task hai. start use schedule karta hai. run caller pe call karta hai. join wait karta hai."
tags: ["thread","runnable","start","join"]
code: java
---

## Why it matters

Task aur worker alag objects hain. Runnable, ya woh lambda jo aap Thread constructor ko dete ho, task hai. Thread woh worker hai jo use chala sakta hai. Log run call karte hain aur samajhte hain ki worker start ho gaya. Nahi hua. run current thread pe ek aam method call hai. start woh request hai jo schedule banati hai. join wait hai. Agar aap join se pehle result print karte ho, to aap worker se race kar rahe ho, chahe task khud sahi ho. Yeh chapter un teen calls ko do programs se alag karta hai jin ki lines swap nahi ho sakti.

## Definition

Thread Runnable ko implement karta hai, isliye Thread ka run method bhi hota hai. Us method ko call karna runtime se naya thread nahi maangta. StartVersusRun farak printed name mein dikhata hai. Pehli task line main kehti hai, kyunki worker.run() main pe chala. Doosri task line Thread-0 kehti hai, kyunki start ne wahi task naye thread pe schedule kiya. start sirf ek baar call kar sakte ho. Doosri start IllegalThreadStateException deti hai. Yeh file woh nahi karti. Jo thread construct hua aur start nahi hua, uska task kabhi nahi chalta. join caller ko tab tak rokta hai jab tak worker khatam na ho. Worker ki actions join ke return se pehle happen-before hoti hain. Isliye JoinSequence cooked ke baad served append kar sakta hai aur line cooked served hoti hai, coin flip nahi. setDaemon(true) us thread ko mark karta hai jo JVM ko zinda nahi rakhna chahiye. Yeh samples daemon nahi hain. Woh join hote hain, isliye process kaam ke baad khatam hota hai.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

run task main print karta hai, kyunki caller ne task khud call kiya. start phir task Thread-0 print karta hai.

```java StartVersusRun.java run
// The build checks this run.
public class StartVersusRun {
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println("task " + Thread.currentThread().getName()));
        System.out.println("caller " + Thread.currentThread().getName());
        worker.run();
        worker.start();
        worker.join();
    }
}
```

**Expected output**

```output
caller main
task main
task Thread-0
```

Worker cooked append karta hai. main served tab append karta hai jab join return ho.

```java JoinSequence.java run
// The build checks this run.
public class JoinSequence {
    public static void main(String[] args) throws Exception {
        StringBuilder box = new StringBuilder();
        Thread worker = new Thread(() -> box.append("cooked"));
        worker.start();
        worker.join();
        box.append(" served");
        System.out.println(box);
    }
}
```

**Expected output**

```output
cooked served
```

StartVersusRun ko order mein padho. Pehli print caller ki hai, aur naam main hai. worker.run() phir task main print karta hai. Sirf worker.start() task Thread-0 print karta hai, aur main join karta hai taaki process jaldi exit na kare. JoinSequence doosra hissa hai. Worker shared StringBuilder mein cooked append karta hai. main served tab tak append nahi karta jab tak join return na ho. StringBuilder khud concurrent collection nahi hai. Yahan woh isliye safe hai kyunki appends overlap nahi karte: doosra append join ke baad hai. Agar served ka append join se upar le jao, to build ek line ka promise nahi kar sakti.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

Caller caller main print karta hai. Seedha run task main print karta hai. start task schedule karta hai, naya thread task Thread-0 print karta hai, aur join return hota hai. Doosra program worker start karta hai, wait karta hai, phir space aur served append karta hai. Builder ka text cooked served hai. Is file mein koi path served ko pehle print nahi karta, kyunki woh append main pe baad ka statement hai.

## Common mistakes

- run call karke yeh maan lena ki naya thread start ho gaya. Printed naam phir bhi main hota hai.
- start do baar call karna. Doosri call IllegalThreadStateException deti hai.
- join se pehle result append karna. Ho sakta hai worker ne abhi likha hi na ho.
- Non-daemon thread ko chalta chhod kar yeh expect karna ki process khatam ho jayega.

## Summary

- Runnable task hai. Thread woh worker hai jo us task ko chala sakta hai.
- run caller pe chalta hai. start task ko naye thread pe schedule karta hai.
- start ek baar allowed hai. Doosri start IllegalThreadStateException deti hai.
- Successful join worker ki har action ke baad hota hai.
- JoinSequence cooked served print karta hai kyunki served join ke baad append hota hai.

## Practice

1. Kaun si call task main print karti hai, aur kaun si task Thread-0?

:::answer
worker.run() task main print karta hai. worker.start() task Thread-0 print karta hai. Pehli print, caller main, khud main hai, dono calls se pehle.
:::

2. Doosre program ki line cooked served kyun hai, served cooked kyun nahi?

:::answer
Worker cooked append karta hai. main served join return hone ke baad append karta hai. Doosra append pehle nahi chal sakta.
:::

3. Agar start kabhi call na karo to kya hota hai?

:::answer
Task nahi chalta. Thread construct karna sirf object banata hai. start woh request hai jo use schedule karti hai.
:::

## Interview Q&A

:::qa
Task aur worker mein kya farak hai?
---
Task Runnable ya lambda hai. Worker Thread hai. Baad mein aap wahi tarah ka task pool ko de sakte ho. Task khud schedule nahi hota.
:::

:::qa
run main kyun print karta hai?
---
Kyunki caller ne run ko aam method ki tarah call kiya. Naya thread nahi banta. Us line ka thread name caller ka naam hai.
:::

:::qa
start naye thread ke baare mein kya promise karta hai?
---
Caller ki woh actions jo start se pehle hain, started thread ki kisi bhi action se pehle happen-before hoti hain. Naya thread phir task chalata hai. Aap exact instant nahi chunte jab woh schedule hoga.
:::

:::qa
Worker ka result use karne se pehle join kyun?
---
join tab return hota hai jab worker khatam ho chuka ho, aur worker ke writes us return se pehle happen-before hote hain. Result ko pehle use karna race hai, chahe ek run theek dikha ho.
:::

:::qa
Daemon thread kya hai?
---
Daemon JVM ko zinda nahi rakhta. Jab sirf daemon threads bachein, process exit kar sakta hai. Yeh samples non-daemon rehte hain aur join hote hain, isliye kaam process khatam hone se pehle poora hota hai.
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
