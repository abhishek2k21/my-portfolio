---
title: Atomics
slug: atomics
section: java-concurrency
description: "AtomicInteger ko order 12 aur amount 100 se samjho, kyunki addAndGet ek step hai aur compareAndSet sirf tab jeetta hai jab value wahi ho."
tags: [atomic, cas, volatile]
---

## Introduction

Atomics woh rule hai jo backend interview mein zor se bolna chahiye. Atomic ka matlab hai padhna aur likhna beech mein doosre thread ko dikhe bina ek step mein ho. AtomicInteger wahi int hai. Ek tasveer jo madad karti hai: counter pe ek hi dabao se 50 jud jata hai. Do log alag alag 0 dekh kar 50 nahi likh pate. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: AtomicInteger, addAndGet, compareAndSet, volatile kaafi nahi. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: do compareAndSet ek hi 100 se 80 aur 70 karna chahen to doosra fail hota hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. AtomicInteger

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: AtomicInteger
subtitle: Jaise Zerodha order 12 ka count atomic ho dikhaye
nodes: Read | Add | Write
captions: inside | one call | no gap
pill: ok | focus
step: 1. Read | Order 12 aur amount 100 is node Read pe rakho. Ek step ka matlab hai doosra thread aadha update nahi dekhta. | focus: 0
step: 2. Add | Ab Add pe jao aur sample chalao. Order 12 pe 50 plus 50 atomic add se 100 banate hain. | focus: 1
step: 3. Write | Akhiri node Write pe boundary check karo. Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. | focus: 2
:::

Rule ko ek baar chala kar seekho. AtomicInteger ek class hai jiske update hardware ke ek step jaisa behave karte hain. Execution chhoti hai: order 12, amount 100. Do threads 50 aur 50 jodte hain, order 12 ka count 100 hota hai. Uske baad AtomicInteger woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. get aur phir set alag alag atomic hain, unka joda atomic nahi. Beech mein koi aur likh sakta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe AtomicInteger kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Ek step

:::steps
title: Ek step
subtitle: Jaise Zerodha aur Ek step
nodes: Read | Add | Write
captions: inside | one call | no gap
pill: ok | focus
step: 1. Read | Order 12 aur amount 100 is node Read pe rakho. Ek step ka matlab hai doosra thread aadha update nahi dekhta. | focus: 0
step: 2. Add | Ab Add pe jao aur sample chalao. Order 12 pe 50 plus 50 atomic add se 100 banate hain. | focus: 1
step: 3. Write | Akhiri node Write pe boundary check karo. Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. | focus: 2
:::

Ek step ka matlab yeh hai. Ek step ka matlab hai doosra thread aadha update nahi dekhta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe 50 plus 50 atomic add se 100 banate hain. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Ek step poora nahi hota.

Yeh program Ek step ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java AtomicAdds.java run
public class AtomicAdds {
    public static void main(String[] args) throws Exception {
        // addAndGet is one step, so 50 plus 50 stays 100 after both joins.
        java.util.concurrent.atomic.AtomicInteger count = new java.util.concurrent.atomic.AtomicInteger(0);
        Thread a = new Thread(() -> count.addAndGet(50));
        Thread b = new Thread(() -> count.addAndGet(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("count " + count.get() + " order 12");
    }
}
```

**Expected output**

```output
count 100 order 12
```

### 1.2 get aur set alag

:::steps
title: get aur set alag
subtitle: Jaise Zerodha aur get aur set alag
nodes: Get | Think | Set
captions: saw 100 | gap | someone else
pill: ok | focus
step: 1. Get | Order 12 aur amount 100 is node Get pe rakho. get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai. | focus: 0
step: 2. Think | Ab Think pe jao aur sample chalao. Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi. | focus: 1
step: 3. Set | Akhiri node Set pe boundary check karo. Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi. Is walk ka naam get aur set alag hai. get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. get aur set alag ko edge ke bina chhodna nahi chahiye.

## 2. addAndGet

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: addAndGet
subtitle: Jaise Zerodha order 12 pe 50 aur 50 dikhaye
nodes: Old | Add | New
captions: 0 | 50 | 50
pill: ok | focus
step: 1. Old | Order 12 aur amount 100 is node Old pe rakho. Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. | focus: 0
step: 2. Add | Ab Add pe jao aur sample chalao. Order 12 pe do addAndGet 50 ke baad total 100 hota hai. | focus: 1
step: 3. New | Akhiri node New pe boundary check karo. Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. | focus: 2
:::

Ek hi order ki kahani rakho. addAndGet number jodta hai aur naya total lautata hai, ek hi call mein. Hisaab ya status check zor se bolo. Pehla 50 jodta hai, doosra 50, order 12 ka count 100 hota hai. Amount 100 wala yeh concrete line hi addAndGet padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Return value ko ignore karke purana local variable use karoge to aapka hisaab purana reh jayega. Phir success sample dobara bolo: order 12, amount 100, naam addAndGet. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Jodo aur naya do

:::steps
title: Jodo aur naya do
subtitle: Jaise Zerodha aur Jodo aur naya do
nodes: Old | Add | New
captions: 0 | 50 | 50
pill: ok | focus
step: 1. Old | Order 12 aur amount 100 is node Old pe rakho. Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. | focus: 0
step: 2. Add | Ab Add pe jao aur sample chalao. Order 12 pe do addAndGet 50 ke baad total 100 hota hai. | focus: 1
step: 3. New | Akhiri node New pe boundary check karo. Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. Safe walk mein order 12 aur amount 100 hai. Order 12 pe do addAndGet 50 ke baad total 100 hota hai. Yahi Jodo aur naya do hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. Amount 100 ko Jodo aur naya do ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Join phir print

:::steps
title: Join phir print
subtitle: Jaise Zerodha aur Join phir print
nodes: Start | Join | 100
captions: both | wait | then print
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Order 12 ka 100 tab print karo jab dono threads join ho chuke hon. | focus: 1
step: 3. 100 | Akhiri node 100 pe boundary check karo. Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka 100 tab print karo jab dono threads join ho chuke hon. Right side pe naam Join phir print likho. Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Join phir print samjha rahe ho.

## 3. compareAndSet

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: compareAndSet
subtitle: Jaise Zerodha order 12 pe pehla CAS jeete dikhaye
nodes: Expect | See | Set
captions: 100 | still 100 | 80
pill: ok | focus
step: 1. Expect | Order 12 aur amount 100 is node Expect pe rakho. CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. | focus: 0
step: 2. See | Ab See pe jao aur sample chalao. Order 12 pe pehli call amount 100 ko 80 karti hai. | focus: 1
step: 3. Set | Akhiri node Set pe boundary check karo. Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Pehla CAS 100 ko 80 banata hai aur true hota hai. Doosra 100 expect karke false hota hai, order 12. Is walk ka naam compareAndSet hai. compareAndSet tabhi badalta hai jab abhi wahi value ho jo aapne dekhi thi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. False ko ignore karke aage badhna lost update wapas le aata hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. compareAndSet ko edge ke bina chhodna nahi chahiye.

### 3.1 Tabhi jab value wahi ho

:::steps
title: Tabhi jab value wahi ho
subtitle: Jaise Zerodha aur Tabhi jab value wahi ho
nodes: Expect | See | Set
captions: 100 | still 100 | 80
pill: ok | focus
step: 1. Expect | Order 12 aur amount 100 is node Expect pe rakho. CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. | focus: 0
step: 2. See | Ab See pe jao aur sample chalao. Order 12 pe pehli call amount 100 ko 80 karti hai. | focus: 1
step: 3. Set | Akhiri node Set pe boundary check karo. Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. | focus: 2
:::

Reviewer poochta hai ki Tabhi jab value wahi ho ek request pe kya badalta hai. CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe pehli call amount 100 ko 80 karti hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Tabhi jab value wahi ho ka happy path hai. Phir yeh break lagao: Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. Dono check boli hui answer mein hone chahiye.

Yeh program Tabhi jab value wahi ho ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java CasAmount.java run
public class CasAmount {
    public static void main(String[] args) {
        // The second compareAndSet fails because the value is no longer 100.
        java.util.concurrent.atomic.AtomicInteger amount = new java.util.concurrent.atomic.AtomicInteger(100);
        boolean first = amount.compareAndSet(100, 80);
        boolean second = amount.compareAndSet(100, 70);
        System.out.println("first " + first + " second " + second + " now " + amount.get() + " order 12");
    }
}
```

**Expected output**

```output
first true second false now 80 order 12
```

### 3.2 Doosra fail

:::steps
title: Doosra fail
subtitle: Jaise Zerodha aur Doosra fail
nodes: First | Second | Now
captions: true | false | 80
pill: ok | focus
step: 1. First | Order 12 aur amount 100 is node First pe rakho. Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false. | focus: 0
step: 2. Second | Ab Second pe jao aur sample chalao. Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Now | Akhiri node Now pe boundary check karo. False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya. | focus: 2
:::

Rule ko ek baar chala kar seekho. Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false. Execution chhoti hai: order 12, amount 100. Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Doosra fail woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Doosra fail kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. volatile kaafi nahi

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: volatile kaafi nahi
subtitle: Jaise Zerodha order 12 ka counter volatile se nahi bachta dikhaye
nodes: Write | Volatile | Read
captions: published | visible | new value
pill: ok | focus
step: 1. Write | Order 12 aur amount 100 is node Write pe rakho. volatile ka wada visibility hai. Purani cache copy nahi dikhegi. | focus: 0
step: 2. Volatile | Ab Volatile pe jao aur sample chalao. Order 12 ka flag amount 100 ke baad true ho, to reader ko true dikhega. | focus: 1
step: 3. Read | Akhiri node Read pe boundary check karo. Visibility ka matlab atomic increment nahi. Dono shabd interview mein alag rakho. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Dono threads amount 100 ko latest maan kar bhi ek hi 100 se 101 likh sakte hain, order 12 ke counter pe. Right side pe naam volatile kaafi nahi likho. volatile latest write dikhata hai. Woh teen steps ko ek step nahi banata. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Ek writer aur kai readers wale flag pe volatile theek hai. Counter pe nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap volatile kaafi nahi samjha rahe ho.

### 4.1 Latest value

:::steps
title: Latest value
subtitle: Jaise Zerodha aur Latest value
nodes: Write | Volatile | Read
captions: published | visible | new value
pill: ok | focus
step: 1. Write | Order 12 aur amount 100 is node Write pe rakho. volatile ka wada visibility hai. Purani cache copy nahi dikhegi. | focus: 0
step: 2. Volatile | Ab Volatile pe jao aur sample chalao. Order 12 ka flag amount 100 ke baad true ho, to reader ko true dikhega. | focus: 1
step: 3. Read | Akhiri node Read pe boundary check karo. Visibility ka matlab atomic increment nahi. Dono shabd interview mein alag rakho. | focus: 2
:::

Shabd aur asar alag karo. Shabd Latest value hai. volatile ka wada visibility hai. Purani cache copy nahi dikhegi. Order 12 ka flag amount 100 ke baad true ho, to reader ko true dikhega. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Visibility ka matlab atomic increment nahi. Dono shabd interview mein alag rakho. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Latest value ko handle karna hai. Naam Latest value ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Counter ke liye atomic

:::steps
title: Counter ke liye atomic
subtitle: Jaise Zerodha aur Counter ke liye atomic
nodes: Read | Add | Lost
captions: same 100 | both +1 | one lost
pill: ok | focus
step: 1. Read | Order 12 aur amount 100 is node Read pe rakho. Counter ko atomic chahiye kyunki do latest reads ek hi number dekh sakte hain. | focus: 0
step: 2. Add | Ab Add pe jao aur sample chalao. Order 12 pe dono ne 100 dekha aur dono ne 101 likha to ek increment kho gaya. | focus: 1
step: 3. Lost | Akhiri node Lost pe boundary check karo. volatile int++ ko theek nahi karta. AtomicInteger.incrementAndGet karta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Counter ko atomic chahiye kyunki do latest reads ek hi number dekh sakte hain. Hisaab ya status check zor se bolo. Order 12 pe dono ne 100 dekha aur dono ne 101 likha to ek increment kho gaya. Amount 100 wala yeh concrete line hi Counter ke liye atomic padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. volatile int++ ko theek nahi karta. AtomicInteger.incrementAndGet karta hai. Phir success sample dobara bolo: order 12, amount 100, naam Counter ke liye atomic. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Counter ke liye atomic ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: One step means another thread does not see a half finished update. | Ek step ka matlab hai doosra thread aadha update nahi dekhta.
line: get returns the value set replaces it Between them someone else can. | get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai.
line: The return is the new value, not the old one The next. | Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai.
line: An atomic add does not wait for the thread to finish Join. | Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai.
line: CAS does two things together: compare and set Nobody can enter in. | CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta.
line: The second CAS still expects 100, but the value is already 80,. | Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. AtomicInteger.** Ek step ka matlab yeh hai. Ek step ka matlab hai doosra thread aadha update nahi dekhta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe 50 plus 50 atomic add se 100 banate hain. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. addAndGet.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. Safe walk mein order 12 aur amount 100 hai. Order 12 pe do addAndGet 50 ke baad total 100 hota hai. Yahi Jodo aur naya do hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. compareAndSet.** Reviewer poochta hai ki Tabhi jab value wahi ho ek request pe kya badalta hai. CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe pehli call amount 100 ko 80 karti hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. volatile kaafi nahi.** Shabd aur asar alag karo. Shabd Latest value hai. volatile ka wada visibility hai. Purani cache copy nahi dikhegi. Order 12 ka flag amount 100 ke baad true ho, to reader ko true dikhega. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Ek step ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Ek step ka matlab hai doosra thread aadha update nahi dekhta. Sample: Order 12 pe 50 plus 50 atomic add se 100 banate hain.

1. Inputs likho: order id 12 aur amount 100. Node Read yahi sample hai.
2. Rule lagao: Ek step ka matlab hai doosra thread aadha update nahi dekhta.
3. Sample ka result nikaalo: Order 12 pe 50 plus 50 atomic add se 100 banate hain.
4. Uske baad boundary likho: Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho.

**Edges:** Boundary: Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer get aur set alag ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai. Sample: Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi.

1. Inputs likho: order id 12 aur amount 100. Node Get yahi sample hai.
2. Rule lagao: get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai.
3. Sample ka result nikaalo: Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi.
4. Uske baad boundary likho: Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai.

**Edges:** Boundary: Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Jodo aur naya do amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. Sample: Order 12 pe do addAndGet 50 ke baad total 100 hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Old yahi sample hai.
2. Rule lagao: Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai.
3. Sample ka result nikaalo: Order 12 pe do addAndGet 50 ke baad total 100 hota hai.
4. Uske baad boundary likho: Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi.

**Edges:** Boundary: Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Join phir print ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai. Sample: Order 12 ka 100 tab print karo jab dono threads join ho chuke hon.

1. Inputs likho: order id 12 aur amount 100. Node Start yahi sample hai.
2. Rule lagao: Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai.
3. Sample ka result nikaalo: Order 12 ka 100 tab print karo jab dono threads join ho chuke hon.
4. Uske baad boundary likho: Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai.

**Edges:** Boundary: Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Tabhi jab value wahi ho ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. Sample: Order 12 pe pehli call amount 100 ko 80 karti hai.

1. Inputs likho: order id 12 aur amount 100. Node Expect yahi sample hai.
2. Rule lagao: CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta.
3. Sample ka result nikaalo: Order 12 pe pehli call amount 100 ko 80 karti hai.
4. Uske baad boundary likho: Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai.

**Edges:** Boundary: Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Doosra fail sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false. Sample: Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node First yahi sample hai.
2. Rule lagao: Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false.
3. Sample ka result nikaalo: Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya.

**Edges:** Boundary: False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Atomics pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Zerodha ka koi private number mat likhna.

## Q&A

:::qa
Jodo aur naya do kya hai, ek aisi definition mein jo fresher dohra sake?
---
Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe do addAndGet 50 ke baad total 100 hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Join phir print ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka 100 tab print karo jab dono threads join ho chuke hon. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Tabhi jab value wahi ho ki boundary ignore kare to kaun sa bug ship hota hai?
---
CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe pehli call amount 100 ko 80 karti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Doosra fail ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Ek step samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Ek step ka matlab hai doosra thread aadha update nahi dekhta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe 50 plus 50 atomic add se 100 banate hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
get aur set alag ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

