---
title: Locks
slug: locks
section: java-concurrency
description: "ReentrantLock ko order 12 aur amount 100 se samjho, kyunki lock aur unlock finally mein hote hain aur same thread do baar lock kar sakta hai."
tags: [reentrantlock, unlock, finally]
---

## Introduction

Locks woh rule hai jo backend interview mein zor se bolna chahiye. Lock ek object hai jo shared code ko ek thread deta hai. Reentrant ka matlab hai wahi thread bina atke dubara lock kar sakta hai. Ek tasveer jo madad karti hai: ek hi aadmi darwaza do baar band kare to use do baar kholna padta hai. Doosra aadmi tab tak bahar hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: ReentrantLock, finally, tryLock, Fairness. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: unlock bhool gaye to baaki threads hamesha lock pe ruk jayenge, chahe exception aa gayi ho. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. ReentrantLock

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: ReentrantLock
subtitle: Jaise Paytm order 12 ka total 100 lock se dikhaye
nodes: Lock | Add | Unlock
captions: enter | 60 or 40 | leave
pill: ok | focus
step: 1. Lock | Order 12 aur amount 100 is node Lock pe rakho. lock andar jaane ki permission hai. unlock woh permission wapas karna hai. | focus: 0
step: 2. Add | Ab Add pe jao aur sample chalao. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai. | focus: 1
step: 3. Unlock | Akhiri node Unlock pe boundary check karo. unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. ReentrantLock explicit lock hai. Aap lock call karte ho aur unlock call karte ho. synchronized jaisa automatic end nahi hota. Execution chhoti hai: order 12, amount 100. Do threads 60 aur 40 jodte hain, order 12 ka total 100 hota hai. Uske baad ReentrantLock woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. lock ke baad exception aaye aur unlock na ho to lock phansa rehta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe ReentrantLock kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 lock aur unlock

:::steps
title: lock aur unlock
subtitle: Jaise Paytm aur lock aur unlock
nodes: Lock | Add | Unlock
captions: enter | 60 or 40 | leave
pill: ok | focus
step: 1. Lock | Order 12 aur amount 100 is node Lock pe rakho. lock andar jaane ki permission hai. unlock woh permission wapas karna hai. | focus: 0
step: 2. Add | Ab Add pe jao aur sample chalao. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai. | focus: 1
step: 3. Unlock | Akhiri node Unlock pe boundary check karo. unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. | focus: 2
:::

lock aur unlock ka matlab yeh hai. lock andar jaane ki permission hai. unlock woh permission wapas karna hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se lock aur unlock poora nahi hota.

Yeh program lock aur unlock ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java LockTwoAdds.java run
public class LockTwoAdds {
    public static void main(String[] args) throws Exception {
        // ReentrantLock guards 60 plus 40 so the print is 100 after both joins.
        java.util.concurrent.locks.ReentrantLock lock = new java.util.concurrent.locks.ReentrantLock();
        int[] total = {0};
        Thread a = new Thread(() -> {
            lock.lock();
            try { total[0] += 60; }
            finally { lock.unlock(); }
        });
        Thread b = new Thread(() -> {
            lock.lock();
            try { total[0] += 40; }
            finally { lock.unlock(); }
        });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("total " + total[0] + " order 12");
    }
}
```

**Expected output**

```output
total 100 order 12
```

### 1.2 synchronized se farak

:::steps
title: synchronized se farak
subtitle: Jaise Paytm aur synchronized se farak
nodes: Explicit | Try | Fair
captions: unlock | optional | policy
pill: ok | focus
step: 1. Explicit | Order 12 aur amount 100 is node Explicit pe rakho. ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta. | focus: 0
step: 2. Try | Ab Try pe jao aur sample chalao. Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye. | focus: 1
step: 3. Fair | Akhiri node Fair pe boundary check karo. Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye. Is walk ka naam synchronized se farak hai. ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. synchronized se farak ko edge ke bina chhodna nahi chahiye.

## 2. finally

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: finally
subtitle: Jaise Paytm order 12 exception pe bhi unlock dikhaye
nodes: Try | Throw | Finally
captions: work | boom | unlock
pill: ok | focus
step: 1. Try | Order 12 aur amount 100 is node Try pe rakho. Exception lock ko khud unlock nahi karti. Aapko finally chahiye. | focus: 0
step: 2. Throw | Ab Throw pe jao aur sample chalao. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye. | focus: 1
step: 3. Finally | Akhiri node Finally pe boundary check karo. finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. | focus: 2
:::

Ek hi order ki kahani rakho. finally woh block hai jo exception ho ya na ho, chalta hai. Unlock yahin likho. Hisaab ya status check zor se bolo. Order 12 ka lock do baar liya, ek unlock ke baad bhi held rehta hai, doosre unlock pe free hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Amount 100 wala yeh concrete line hi finally padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. try ke bahar unlock likhoge to exception us line tak pahunchne nahi degi. Phir success sample dobara bolo: order 12, amount 100, naam finally. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam finally ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.1 Exception pe bhi

:::steps
title: Exception pe bhi
subtitle: Jaise Paytm aur Exception pe bhi
nodes: Try | Throw | Finally
captions: work | boom | unlock
pill: ok | focus
step: 1. Try | Order 12 aur amount 100 is node Try pe rakho. Exception lock ko khud unlock nahi karti. Aapko finally chahiye. | focus: 0
step: 2. Throw | Ab Throw pe jao aur sample chalao. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye. | focus: 1
step: 3. Finally | Akhiri node Finally pe boundary check karo. finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Exception lock ko khud unlock nahi karti. Aapko finally chahiye. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye. Yahi Exception pe bhi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. Amount 100 ko Exception pe bhi ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Exception pe bhi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.2 Hold count

:::steps
title: Hold count
subtitle: Jaise Paytm aur Hold count
nodes: Twice | One | Free
captions: hold 2 | still held | then free
pill: ok | focus
step: 1. Twice | Order 12 aur amount 100 is node Twice pe rakho. Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai. | focus: 0
step: 2. One | Ab One pe jao aur sample chalao. Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Free | Akhiri node Free pe boundary check karo. Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho. Right side pe naam Hold count likho. Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Hold count samjha rahe ho.

Yeh program Hold count ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java LockHoldCount.java run
public class LockHoldCount {
    public static void main(String[] args) {
        // The same thread can lock twice. One unlock leaves it held. The second frees it.
        java.util.concurrent.locks.ReentrantLock lock = new java.util.concurrent.locks.ReentrantLock();
        lock.lock();
        lock.lock();
        System.out.println("hold " + lock.getHoldCount());
        lock.unlock();
        System.out.println("still " + lock.isLocked());
        lock.unlock();
        System.out.println("free " + lock.isHeldByCurrentThread() + " order 12");
    }
}
```

**Expected output**

```output
hold 2
still true
free false order 12
```

## 3. tryLock

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: tryLock
subtitle: Jaise Paytm order 12 wait forever na kare dikhaye
nodes: Try | False | Leave
captions: ask | busy | other path
pill: ok | focus
step: 1. Try | Order 12 aur amount 100 is node Try pe rakho. tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. | focus: 0
step: 2. False | Ab False pe jao aur sample chalao. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile. | focus: 1
step: 3. Leave | Akhiri node Leave pe boundary check karo. False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ke liye tryLock false aaye to user ko busy bolo, hamesha wait mat karo. Is walk ka naam tryLock hai. tryLock turant ya timeout pe batata hai lock mila ya nahi. Nahi mila to aap doosra faisla le sakte ho. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Same thread pe tryLock true hota hai kyunki lock reentrant hai. Yeh doosre thread wala false nahi hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. tryLock ko edge ke bina chhodna nahi chahiye.

### 3.1 Wait forever nahi

:::steps
title: Wait forever nahi
subtitle: Jaise Paytm aur Wait forever nahi
nodes: Try | False | Leave
captions: ask | busy | other path
pill: ok | focus
step: 1. Try | Order 12 aur amount 100 is node Try pe rakho. tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. | focus: 0
step: 2. False | Ab False pe jao aur sample chalao. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile. | focus: 1
step: 3. Leave | Akhiri node Leave pe boundary check karo. False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. | focus: 2
:::

Reviewer poochta hai ki Wait forever nahi ek request pe kya badalta hai. tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Wait forever nahi ka happy path hai. Phir yeh break lagao: False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. Dono check boli hui answer mein hone chahiye. Naam Wait forever nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Same thread true

:::steps
title: Same thread true
subtitle: Jaise Paytm aur Same thread true
nodes: Hold | Try | Count
captions: already in | true | plus one
pill: ok | focus
step: 1. Hold | Order 12 aur amount 100 is node Hold pe rakho. Same thread already owner ho to tryLock true hota hai aur hold count badhta hai. | focus: 0
step: 2. Try | Ab Try pe jao aur sample chalao. Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai. | focus: 1
step: 3. Count | Akhiri node Count pe boundary check karo. Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega. | focus: 2
:::

Rule ko ek baar chala kar seekho. Same thread already owner ho to tryLock true hota hai aur hold count badhta hai. Execution chhoti hai: order 12, amount 100. Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai. Uske baad Same thread true woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Same thread true kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Fairness

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Fairness
subtitle: Jaise Paytm order 12 ki line ka order dikhaye
nodes: Arrive | Queue | Enter
captions: first | wait | oldest
pill: ok | focus
step: 1. Arrive | Order 12 aur amount 100 is node Arrive pe rakho. Fairness ka matlab hai jo pehle aaya woh pehle lock paye, starvation kam ho. | focus: 0
step: 2. Queue | Ab Queue pe jao aur sample chalao. Order 12 ke waiters amount 100 ke lock ke liye line mein lagen to fair mode purane ko chunta hai. | focus: 1
step: 3. Enter | Akhiri node Enter pe boundary check karo. Fairness business fairness nahi hai. Woh sirf lock ki line hai, payment priority nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ki chhoti critical section pe unfair aksar kaafi hota hai. Right side pe naam Fairness likho. Fair lock sabse purane waiter ko pehle andar aane deta hai. Unfair lock kisi ko pehle jhaankne de sakta hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Fair lock throughput gira sakta hai kyunki har baar line check hoti hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Fairness samjha rahe ho. Naam Fairness ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 Line ka order

:::steps
title: Line ka order
subtitle: Jaise Paytm aur Line ka order
nodes: Arrive | Queue | Enter
captions: first | wait | oldest
pill: ok | focus
step: 1. Arrive | Order 12 aur amount 100 is node Arrive pe rakho. Fairness ka matlab hai jo pehle aaya woh pehle lock paye, starvation kam ho. | focus: 0
step: 2. Queue | Ab Queue pe jao aur sample chalao. Order 12 ke waiters amount 100 ke lock ke liye line mein lagen to fair mode purane ko chunta hai. | focus: 1
step: 3. Enter | Akhiri node Enter pe boundary check karo. Fairness business fairness nahi hai. Woh sirf lock ki line hai, payment priority nahi. | focus: 2
:::

Shabd aur asar alag karo. Shabd Line ka order hai. Fairness ka matlab hai jo pehle aaya woh pehle lock paye, starvation kam ho. Order 12 ke waiters amount 100 ke lock ke liye line mein lagen to fair mode purane ko chunta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Fairness business fairness nahi hai. Woh sirf lock ki line hai, payment priority nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Line ka order ko handle karna hai. Naam Line ka order ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Kab unfair theek hai

:::steps
title: Kab unfair theek hai
subtitle: Jaise Paytm aur Kab unfair theek hai
nodes: Short | Fast | Unfair
captions: tiny block | more throughput | default
pill: ok | focus
step: 1. Short | Order 12 aur amount 100 is node Short pe rakho. Unfair default isliye hota hai kyunki jo thread already CPU pe hai woh jaldi khatam karke nikal jata hai. | focus: 0
step: 2. Fast | Ab Fast pe jao aur sample chalao. Order 12 amount 100 ka add chhota hai, isliye unfair lock theek rehta hai. | focus: 1
step: 3. Unfair | Akhiri node Unfair pe boundary check karo. Lambi critical section aur unfair mil jayein to koi thread bhookha reh sakta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Unfair default isliye hota hai kyunki jo thread already CPU pe hai woh jaldi khatam karke nikal jata hai. Hisaab ya status check zor se bolo. Order 12 amount 100 ka add chhota hai, isliye unfair lock theek rehta hai. Amount 100 wala yeh concrete line hi Kab unfair theek hai padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Lambi critical section aur unfair mil jayein to koi thread bhookha reh sakta hai. Phir success sample dobara bolo: order 12, amount 100, naam Kab unfair theek hai. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: lock is the permission to enter unlock is giving that permission back. | lock andar jaane ki permission hai. unlock woh permission wapas karna hai.
line: ReentrantLock can offer tryLock and an interruptible wait synchronized does not offer. | ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta.
line: An exception does not unlock for you You need finally. | Exception lock ko khud unlock nahi karti. Aapko finally chahiye.
line: The hold count of a reentrant lock says how many times this. | Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai.
line: tryLock false means someone else holds the lock right now You do. | tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate.
line: If the same thread already owns the lock, tryLock returns true and. | Same thread already owner ho to tryLock true hota hai aur hold count badhta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. ReentrantLock.** lock aur unlock ka matlab yeh hai. lock andar jaane ki permission hai. unlock woh permission wapas karna hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. finally.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Exception lock ko khud unlock nahi karti. Aapko finally chahiye. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye. Yahi Exception pe bhi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. tryLock.** Reviewer poochta hai ki Wait forever nahi ek request pe kya badalta hai. tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Fairness.** Shabd aur asar alag karo. Shabd Line ka order hai. Fairness ka matlab hai jo pehle aaya woh pehle lock paye, starvation kam ho. Order 12 ke waiters amount 100 ke lock ke liye line mein lagen to fair mode purane ko chunta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. lock aur unlock ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: lock andar jaane ki permission hai. unlock woh permission wapas karna hai. Sample: Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Lock yahi sample hai.
2. Rule lagao: lock andar jaane ki permission hai. unlock woh permission wapas karna hai.
3. Sample ka result nikaalo: Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai.
4. Uske baad boundary likho: unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai.

**Edges:** Boundary: unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer synchronized se farak ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta. Sample: Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye.

1. Inputs likho: order id 12 aur amount 100. Node Explicit yahi sample hai.
2. Rule lagao: ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta.
3. Sample ka result nikaalo: Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye.
4. Uske baad boundary likho: Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho.

**Edges:** Boundary: Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Exception pe bhi amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Exception lock ko khud unlock nahi karti. Aapko finally chahiye. Sample: Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye.

1. Inputs likho: order id 12 aur amount 100. Node Try yahi sample hai.
2. Rule lagao: Exception lock ko khud unlock nahi karti. Aapko finally chahiye.
3. Sample ka result nikaalo: Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye.
4. Uske baad boundary likho: finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho.

**Edges:** Boundary: finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Hold count ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai. Sample: Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Twice yahi sample hai.
2. Rule lagao: Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai.
3. Sample ka result nikaalo: Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho.

**Edges:** Boundary: Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Wait forever nahi ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. Sample: Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile.

1. Inputs likho: order id 12 aur amount 100. Node Try yahi sample hai.
2. Rule lagao: tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate.
3. Sample ka result nikaalo: Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile.
4. Uske baad boundary likho: False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta.

**Edges:** Boundary: False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Same thread true sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Same thread already owner ho to tryLock true hota hai aur hold count badhta hai. Sample: Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai.

1. Inputs likho: order id 12 aur amount 100. Node Hold yahi sample hai.
2. Rule lagao: Same thread already owner ho to tryLock true hota hai aur hold count badhta hai.
3. Sample ka result nikaalo: Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai.
4. Uske baad boundary likho: Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega.

**Edges:** Boundary: Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Locks pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Paytm ka koi private number mat likhna.

## Q&A

:::qa
Exception pe bhi kya hai, ek aisi definition mein jo fresher dohra sake?
---
Exception lock ko khud unlock nahi karti. Aapko finally chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Hold count ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai. Is sawal ka sample order 12 aur amount 100 hai. Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Wait forever nahi ki boundary ignore kare to kaun sa bug ship hota hai?
---
tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Same thread true ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Same thread already owner ho to tryLock true hota hai aur hold count badhta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
lock aur unlock samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
lock andar jaane ki permission hai. unlock woh permission wapas karna hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
synchronized se farak ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

