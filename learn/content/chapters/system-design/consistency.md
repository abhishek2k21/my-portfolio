---
title: "Consistency Models"
slug: consistency
section: system-design
description: "Strong read latest write dekhti hai. Eventual copies baad mein milti hain, isliye beech mein purani value mil sakti hai. Quorum majority hai, paanch mein se teen."
tags: [consistency, quorum, eventual, strong]
---

## Introduction

Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde. Is chapter ke do programs 3 aur 2 print karte hain. Dono lesson assumption hain.

Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Inhe ek dusre mein mat jodna jab units alag hon. har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.

## 1. Strong aur eventual

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Strong aur eventual
subtitle: Jaise Amazon order status aur photo alag freshness dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai. | focus: 0
step: 2. Example | Example Amazon jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde. Galat line yeh hai: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Amazon aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai. | focus: 0
step: 2. Example | Example Amazon jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Amazon ka dashboard dekh liya. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde.

Boundary yeh hai: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Amazon aur Ek request ka rasta
nodes: Write | Quorum | Read
captions: latest | majority | maybe old
pill: ok | focus
step: 1. Write | Write latest version hai, yahan 10. | focus: 0
step: 2. Quorum | Paanch mein se teen agree karein to majority hai. | focus: 1
step: 3. Read | Jo copy 10 se peeche hai woh stale hai. | focus: 2
:::

Write quorum tak pahunchti hai, baad ki read quorum se poochti hai, aur primary se peeche copy stale gini jaati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Quorum kitna hai

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Quorum kitna hai
subtitle: Jaise Amazon paanch copies mein se teen dikhaye
nodes: Input | Step | Result
captions: given | rule | 3
pill: ok | focus
step: 1. Input | Input: 5 nodes, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: quorum = nodes / 2 + 1, integer division se, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 3 hai. | focus: 2
:::

Pehla program QuorumSize.java output 3 deta hai. Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Amazon aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 3
pill: ok | focus
step: 1. Input | Input: 5 nodes, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: quorum = nodes / 2 + 1, integer division se, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 3 hai. | focus: 2
:::

Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace read kitni fresh hai ka checkpoint hai. 3 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Amazon aur Program
nodes: File | Run | Stdout
captions: QuorumSize.java | java | 3
pill: ok | focus
step: 1. File | File QuorumSize.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 3 hona chahiye. | focus: 2
:::

Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Amazon ka naam wahan claim ki tarah nahi hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 3 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program read kitni fresh hai samjhane ke liye hai. Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Output 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 se milao.

```java QuorumSize.java run
public class QuorumSize {
    public static void main(String[] args) {
        // a quorum is a majority: floor(n/2)+1 copies must agree
        int nodes = 5;
        int quorum = nodes / 2 + 1;
        System.out.println(quorum);
    }
}
```

**Expected output**

```output
3
```

## 3. Kitni copies purani hain

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Kitni copies purani hain
subtitle: Jaise Amazon char copies mein se do peeche dikhaye
nodes: Input | Rule | Out
captions: given | step | 2
pill: ok | focus
step: 1. Input | Input: primary 10 aur copies 10, 10, 9, 8, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Copy ko stale gino jab uska version primary se strictly chhota ho, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 2 hai. | focus: 2
:::

Doosra program StaleCopies.java output 2 deta hai. Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Amazon aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 2
pill: ok | focus
step: 1. Input | Input: primary 10 aur copies 10, 10, 9, 8, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Copy ko stale gino jab uska version primary se strictly chhota ho, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 2 hai. | focus: 2
:::

Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Is trace ko pehle program ke output 3 se mat jodo jab tak units same na hon. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Chaar nodes pe quorum 4/2+1 = 3 hai, 2 nahi. Integer division matter karti hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Amazon aur Doosra program
nodes: Code | Check | 2
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | StaleCopies.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 2 | Match 2, isliye yahi focus hai. | focus: 2
:::

Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Copy ko stale gino jab uska version primary se strictly chhota ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Dono outputs, 3 aur 2, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program read kitni fresh hai samjhane ke liye hai. Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.

```java StaleCopies.java run
public class StaleCopies {
    public static void main(String[] args) {
        // a copy is stale when its version is behind the primary
        int primary = 10;
        int[] versions = {10, 10, 9, 8};
        int stale = 0;
        for (int version : versions) if (version < primary) stale++;
        System.out.println(stale);
    }
}
```

**Expected output**

```output
2
```

## 4. Interview mein kaise bolo

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Amazon freshness seedhe shabdon mein dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai. | focus: 0
step: 2. Number | Numbers 3 aur 2 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Strong matlab latest write. Eventual matlab copy thodi der purani ho sakti hai. Paanch ka quorum teen hai. Phir 3 aur 2 ko unke units ke saath bolo. Phir ruko. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Amazon aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai. | focus: 0
step: 2. Number | Numbers 3 aur 2 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Strong matlab latest write. Eventual matlab copy thodi der purani ho sakti hai. Paanch ka quorum teen hai. Is line mein definition aur number dono hain. Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal read kitni fresh hai ka hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Amazon aur Assumption
nodes: Lesson | Amazon | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Amazon | Amazon sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai. Us galat line ko assumption se replace karo. saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur QuorumSize.java ya StaleCopies.java ka naya output paper se milao ge. Purana 3 tab galat ho jayega. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 3. | Pehla checkpoint 3 print karta hai.
line: The second checkpoint prints 2. | Doosra checkpoint 2 print karta hai.
line: Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while. | Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Amazon. | Main Amazon ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Strong aur eventual.** Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Amazon ka dashboard dekh liya. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde.
- **2. Quorum kitna hai.** Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Kitni copies purani hain.** Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Is trace ko pehle program ke output 3 se mat jodo jab tak units same na hon. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Strong matlab latest write. Eventual matlab copy thodi der purani ho sakti hai. Paanch ka quorum teen hai. Is line mein definition aur number dono hain. Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 3 hai. Rule paper pe likho.

1. Input: 5 nodes
2. Rule: quorum = nodes / 2 + 1, integer division se.
3. Result 3 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Chaar nodes pe quorum 4/2+1 = 3 hai, 2 nahi. Integer division matter karti hai.
:::

2. Doosra program StaleCopies.java kya print karta hai?

:::answer
**Jawab:** Output 2 hai.

1. Input: primary 10 aur copies 10, 10, 9, 8
2. Rule: Copy ko stale gino jab uska version primary se strictly chhota ho.
3. Paper 2 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 3 hai.
2. Doosra output 2 hai.
3. Units: 3 un copies ki ginati hai jinhe agree karna hai. 2 stale copies ki ginati hai. Dono alag sawal hain.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Amazon ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 3 source mein fixed hai.
2. Doosra number 2 bhi fixed hai.
3. Amazon sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.

1. Galat: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.
2. Sahi definition: Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai.
3. Number 3 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 3 tha.
2. Naya case: saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

QuorumSize mein nodes 7 karo aur 4 paper pe likho, phir program se milao. StaleCopies mein ek 10 ko 7 karo aur naya stale count likho. Neeche likho ki yeh Amazon ka replication factor nahi, lesson assumption hai, aur integer division yaad rakhna.

## Q&A

:::qa
Consistency Models ka matlab kya hai?
---
Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi.

Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde. Galat line yeh hai: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.
:::

:::qa
Pehla program 3 kyun print karta hai?
---
Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. quorum = nodes / 2 + 1, integer division se.

Yeh Amazon ka dashboard nahi hai. Paper pe input 5 nodes se yahi number aata hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 2 kyun print karta hai?
---
Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Copy ko stale gino jab uska version primary se strictly chhota ho. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge yeh hai: Chaar nodes pe quorum 4/2+1 = 3 hai, 2 nahi. Integer division matter karti hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 3 un copies ki ginati hai jinhe agree karna hai. 2 stale copies ki ginati hai. Dono alag sawal hain. Alag unit ka sum kisi cheez ka naam nahi hai.

3 aur 2 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Strong matlab latest write. Eventual matlab copy thodi der purani ho sakti hai. Paanch ka quorum teen hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 3 aur 2 unke units ke saath. Phir ruko. Amazon ka private number invent mat karo. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 3 ya 2 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

