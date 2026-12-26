---
title: "Virtual threads"
slug: virtual-threads
section: java-core
description: "Virtual threads lightweight JVM-managed threads (Java 21+) hain jo I/O par wait karte waqt apna carrier thread chhod dete hain."
tags: ["virtual-thread", "join", "atomic"]
code: java
template: concept
---

## Why it matters

Socho ek traditional Java web server par ek saath 10,000 requests aa jayein. Har classic **platform thread** ek OS thread ka 1:1 wrapper hota hai aur lagbhag 1 MB native stack memory gher leta hai—yani 10,000 threads kaam shuru karne se pehle hi ~10 GB RAM kha jayenge! Aur usme se 95% time woh sirf database ya kisi REST API ke response ka wait kar rahe hote hain.

Virtual threads is problem ko jad se solve karte hain: aap bilkul simple blocking code likhte ho, aur JVM hazaaron—balki laakhon—waiting tasks ko kuch hi OS carrier threads par chalata rehta hai.

## Definition

**Virtual thread** (jo **Java 21** mein final hua) ek lightweight `Thread` hai jise OS ke bajay JVM schedule karta hai, **carrier threads** ke chhote pool par.

Ise `Thread.startVirtualThread(runnable)` se start karte hain aur `worker.join()` se khatam hone ka wait karte hain. Jab bhi virtual thread kisi blocking kaam (jaise `Thread.sleep` ya socket/DB I/O) par rukta hai, JVM use carrier thread se **unmount** kar deta hai taaki koi doosra virtual thread us carrier par chal sake. Isliye virtual threads **waiting/I/O concurrency** ko scale karte hain, CPU-bound math loops ko nahi.

## How it works

### `startVirtualThread`, carrier unmounting, aur `join()` ko step-by-step trace karein

Dekho jab aap `Thread.startVirtualThread(task)` chalaate ho to JVM ke andar kya hota hai:

```text
Thread worker = Thread.startVirtualThread(() -> {
    // ForkJoinPool ke ek carrier thread par chalta hai
});
worker.join(); // main yahan rukta hai jab tak worker khatam na ho
```

1. `startVirtualThread` Java heap mein ek chhoti, growable stack ke saath virtual `Thread` banata hai aur use JVM ke carrier pool (`ForkJoinPool`) par schedule karta hai.
2. Jab tak `worker` Java code chala raha hai, woh ek OS carrier thread par baitha rehta hai. Jaise hi woh `Thread.sleep(...)`, DB call, ya socket read par block hota hai, JVM uski stack ko heap mein park kar deta hai aur carrier thread turant free ho jaata hai.
3. I/O poora hote hi JVM `worker` ko kisi free carrier thread par wapas mount karta hai aur wahin se aage chalata hai.

Results padhne ya `main` exit karne se pehle hamesha `worker.join()` lagao. Virtual threads default mein daemon threads hote hain—agar `main` pehle khatam ho gaya, to JVM turant band ho jayega bina `worker` ka wait kiye. Aur ordering ke liye multiple virtual threads ke andar `System.out.println` par bharosa mat karo; `join()` ke baad `main` se print karna sabse safe hai.

### `AtomicInteger` ke saath shared heap state safe rakhna

Virtual threads lightweight zaroor hain, par woh ab bhi wahi heap memory share karte hain. Agar do virtual threads ek plain `int` par `count++` chalayein, to dono ek saath `0` padh kar `1` likh sakti hain—ek update gayab!

`AtomicInteger` par `count.addAndGet(1)` read aur increment ko ek single atomic CPU step mein karta hai, isliye do concurrent virtual threads milkar hamesha `2` hi banayengi.

| | Virtual thread | Platform thread |
| --- | --- | --- |
| Kya hai | Carrier par chalne wala JVM-managed thread | OS thread ka 1:1 wrapper |
| Syntax | `Thread.startVirtualThread(task)` | `new Thread(task).start()` |
| Best for | High-concurrency blocking I/O (HTTP, DB, sleep) | CPU-bound computation |
| Memory | Chhoti heap-allocated stack; hazaaron+ scale | Badi fixed OS stack (~1 MB) |
| Common pitfall | CPU loops tez hone ki ummeed | I/O ke liye hazaaron OS threads banana |

Jab tasks zyada time network, disk, ya locks par wait karti hon to virtual threads chunein; pure CPU-heavy calculations ke liye platform thread pools hi sahi hain.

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

## Summary

- `Thread.startVirtualThread` ek lightweight JVM-managed thread (Java 21+) start karta hai aur `join()` uske khatam hone ka wait karta hai.
- `join()` ke baad `main` mein output rakhne se deterministic ordering (`done`) milti hai.
- Virtual threads heap state share karte hain, isliye concurrent threads mein `2` paane ke liye `AtomicInteger.addAndGet(1)` use karein.
- Blocking virtual threads apne OS carrier thread se unmount ho jaate hain, jisse hazaaron waiting I/O tasks kuch carriers share kar paate hain.
- Virtual threads CPU-bound kaam ko tez nahi karte; unka fayda memory efficiency aur I/O scalability hai.

Aage `Sequenced collections` dikhata hai ki Java 21 ordered collections mein `getFirst()`, `getLast()`, aur `reversed()` kaise jodta hai.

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
`addAndGet(1)` read aur increment ko ek hi atomic operation mein karta hai, aur `join()` ensure karta hai ki `main` ke `count.get()` padhne se pehle dono threads finish hon.
:::

:::qa
Virtual thread CPU-bound loop ko tez kyun nahi karta?
---
CPU-bound loop poore time apne carrier thread ko busy rakhta hai. Virtual threads sirf tab throughput badhate hain jab tasks I/O ya `Thread.sleep` par block hon, kyunki JVM wait karte virtual thread ko unmount kar deta hai taaki doosra virtual thread carrier use kar sake.
:::

:::qa
Virtual thread aur platform thread mein memory ka kya farak hai?
---
Platform thread ek badi fixed OS stack (~1 MB) reserve karta hai, jisse hazaaron waiting threads mehnge padte hain. Virtual thread chhoti, growable heap-allocated stack use karta hai, jisse chhote carrier pool par laakhon concurrent waiting tasks chal sakte hain.
:::
