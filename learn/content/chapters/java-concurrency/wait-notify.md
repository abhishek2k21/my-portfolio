---
title: "wait aur notify"
slug: wait-notify
section: java-concurrency
description: "wait aur notify ko order 12 aur amount 100 se samjho, kyunki flag ke bina signal kho sakta hai aur thread hamesha so sakta hai."
tags: [wait, notify, condition]
---

## Introduction

wait aur notify woh rule hai jo backend interview mein zor se bolna chahiye. wait thread ko lock chhod kar sula deta hai jab tak koi notify na kare. notify us lock pe soye thread ko jagata hai. Ek tasveer jo madad karti hai: counter pe tab tak baithe raho jab tak slip pe ready na likh jaye. Sirf awaaz pe bharosa mat karo, slip dekho. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Condition, Flag, while loop, notify aur notifyAll. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: notify se pehle wait na ho aur flag na ho to signal kho jata hai aur baad wala wait hamesha so sakta hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Condition

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Condition
subtitle: Jaise IRCTC order 12 ka amount ready ho dikhaye
nodes: Wait | Set | Go
captions: sleep | 100 | print
pill: ok | focus
step: 1. Wait | Order 12 aur amount 100 is node Wait pe rakho. Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. | focus: 0
step: 2. Set | Ab Set pe jao aur sample chalao. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho. | focus: 1
step: 3. Go | Akhiri node Go pe boundary check karo. Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. | focus: 2
:::

Rule ko ek baar chala kar seekho. Condition woh haqeeqat hai jiska wait kar rahe ho, jaise amount set ho chuka hai. Execution chhoti hai: order 12, amount 100. Worker amount 100 likhta hai, ready true karta hai, phir main order 12 print karta hai. Uske baad Condition woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. wait ko synchronized ke bahar call karna IllegalMonitorStateException hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Condition kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi. Naam Condition ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 1.1 Jab tak amount na ho

:::steps
title: Jab tak amount na ho
subtitle: Jaise IRCTC aur Jab tak amount na ho
nodes: Wait | Set | Go
captions: sleep | 100 | print
pill: ok | focus
step: 1. Wait | Order 12 aur amount 100 is node Wait pe rakho. Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. | focus: 0
step: 2. Set | Ab Set pe jao aur sample chalao. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho. | focus: 1
step: 3. Go | Akhiri node Go pe boundary check karo. Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. | focus: 2
:::

Jab tak amount na ho ka matlab yeh hai. Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Jab tak amount na ho poora nahi hota.

Yeh program Jab tak amount na ho ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java WaitForAmount.java run
public class WaitForAmount {
    public static void main(String[] args) throws Exception {
        // The flag closes the missed-signal gap, so main never waits forever.
        final Object lock = new Object();
        final int[] amount = {0};
        final boolean[] ready = {false};
        Thread worker = new Thread(() -> {
            synchronized (lock) {
                amount[0] = 100;
                ready[0] = true;
                lock.notifyAll();
            }
        });
        worker.start();
        synchronized (lock) {
            while (!ready[0]) {
                lock.wait();
            }
        }
        worker.join();
        System.out.println("order 12 amount " + amount[0]);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 1.2 Lock ke andar

:::steps
title: Lock ke andar
subtitle: Jaise IRCTC aur Lock ke andar
nodes: Sync | Wait | Release
captions: hold lock | sleep | others enter
pill: ok | focus
step: 1. Sync | Order 12 aur amount 100 is node Sync pe rakho. wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de. | focus: 1
step: 3. Release | Akhiri node Release pe boundary check karo. notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de. Is walk ka naam Lock ke andar hai. wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Lock ke andar ko edge ke bina chhodna nahi chahiye.

## 2. Flag

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Flag
subtitle: Jaise IRCTC order 12 ka signal pehle aa jaye dikhaye
nodes: Set | Notify | Flag
captions: true | shout | still true
pill: ok | focus
step: 1. Set | Order 12 aur amount 100 is node Set pe rakho. Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. | focus: 0
step: 2. Notify | Ab Notify pe jao aur sample chalao. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Flag | Akhiri node Flag pe boundary check karo. Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. | focus: 2
:::

Ek hi order ki kahani rakho. Flag condition ko yaad rakhta hai. Awaz chali gayi aur koi sun nahi raha tha, to flag phir bhi true rehta hai. Hisaab ya status check zor se bolo. Sender pehle ready karta hai, join ho jata hai, phir main dekhta hai signal mil chuka hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho. Amount 100 wala yeh concrete line hi Flag padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Sirf notify pe bharosa karke flag na ho to late waiter hamesha so sakta hai. Phir success sample dobara bolo: order 12, amount 100, naam Flag. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Signal yaad rahe

:::steps
title: Signal yaad rahe
subtitle: Jaise IRCTC aur Signal yaad rahe
nodes: Set | Notify | Flag
captions: true | shout | still true
pill: ok | focus
step: 1. Set | Order 12 aur amount 100 is node Set pe rakho. Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. | focus: 0
step: 2. Notify | Ab Notify pe jao aur sample chalao. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Flag | Akhiri node Flag pe boundary check karo. Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi Signal yaad rahe hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. Amount 100 ko Signal yaad rahe ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program Signal yaad rahe ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java FlagBeforeWait.java run
public class FlagBeforeWait {
    public static void main(String[] args) throws Exception {
        // join the sender first. The flag is already true, so main does not call wait.
        final Object lock = new Object();
        final boolean[] sent = {false};
        Thread sender = new Thread(() -> {
            synchronized (lock) {
                sent[0] = true;
                lock.notifyAll();
            }
        });
        sender.start();
        sender.join();
        synchronized (lock) {
            if (!sent[0]) lock.wait(1);
        }
        System.out.println(sent[0] ? "order 12 got signal" : "missed");
    }
}
```

**Expected output**

```output
order 12 got signal
```

### 2.2 Missed signal

:::steps
title: Missed signal
subtitle: Jaise IRCTC aur Missed signal
nodes: Notify | Nobody | Lost
captions: too early | not waiting | gone
pill: ok | focus
step: 1. Notify | Order 12 aur amount 100 is node Notify pe rakho. Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai. | focus: 0
step: 2. Nobody | Ab Nobody pe jao aur sample chalao. Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge. | focus: 1
step: 3. Lost | Akhiri node Lost pe boundary check karo. Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge. Right side pe naam Missed signal likho. Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Missed signal samjha rahe ho.

## 3. while loop

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: while loop
subtitle: Jaise IRCTC order 12 ready na ho to phir wait dikhaye
nodes: Wake | Check | Maybe wait
captions: up | still false | sleep again
pill: ok | focus
step: 1. Wake | Order 12 aur amount 100 is node Wake pe rakho. Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. | focus: 0
step: 2. Check | Ab Check pe jao aur sample chalao. Order 12 amount 100 ke bagair jagne pe phir wait karo. | focus: 1
step: 3. Maybe wait | Akhiri node Maybe wait pe boundary check karo. Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Jab tak ready false hai, order 12 wala main wait karta rehta hai. Amount 100 aane ke baad loop khatam hota hai. Is walk ka naam while loop hai. wait ke baad condition dubara check karo. Spurious wakeup ya galat notify aapko jaldi jaga sakte hain. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. if lagakar ek baar wait karna galat hai, kyunki jagne ke baad condition phir false ho sakti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. while loop ko edge ke bina chhodna nahi chahiye.

### 3.1 Jagne ke baad check

:::steps
title: Jagne ke baad check
subtitle: Jaise IRCTC aur Jagne ke baad check
nodes: Wake | Check | Maybe wait
captions: up | still false | sleep again
pill: ok | focus
step: 1. Wake | Order 12 aur amount 100 is node Wake pe rakho. Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. | focus: 0
step: 2. Check | Ab Check pe jao aur sample chalao. Order 12 amount 100 ke bagair jagne pe phir wait karo. | focus: 1
step: 3. Maybe wait | Akhiri node Maybe wait pe boundary check karo. Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. | focus: 2
:::

Reviewer poochta hai ki Jagne ke baad check ek request pe kya badalta hai. Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ke bagair jagne pe phir wait karo. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Jagne ke baad check ka happy path hai. Phir yeh break lagao: Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. Dono check boli hui answer mein hone chahiye.

### 3.2 if kaafi nahi

:::steps
title: if kaafi nahi
subtitle: Jaise IRCTC aur if kaafi nahi
nodes: if | Wake | Wrong
captions: once | early | continue
pill: ok | focus
step: 1. if | Order 12 aur amount 100 is node if pe rakho. if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge. | focus: 0
step: 2. Wake | Ab Wake pe jao aur sample chalao. Order 12 pe amount 100 se pehle aage badhna galat total print karega. | focus: 1
step: 3. Wrong | Akhiri node Wrong pe boundary check karo. while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye. | focus: 2
:::

Rule ko ek baar chala kar seekho. if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge. Execution chhoti hai: order 12, amount 100. Order 12 pe amount 100 se pehle aage badhna galat total print karega. Uske baad if kaafi nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe if kaafi nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. notify aur notifyAll

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: notify aur notifyAll
subtitle: Jaise IRCTC order 12 ke kai waiters dikhaye
nodes: One | Notify | Awake
captions: single | enough | that one
pill: ok | focus
step: 1. One | Order 12 aur amount 100 is node One pe rakho. Jab pata ho sirf ek thread wait kar raha hai, notify kaafi ho sakta hai. | focus: 0
step: 2. Notify | Ab Notify pe jao aur sample chalao. Order 12 amount 100 ka ek main wait kar raha ho to ek notify use jaga deta hai. | focus: 1
step: 3. Awake | Akhiri node Awake pe boundary check karo. Baad mein doosra waiter jod doge aur notify chhod doge to woh bug chhup kar aayega. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ready ho to notifyAll sab readers ko mauka deta hai condition check karne ka. Right side pe naam notify aur notifyAll likho. notify ek waiter ko jagata hai, kaun sa, yeh guarantee nahi. notifyAll sab ko jagata hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. notify galat waiter ko jaga de aur woh phir wait na kare, to sahi waiter soya reh jata hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap notify aur notifyAll samjha rahe ho.

### 4.1 Ek waiter

:::steps
title: Ek waiter
subtitle: Jaise IRCTC aur Ek waiter
nodes: One | Notify | Awake
captions: single | enough | that one
pill: ok | focus
step: 1. One | Order 12 aur amount 100 is node One pe rakho. Jab pata ho sirf ek thread wait kar raha hai, notify kaafi ho sakta hai. | focus: 0
step: 2. Notify | Ab Notify pe jao aur sample chalao. Order 12 amount 100 ka ek main wait kar raha ho to ek notify use jaga deta hai. | focus: 1
step: 3. Awake | Akhiri node Awake pe boundary check karo. Baad mein doosra waiter jod doge aur notify chhod doge to woh bug chhup kar aayega. | focus: 2
:::

Shabd aur asar alag karo. Shabd Ek waiter hai. Jab pata ho sirf ek thread wait kar raha hai, notify kaafi ho sakta hai. Order 12 amount 100 ka ek main wait kar raha ho to ek notify use jaga deta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Baad mein doosra waiter jod doge aur notify chhod doge to woh bug chhup kar aayega. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Ek waiter ko handle karna hai. Naam Ek waiter ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Kai waiters

:::steps
title: Kai waiters
subtitle: Jaise IRCTC aur Kai waiters
nodes: All | Wake | Recheck
captions: notifyAll | everyone | while loop
pill: ok | focus
step: 1. All | Order 12 aur amount 100 is node All pe rakho. notifyAll sab ko jagata hai. Har waiter while loop mein apni condition dubara dekhta hai. | focus: 0
step: 2. Wake | Ab Wake pe jao aur sample chalao. Order 12 amount 100 pe kai readers jagte hain, jo condition pass kare wahi aage badhta hai. | focus: 1
step: 3. Recheck | Akhiri node Recheck pe boundary check karo. notifyAll mehnga lagta hai lekin galat waiter ke bug se sasta hai. | focus: 2
:::

Ek hi order ki kahani rakho. notifyAll sab ko jagata hai. Har waiter while loop mein apni condition dubara dekhta hai. Hisaab ya status check zor se bolo. Order 12 amount 100 pe kai readers jagte hain, jo condition pass kare wahi aage badhta hai. Amount 100 wala yeh concrete line hi Kai waiters padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. notifyAll mehnga lagta hai lekin galat waiter ke bug se sasta hai. Phir success sample dobara bolo: order 12, amount 100, naam Kai waiters. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Kai waiters ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: You wait because the condition is false right now You move on. | Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho.
line: wait releases the lock, or the notifier can never enter and both. | wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge.
line: The flag lives on the heap A thread that arrives after notify. | Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai.
line: A missed signal happens when notify runs while nobody is in wait,. | Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai.
line: The loop exists because waking up is not a guarantee that the. | Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai.
line: if checks once If the condition is false the next time, you. | if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Condition.** Jab tak amount na ho ka matlab yeh hai. Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Flag.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi Signal yaad rahe hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. while loop.** Reviewer poochta hai ki Jagne ke baad check ek request pe kya badalta hai. Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ke bagair jagne pe phir wait karo. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. notify aur notifyAll.** Shabd aur asar alag karo. Shabd Ek waiter hai. Jab pata ho sirf ek thread wait kar raha hai, notify kaafi ho sakta hai. Order 12 amount 100 ka ek main wait kar raha ho to ek notify use jaga deta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Jab tak amount na ho ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. Sample: Order 12 tab print hota hai jab amount 100 box mein aa chuka ho.

1. Inputs likho: order id 12 aur amount 100. Node Wait yahi sample hai.
2. Rule lagao: Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho.
3. Sample ka result nikaalo: Order 12 tab print hota hai jab amount 100 box mein aa chuka ho.
4. Uske baad boundary likho: Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein.

**Edges:** Boundary: Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Lock ke andar ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge. Sample: Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de.

1. Inputs likho: order id 12 aur amount 100. Node Sync yahi sample hai.
2. Rule lagao: wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge.
3. Sample ka result nikaalo: Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de.
4. Uske baad boundary likho: notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai.

**Edges:** Boundary: notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Signal yaad rahe amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. Sample: Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Set yahi sample hai.
2. Rule lagao: Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai.
3. Sample ka result nikaalo: Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho.

**Edges:** Boundary: Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Missed signal ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai. Sample: Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge.

1. Inputs likho: order id 12 aur amount 100. Node Notify yahi sample hai.
2. Rule lagao: Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai.
3. Sample ka result nikaalo: Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge.
4. Uske baad boundary likho: Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai.

**Edges:** Boundary: Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Jagne ke baad check ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. Sample: Order 12 amount 100 ke bagair jagne pe phir wait karo.

1. Inputs likho: order id 12 aur amount 100. Node Wake yahi sample hai.
2. Rule lagao: Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai.
3. Sample ka result nikaalo: Order 12 amount 100 ke bagair jagne pe phir wait karo.
4. Uske baad boundary likho: Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai.

**Edges:** Boundary: Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko if kaafi nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge. Sample: Order 12 pe amount 100 se pehle aage badhna galat total print karega.

1. Inputs likho: order id 12 aur amount 100. Node if yahi sample hai.
2. Rule lagao: if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge.
3. Sample ka result nikaalo: Order 12 pe amount 100 se pehle aage badhna galat total print karega.
4. Uske baad boundary likho: while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye.

**Edges:** Boundary: while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

wait aur notify pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur IRCTC ka koi private number mat likhna.

## Q&A

:::qa
Signal yaad rahe kya hai, ek aisi definition mein jo fresher dohra sake?
---
Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Missed signal ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Jagne ke baad check ki boundary ignore kare to kaun sa bug ship hota hai?
---
Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke bagair jagne pe phir wait karo. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
if kaafi nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe amount 100 se pehle aage badhna galat total print karega. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Jab tak amount na ho samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Lock ke andar ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

