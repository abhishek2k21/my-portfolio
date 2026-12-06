---
title: ExecutorService
slug: executor-service
section: java-concurrency
description: "ExecutorService ko order 12 aur amount 100 se samjho, kyunki pool worker reuse karta hai aur shutdown ke bina process rukta nahi."
tags: [executor, future, shutdown]
---

## Introduction

ExecutorService woh rule hai jo backend interview mein zor se bolna chahiye. ExecutorService tasks ki queue aur workers ka pool hai. Aap har kaam pe naya Thread nahi banate. Ek tasveer jo madad karti hai: do cooks pehle se kitchen mein hain. Har parcel ke liye naya cook hire nahi hota. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Pool aur naya thread, submit aur Future, shutdown, Ek worker ka order. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: shutdown bhool gaye to worker user thread zinda rehta hai aur program print ke baad bhi band nahi hota. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Pool aur naya thread

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Pool aur naya thread
subtitle: Jaise Amazon order 12 pool se amount le dikhaye
nodes: Task | Worker | Again
captions: submit | runs | stays alive
pill: ok | focus
step: 1. Task | Order 12 aur amount 100 is node Task pe rakho. Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. | focus: 0
step: 2. Worker | Ab Worker pe jao aur sample chalao. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai. | focus: 1
step: 3. Again | Akhiri node Again pe boundary check karo. Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Naya thread har task pe mehnga hai. Pool thread ko kaam ke baad zinda rakhta hai. Execution chhoti hai: order 12, amount 100. Order 12 ki task amount 100 return karti hai, ek hi worker use chalata hai. Uske baad Pool aur naya thread woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Pool size unlimited chhod doge to phir se bahut threads ban jayenge. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Pool aur naya thread kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Reuse

:::steps
title: Reuse
subtitle: Jaise Amazon aur Reuse
nodes: Task | Worker | Again
captions: submit | runs | stays alive
pill: ok | focus
step: 1. Task | Order 12 aur amount 100 is node Task pe rakho. Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. | focus: 0
step: 2. Worker | Ab Worker pe jao aur sample chalao. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai. | focus: 1
step: 3. Again | Akhiri node Again pe boundary check karo. Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. | focus: 2
:::

Reuse ka matlab yeh hai. Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Reuse poora nahi hota. Naam Reuse ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 1.2 Queue

:::steps
title: Queue
subtitle: Jaise Amazon aur Queue
nodes: Submit | Queue | Worker
captions: task in | waits | picks it
pill: ok | focus
step: 1. Submit | Order 12 aur amount 100 is node Submit pe rakho. Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai. | focus: 0
step: 2. Queue | Ab Queue pe jao aur sample chalao. Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai. | focus: 1
step: 3. Worker | Akhiri node Worker pe boundary check karo. Unbounded queue memory kha sakti hai. Reject policy soch kar chuno. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai. Is walk ka naam Queue hai. Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Unbounded queue memory kha sakti hai. Reject policy soch kar chuno. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Queue ko edge ke bina chhodna nahi chahiye.

## 2. submit aur Future

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: submit aur Future
subtitle: Jaise Amazon order 12 ka result Future se aaye dikhaye
nodes: Submit | Future | Later
captions: now | handle | get
pill: ok | focus
step: 1. Submit | Order 12 aur amount 100 is node Submit pe rakho. Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. | focus: 0
step: 2. Future | Ab Future pe jao aur sample chalao. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai. | focus: 1
step: 3. Later | Akhiri node Later pe boundary check karo. Future ko ignore kar doge to exception task ke andar kho jayegi. | focus: 2
:::

Ek hi order ki kahani rakho. submit turant Future deta hai. get us Future pe wait karta hai aur result lata hai. Hisaab ya status check zor se bolo. Order 12 ki task 100 return karti hai aur get wahi 100 deta hai. Amount 100 wala yeh concrete line hi submit aur Future padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. get bina timeout ke hamesha ruk sakta hai agar task atak jaye. Phir success sample dobara bolo: order 12, amount 100, naam submit aur Future. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam submit aur Future ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.1 Receipt

:::steps
title: Receipt
subtitle: Jaise Amazon aur Receipt
nodes: Submit | Future | Later
captions: now | handle | get
pill: ok | focus
step: 1. Submit | Order 12 aur amount 100 is node Submit pe rakho. Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. | focus: 0
step: 2. Future | Ab Future pe jao aur sample chalao. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai. | focus: 1
step: 3. Later | Akhiri node Later pe boundary check karo. Future ko ignore kar doge to exception task ke andar kho jayegi. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai. Yahi Receipt hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Future ko ignore kar doge to exception task ke andar kho jayegi. Amount 100 ko Receipt ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Receipt ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program Receipt ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java SingleWorker.java run
public class SingleWorker {
    public static void main(String[] args) throws Exception {
        // One worker runs the task. get waits, then shutdown lets the process end.
        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();
        java.util.concurrent.Future<Integer> future = pool.submit(() -> 100);
        int amount = future.get();
        pool.shutdown();
        System.out.println("order 12 amount " + amount);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 2.2 get phir aage

:::steps
title: get phir aage
subtitle: Jaise Amazon aur get phir aage
nodes: Get | 100 | Next
captions: wait | value | continue
pill: ok | focus
step: 1. Get | Order 12 aur amount 100 is node Get pe rakho. get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho. | focus: 0
step: 2. 100 | Ab 100 pe jao aur sample chalao. Order 12 ka amount 100 get se milta hai, phir print hota hai. | focus: 1
step: 3. Next | Akhiri node Next pe boundary check karo. Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka amount 100 get se milta hai, phir print hota hai. Right side pe naam get phir aage likho. get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap get phir aage samjha rahe ho.

## 3. shutdown

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: shutdown
subtitle: Jaise Amazon order 12 ke baad pool band ho dikhaye
nodes: Running | Shutdown | Reject
captions: finish | close door | new fails
pill: ok | focus
step: 1. Running | Order 12 aur amount 100 is node Running pe rakho. Shutdown ke baad submit RejectedExecutionException de sakta hai. | focus: 0
step: 2. Shutdown | Ab Shutdown pe jao aur sample chalao. Order 12 amount 100 wala result pehle le lo, phir door band karo. | focus: 1
step: 3. Reject | Akhiri node Reject pe boundary check karo. Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 get ke baad shutdown hota hai aur program ruk jata hai. Is walk ka naam shutdown hai. shutdown nayi task lena band karta hai. Jo andar hai use khatam hone deta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. shutdownNow interrupt karta hai. Use tabhi lo jab kaam chhodna ho, result ke baad nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. shutdown ko edge ke bina chhodna nahi chahiye.

### 3.1 Nayi task nahi

:::steps
title: Nayi task nahi
subtitle: Jaise Amazon aur Nayi task nahi
nodes: Running | Shutdown | Reject
captions: finish | close door | new fails
pill: ok | focus
step: 1. Running | Order 12 aur amount 100 is node Running pe rakho. Shutdown ke baad submit RejectedExecutionException de sakta hai. | focus: 0
step: 2. Shutdown | Ab Shutdown pe jao aur sample chalao. Order 12 amount 100 wala result pehle le lo, phir door band karo. | focus: 1
step: 3. Reject | Akhiri node Reject pe boundary check karo. Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. | focus: 2
:::

Reviewer poochta hai ki Nayi task nahi ek request pe kya badalta hai. Shutdown ke baad submit RejectedExecutionException de sakta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 wala result pehle le lo, phir door band karo. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Nayi task nahi ka happy path hai. Phir yeh break lagao: Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. Dono check boli hui answer mein hone chahiye. Naam Nayi task nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Process ruk sake

:::steps
title: Process ruk sake
subtitle: Jaise Amazon aur Process ruk sake
nodes: Worker | User | End
captions: non daemon | keeps jvm | shutdown
pill: ok | focus
step: 1. Worker | Order 12 aur amount 100 is node Worker pe rakho. Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain. | focus: 0
step: 2. User | Ab User pe jao aur sample chalao. Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata. | focus: 1
step: 3. End | Akhiri node End pe boundary check karo. shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown. | focus: 2
:::

Rule ko ek baar chala kar seekho. Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata. Uske baad Process ruk sake woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Process ruk sake kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Ek worker ka order

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Ek worker ka order
subtitle: Jaise Amazon order 12 ke adds ek hi worker pe dikhaye
nodes: First | Second | Same
captions: 60 | 40 | one worker
pill: ok | focus
step: 1. First | Order 12 aur amount 100 is node First pe rakho. Ek worker queue ko order mein khali karta hai. Doosra task pehle wale ke beech mein nahi ghushta. | focus: 0
step: 2. Second | Ab Second pe jao aur sample chalao. Order 12 ki ek task 60 phir 40 jodti hai aur total 100 deti hai. | focus: 1
step: 3. Same | Akhiri node Same pe boundary check karo. Do alag tasks do workers pe ho to 40 pehle chal sakta hai. Single worker pe nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. 60 aur 40 ek hi task mein jude to order 12 ka total 100 fixed hai. Right side pe naam Ek worker ka order likho. Single thread executor tasks ko submit order mein chalata hai kyunki worker ek hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Do workers pe order ka wada nahi hota. Wahan lock ya atomic alag se chahiye. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Ek worker ka order samjha rahe ho.

### 4.1 Submit order

:::steps
title: Submit order
subtitle: Jaise Amazon aur Submit order
nodes: First | Second | Same
captions: 60 | 40 | one worker
pill: ok | focus
step: 1. First | Order 12 aur amount 100 is node First pe rakho. Ek worker queue ko order mein khali karta hai. Doosra task pehle wale ke beech mein nahi ghushta. | focus: 0
step: 2. Second | Ab Second pe jao aur sample chalao. Order 12 ki ek task 60 phir 40 jodti hai aur total 100 deti hai. | focus: 1
step: 3. Same | Akhiri node Same pe boundary check karo. Do alag tasks do workers pe ho to 40 pehle chal sakta hai. Single worker pe nahi. | focus: 2
:::

Shabd aur asar alag karo. Shabd Submit order hai. Ek worker queue ko order mein khali karta hai. Doosra task pehle wale ke beech mein nahi ghushta. Order 12 ki ek task 60 phir 40 jodti hai aur total 100 deti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Do alag tasks do workers pe ho to 40 pehle chal sakta hai. Single worker pe nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Submit order ko handle karna hai. Naam Submit order ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program Submit order ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java SubmitOrder.java run
public class SubmitOrder {
    public static void main(String[] args) throws Exception {
        // A single worker runs the two adds in submit order, so the result is 100.
        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();
        java.util.concurrent.Future<Integer> future = pool.submit(() -> {
            int total = 0;
            total += 60;
            total += 40;
            return total;
        });
        int total = future.get();
        pool.shutdown();
        System.out.println("total " + total + " order 12");
    }
}
```

**Expected output**

```output
total 100 order 12
```

### 4.2 Do workers alag baat

:::steps
title: Do workers alag baat
subtitle: Jaise Amazon aur Do workers alag baat
nodes: Pool | Race | Need
captions: many | possible | lock
pill: ok | focus
step: 1. Pool | Order 12 aur amount 100 is node Pool pe rakho. Jaise hi workers ek se zyada hue, submit order result order nahi rehta. | focus: 0
step: 2. Race | Ab Race pe jao aur sample chalao. Order 12 amount 100 ko do workers update karen to atomic ya lock wapas chahiye. | focus: 1
step: 3. Need | Akhiri node Need pe boundary check karo. Single thread executor ko concurrency ka ilaaj mat samjho. Woh sirf order deta hai, scale nahi. | focus: 2
:::

Ek hi order ki kahani rakho. Jaise hi workers ek se zyada hue, submit order result order nahi rehta. Hisaab ya status check zor se bolo. Order 12 amount 100 ko do workers update karen to atomic ya lock wapas chahiye. Amount 100 wala yeh concrete line hi Do workers alag baat padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Single thread executor ko concurrency ka ilaaj mat samjho. Woh sirf order deta hai, scale nahi. Phir success sample dobara bolo: order 12, amount 100, naam Do workers alag baat. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Reuse means the thread does not die It waits for the next. | Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai.
line: The queue matters when every worker is busy The task stands in. | Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai.
line: A Future is a receipt Whether the work is running or queued,. | Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai.
line: get does not go to the next line until the result arrives. | get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho.
line: After shutdown, submit can throw RejectedExecutionException. | Shutdown ke baad submit RejectedExecutionException de sakta hai.
line: Pool threads are user threads They keep the JVM alive. | Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pool aur naya thread.** Reuse ka matlab yeh hai. Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. submit aur Future.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai. Yahi Receipt hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. shutdown.** Reviewer poochta hai ki Nayi task nahi ek request pe kya badalta hai. Shutdown ke baad submit RejectedExecutionException de sakta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 wala result pehle le lo, phir door band karo. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Ek worker ka order.** Shabd aur asar alag karo. Shabd Submit order hai. Ek worker queue ko order mein khali karta hai. Doosra task pehle wale ke beech mein nahi ghushta. Order 12 ki ek task 60 phir 40 jodti hai aur total 100 deti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Reuse ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. Sample: Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai.

1. Inputs likho: order id 12 aur amount 100. Node Task yahi sample hai.
2. Rule lagao: Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai.
3. Sample ka result nikaalo: Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai.
4. Uske baad boundary likho: Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai.

**Edges:** Boundary: Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Queue ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai. Sample: Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai.

1. Inputs likho: order id 12 aur amount 100. Node Submit yahi sample hai.
2. Rule lagao: Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai.
3. Sample ka result nikaalo: Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai.
4. Uske baad boundary likho: Unbounded queue memory kha sakti hai. Reject policy soch kar chuno.

**Edges:** Boundary: Unbounded queue memory kha sakti hai. Reject policy soch kar chuno. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Receipt amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. Sample: Order 12 amount 100 receipt pe likha aata hai jab task return karti hai.

1. Inputs likho: order id 12 aur amount 100. Node Submit yahi sample hai.
2. Rule lagao: Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai.
3. Sample ka result nikaalo: Order 12 amount 100 receipt pe likha aata hai jab task return karti hai.
4. Uske baad boundary likho: Future ko ignore kar doge to exception task ke andar kho jayegi.

**Edges:** Boundary: Future ko ignore kar doge to exception task ke andar kho jayegi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. get phir aage ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho. Sample: Order 12 ka amount 100 get se milta hai, phir print hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Get yahi sample hai.
2. Rule lagao: get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho.
3. Sample ka result nikaalo: Order 12 ka amount 100 get se milta hai, phir print hota hai.
4. Uske baad boundary likho: Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna.

**Edges:** Boundary: Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Nayi task nahi ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Shutdown ke baad submit RejectedExecutionException de sakta hai. Sample: Order 12 amount 100 wala result pehle le lo, phir door band karo.

1. Inputs likho: order id 12 aur amount 100. Node Running yahi sample hai.
2. Rule lagao: Shutdown ke baad submit RejectedExecutionException de sakta hai.
3. Sample ka result nikaalo: Order 12 amount 100 wala result pehle le lo, phir door band karo.
4. Uske baad boundary likho: Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai.

**Edges:** Boundary: Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Process ruk sake sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain. Sample: Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata.

1. Inputs likho: order id 12 aur amount 100. Node Worker yahi sample hai.
2. Rule lagao: Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain.
3. Sample ka result nikaalo: Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata.
4. Uske baad boundary likho: shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown.

**Edges:** Boundary: shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

ExecutorService pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Amazon ka koi private number mat likhna.

## Q&A

:::qa
Receipt kya hai, ek aisi definition mein jo fresher dohra sake?
---
Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Future ko ignore kar doge to exception task ke andar kho jayegi. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
get phir aage ko order 12 aur amount 100 pe kaise dry-run karoge?
---
get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka amount 100 get se milta hai, phir print hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Nayi task nahi ki boundary ignore kare to kaun sa bug ship hota hai?
---
Shutdown ke baad submit RejectedExecutionException de sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala result pehle le lo, phir door band karo. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Process ruk sake ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Reuse samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Queue ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Unbounded queue memory kha sakti hai. Reject policy soch kar chuno. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

