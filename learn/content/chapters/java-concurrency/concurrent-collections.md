---
title: "Concurrent collections"
slug: concurrent-collections
section: java-concurrency
description: "ConcurrentHashMap ko order 12 aur amount 100 se samjho, kyunki alag keys safe rehti hain aur same key ka merge 60 aur 40 ko 100 banata hai."
tags: [concurrenthashmap, merge, hashmap]
---

## Introduction

Concurrent collections woh rule hai jo backend interview mein zor se bolna chahiye. Concurrent collection woh data structure hai jise kai threads ek saath use kar sakein bina poora map lock kiye. Ek tasveer jo madad karti hai: do counters alag bills likh sakte hain. Ek hi bill pe dono likhein to koi rule chahiye jo total na khoye. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: HashMap unsafe hai, ConcurrentHashMap put, merge, Check then act. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: containsKey ke baad put ab bhi race hai, chahe map concurrent ho. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. HashMap unsafe hai

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: HashMap unsafe hai
subtitle: Jaise Flipkart order 12 ko HashMap pe mat likho dikhaye
nodes: Put | Put | Broken
captions: key 12 | key 13 | unsafe
pill: ok | focus
step: 1. Put | Order 12 aur amount 100 is node Put pe rakho. HashMap resize aur link update ek thread ke liye likhe gaye hain. | focus: 0
step: 2. Put | Ab Put pe jao aur sample chalao. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta. | focus: 1
step: 3. Broken | Akhiri node Broken pe boundary check karo. SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. HashMap ke do concurrent put structure ko bigaad sakte hain ya ek update kho sakte hain. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 aur doosri key ko HashMap pe ek saath likhna interview mein galat jawab hai. Uske baad HashMap unsafe hai woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Exception na aaye iska matlab safe nahi. Kabhi data khoya, kabhi loop. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe HashMap unsafe hai kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Do put ek saath

:::steps
title: Do put ek saath
subtitle: Jaise Flipkart aur Do put ek saath
nodes: Put | Put | Broken
captions: key 12 | key 13 | unsafe
pill: ok | focus
step: 1. Put | Order 12 aur amount 100 is node Put pe rakho. HashMap resize aur link update ek thread ke liye likhe gaye hain. | focus: 0
step: 2. Put | Ab Put pe jao aur sample chalao. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta. | focus: 1
step: 3. Broken | Akhiri node Broken pe boundary check karo. SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. | focus: 2
:::

Do put ek saath ka matlab yeh hai. HashMap resize aur link update ek thread ke liye likhe gaye hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Do put ek saath poora nahi hota.

### 1.2 Crash zaroori nahi

:::steps
title: Crash zaroori nahi
subtitle: Jaise Flipkart aur Crash zaroori nahi
nodes: Bug | Silent | Wrong
captions: lost key | no throw | bad total
pill: ok | focus
step: 1. Bug | Order 12 aur amount 100 is node Bug pe rakho. Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai. | focus: 0
step: 2. Silent | Ab Silent pe jao aur sample chalao. Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai. | focus: 1
step: 3. Wrong | Akhiri node Wrong pe boundary check karo. Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai. Is walk ka naam Crash zaroori nahi hai. Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Crash zaroori nahi ko edge ke bina chhodna nahi chahiye.

## 2. ConcurrentHashMap put

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: ConcurrentHashMap put
subtitle: Jaise Flipkart order 12 aur 13 alag keys dikhaye
nodes: 12 | 13 | Both
captions: 100 | 40 | kept
pill: ok | focus
step: 1. 12 | Order 12 aur amount 100 is node 12 pe rakho. Alag keys ek doosre ki entry ko replace nahi karti. | focus: 0
step: 2. 13 | Ab 13 pe jao aur sample chalao. Order 12 amount 100 aur other 40 dono map mein rehte hain. | focus: 1
step: 3. Both | Akhiri node Both pe boundary check karo. Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. | focus: 2
:::

Ek hi order ki kahani rakho. ConcurrentHashMap alag keys ke put ko ek saath rehne deta hai. Hisaab ya status check zor se bolo. Key 12 pe 100 aur key 13 pe 40 dono join ke baad milte hain. Amount 100 wala yeh concrete line hi ConcurrentHashMap put padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Same key pe do plain put mein last write jeetega. Jodna ho to merge use karo. Phir success sample dobara bolo: order 12, amount 100, naam ConcurrentHashMap put. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Alag keys

:::steps
title: Alag keys
subtitle: Jaise Flipkart aur Alag keys
nodes: 12 | 13 | Both
captions: 100 | 40 | kept
pill: ok | focus
step: 1. 12 | Order 12 aur amount 100 is node 12 pe rakho. Alag keys ek doosre ki entry ko replace nahi karti. | focus: 0
step: 2. 13 | Ab 13 pe jao aur sample chalao. Order 12 amount 100 aur other 40 dono map mein rehte hain. | focus: 1
step: 3. Both | Akhiri node Both pe boundary check karo. Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Alag keys ek doosre ki entry ko replace nahi karti. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 aur other 40 dono map mein rehte hain. Yahi Alag keys hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. Amount 100 ko Alag keys ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Alag keys ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program Alag keys ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java MapTwoKeys.java run
public class MapTwoKeys {
    public static void main(String[] args) throws Exception {
        // Distinct keys on ConcurrentHashMap both remain after the joins.
        java.util.concurrent.ConcurrentHashMap<Integer, Integer> map = new java.util.concurrent.ConcurrentHashMap<>();
        Thread a = new Thread(() -> map.put(12, 100));
        Thread b = new Thread(() -> map.put(13, 40));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("order " + map.get(12) + " other " + map.get(13));
    }
}
```

**Expected output**

```output
order 100 other 40
```

### 2.2 Last put same key

:::steps
title: Last put same key
subtitle: Jaise Flipkart aur Last put same key
nodes: Put | Put | Last
captions: 100 | 80 | 80 remains
pill: ok | focus
step: 1. Put | Order 12 aur amount 100 is node Put pe rakho. Same key pe put replace karta hai, add nahi karta. | focus: 0
step: 2. Put | Ab Put pe jao aur sample chalao. Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi. | focus: 1
step: 3. Last | Akhiri node Last pe boundary check karo. Total chahiye to put mat use karo. merge ya compute use karo. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi. Right side pe naam Last put same key likho. Same key pe put replace karta hai, add nahi karta. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Total chahiye to put mat use karo. merge ya compute use karo. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Last put same key samjha rahe ho.

## 3. merge

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: merge
subtitle: Jaise Flipkart order 12 pe 60 aur 40 dikhaye
nodes: 60 | 40 | 100
captions: one put | merge | sum
pill: ok | focus
step: 1. 60 | Order 12 aur amount 100 is node 60 pe rakho. merge ka combine step us key ke liye atomic hota hai. | focus: 0
step: 2. 40 | Ab 40 pe jao aur sample chalao. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale. | focus: 1
step: 3. 100 | Akhiri node 100 pe boundary check karo. Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. 60 aur 40 order 12 pe jude to total 100 hota hai. Is walk ka naam merge hai. merge key na ho to value daalta hai. Key ho to dono values ko function se jodta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Function ko side effect mat do. Woh ek se zyada baar chal sakti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. merge ko edge ke bina chhodna nahi chahiye.

### 3.1 Atomic jod

:::steps
title: Atomic jod
subtitle: Jaise Flipkart aur Atomic jod
nodes: 60 | 40 | 100
captions: one put | merge | sum
pill: ok | focus
step: 1. 60 | Order 12 aur amount 100 is node 60 pe rakho. merge ka combine step us key ke liye atomic hota hai. | focus: 0
step: 2. 40 | Ab 40 pe jao aur sample chalao. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale. | focus: 1
step: 3. 100 | Akhiri node 100 pe boundary check karo. Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. | focus: 2
:::

Reviewer poochta hai ki Atomic jod ek request pe kya badalta hai. merge ka combine step us key ke liye atomic hota hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Atomic jod ka happy path hai. Phir yeh break lagao: Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. Dono check boli hui answer mein hone chahiye. Naam Atomic jod ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program Atomic jod ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java MergeSameKey.java run
public class MergeSameKey {
    public static void main(String[] args) throws Exception {
        // merge adds 60 and 40 for key 12, so the stored total is 100.
        java.util.concurrent.ConcurrentHashMap<Integer, Integer> map = new java.util.concurrent.ConcurrentHashMap<>();
        Thread a = new Thread(() -> map.merge(12, 60, Integer::sum));
        Thread b = new Thread(() -> map.merge(12, 40, Integer::sum));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("order 12 total " + map.get(12));
    }
}
```

**Expected output**

```output
order 12 total 100
```

### 3.2 Function simple rakho

:::steps
title: Function simple rakho
subtitle: Jaise Flipkart aur Function simple rakho
nodes: In | Sum | Out
captions: 60 and 40 | add | 100
pill: ok | focus
step: 1. In | Order 12 aur amount 100 is node In pe rakho. Function sirf do numbers ka naya number de. Woh database call na kare. | focus: 0
step: 2. Sum | Ab Sum pe jao aur sample chalao. Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo. | focus: 1
step: 3. Out | Akhiri node Out pe boundary check karo. Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Function sirf do numbers ka naya number de. Woh database call na kare. Execution chhoti hai: order 12, amount 100. Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo. Uske baad Function simple rakho woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Function simple rakho kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Check then act

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Check then act
subtitle: Jaise Flipkart order 12 pe contains phir put dikhaye
nodes: Check | Other | Act
captions: missing | inserts | your put
pill: ok | focus
step: 1. Check | Order 12 aur amount 100 is node Check pe rakho. Gap isliye hai kyunki containsKey aur put alag atomic calls hain. | focus: 0
step: 2. Other | Ab Other pe jao aur sample chalao. Order 12 amount 100 is gap mein doosre thread se aa sakta hai. | focus: 1
step: 3. Act | Akhiri node Act pe boundary check karo. Dono calls concurrent map pe hon, phir bhi joda atomic nahi hota. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ke liye containsKey false aaya, doosra thread 100 daal chuka, aapka put use mita sakta hai. Right side pe naam Check then act likho. Check then act ka matlab hai pehle dekho phir likho. Dono ke beech doosra thread ghus jata hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. putIfAbsent ya merge yeh gap band karte hain. Do alag calls nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Check then act samjha rahe ho. Naam Check then act ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 Beech ka gap

:::steps
title: Beech ka gap
subtitle: Jaise Flipkart aur Beech ka gap
nodes: Check | Other | Act
captions: missing | inserts | your put
pill: ok | focus
step: 1. Check | Order 12 aur amount 100 is node Check pe rakho. Gap isliye hai kyunki containsKey aur put alag atomic calls hain. | focus: 0
step: 2. Other | Ab Other pe jao aur sample chalao. Order 12 amount 100 is gap mein doosre thread se aa sakta hai. | focus: 1
step: 3. Act | Akhiri node Act pe boundary check karo. Dono calls concurrent map pe hon, phir bhi joda atomic nahi hota. | focus: 2
:::

Shabd aur asar alag karo. Shabd Beech ka gap hai. Gap isliye hai kyunki containsKey aur put alag atomic calls hain. Order 12 amount 100 is gap mein doosre thread se aa sakta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Dono calls concurrent map pe hon, phir bhi joda atomic nahi hota. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Beech ka gap ko handle karna hai. Naam Beech ka gap ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Ek method use karo

:::steps
title: Ek method use karo
subtitle: Jaise Flipkart aur Ek method use karo
nodes: Gap | putIfAbsent | Safe
captions: two calls | one call | no gap
pill: ok | focus
step: 1. Gap | Order 12 aur amount 100 is node Gap pe rakho. Ek method woh race hatata hai kyunki check aur write ek hi operation mein hote hain. | focus: 0
step: 2. putIfAbsent | Ab putIfAbsent pe jao aur sample chalao. Order 12 pe amount 100 tabhi daalo jab key na ho, putIfAbsent se. | focus: 1
step: 3. Safe | Akhiri node Safe pe boundary check karo. Manual if ko chhod kar ek method lena hi concurrent collection ka asli fayda hai. | focus: 2
:::

Ek hi order ki kahani rakho. Ek method woh race hatata hai kyunki check aur write ek hi operation mein hote hain. Hisaab ya status check zor se bolo. Order 12 pe amount 100 tabhi daalo jab key na ho, putIfAbsent se. Amount 100 wala yeh concrete line hi Ek method use karo padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Manual if ko chhod kar ek method lena hi concurrent collection ka asli fayda hai. Phir success sample dobara bolo: order 12, amount 100, naam Ek method use karo. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: HashMap resize and link updates were written for one thread. | HashMap resize aur link update ek thread ke liye likhe gaye hain.
line: The bug stays quiet A test passes once and production data is. | Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai.
line: Distinct keys do not replace each other's entries. | Alag keys ek doosre ki entry ko replace nahi karti.
line: put on the same key replaces It does not add. | Same key pe put replace karta hai, add nahi karta.
line: The combine step of merge is atomic for that key. | merge ka combine step us key ke liye atomic hota hai.
line: The function should only turn two numbers into a new number It. | Function sirf do numbers ka naya number de. Woh database call na kare.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. HashMap unsafe hai.** Do put ek saath ka matlab yeh hai. HashMap resize aur link update ek thread ke liye likhe gaye hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. ConcurrentHashMap put.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Alag keys ek doosre ki entry ko replace nahi karti. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 aur other 40 dono map mein rehte hain. Yahi Alag keys hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. merge.** Reviewer poochta hai ki Atomic jod ek request pe kya badalta hai. merge ka combine step us key ke liye atomic hota hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Check then act.** Shabd aur asar alag karo. Shabd Beech ka gap hai. Gap isliye hai kyunki containsKey aur put alag atomic calls hain. Order 12 amount 100 is gap mein doosre thread se aa sakta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Do put ek saath ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: HashMap resize aur link update ek thread ke liye likhe gaye hain. Sample: Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta.

1. Inputs likho: order id 12 aur amount 100. Node Put yahi sample hai.
2. Rule lagao: HashMap resize aur link update ek thread ke liye likhe gaye hain.
3. Sample ka result nikaalo: Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta.
4. Uske baad boundary likho: SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai.

**Edges:** Boundary: SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Crash zaroori nahi ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai. Sample: Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai.

1. Inputs likho: order id 12 aur amount 100. Node Bug yahi sample hai.
2. Rule lagao: Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai.
3. Sample ka result nikaalo: Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai.
4. Uske baad boundary likho: Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon.

**Edges:** Boundary: Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Alag keys amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Alag keys ek doosre ki entry ko replace nahi karti. Sample: Order 12 amount 100 aur other 40 dono map mein rehte hain.

1. Inputs likho: order id 12 aur amount 100. Node 12 yahi sample hai.
2. Rule lagao: Alag keys ek doosre ki entry ko replace nahi karti.
3. Sample ka result nikaalo: Order 12 amount 100 aur other 40 dono map mein rehte hain.
4. Uske baad boundary likho: Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai.

**Edges:** Boundary: Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Last put same key ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Same key pe put replace karta hai, add nahi karta. Sample: Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi.

1. Inputs likho: order id 12 aur amount 100. Node Put yahi sample hai.
2. Rule lagao: Same key pe put replace karta hai, add nahi karta.
3. Sample ka result nikaalo: Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi.
4. Uske baad boundary likho: Total chahiye to put mat use karo. merge ya compute use karo.

**Edges:** Boundary: Total chahiye to put mat use karo. merge ya compute use karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Atomic jod ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: merge ka combine step us key ke liye atomic hota hai. Sample: Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale.

1. Inputs likho: order id 12 aur amount 100. Node 60 yahi sample hai.
2. Rule lagao: merge ka combine step us key ke liye atomic hota hai.
3. Sample ka result nikaalo: Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale.
4. Uske baad boundary likho: Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai.

**Edges:** Boundary: Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Function simple rakho sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Function sirf do numbers ka naya number de. Woh database call na kare. Sample: Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo.

1. Inputs likho: order id 12 aur amount 100. Node In yahi sample hai.
2. Rule lagao: Function sirf do numbers ka naya number de. Woh database call na kare.
3. Sample ka result nikaalo: Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo.
4. Uske baad boundary likho: Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai.

**Edges:** Boundary: Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Concurrent collections pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Flipkart ka koi private number mat likhna.

## Q&A

:::qa
Alag keys kya hai, ek aisi definition mein jo fresher dohra sake?
---
Alag keys ek doosre ki entry ko replace nahi karti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 aur other 40 dono map mein rehte hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Last put same key ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Same key pe put replace karta hai, add nahi karta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Total chahiye to put mat use karo. merge ya compute use karo. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Atomic jod ki boundary ignore kare to kaun sa bug ship hota hai?
---
merge ka combine step us key ke liye atomic hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Function simple rakho ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Function sirf do numbers ka naya number de. Woh database call na kare. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Do put ek saath samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
HashMap resize aur link update ek thread ke liye likhe gaye hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Crash zaroori nahi ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

