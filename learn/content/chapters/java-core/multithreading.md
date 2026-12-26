---
title: Multithreading
slug: multithreading
section: java-core
description: start naye thread par kaam chalaata hai jabki run caller thread par rehta hai; synchronized shared state updates ko safe rakhta hai.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

Single thread mein ek counter badhana bilkul seedha hai: `inside = inside + 1` hamesha ek jodega. Par jis pal do threads ek saath ek hi object par chalti hain, dono `0` padh sakti hain, dono `1` jod sakti hain, aur dono `1` wapas likh sakti hain—bina kisi error ke aapka ek update chupchap gayab ho jaata hai.

Thread pools ya concurrent collections par jaane se pehle yeh whiteboard par samajhna zaroori hai ki `start()` OS se kya karwata hai, `run()` ek trap kyun hai, aur `synchronized` lock kaise overlapping steps ko line mein lagata hai.

## Definition

`Thread` execution ka ek alag rasta hai jiska apna call stack hota hai, jabki `Runnable` (`void run()`) aur `Callable<V>` (`V call()`) woh kaam hain jo aap chalana chahte ho.
- `worker.start()` JVM se naya thread banakar us par `run()` chalaata hai; `worker.run()` usi caller thread par normal method ki tarah chalta hai.
- `worker.join()` current thread ko tab tak rokta hai jab tak `worker` khatam na ho jaaye.
- Method par `synchronized` lagane se us object ka intrinsic lock milta hai taaki ek waqt par sirf ek thread andar ja sake.

## How it works

### `start()` naya thread kyun banata hai aur `run()` kyun nahi

Jab aap `new Thread(task)` likhte ho, to heap par sirf ek `Thread` object banta hai—abhi koi naya thread chalu nahi hua. Sab kuch is baat par depend karta hai ki aap aage kya call karte ho:

```text
worker.run();   // caller thread (jaise "main") par normal method call
worker.start(); // JVM/OS se naya thread (jaise "Thread-0") banwa kar run() chalata hai
worker.join();  // caller yahan rukta hai jab tak worker khatam na ho
```

`worker.run()` ko aise samjho jaise aap khud hi recipe padh kar khana bana rahe ho—`main` hi sab kar raha hai, koi parallel kaam nahi. `worker.start()` ek doosra cook (`Thread-0`) bulata hai aur turant wapas aa jaata hai, isliye `main` aage badh jaata hai jab tak aap `worker.join()` lagakar intezaar na karo. Dhyan rakhna, ek `Thread` object par `start()` sirf ek hi baar chal sakta hai; dobara call kiya to `IllegalThreadStateException` aa jayega.

### Race condition ko trace karna aur `synchronized` se fix karna

Do threads ek saath `inside = inside + 1` chalayein to galti kahan hoti hai? Kyunki bytecode mein yeh ek step nahi, teen steps hain: memory se `inside` padhna, usmein `1` jodna, aur naya number wapas likhna.

Ab dekho hota kya hai: `Thread-0` aur `Thread-1` ek saath aate hain. `Thread-0` `0` padhta hai aur OS use pause kar deta hai. Itne mein `Thread-1` bhi `0` padh leta hai. Dono `1` calculate karke `1` likh dete hain. Gate se do log guzre, par counter abhi bhi `1` dikha raha hai—yahi **race condition** hai.

`enter()` par `synchronized` lagane se `Gate` object (`this`) par ek tala lag jaata hai. Ab `Thread-0` chaabi lekar `0` padhega, `1` likhega, aur chaabi chhodega—uske baad hi `Thread-1` andar aakar `1` padhega aur `2` likhega. Ek baat hamesha yaad rakhna: lock **har object instance ka alag** hota hai; do alag `Gate` objects ke paas apni alag chaabi hoti hai aur woh ek doosre ko nahi rokte.

:::diagram
title: synchronized race condition kaise rokta hai
caption: Ek waqt par sirf ek thread object ka intrinsic lock pakad sakta hai; Thread-1 tab tak wait karta hai jab tak Thread-0 block se bahar na nikle.
lane: Thread-0 | lock leta hai (this) | read 0 -> write 1 | lock chhodta hai -> Thread-1 aata hai
:::

### `Runnable` vs `Callable`

`Runnable.run()` `void` return karta hai aur checked exceptions throw nahi kar sakta—yeh fire-and-forget kaam ke liye hai. `Callable<V>.call()` ek typed value `V` return karta hai aur `throws Exception` rakh sakta hai. Seedha `task.call()` call karne par woh caller thread (`main`) par hi chalta hai; background mein chalakar result lene ke liye ise `ExecutorService` (agla chapter) mein submit karte hain.

| | `Runnable` | `Callable<V>` | `synchronized` |
| --- | --- | --- | --- |
| Kya hai | Bina return value wala task | Value return karne wala task | Object par mutual-exclusion lock |
| Signature | `void run()` | `V call() throws Exception` | `synchronized void enter()` |
| Kab use karo | Side effects, logging, workers | Asynchronously result nikaalna | Shared mutable state bachana |
| Common pitfall | `start()` ki jagah `run()` call karna | Sochna ki `call()` khud thread banayega | Lock bhoolna aur updates khona |

## Example

Pehle `worker.run()` (`main` par chalta hai) aur `worker.start()` + `join()` (`Thread-0` par chalta hai) ka farak dekho.

```java WhoRuns.java run
public class WhoRuns {
    public static void main(String[] args) throws Exception {
        // run stays on main; start uses the new thread
        Thread worker = new Thread(new Runnable() {
            public void run() {
                System.out.println(Thread.currentThread().getName());
            }
        });
        worker.run();
        worker.start();
        worker.join();
    }
}
```

**Expected output**

```output
main
Thread-0
```

- `worker.run()` `main` par chala; `worker.start()` ne `Thread-0` banaya, aur `join()` ne uska intezaar kiya.

Ab do threads `synchronized` ke saath ek shared `Gate` counter safely badhate hain.

```java SafeCount.java run
public class SafeCount {
    public static void main(String[] args) throws Exception {
        // both enters finish before the print
        Gate gate = new Gate();
        Thread a = new Thread(gate::enter);
        Thread b = new Thread(gate::enter);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(gate.inside());
    }
}

class Gate {
    private int inside;
    synchronized void enter() { inside = inside + 1; }
    int inside() { return inside; }
}
```

**Expected output**

```output
2
```

- `gate::enter` dono threads ko usi `Gate` instance se jodta hai, aur `synchronized` guarantee karta hai ki `inside()` `2` ho.

Aakhir mein, thread pools se pehle `Callable.call()` current thread par `21` return karta hai.

```java CallNow.java run
import java.util.concurrent.Callable;

public class CallNow {
    public static void main(String[] args) throws Exception {
        // call runs on this thread; no pool yet
        Callable<Integer> task = new Callable<Integer>() {
            public Integer call() {
                return 21;
            }
        };
        System.out.println(task.call());
        System.out.println(Thread.currentThread().getName());
    }
}
```

**Expected output**

```output
21
main
```

### Khud try karo

Agar aap `worker.run()` aur phir `worker.start()` ke saath `join()` call karo, to kaun si line `main` aur kaun si `Thread-0` print karegi?

:::answer
`worker.run()` `main` print karta hai (caller thread par chalta hai), aur `worker.start()` ke baad `join()` naye thread se `Thread-0` print karta hai.
:::

## Common mistakes

- `start()` ki jagah `run()` call kar dena, jisse koi naya thread nahi banta aur poora code `main` par hi sequential chalta hai.
- Ek hi `Thread` object par do baar `start()` call karna, jo task restart karne ke bajay `IllegalThreadStateException` throw karta hai.
- Shared counter print karne se pehle `join()` bhool jaana, jisse `main` worker threads ke khatam hone se pehle hi adhoori value padh leta hai.
- Bina `synchronized` (ya `AtomicInteger`) ke shared `int` ko multiple threads se badhana, jisse race condition mein updates kho jaati hain.
- Do alag `Gate` objects par `synchronized` lagakar yeh maan lena ki woh ek doosre ko block karenge—har object ka lock alag hota hai.

## Summary

- `worker.run()` caller thread (`main`) par chalta hai, jabki `worker.start()` naya thread (`Thread-0`) banata hai.
- `join()` caller ko worker khatam hone tak rokta hai taaki aage ke reads ko poora result mile.
- `synchronized` target object ka intrinsic lock leta hai taaki `inside = inside + 1` mein updates na kho jayein.
- `Runnable` `void` return karta hai, jabki `Callable<V>` value return karta hai aur checked exceptions throw kar sakta hai.
- Ek hi `Thread` instance par do baar `start()` call karne par `IllegalThreadStateException` aata hai.

Aage `Concurrency basics` mein `ExecutorService` thread pools, deadlock-free lock ordering, `ConcurrentHashMap`, aur `ReentrantLock` dekhenge.

## Practice

1. Aap `worker.run()`, phir `worker.start()` aur `worker.join()` call karte ho, jahan `run()` `Thread.currentThread().getName()` print karta hai. Kya print hoga?

:::answer
Pehle `main`, phir `Thread-0`. `run()` `main` par chalta hai, jabki `start()` `Thread-0` banata hai aur `join()` uske khatam hone ka intezaar karta hai.
:::

2. Do threads ek hi `Gate` instance par `synchronized enter()` call karti hain, dono join hoti hain, aur `inside()` print hota hai. Output kya hoga?

:::answer
`2`. `synchronized` us `Gate` par `inside` ka access serialize karta hai, aur `join()` ensure karta hai ki print se pehle dono increments poore hon.
:::

## Interview Q&A

:::qa
start() aur run() mein kya farak hai?
---
`start()` JVM se naya thread banakar us par `run()` chalane ko kehta hai. `run()` ko seedha call karna current thread par ek normal method call hai. Ek hi `Thread` par do baar `start()` call karne se `IllegalThreadStateException` aata hai.
:::

:::qa
enter() ko synchronized kyun mark kiya gaya hai?
---
`inside = inside + 1` ek non-atomic read-modify-write step hai. `synchronized` ke bina do threads ek saath `0` padh kar `1` likh sakti hain, jisse update kho jaati hai. `synchronized` `Gate` instance ka intrinsic lock leta hai taaki ek waqt par sirf ek thread `enter()` chalaye.
:::

:::qa
Callable Runnable se kaise alag hai?
---
`Runnable.run()` `void` return karta hai aur checked exceptions throw nahi kar sakta. `Callable<V>.call()` ek typed result `V` return karta hai aur `Exception` throw kar sakta hai. `Callable` ko asynchronously chalane ke liye ise `ExecutorService` mein submit karte hain.
:::

:::qa
Shared counter padhne se pehle join() kyun call karte hain?
---
`start()` thread schedule hote hi return ho jaata hai, kaam khatam hone par nahi. `join()` `main` ko worker khatam hone tak rokta hai taaki `inside()` mein saare updates dikhein.
:::
