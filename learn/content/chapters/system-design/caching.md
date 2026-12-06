---
title: Caching
slug: caching
section: system-design
description: "Cache ek chhoti tez copy hai. Hit matlab fresh entry mili, miss matlab source tak jaana pada, TTL ke baad entry purani hoti hai, aur invalidation source badalte hi copy hata deta hai."
tags: [cache, ttl, invalidation, hit-miss]
---

## Introduction

Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Is chapter ke do programs 1 3 aur 2 2 print karte hain. Dono lesson assumption hain.

Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Inhe ek dusre mein mat jodna jab units alag hon. purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.

## 1. Hit, miss, aur TTL

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Hit, miss, aur TTL
subtitle: Jaise Zomato menu key fresh hai ya nahi dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Hit fresh copy hai. Miss source tak ki trip hai. | focus: 0
step: 2. Example | Example Zomato jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Galat line yeh hai: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Zomato aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Hit fresh copy hai. Miss source tak ki trip hai. | focus: 0
step: 2. Example | Example Zomato jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Zomato ka dashboard dekh liya. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye.

Boundary yeh hai: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Zomato aur Ek request ka rasta
nodes: Key | Expiry | Source
captions: menu | ttl | database
pill: ok | focus
step: 1. Key | Menu key aati hai, isliye lookup yahin se shuru hota hai. | focus: 0
step: 2. Expiry | TTL abhi valid ho to hit hai, kyunki copy fresh hai. | focus: 1
step: 3. Source | Miss pe source padho aur nayi expiry ke saath store karo. | focus: 2
:::

Request menu key maangti hai, cache expiry check karta hai, aur sirf miss database tak jaati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. TTL wala trace

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: TTL wala trace
subtitle: Jaise Zomato teen ticks pe menu key dikhaye
nodes: Input | Step | Result
captions: given | rule | 1 3
pill: ok | focus
step: 1. Input | Input: menu tick 1, menu tick 2, menu tick 5, fare tick 5, TTL 3, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Hit ke liye stored expiry tick se badi ya barabar honi chahiye. Miss tick plus TTL store karta hai. | focus: 1
step: 3. Result | Result 1 3 hai. | focus: 2
:::

Pehla program CacheTtl.java output 1 3 deta hai. Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Zomato aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 1 3
pill: ok | focus
step: 1. Input | Input: menu tick 1, menu tick 2, menu tick 5, fare tick 5, TTL 3, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Hit ke liye stored expiry tick se badi ya barabar honi chahiye. Miss tick plus TTL store karta hai. | focus: 1
step: 3. Result | Result 1 3 hai. | focus: 2
:::

Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo.

Yeh trace ek menu cache ka checkpoint hai. 1 3 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Zomato aur Program
nodes: File | Run | Stdout
captions: CacheTtl.java | java | 1 3
pill: ok | focus
step: 1. File | File CacheTtl.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 1 3 hona chahiye. | focus: 2
:::

Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Comment padho. Wahan lesson numbers ka matlab likha hai. Zomato ka naam wahan claim ki tarah nahi hai.

Agar aap program ko pehle chala kar 1 3 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek menu cache samjhane ke liye hai. Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Output 1 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 1 3 se milao.

```java CacheTtl.java run
public class CacheTtl {
    public static void main(String[] args) {
        // TTL is the tick when a stored menu stops being fresh
        java.util.HashMap<String, Integer> expiry = new java.util.HashMap<String, Integer>();
        int hits = 0;
        int misses = 0;
        String[] keys = {"menu", "menu", "menu", "fare"};
        int[] ticks = {1, 2, 5, 5};
        int ttl = 3;
        for (int i = 0; i < keys.length; i++) {
            Integer exp = expiry.get(keys[i]);
            if (exp != null && ticks[i] <= exp) {
                hits++;
            } else {
                misses++;
                expiry.put(keys[i], ticks[i] + ttl);
            }
        }
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
1 3
```

## 3. Invalidation

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Invalidation
subtitle: Jaise Zomato write ke baad copy hat-te hue dikhaye
nodes: Input | Rule | Out
captions: given | step | 2 2
pill: ok | focus
step: 1. Input | Input: menu key pe get, get, remove, get, get, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai. | focus: 1
step: 3. Out | Output 2 2 hai. | focus: 2
:::

Doosra program CacheInvalidate.java output 2 2 deta hai. Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Zomato aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 2 2
pill: ok | focus
step: 1. Input | Input: menu key pe get, get, remove, get, get, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai. | focus: 1
step: 3. Out | Output 2 2 hai. | focus: 2
:::

Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Is trace ko pehle program ke output 1 3 se mat jodo jab tak units same na hon.

Edge: Agar doosri menu read tick 4 pe ho, woh hit hai, kyunki 4 expiry ke barabar hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Zomato aur Doosra program
nodes: Code | Check | 2 2
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | CacheInvalidate.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 2 2 | Match 2 2, isliye yahi focus hai. | focus: 2
:::

Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.

Dono outputs, 1 3 aur 2 2, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek menu cache samjhane ke liye hai. Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Output 2 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 2 se milao.

```java CacheInvalidate.java run
public class CacheInvalidate {
    public static void main(String[] args) {
        // invalidation deletes the entry so the next read misses
        java.util.HashMap<String, String> cache = new java.util.HashMap<String, String>();
        int hits = 0;
        int misses = 0;
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v1"); }
        if (cache.containsKey("menu")) hits++; else { misses++; cache.put("menu", "v1"); }
        cache.remove("menu");
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v2"); }
        if (cache.containsKey("menu")) hits++; else misses++;
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
2 2
```

## 4. Interview mein kaise bolo

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Zomato hit aur miss alag bolte hue dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Hit fresh copy hai. Miss source tak ki trip hai. | focus: 0
step: 2. Number | Numbers 1 3 aur 2 2 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Hit fresh key hai. Miss source tak jaati hai. TTL copy ko expire karta hai. Invalidation write pe copy hata deta hai. Phir 1 3 aur 2 2 ko unke units ke saath bolo. Phir ruko. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Zomato aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Hit fresh copy hai. Miss source tak ki trip hai. | focus: 0
step: 2. Number | Numbers 1 3 aur 2 2 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Hit fresh key hai. Miss source tak jaati hai. TTL copy ko expire karta hai. Invalidation write pe copy hata deta hai. Is line mein definition aur number dono hain. Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek menu cache ka hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Zomato aur Assumption
nodes: Lesson | Zomato | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Zomato | Zomato sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai. Us galat line ko assumption se replace karo. TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur CacheTtl.java ya CacheInvalidate.java ka naya output paper se milao ge. Purana 1 3 tab galat ho jayega. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 1 3. | Pehla checkpoint 1 3 print karta hai.
line: The second checkpoint prints 2 2. | Doosra checkpoint 2 2 print karta hai.
line: A hit is a fresh copy. A miss is a trip to the source. | Hit fresh copy hai. Miss source tak ki trip hai.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Zomato. | Main Zomato ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Hit, miss, aur TTL.** Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Zomato ka dashboard dekh liya. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye.
- **2. TTL wala trace.** Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo.
- **3. Invalidation.** Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Is trace ko pehle program ke output 1 3 se mat jodo jab tak units same na hon.
- **4. Interview mein kaise bolo.** Hit fresh key hai. Miss source tak jaati hai. TTL copy ko expire karta hai. Invalidation write pe copy hata deta hai. Is line mein definition aur number dono hain. Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 1 3 hai. Rule paper pe likho.

1. Input: menu tick 1, menu tick 2, menu tick 5, fare tick 5, TTL 3
2. Rule: Hit ke liye stored expiry tick se badi ya barabar honi chahiye. Miss tick plus TTL store karta hai.
3. Result 1 3 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar doosri menu read tick 4 pe ho, woh hit hai, kyunki 4 expiry ke barabar hai.
:::

2. Doosra program CacheInvalidate.java kya print karta hai?

:::answer
**Jawab:** Output 2 2 hai.

1. Input: menu key pe get, get, remove, get, get
2. Rule: Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai.
3. Paper 2 2 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 1 3 hai.
2. Doosra output 2 2 hai.
3. Units: Pehla output pehle hits phir misses hai. Doosra output bhi hits phir misses hai. Compare kar sakte ho. Phir bhi 1 3 aur 2 2 ko ek number mein mat jodo jab tak yeh na kaho kaun sa count hai.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Zomato ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 1 3 source mein fixed hai.
2. Doosra number 2 2 bhi fixed hai.
3. Zomato sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.

1. Galat: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.
2. Sahi definition: Hit fresh copy hai. Miss source tak ki trip hai.
3. Number 1 3 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 1 3 tha.
2. Naya case: TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

CacheTtl ka TTL 3 se 1 kar do aur naya hits misses paper pe likho, phir program chala kar milao. Neeche likho ki yeh Zomato ka menu traffic nahi, lesson assumption hai, aur tick 4 equality wala edge alag se ek line mein likho.

## Q&A

:::qa
Caching ka matlab kya hai?
---
Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta.

Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Galat line yeh hai: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.
:::

:::qa
Pehla program 1 3 kyun print karta hai?
---
Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Hit ke liye stored expiry tick se badi ya barabar honi chahiye. Miss tick plus TTL store karta hai.

Yeh Zomato ka dashboard nahi hai. Paper pe input menu tick 1, menu tick 2, menu tick 5, fare tick 5, TTL 3 se yahi number aata hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 2 2 kyun print karta hai?
---
Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai.

Edge yeh hai: Agar doosri menu read tick 4 pe ho, woh hit hai, kyunki 4 expiry ke barabar hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: Pehla output pehle hits phir misses hai. Doosra output bhi hits phir misses hai. Compare kar sakte ho. Phir bhi 1 3 aur 2 2 ko ek number mein mat jodo jab tak yeh na kaho kaun sa count hai. Alag unit ka sum kisi cheez ka naam nahi hai.

1 3 aur 2 2 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Hit fresh key hai. Miss source tak jaati hai. TTL copy ko expire karta hai. Invalidation write pe copy hata deta hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 1 3 aur 2 2 unke units ke saath. Phir ruko. Zomato ka private number invent mat karo. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 1 3 ya 2 2 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

