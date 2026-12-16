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

Java Core mein `run` ne caller ka naam print kiya tha aur `start` ne nayi thread ka naam. Yahan wahi farak boolean hai, taaki line kisi generated name pe na tike. Task aur worker alag objects hain. `run` seedha call schedule nahi banata. `join` ke bina agli line worker ki likhai se race karti hai. Interviewer `start`, `run`, aur `join` alag-alag maangta hai. Asli job mein request ka kaam task object mein hota hai, aur jo thread use chalaye woh baad mein badal sakta hai.

## Definition

`Runnable` kaam hai. Usme `run` method hota hai, bina result ke. `Thread` woh worker hai jo is kaam ko chala sakta hai. English mein task aur worker yahi do words hain. `new Thread(task)` sirf object banata hai. Kaam tab tak nahi chalta. `worker.run()` task ko isi thread pe call karta hai jisne `run` likha. `worker.start()` scheduler se nayi thread maangta hai aur wahi task uspe chalata hai. `worker.join()` caller ko tab tak rokta hai jab tak worker khatam na ho. Chhota example: pehli call caller pe `true` likhti hai, `start` ke baad wali call `false`.

## How it works

### Object pehle, schedule baad mein

`Thread` ka constructor task save karta hai. State `NEW` rehti hai. Is state mein task chala hi nahi. `start` state ko aage badalta hai aur runtime se ek thread maangta hai. Doosri `start` `IllegalThreadStateException` deti hai, kyunki thread ek baar hi shuru hota hai. Khatam hone ke baad state `TERMINATED` hoti hai. Wahi object dubara start nahi ho sakta. Doosri baar kaam chahiye to naya `Thread` banao. Yeh samples doosri `start` call nahi karte, isliye exception yahan print nahi hoti.

`Thread` khud `Runnable` implement karta hai. Isliye `Thread` pe `run` method hota hai. Woh method andar wale task ko call karta hai. Aap `run` khud call karo to yeh ek aam method call hai. Call stack caller ka hi rehta hai. Nayi thread nahi banti. Java Core mein isliye naam `main` tha. Yahan `Thread.currentThread() == caller` `true` hai. `start` ke baad wahi comparison `false` hai, kyunki task doosri thread pe chala. Hum naam print nahi karte. Comparison ka result har run pe wahi rehta hai.

`start` se pehle caller ki writes nayi thread ki pehli action se pehle happen-before hoti hain. Task jo fields `start` se pehle set ho chuki hon, unhe dekh sakti hai. Scheduler yeh second nahi batata ki thread kab chalegi. Aap `start` ke turant baad yeh assume mat karo ki task likh chuka hai.

### join wahi wait hai jo print ko stable rakhta hai

`join` tab return hota hai jab worker ka `run` return ho chuka ho, ya worker exception se mar chuka ho. Worker ki har action us return se pehle happen-before hai. `JoinSequence` isi pe tikta hai. Worker `saved` append karta hai. `main` `join` ke baad hi ` sent` append karta hai. `StringBuilder` concurrent calls ke liye safe nahi hai. Yahan dono append overlap nahi karte, kyunki doosra append `join` ke baad hai. `join` se upar wahi append kar do to line `saved sent` ka promise toot sakta hai. Kabhi `sent` pehle aa jaye, kabhi builder beech mein phat jaye. Sample woh order nahi chalata.

`join()` bina time ke wait karta hai. Timeout wala `join` miliseconds maangta hai. Yeh chapter use nahi karta, kyunki output sleep ya clock pe nahi tikna chahiye. Worker khatam hota hai, phir line banti hai. `join` `InterruptedException` throw kar sakta hai. `main` `throws Exception` likhta hai, isliye sample usko pakadta nahi.

Task ke andar exception `main` tak aam throw ki tarah nahi aati. Worker thread khatam ho jati hai. `join` phir bhi return ho jata hai. Exception ka object caller ke haath mein nahi aata. Jo result aur exception ek saath wapas aaye, woh pool ka `Future` hai. Woh baad ke chapter ka topic hai. Yahan itna hai ki `join` khatam hone ka wait hai, result ka dabba nahi.

### Daemon process ko zinda nahi rakhta

`setDaemon(true)` `start` se pehle call hota hai. Daemon thread JVM ko zinda nahi rakhta. Jab sirf daemon threads bach jaayein, process exit kar sakta hai, chahe unka `run` beech mein ho. Non-daemon thread process ko tab tak rokta hai jab tak woh khatam na ho. Yeh samples daemon nahi hain. Woh `join` hote hain, isliye `main` kaam poora hone se pehle aage nahi badhta. Daemon ko isliye chhupa hua logger chahiye hota hai, request ka jawab nahi. Request wala worker non-daemon rehna chahiye, ya phir aap `join` se uska jawab lo.

Task ko `Thread` ki subclass mat banao jab kaam sirf `run` ho. `Runnable` alag object hai. Kal wahi task doosre worker ko de sakte ho. Worker badlega, kaam ka code nahi. Lambda `Runnable` tab hai jab ek hi method ho. `run` wahi method hai. Pehla program lambda isliye use karta hai.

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
