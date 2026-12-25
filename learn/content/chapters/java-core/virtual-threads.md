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

Ek platform thread OS thread ko wrap karta hai aur badi native stack (~1 MB) reserve karta hai, isliye hazaaron waiting I/O tasks ke liye platform threads banana memory jaldi khatam kar deta hai. Virtual threads JVM ko kuch hi OS carrier threads par hazaaron concurrent blocking tasks chalane dete hain.

Asli job mein yeh yahan dikhega: high-concurrency HTTP/gRPC requests handle karna, multiple databases ya REST APIs ko parallel call karna, aur simple blocking code likhna jo bina reactive callbacks ke scale kare.

## Definition

**Virtual thread** (Java 21 mein final) ek lightweight `Thread` hai jise JVM **carrier threads** ke chhote pool par schedule karta hai.
- Ise `Thread.startVirtualThread(runnable)` se start karein aur `worker.join()` se khatam hone ka wait karein.
- Jab virtual thread block hota hai (jaise `Thread.sleep`, socket/DB I/O), JVM use carrier se unmount kar deta hai taaki doosre virtual threads chal sakein.
- Platform threads ke muqable virtual threads CPU-bound loops ko tez nahi karte—yeh **blocking/waiting** concurrency ko scale karte hain.

## How it works

### 1. `startVirtualThread` aur `join()`

`Thread.startVirtualThread` ek virtual thread banakar turant start karta hai aur uska `Thread` handle return karta hai:

```text
Thread worker = Thread.startVirtualThread(() -> {
    // JVM carrier thread par chalta hai
});
worker.join(); // main worker ke khatam hone tak wait karta hai
```

- Results padhne ya `main` exit karne se pehle hamesha `join()` karein; warna `main` worker ke chalne se pehle hi khatam ho sakta hai.
- Ordering ke liye multiple virtual threads ke andar `System.out.println` par bharosa na karein—lines aapas mein mix ho sakti hain.

### 2. `AtomicInteger` ke Saath Thread-Safe State

Virtual threads ab bhi heap memory share karte hain, isliye concurrent updates ko synchronization ya atomic types chahiye. `AtomicInteger` par `count.addAndGet(1)` read aur increment ko ek atomic step mein karta hai—plain `int` ke muqable, jahan do threads `0` padh kar ek doosre ko overwrite kar sakti hain.

### 3. Virtual Threads vs Platform Threads

| | Virtual thread | Platform thread |
| --- | --- | --- |
| Kya hai | Carrier par chalne wala JVM-managed thread | OS thread ka 1:1 wrapper |
| Syntax | `Thread.startVirtualThread(task)` | `new Thread(task).start()` |
| Best for | High-concurrency blocking I/O (HTTP, DB, sleep) | CPU-bound computation |
| Memory | Chhoti heap-allocated stack; hazaaron+ scale | Badi fixed OS stack (~1 MB) |
| Common pitfall | CPU loops tez hone ki ummeed | I/O ke liye hazaaron OS threads banana |

Kaun sa chunein? I/O-heavy workloads ke liye virtual threads use karein jahan tasks wait karte hain; pure CPU-bound kaam ke liye platform thread pools kaafi hain.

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

- `worker.join()` ensure karta hai ki `done` print karne se pehle `main` virtual thread ke khatam hone ka wait kare.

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

- Har virtual thread atomically `addAndGet(1)` call karta hai, aur dono `join()` poore hone ke baad `main` `2` print karta hai.

### Khud try karo

Agar worker aur `main` dono bina `join()` ke print karein, to output order fixed kyun nahi rehta?

:::answer
Bina `join()` ke `main` worker ke khatam hone ka wait nahi karta, isliye scheduler worker ka print `main` se pehle ya baad mein kabhi bhi chala sakta hai.
:::

## Common mistakes

- **`join()` skip karna:** `main` virtual thread ke kaam poora karne se pehle hi exit ho sakta hai.
- **CPU loops tez hone ki ummeed:** Virtual threads sirf blocking/waiting I/O ko scale karte hain; CPU-bound loops carrier ko pakde rehte hain aur usi speed par chalte hain.
- **Plain `int` mutate karna:** Virtual threads ke beech shared updates ab bhi race karti hain; `AtomicInteger` ya locks use karein.
- **Virtual threads ko pool karna:** Virtual threads har task par banana sasta hai—inhe kabhi fixed-size pool mein mat rakhein.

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
