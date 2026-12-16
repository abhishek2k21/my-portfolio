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

Java Core mein aapne ek thread start ki thi aur ek shared counter update kiya tha. Woh counter ek hi JVM process ke andar tha. Doosra operating-system process us number ko seedha nahi dekh sakta. Har thread apna local rakhta hai, isliye same naam ke do variables do slots hain. Interviewer poochta hai ki static field kahan baithta hai aur local kahan. Asli job mein ek server ki har request thread wahi configuration object padhti hai, aur method ka variable us call ke paas hi rehta hai.

## Definition

Process ek chal raha program hai. Uski apni memory hoti hai. Operating system us memory ko doosre process se alag rakhta hai. English mein is boundary ko address space kehte hain. Java ka `Thread` usi JVM process ke andar ka rasta hai. `Thread.start` naya address space nahi maangta. Us process ke threads heap share karte hain. Static field us shared heap pe rehta hai. `SharedScore.score` dono threads ke liye ek hi `int` hai. Har thread ka apna stack hota hai. `mine` jaisa local tab banta hai jab method us thread pe chale. Worker ka `mine` aur `main` ka `mine` sirf naam share karte hain.

## How it works

### Process alag memory rakhta hai

Jab aap `java SharedScore` chalate ho, operating system ek process banata hai. Us process ke andar JVM rehta hai. Address space ka matlab yeh hai ki is process ke addresses doosre process ke addresses nahi hain. Ek process ka bura pointer doosre process ka object bigaad nahi sakta. Yahi isolation ka reason hai. Crash, alag memory, aur alag file handles ek process ke andar rehte hain jab tak aap jaan kar share na karo. `Thread.start` yeh isolation nahi todta. Woh usi process mein ek aur execution path maangta hai. Naya process `ProcessBuilder` se banta hai. Woh alag program hai, apni memory ke saath. Yeh chapter use chalaata nahi, kyunki yahan sawal JVM ke andar ki sharing ka hai.

Do processes ek number tab share karte hain jab operating system shared memory, ek file, ya koi pipe de. Java ka static field yeh rasta nahi hai. Static field usi process mein dikhta hai. Isliye doosri JVM apna `score` zero se shuru karegi. Aapki pehli JVM ka `40` us tak nahi pahunchega.

### Heap ek hai, stack har thread ka hai

Heap woh memory hai jahan objects aur static fields rehte hain. Class load hone pe `score` ek baar banta hai. Dono threads usi slot ko padhte aur likhte hain. Assignment `score = 40` nayi copy nahi banati. Wohi int badalta hai. Doosra thread `score + 60` tab `100` likhta hai jab use `40` dikh chuka ho. Program pehle thread ko `join` karta hai, phir doosra start karta hai, taaki yeh order pakka ho.

Stack alag hota hai kyunki har thread ki apni calls hoti hain. Method chalte hi ek frame banta hai. Local variables us frame mein rehte hain. Frame khatam hote hi locals chale jaate hain. Worker ke `run` ka `mine` worker ke stack pe hai. `main` ka `mine` main thread ke stack pe hai. Dono ka naam `mine` hai. Dono slots alag hain. Ek ko `2` assign karne se doosra `3` nahi banta. Recursion bhi usi stack ko gehra karti hai. Ek thread ka `StackOverflowError` doosre thread ka stack nahi bharata. Program counter bhi har thread ka hota hai. Do threads ek hi method ki alag lines pe khade ho sakte hain.

Object heap pe banta hai, chahe reference local ho. `Object box = new Object()` mein `box` stack pe ek reference hai. Object khud heap pe hai. Doosra thread us object ko tabhi dekhta hai jab reference us tak pahunche. Static field yeh reference share kar sakti hai. Sirf local reference doosre stack pe apne aap nahi jaata.

### Lambda stack slot nahi deti

Lambda main ke local ko tab padh sakti hai jab woh local effectively final ho. Matlab assignment ek baar ho, aur lambda ke baad dubara na ho. Compiler badalne wale local ko reject karta hai. Jo value lambda pakadti hai, woh capture hai. Woh aapka stack slot doosre thread ko nahi deta. Worker us copy ko padhta hai. Woh `main` ke frame mein likh nahi sakta. Shared number chahiye to field likho, local nahi. Array ya object ka reference capture ho sakta hai. Reference ki copy phir bhi ek hi heap object dikhati hai. Us object ke fields dono threads chhu sakte hain. Yahi wajah hai ki shared counter field hota hai.

### start aur join memory ka order dete hain

`start` se pehle caller ne jo likha, nayi thread ki pehli action use dekh sakti hai. Is rule ka English naam happens-before hai. `shared = 1` class load pe ho chuka hai, `start` se pehle. Isliye worker `1` padh kar apna `2` jodta hai. Successful `join` ka matlab ulta hai. Worker ki saari actions `join` ke return se pehle happen-before hain. `main` `join` ke baad `workerLine` padhta hai aur `3` dekhta hai. `join` se pehle wahi read `0` dekh sakti hai, kyunki write abhi hui hi na ho, ya ho kar bhi caller ko na dikhi ho. Print isi liye `join` ke baad hai.

Pehla thread `40` likhta hai. `main` use `join` karta hai. Phir doosra thread `60` jodta hai. Doosra `join` print se pehle hai. Isliye line `100` hai. Dono threads ko ek saath `score = score + 50` karne dena overlapping write hai. Uska result yahan fix nahi kiya jaata. Woh rule agle chapters ka hai. Yahan order `join` se banta hai, taaki sharing dikhe aur number har run pe wahi ho.

`main` bhi ek thread hai. Uska stack alag hai. Uska heap wahi hai. Jab sirf `main` chal raha ho, tab bhi static field heap pe hai aur local stack pe. Doosra thread aane pe nayi memory poori process ki nahi banti. Naya stack banta hai, aur heap wahi rehta hai.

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
