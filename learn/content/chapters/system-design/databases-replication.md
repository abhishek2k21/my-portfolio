---
title: "Database Replication"
slug: databases-replication
section: system-design
description: "Replica primary database ki copy hai. Lag batata hai copy kitne versions peeche hai, kyunki async copy turant agree nahi karti. Read tabhi safe hai jab lag zero ho."
tags: [replication, replica, lag, primary]
---

## Introduction

Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Is chapter ke do programs 6 aur 7 print karte hain. Dono lesson assumption hain.

Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Inhe ek dusre mein mat jodna jab units alag hon. yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.

## 1. Replica kya hai

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Replica kya hai
subtitle: Jaise Paytm primary likhe aur copy peeche rahe dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Replica primary ki copy hai. Lag batata hai copy kitni peeche hai. | focus: 0
step: 2. Example | Example Paytm jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Galat line yeh hai: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Paytm aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Replica primary ki copy hai. Lag batata hai copy kitni peeche hai. | focus: 0
step: 2. Example | Example Paytm jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Paytm ka dashboard dekh liya. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai.

Boundary yeh hai: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Paytm aur Ek request ka rasta
nodes: Primary | Replica | Read
captions: write | copy | maybe stale
pill: ok | focus
step: 1. Primary | Write primary pe hoti hai, isliye yahi source of truth hai. | focus: 0
step: 2. Replica | Replica copy hai, lag tab hai jab version peeche ho. | focus: 1
step: 3. Read | Read replica pe tab safe hai jab lag zero ho. | focus: 2
:::

Write primary pe girti hai, replica use baad mein lagati hai, aur read purana version dekh sakti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Lag kitna hai

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Lag kitna hai
subtitle: Jaise Paytm version 40 aur 34 ka farak dikhaye
nodes: Input | Step | Result
captions: given | rule | 6
pill: ok | focus
step: 1. Input | Input: primary 40, replica 34, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Replica version ko primary version mein se ghatao. | focus: 1
step: 3. Result | Result 6 hai. | focus: 2
:::

Pehla program ReplicaLag.java output 6 deta hai. Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Paytm aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 6
pill: ok | focus
step: 1. Input | Input: primary 40, replica 34, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Replica version ko primary version mein se ghatao. | focus: 1
step: 3. Result | Result 6 hai. | focus: 2
:::

Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace ek primary aur ek replica ka checkpoint hai. 6 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Paytm aur Program
nodes: File | Run | Stdout
captions: ReplicaLag.java | java | 6
pill: ok | focus
step: 1. File | File ReplicaLag.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 6 hona chahiye. | focus: 2
:::

Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Comment padho. Wahan lesson numbers ka matlab likha hai. Paytm ka naam wahan claim ki tarah nahi hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 6 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek primary aur ek replica samjhane ke liye hai. Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Output 6 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 6 se milao.

```java ReplicaLag.java run
public class ReplicaLag {
    public static void main(String[] args) {
        // a replica is a copy; lag is how many versions it is behind
        int primaryVersion = 40;
        int replicaVersion = 34;
        System.out.println(primaryVersion - replicaVersion);
    }
}
```

**Expected output**

```output
6
```

## 3. Kaun si read safe hai

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Kaun si read safe hai
subtitle: Jaise Paytm das reads mein se saat lag zero pe dikhaye
nodes: Input | Rule | Out
captions: given | step | 7
pill: ok | focus
step: 1. Input | Input: lags 0 0 2 0 5 0 0 1 0 0, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Read ko safe tabhi gino jab uska lag exactly zero ho, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 7 hai. | focus: 2
:::

Doosra program ReplicaReads.java output 7 deta hai. Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Paytm aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 7
pill: ok | focus
step: 1. Input | Input: lags 0 0 2 0 5 0 0 1 0 0, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Read ko safe tabhi gino jab uska lag exactly zero ho, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 7 hai. | focus: 2
:::

Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Is trace ko pehle program ke output 6 se mat jodo jab tak units same na hon. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Agar replica version 40 ho, lag 0 hai aur aisi har read safe hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Paytm aur Doosra program
nodes: Code | Check | 7
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | ReplicaReads.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 7 | Match 7, isliye yahi focus hai. | focus: 2
:::

Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Read ko safe tabhi gino jab uska lag exactly zero ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.

Dono outputs, 6 aur 7, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek primary aur ek replica samjhane ke liye hai. Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Output 7 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 7 se milao.

```java ReplicaReads.java run
public class ReplicaReads {
    public static void main(String[] args) {
        // a read is safe on a replica only when that copy's lag is zero
        int[] lag = {0, 0, 2, 0, 5, 0, 0, 1, 0, 0};
        int safe = 0;
        for (int g : lag) if (g == 0) safe++;
        System.out.println(safe);
    }
}
```

**Expected output**

```output
7
```

## 4. Interview mein kaise bolo

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Paytm replica ko copy kehke dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Replica primary ki copy hai. Lag batata hai copy kitni peeche hai. | focus: 0
step: 2. Number | Numbers 6 aur 7 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Replica primary ki copy hai. Lag 6 ka matlab copy chhe versions peeche hai. Read sirf lag zero pe safe hai. Phir 6 aur 7 ko unke units ke saath bolo. Phir ruko. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Paytm aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Replica primary ki copy hai. Lag batata hai copy kitni peeche hai. | focus: 0
step: 2. Number | Numbers 6 aur 7 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Replica primary ki copy hai. Lag 6 ka matlab copy chhe versions peeche hai. Read sirf lag zero pe safe hai. Is line mein definition aur number dono hain. Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek primary aur ek replica ka hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Paytm aur Assumption
nodes: Lesson | Paytm | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Paytm | Paytm sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya. Us galat line ko assumption se replace karo. primary 50 aur replica 34 pe lag 16 hai, 6 nahi. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur ReplicaLag.java ya ReplicaReads.java ka naya output paper se milao ge. Purana 6 tab galat ho jayega. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 6. | Pehla checkpoint 6 print karta hai.
line: The second checkpoint prints 7. | Doosra checkpoint 7 print karta hai.
line: A replica is a copy of the primary. Lag is how far that copy is behind. | Replica primary ki copy hai. Lag batata hai copy kitni peeche hai.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Paytm. | Main Paytm ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Replica kya hai.** Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Paytm ka dashboard dekh liya. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai.
- **2. Lag kitna hai.** Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Kaun si read safe hai.** Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Is trace ko pehle program ke output 6 se mat jodo jab tak units same na hon. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Replica primary ki copy hai. Lag 6 ka matlab copy chhe versions peeche hai. Read sirf lag zero pe safe hai. Is line mein definition aur number dono hain. Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 6 hai. Rule paper pe likho.

1. Input: primary 40, replica 34
2. Rule: Replica version ko primary version mein se ghatao.
3. Result 6 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar replica version 40 ho, lag 0 hai aur aisi har read safe hai.
:::

2. Doosra program ReplicaReads.java kya print karta hai?

:::answer
**Jawab:** Output 7 hai.

1. Input: lags 0 0 2 0 5 0 0 1 0 0
2. Rule: Read ko safe tabhi gino jab uska lag exactly zero ho.
3. Paper 7 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to primary 50 aur replica 34 pe lag 16 hai, 6 nahi.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 6 hai.
2. Doosra output 7 hai.
3. Units: 6 lag ke versions hain. 7 safe reads ki ginati hai. Inhe mat jodo.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Paytm ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 6 source mein fixed hai.
2. Doosra number 7 bhi fixed hai.
3. Paytm sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.

1. Galat: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.
2. Sahi definition: Replica primary ki copy hai. Lag batata hai copy kitni peeche hai.
3. Number 6 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** primary 50 aur replica 34 pe lag 16 hai, 6 nahi.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 6 tha.
2. Naya case: primary 50 aur replica 34 pe lag 16 hai, 6 nahi.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

ReplicaLag mein replica version 30 kar do aur naya lag paper pe likho, phir program se milao. ReplicaReads mein ek zero ki jagah 3 likh kar naya safe count nikalo. Neeche likho ki yeh Paytm ka asli lag nahi, lesson assumption hai, aur lag zero wali read hi safe maani jaayegi.

## Q&A

:::qa
Database Replication ka matlab kya hai?
---
Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi.

Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Galat line yeh hai: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.
:::

:::qa
Pehla program 6 kyun print karta hai?
---
Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Replica version ko primary version mein se ghatao. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh Paytm ka dashboard nahi hai. Paper pe input primary 40, replica 34 se yahi number aata hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 7 kyun print karta hai?
---
Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Read ko safe tabhi gino jab uska lag exactly zero ho.

Edge yeh hai: Agar replica version 40 ho, lag 0 hai aur aisi har read safe hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 6 lag ke versions hain. 7 safe reads ki ginati hai. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

6 aur 7 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Replica primary ki copy hai. Lag 6 ka matlab copy chhe versions peeche hai. Read sirf lag zero pe safe hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 6 aur 7 unke units ke saath. Phir ruko. Paytm ka private number invent mat karo. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
primary 50 aur replica 34 pe lag 16 hai, 6 nahi. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 6 ya 7 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

