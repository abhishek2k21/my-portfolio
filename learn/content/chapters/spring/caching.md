---
title: Caching
slug: caching
section: spring
description: "Caching ko order 12 aur amount 100 se samjho, kyunki doosri read database tak nahi jaati jab tak key fresh ho."
tags: [cache, evict, ttl]
---

## Introduction

Caching woh rule hai jo backend interview mein zor se bolna chahiye. Cache ka matlab hai mehnga jawab thodi der ke liye paas rakhna, taaki same sawal dobara mehnga na pade. Ek tasveer jo madad karti hai: counter pe order 12 ka bill ek baar nikalta hai, doosri baar wahi slip dikha di jati hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Cache kyun, Hit aur miss, Evict, Key aur TTL. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: update ke baad purani amount cache mein reh gayi to client galat 100 dekhta rahega. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Cache kyun

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Cache kyun
subtitle: Jaise Uber order 12 ki doosri read sasti ho dikhaye
nodes: First | Store | Second
captions: load 100 | keep | reuse
pill: ok | focus
step: 1. First | Order 12 aur amount 100 is node First pe rakho. Repeated read woh hai jiska key same hai. Same order id same cache entry hai. | focus: 0
step: 2. Store | Ab Store pe jao aur sample chalao. Order 12 ki pehli read amount 100 load karti hai, doosri read wahi 100 deti hai. | focus: 1
step: 3. Second | Akhiri node Second pe boundary check karo. Id badal jaye to woh repeat nahi hai. Order 13 ko order 12 ka 100 mat do. | focus: 2
:::

Rule ko ek baar chala kar seekho. Cache tab kaam aata hai jab same data baar baar pucha jaye aur woh jaldi badle nahi. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 do baar pucha jaye to doosri baar database call nahi honi chahiye. Uske baad Cache kyun woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Har request unique ho to cache sirf memory khayegi, time nahi bachayegi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Cache kyun kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi. Naam Cache kyun ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 1.1 Bar bar wali read

:::steps
title: Bar bar wali read
subtitle: Jaise Uber aur Bar bar wali read
nodes: First | Store | Second
captions: load 100 | keep | reuse
pill: ok | focus
step: 1. First | Order 12 aur amount 100 is node First pe rakho. Repeated read woh hai jiska key same hai. Same order id same cache entry hai. | focus: 0
step: 2. Store | Ab Store pe jao aur sample chalao. Order 12 ki pehli read amount 100 load karti hai, doosri read wahi 100 deti hai. | focus: 1
step: 3. Second | Akhiri node Second pe boundary check karo. Id badal jaye to woh repeat nahi hai. Order 13 ko order 12 ka 100 mat do. | focus: 2
:::

Bar bar wali read ka matlab yeh hai. Repeated read woh hai jiska key same hai. Same order id same cache entry hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ki pehli read amount 100 load karti hai, doosri read wahi 100 deti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Id badal jaye to woh repeat nahi hai. Order 13 ko order 12 ka 100 mat do. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Bar bar wali read poora nahi hota.

### 1.2 Latency

:::steps
title: Latency
subtitle: Jaise Uber aur Latency
nodes: Db | Cache | Time
captions: slow | local | shorter
pill: ok | focus
step: 1. Db | Order 12 aur amount 100 is node Db pe rakho. Latency woh time hai jo jawab aane mein lagta hai. Local cache network se chhota hota hai. | focus: 0
step: 2. Cache | Ab Cache pe jao aur sample chalao. Order 12 amount 100 cache se aaye to user ko database ke round trip ka wait nahi karna padta. | focus: 1
step: 3. Time | Akhiri node Time pe boundary check karo. Cache hit slow tab bhi ho sakta hai jab value bahut badi ho ya lock pe atak jaye. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 cache se aaye to user ko database ke round trip ka wait nahi karna padta. Is walk ka naam Latency hai. Latency woh time hai jo jawab aane mein lagta hai. Local cache network se chhota hota hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Cache hit slow tab bhi ho sakta hai jab value bahut badi ho ya lock pe atak jaye. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Latency ko edge ke bina chhodna nahi chahiye.

## 2. Hit aur miss

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Hit aur miss
subtitle: Jaise Uber order 12 pehli baar load, doosri hit dikhaye
nodes: Miss | Load | Put
captions: empty | source | store 100
pill: ok | focus
step: 1. Miss | Order 12 aur amount 100 is node Miss pe rakho. Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai. | focus: 0
step: 2. Load | Ab Load pe jao aur sample chalao. Order 12 ki pehli read amount 100 load karti hai aur loads 1 ho jata hai. | focus: 1
step: 3. Put | Akhiri node Put pe boundary check karo. Load fail ho jaye to khali value cache mein mat daalo, warna agle log error ko success samajh lenge. | focus: 2
:::

Ek hi order ki kahani rakho. Miss ka matlab cache mein key nahi thi, isliye asli source chala. Hit ka matlab key mil gayi. Hisaab ya status check zor se bolo. Order 12 pehli baar miss hai aur load 1 hai, doosri baar hit hai aur amount 100 wahi rehta hai. Amount 100 wala yeh concrete line hi Hit aur miss padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Hit rate 100 percent expect mat karo. Pehli request hamesha miss hoti hai. Phir success sample dobara bolo: order 12, amount 100, naam Hit aur miss. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Pehli load

:::steps
title: Pehli load
subtitle: Jaise Uber aur Pehli load
nodes: Miss | Load | Put
captions: empty | source | store 100
pill: ok | focus
step: 1. Miss | Order 12 aur amount 100 is node Miss pe rakho. Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai. | focus: 0
step: 2. Load | Ab Load pe jao aur sample chalao. Order 12 ki pehli read amount 100 load karti hai aur loads 1 ho jata hai. | focus: 1
step: 3. Put | Akhiri node Put pe boundary check karo. Load fail ho jaye to khali value cache mein mat daalo, warna agle log error ko success samajh lenge. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai. Safe walk mein order 12 aur amount 100 hai. Order 12 ki pehli read amount 100 load karti hai aur loads 1 ho jata hai. Yahi Pehli load hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Load fail ho jaye to khali value cache mein mat daalo, warna agle log error ko success samajh lenge. Amount 100 ko Pehli load ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Doosri read

:::steps
title: Doosri read
subtitle: Jaise Uber aur Doosri read
nodes: Hit | Skip | Same
captions: key found | no load | 100 again
pill: ok | focus
step: 1. Hit | Order 12 aur amount 100 is node Hit pe rakho. Doosri read hit hai. Source dubara nahi chalta. Wahi stored value milti hai. | focus: 0
step: 2. Skip | Ab Skip pe jao aur sample chalao. Order 12 ki doosri read bhi 100 deti hai aur loads 1 pe hi rehta hai. | focus: 1
step: 3. Same | Akhiri node Same pe boundary check karo. Do process alag cache rakhein to ek ki doosri read doosre process ke liye pehli miss ho sakti hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki doosri read bhi 100 deti hai aur loads 1 pe hi rehta hai. Right side pe naam Doosri read likho. Doosri read hit hai. Source dubara nahi chalta. Wahi stored value milti hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Do process alag cache rakhein to ek ki doosri read doosre process ke liye pehli miss ho sakti hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Doosri read samjha rahe ho.

Yeh program Doosri read ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java CacheSecondRead.java run
public class CacheSecondRead {
    public static void main(String[] args) {
        // concept-model loads order 12 once and serves the second read from the map
        java.util.Map<Integer, Integer> cache = new java.util.HashMap<>();
        int loads = 0;
        if (!cache.containsKey(12)) {
            loads += 1;
            cache.put(12, 100);
        }
        int first = cache.get(12);
        if (!cache.containsKey(12)) {
            loads += 1;
            cache.put(12, 100);
        }
        int second = cache.get(12);
        System.out.println("loads " + loads + " values " + first + " " + second);
    }
}
```

**Expected output**

```output
loads 1 values 100 100
```

## 3. Evict

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Evict
subtitle: Jaise Uber order 12 update pe key hatao dikhaye
nodes: Update | Remove | Next
captions: new amount | drop key | reload
pill: ok | focus
step: 1. Update | Order 12 aur amount 100 is node Update pe rakho. Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi. | focus: 0
step: 2. Remove | Ab Remove pe jao aur sample chalao. Order 12 ki amount 100 badalne pe cache se 12 hatao, warna agli read purana 100 degi. | focus: 1
step: 3. Next | Akhiri node Next pe boundary check karo. Evict fail ho aur update success ho jaye to stale data reh jata hai. Ise log karo. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 update hone ke baad key hat ti hai aur agli read miss hoti hai. Is walk ka naam Evict hai. Evict ka matlab hai key ko cache se hata dena taaki agli read naya value load kare. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Evict bhool gaye to client purana amount dekhta rahega jab tak TTL khatam na ho. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Evict ko edge ke bina chhodna nahi chahiye.

### 3.1 Update ke baad

:::steps
title: Update ke baad
subtitle: Jaise Uber aur Update ke baad
nodes: Update | Remove | Next
captions: new amount | drop key | reload
pill: ok | focus
step: 1. Update | Order 12 aur amount 100 is node Update pe rakho. Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi. | focus: 0
step: 2. Remove | Ab Remove pe jao aur sample chalao. Order 12 ki amount 100 badalne pe cache se 12 hatao, warna agli read purana 100 degi. | focus: 1
step: 3. Next | Akhiri node Next pe boundary check karo. Evict fail ho aur update success ho jaye to stale data reh jata hai. Ise log karo. | focus: 2
:::

Reviewer poochta hai ki Update ke baad ek request pe kya badalta hai. Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi. Jawab sample se do, arrow wale diagram se nahi. Order 12 ki amount 100 badalne pe cache se 12 hatao, warna agli read purana 100 degi. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Update ke baad ka happy path hai. Phir yeh break lagao: Evict fail ho aur update success ho jaye to stale data reh jata hai. Ise log karo. Dono check boli hui answer mein hone chahiye. Naam Update ke baad ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Stale amount

:::steps
title: Stale amount
subtitle: Jaise Uber aur Stale amount
nodes: Old | Client | Wrong
captions: cached 100 | reads it | stale
pill: ok | focus
step: 1. Old | Order 12 aur amount 100 is node Old pe rakho. Stale ka matlab cache mein woh value hai jo database mein ab nahi hai. | focus: 0
step: 2. Client | Ab Client pe jao aur sample chalao. Database mein order 12 ki amount badal chuki ho aur cache ab bhi 100 dikhaye, to woh stale hai. | focus: 1
step: 3. Wrong | Akhiri node Wrong pe boundary check karo. Paise wale screen pe stale amount dikhana galat faisla karwa sakta hai. Wahan TTL chhota rakho ya evict pakka karo. | focus: 2
:::

Rule ko ek baar chala kar seekho. Stale ka matlab cache mein woh value hai jo database mein ab nahi hai. Execution chhoti hai: order 12, amount 100. Database mein order 12 ki amount badal chuki ho aur cache ab bhi 100 dikhaye, to woh stale hai. Uske baad Stale amount woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Paise wale screen pe stale amount dikhana galat faisla karwa sakta hai. Wahan TTL chhota rakho ya evict pakka karo. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Stale amount kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

Yeh program Stale amount ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java CacheAfterRemove.java run
public class CacheAfterRemove {
    public static void main(String[] args) {
        // concept-model drops key 12 after an update so the next read is a miss
        java.util.Map<Integer, Integer> cache = new java.util.HashMap<>();
        cache.put(12, 100);
        cache.remove(12);
        System.out.println(cache.containsKey(12) ? "hit 100" : "miss order 12");
    }
}
```

**Expected output**

```output
miss order 12
```

## 4. Key aur TTL

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Key aur TTL
subtitle: Jaise Uber order 12 ki key aur expiry dikhaye
nodes: Id | Key | Value
captions: 12 | order:12 | 100
pill: ok | focus
step: 1. Id | Order 12 aur amount 100 is node Id pe rakho. Key mein woh hissa hona chahiye jo value ko unique banaye. Id unique hai, amount nahi. | focus: 0
step: 2. Key | Ab Key pe jao aur sample chalao. Order 12 amount 100 ki key order 12 honi chahiye, taaki doosra order apna amount alag rakhe. | focus: 1
step: 3. Value | Akhiri node Value pe boundary check karo. Key mein user input bina limit ke jodoge to memory attack ho sakti hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki key mein id 12 honi chahiye, sirf amount 100 nahi, warna do orders takra jayenge. Right side pe naam Key aur TTL likho. Key woh string hai jis se value milti hai. TTL woh time hai jiske baad value apne aap hat jati hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. TTL infinite kar doge to stale data kabhi nahi jayega. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Key aur TTL samjha rahe ho. Naam Key aur TTL ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 Key ka design

:::steps
title: Key ka design
subtitle: Jaise Uber aur Key ka design
nodes: Id | Key | Value
captions: 12 | order:12 | 100
pill: ok | focus
step: 1. Id | Order 12 aur amount 100 is node Id pe rakho. Key mein woh hissa hona chahiye jo value ko unique banaye. Id unique hai, amount nahi. | focus: 0
step: 2. Key | Ab Key pe jao aur sample chalao. Order 12 amount 100 ki key order 12 honi chahiye, taaki doosra order apna amount alag rakhe. | focus: 1
step: 3. Value | Akhiri node Value pe boundary check karo. Key mein user input bina limit ke jodoge to memory attack ho sakti hai. | focus: 2
:::

Shabd aur asar alag karo. Shabd Key ka design hai. Key mein woh hissa hona chahiye jo value ko unique banaye. Id unique hai, amount nahi. Order 12 amount 100 ki key order 12 honi chahiye, taaki doosra order apna amount alag rakhe. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Key mein user input bina limit ke jodoge to memory attack ho sakti hai. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Key ka design ko handle karna hai. Naam Key ka design ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Expiry

:::steps
title: Expiry
subtitle: Jaise Uber aur Expiry
nodes: Put | Wait | Gone
captions: store 100 | ttl | miss
pill: ok | focus
step: 1. Put | Order 12 aur amount 100 is node Put pe rakho. Expiry ke baad key miss ho jati hai aur agli read source se aati hai. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 amount 100 tab tak cache mein rehta hai jab tak TTL khatam na ho. | focus: 1
step: 3. Gone | Akhiri node Gone pe boundary check karo. Bahut lamba TTL stale badhata hai. Bahut chhota TTL cache ko useless bana deta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Expiry ke baad key miss ho jati hai aur agli read source se aati hai. Hisaab ya status check zor se bolo. Order 12 amount 100 tab tak cache mein rehta hai jab tak TTL khatam na ho. Amount 100 wala yeh concrete line hi Expiry padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Bahut lamba TTL stale badhata hai. Bahut chhota TTL cache ko useless bana deta hai. Phir success sample dobara bolo: order 12, amount 100, naam Expiry. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A repeated read is one whose key is the same The same. | Repeated read woh hai jiska key same hai. Same order id same cache entry hai.
line: Latency is the time the answer takes to arrive A local cache. | Latency woh time hai jo jawab aane mein lagta hai. Local cache network se chhota hota hai.
line: The first call is a miss The amount comes from the source. | Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai.
line: The second read is a hit The source does not run again. | Doosri read hit hai. Source dubara nahi chalta. Wahi stored value milti hai.
line: The update and the evict should be one flow, not something you. | Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi.
line: Stale means the cache holds a value that is no longer the. | Stale ka matlab cache mein woh value hai jo database mein ab nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Cache kyun.** Bar bar wali read ka matlab yeh hai. Repeated read woh hai jiska key same hai. Same order id same cache entry hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ki pehli read amount 100 load karti hai, doosri read wahi 100 deti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Hit aur miss.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai. Safe walk mein order 12 aur amount 100 hai. Order 12 ki pehli read amount 100 load karti hai aur loads 1 ho jata hai. Yahi Pehli load hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Evict.** Reviewer poochta hai ki Update ke baad ek request pe kya badalta hai. Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi. Jawab sample se do, arrow wale diagram se nahi. Order 12 ki amount 100 badalne pe cache se 12 hatao, warna agli read purana 100 degi. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Key aur TTL.** Shabd aur asar alag karo. Shabd Key ka design hai. Key mein woh hissa hona chahiye jo value ko unique banaye. Id unique hai, amount nahi. Order 12 amount 100 ki key order 12 honi chahiye, taaki doosra order apna amount alag rakhe. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Bar bar wali read ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Repeated read woh hai jiska key same hai. Same order id same cache entry hai. Sample: Order 12 ki pehli read amount 100 load karti hai, doosri read wahi 100 deti hai.

1. Inputs likho: order id 12 aur amount 100. Node First yahi sample hai.
2. Rule lagao: Repeated read woh hai jiska key same hai. Same order id same cache entry hai.
3. Sample ka result nikaalo: Order 12 ki pehli read amount 100 load karti hai, doosri read wahi 100 deti hai.
4. Uske baad boundary likho: Id badal jaye to woh repeat nahi hai. Order 13 ko order 12 ka 100 mat do.

**Edges:** Boundary: Id badal jaye to woh repeat nahi hai. Order 13 ko order 12 ka 100 mat do. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Latency ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Latency woh time hai jo jawab aane mein lagta hai. Local cache network se chhota hota hai. Sample: Order 12 amount 100 cache se aaye to user ko database ke round trip ka wait nahi karna padta.

1. Inputs likho: order id 12 aur amount 100. Node Db yahi sample hai.
2. Rule lagao: Latency woh time hai jo jawab aane mein lagta hai. Local cache network se chhota hota hai.
3. Sample ka result nikaalo: Order 12 amount 100 cache se aaye to user ko database ke round trip ka wait nahi karna padta.
4. Uske baad boundary likho: Cache hit slow tab bhi ho sakta hai jab value bahut badi ho ya lock pe atak jaye.

**Edges:** Boundary: Cache hit slow tab bhi ho sakta hai jab value bahut badi ho ya lock pe atak jaye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Pehli load amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai. Sample: Order 12 ki pehli read amount 100 load karti hai aur loads 1 ho jata hai.

1. Inputs likho: order id 12 aur amount 100. Node Miss yahi sample hai.
2. Rule lagao: Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai.
3. Sample ka result nikaalo: Order 12 ki pehli read amount 100 load karti hai aur loads 1 ho jata hai.
4. Uske baad boundary likho: Load fail ho jaye to khali value cache mein mat daalo, warna agle log error ko success samajh lenge.

**Edges:** Boundary: Load fail ho jaye to khali value cache mein mat daalo, warna agle log error ko success samajh lenge. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Doosri read ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Doosri read hit hai. Source dubara nahi chalta. Wahi stored value milti hai. Sample: Order 12 ki doosri read bhi 100 deti hai aur loads 1 pe hi rehta hai.

1. Inputs likho: order id 12 aur amount 100. Node Hit yahi sample hai.
2. Rule lagao: Doosri read hit hai. Source dubara nahi chalta. Wahi stored value milti hai.
3. Sample ka result nikaalo: Order 12 ki doosri read bhi 100 deti hai aur loads 1 pe hi rehta hai.
4. Uske baad boundary likho: Do process alag cache rakhein to ek ki doosri read doosre process ke liye pehli miss ho sakti hai.

**Edges:** Boundary: Do process alag cache rakhein to ek ki doosri read doosre process ke liye pehli miss ho sakti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Update ke baad ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi. Sample: Order 12 ki amount 100 badalne pe cache se 12 hatao, warna agli read purana 100 degi.

1. Inputs likho: order id 12 aur amount 100. Node Update yahi sample hai.
2. Rule lagao: Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi.
3. Sample ka result nikaalo: Order 12 ki amount 100 badalne pe cache se 12 hatao, warna agli read purana 100 degi.
4. Uske baad boundary likho: Evict fail ho aur update success ho jaye to stale data reh jata hai. Ise log karo.

**Edges:** Boundary: Evict fail ho aur update success ho jaye to stale data reh jata hai. Ise log karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Stale amount sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Stale ka matlab cache mein woh value hai jo database mein ab nahi hai. Sample: Database mein order 12 ki amount badal chuki ho aur cache ab bhi 100 dikhaye, to woh stale hai.

1. Inputs likho: order id 12 aur amount 100. Node Old yahi sample hai.
2. Rule lagao: Stale ka matlab cache mein woh value hai jo database mein ab nahi hai.
3. Sample ka result nikaalo: Database mein order 12 ki amount badal chuki ho aur cache ab bhi 100 dikhaye, to woh stale hai.
4. Uske baad boundary likho: Paise wale screen pe stale amount dikhana galat faisla karwa sakta hai. Wahan TTL chhota rakho ya evict pakka karo.

**Edges:** Boundary: Paise wale screen pe stale amount dikhana galat faisla karwa sakta hai. Wahan TTL chhota rakho ya evict pakka karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Caching pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Uber ka koi private number mat likhna.

## Q&A

:::qa
Pehli load kya hai, ek aisi definition mein jo fresher dohra sake?
---
Pehli call miss hoti hai. Source se amount aata hai aur cache mein daal diya jata hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki pehli read amount 100 load karti hai aur loads 1 ho jata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Load fail ho jaye to khali value cache mein mat daalo, warna agle log error ko success samajh lenge. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Doosri read ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Doosri read hit hai. Source dubara nahi chalta. Wahi stored value milti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki doosri read bhi 100 deti hai aur loads 1 pe hi rehta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Do process alag cache rakhein to ek ki doosri read doosre process ke liye pehli miss ho sakti hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Update ke baad ki boundary ignore kare to kaun sa bug ship hota hai?
---
Update aur evict ek hi flow mein hone chahiye, alag yaad se nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki amount 100 badalne pe cache se 12 hatao, warna agli read purana 100 degi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Evict fail ho aur update success ho jaye to stale data reh jata hai. Ise log karo. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Stale amount ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Stale ka matlab cache mein woh value hai jo database mein ab nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Database mein order 12 ki amount badal chuki ho aur cache ab bhi 100 dikhaye, to woh stale hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Paise wale screen pe stale amount dikhana galat faisla karwa sakta hai. Wahan TTL chhota rakho ya evict pakka karo. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Bar bar wali read samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Repeated read woh hai jiska key same hai. Same order id same cache entry hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki pehli read amount 100 load karti hai, doosri read wahi 100 deti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Id badal jaye to woh repeat nahi hai. Order 13 ko order 12 ka 100 mat do. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Latency ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Latency woh time hai jo jawab aane mein lagta hai. Local cache network se chhota hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 cache se aaye to user ko database ke round trip ka wait nahi karna padta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Cache hit slow tab bhi ho sakta hai jab value bahut badi ho ya lock pe atak jaye. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

