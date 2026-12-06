---
title: "Thread aur Runnable"
slug: thread-and-runnable
section: java-concurrency
description: "Thread aur Runnable ko order 12 aur amount 100 se samjho, kyunki task alag hai aur worker alag hai, aur start join se pehle return ho jata hai."
tags: [runnable, thread, join]
---

## Introduction

Thread aur Runnable woh rule hai jo backend interview mein zor se bolna chahiye. Runnable woh kaam hai jo run method mein likha hai. Thread woh worker hai jo us kaam ko schedule karta hai. Ek tasveer jo madad karti hai: recipe alag hai, cook alag hai. Recipe ko counter pe rakh dena cooking nahi hai. Cook ko start karna padta hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Runnable, Thread, join, start turant return. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: run ko seedha call karoge to naya thread nahi banta. start ke bina join ka koi worker nahi hota. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Runnable

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Runnable
subtitle: Jaise Ola order 12 ka task amount set kare dikhaye
nodes: Task | Run | Box
captions: runnable | writes | 100
pill: ok | focus
step: 1. Task | Order 12 aur amount 100 is node Task pe rakho. Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. | focus: 0
step: 2. Run | Ab Run pe jao aur sample chalao. Order 12 ka task amount 100 box mein rakhta hai. | focus: 1
step: 3. Box | Akhiri node Box pe boundary check karo. Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Runnable ek interface hai jisme run method hota hai. Woh kuch return nahi karta. Execution chhoti hai: order 12, amount 100. Task order 12 ke box mein amount 100 likhta hai. Uske baad Runnable woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Runnable se result wapas nahi aata. Result chahiye to shared box ya Future use karo. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Runnable kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Task

:::steps
title: Task
subtitle: Jaise Ola aur Task
nodes: Task | Run | Box
captions: runnable | writes | 100
pill: ok | focus
step: 1. Task | Order 12 aur amount 100 is node Task pe rakho. Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. | focus: 0
step: 2. Run | Ab Run pe jao aur sample chalao. Order 12 ka task amount 100 box mein rakhta hai. | focus: 1
step: 3. Box | Akhiri node Box pe boundary check karo. Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. | focus: 2
:::

Task ka matlab yeh hai. Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ka task amount 100 box mein rakhta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Task poora nahi hota.

Yeh program Task ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java RunnableAmount.java run
public class RunnableAmount {
    public static void main(String[] args) throws Exception {
        // Runnable is the task. Thread is the worker. join makes the print stable.
        int[] amount = {0};
        Runnable task = () -> amount[0] = 100;
        Thread worker = new Thread(task);
        worker.start();
        worker.join();
        System.out.println("order 12 amount " + amount[0]);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 1.2 Return nahi

:::steps
title: Return nahi
subtitle: Jaise Ola aur Return nahi
nodes: Run | Void | Box
captions: method | no result | side write
pill: ok | focus
step: 1. Run | Order 12 aur amount 100 is node Run pe rakho. run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye. | focus: 0
step: 2. Void | Ab Void pe jao aur sample chalao. Order 12 amount 100 box mein likha jata hai, return value mein nahi. | focus: 1
step: 3. Box | Akhiri node Box pe boundary check karo. Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 box mein likha jata hai, return value mein nahi. Is walk ka naam Return nahi hai. run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Return nahi ko edge ke bina chhodna nahi chahiye.

## 2. Thread

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Thread
subtitle: Jaise Ola order 12 ka worker start ho dikhaye
nodes: Thread | Start | Task
captions: worker | schedule | run
pill: ok | focus
step: 1. Thread | Order 12 aur amount 100 is node Thread pe rakho. Worker OS ko bolta hai is task ko alag stack pe chalao. | focus: 0
step: 2. Start | Ab Start pe jao aur sample chalao. Order 12 ka worker start hone ke baad amount 100 likhta hai. | focus: 1
step: 3. Task | Akhiri node Task pe boundary check karo. Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. | focus: 2
:::

Ek hi order ki kahani rakho. Thread worker hai. start naya thread schedule karta hai. run seedha isi thread pe task chala deta hai. Hisaab ya status check zor se bolo. Order 12 amount 100 tabhi worker pe likhta hai jab start call ho. Amount 100 wala yeh concrete line hi Thread padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. start ko do baar same thread pe call karna illegal state hai. Phir success sample dobara bolo: order 12, amount 100, naam Thread. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Thread ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.1 Worker

:::steps
title: Worker
subtitle: Jaise Ola aur Worker
nodes: Thread | Start | Task
captions: worker | schedule | run
pill: ok | focus
step: 1. Thread | Order 12 aur amount 100 is node Thread pe rakho. Worker OS ko bolta hai is task ko alag stack pe chalao. | focus: 0
step: 2. Start | Ab Start pe jao aur sample chalao. Order 12 ka worker start hone ke baad amount 100 likhta hai. | focus: 1
step: 3. Task | Akhiri node Task pe boundary check karo. Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Worker OS ko bolta hai is task ko alag stack pe chalao. Safe walk mein order 12 aur amount 100 hai. Order 12 ka worker start hone ke baad amount 100 likhta hai. Yahi Worker hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. Amount 100 ko Worker ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Worker ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.2 start, run nahi

:::steps
title: start, run nahi
subtitle: Jaise Ola aur start, run nahi
nodes: start | run | Where
captions: new thread | same thread | different
pill: ok | focus
step: 1. start | Order 12 aur amount 100 is node start pe rakho. start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai. | focus: 0
step: 2. run | Ab run pe jao aur sample chalao. Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati. | focus: 1
step: 3. Where | Akhiri node Where pe boundary check karo. run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati. Right side pe naam start, run nahi likho. start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap start, run nahi samjha rahe ho.

## 3. join

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: join
subtitle: Jaise Ola order 12 pehle phir doosra dikhaye
nodes: Start | Join | Print
captions: go | wait | then see
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Order 12 amount 100 tab print karo jab join return kar de. | focus: 1
step: 3. Print | Akhiri node Print pe boundary check karo. Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Pehla thread first likhta hai, join ke baad doosra second likhta hai, phir order 12 print hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam join hai. join tab tak rukta hai jab tak woh thread khatam na ho. Start ke turant baad print karna race hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. join ke bina log ka order badal sakta hai. Output ko exam mein guarantee mat do. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. join ko edge ke bina chhodna nahi chahiye.

### 3.1 Kaam khatam hone ka wait

:::steps
title: Kaam khatam hone ka wait
subtitle: Jaise Ola aur Kaam khatam hone ka wait
nodes: Start | Join | Print
captions: go | wait | then see
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Order 12 amount 100 tab print karo jab join return kar de. | focus: 1
step: 3. Print | Akhiri node Print pe boundary check karo. Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. | focus: 2
:::

Reviewer poochta hai ki Kaam khatam hone ka wait ek request pe kya badalta hai. join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 tab print karo jab join return kar de. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Kaam khatam hone ka wait ka happy path hai. Phir yeh break lagao: Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. Dono check boli hui answer mein hone chahiye.

### 3.2 Do tasks ka order

:::steps
title: Do tasks ka order
subtitle: Jaise Ola aur Do tasks ka order
nodes: First | Join | Second
captions: write | wait | then next
pill: ok | focus
step: 1. First | Order 12 aur amount 100 is node First pe rakho. Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Second | Akhiri node Second pe boundary check karo. Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta. | focus: 2
:::

Rule ko ek baar chala kar seekho. Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai. Execution chhoti hai: order 12, amount 100. Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Do tasks ka order woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Do tasks ka order kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

Yeh program Do tasks ka order ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java JoinSequence.java run
public class JoinSequence {
    public static void main(String[] args) throws Exception {
        // The second worker starts only after the first join, so the log order is fixed.
        StringBuilder log = new StringBuilder();
        Thread first = new Thread(() -> log.append("first "));
        Thread second = new Thread(() -> log.append("second"));
        first.start();
        first.join();
        second.start();
        second.join();
        System.out.println(log + " order 12");
    }
}
```

**Expected output**

```output
first second order 12
```

## 4. start turant return

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: start turant return
subtitle: Jaise Ola order 12 start ke baad abhi nahi dikhaye
nodes: start | Return | Maybe
captions: ask | now | work later
pill: ok | focus
step: 1. start | Order 12 aur amount 100 is node start pe rakho. start caller ko turant control deta hai. Worker parallel mein chal sakta hai. | focus: 0
step: 2. Return | Ab Return pe jao aur sample chalao. Order 12 amount 100 isliye join ke baad padho, start ke turant baad nahi. | focus: 1
step: 3. Maybe | Akhiri node Maybe pe boundary check karo. Agar CPU busy ho to worker start ke bahut baad chal sakta hai. Timing pe depend mat karo. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 start ke return se pehle bhi likh sakta hai aur baad mein bhi. Join pakka karta hai. Right side pe naam start turant return likho. start return iska matlab nahi ki kaam ho gaya. Iska matlab kaam schedule ho gaya. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Sleep se order pakka nahi hota. Sleep and hope race chhupata hai, mitata nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap start turant return samjha rahe ho.

### 4.1 Schedule hua, khatam nahi

:::steps
title: Schedule hua, khatam nahi
subtitle: Jaise Ola aur Schedule hua, khatam nahi
nodes: start | Return | Maybe
captions: ask | now | work later
pill: ok | focus
step: 1. start | Order 12 aur amount 100 is node start pe rakho. start caller ko turant control deta hai. Worker parallel mein chal sakta hai. | focus: 0
step: 2. Return | Ab Return pe jao aur sample chalao. Order 12 amount 100 isliye join ke baad padho, start ke turant baad nahi. | focus: 1
step: 3. Maybe | Akhiri node Maybe pe boundary check karo. Agar CPU busy ho to worker start ke bahut baad chal sakta hai. Timing pe depend mat karo. | focus: 2
:::

Shabd aur asar alag karo. Shabd Schedule hua, khatam nahi hai. start caller ko turant control deta hai. Worker parallel mein chal sakta hai. Order 12 amount 100 isliye join ke baad padho, start ke turant baad nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Agar CPU busy ho to worker start ke bahut baad chal sakta hai. Timing pe depend mat karo. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Schedule hua, khatam nahi ko handle karna hai.

### 4.2 sleep se order nahi

:::steps
title: sleep se order nahi
subtitle: Jaise Ola aur sleep se order nahi
nodes: Hope | Sleep | Race
captions: still there | hides it | not a fix
pill: ok | focus
step: 1. Hope | Order 12 aur amount 100 is node Hope pe rakho. sleep current thread ko rokta hai. Woh doosre thread ko pehle khatam karne ka wada nahi deta. | focus: 0
step: 2. Sleep | Ab Sleep pe jao aur sample chalao. Order 12 amount 100 ke liye sleep 10 lagana kabhi pass kabhi fail test banata hai. | focus: 1
step: 3. Race | Akhiri node Race pe boundary check karo. Interview mein sleep ko synchronization mat bolna. Join ya lock bolo. | focus: 2
:::

Ek hi order ki kahani rakho. sleep current thread ko rokta hai. Woh doosre thread ko pehle khatam karne ka wada nahi deta. Hisaab ya status check zor se bolo. Order 12 amount 100 ke liye sleep 10 lagana kabhi pass kabhi fail test banata hai. Amount 100 wala yeh concrete line hi sleep se order nahi padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Interview mein sleep ko synchronization mat bolna. Join ya lock bolo. Phir success sample dobara bolo: order 12, amount 100, naam sleep se order nahi. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam sleep se order nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The task is the lambda or class that says what to do. | Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti.
line: run is void You cannot return a result To publish a number. | run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye.
line: The worker tells the OS to run this task on a separate. | Worker OS ko bolta hai is task ko alag stack pe chalao.
line: start asks for a new thread If you call run yourself, it. | start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai.
line: join is a wait It is not a lock It only waits. | join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai.
line: If you start the second only after the first join, the order. | Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Runnable.** Task ka matlab yeh hai. Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ka task amount 100 box mein rakhta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Thread.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Worker OS ko bolta hai is task ko alag stack pe chalao. Safe walk mein order 12 aur amount 100 hai. Order 12 ka worker start hone ke baad amount 100 likhta hai. Yahi Worker hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. join.** Reviewer poochta hai ki Kaam khatam hone ka wait ek request pe kya badalta hai. join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 tab print karo jab join return kar de. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. start turant return.** Shabd aur asar alag karo. Shabd Schedule hua, khatam nahi hai. start caller ko turant control deta hai. Worker parallel mein chal sakta hai. Order 12 amount 100 isliye join ke baad padho, start ke turant baad nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Task ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. Sample: Order 12 ka task amount 100 box mein rakhta hai.

1. Inputs likho: order id 12 aur amount 100. Node Task yahi sample hai.
2. Rule lagao: Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti.
3. Sample ka result nikaalo: Order 12 ka task amount 100 box mein rakhta hai.
4. Uske baad boundary likho: Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai.

**Edges:** Boundary: Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Return nahi ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye. Sample: Order 12 amount 100 box mein likha jata hai, return value mein nahi.

1. Inputs likho: order id 12 aur amount 100. Node Run yahi sample hai.
2. Rule lagao: run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye.
3. Sample ka result nikaalo: Order 12 amount 100 box mein likha jata hai, return value mein nahi.
4. Uske baad boundary likho: Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo.

**Edges:** Boundary: Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Worker amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Worker OS ko bolta hai is task ko alag stack pe chalao. Sample: Order 12 ka worker start hone ke baad amount 100 likhta hai.

1. Inputs likho: order id 12 aur amount 100. Node Thread yahi sample hai.
2. Rule lagao: Worker OS ko bolta hai is task ko alag stack pe chalao.
3. Sample ka result nikaalo: Order 12 ka worker start hone ke baad amount 100 likhta hai.
4. Uske baad boundary likho: Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai.

**Edges:** Boundary: Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. start, run nahi ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai. Sample: Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati.

1. Inputs likho: order id 12 aur amount 100. Node start yahi sample hai.
2. Rule lagao: start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai.
3. Sample ka result nikaalo: Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati.
4. Uske baad boundary likho: run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi.

**Edges:** Boundary: run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Kaam khatam hone ka wait ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. Sample: Order 12 amount 100 tab print karo jab join return kar de.

1. Inputs likho: order id 12 aur amount 100. Node Start yahi sample hai.
2. Rule lagao: join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai.
3. Sample ka result nikaalo: Order 12 amount 100 tab print karo jab join return kar de.
4. Uske baad boundary likho: Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi.

**Edges:** Boundary: Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Do tasks ka order sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai. Sample: Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node First yahi sample hai.
2. Rule lagao: Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai.
3. Sample ka result nikaalo: Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta.

**Edges:** Boundary: Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Thread aur Runnable pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Ola ka koi private number mat likhna.

## Q&A

:::qa
Worker kya hai, ek aisi definition mein jo fresher dohra sake?
---
Worker OS ko bolta hai is task ko alag stack pe chalao. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka worker start hone ke baad amount 100 likhta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
start, run nahi ko order 12 aur amount 100 pe kaise dry-run karoge?
---
start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Kaam khatam hone ka wait ki boundary ignore kare to kaun sa bug ship hota hai?
---
join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tab print karo jab join return kar de. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Do tasks ka order ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai. Is sawal ka sample order 12 aur amount 100 hai. Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Task samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka task amount 100 box mein rakhta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Return nahi ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 box mein likha jata hai, return value mein nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

