---
title: "Content Delivery Network"
slug: cdn
section: system-design
description: "CDN edge pe file ki copy rakhta hai, origin source hota hai. Hit edge se milta hai, miss origin tak jaata hai, kyunki door ke user ko badi file ke liye lamba wait nahi chahiye."
tags: [cdn, edge, origin, cache]
---

## Introduction

CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi. Is chapter ke do programs 2 aur 1200 print karte hain. Dono lesson assumption hain.

Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Inhe ek dusre mein mat jodna jab units alag hon. per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.

## 1. Edge aur origin

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Edge aur origin
subtitle: Jaise Netflix file edge pe hai ya origin se aani hai dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Edge user ke paas ki cache hai. Origin file ka source hai. | focus: 0
step: 2. Example | Example Netflix jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi. Galat line yeh hai: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Netflix aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Edge user ke paas ki cache hai. Origin file ka source hai. | focus: 0
step: 2. Example | Example Netflix jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Netflix ka dashboard dekh liya. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi.

Boundary yeh hai: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Netflix aur Ek request ka rasta
nodes: Player | Edge | Origin
captions: ask | hit | miss
pill: ok | focus
step: 1. Player | Player file maangta hai, isliye request yahin se shuru hoti hai. | focus: 0
step: 2. Edge | Agar edge pe file hai to hit hai, origin ko nahi chhedna. | focus: 1
step: 3. Origin | Miss origin tak jaati hai, kyunki source wahin hai. | focus: 2
:::

Player edge se maangta hai. Hit bytes de deta hai. Miss origin tak jaati hai aur edge bhar sakti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Origin tak gayi requests

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Origin tak gayi requests
subtitle: Jaise Netflix paanch requests mein se do origin pe dikhaye
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: edge flags true, true, false, true, false, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Request ko origin traffic tabhi gino jab edge flag false ho, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 2 hai. | focus: 2
:::

Pehla program CdnOrigin.java output 2 deta hai. Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Netflix aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: edge flags true, true, false, true, false, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: Request ko origin traffic tabhi gino jab edge flag false ho, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 2 hai. | focus: 2
:::

Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace origin ke aage ek edge cache ka checkpoint hai. 2 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Netflix aur Program
nodes: File | Run | Stdout
captions: CdnOrigin.java | java | 2
pill: ok | focus
step: 1. File | File CdnOrigin.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 2 hona chahiye. | focus: 2
:::

Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Comment padho. Wahan lesson numbers ka matlab likha hai. Netflix ka naam wahan claim ki tarah nahi hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 2 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program origin ke aage ek edge cache samjhane ke liye hai. Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.

```java CdnOrigin.java run
public class CdnOrigin {
    public static void main(String[] args) {
        // a false edge flag means the request still goes to the origin
        boolean[] edgeHasFile = {true, true, false, true, false};
        int origin = 0;
        for (boolean hit : edgeHasFile) if (!hit) origin++;
        System.out.println(origin);
    }
}
```

**Expected output**

```output
2
```

## 3. Edge ne kitne KB bachaye

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Edge ne kitne KB bachaye
subtitle: Jaise Netflix chhe hits guṇa do sau KB dikhaye
nodes: Input | Rule | Out
captions: given | step | 1200
pill: ok | focus
step: 1. Input | Input: 200 KB file aur 6 edge hits, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: File size ko edge hits se multiply karo. Misses se mat karo. | focus: 1
step: 3. Out | Output 1200 hai. | focus: 2
:::

Doosra program CdnSaved.java output 1200 deta hai. Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Netflix aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 1200
pill: ok | focus
step: 1. Input | Input: 200 KB file aur 6 edge hits, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: File size ko edge hits se multiply karo. Misses se mat karo. | focus: 1
step: 3. Out | Output 1200 hai. | focus: 2
:::

Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Is trace ko pehle program ke output 2 se mat jodo jab tak units same na hon. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Agar paanchon flags true hon, origin count 0 hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Netflix aur Doosra program
nodes: Code | Check | 1200
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | CdnSaved.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 1200 | Match 1200, isliye yahi focus hai. | focus: 2
:::

Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. File size ko edge hits se multiply karo. Misses se mat karo. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.

Dono outputs, 2 aur 1200, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program origin ke aage ek edge cache samjhane ke liye hai. Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Output 1200 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 1200 se milao.

```java CdnSaved.java run
public class CdnSaved {
    public static void main(String[] args) {
        // lesson assumption: one image is 200 KB and the edge serves 6 of 8
        int fileKb = 200;
        int edgeHits = 6;
        System.out.println(fileKb * edgeHits);
    }
}
```

**Expected output**

```output
1200
```

## 4. Interview mein kaise bolo

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Netflix edge hit aur origin miss alag bolte hue dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Edge user ke paas ki cache hai. Origin file ka source hai. | focus: 0
step: 2. Number | Numbers 2 aur 1200 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: CDN hit edge pe milta hai. Miss origin tak jaati hai. Yeh counts lesson assumption hain. Phir 2 aur 1200 ko unke units ke saath bolo. Phir ruko. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Netflix aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Edge user ke paas ki cache hai. Origin file ka source hai. | focus: 0
step: 2. Number | Numbers 2 aur 1200 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

CDN hit edge pe milta hai. Miss origin tak jaati hai. Yeh counts lesson assumption hain. Is line mein definition aur number dono hain. CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal origin ke aage ek edge cache ka hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Netflix aur Assumption
nodes: Lesson | Netflix | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Netflix | Netflix sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega. Us galat line ko assumption se replace karo. 200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur CdnOrigin.java ya CdnSaved.java ka naya output paper se milao ge. Purana 2 tab galat ho jayega. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 2. | Pehla checkpoint 2 print karta hai.
line: The second checkpoint prints 1200. | Doosra checkpoint 1200 print karta hai.
line: The edge is a cache near the user. The origin is the source of the file. | Edge user ke paas ki cache hai. Origin file ka source hai.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Netflix. | Main Netflix ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Edge aur origin.** CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Netflix ka dashboard dekh liya. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi.
- **2. Origin tak gayi requests.** Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Edge ne kitne KB bachaye.** Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Is trace ko pehle program ke output 2 se mat jodo jab tak units same na hon. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** CDN hit edge pe milta hai. Miss origin tak jaati hai. Yeh counts lesson assumption hain. Is line mein definition aur number dono hain. CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 2 hai. Rule paper pe likho.

1. Input: edge flags true, true, false, true, false
2. Rule: Request ko origin traffic tabhi gino jab edge flag false ho.
3. Result 2 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Agar paanchon flags true hon, origin count 0 hai.
:::

2. Doosra program CdnSaved.java kya print karta hai?

:::answer
**Jawab:** Output 1200 hai.

1. Input: 200 KB file aur 6 edge hits
2. Rule: File size ko edge hits se multiply karo. Misses se mat karo.
3. Paper 1200 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to 200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 2 hai.
2. Doosra output 1200 hai.
3. Units: 2 origin requests ki ginati hai. 1200 kilobytes hain. Inhe mat jodo.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Netflix ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 2 source mein fixed hai.
2. Doosra number 1200 bhi fixed hai.
3. Netflix sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.

1. Galat: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.
2. Sahi definition: Edge user ke paas ki cache hai. Origin file ka source hai.
3. Number 2 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** 200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 2 tha.
2. Naya case: 200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

CdnOrigin ke flags mein ek aur false jod kar naya origin count paper pe likho, phir program se milao. CdnSaved ka edgeHits 6 se 8 karo aur 1600 check karo. Neeche likho ki 200 KB lesson assumption hai, Netflix ka asli poster size nahi.

## Q&A

:::qa
Content Delivery Network ka matlab kya hai?
---
CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai.

Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi. Galat line yeh hai: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.
:::

:::qa
Pehla program 2 kyun print karta hai?
---
Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Request ko origin traffic tabhi gino jab edge flag false ho.

Yeh Netflix ka dashboard nahi hai. Paper pe input edge flags true, true, false, true, false se yahi number aata hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 1200 kyun print karta hai?
---
Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. File size ko edge hits se multiply karo. Misses se mat karo.

Edge yeh hai: Agar paanchon flags true hon, origin count 0 hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 2 origin requests ki ginati hai. 1200 kilobytes hain. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

2 aur 1200 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
CDN hit edge pe milta hai. Miss origin tak jaati hai. Yeh counts lesson assumption hain. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 2 aur 1200 unke units ke saath. Phir ruko. Netflix ka private number invent mat karo. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 2 ya 1200 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

