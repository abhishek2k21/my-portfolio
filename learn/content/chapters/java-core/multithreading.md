---
title: Multithreading
slug: multithreading
section: java-core
description: start kaam nayi thread pe chalata hai. run caller pe rehta hai. synchronized do enter ko ek counter pe update karata hai.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

Ek single thread par entries ginna bilkul aasaan hai, lekin jaise hi doosra thread bhi count badhane lage, galti ho sakti hai. Agar dono threads ek hi number padh lein aur wahi naya number wapas likh dein, to ek entry gayab ho jati hai. Interview mein `start` versus `run`, bina return value wala `Runnable`, value return karne wala `Callable`, aur shared update par `synchronized` zaroor poocha jata hai. Asli job mein: do entry gates ek hi shared counter ko update kar rahe hain, aur dono ke enter hone ke baad final total print hota hai.

## Definition

`Thread` execution ka ek alag rasta hai, jabki `Runnable` woh kaam hai jo chalana hai (`run` kuch return nahi karta aur checked exception throw nahi karta). `start` JVM se kehta hai ki `run` ko ek naye thread par chalaye, jabki khud `run` call karne par woh current thread par hi ek aam method ki tarah chal jata hai. `synchronized` lagane ka matlab hai ki ek waqt par sirf ek hi thread us object ke us method mein ghus sakta hai—doosre thread ko tab tak rukna padta hai jab tak pehla update poora na kar le.

Chhota example: `worker.run()` `main` print karta hai, jabki `worker.start()` ke baad `join()` karne par `Thread-0` print hota hai.

## How it works

### start aur run

`new Thread(runnable)` likhne se kaam shuru nahi hota; woh sirf `Thread` object banata hai. Us par `worker.run()` call karne se `Runnable` current thread par hi chalta hai, isliye `Thread.currentThread().getName()` `main` deta hai. `worker.start()` ek naya thread schedule karta hai—jiska naam yahan `Thread-0` hai, is program ka pehla extra thread. `join()` `main` thread ko tab tak rokta hai jab tak `Thread-0` ka `run` khatam na ho jaaye; `join()` ke bina `main` pehle hi khatam ho sakta hai ya output ka order bigad sakta hai.

Pehla program nested-classes chapter wali anonymous class use karta hai taaki `run` method saaf dikhe, halanki lambda bhi chalega kyunki `Runnable` mein sirf ek hi abstract method hai. Ek hi `Thread` object par do baar `start()` kabhi mat call karo—usse `IllegalThreadStateException` aata hai; dubara chalane ke liye naya `Thread` banana padta hai.

### Shared counter

`Gate.enter()` mein `inside = inside + 1` ek step mein nahi hota: pehle `inside` padha jata hai, phir `1` joda jata hai, aur phir wapas likha jata hai. Do threads beech mein aakar dono `0` padh sakte hain aur dono `1` likh sakte hain, jisse ek entry kho jati hai. `enter()` par `synchronized` lagane se poore method ke liye `Gate` object ka lock mil jata hai, isliye doosra thread intezaar karta hai. Dono `join()` khatam hone ke baad `gate.inside()` pakka `2` hota hai.

Yahan threads `gate::enter` se bane hain, jo ek bound method reference hai—yaani `gate` object pehle se fix hai aur dono threads usi ek `Gate` par `enter` call karte hain. Dhyaan rahe ki `synchronized` ek specific object par lock lagata hai: agar do alag `Gate` objects hon, to unke locks bhi alag honge aur woh ek doosre ko nahi rokenge.

### Callable, ab bhi isi thread pe

`Runnable.run` `void` return karta hai, jabki `Callable<Integer>` ka `call()` method ek value (jaise `21`) return kar sakta hai aur `Exception` bhi throw kar sakta hai. `task.call()` ko seedha call karna ab bhi `main` thread par hi chalta hai, bilkul `run()` ki tarah. `Callable` ko kisi worker thread par chalane ke liye thread pool chahiye, jo agle chapter mein aayega; yahan hum ise seedha call kar rahe hain taaki bina pool ke return value dikh sake.

Do threads ke print se kisi fixed order ki ummeed mat rakho jab tak aap `join()` karke uske baad print na karo. `WhoRuns` mein `run()` `start()` se pehle hota hai aur `join()` `main` ke aage badhne se pehle, isliye `main` hamesha `Thread-0` se pehle print hota hai. `SafeCount` mein `main` dono threads ke `join()` ke baad hi `inside()` print karta hai.

| | Runnable | Callable | synchronized |
| --- | --- | --- | --- |
| Kya hai | Bina result ka kaam | Jo kaam value return kare | Method mein ek waqt pe ek thread |
| Syntax | `void run()` | `Integer call()` | `synchronized void enter()` |
| Kab use karo | Side effect, log ki line | Fee, count jo wapas chahiye | Ek object pe shared counter |
| Speed ya memory | Har start pe naya Thread | Wahi, jab tak pool na ho | Lock woh object hai |
| Common pitfall | run call karke sochna ki thread start ho gayi | Sochna ki call khud thread start karta hai | Lock bhoolna aur increment khona |

Kaun sa chunoon? Result nahi chahiye to `Runnable` aur `start`. Result isi thread pe chahiye to `Callable.call`. Field jise do threads update karein, us method pe `synchronized` jo use update kare.

Data race compile error nahi hai. Program sahi dikh sakta hai aur phir bhi count gira sakta hai. Sample lock use karta hai taaki printed 2 asli total ho. Agla chapter pool aur concurrent map jodata hai. Woh simple counter ke liye is lock ki jagah nahi leta.

## Example

Thread ka naam, phir locked count. Lines guess karo.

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

`run()` `main` print karta hai kyunki caller main hai. `start()` phir `join()` `Thread-0` print karta hai. Yeh is program ki pehli extra thread hai. `SafeCount` ek gate share karta hai. Har `enter` gate ke lock ke neeche ek jodta hai. Dono join print se pehle khatam hote hain. Line 2 hai. Yeh 1 aur 2 ki race nahi hai.

`call` value return karta hai aur main pe rehta hai jab tak pool na ho.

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

Khud try karo: agar aap `worker.run()` call karein aur phir `worker.start()` ke saath `join()` karein, to kaun si line `main` print karegi aur kaun si `Thread-0`?

:::answer
`worker.run()` `main` print karta hai kyunki woh current thread par hi chalta hai, jabki `worker.start()` aur `join()` naye thread par chal kar `Thread-0` print karta hai. `join()` lagane se `main` intezaar karta hai taaki doosri line miss na ho. Ek hi `Thread` object par do baar `start()` call karne se exception aati hai—dubara chalane ke liye naya `Thread` banana padta hai.
:::

## Common mistakes

- `run()` ko seedha call karke yeh maan lena ki naya thread start ho gaya hai.
- Ek hi `Thread` instance par do baar `start()` call karna, jisse `IllegalThreadStateException` aata hai.
- Do threads se bina `join()` ya synchronization ke print karke fixed output order ki ummeed rakhna.
- Shared `int` field ko bina `synchronized` (ya atomic type) ke multiple threads se update karna.
- Yeh sochna ki `Callable.call()` bina `ExecutorService` ke khud-ba-khud worker thread start kar dega.
- Ek doosra `Gate` object banana aur ummeed karna ki uska lock pehle object ke counter ko protect karega.

## Summary

- **Seedha `run()`.** `worker.run()` caller thread par hi chalta hai aur `main` print karta hai.
- **`start()` se naya thread.** `worker.start()` ke baad `join()` karne par kaam naye thread par chalta hai aur `Thread-0` print hota hai.
- **`join()` se order.** `join()` `main` thread ko worker ke khatam hone tak rokta hai taaki output sahi order mein mile.
- **`synchronized` se safety.** Ek hi `Gate` par do `enter()` calls safely `2` tak pahunchti hain kyunki ek waqt par sirf ek thread lock pakadta hai.
- **`Callable` se return value.** `Callable.call()` yahan `main` par `21` return karta hai; ise thread pool ke saath chalana agle chapter mein aayega.

Aage pool task chalata hai, concurrent map do fees rakhta hai, aur do locks hamesha ek hi order mein liye jaate hain.

## Practice

1. Aap `worker.run()`, phir `worker.start()` aur `worker.join()` call karte hain, aur `Runnable` current thread ka naam print karta hai. Do lines kya print hongi?

:::answer
Pehle `main`, phir `Thread-0`. `run()` usi thread par chalta hai jisne use call kiya (`main`), jabki `start()` is program ka pehla extra thread (`Thread-0`) banata hai. `join()` lagane se `main` `Thread-0` ke print poora karne tak intezaar karta hai.
:::

2. Do threads ek hi `Gate` object par `synchronized enter()` call karti hain, phir dono join hoti hain, aur uske baad `inside()` print hota hai. Output kya hoga?

:::answer
`2`. Har `enter()` `1` jodta hai, aur `synchronized` lock dono threads ko ek saath `0` padh kar ek doosre ka update overwrite karne se rokta hai. Kyunki `main` dono `join()` poore hone ke baad print karta hai, isliye final total hamesha `2` milta hai.
:::

## Interview Q&A

:::qa
start() aur run() mein kya farak hai?
---
`start()` JVM se kehta hai ki naya thread banakar us par `run()` chalaye, jabki `run()` ko seedha call karna current thread par ek normal method call hai. `WhoRuns` mein `worker.run()` `main` print karta hai aur `worker.start()` `Thread-0` (aur `join()` uska intezaar karta hai). Ek hi `Thread` par do baar `start()` call karne se `IllegalThreadStateException` aata hai; dubara chalane ke liye naya `Thread` banana padta hai.
:::

:::qa
enter() ko synchronized kyun rakha gaya hai?
---
`inside = inside + 1` ek read-modify-write step hai, single atomic operation nahi. Lock ke bina do threads ek saath `0` padh kar `1` likh sakti hain, jisse ek increment kho jata hai. `enter()` par `synchronized` lagane se poore method ke liye `Gate` object ka lock mil jata hai aur doosri thread ko intezaar karna padta hai, jisse dono joins ke baad count pakka `2` aata hai. Alag `Gate` object ka apna alag lock hota hai.
:::

:::qa
Callable Runnable se kaise alag hai?
---
`Runnable.run()` `void` return karta hai aur checked exception throw nahi kar sakta, jabki `Callable.call()` ek value return kar sakta hai aur `Exception` throw kar sakta hai. `CallNow` mein `task.call()` seedha `main` par chalta hai aur `21` phir `main` print karta hai. Background thread par `Callable` chalane aur `Future` paane ke liye ise `ExecutorService` mein submit karte hain, jo agle chapter mein hai.
:::

:::qa
Count print karne se pehle join() kyun call karte hain?
---
`start()` thread schedule hote hi return ho jata hai, `enter()` khatam hone ka intezaar nahi karta. Agar `main` bina `join()` ke print kare, to woh dono threads ke update se pehle ya beech mein chal sakta hai. Dono `join()` calls poori hone ke baad `inside()` print karne se pakka final value `2` milti hai.
:::

:::qa
Thread par gate::enter method reference kya karta hai?
---
`gate::enter` ek bound method reference hai jo us specific `gate` object se juda hai, isliye dono threads usi ek `gate` par `enter()` call karti hain. Kyunki `enter()` koi argument nahi leta aur `void` return karta hai, yeh `Runnable` ke `run()` signature se match karta hai. Thread safety ab bhi `enter()` ke `synchronized` hone se aati hai; method reference sirf target method batata hai.
:::
