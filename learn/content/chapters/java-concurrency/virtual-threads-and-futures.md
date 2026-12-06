---
title: "Virtual threads aur CompletableFuture"
slug: virtual-threads-and-futures
section: java-concurrency
description: "Virtual threads aur CompletableFuture ko order 12 aur amount 100 se samjho, kyunki join ab bhi chahiye aur future ka result tabhi pakka hai jab woh complete ho."
tags: [virtual-threads, completablefuture, join]
---

## Introduction

Virtual threads aur CompletableFuture woh rule hai jo backend interview mein zor se bolna chahiye. Virtual thread Java 21 ka halka thread hai jo carrier platform thread pe chalta hai. CompletableFuture ek result hai jo baad mein ready ho sakta hai aur uspe aage ka kaam jud sakta hai. Ek tasveer jo madad karti hai: ek chhota token counter pe kaam likhwa deta hai, lekin aap tab tak receipt nahi padhte jab tak token complete na ho. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Platform aur virtual, Join ab bhi, CompletableFuture, CPU aur IO. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: virtual thread ko join na karo to main amount 100 se pehle print kar sakta hai. CPU heavy kaam ke liye hazaar virtual threads fayda nahi dete. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Platform aur virtual

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: Platform aur virtual
subtitle: Jaise Netflix order 12 virtual worker pe dikhaye
nodes: OS | Stack | Cost
captions: platform | big | limited
pill: ok | focus
step: 1. OS | Order 12 aur amount 100 is node OS pe rakho. Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. | focus: 0
step: 2. Stack | Ab Stack pe jao aur sample chalao. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi. | focus: 1
step: 3. Cost | Akhiri node Cost pe boundary check karo. Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. | focus: 2
:::

Rule ko ek baar chala kar seekho. Platform thread OS thread hai. Virtual thread uske upar chalane wala halka thread hai. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 virtual thread mein likha jata hai aur join ke baad print hota hai. Uske baad Platform aur virtual woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Blocking call virtual thread pe sasti hai. Lambi CPU calculation ke liye chhota platform pool behtar rehta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Platform aur virtual kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 OS thread

:::steps
title: OS thread
subtitle: Jaise Netflix aur OS thread
nodes: OS | Stack | Cost
captions: platform | big | limited
pill: ok | focus
step: 1. OS | Order 12 aur amount 100 is node OS pe rakho. Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. | focus: 0
step: 2. Stack | Ab Stack pe jao aur sample chalao. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi. | focus: 1
step: 3. Cost | Akhiri node Cost pe boundary check karo. Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. | focus: 2
:::

OS thread ka matlab yeh hai. Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se OS thread poora nahi hota. Naam OS thread ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 1.2 Halka thread

:::steps
title: Halka thread
subtitle: Jaise Netflix aur Halka thread
nodes: Virtual | Carrier | Block
captions: many ok | few OS | park
pill: ok | focus
step: 1. Virtual | Order 12 aur amount 100 is node Virtual pe rakho. Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale. | focus: 0
step: 2. Carrier | Ab Carrier pe jao aur sample chalao. Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai. | focus: 1
step: 3. Block | Akhiri node Block pe boundary check karo. synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai. Is walk ka naam Halka thread hai. Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Halka thread ko edge ke bina chhodna nahi chahiye.

Yeh program Halka thread ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java VirtualAmount.java run
public class VirtualAmount {
    public static void main(String[] args) throws Exception {
        // A virtual thread still needs join, or main could print before the write.
        int[] amount = {0};
        Thread worker = Thread.ofVirtual().start(() -> amount[0] = 100);
        worker.join();
        System.out.println("order 12 amount " + amount[0]);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

## 2. Join ab bhi

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: Join ab bhi
subtitle: Jaise Netflix order 12 virtual pe bhi join dikhaye
nodes: Start | Race | Join
captions: returns | maybe 0 | then 100
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. | focus: 0
step: 2. Race | Ab Race pe jao aur sample chalao. Order 12 amount 100 join ke baad padho. | focus: 1
step: 3. Join | Akhiri node Join pe boundary check karo. Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. | focus: 2
:::

Ek hi order ki kahani rakho. Virtual hone se join ki zaroorat nahi mit-ti. Start ab bhi turant return hota hai. Hisaab ya status check zor se bolo. Bina join ke order 12 amount 100 se pehle 0 print ho sakta hai. Amount 100 wala yeh concrete line hi Join ab bhi padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Daemon jaisa behavior assume mat karo. Join likho jab result chahiye. Phir success sample dobara bolo: order 12, amount 100, naam Join ab bhi. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Join ab bhi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.1 start phir bhi jaldi

:::steps
title: start phir bhi jaldi
subtitle: Jaise Netflix aur start phir bhi jaldi
nodes: Start | Race | Join
captions: returns | maybe 0 | then 100
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. | focus: 0
step: 2. Race | Ab Race pe jao aur sample chalao. Order 12 amount 100 join ke baad padho. | focus: 1
step: 3. Join | Akhiri node Join pe boundary check karo. Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 join ke baad padho. Yahi start phir bhi jaldi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. Amount 100 ko start phir bhi jaldi ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam start phir bhi jaldi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.2 Result ke baad print

:::steps
title: Result ke baad print
subtitle: Jaise Netflix aur Result ke baad print
nodes: Write | Join | Print
captions: 100 | done | line
pill: ok | focus
step: 1. Write | Order 12 aur amount 100 is node Write pe rakho. Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho. | focus: 1
step: 3. Print | Akhiri node Print pe boundary check karo. Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho. Right side pe naam Result ke baad print likho. Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Result ke baad print samjha rahe ho.

## 3. CompletableFuture

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: CompletableFuture
subtitle: Jaise Netflix order 12 ka future pehle se done dikhaye
nodes: Done | Join | Value
captions: no wait | returns | 100
pill: ok | focus
step: 1. Done | Order 12 aur amount 100 is node Done pe rakho. completedFuture mein result pehle se hai. join block nahi karta. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Order 12 amount 100 turant mil jata hai kyunki future complete hai. | focus: 1
step: 3. Value | Akhiri node Value pe boundary check karo. Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Id 12 pe thenApply amount 100 return karta hai. Is walk ka naam CompletableFuture hai. CompletableFuture result ka dabba hai. completedFuture pehle se bhara hota hai. thenApply agli calculation lagata hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. supplyAsync common pool use karta hai. Use band karne ka tarika alag hai, isliye yahan completed future se demo hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. CompletableFuture ko edge ke bina chhodna nahi chahiye.

### 3.1 Pehle se complete

:::steps
title: Pehle se complete
subtitle: Jaise Netflix aur Pehle se complete
nodes: Done | Join | Value
captions: no wait | returns | 100
pill: ok | focus
step: 1. Done | Order 12 aur amount 100 is node Done pe rakho. completedFuture mein result pehle se hai. join block nahi karta. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Order 12 amount 100 turant mil jata hai kyunki future complete hai. | focus: 1
step: 3. Value | Akhiri node Value pe boundary check karo. Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. | focus: 2
:::

Reviewer poochta hai ki Pehle se complete ek request pe kya badalta hai. completedFuture mein result pehle se hai. join block nahi karta. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 turant mil jata hai kyunki future complete hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Pehle se complete ka happy path hai. Phir yeh break lagao: Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. Dono check boli hui answer mein hone chahiye. Naam Pehle se complete ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 thenApply

:::steps
title: thenApply
subtitle: Jaise Netflix aur thenApply
nodes: Id | Apply | Amount
captions: 12 | check | 100
pill: ok | focus
step: 1. Id | Order 12 aur amount 100 is node Id pe rakho. thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai. | focus: 0
step: 2. Apply | Ab Apply pe jao aur sample chalao. Id 12 hone pe amount 100 aata hai, warna 0. | focus: 1
step: 3. Amount | Akhiri node Amount pe boundary check karo. thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega. | focus: 2
:::

Rule ko ek baar chala kar seekho. thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai. Execution chhoti hai: order 12, amount 100. Id 12 hone pe amount 100 aata hai, warna 0. Uske baad thenApply woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe thenApply kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

Yeh program thenApply ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java CompletedAmount.java run
public class CompletedAmount {
    public static void main(String[] args) {
        // completedFuture is already done. thenApply reads id 12 and returns 100.
        java.util.concurrent.CompletableFuture<Integer> future =
            java.util.concurrent.CompletableFuture.completedFuture(12)
                .thenApply(id -> id == 12 ? 100 : 0);
        System.out.println("order 12 amount " + future.join());
    }
}
```

**Expected output**

```output
order 12 amount 100
```

## 4. CPU aur IO

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: CPU aur IO
subtitle: Jaise Netflix order 12 blocking pe virtual, CPU pe pool dikhaye
nodes: Block | Park | Carrier
captions: wait db | cheap | reused
pill: ok | focus
step: 1. Block | Order 12 aur amount 100 is node Block pe rakho. Database ya HTTP ka wait virtual thread pe sasta hai kyunki OS thread ek kaam pe atka nahi rehta. | focus: 0
step: 2. Park | Ab Park pe jao aur sample chalao. Order 12 amount 100 ki remote call virtual thread pe wait kar sakti hai. | focus: 1
step: 3. Carrier | Akhiri node Carrier pe boundary check karo. Timeout phir bhi lagao. Virtual thread infinite wait ko theek nahi karta. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ka chhota hisaab ek thread pe kaafi hai. Hazaar virtual threads use tez nahi banate. Right side pe naam CPU aur IO likho. IO wait pe virtual thread achha hai kyunki carrier doosra kaam kar sakta hai. CPU pe virtual thread magic nahi karta. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Common pool pe blocking task daalna platform threads ko bhar deta hai. Alag pool ya virtual thread socho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap CPU aur IO samjha rahe ho.

### 4.1 IO pe virtual

:::steps
title: IO pe virtual
subtitle: Jaise Netflix aur IO pe virtual
nodes: Block | Park | Carrier
captions: wait db | cheap | reused
pill: ok | focus
step: 1. Block | Order 12 aur amount 100 is node Block pe rakho. Database ya HTTP ka wait virtual thread pe sasta hai kyunki OS thread ek kaam pe atka nahi rehta. | focus: 0
step: 2. Park | Ab Park pe jao aur sample chalao. Order 12 amount 100 ki remote call virtual thread pe wait kar sakti hai. | focus: 1
step: 3. Carrier | Akhiri node Carrier pe boundary check karo. Timeout phir bhi lagao. Virtual thread infinite wait ko theek nahi karta. | focus: 2
:::

Shabd aur asar alag karo. Shabd IO pe virtual hai. Database ya HTTP ka wait virtual thread pe sasta hai kyunki OS thread ek kaam pe atka nahi rehta. Order 12 amount 100 ki remote call virtual thread pe wait kar sakti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Timeout phir bhi lagao. Virtual thread infinite wait ko theek nahi karta. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo IO pe virtual ko handle karna hai. Naam IO pe virtual ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 CPU pe chhota pool

:::steps
title: CPU pe chhota pool
subtitle: Jaise Netflix aur CPU pe chhota pool
nodes: Cores | Pool | Limit
captions: few | fixed | no thousands
pill: ok | focus
step: 1. Cores | Order 12 aur amount 100 is node Cores pe rakho. CPU kaam cores se zyada threads se tez nahi hota. Context switch badh jata hai. | focus: 0
step: 2. Pool | Ab Pool pe jao aur sample chalao. Order 12 amount 100 ka loop ek chhote pool pe rakho, hazaar virtual threads pe nahi. | focus: 1
step: 3. Limit | Akhiri node Limit pe boundary check karo. Dono ko mix karoge to IO wala fayda CPU queue mein kho jayega. | focus: 2
:::

Ek hi order ki kahani rakho. CPU kaam cores se zyada threads se tez nahi hota. Context switch badh jata hai. Hisaab ya status check zor se bolo. Order 12 amount 100 ka loop ek chhote pool pe rakho, hazaar virtual threads pe nahi. Amount 100 wala yeh concrete line hi CPU pe chhota pool padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Dono ko mix karoge to IO wala fayda CPU queue mein kho jayega. Phir success sample dobara bolo: order 12, amount 100, naam CPU pe chhota pool. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A platform thread has its own OS identity Creating a great many. | Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai.
line: When a virtual thread blocks, it can leave the carrier so another. | Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale.
line: The contract of start is the same on a virtual thread: the. | start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua.
line: Put the print after the side effect Let the writer finish first. | Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do.
line: In a completedFuture the result is already there join does not block. | completedFuture mein result pehle se hai. join block nahi karta.
line: thenApply takes the previous result and builds a new result It returns. | thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Platform aur virtual.** OS thread ka matlab yeh hai. Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Join ab bhi.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 join ke baad padho. Yahi start phir bhi jaldi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. CompletableFuture.** Reviewer poochta hai ki Pehle se complete ek request pe kya badalta hai. completedFuture mein result pehle se hai. join block nahi karta. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 turant mil jata hai kyunki future complete hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. CPU aur IO.** Shabd aur asar alag karo. Shabd IO pe virtual hai. Database ya HTTP ka wait virtual thread pe sasta hai kyunki OS thread ek kaam pe atka nahi rehta. Order 12 amount 100 ki remote call virtual thread pe wait kar sakti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. OS thread ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. Sample: Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi.

1. Inputs likho: order id 12 aur amount 100. Node OS yahi sample hai.
2. Rule lagao: Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai.
3. Sample ka result nikaalo: Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi.
4. Uske baad boundary likho: Pool size ko CPU count ke aas paas rakho jab kaam calculation ho.

**Edges:** Boundary: Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Halka thread ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale. Sample: Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai.

1. Inputs likho: order id 12 aur amount 100. Node Virtual yahi sample hai.
2. Rule lagao: Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale.
3. Sample ka result nikaalo: Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai.
4. Uske baad boundary likho: synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho.

**Edges:** Boundary: synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. start phir bhi jaldi amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. Sample: Order 12 amount 100 join ke baad padho.

1. Inputs likho: order id 12 aur amount 100. Node Start yahi sample hai.
2. Rule lagao: start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua.
3. Sample ka result nikaalo: Order 12 amount 100 join ke baad padho.
4. Uske baad boundary likho: Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega.

**Edges:** Boundary: Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Result ke baad print ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do. Sample: Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho.

1. Inputs likho: order id 12 aur amount 100. Node Write yahi sample hai.
2. Rule lagao: Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do.
3. Sample ka result nikaalo: Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho.
4. Uske baad boundary likho: Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain.

**Edges:** Boundary: Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Pehle se complete ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: completedFuture mein result pehle se hai. join block nahi karta. Sample: Order 12 amount 100 turant mil jata hai kyunki future complete hai.

1. Inputs likho: order id 12 aur amount 100. Node Done yahi sample hai.
2. Rule lagao: completedFuture mein result pehle se hai. join block nahi karta.
3. Sample ka result nikaalo: Order 12 amount 100 turant mil jata hai kyunki future complete hai.
4. Uske baad boundary likho: Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna.

**Edges:** Boundary: Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko thenApply sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai. Sample: Id 12 hone pe amount 100 aata hai, warna 0.

1. Inputs likho: order id 12 aur amount 100. Node Id yahi sample hai.
2. Rule lagao: thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai.
3. Sample ka result nikaalo: Id 12 hone pe amount 100 aata hai, warna 0.
4. Uske baad boundary likho: thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega.

**Edges:** Boundary: thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Virtual threads aur CompletableFuture pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Netflix ka koi private number mat likhna.

## Q&A

:::qa
start phir bhi jaldi kya hai, ek aisi definition mein jo fresher dohra sake?
---
start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 join ke baad padho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Result ke baad print ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Pehle se complete ki boundary ignore kare to kaun sa bug ship hota hai?
---
completedFuture mein result pehle se hai. join block nahi karta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 turant mil jata hai kyunki future complete hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
thenApply ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai. Is sawal ka sample order 12 aur amount 100 hai. Id 12 hone pe amount 100 aata hai, warna 0. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
OS thread samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Halka thread ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

