---
title: Idempotency
slug: idempotency
section: system-design
description: "Idempotency ka matlab hai same request dobara aaye to kaam do baar na ho. Idempotency key pehli call ka result yaad rakhti hai, kyunki timeout ke baad retry double charge kar sakta hai."
tags: [idempotency, idempotency-key, retry]
---

## Introduction

Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Is chapter ke do programs 140 aur 240 print karte hain. Dono lesson assumption hain.

Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Inhe ek dusre mein mat jodna jab units alag hon. key ko log karna aur phir bhi har call pe amount jodna.

## 1. Idempotency kya hai

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Idempotency kya hai
subtitle: Jaise Zerodha timeout ke baad wahi key dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota. | focus: 0
step: 2. Example | Example Zerodha jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Galat line yeh hai: key ko log karna aur phir bhi har call pe amount jodna.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Zerodha aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota. | focus: 0
step: 2. Example | Example Zerodha jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Zerodha ka dashboard dekh liya. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi.

Boundary yeh hai: key ko log karna aur phir bhi har call pe amount jodna. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Zerodha aur Ek request ka rasta
nodes: Key | Store | Retry
captions: k1 | first amount | same result
pill: ok | focus
step: 1. Key | Client key bhejta hai, yahan k1 ya k2. | focus: 0
step: 2. Store | Pehli baar amount judti hai, doosri baar nahi. | focus: 1
step: 3. Retry | Retry wahi result dekhta hai, naya charge nahi. | focus: 2
:::

Client key bhejta hai, server use ek baar insert karta hai, aur doosri call key dekh kar charge chhod deti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. key ko log karna aur phir bhi har call pe amount jodna. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Key ke saath kitna kata

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Key ke saath kitna kata
subtitle: Jaise Zerodha k1 do baar aur k2 ek baar dikhaye
nodes: Input | Step | Result
captions: given | rule | 140
pill: ok | focus
step: 1. Input | Input: keys k1 k1 k2 aur amounts 100 100 40, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Amount tabhi jodo jab key pehli baar insert ho, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 140 hai. | focus: 2
:::

Pehla program IdempotentCharge.java output 140 deta hai. Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Zerodha aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 140
pill: ok | focus
step: 1. Input | Input: keys k1 k1 k2 aur amounts 100 100 40, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Amount tabhi jodo jab key pehli baar insert ho, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 140 hai. | focus: 2
:::

Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace ek key pe ek hi baar charge ka checkpoint hai. 140 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Zerodha aur Program
nodes: File | Run | Stdout
captions: IdempotentCharge.java | java | 140
pill: ok | focus
step: 1. File | File IdempotentCharge.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 140 hona chahiye. | focus: 2
:::

Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Zerodha ka naam wahan claim ki tarah nahi hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 140 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek key pe ek hi baar charge samjhane ke liye hai. Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Output 140 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 140 se milao.

```java IdempotentCharge.java run
public class IdempotentCharge {
    public static void main(String[] args) {
        // idempotency means the same key adds money only on the first call
        java.util.HashSet<String> seen = new java.util.HashSet<String>();
        String[] keys = {"k1", "k1", "k2"};
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int i = 0; i < keys.length; i++) {
            if (seen.add(keys[i])) charged += amounts[i];
        }
        System.out.println(charged);
    }
}
```

**Expected output**

```output
140
```

## 3. Bina key ke double

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Bina key ke double
subtitle: Jaise Zerodha har amount phir se judna dikhaye
nodes: Input | Rule | Out
captions: given | step | 240
pill: ok | focus
step: 1. Input | Input: amounts 100 100 40, key nahi | focus: 0
step: 2. Rule | Rule: Bina key ke har amount jodo, retry ko bhi, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 240 hai. | focus: 2
:::

Doosra program DoubleCharge.java output 240 deta hai. Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Zerodha aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 240
pill: ok | focus
step: 1. Input | Input: amounts 100 100 40, key nahi | focus: 0
step: 2. Rule | Rule: Bina key ke har amount jodo, retry ko bhi, isliye yahi focus hai. | focus: 1
step: 3. Out | Output 240 hai. | focus: 2
:::

Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Is trace ko pehle program ke output 140 se mat jodo jab tak units same na hon. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Agar har key unique ho, idempotent sum saare amounts ke sum ke barabar hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Zerodha aur Doosra program
nodes: Code | Check | 240
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | DoubleCharge.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 240 | Match 240, isliye yahi focus hai. | focus: 2
:::

Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Bina key ke har amount jodo, retry ko bhi. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Dono outputs, 140 aur 240, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program ek key pe ek hi baar charge samjhane ke liye hai. Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Output 240 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 240 se milao.

```java DoubleCharge.java run
public class DoubleCharge {
    public static void main(String[] args) {
        // without an idempotency key every retry adds the amount again
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int amount : amounts) charged += amount;
        System.out.println(charged);
    }
}
```

**Expected output**

```output
240
```

## 4. Interview mein kaise bolo

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Zerodha key ko yaad rakhte hue dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota. | focus: 0
step: 2. Number | Numbers 140 aur 240 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Idempotency ka matlab hai same key kaam ek baar kare. Key ke saath charge 140 hai. Bina key ke 240 hai. Phir 140 aur 240 ko unke units ke saath bolo. Phir ruko. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Zerodha aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota. | focus: 0
step: 2. Number | Numbers 140 aur 240 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Idempotency ka matlab hai same key kaam ek baar kare. Key ke saath charge 140 hai. Bina key ke 240 hai. Is line mein definition aur number dono hain. Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek key pe ek hi baar charge ka hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Zerodha aur Assumption
nodes: Lesson | Zerodha | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Zerodha | Zerodha sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

key ko log karna aur phir bhi har call pe amount jodna. Us galat line ko assumption se replace karo. k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur IdempotentCharge.java ya DoubleCharge.java ka naya output paper se milao ge. Purana 140 tab galat ho jayega. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 140. | Pehla checkpoint 140 print karta hai.
line: The second checkpoint prints 240. | Doosra checkpoint 240 print karta hai.
line: Idempotency means doing the request again does not do the work twice. | Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Zerodha. | Main Zerodha ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Idempotency kya hai.** Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Zerodha ka dashboard dekh liya. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi.
- **2. Key ke saath kitna kata.** Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Bina key ke double.** Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Is trace ko pehle program ke output 140 se mat jodo jab tak units same na hon. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Idempotency ka matlab hai same key kaam ek baar kare. Key ke saath charge 140 hai. Bina key ke 240 hai. Is line mein definition aur number dono hain. Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 140 hai. Rule paper pe likho.

1. Input: keys k1 k1 k2 aur amounts 100 100 40
2. Rule: Amount tabhi jodo jab key pehli baar insert ho.
3. Result 140 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar har key unique ho, idempotent sum saare amounts ke sum ke barabar hai.
:::

2. Doosra program DoubleCharge.java kya print karta hai?

:::answer
**Jawab:** Output 240 hai.

1. Input: amounts 100 100 40, key nahi
2. Rule: Bina key ke har amount jodo, retry ko bhi.
3. Paper 240 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 140 hai.
2. Doosra output 240 hai.
3. Units: 140 aur 240 dono isi lesson unit ka paisa hain. Unka farak, 100, k1 ka double charge hai.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Zerodha ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 140 source mein fixed hai.
2. Doosra number 240 bhi fixed hai.
3. Zerodha sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** key ko log karna aur phir bhi har call pe amount jodna.

1. Galat: key ko log karna aur phir bhi har call pe amount jodna.
2. Sahi definition: Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota.
3. Number 140 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 140 tha.
2. Naya case: k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

IdempotentCharge mein k2 ki jagah k1 likh do aur naya total paper pe nikalo, sirf pehli 100 bachni chahiye, phir program se milao. DoubleCharge ko mat chhedo, 240 hi rahega. Neeche likho ki yeh Zerodha ka order amount nahi, lesson assumption hai.

## Q&A

:::qa
Idempotency ka matlab kya hai?
---
Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi.

Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Galat line yeh hai: key ko log karna aur phir bhi har call pe amount jodna.
:::

:::qa
Pehla program 140 kyun print karta hai?
---
Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Amount tabhi jodo jab key pehli baar insert ho.

Yeh Zerodha ka dashboard nahi hai. Paper pe input keys k1 k1 k2 aur amounts 100 100 40 se yahi number aata hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 240 kyun print karta hai?
---
Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Bina key ke har amount jodo, retry ko bhi. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge yeh hai: Agar har key unique ho, idempotent sum saare amounts ke sum ke barabar hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 140 aur 240 dono isi lesson unit ka paisa hain. Unka farak, 100, k1 ka double charge hai. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

140 aur 240 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Idempotency ka matlab hai same key kaam ek baar kare. Key ke saath charge 140 hai. Bina key ke 240 hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 140 aur 240 unke units ke saath. Phir ruko. Zerodha ka private number invent mat karo. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 140 ya 240 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

