---
title: "Rate Limiting"
slug: rate-limiting
section: system-design
description: "Rate limit token bucket aur leaky bucket se calls ginta hai, kyunki ek client poori service kha sakta hai. Token khatam ho to reject, leaky bucket capacity ke bahar spill karta hai."
tags: [rate-limit, token-bucket, leaky-bucket]
---

## Introduction

Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai. Is chapter ke do programs 5 2 aur 3 4 print karte hain. Dono lesson assumption hain.

5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Inhe ek dusre mein mat jodna jab units alag hon. us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.

## 1. Limit kyun hai

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Limit kyun hai
subtitle: Jaise Razorpay ek client baar baar call kare dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai. | focus: 0
step: 2. Example | Example Razorpay jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai. Galat line yeh hai: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Razorpay aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai. | focus: 0
step: 2. Example | Example Razorpay jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Razorpay ka dashboard dekh liya. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai.

Boundary yeh hai: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Razorpay aur Ek request ka rasta
nodes: Call | Bucket | Decision
captions: arrival | tokens or water | allow or spill
pill: ok | focus
step: 1. Call | Call aati hai, limit se pehle nahi guzarti. | focus: 0
step: 2. Bucket | Token bucket token ghatata hai. Leaky bucket leak ke baad room dekhta hai. | focus: 1
step: 3. Decision | Token na ho to reject. Room na ho to spill, isliye yahi focus hai. | focus: 2
:::

Call aati hai, bucket token kharch karta hai ya unit leak karta hai, aur bacha hua allow ya spill decide karta hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Token bucket

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Token bucket
subtitle: Jaise Razorpay paanch tokens, saat calls dikhaye
nodes: Input | Step | Result
captions: given | rule | 5 2
pill: ok | focus
step: 1. Input | Input: 5 tokens aur 7 requests, refill nahi | focus: 0
step: 2. Step | Rule: Agar tokens zero se bade hon, ek kharch karo aur allowed gino. Warna rejected gino. | focus: 1
step: 3. Result | Result 5 2 hai. | focus: 2
:::

Pehla program TokenBucket.java output 5 2 deta hai. 5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Razorpay aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 5 2
pill: ok | focus
step: 1. Input | Input: 5 tokens aur 7 requests, refill nahi | focus: 0
step: 2. Step | Rule: Agar tokens zero se bade hon, ek kharch karo aur allowed gino. Warna rejected gino. | focus: 1
step: 3. Result | Result 5 2 hai. | focus: 2
:::

5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace ek token bucket aur ek leaky bucket ka checkpoint hai. 5 2 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Razorpay aur Program
nodes: File | Run | Stdout
captions: TokenBucket.java | java | 5 2
pill: ok | focus
step: 1. File | File TokenBucket.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 5 2 hona chahiye. | focus: 2
:::

5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Razorpay ka naam wahan claim ki tarah nahi hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 5 2 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek token bucket aur ek leaky bucket samjhane ke liye hai. 5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Output 5 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 5 2 se milao.

```java TokenBucket.java run
public class TokenBucket {
    public static void main(String[] args) {
        // each allowed call spends one token; a call with zero tokens is rejected
        int tokens = 5;
        int requests = 7;
        int allowed = 0;
        int rejected = 0;
        for (int i = 0; i < requests; i++) {
            if (tokens > 0) {
                tokens--;
                allowed++;
            } else {
                rejected++;
            }
        }
        System.out.println(allowed + " " + rejected);
    }
}
```

**Expected output**

```output
5 2
```

## 3. Leaky bucket

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Leaky bucket
subtitle: Jaise Razorpay teen teen arrivals, capacity chaar dikhaye
nodes: Input | Rule | Out
captions: given | step | 3 4
pill: ok | focus
step: 1. Input | Input: capacity 4, leak 1, arrivals 3 3 3, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai. | focus: 1
step: 3. Out | Output 3 4 hai. | focus: 2
:::

Doosra program LeakyBucket.java output 3 4 deta hai. Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Razorpay aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 3 4
pill: ok | focus
step: 1. Input | Input: capacity 4, leak 1, arrivals 3 3 3, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai. | focus: 1
step: 3. Out | Output 3 4 hai. | focus: 2
:::

Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Is trace ko pehle program ke output 5 2 se mat jodo jab tak units same na hon. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Agar sirf paanch requests aayein, token bucket 5 0 print karta hai, kuch reject nahi. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Razorpay aur Doosra program
nodes: Code | Check | 3 4
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | LeakyBucket.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 3 4 | Match 3 4, isliye yahi focus hai. | focus: 2
:::

Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.

Dono outputs, 5 2 aur 3 4, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek token bucket aur ek leaky bucket samjhane ke liye hai. Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Output 3 4 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 4 se milao.

```java LeakyBucket.java run
public class LeakyBucket {
    public static void main(String[] args) {
        // each tick leaks one unit, then new arrivals fill what room is left
        int capacity = 4;
        int water = 0;
        int leakPerTick = 1;
        int[] arrivals = {3, 3, 3};
        int spilled = 0;
        for (int arrival : arrivals) {
            water = Math.max(0, water - leakPerTick);
            int room = capacity - water;
            int take = Math.min(room, arrival);
            spilled += arrival - take;
            water += take;
        }
        System.out.println(spilled + " " + water);
    }
}
```

**Expected output**

```output
3 4
```

## 4. Interview mein kaise bolo

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Razorpay allowed aur spilled alag bolte hue dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai. | focus: 0
step: 2. Number | Numbers 5 2 aur 3 4 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Is lesson mein token bucket 7 mein se 5 calls allow karta hai aur 2 reject. Leaky bucket 3 spill karta hai aur 4 pe khatam hota hai. Phir 5 2 aur 3 4 ko unke units ke saath bolo. Phir ruko. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Razorpay aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai. | focus: 0
step: 2. Number | Numbers 5 2 aur 3 4 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Is lesson mein token bucket 7 mein se 5 calls allow karta hai aur 2 reject. Leaky bucket 3 spill karta hai aur 4 pe khatam hota hai. Is line mein definition aur number dono hain. Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek token bucket aur ek leaky bucket ka hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Razorpay aur Assumption
nodes: Lesson | Razorpay | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Razorpay | Razorpay sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta. Us galat line ko assumption se replace karo. paanch tokens pe nau requests 5 4 print karengi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur TokenBucket.java ya LeakyBucket.java ka naya output paper se milao ge. Purana 5 2 tab galat ho jayega. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 5 2. | Pehla checkpoint 5 2 print karta hai.
line: The second checkpoint prints 3 4. | Doosra checkpoint 3 4 print karta hai.
line: A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest. | Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Razorpay. | Main Razorpay ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Limit kyun hai.** Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Razorpay ka dashboard dekh liya. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai.
- **2. Token bucket.** 5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Leaky bucket.** Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Is trace ko pehle program ke output 5 2 se mat jodo jab tak units same na hon. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Is lesson mein token bucket 7 mein se 5 calls allow karta hai aur 2 reject. Leaky bucket 3 spill karta hai aur 4 pe khatam hota hai. Is line mein definition aur number dono hain. Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 5 2 hai. Rule paper pe likho.

1. Input: 5 tokens aur 7 requests, refill nahi
2. Rule: Agar tokens zero se bade hon, ek kharch karo aur allowed gino. Warna rejected gino.
3. Result 5 2 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar sirf paanch requests aayein, token bucket 5 0 print karta hai, kuch reject nahi.
:::

2. Doosra program LeakyBucket.java kya print karta hai?

:::answer
**Jawab:** Output 3 4 hai.

1. Input: capacity 4, leak 1, arrivals 3 3 3
2. Rule: Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai.
3. Paper 3 4 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to paanch tokens pe nau requests 5 4 print karengi.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 5 2 hai.
2. Doosra output 3 4 hai.
3. Units: 5 2 pehle allowed phir rejected hai. 3 4 pehle spilled phir bacha paani hai. Pairs ko mat jodo.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Razorpay ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 5 2 source mein fixed hai.
2. Doosra number 3 4 bhi fixed hai.
3. Razorpay sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.

1. Galat: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.
2. Sahi definition: Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai.
3. Number 5 2 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** paanch tokens pe nau requests 5 4 print karengi.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 5 2 tha.
2. Naya case: paanch tokens pe nau requests 5 4 print karengi.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

TokenBucket ki requests 7 se 9 karo aur 5 4 paper pe likho. LeakyBucket ka pehla arrival 3 hi rehne do aur dusra 3, teesra 0 karke spill dubara gino. Neeche likho ki yeh Razorpay ka quota nahi, lesson assumption hai.

## Q&A

:::qa
Rate Limiting ka matlab kya hai?
---
Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi.

Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai. Galat line yeh hai: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.
:::

:::qa
Pehla program 5 2 kyun print karta hai?
---
5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Agar tokens zero se bade hon, ek kharch karo aur allowed gino. Warna rejected gino.

Yeh Razorpay ka dashboard nahi hai. Paper pe input 5 tokens aur 7 requests, refill nahi se yahi number aata hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 3 4 kyun print karta hai?
---
Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai.

Edge yeh hai: Agar sirf paanch requests aayein, token bucket 5 0 print karta hai, kuch reject nahi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 5 2 pehle allowed phir rejected hai. 3 4 pehle spilled phir bacha paani hai. Pairs ko mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai.

5 2 aur 3 4 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Is lesson mein token bucket 7 mein se 5 calls allow karta hai aur 2 reject. Leaky bucket 3 spill karta hai aur 4 pe khatam hota hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 5 2 aur 3 4 unke units ke saath. Phir ruko. Razorpay ka private number invent mat karo. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
paanch tokens pe nau requests 5 4 print karengi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 5 2 ya 3 4 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

