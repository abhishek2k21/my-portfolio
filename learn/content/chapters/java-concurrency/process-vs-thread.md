---
title: "Process aur thread"
slug: process-vs-thread
section: java-concurrency
description: "Process ki apni memory hoti hai. Threads usi JVM ka heap share karte hain aur apna stack rakhte hain."
tags: ["process", "thread", "heap", "stack"]
code: java
template: concept
---

## Why it matters

Java Core mein aapne ek thread start ki thi aur ek shared counter update kiya tha. Woh counter ek hi JVM process ke andar tha, isliye doosra operating-system process us number ko seedha nahi dekh sakta. Har thread apne local variables alag rakhta hai, isliye same naam ke do variables asal mein do alag slots hote hain. Interviewer aksar poochta hai ki static field kahan rehta hai aur local variable kahan. Asli job mein ek server ki har request thread wahi shared configuration object padhti hai, jabki method ke local variables sirf usi call tak seemit rehte hain.

## Definition

Process ek chal raha program hai jiski apni memory hoti hai, aur operating system us memory ko doosre processes se alag rakhta hai. English mein is boundary ko **address space** kehte hain. Java ka `Thread` usi JVM process ke andar ka ek execution path hai, isliye `Thread.start()` naya address space nahi maangta. Us process ke saare threads ek hi heap share karte hain, jahan `SharedScore.score` jaisa static field dono threads ke liye ek hi `int` ke roop mein rehta hai. Har thread ka apna stack hota hai, jahan `mine` jaisa local variable tab banta hai jab method us thread par chalta hai—isliye worker ka `mine` aur `main` ka `mine` sirf naam share karte hain.

## How it works

### Process alag memory rakhta hai

Jab aap `java SharedScore` chalate ho, operating system ek process banata hai aur JVM uske andar chalta hai. Address space ka matlab hai ki is process ke memory addresses doosre process ke addresses se bilkul alag hain, isliye ek process ki galti ya galat pointer doosre process ke object ko kharab nahi kar sakta. Yahi isolation ka faayda hai: crash, memory, aur open files usi process tak seemit rehte hain jab tak aap khud share na karo. `Thread.start()` is deewar ko nahi todta; woh usi process ke andar ek aur execution path maangta hai. Agar aapko apni memory wala bilkul alag program chalana ho to `ProcessBuilder` se naya process banta hai, jise yeh chapter run nahi karta kyunki yahan sawal ek hi JVM ke andar sharing ka hai.

Do processes koi number tabhi share kar sakte hain jab operating system unhein shared memory, ek file, ya koi pipe de. Java ka static field yeh rasta nahi hai kyunki woh sirf usi process mein dikhta hai—isliye doosri JVM apna `score` zero se shuru karegi aur aapki pehli JVM ka `40` wahan nahi pahunchega.

### Heap ek hai, stack har thread ka hai

Heap woh memory hai jahan objects aur static fields rehte hain. Class load hone par `score` ek baar banta hai aur dono threads usi slot ko padhte aur likhte hain. Assignment `score = 40` nayi copy nahi banati, balki usi `int` ko update karti hai; doosra thread `score + 60` tab `100` likhta hai jab use `40` dikh chuka ho. Kyunki program pehle thread ko `join` karta hai aur phir doosra start karta hai, yeh order pakka rehta hai.

Stack har thread ka alag hota hai kyunki har thread apni method calls alag track karta hai. Method chalte hi us thread ke stack par ek frame banta hai jisme local variables rehte hain, aur frame khatam hote hi woh locals hat jaate hain. Worker ke `run` ka `mine` worker ke stack par hai aur `main` ka `mine` main thread ke stack par—dono ka naam `mine` zaroor hai par slots alag hain, isliye ek mein `2` assign karne se doosre par koi asar nahi padta. Recursion bhi usi thread ke stack ko badhati hai, aur ek thread ka `StackOverflowError` doosre thread ke stack ko nahi bharta. Program counter bhi har thread ka apna hota hai, isliye do threads ek hi method ki alag-alag lines par khade ho sakte hain.

Object hamesha heap par banta hai, chahe uska reference local ho. `Object box = new Object()` mein `box` stack par ek reference hai jabki object khud heap par hai. Doosra thread us object ko tabhi dekh sakta hai jab woh reference kisi static field ya shared object ke zariye us tak pahunche; sirf local reference apne aap doosre stack par nahi jaata.

### Lambda stack slot nahi deti

Lambda `main` ke local variable ko tabhi padh sakti hai jab woh local effectively final ho—matlab use ek hi baar assign kiya gaya ho aur baad mein badla na gaya ho. Compiler badalne wale local ko reject karta hai kyunki lambda aapka stack slot doosre thread ko nahi deti, balki us value ki ek copy capture karti hai. Worker us copy ko padh sakta hai, par `main` ke stack frame mein likh nahi sakta; isliye agar aapko shared number chahiye to field use karo, local variable nahi. Haan, kisi array ya object ka reference capture ho sakta hai, aur kyunki copied reference ab bhi usi ek heap object ki taraf point karta hai, dono threads us object ke fields badal sakte hain.

### start aur join memory ka order dete hain

`start()` se pehle caller ne jo kuch likha hai, nayi thread ki pehli action use dekh sakti hai—is rule ka English naam **happens-before** hai. Kyunki `shared = 1` class load par `start()` se pehle ho chuka hota hai, worker `1` padh kar apna `2` jod deta hai. Successful `join()` iska ulta kaam karta hai: worker ki saari actions `join()` return hone se pehle happen-before hoti hain. Isliye `join()` ke baad `main` `workerLine` padhta hai aur `3` dekhta hai, jabki `join()` se pehle wahi read `0` dekh sakta hai kyunki ho sakta hai write abhi hui hi na ho ya caller ko abhi visible na hui ho. Print isi wajah se `join()` ke baad rakha gaya hai.

`SharedScore` mein pehla thread `40` likhta hai, `main` use `join` karta hai, aur phir doosra thread `60` jodta hai taaki doosre `join` ke baad `100` print ho. Dono threads ko ek saath `score = score + 50` karne dena overlapping write hoga, jise yeh chapter fix nahi karta—woh rule aage ke chapters ka hai. Yahan `join()` order banata hai taaki sharing saaf dikhe aur har run par wahi result aaye.

Yeh bhi yaad rakho ki `main` khud bhi ek thread hai, jiska apna stack hai aur wahi shared heap hai. Jab sirf `main` chal raha ho, tab bhi static field heap par aur local `main` ke stack par hota hai; doosra thread aane par poore process ke liye nayi memory nahi banti, sirf ek naya stack banta hai aur heap wahi rehta hai.

| | Process | Thread |
| --- | --- | --- |
| Kya hai | Apni memory wala chal raha program | Usi process ke andar ka rasta |
| Syntax | `ProcessBuilder` | `new Thread(...).start()` |
| Kab use karo | Alag memory aur alag crash chahiye | Yahi objects share karne hain |
| Speed ya memory | Naya address space | Naya stack, heap wahi |
| Common pitfall | Static field doosri JVM mein dhundhna | Local ko doosre thread pe dikha dena |

Kaun sa chunoon? Yahi JVM ke objects share karne hain to thread. Naya process tab lo jab kaam ko apni memory chahiye.

## Example

Pehla program ek static `score` dono threads ko dikhata hai. Pehla thread `40` likhta hai. Doosra `60` jodta hai. `join` ke baad wali line guess karo.

```java SharedScore.java run
public class SharedScore {
    static int score = 0;
    public static void main(String[] args) throws Exception {
        // one static field is visible to both threads after each join
        Thread first = new Thread(() -> score = 40);
        first.start();
        first.join();
        Thread second = new Thread(() -> score = score + 60);
        second.start();
        second.join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

`score` ek hi slot hai. Pehli assignment `40` likhti hai. Pehla `join` us write ko doosre `start` se pehle dikhata hai. Doosra thread `40 + 60` likhta hai. Doosra `join` print se pehle hai. Isliye line `100` hai. Agar `score` `main` ka local hota, worker use likh hi nahi sakta. Compiler shared local ko tab rokta hai jab woh effectively final na ho.

Doosra program ek shared `1` rakhta hai. Worker apna local `2` jodta hai. `main` apna local `3` jodta hai. Dono lines guess karo.

```java TwoStacks.java run
public class TwoStacks {
    static int shared = 1;
    static int workerLine = 0;
    public static void main(String[] args) throws Exception {
        // the worker local is a different slot from the local in main
        Thread worker = new Thread(() -> {
            int mine = 2;
            workerLine = shared + mine;
        });
        worker.start();
        worker.join();
        int mine = 3;
        System.out.println(workerLine);
        System.out.println(shared + mine);
    }
}
```

**Expected output**

```output
3
4
```

`shared` dono ke liye `1` hai. Worker ka `mine` uske stack pe `2` hai, isliye pehli line `3` hai. `main` ka `mine` doosra slot hai, value `3`, isliye doosri line `4` hai. Worker `main` ke `mine` ko chhu nahi sakta. `workerLine` static hai, isliye `join` ke baad `main` use padh sakta hai. Print worker ke andar nahi hai. Dono lines `join` ke baad hain.

Khud try karo. `SharedScore` mein pehla `join` hata do, aur doosra thread `score + 60` tab kare jab pehli write abhi dikhi na ho. Kya `100` har run pe pakka hai?

:::answer
Pakka nahi. Bina pehle `join` ke doosra thread purana `0` padh sakta hai aur `60` likh sakta hai. `start` sirf yeh promise karta hai ki `start` se pehle ki writes nayi thread ko dikhein. Doosri write ka intezaar `join` karta hai. Is program mein dono `join` isliye hain taaki print `100` ho.
:::

## Common mistakes

- `new Thread` ko naya operating-system process samajhna. Woh usi JVM ka doosra stack hai.
- Yeh expect karna ki local `int` doosre thread ko dikhe. Woh caller ke stack frame mein rehta hai.
- `join` se pehle shared field print karna. Write ho chuki ho, phir bhi caller ko na dikhe.
- Lambda ko stack slot samajhna. Woh effectively final value capture karti hai.
- Do JVM processes mein ek hi static field dhundhna. Har process apni class ki apni copy rakhti hai.

## Summary

- **Address space.** Process ki memory doosre process se alag hoti hai, aur `Thread.start` naya process nahi maangta.
- **Shared heap.** Static field ek baar banta hai, isliye dono threads `SharedScore.score` padhte hain.
- **Private stack.** Har thread ke locals alag frame mein rehte hain, chahe naam `mine` same ho.
- **Join.** Successful `join` worker ki writes ko `join` ke baad ke code tak dikhata hai.
- **Capture.** Lambda value ki copy pakadti hai, aur shared number ke liye field chahiye.

Agla chapter Thread aur Runnable hai. Wahan `start`, `run`, aur `join` alag-alag calls hain.

## Practice

1. `SharedScore` kya print karta hai, aur doosra thread `40` kahan se padhta hai?

:::answer
Program `100` print karta hai. `score` ek static field hai, heap pe, dono threads ke liye ek slot. Pehla thread `40` likhta hai. Pehla `join` us write ko doosre thread se pehle visible banata hai. Doosra thread `60` jodta hai. Doosra `join` print se pehle hota hai.
:::

2. `TwoStacks` do alag lines kyun print karta hai jab `shared` dono jagah `1` hai?

:::answer
`shared` ek hi field hai. `mine` do locals hain. Worker wale local ki value `2` hai, isliye `workerLine` `3` banta hai. `main` wale local ki value `3` hai, isliye doosri line `4` hai. Worker `main` ke frame mein nahi likh sakta. `join` ke baad hi `main` `workerLine` padhta hai.
:::

## Interview Q&A

:::qa
Thread.start kya banata hai?
---
Woh usi JVM process ke andar ek thread schedule karta hai. Naya address space nahi banta. Naya thread heap share karta hai aur apna stack rakhta hai. Naya process `ProcessBuilder` se banta hai, `Thread.start` se nahi.
:::

:::qa
static int kahan rehta hai, aur local int kahan?
---
Static field class ke saath heap pe rehta hai. Is process ke threads use padh sakte hain. Local us thread ke stack frame mein rehta hai jo method chala raha hai. Same naam ke do locals do variables hain. Doosra thread unhe tab tak nahi dekhta jab tak value kisi shared field mein na ho.
:::

:::qa
Successful join memory ke baare mein kya kehta hai?
---
Joined thread ki har action caller ke aage badhne se pehle happen-before hoti hai. Isliye `main` `join` ke baad worker ki write padh sakta hai. `join` se pehle wahi read purani value dekh sakti hai. Print un threads ke baad rakho jin ki likhai line ko chahiye.
:::

:::qa
Lambda kisi local ko kaise pakadti hai?
---
Woh effectively final local ki value capture karti hai. Woh doosre thread ko aapke stack slot mein likhne nahi deti. Jo local baad mein badle, compiler use capture karne nahi deta. Shared counter chahiye to field use karo. Reference capture ho to dono threads wahi heap object dekh sakte hain.
:::
