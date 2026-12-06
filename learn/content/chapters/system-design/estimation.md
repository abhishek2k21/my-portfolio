---
title: "Back-of-the-envelope Estimation"
slug: estimation
section: system-design
description: "Estimation assumption likh kar multiply karta hai. Users guna actions requests banate hain, rows guna bytes guna copies storage, kyunki yeh lesson numbers hain, kisi company ka traffic nahi."
tags: [estimation, back-of-the-envelope, qps, storage]
---

## Introduction

Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Is chapter ke do programs 20000 aur 20000000 print karte hain. Dono lesson assumption hain.

Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. 20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Inhe ek dusre mein mat jodna jab units alag hon. bina assumption ke bahut bada QPS bol dena.

## 1. Pehle assumption

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Pehle assumption
subtitle: Jaise LinkedIn number likhna dashboard dekhne se pehle dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi. | focus: 0
step: 2. Example | Example LinkedIn jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Galat line yeh hai: bina assumption ke bahut bada QPS bol dena.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise LinkedIn aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi. | focus: 0
step: 2. Example | Example LinkedIn jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne LinkedIn ka dashboard dekh liya. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi.

Boundary yeh hai: bina assumption ke bahut bada QPS bol dena. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise LinkedIn aur Ek request ka rasta
nodes: Assume | Multiply | Label
captions: users | actions | lesson
pill: ok | focus
step: 1. Assume | Pehle assumption likho, number baad mein aata hai. | focus: 0
step: 2. Multiply | Users guna actions requests hain. Rows guna bytes guna copies storage hai. | focus: 1
step: 3. Label | Result ko lesson assumption kaho, private traffic nahi. | focus: 2
:::

Users likho, actions se multiply karo, phir rows ko bytes aur copies se multiply karo. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. bina assumption ke bahut bada QPS bol dena. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Requests

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Requests
subtitle: Jaise LinkedIn 1000 users guna 20 actions dikhaye
nodes: Input | Step | Result
captions: given | rule | 20000
pill: ok | focus
step: 1. Input | Input: 1000 users aur 20 actions, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: requests = users guna actions. Seconds se divide mat karo jab tak sawal per second na pooche. | focus: 1
step: 3. Result | Result 20000 hai. | focus: 2
:::

Pehla program DailyRequests.java output 20000 deta hai. Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise LinkedIn aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 20000
pill: ok | focus
step: 1. Input | Input: 1000 users aur 20 actions, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: requests = users guna actions. Seconds se divide mat karo jab tak sawal per second na pooche. | focus: 1
step: 3. Result | Result 20000 hai. | focus: 2
:::

Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace ek back-of-the-envelope estimate ka checkpoint hai. 20000 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise LinkedIn aur Program
nodes: File | Run | Stdout
captions: DailyRequests.java | java | 20000
pill: ok | focus
step: 1. File | File DailyRequests.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 20000 hona chahiye. | focus: 2
:::

Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Comment padho. Wahan lesson numbers ka matlab likha hai. LinkedIn ka naam wahan claim ki tarah nahi hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 20000 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek back-of-the-envelope estimate samjhane ke liye hai. Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Output 20000 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 20000 se milao.

```java DailyRequests.java run
public class DailyRequests {
    public static void main(String[] args) {
        // lesson assumption, not a company's private traffic
        int users = 1000;
        int actions = 20;
        int requests = users * actions;
        System.out.println(requests);
    }
}
```

**Expected output**

```output
20000
```

## 3. Storage

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Storage
subtitle: Jaise LinkedIn rows, bytes, aur do copies dikhaye
nodes: Input | Rule | Out
captions: given | step | 20000000
pill: ok | focus
step: 1. Input | Input: 20000 rows, 500 bytes, 2 copies, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: bytes = rows guna bytesEach guna copies, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 20000000 hai. | focus: 2
:::

Doosra program StorageBytes.java output 20000000 deta hai. 20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise LinkedIn aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 20000000
pill: ok | focus
step: 1. Input | Input: 20000 rows, 500 bytes, 2 copies, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: bytes = rows guna bytesEach guna copies, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 20000000 hai. | focus: 2
:::

20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Is trace ko pehle program ke output 20000 se mat jodo jab tak units same na hon. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Agar replica bhool kar 1 copy lo, storage 10000000 bytes hai, 20000000 ka aadha. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise LinkedIn aur Doosra program
nodes: Code | Check | 20000000
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | StorageBytes.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 20000000 | Match 20000000, isliye yahi focus hai. | focus: 2
:::

20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. bytes = rows guna bytesEach guna copies. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Dono outputs, 20000 aur 20000000, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek back-of-the-envelope estimate samjhane ke liye hai. 20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Output 20000000 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 20000000 se milao.

```java StorageBytes.java run
public class StorageBytes {
    public static void main(String[] args) {
        // lesson assumption: 20000 rows, 500 bytes each, primary plus one replica
        long records = 20000L;
        int bytesEach = 500;
        int copies = 2;
        System.out.println(records * bytesEach * copies);
    }
}
```

**Expected output**

```output
20000000
```

## 4. Interview mein kaise bolo

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise LinkedIn assumption zor se bolte hue dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi. | focus: 0
step: 2. Number | Numbers 20000 aur 20000000 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Main pehle lesson assumption likhta hoon. Ek hazaar users guna bees actions bees hazaar requests hain. Storage do copies rakhta hai, isliye bytes do crore hain. Phir 20000 aur 20000000 ko unke units ke saath bolo. Phir ruko. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise LinkedIn aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi. | focus: 0
step: 2. Number | Numbers 20000 aur 20000000 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Main pehle lesson assumption likhta hoon. Ek hazaar users guna bees actions bees hazaar requests hain. Storage do copies rakhta hai, isliye bytes do crore hain. Is line mein definition aur number dono hain. Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek back-of-the-envelope estimate ka hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise LinkedIn aur Assumption
nodes: Lesson | LinkedIn | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. LinkedIn | LinkedIn sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

bina assumption ke bahut bada QPS bol dena. Us galat line ko assumption se replace karo. 2000 users aur 20 actions pe 40000 requests honge, 20000 nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur DailyRequests.java ya StorageBytes.java ka naya output paper se milao ge. Purana 20000 tab galat ho jayega. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 20000. | Pehla checkpoint 20000 print karta hai.
line: The second checkpoint prints 20000000. | Doosra checkpoint 20000000 print karta hai.
line: An estimate is an assumption you can recompute, not a memorized traffic chart. | Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for LinkedIn. | Main LinkedIn ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehle assumption.** Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne LinkedIn ka dashboard dekh liya. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi.
- **2. Requests.** Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Storage.** 20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Is trace ko pehle program ke output 20000 se mat jodo jab tak units same na hon. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Main pehle lesson assumption likhta hoon. Ek hazaar users guna bees actions bees hazaar requests hain. Storage do copies rakhta hai, isliye bytes do crore hain. Is line mein definition aur number dono hain. Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 20000 hai. Rule paper pe likho.

1. Input: 1000 users aur 20 actions
2. Rule: requests = users guna actions. Seconds se divide mat karo jab tak sawal per second na pooche.
3. Result 20000 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar replica bhool kar 1 copy lo, storage 10000000 bytes hai, 20000000 ka aadha.
:::

2. Doosra program StorageBytes.java kya print karta hai?

:::answer
**Jawab:** Output 20000000 hai.

1. Input: 20000 rows, 500 bytes, 2 copies
2. Rule: bytes = rows guna bytesEach guna copies.
3. Paper 20000000 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to 2000 users aur 20 actions pe 40000 requests honge, 20000 nahi.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 20000 hai.
2. Doosra output 20000000 hai.
3. Units: 20000 is lesson mein requests per day hai. 20000000 bytes hain. Inhe mat jodo.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers LinkedIn ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 20000 source mein fixed hai.
2. Doosra number 20000000 bhi fixed hai.
3. LinkedIn sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** bina assumption ke bahut bada QPS bol dena.

1. Galat: bina assumption ke bahut bada QPS bol dena.
2. Sahi definition: Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi.
3. Number 20000 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** 2000 users aur 20 actions pe 40000 requests honge, 20000 nahi.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 20000 tha.
2. Naya case: 2000 users aur 20 actions pe 40000 requests honge, 20000 nahi.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

DailyRequests mein users 1000 se 2000 karo aur 40000 paper pe likho. StorageBytes mein copies 2 se 3 karo aur naya bytes likho. Neeche likho ki yeh LinkedIn ka traffic nahi, lesson assumption hai, aur peak is average ke andar nahi hai.

## Q&A

:::qa
Back-of-the-envelope Estimation ka matlab kya hai?
---
Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai.

Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Galat line yeh hai: bina assumption ke bahut bada QPS bol dena. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Pehla program 20000 kyun print karta hai?
---
Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. requests = users guna actions. Seconds se divide mat karo jab tak sawal per second na pooche.

Yeh LinkedIn ka dashboard nahi hai. Paper pe input 1000 users aur 20 actions se yahi number aata hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 20000000 kyun print karta hai?
---
20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. bytes = rows guna bytesEach guna copies. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge yeh hai: Agar replica bhool kar 1 copy lo, storage 10000000 bytes hai, 20000000 ka aadha. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 20000 is lesson mein requests per day hai. 20000000 bytes hain. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

20000 aur 20000000 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Main pehle lesson assumption likhta hoon. Ek hazaar users guna bees actions bees hazaar requests hain. Storage do copies rakhta hai, isliye bytes do crore hain. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 20000 aur 20000000 unke units ke saath. Phir ruko. LinkedIn ka private number invent mat karo. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
2000 users aur 20 actions pe 40000 requests honge, 20000 nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 20000 ya 20000000 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

