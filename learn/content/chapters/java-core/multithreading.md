---
title: Multithreading
slug: multithreading
section: java-core
description: Thread, start versus run, join, and synchronized so a count stays exact.
tags: [thread, synchronized, join]
---

## Why it matters

Abhishek, ek kitchen mein do log ek hi bartan se kaam kar sakte hain. Do alag restaurant nahi hain. Process alag program hai, apni memory ke saath. Thread usi program ke andar ek aur kaam ki dhara hai. Dono threads heap share karte hain. Isliye dono ek hi `count` dekh sakte hain. Yahi sharing tez bhi hai aur galti ka source bhi.

Is chapter mein teen sawal hain. `start` naya thread kyun banata hai aur `run` seedha call kyun nahi? `join` main ko worker ke khatam hone tak kyun rokta hai? Do threads ek hi `count = count + 1` pe update kyun kho sakte hain, aur `synchronized` use 2000 pe kyun le aata hai?

Do program hain. Pehla worker se `worker` chhapwata hai, `join` karta hai, phir `main` chhapta hai. Order yahi rehta hai. Doosra do threads se 1000-1000 jodta hai aur `2000` print karta hai. `sleep` is sample mein nahi hai. `Thread.stop` kabhi call mat karna.

Backend mein do requests ek saath counter badal sakti hain. Agle chapter mein pool aur lock ka bada roop hai. Yahan pehle yeh dekho ki naya thread kaise shuru hota hai, main uska intezaar kaise karta hai, aur shared number kaise exact rehta hai.

## Definition

Thread ek Runnable chalata hai. start naya thread shuru karta hai. run body ko caller pe chala deta. join tab tak rukta hai jab tak woh thread khatam na ho. synchronized ek waqt pe ek thread ko block chalane deta hai, taaki shared counter updates na khoye. ThreadLocal har thread ko apna slot deta hai. Ek thread ka set aur get doosre thread ki value nahi dekhte. remove slot saaf karta hai.

## Example

Brute force thread start karta hai aur bina wait aur bina lock ke shared counter print karta hai. Number kabhi kabhi kam hota hai. Better step join jodta hai taaki main ruke, aur synchronized taaki increments na khoyen. Optimal jagah us value ke liye jo pool ke tasks ke beech leak na ho, ThreadLocal hai, aur task khatam hone pe remove. Pool thread reuse hota hai. Bhoola hua ThreadLocal value agle task mein chala jaata hai.

#### 1.1 A thread is not a process

`Runnable` ek interface hai, ek method `run`. Lambda `() -> System.out.println("worker")` usi method ka body hai, kyunki aap lambdas padh chuke ho. `Thread` constructor yeh `Runnable` leta hai. Thread khud schedule hota hai. `Runnable` sirf kaam batata hai. Dono ko ek mat kaho. Kaam `Runnable` hai. Chalaane wala haath `Thread` hai.

#### 1.2 start not run

Ek `Thread` object pe `start` ek baar hota hai. Doosri baar `IllegalThreadStateException` aata hai. Naya kaam ho to naya `Thread` banao. Terminated thread phir se start nahi hota.

#### 2.1 Wait until work finishes

`join` checked `InterruptedException` de sakta hai. Koi thread ko interrupt kare to intezaar toot sakta hai. Sample ki `main` `throws Exception` rakhti hai, isliye us exception ko declare kar diya gaya hai. Lesson ke liye yeh kaafi hai. `SafeCount` bhi `throws Exception` rakhta hai kyunki wahan do `join` hain.

`main` khud ek thread hai. `println` us line pe hota hai jahan aap use likhte ho. Method ke return tak pahunchna print ke order ka wada nahi hai, kyunki worker usse pehle ya baad mein print kar sakta hai. Order chahiye to `join` likho.

```java JoinDemo.java run
public class JoinDemo {
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println("worker"));
        worker.start();
        // main waits here until worker has printed
        worker.join();
        System.out.println("main");
    }
}
```

**Expected output**

```output
worker
main
```

`new Thread` tak haalat new hai. `start` ke baad worker runnable hota hai. `join` ke dauran main waiting hota hai. Worker print karke terminated hota hai. Phir main agle line pe `main` likhta hai. Do lines isi order mein hain kyunki doosri line `join` ke baad hai.

```bash
javac JoinDemo.java
java JoinDemo
```

Lambda ka `println` ek hi baar hai. Doosra thread doosri baar `worker` nahi likhta. Agar output mein `main` pehle dikhe, to `join` hatt chuka hai ya `start` ki jagah kuch aur ho gaya. Sample mein `start` phir `join` phir print hai.

#### 2.2 sleep only mentioned

`sleep` bhi `InterruptedException` de sakta hai. Sample use karta nahi, isliye us exception ka alag catch nahi hai. `join` wali exception `throws Exception` se cover hai. Yahan itna kaafi hai: sleep ek pause hai, finish ka wada nahi. Sample mein pause hai hi nahi.

> Yaad rakho: naya thread start se banta hai, run se nahi. Khatam hone ka intezaar join se karo. Thread.stop kabhi mat call karna.

#### 3.2 synchronized

```java SafeCount.java run
public class SafeCount {
    static int count = 0;

    static synchronized void add() {
        // Only one thread runs this body at a time
        count = count + 1;
    }

    public static void main(String[] args) throws Exception {
        Thread first = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(count);
    }
}
```

**Expected output**

```output
2000
```

`first.start()` aur `second.start()` dono naye threads hain. `run()` seedha nahi bulaya gaya. Dono loops `add` se guzarte hain. Dono `join` ke baad hi `count` print hota hai. 1000 aur 1000 mil kar 2000 hain. Yeh number is program ka wada hai, ek lucky run nahi.

### ThreadLocal

Each thread gets its own slot. `set` on one thread does not change `get` on another. `remove` clears the slot so a pooled thread does not keep an old value.

```java ThreadLocalDemo.java run
public class ThreadLocalDemo {
    static final ThreadLocal<String> user = new ThreadLocal<>();

    public static void main(String[] args) throws Exception {
        // the worker's value stays on the worker
        user.set("main-user");
        Thread worker = new Thread(() -> {
            user.set("worker-user");
            System.out.println(user.get());
        });
        worker.start();
        worker.join();
        System.out.println(user.get());
        user.remove();
        System.out.println(String.valueOf(user.get()));
    }
}
```

**Expected output**

```output
worker-user
main-user
null
```


## Dry run

JoinDemo worker print karta hai. main ne thread start kiya, join ne wait kiya, aur worker shabd worker ne print kiya usse pehle jab main aage badha. SafeCount 2000 print karta hai. Do tasks ne 1000-1000 jode, aur lock ne har add rakha. ThreadLocalDemo worker-user print karta hai, phir main-user, phir null. Worker ne apna slot set kiya. join ke baad main ka slot main-user hi tha. remove ne agla get null kar diya.

## Common mistakes

- start ki jagah run call karna. Koi naya thread shuru nahi hota.
- Bina synchronized aur bina atomic ke shared counter, phir 2000 pe bharosa.
- join na hona, isliye main worker ke khatam hone se pehle print kar de.
- Pool mein ThreadLocal pe set aur remove na karna. Agla task purana user dekhta hai.

## Summary

- **1. Thread and Runnable.** Doosra process uski memory seedha nahi likhta.
- **2. join.** `worker.join()` bolta hai: is line pe tiko jab tak worker terminated na ho.
- **3. Shared data.** Do threads yeh teen kadam ek saath kar sakte hain.
- naya thread start se banta hai, run se nahi. Khatam hone ka intezaar join se karo. Thread.stop kabhi mat call karna.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Thread process se alag kaise hai? `count` do threads ko ek hi variable kyun dikhta hai?

:::answer
**Jawab:** Thread process se alag hai. Process chalta hua program hai, uska apna heap hai. Thread us process ke andar ek raasta hai. Do threads ek hi heap baantte hain, isliye static `count` ek variable hai, har thread ki private copy nahi.

```java ThreadShareAnswer.java run
public class ThreadShareAnswer {
    static int count = 7;

    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println(count));
        worker.start();
        // Same process, so the static count is one variable for both threads
        worker.join();
        System.out.println(count);
    }
}
```

```output
7
7
```
:::

2. `new`, `runnable`, `blocked`, `waiting`, aur `terminated` is program mein kab lagte hain?

:::answer
**Jawab:** `new` woh `Thread` object hai jispe `start` abhi nahi hua. `runnable` ka matlab thread chal raha hai ya chal sakta hai. `blocked` ka matlab woh lock pe khada hai jo doosra thread abhi pakde hai.

```java ThreadStateAnswer.java run
public class ThreadStateAnswer {
    public static void main(String[] args) throws Exception {
        Thread fresh = new Thread(() -> { });
        // Sample each state name without leaving a thread parked
        System.out.println(fresh.getState());
        System.out.println(Thread.currentThread().getState());
        Object gate = new Object();
        Thread blocked = new Thread(() -> {
            synchronized (gate) {
                gate.notifyAll();
            }
        });
        synchronized (gate) {
            blocked.start();
            while (blocked.getState() != Thread.State.BLOCKED) {
                Thread.onSpinWait();
            }
            System.out.println(blocked.getState());
        }
        blocked.join();
        Object lock = new Object();
        Thread parked = new Thread(() -> {
            synchronized (lock) {
                lock.notifyAll();
                try {
                    lock.wait();
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        synchronized (lock) {
            parked.start();
            lock.wait();
        }
        while (parked.getState() != Thread.State.WAITING) {
            Thread.onSpinWait();
        }
        System.out.println(parked.getState());
        synchronized (lock) {
            lock.notifyAll();
        }
        parked.join();
        fresh.start();
        fresh.join();
        System.out.println(fresh.getState());
    }
}
```

```output
NEW
RUNNABLE
BLOCKED
WAITING
TERMINATED
```
:::

3. `start` aur `run` mein farak kya hai? `run` seedha call karne pe output `worker` phir `main` dikhe to bhi galti kyun ho sakti hai?

:::answer
**Jawab:** `start` JVM se kehta hai body naye thread pe chalao. `run` current thread pe ordinary call hai.

```java StartVsRunAnswer.java run
public class StartVsRunAnswer {
    public static void main(String[] args) throws Exception {
        Thread direct = new Thread(() -> System.out.println("direct:" + Thread.currentThread().getName()));
        // run stays on the caller. start schedules the body on a new thread.
        direct.run();
        Thread started = new Thread(() -> System.out.println("started:" + Thread.currentThread().getName()));
        started.start();
        started.join();
        System.out.println("main:" + Thread.currentThread().getName());
    }
}
```

```output
direct:main
started:Thread-1
main:main
```
:::

## Interview Q&A

:::qa
Thread aur process mein farak kya hai?
---
Process poora program hai, apni memory ke saath. Doosra process uska `count` seedha nahi dekhta. Thread usi process ke andar doosri dhara hai. Heap share hota hai, stack alag hota hai. Isliye do threads ek static `count` ko dekhte hain aur use bigaad bhi sakte hain. `main` bhi ek thread pe chalta hai.
:::

:::qa
start aur run mein farak kya hai?
---
`start` naya thread maangta hai aur uspe `run` chalta hai. `main` agle line pe tab bhi ja sakta hai jab worker abhi kaam kar raha ho. `run` seedha call usi thread pe kaam karta hai jisne call kiya. Naya thread nahi banta. Screen pe order wahi dikh sakta hai, isliye output akela saboot nahi hai.
:::

:::qa
join output ko worker phir main kyun banata hai?
---
`join` tab tak return nahi hota jab tak worker terminated na ho. Worker pehle print karta hai, phir khatam hota hai. Uske baad hi `main` apna `println` chalaata hai. Order wada hai. `join` ke dauran main waiting hai. Worker runnable se terminated tak jaata hai. Bina `join` ke `main` pehle print ho sakta hai.
:::

:::qa
sleep is chapter ke sample mein kyun nahi hai?
---
`sleep` current thread ko time ke liye rokta hai. Yeh timed waiting hai. Yeh doosre thread ke khatam hone ka proof nahi hai. Log sleep se ummeed karte hain ki worker print kar chuka hoga. Slow run pe woh ummeed toot jaati hai. Expected output time pe depend karne lagta hai. Intezaar `join` se hota hai.
:::

:::qa
Race condition count pe kaise hoti hai?
---
`count = count + 1` padho, jodo, likho. Do threads ek hi number padh sakte hain aur dono wahi agla number likh sakte hain. Do jod mein se ek kho jaata hai. 2000 ki jagah koi chhota number aa sakta hai, aur agle run pe doosra. Isliye bina lock ka program yahan run sample nahi hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Concurrency](https://docs.oracle.com/javase/tutorial/essential/concurrency/index.html)
2. [Defining and starting a thread](https://docs.oracle.com/javase/tutorial/essential/concurrency/runthread.html)
3. [Synchronization](https://docs.oracle.com/javase/tutorial/essential/concurrency/sync.html)
4. [ThreadLocal](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/ThreadLocal.html)
5. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
6. [Join](https://docs.oracle.com/javase/tutorial/essential/concurrency/join.html)
