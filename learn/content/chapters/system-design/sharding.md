---
title: Sharding
slug: sharding
section: system-design
description: "Shard data ka ek tukda hai, alag machine pe. Shard key decide karti hai tukda kaun sa hai, kyunki galat key ek hi shard ko garam kar deti hai."
tags: [shard, shard-key, hot-shard]
---

## Introduction

Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Is chapter ke do programs 2 aur 3 print karte hain. Dono lesson assumption hain.

User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Inhe ek dusre mein mat jodna jab units alag hon. aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.

## 1. Shard aur key

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Shard aur key
subtitle: Jaise PhonePe user id kaun se tukde pe jayegi dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Shard rows ka ek tukda hai. Shard key tukda chunti hai. | focus: 0
step: 2. Example | Example PhonePe jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Galat line yeh hai: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise PhonePe aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Shard rows ka ek tukda hai. Shard key tukda chunti hai. | focus: 0
step: 2. Example | Example PhonePe jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne PhonePe ka dashboard dekh liya. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune.

Boundary yeh hai: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise PhonePe aur Ek request ka rasta
nodes: User | Modulo | Shard
captions: id | key | slice
pill: ok | focus
step: 1. User | User id aati hai, isliye yahi shard key hai. | focus: 0
step: 2. Modulo | Id ko shard count se modulo karo. | focus: 1
step: 3. Shard | Row usi slice pe hai, doosri machine pe nahi. | focus: 2
:::

User id aati hai, modulo shard chunta hai, aur row sirf us machine pe padhi jaati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. 42 kis shard pe hai

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: 42 kis shard pe hai
subtitle: Jaise PhonePe 42 modulo 4 dikhaye
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: user 42 aur 4 shards, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Shard index user id modulo shard count hai. | focus: 1
step: 3. Result | Result 2 hai. | focus: 2
:::

Pehla program ShardIndex.java output 2 deta hai. User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise PhonePe aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: user 42 aur 4 shards, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Shard index user id modulo shard count hai. | focus: 1
step: 3. Result | Result 2 hai. | focus: 2
:::

User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace rows ko shard key se baantna ka checkpoint hai. 2 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise PhonePe aur Program
nodes: File | Run | Stdout
captions: ShardIndex.java | java | 2
pill: ok | focus
step: 1. File | File ShardIndex.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 2 hona chahiye. | focus: 2
:::

User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Comment padho. Wahan lesson numbers ka matlab likha hai. PhonePe ka naam wahan claim ki tarah nahi hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 2 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program rows ko shard key se baantna samjhane ke liye hai. User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.

```java ShardIndex.java run
public class ShardIndex {
    public static void main(String[] args) {
        // a shard is one slice; the user id picks the slice
        int userId = 42;
        int shards = 4;
        System.out.println(userId % shards);
    }
}
```

**Expected output**

```output
2
```

## 3. Garam shard

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Garam shard
subtitle: Jaise PhonePe chhe users mein se teen ek shard pe dikhaye
nodes: Input | Rule | Out
captions: given | step | 3
pill: ok | focus
step: 1. Input | Input: users 1 2 3 4 5 9 aur 4 shards, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Har remainder pe users gino aur sabse bada count rakho, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 3 hai. | focus: 2
:::

Doosra program HotShard.java output 3 deta hai. Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise PhonePe aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 3
pill: ok | focus
step: 1. Input | Input: users 1 2 3 4 5 9 aur 4 shards, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Har remainder pe users gino aur sabse bada count rakho, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 3 hai. | focus: 2
:::

Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Is trace ko pehle program ke output 2 se mat jodo jab tak units same na hon. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Agar user id 0 ho, shard 0 hai. Yeh asli slice hai, error nahi. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise PhonePe aur Doosra program
nodes: Code | Check | 3
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | HotShard.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 3 | Match 3, isliye yahi focus hai. | focus: 2
:::

Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Har remainder pe users gino aur sabse bada count rakho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.

Dono outputs, 2 aur 3, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program rows ko shard key se baantna samjhane ke liye hai. Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Output 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 se milao.

```java HotShard.java run
public class HotShard {
    public static void main(String[] args) {
        // a hot shard is the slice that receives the most keys
        int[] users = {1, 2, 3, 4, 5, 9};
        int shards = 4;
        int[] counts = new int[shards];
        for (int user : users) counts[user % shards]++;
        int max = 0;
        for (int count : counts) if (count > max) max = count;
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

## 4. Interview mein kaise bolo

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise PhonePe shard ko slice kehke dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Shard rows ka ek tukda hai. Shard key tukda chunti hai. | focus: 0
step: 2. Number | Numbers 2 aur 3 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Shard ek tukda hai. Shard key use chunti hai. User 42 modulo 4 shard 2 hai. Hot shard woh tukda hai jisme sabse zyada keys hon. Phir 2 aur 3 ko unke units ke saath bolo. Phir ruko. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise PhonePe aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Shard rows ka ek tukda hai. Shard key tukda chunti hai. | focus: 0
step: 2. Number | Numbers 2 aur 3 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Shard ek tukda hai. Shard key use chunti hai. User 42 modulo 4 shard 2 hai. Hot shard woh tukda hai jisme sabse zyada keys hon. Is line mein definition aur number dono hain. Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal rows ko shard key se baantna ka hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise PhonePe aur Assumption
nodes: Lesson | PhonePe | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. PhonePe | PhonePe sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai. Us galat line ko assumption se replace karo. aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur ShardIndex.java ya HotShard.java ka naya output paper se milao ge. Purana 2 tab galat ho jayega. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 2. | Pehla checkpoint 2 print karta hai.
line: The second checkpoint prints 3. | Doosra checkpoint 3 print karta hai.
line: A shard is one slice of the rows. The shard key picks the slice. | Shard rows ka ek tukda hai. Shard key tukda chunti hai.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for PhonePe. | Main PhonePe ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Shard aur key.** Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne PhonePe ka dashboard dekh liya. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune.
- **2. 42 kis shard pe hai.** User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Garam shard.** Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Is trace ko pehle program ke output 2 se mat jodo jab tak units same na hon. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Shard ek tukda hai. Shard key use chunti hai. User 42 modulo 4 shard 2 hai. Hot shard woh tukda hai jisme sabse zyada keys hon. Is line mein definition aur number dono hain. Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 2 hai. Rule paper pe likho.

1. Input: user 42 aur 4 shards
2. Rule: Shard index user id modulo shard count hai.
3. Result 2 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar user id 0 ho, shard 0 hai. Yeh asli slice hai, error nahi.
:::

2. Doosra program HotShard.java kya print karta hai?

:::answer
**Jawab:** Output 3 hai.

1. Input: users 1 2 3 4 5 9 aur 4 shards
2. Rule: Har remainder pe users gino aur sabse bada count rakho.
3. Paper 3 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 2 hai.
2. Doosra output 3 hai.
3. Units: 2 shard index hai. 3 sabse garam shard pe users ki ginati hai. Inhe mat jodo.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers PhonePe ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 2 source mein fixed hai.
2. Doosra number 3 bhi fixed hai.
3. PhonePe sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.

1. Galat: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.
2. Sahi definition: Shard rows ka ek tukda hai. Shard key tukda chunti hai.
3. Number 2 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 2 tha.
2. Naya case: aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

ShardIndex ka user 42 se 43 karo aur naya index likho, phir program chala kar milao. HotShard mein user 9 hata kar max dubara gino. Neeche likho ki yeh PhonePe ka shard count nahi, lesson assumption hai, aur key constant ho to hot shard banega.

## Q&A

:::qa
Sharding ka matlab kya hai?
---
Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai.

Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Galat line yeh hai: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.
:::

:::qa
Pehla program 2 kyun print karta hai?
---
User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Shard index user id modulo shard count hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh PhonePe ka dashboard nahi hai. Paper pe input user 42 aur 4 shards se yahi number aata hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 3 kyun print karta hai?
---
Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Har remainder pe users gino aur sabse bada count rakho.

Edge yeh hai: Agar user id 0 ho, shard 0 hai. Yeh asli slice hai, error nahi. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 2 shard index hai. 3 sabse garam shard pe users ki ginati hai. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

2 aur 3 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Shard ek tukda hai. Shard key use chunti hai. User 42 modulo 4 shard 2 hai. Hot shard woh tukda hai jisme sabse zyada keys hon. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 2 aur 3 unke units ke saath. Phir ruko. PhonePe ka private number invent mat karo. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 2 ya 3 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

