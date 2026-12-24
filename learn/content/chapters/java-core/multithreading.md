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

Khud try karo. `worker.run()` aur `worker.start()` ke baad `join()`. Kaun si line `main` hai? Kaun si `Thread-0`?

:::answer
run() main print karta hai, kyunki woh current thread use karta hai. start() phir join() Thread-0 print karta hai, nayi thread. join intezaar karta hai taaki doosri line kho na jaaye. Usi Thread pe start do baar throw karta hai. Doosri run ke liye naya Thread chahiye.
:::

## Common mistakes

- `run` call karke maan lena ki nayi thread start ho gayi.
- Ek `Thread` pe `start` do baar call karna.
- Do threads se print karke order ko contract maan lena.
- Shared `int` ko bina `synchronized` update karna.
- Yeh ummeed rakhna ki `Callable.call` khud worker start kare.
- Doosra gate, aur yeh hairani ki uska lock pehle ko cover nahi karta.

## Summary

- **run.** `worker.run()` `main` print karta hai. Aap caller pe rahe.
- **start.** `start` phir `join` `Thread-0` print karta hai. Kaam nayi thread pe chala.
- **join.** Intezar print ko order deta hai. Bina uske line mit sakti hai.
- **synchronized.** Ek gate pe do enter 2 pe khatam hote hain. Lock gate hai.
- **call.** `Callable.call` `main` pe 21 return karta hai. Pool agla chapter hai.

Aage pool task chalata hai. Concurrent map do fees rakhta hai. Do locks hamesha ek hi order mein liye jaate hain.

## Practice

1. `worker.run()` phir `worker.start()` aur `worker.join()`, aur runnable current thread ka naam print karta hai. Do lines kya hain?

:::answer
main, phir Thread-0. run us thread ko use karta hai jisne use call kiya, jo main hai. start is program ki pehli extra thread banata hai, naam Thread-0. join us thread ka intezaar karta hai taaki doosra print main aage badhne se pehle ho. Naam stable hain kyunki har program apni process mein chalta hai.
:::

2. Do threads ek gate pe `synchronized enter` call karti hain, phir dono join hoti hain, phir `inside()` print hota hai. Number kya hai?

:::answer
2. Har enter ek jodta hai, aur lock do jod ko ek write mein girne se rokta hai. Print main pe hai dono join ke baad, isliye updates ke beech nahi aata. Bina synchronized method wala gate count kho sakta hai. Yeh nahi khota.
:::

## Interview Q&A

:::qa
start aur run mein farak kya hai?
---
start runtime se kehta hai ki run nayi thread pe chale. run current thread pe ordinary method call hai. WhoRuns mein run main print karta hai aur start Thread-0. join nayi thread ka intezaar karta hai taaki doosri line output ka hissa ho. Ek hi Thread pe start do baar IllegalThreadStateException throw karta hai. Kaam phir chalana ho to naya Thread banao.
:::

:::qa
enter synchronized kyun hai?
---
inside = inside + 1 field padhta hai aur wapas likhta hai. Do threads dono purani value padh sakti hain aur dono wahi nayi value likh sakti hain, isliye ek entry gayab ho jati hai. enter pe synchronized poore method ke liye gate object ka lock rakhta hai. Doosri thread intezaar karti hai. Dono join ke baad count 2 hai. Doosre gate object ka doosra lock hai aur yeh field usse safe nahi hoti.
:::

:::qa
Callable Runnable se alag kaise hai?
---
Runnable.run void return karta hai aur checked exception throw nahi karta. Callable.call value return karta hai aur Exception throw kar sakta hai. CallNow main thread pe call karta hai aur 21 print karta hai, phir main. Call worker start nahi karta. ExecutorService, jo Callable submit karke Future return karta hai, agla chapter hai. Yeh chapter sirf interface aur seedha call dikhata hai.
:::

:::qa
Count print karne se pehle join kyun?
---
start tab return karta hai jab thread schedule ho jaye, jab enter khatam ho tab nahi. Bina join ke main pe print dono add se pehle chal sakta hai, ya unke beech. join tab tak rukta hai jab tak us thread ka run return na kare. Do join, phir ek println, line 2 ko race ki jagah fact banate hain. Who-runs program bhi join karta hai taaki Thread-0 main khatam hone se pehle print ho.
:::

:::qa
Thread pe method reference kya karta hai?
---
gate::enter bound reference hai. Gate chuna hai, aur thread uspe enter call karti hai. Yeh Runnable se milta hai, kyunki enter void return karta hai aur koi argument nahi leta. Yeh wahi idea hai jo method-references chapter mein System.out::println tha. Lock phir bhi synchronized method hai. Reference sirf yeh chunta hai ki kaun si method chale.
:::
