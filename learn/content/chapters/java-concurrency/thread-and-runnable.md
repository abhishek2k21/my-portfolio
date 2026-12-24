---
title: "Thread aur Runnable"
slug: thread-and-runnable
section: java-concurrency
description: "Runnable task hai. start use schedule karta hai. run caller pe chalta hai. join worker ka wait karta hai."
tags: ["thread", "runnable", "start", "join"]
code: java
template: concept
---

## Why it matters

Java Core mein `run()` ne caller ka naam print kiya tha aur `start()` ne nayi thread ka naam. Yahan wahi farak ek boolean se dikhaya gaya hai taaki output kisi generated thread name par depend na kare. Task aur worker do alag objects hain: seedha `run()` call karne se nayi thread schedule nahi hoti, aur `join()` ke bina agli line worker ki likhai se race karne lagti hai. Interviewer poochta hai ki `start()`, `run()`, aur `join()` teen alag calls kaise hain. Asli job mein request ka kaam ek task object mein rakha jaata hai, jisse baad mein aap badal sakte ho ki kaun si thread ya pool use chalaye.

## Definition

`Runnable` woh kaam hai jisme `run()` method hota hai aur koi return value nahi hoti, jabki `Thread` woh worker hai jo us kaam ko chalata hai—English mein inhein **task** aur **worker** kehte hain. `new Thread(task)` sirf ek object banata hai; kaam abhi shuru nahi hota. `worker.run()` task ko usi thread par chala deta hai jisne call ki, jabki `worker.start()` scheduler se nayi thread maang kar task ko wahan chalata hai. `worker.join()` caller ko tab tak rokta hai jab tak worker khatam na ho jaye. Chhota example: `worker.run()` caller par hone ki wajah se `true` record karta hai, aur `worker.start()` ke baad wahi check `false` deta hai.

## How it works

### Object pehle, schedule baad mein

`Thread` ka constructor task ko store karta hai aur thread ko `NEW` state mein rakhta hai, yani kaam abhi chala nahi hai. `start()` state ko aage badhata hai aur runtime se ek nayi thread maangta hai. Ek hi thread object par doosri baar `start()` call karne par `IllegalThreadStateException` aata hai kyunki thread sirf ek baar start ho sakta hai; kaam khatam hone par state `TERMINATED` ho jaati hai aur dubara chalane ke liye naya `Thread` banana padta hai.

`Thread` khud `Runnable` implement karta hai, isliye uspar `run()` method hota hai jo andar rakhe task ko call karta hai. Agar aap khud `run()` call karo, to woh ek aam method call ki tarah caller ke hi stack par chalta hai aur koi nayi thread nahi banti. Yahi wajah hai ki `Thread.currentThread() == caller` `worker.run()` ke baad `true` aur `worker.start()` ke baad `false` aata hai—hum naam print karne ke bajaye reference compare karte hain taaki output har run par same rahe.

`start()` se pehle caller ne jo writes ki hain, woh nayi thread ki pehli action se pehle happen-before hoti hain, isliye task `start()` se pehle set ki gayi fields ko dekh sakta hai. Lekin scheduler yeh pakka nahi batata ki nayi thread kis exact waqt par chalegi, isliye `start()` ke turant baad wali line mein yeh maan kar mat chalo ki task apna kaam likh chuka hoga.

### join wahi wait hai jo print ko stable rakhta hai

`join()` tab return hota hai jab worker ka `run()` poora ho jaye ya worker exception se ruk jaye, aur worker ki har action `join()` return hone se pehle happen-before hoti hai. `JoinSequence` isi par bharosa karta hai: worker `"saved"` append karta hai aur `main` `join()` ke baad hi `" sent"` jodta hai. Kyunki `StringBuilder` concurrent calls ke liye safe nahi hai, agar aap doosra append `join()` se upar rakh do to `"saved sent"` ki guarantee toot sakti hai—kabhi `"sent"` pehle aa sakta hai ya `StringBuilder` beech mein corrupt ho sakta hai.

Bina argument wala `join()` bina time limit ke wait karta hai, jabki timeout wala `join` milliseconds maangta hai (yahan use nahi kiya gaya taaki output clock par na tike). Kyunki `join()` `InterruptedException` throw kar sakta hai, sample ko chhota rakhne ke liye `main` par `throws Exception` likha gaya hai.

Task ke andar aayi exception `main` tak aam `throw` ki tarah nahi pahunchti: worker thread band ho jaati hai, `join()` phir bhi return kar jaata hai, aur exception caller ke haath mein nahi aati. Result ke saath exception wapas laane ke liye thread pool ka `Future` use hota hai, jo aage ke chapter mein aayega.

### Daemon process ko zinda nahi rakhta

`start()` se pehle `setDaemon(true)` call karne se thread daemon ban jaati hai, matlab woh akeli JVM ko zinda nahi rakhti. Jab sirf daemon threads bachein, to process turant exit kar sakta hai chahe unka `run()` beech mein hi ho; non-daemon thread process ko tab tak roke rakhti hai jab tak woh khatam na ho. In samples ki threads non-daemon hain aur joined hain taaki `main` kaam poora hone se pehle aage na badhe. Daemon thread background logging jaise kaamon ke liye theek hai, lekin request ka jawab dene wala worker non-daemon hona chahiye ya aapko `join()` se uska kaam poora hone ka wait karna chahiye.

Jab kaam sirf `run()` likhna ho, to `Thread` ko subclass mat karo. `Runnable` ko alag task object rakhne se aap kal wahi kaam kisi doosre worker ya pool ko de sakte ho bina task ka code badle. Kyunki `Runnable` mein sirf ek method (`run`) hota hai, aap uski jagah seedha lambda likh sakte ho—isi liye pehle example mein lambda use hua hai.

| | run | start | join |
| --- | --- | --- | --- |
| Kya hai | Task isi thread pe | Task nayi thread pe schedule | Worker ke khatam hone ka wait |
| Syntax | `worker.run()` | `worker.start()` | `worker.join()` |
| Kab use karo | Kaam caller pe hi rakhna ho | Kaam alag stack pe chahiye | Worker ki likhai ke baad aage badhna ho |
| Speed ya memory | Naya stack nahi | Naya stack | Caller tab tak ruka rehta hai |
| Common pitfall | Sochna ki thread ban gayi | Doosri call exception deti hai | `join` se pehle shared text padhna |

Kaun sa chunoon? Alag stack chahiye to `start`, phir `join`, phir woh print jo worker ki likhai pe tike. `run` tab jab task isi thread pe chalani ho.

## Example

Pehli line `run` ke baad hai. Doosri line `start` aur `join` ke baad hai. Dono booleans guess karo. `true` ka matlab task caller pe chali.

```java StartVersusRun.java run
public class StartVersusRun {
    public static void main(String[] args) throws Exception {
        // run stays on the caller; start moves the task off the caller
        Thread caller = Thread.currentThread();
        boolean[] onCaller = new boolean[1];
        Thread worker = new Thread(() -> onCaller[0] = Thread.currentThread() == caller);
        worker.run();
        System.out.println(onCaller[0]);
        worker.start();
        worker.join();
        System.out.println(onCaller[0]);
    }
}
```

**Expected output**

```output
true
false
```

`worker.run()` lambda ko `main` pe chalata hai. Comparison `true` hai. Phir `start` wahi lambda nayi thread pe chalata hai. Comparison `false` hai. `join` doosri print se pehle hai, isliye `false` tab print hota hai jab assignment ho chuki ho. `run` ne thread ki state `NEW` hi chhodi, isliye uske baad `start` ek baar allowed hai.

Worker `saved` likhta hai. `main` space aur `sent` tab jodta hai jab `join` return ho. Poori line guess karo.

```java JoinSequence.java run
public class JoinSequence {
    public static void main(String[] args) throws Exception {
        // the second append happens after join, so the text is stable
        StringBuilder box = new StringBuilder();
        Thread worker = new Thread(() -> box.append("saved"));
        worker.start();
        worker.join();
        box.append(" sent");
        System.out.println(box);
    }
}
```

**Expected output**

```output
saved sent
```

Queue mein pehle worker chalta hai, phir `main` aage badhta hai. `join` isi wait ka naam hai. Doosra append pehle nahi chal sakta, kyunki woh `join` ke baad ki line hai. Builder ka text `saved sent` hai. Koi doosra order is file mein hai hi nahi.

Khud try karo. `StartVersusRun` mein `start` hata do aur sirf `run` chhod do. Doosri line kya hoti, aur task nayi thread pe chalti hai?

:::answer
Doosri line hoti hi nahi, kyunki doosri assignment `start` ke task mein hai. Sirf `run` caller pe `true` likhti hai. Nayi thread nahi banti. `Thread` object bana hona schedule nahi hai. Schedule `start` karta hai.
:::

## Common mistakes

- `run` call karke yeh maan lena ki worker start ho gaya. Comparison phir bhi caller pe `true` rehta hai.
- Ek hi `Thread` pe `start` do baar call karna. Doosri call `IllegalThreadStateException` deti hai.
- `join` se pehle shared builder padhna. Worker ne abhi likha na ho, yeh ho sakta hai.
- `setDaemon(true)` ko `start` ke baad call karna. Woh `IllegalThreadStateException` deta hai.
- Non-daemon worker ko chhod kar yeh expect karna ki process khatam ho jayega.

## Summary

- **Task aur worker.** `Runnable` kaam hai. `Thread` use chala sakta hai. Constructor akela kaam nahi chalata.
- **run.** Seedha `run` caller pe rehta hai. Naya stack nahi banta.
- **start.** `start` task ko nayi thread pe schedule karta hai, aur ek object pe ek hi baar chal sakta hai.
- **join.** Successful `join` worker ki har action ke baad hota hai, isliye agli likhai safe hai.
- **Daemon.** Daemon JVM ko zinda nahi rakhta. Yeh samples `join` karte hain aur non-daemon rehte hain.

Agla chapter Race aur synchronized hai. Wahan do threads ek hi purana number padh kar ek update kho dete hain.

## Practice

1. `StartVersusRun` ki kaun si call `true` print karwati hai, aur kaun si `false`?

:::answer
`worker.run()` caller pe chalti hai, isliye pehli line `true` hai. `worker.start()` task ko doosri thread pe le jati hai, isliye comparison `false` hai. `join` us `false` ko print se pehle pakka karta hai. Naam yahan print nahi hota.
:::

2. `JoinSequence` `saved sent` kyun print karta hai, `sent saved` kyun nahi?

:::answer
Worker pehle `saved` append karta hai. `main` ` sent` tab append karta hai jab `join` return ho chuka ho. Doosra append pehle wali line nahi hai. `StringBuilder` yahan isliye safe hai kyunki dono append ek saath nahi chalte.
:::

## Interview Q&A

:::qa
Task aur worker mein kya farak hai?
---
Task `Runnable` hai, ya woh lambda jo `run` ban jaye. Worker `Thread` hai. Constructor task ko save karta hai aur chalaata nahi. `start` worker se task chalwata hai. Baad mein wahi task kisi aur worker ko diya ja sakta hai. Task khud schedule nahi hota.
:::

:::qa
run seedha call karne pe nayi thread kyun nahi banti?
---
`run` ek aam method hai. Call usi thread pe rehti hai jisne method call kiya. `Thread` object pehle se bana ho, phir bhi state `NEW` rehti hai jab tak `start` na ho. Is sample mein pehli comparison `true` hai, kyunki task caller pe chali.
:::

:::qa
start ek baar kyun hai, aur join print se pehle kyun hai?
---
Doosri `start` `IllegalThreadStateException` deti hai. Thread `NEW` se aage nikal chuki hoti hai. `join` tab return hota hai jab worker khatam ho, aur worker ki writes us return se pehle visible hoti hain. Result ko pehle padhna race hai, chahe ek run theek dikhe.
:::

:::qa
Daemon thread process ko kaise khatam karne deta hai?
---
Daemon thread JVM ko zinda nahi rakhta. Jab non-daemon threads khatam ho jayein, process exit kar sakta hai. `setDaemon` `start` se pehle hota hai. Yeh samples non-daemon rehte hain aur `join` hote hain, isliye kaam print se pehle poora hota hai.
:::
