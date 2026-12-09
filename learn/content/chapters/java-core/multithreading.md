---
title: Multithreading
slug: multithreading
section: java-core
description: start kaam nayi thread pe chalata hai. run caller pe rehta hai. synchronized do enter ko ek counter pe update karata hai. Callable.call value isi thread pe return karta hai.
tags: [thread, runnable, synchronized]
template: concept
---

## Why it matters

Ek thread pe entries ginne wala gate padhne mein aasaan hai aur doosri thread ke jodte hi galat ho sakta hai. Count ek value skip kar sakta hai agar dono threads wahi number padhein aur dono use wapas likhein. Interviewer `start` versus `run` chahta hai, bina result wala `Runnable`, ek value return karne wala `Callable`, aur shared update pe `synchronized`. Asli job mein: do turnstile, ek counter, aur print tab jab dono enter kar chuke hon.

## Definition

`Thread` execution ka rasta hai. `Runnable` kaam hai, `run` method bina result aur bina checked exception ke. `start` runtime se kehta hai ki `run` nayi thread pe chale. `run` khud call karna current thread pe rehta hai. `synchronized` ka matlab hai us object pe us method ke andar ek waqt pe ek thread.

Ek slip pe do log wahi tally mark likhte socho. Dono "1" padhein aur dono "2" likhein to slip 2 kehti hai aur ek insaan nahi gina gaya. Slip pe lock ka matlab doosra insaan intezaar kare jab tak pehla mark khatam na kare.

Chhota example: `worker.run()` `main` print karta hai. `worker.start()` phir `join` `Thread-0` print karta hai.

## How it works

### start aur run

`new Thread(runnable)` kaam nahi chalata. Woh sirf thread object banata hai. Us object pe `run()` runnable ko current thread pe call karta hai, isliye `Thread.currentThread().getName()` `main` hai. `start()` kaam schedule karta hai. Nayi thread ka naam `Thread-0` hai, is program ki pehli thread ke liye. `join()` tab tak rukta hai jab tak us thread ka `run` return na ho, isliye print race nahi hai. `join` ke bina main thread line aane se pehle khatam ho sakti hai, ya lines us order mein aa sakti hain jise test band nahi kar sakta. Yeh sample join karta hai, phir program khatam hota hai.

Anonymous class nested-classes chapter ka form hai. Runnable ka ek method hai. Lambda bhi `Runnable` se milta, kyunki `run` single abstract method hai. Pehla program anonymous class use karta hai taaki `run` method page pe dikhe.

Ek hi `Thread` pe `start` do baar `IllegalThreadStateException` throw karta hai. Doosri run ke liye naya `Thread` banao. Sample ek baar start karta hai.

### Shared counter

`Gate.enter` `inside = inside + 1` karta hai. Do threads us read aur write ko beech mein kaat sakti hain. Dono 0 padh sakti hain, dono 1 likh sakti hain, aur gate 1 insaan batata hai. `enter` pe `synchronized` poore method ke liye gate object ka lock leta hai. Doosri thread intezaar karti hai. Dono `join` ke baad `inside()` 2 hai. Print threads ke bahar hai, main pe, dono join ke baad, isliye ek line hai aur woh 2 hai.

Threads `gate::enter` se banti hain. Woh method reference method-references chapter ka bound form hai. Gate object pehle se chuna hai. Har thread usi gate pe `enter` call karti hai.

`synchronized` class pe magic stamp nahi hai. Woh ek object pe method ya block ki hifazat karta hai. Doosre gate ka doosra lock hai. Do gates pe do threads ek doosre ka intezaar nahi karti. Is program mein ek gate hai.

### Callable, ab bhi isi thread pe

`Runnable.run` void return karta hai. `Callable<Integer>` ka `call` 21 return kar sakta hai. `task.call()` khud call karna `main` pe chalta hai, jaise `run()` chala tha. Naam `main` print hota hai. Jo pool `call` ko worker pe chalaye, woh agla chapter hai. Yeh chapter interface aur seedha call dikhata hai taaki return value pool ke bina dikhe. `call` `Exception` throw kar sakta hai. `main` `throws Exception` likhta hai.

Do threads se print karke fixed order ki ummeed mat rakho jab tak pehle `join` na karo aur baad mein print karo. Safe-count program ek baar print karta hai, dono join ke baad. Who-runs program `run` ke andar print karta hai, par `run()` `start()` se pehle hota hai, aur `join()` main aage badhne se pehle hota hai, isliye dono naam order mein hain.

| | Runnable | Callable | synchronized |
| --- | --- | --- | --- |
| Kya hai | Bina result ka kaam | Jo kaam value return kare | Method mein ek waqt pe ek thread |
| Syntax | `void run()` | `Integer call()` | `synchronized void enter()` |
| Kab use karo | Side effect, log ki line | Fee, count jo wapas chahiye | Ek object pe shared counter |
| Speed ya memory | Har start pe naya Thread | Wahi, jab tak pool na ho | Lock woh object hai |
| Common pitfall | run call karke sochna ki thread start ho gayi | Sochna ki call khud thread start karta hai | Lock bhoolna aur increment khona |

Kaun sa chunoon? Result nahi, `Runnable` aur `start`. Result isi thread pe chahiye, `Callable.call`. Field jise do threads update karein, us method pe `synchronized` jo use update kare.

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

`run()` `main` print karta hai kyunki caller main hai. `start()` phir `join()` `Thread-0` print karta hai, is program ki pehli thread. `SafeCount` ek gate share karta hai. Har `enter` gate ke lock ke neeche ek jodta hai. Dono join print se pehle khatam hote hain, isliye line 2 hai, 1 aur 2 ki race nahi.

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

Khud try karo. `worker.run()` aur `worker.start()` ke baad `join()`. Kaun si line `main` hai, aur kaun si `Thread-0`?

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

Aage pool task chalata hai, concurrent map do fees rakhta hai, aur do locks hamesha ek hi order mein liye jaate hain.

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
