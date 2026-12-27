---
title: "Virtual threads"
slug: virtual-threads
section: java-core
description: "Virtual threads lightweight JVM-managed threads (Java 21+) hain jo zyada-tar blocking I/O (jaise socket I/O aur Thread.sleep) par wait karte waqt carrier thread chhod dete hain."
tags: ["virtual-thread", "join", "atomic"]
code: java
template: concept
---

## Why it matters

Socho ek traditional Java web server par ek saath 10,000 requests aa jayein. Har classic **platform thread** ek OS thread ka 1:1 wrapper hota hai aur apni native stack ke liye lagbhag 1 MB **virtual address space** reserve karta hai (yeh shuruat mein hi 10 GB physical RAM turant commit nahi karta—physical pages stack depth badhne par commit hote hain, par hazaaron OS threads ka stack footprint aur kernel scheduling overhead phir bhi bhaari padta hai), jabki zyada-tar waqt woh sirf database ya kisi REST API ke response ka wait kar rahe hote hain.

Virtual threads is problem ko jad se solve karte hain: aap bilkul simple blocking code likhte ho, aur JVM hazaaron—balki laakhon—waiting tasks ko kuch hi OS carrier threads par chalata rehta hai.

## Definition

**Virtual thread** (jo **Java 21** mein final hua) ek lightweight `Thread` hai jise OS ke bajay JVM schedule karta hai, **carrier threads** ke chhote pool par.

Ise `Thread.startVirtualThread(runnable)` se start karte hain aur `worker.join()` se khatam hone ka wait karte hain. Jab bhi virtual thread JDK-managed blocking kaam (jaise `Thread.sleep`, `ReentrantLock`, ya socket I/O) par rukta hai, JVM use carrier thread se **unmount** kar deta hai taaki koi doosra virtual thread us carrier par chal sake (dhyan rahe kuch file I/O ya native calls ab bhi carrier ko block/pin kar sakte hain). Isliye virtual threads **waiting/I/O concurrency** ko scale karte hain, CPU-bound math loops ko nahi.

## How it works

### `startVirtualThread`, carrier unmounting, aur `join()` ko step-by-step trace karein

Dekho jab aap `Thread.startVirtualThread(task)` chalaate ho to JVM ke andar kya hota hai:

```java
Thread worker = Thread.startVirtualThread(() -> {
    // ForkJoinPool ke ek carrier thread par chalta hai
});
worker.join(); // main yahan rukta hai jab tak worker khatam na ho
```

1. `startVirtualThread` Java heap mein ek chhoti, growable stack ke saath virtual `Thread` banata hai aur use JVM ke carrier pool (`ForkJoinPool`) par schedule karta hai.
2. Jab tak `worker` Java code chala raha hai, woh ek OS carrier thread par baitha rehta hai. Jaise hi woh `Thread.sleep(...)` ya socket read par block hota hai (aur agar DB driver socket I/O use kare bina `synchronized`/native pinning ke), JVM uski stack ko heap mein park kar deta hai aur carrier thread turant free ho jaata hai.
3. I/O poora hote hi JVM `worker` ko kisi free carrier thread par wapas mount karta hai aur wahin se aage chalata hai.

Results padhne ya `main` exit karne se pehle hamesha `worker.join()` lagao. Virtual threads default mein daemon threads hote hain—agar `main` pehle khatam ho gaya, to JVM turant band ho jayega bina `worker` ka wait kiye. Aur ordering ke liye multiple virtual threads ke andar `System.out.println` par bharosa mat karo; har `println` andar se synchronized hota hai isliye ek line ke beech characters mix nahi hote, par lines kisi bhi order mein aa sakti hain—`join()` ke baad `main` se print karna sabse safe hai.

### Carrier thread pinning (`Java 21` mein `synchronized` vs `ReentrantLock`)

**Java 21** mein unmounting ki ek badi saavdhani hai: **pinning**. Agar koi virtual thread `synchronized` block ya method ke andar (ya native/JNI call ke dauran) socket/DB I/O ya `Thread.sleep` par block ho jaaye, to woh apne OS carrier thread se **pin** ho jaata hai aur unmount *nahi* kar paata. Jab tak I/O khatam nahi hota, woh carrier thread bhi block rehta hai aur doosre virtual threads ko mauka nahi milta.

Java 21 mein pinning se bachne ke liye blocking I/O ke aas-paas `synchronized` ki jagah `ReentrantLock` use karein—`ReentrantLock` par wait karte waqt ya uske andar block hone par virtual thread aasaani se unmount ho jaata hai. (Bina blocking wale chhote in-memory `synchronized` blocks theek hain, aur **Java 24** mein JEP 491 ke saath `synchronized` pinning fix kar di gayi hai—halanki stack par native/JNI frames ab bhi carrier ko pin kar sakte hain.)

### `AtomicInteger` ke saath shared heap state safe rakhna

Virtual threads lightweight zaroor hain, par woh ab bhi wahi heap memory share karte hain. Agar do virtual threads ek plain `int` par `count++` chalayein, to dono ek saath `0` padh kar `1` likh sakti hain—ek update gayab!

`AtomicInteger` par `count.addAndGet(1)` bina lock ke safe increment karta hai: Java spec ismein atomicity ki guarantee deta hai (x86-64 par HotSpot ise aam taur par CAS loop ke bajay ek single `LOCK XADD` instruction mein compile karta hai), isliye do concurrent virtual threads milkar hamesha `2` hi banayengi.

| | Virtual thread | Platform thread |
| --- | --- | --- |
| Kya hai | Carrier par chalne wala JVM-managed thread | OS thread ka 1:1 wrapper |
| Syntax | `Thread.startVirtualThread(task)` | `new Thread(task).start()` |
| Best for | High-concurrency blocking I/O (HTTP, DB, sleep) | CPU-bound computation |
| Memory | Chhoti heap-allocated stack; hazaaron+ scale | Har OS thread par ~1 MB reserved virtual stack space |
| Common pitfall | `synchronized` ke andar blocking I/O se pinning (Java 21) | I/O ke liye hazaaron OS threads banana |

Jab tasks zyada time network I/O, `Thread.sleep`, ya `ReentrantLock` jaise `java.util.concurrent` locks par wait karti hon (jo cleanly unmount hote hain, jabki Java 21 mein `synchronized` ya kuch file/native calls carrier thread ko pin kar sakte hain) to virtual threads chunein; pure CPU-heavy calculations ke liye platform thread pools hi sahi hain.

## Example

Pehle ek virtual thread start karein, `join()` se wait karein, aur `main` se `done` print karein.

```java VirtualDone.java run
public class VirtualDone {
    public static void main(String[] args) throws InterruptedException {
        // start a virtual thread, wait until it finishes, then print done
        Thread worker = Thread.startVirtualThread(() -> {
            int step = 1 + 1;
        });
        worker.join();
        System.out.println("done");
    }
}
```

**Expected output**

```output
done
```

`worker.join()` `main` ko tab tak roke rakhta hai jab tak virtual thread `step` calculate karke khatam na ho jaaye, isliye `done` hamesha baad mein print hota hai.

Ab do virtual threads ek saath `AtomicInteger` ko safely increment karte hain.

```java TwoAdds.java run
import java.util.concurrent.atomic.AtomicInteger;

public class TwoAdds {
    public static void main(String[] args) throws InterruptedException {
        // two virtual threads each add one; main prints after both joins
        AtomicInteger count = new AtomicInteger(0);
        Thread first = Thread.startVirtualThread(() -> {
            count.addAndGet(1);
        });
        Thread second = Thread.startVirtualThread(() -> {
            count.addAndGet(1);
        });
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

**Expected output**

```output
2
```

Har virtual thread atomically `addAndGet(1)` call karta hai, aur `main` dono `first.join()` aur `second.join()` poore hone ke baad `2` print karta hai.

### Khud try karo

Agar worker aur `main` dono bina `join()` ke print karein, to output order fixed kyun nahi rehta?

:::answer
Bina `join()` ke `main` worker ke khatam hone ka wait nahi karta, isliye scheduler worker ka print `main` se pehle ya baad mein kabhi bhi chala sakta hai.
:::

## Common mistakes

- `join()` skip kar dena, jisse `main` jaldi exit ho jaata hai aur virtual threads (jo daemon hoti hain) beech mein hi band ho jaati hain.
- Yeh umeed karna ki CPU-bound `for` loops virtual threads par tez chalenge—tight CPU loop kabhi carrier thread nahi chhodta.
- Virtual threads ke beech plain `int` mutate karna, jabki concurrency ke liye `AtomicInteger` ya locks chahiye.
- Virtual threads ko fixed-size pool mein daalna; yeh har task par naya banana aur khatam hone par chhod dena hi sahi pattern hai.
- Java 21 mein `synchronized` block ke andar blocking I/O karna, jisse virtual thread apne carrier thread se pin ho jaata hai—blocking I/O ke aas-paas `ReentrantLock` use karein (`Java 24` mein JEP 491 ne `synchronized` pinning hata di hai, halanki native/JNI frames ab bhi pin kar sakte hain).

## Summary

- `Thread.startVirtualThread` ek lightweight JVM-managed thread (Java 21+) start karta hai aur `join()` deterministic ordering ke liye uske khatam hone ka wait karta hai.
- Virtual threads heap state share karte hain, aur `AtomicInteger.addAndGet(1)` atomic hardware primitives (jaise x86-64 par `LOCK XADD`) se safely `2` tak pahunchta hai.
- JDK-managed blocking operations (jaise socket I/O, `Thread.sleep`, ya `ReentrantLock`) par virtual threads apne OS carrier thread se unmount ho jaate hain, jisse hazaaron waiting tasks chhota carrier pool share kar paate hain (halanki kuch file I/O aur native calls ab bhi block/pin kar sakte hain).
- Java 21 mein `synchronized` (ya native call) ke andar block hone se carrier thread **pin** ho jaata hai—blocking I/O ke liye `ReentrantLock` chunein (Java 24 JEP 491 mein `synchronized` pinning fix ho chuki hai, halanki native/JNI frames ab bhi pin kar sakte hain).
- Virtual threads CPU-bound kaam ko tez nahi karte; unka fayda kam stack overhead aur high-concurrency I/O scalability hai.

## Practice

1. `VirtualDone` kya print karta hai, aur `done` `join()` ke baad `main` par kyun print hota hai?

:::answer
Yeh `done` print karta hai. `worker.join()` guarantee karta hai ki `main` ke print karne se pehle virtual thread khatam ho jaaye, jisse koi output race na ho.
:::

2. `TwoAdds` `2` kyun print karta hai, aur plain `int` par yahi guarantee kyun nahi milti?

:::answer
Dono virtual threads atomically `addAndGet(1)` call karte hain aur `main` `count.get()` padhne se pehle dono `join()` ka wait karta hai. Plain `int` par dono threads ek saath `0` padh kar update kho sakti hain.
:::

## Interview Q&A

:::qa
startVirtualThread aur join milkar kya karte hain?
---
`Thread.startVirtualThread` ek virtual thread banakar turant start karta hai, jabki `join()` caller ko tab tak block karta hai jab tak woh virtual thread khatam na ho jaaye, jisse deterministic ordering milti hai.
:::

:::qa
Do virtual threads AtomicInteger par pakka 2 kaise banate hain?
---
`addAndGet(1)` atomic read-modify-write karta hai (Java spec atomicity guarantee karta hai; x86-64 par HotSpot ise aksar CAS retry loop ke bajay ek `LOCK XADD` instruction mein compile karta hai), aur `join()` ensure karta hai ki `main` ke `count.get()` padhne se pehle dono threads finish hon.
:::

:::qa
Virtual thread CPU-bound loop ko tez kyun nahi karta?
---
CPU-bound loop poore time apne carrier thread ko busy rakhta hai. Virtual threads sirf tab throughput badhate hain jab tasks wait karte waqt unmount hon (jaise socket I/O, `Thread.sleep`, ya `ReentrantLock` par—har file ya native I/O unmount nahi hota), taaki doosra virtual thread carrier use kar sake.
:::

:::qa
Java 21 mein carrier thread pinning kya hai, aur isse kaise bachein?
---
Java 21 mein agar koi virtual thread `synchronized` block/method (ya native call) ke andar I/O ya `sleep` par block hota hai, to woh apne OS carrier thread se **pin** ho jaata hai aur unmount nahi kar paata. Isse bachne ke liye blocking I/O ke aas-paas `synchronized` ki jagah `ReentrantLock` use karein jo cleanly unmount hota hai (`Java 24` mein JEP 491 se `synchronized` pinning fix ho gayi hai, halanki native/JNI frames ab bhi pin kar sakte hain).
:::

:::qa
Virtual thread aur platform thread mein memory ka kya farak hai?
---
Platform thread apni OS stack ke liye ~1 MB virtual address space reserve karta hai (jiske physical RAM pages stack depth badhne par commit hote hain) aur kernel scheduling overhead leta hai, jisse hazaaron idle threads mehnge padte hain. Virtual thread chhoti, growable heap-allocated stack use karta hai, jisse chhote carrier pool par laakhon concurrent waiting tasks chal sakte hain.
:::

### Interview me ye bolo:

- "Virtual threads (Java 21) lightweight JVM-scheduled threads hain jo JDK-managed blocking calls (sockets, `Thread.sleep`, `ReentrantLock`) par OS carrier thread ko free (unmount) kar dete hain (halanki kuch file/native calls ab bhi pin kar sakte hain)."
- "Java 21 mein `synchronized` ke andar blocking call carrier thread ko pin kar deti hai, isliye wahan `ReentrantLock` behtar hai (Java 24 JEP 491 mein yeh fix ho gaya, halanki native/JNI frames ab bhi pin kar sakte hain)."
- "Virtual threads CPU-bound math fast nahi karte aur inhe pool nahi karna chahiye—per-task virtual thread banao aur DB limit ke liye `Semaphore` lagao."
