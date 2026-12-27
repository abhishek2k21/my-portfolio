---
title: Multithreading
slug: multithreading
section: java-core
description: start naye thread par kaam chalaata hai jabki run caller thread par rehta hai; synchronized compound updates bachata hai aur volatile visibility deta hai.
tags: [thread, runnable, synchronized, volatile]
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
- Field par `volatile` lagane se bina lock ke *happens-before* visibility guarantee milti hai: `volatile` write ke baad hone wala read us write ko pakka dekhta hai. Yeh ordering aur visibility ki guarantee hai, timing ki nahi.

## How it works

### `start()` naya thread kyun banata hai aur `run()` kyun nahi

Jab aap `new Thread(task)` likhte ho, to heap par sirf ek `Thread` object banta hai—abhi koi naya thread chalu nahi hua. Sab kuch is baat par depend karta hai ki aap aage kya call karte ho:

```java
worker.run();   // caller thread (jaise "main") par normal method call
worker.start(); // JVM/OS se naya thread (jaise "Thread-0") banwa kar run() chalata hai
worker.join();  // caller yahan rukta hai jab tak worker khatam na ho
```

`worker.run()` ko aise samjho jaise aap khud hi recipe padh kar khana bana rahe ho—`main` hi sab kar raha hai, koi parallel kaam nahi. `worker.start()` ek doosra cook (`Thread-0`) bulata hai aur turant wapas aa jaata hai, isliye `main` aage badh jaata hai jab tak aap `worker.join()` lagakar intezaar na karo. Dhyan rakhna, ek `Thread` object par `start()` sirf ek hi baar chal sakta hai; dobara call kiya to `IllegalThreadStateException` aa jayega.

### Race condition ko trace karna aur `synchronized` se fix karna

Do threads ek saath `inside = inside + 1` chalayein to galti kahan hoti hai? Kyunki bytecode mein yeh ek step nahi, teen steps hain: memory se `inside` padhna, usmein `1` jodna, aur naya number wapas likhna.

Ab dekho hota kya hai: `Thread-0` aur `Thread-1` ek saath aate hain. `Thread-0` `0` padhta hai aur OS use pause kar deta hai. Itne mein `Thread-1` bhi `0` padh leta hai. Dono `1` calculate karke `1` likh dete hain. Gate se do log guzre, par counter abhi bhi `1` dikha raha hai—yahi **race condition** hai.

`enter()` par `synchronized` lagane se `Gate` object (`this`) par ek tala lag jaata hai. Ab `Thread-0` chaabi lekar `0` padhega, `1` likhega, aur chaabi chhodega—uske baad hi `Thread-1` andar aakar `1` padhega aur `2` likhega. Ek baat hamesha yaad rakhna: lock **har object instance ka alag** hota hai; do alag `Gate` objects ke paas apni alag chaabi hoti hai aur woh ek doosre ko nahi rokte.

### `static synchronized` aur reentrancy

`static synchronized` method ke paas `this` nahi hota, isliye woh **`Class` object** (`LockRules.class`) ko lock karta hai. Har class ka aisa ek hi lock hota hai jo saare callers share karte hain. Intrinsic locks **reentrant** bhi hote hain: jo thread pehle se lock pakde hai woh use dobara le sakta hai, isliye ek `synchronized` method usi object ke doosre `synchronized` method ko bina khud ko deadlock kiye call kar sakta hai.

```java LockRules.java run
public class LockRules {
    static int total;

    // static synchronized locks LockRules.class, not an instance
    static synchronized void add() { total = total + 1; }

    static synchronized void showClassLock() {
        System.out.println("class lock held: " + Thread.holdsLock(LockRules.class));
    }

    // outer() holds the lock on this and re-enters it through inner()
    synchronized void outer() { inner(); }

    synchronized void inner() {
        System.out.println("re-entered same lock: " + Thread.holdsLock(this));
    }

    public static void main(String[] args) throws Exception {
        Runnable work = () -> { for (int i = 0; i < 1000; i++) add(); };
        Thread a = new Thread(work);
        Thread b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("total=" + total);
        showClassLock();
        new LockRules().outer();
    }
}
```

**Expected output**

```output
total=2000
class lock held: true
re-entered same lock: true
```

:::diagram
title: synchronized race condition kaise rokta hai
caption: Ek waqt par sirf ek thread object ka intrinsic lock pakad sakta hai; Thread-1 tab tak wait karta hai jab tak Thread-0 block se bahar na nikle.
lane: Thread-0 | lock leta hai (this) | read 0 -> write 1 | lock chhodta hai -> Thread-1 aata hai
:::

### Visibility, `volatile`, aur happens-before

Locking thread safety ka sirf aadha hissa hai—doosra hissa hai **memory visibility**. Modern CPUs values ko apne per-core cache aur registers mein rakhte hain, aur JIT compiler loop ke andar baar-baar hone wale reads ko optimize karke cache kar sakta hai. Agar Thread A ek normal non-`volatile` `boolean` flag par `ready = true` likhe, to ho sakta hai `while (!ready)` chala raha Thread B apne core cache se purana `false` hi padhta rahe aur badlav use kabhi dikhe hi na.

Field ko `private static volatile boolean ready` banane se yeh visibility bug khatam ho jaata hai:
- JIT `volatile` read ko register mein cache karke nahi rakh sakta, isliye reader purani value par hamesha atka nahi rehta. `volatile` write ho jaane ke baad, uske baad aane wala read use pakka dekhega. Yeh visibility ki guarantee hai, "usi pal" dikhne ka waada nahi.
- Java Memory Model mein `volatile` write se lekar uske baad hone wale `volatile` read tak ek **happens-before** rishta banta hai. Yani `ready = true` se *pehle* likhe gaye normal fields (jaise `payload = 42`) bhi us thread ko pakka dikhenge jo `ready == true` padhta hai.

Lekin dhyan rahe: `volatile` **`count++` ko atomic nahi banata**. `count++` ab bhi teen steps (read-modify-write) hi rehta hai—do threads ek saath same value `0` padh kar dono `1` likh sakti hain. Single-writer status flags (`ready`, `stop`) ke liye `volatile` use karo; `count++` jaise compound updates ke liye `synchronized` ya `AtomicInteger` hi chahiye. Ye ch49 me detail me hai, abhi sirf naam yaad rakho.

### `Runnable` vs `Callable`

`Runnable.run()` `void` return karta hai aur checked exceptions throw nahi kar sakta—yeh fire-and-forget kaam ke liye hai. `Callable<V>.call()` ek typed value `V` return karta hai aur `throws Exception` rakh sakta hai. Seedha `task.call()` call karne par woh caller thread (`main`) par hi chalta hai; background mein chalakar result lene ke liye ise `ExecutorService` (agla chapter) mein submit karte hain.

| | `Runnable` | `Callable<V>` | `synchronized` | `volatile` |
| --- | --- | --- | --- | --- |
| Kya hai | Bina return value wala task | Value return karne wala task | Mutual-exclusion lock + visibility | Visibility + *happens-before* (bina lock) |
| Signature | `void run()` | `V call() throws Exception` | `synchronized void enter()` | `private volatile boolean ready` |
| Kab use karo | Side effects, logging, workers | Asynchronously result nikaalna | Compound updates (`count++`) | Threads ke beech status flags |
| Common pitfall | `start()` ki jagah `run()` call karna | Sochna ki `call()` khud thread banayega | Alag instances par lock lagana | Maanna ki `volatile` se `count++` atomic hoga |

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

Aur yahan ek `volatile boolean` flag *happens-before* ke zariye `writer` se `reader` tak `payload = 42` safely pahunchata hai.

```java VolatileFlagDemo.java run
public class VolatileFlagDemo {
    private static int payload = 0;
    private static volatile boolean ready = false;

    public static void main(String[] args) throws Exception {
        // volatile write to ready happens-before a volatile read that sees true
        Thread writer = new Thread(() -> {
            payload = 42;
            ready = true;
        });
        Thread reader = new Thread(() -> {
            while (!ready) {
                Thread.onSpinWait();
            }
            System.out.println("ready=" + ready + ", payload=" + payload);
        });
        reader.start();
        writer.start();
        writer.join();
        reader.join();
    }
}
```

**Expected output**

```output
ready=true, payload=42
```

- Kyunki `ready` `volatile` hai, `payload = 42` `ready = true` se *happens-before* hota hai, aur woh `reader` ke `ready == true` padhne se *happens-before* hota hai—isliye `payload` hamesha `42` milta hai.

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
- Counter ko `volatile` mark karke yeh soch lena ki `count++` thread-safe ho gaya—`volatile` sirf visibility deta hai, atomic read-modify-write nahi.

## Summary

- `worker.run()` caller thread (`main`) par chalta hai, jabki `worker.start()` ek baar naya thread banata hai (dobara `start()` par `IllegalThreadStateException` aata hai).
- `join()` caller ko worker khatam hone tak rokta hai taaki aage ke reads ko poora result mile.
- `synchronized` target object ka intrinsic lock leta hai taaki `inside = inside + 1` jaise compound updates mein data na kho jaaye; `static synchronized` `Class` object lock karta hai, aur thread apna pakda hua lock dobara le sakta hai (reentrancy).
- `volatile` cross-thread visibility aur *happens-before* write-to-read guarantee deta hai, par `count++` ko atomic nahi banata.
- `Runnable` `void` return karta hai, jabki `Callable<V>` value return karta hai aur checked exceptions throw kar sakta hai.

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

:::qa
volatile kya guarantee deta hai, aur isse count++ thread-safe kyun nahi hota?
---
`volatile` *happens-before* rishta banata hai: `volatile` write ke baad hone wala `volatile` read us write ko (aur usse pehle ke normal writes ko) pakka dekhta hai. Yeh visibility aur ordering ki baat hai, timing ki nahi. Par `count++` ek three-step read-modify-write operation hai: do threads ab bhi same value padh kar ek doosre ko overwrite kar sakti hain, isliye `count++` ke liye `synchronized` ya `AtomicInteger` chahiye.
:::

### Interview me ye bolo:

- "Naya thread hamesha `start()` se banta hai; seedha `run()` call karne par code caller thread (`main`) par hi normal method ki tarah chalta hai."
- "`volatile` write ke baad hone wala read us write ko pakka dekhta hai (*happens-before* visibility), par `count++` atomic nahi hota—uske liye `synchronized` ya `AtomicInteger` chahiye."
- "Jab background task se return value ya checked exception chahiye ho tab `Runnable` ke bajay `Callable<V>` use karte hain."
