---
title: CAP
slug: cap
section: system-design
description: "Partition ke dauran aap consistency ya availability mein se ek chunte ho, kyunki machines baat nahi kar paati. Yeh program concept-model hai, cluster ka chhota stand-in."
tags: [cap, partition, consistency, availability]
---

## Introduction

CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai. Is chapter ke do programs 5 aur 5 print karte hain. Dono lesson assumption hain.

Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Inhe ek dusre mein mat jodna jab units alag hon. yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.

:::diagram
title: Partition pe ek choice
caption: Partition ke dauran dono sides jawab den to copies alag ho sakti hain. Ek side ko rok do to jo side jawab de rahi hai, uski copies barabar rehti hain.
lane: partition | answer both sides | copies may differ
lane: partition | stop one side | copies stay equal
:::

## 1. Partition pe choice

CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai. Galat line yeh hai: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.

### 1.1 Shabd ka matlab

CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne WhatsApp ka dashboard dekh liya. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai.

Boundary yeh hai: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

Write aati hai, partition flag true hai, aur preference use mana karti hai ya alag copy accept karti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Consistency chuno to kitni writes ruki

Pehla program CapRefuse.java output 5 deta hai. Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace network partition ke dauran ek choice ka checkpoint hai. 5 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Comment padho. Wahan lesson numbers ka matlab likha hai. WhatsApp ka naam wahan claim ki tarah nahi hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 5 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program network partition ke dauran ek choice samjhane ke liye hai. Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Output 5 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Comment concept-model likhta hai, kyunki yeh ek loop partitioned cluster ki jagah khada hai. Paper pe steps chalao, phir 5 se milao.

```java CapRefuse.java run
public class CapRefuse {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers consistency
        boolean partition = true;
        boolean preferConsistency = true;
        int writes = 5;
        int refused = 0;
        for (int i = 0; i < writes; i++) {
            if (partition && preferConsistency) refused++;
        }
        System.out.println(refused);
    }
}
```

**Expected output**

```output
5
```

## 3. Availability chuno to kitna diverge

Doosra program CapDiverge.java output 5 deta hai. Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Is trace ko pehle program ke output 5 se mat jodo jab tak units same na hon. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Agar partition flag false ho, consistency preference kuch refuse nahi karti, aur divergence zero hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Jab consistency prefer na ho, har write accept karo. Divergence accepted writes ke barabar tabhi hai jab partition true ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.

Dono outputs, 5 aur 5, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program network partition ke dauran ek choice samjhane ke liye hai. Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Output 5 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Comment concept-model likhta hai, kyunki yeh ek loop partitioned cluster ki jagah khada hai. Paper pe steps chalao, phir 5 se milao.

```java CapDiverge.java run
public class CapDiverge {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers availability
        boolean partition = true;
        boolean preferConsistency = false;
        int writes = 5;
        int accepted = 0;
        for (int i = 0; i < writes; i++) {
            if (!(partition && preferConsistency)) accepted++;
        }
        int divergence = partition ? accepted : 0;
        System.out.println(divergence);
    }
}
```

**Expected output**

```output
5
```

## 4. Interview mein kaise bolo

Bolo: Jab partition ho, main consistency ya availability chunta hoon. CP writes refuse karta hai. AP unhe accept karta hai aur copies alag ho sakti hain. Phir 5 aur 5 ko unke units ke saath bolo. Phir ruko. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

Jab partition ho, main consistency ya availability chunta hoon. CP writes refuse karta hai. AP unhe accept karta hai aur copies alag ho sakti hain. Is line mein definition aur number dono hain. CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal network partition ke dauran ek choice ka hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai. Us galat line ko assumption se replace karo. paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur CapRefuse.java ya CapDiverge.java ka naya output paper se milao ge. Purana 5 tab galat ho jayega. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 5. | Pehla checkpoint 5 print karta hai.
line: The second checkpoint prints 5. | Doosra checkpoint 5 print karta hai.
line: During a partition you keep consistency or availability, not both. | Partition ke dauran aap consistency ya availability rakhte ho, dono nahi.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for WhatsApp. | Main WhatsApp ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Partition pe choice.** CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne WhatsApp ka dashboard dekh liya. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai.
- **2. Consistency chuno to kitni writes ruki.** Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Availability chuno to kitna diverge.** Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Is trace ko pehle program ke output 5 se mat jodo jab tak units same na hon. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Jab partition ho, main consistency ya availability chunta hoon. CP writes refuse karta hai. AP unhe accept karta hai aur copies alag ho sakti hain. Is line mein definition aur number dono hain. CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 5 hai. Rule paper pe likho.

1. Input: partition true, consistency prefer, 5 writes
2. Rule: Agar partition ho aur consistency prefer ho, har write refuse hoti hai.
3. Result 5 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar partition flag false ho, consistency preference kuch refuse nahi karti, aur divergence zero hai.
:::

2. Doosra program CapDiverge.java kya print karta hai?

:::answer
**Jawab:** Output 5 hai.

1. Input: partition true, availability prefer, 5 writes
2. Rule: Jab consistency prefer na ho, har write accept karo. Divergence accepted writes ke barabar tabhi hai jab partition true ho.
3. Paper 5 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 5 hai.
2. Doosra output 5 hai.
3. Units: Dono outputs writes ki ginati hain, lekin ek refused hai aur doosri divergent. 5 aur 5 ko 10 mat jodo jaise woh ek saath hue.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers WhatsApp ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 5 source mein fixed hai.
2. Doosra number 5 bhi fixed hai.
3. WhatsApp sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.

1. Galat: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.
2. Sahi definition: Partition ke dauran aap consistency ya availability rakhte ho, dono nahi.
3. Number 5 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 5 tha.
2. Naya case: paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

Dono programs mein writes ko 3 kar do aur partition true rakho. Dono outputs paper pe 3 likho, phir chala kar milao. Neeche likho ki yeh concept-model hai, WhatsApp ka traffic nahi, aur partition false ho to refuse zero hona chahiye.

## Q&A

:::qa
CAP ka matlab kya hai?
---
CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai.

Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai. Galat line yeh hai: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.
:::

:::qa
Pehla program 5 kyun print karta hai?
---
Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Agar partition ho aur consistency prefer ho, har write refuse hoti hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh WhatsApp ka dashboard nahi hai. Paper pe input partition true, consistency prefer, 5 writes se yahi number aata hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 5 kyun print karta hai?
---
Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Jab consistency prefer na ho, har write accept karo. Divergence accepted writes ke barabar tabhi hai jab partition true ho.

Edge yeh hai: Agar partition flag false ho, consistency preference kuch refuse nahi karti, aur divergence zero hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: Dono outputs writes ki ginati hain, lekin ek refused hai aur doosri divergent. 5 aur 5 ko 10 mat jodo jaise woh ek saath hue. Alag unit ka sum kisi cheez ka naam nahi hai.

5 aur 5 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Jab partition ho, main consistency ya availability chunta hoon. CP writes refuse karta hai. AP unhe accept karta hai aur copies alag ho sakti hain. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 5 aur 5 unke units ke saath. Phir ruko. WhatsApp ka private number invent mat karo. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 5 ya 5 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

