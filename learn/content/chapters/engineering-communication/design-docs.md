---
title: "Design Docs"
slug: design-docs
section: engineering-communication
code: none
description: "Problem, do options, decision, aur kya nahi karenge. Design doc tab jab do hafte se zyada kaam ho ya rollback mehnga ho. Chhoti bug ke liye ticket kaafi hai."
tags: [communication, career, english]
---

## Introduction

Is chapter ki pehli line yeh hai: "Problem, two options, the decision, and what we will not do". Problem, do options, decision, aur kya nahi karenge. Design doc tab jab do hafte se zyada kaam ho ya rollback mehnga ho. Chhoti bug ke liye ticket kaafi hai. Rule baad mein aata hai. Pehle muh se bolo, kyunki job aur sadak pe time table dekhne ka nahi hota.

Practice ka order yaad rakho. Line bolo. Phir dekho line kaise banti hai. Phir teen jagah ki line bolo. Phir galat line ko sahi line mein badlo: "We should just build it, docs are waste" ki jagah "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B". Phone pe ek take lo. Ek baar suno. Ek jaldi shabd dubara bolo. Phir ruk jao. Dus take ki zaroorat nahi hai.

## 1. Pehle line bolo

### 1.1 Muh ki line

Pehle yeh bolo: "Problem, two options, the decision, and what we will not do". Problem, do options, decision, aur kya nahi karenge.

Design doc tab jab do hafte se zyada kaam ho ya rollback mehnga ho. Chhoti bug ke liye ticket kaafi hai. Aaj office mein ek colleague ko sirf yeh line bolo aur ruk jao. Matlab itna hai ki sunne wala ek fact le jaye. Agar dimagh Hindi se translate kare, line dobara bolo. Grammar ka naam unhe nahi chahiye.

### 1.2 Flow dekho

Bolne se pehle flow ke sahi point pe aao. Galat point pe time word ajeeb lagega.

Problem: Double charge. A: Lock, ek cost. B: Idempotency key. Pick: B chuna. Checkout nahi chhedenge. Jo point match kare, wahi line bolo. Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho.

## 2. Line kaise banti hai

### 2.1 Hisse

Problem user ke words mein.

Option A aur B, ek cost each. Decision ek line. Out of scope ek list. Open questions aakhir mein. Doc ko novel mat banao. Do page. Diagram agar flow ho. Warna words.

### 2.2 Doosra hissa

Doc ko novel mat banao.

Doc ko novel mat banao. Do page. Diagram agar flow ho. Warna words. Ek baar dheere bolo, ek baar normal. Agar atak jao to "Let me think." bolo, phir "Problem, two options, the decision, and what we will not do" pe wapas aao.

## 3. Teen jagah, ek fact

### 3.1 Chhota turn

Char line ka chhota turn kaafi hai. Notes mat dekho.

Users se do baar charge hua. Lock option A. Idempotency key option B. B chuna. Checkout redesign nahi. English mein wahi turn: Users were charged twice. A lock is option A. An idempotency key is option B. We pick B. We will not redesign checkout. Phir sawal: What do you think? Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye.

### 3.2 Kaun sun raha hai

Sunne wale ke hisaab se ek hi fact ki line badal sakti hai.

Office: "Please comment on the decision, not the font." — Decision pe comment karo, font pe nahi. Street: "Two pages. If it is longer, the decision is still hiding." — Do page. Lamaba ho to decision abhi chhupa hai. Home: "I will write one design doc outline: problem, A, B, pick." — Ek outline: problem, A, B, pick. Aaj sirf ek jagah chuno. Teenon ek saath mat bolo.

## 4. Galti aur repair

### 4.1 Galat line

"We should just build it, docs are waste" mat bolo. "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B" bolo.

Just build se do hafte baad wahi debate hoti hai.  Yeh character ki galti nahi hai. Yeh translate karne ki aadat hai.

### 4.2 Zor se repair

Galat line ek baar, sahi line do baar. Doosri baar muh mein rukni chahiye.

Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho. Phir "Problem, two options, the decision, and what we will not do" bolo. Decision ke bina doc notes hain. Decision likho, chahe woh temporary ho.

## 5. Galtiyan jo chhodni hain

Galat line ek baar zor se padho, phir sahi line do baar. Doosri baar woh line hai jo muh mein rukni chahiye. Beech ka reason isliye hai taaki kal phir purani line pe na laut jao.

### 5.1 Slip aur fix

Log "We should just build it, docs are waste" bol dete hain. Aap "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B" bolo. Just build se do hafte baad wahi debate hoti hai.

### 5.2 Sahi line bolo

:::speak
voice: en-US
line: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B | Just build se do hafte baad wahi debate hoti hai.
:::

Speaker dabao, ruko, aur gap mein repeat karo. Aage mat padho. Ek line, phir aawaz, phir agali line.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Problem, two options, the decision, and what we will not do. | Problem, do options, decision, aur kya nahi karenge.
line: Please comment on the decision, not the font. | Decision pe comment karo, font pe nahi.
line: Two pages. If it is longer, the decision is still hiding. | Do page. Lamaba ho to decision abhi chhupa hai.
line: I will write one design doc outline: problem, A, B, pick. | Ek outline: problem, A, B, pick.
line: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B. | Just build se do hafte baad wahi debate hoti hai.
line: Let me think. | Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho.
line: What do you think? | Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye.
line: A lock is option A. | Turn ki doosri line, detail ke liye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehle line bolo.** Pehle yeh bolo: "Problem, two options, the decision, and what we will not do". Problem, do options, decision, aur kya nahi karenge.
- **2. Line kaise banti hai.** Problem user ke words mein.
- **3. Teen jagah, ek fact.** Char line ka chhota turn kaafi hai. Notes mat dekho.
- **4. Galti aur repair.** "We should just build it, docs are waste" mat bolo. "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B" bolo.
- **5. Edge.** Apna naam ya sheher mat badlo is drill mein.

## Practice Questions

1. Apni line bolo, jaise aap khud bol rahe ho.

:::answer
**Jawab:** Model: Problem, two options, the decision, and what we will not do. Apna naam ya sheher mat badlo is drill mein.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: Problem, two options, the decision, and what we will not do
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Apna naam ya sheher mat badlo is drill mein.
:::

2. Wahi fact kisi aur ke baare mein bolo.

:::answer
**Jawab:** Model: Please comment on the decision, not the font. Agar ending gir jaye to line do baar bolo.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: Please comment on the decision, not the font
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Agar ending gir jaye to line do baar bolo.
:::

3. Negative bolo, taaki naa bhi clear ho.

:::answer
**Jawab:** Model: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B. Sirf head shake kaafi nahi hai.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Sirf head shake kaafi nahi hai.
:::

4. Sawal banao.

:::answer
**Jawab:** Model: What do you think? Sawal ke baad ruk jao. Apna jawab mat laga do.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: What do you think?
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Sawal ke baad ruk jao. Apna jawab mat laga do.
:::

5. Galat line ko repair karo.

:::answer
**Jawab:** Model: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B. Just build se do hafte baad wahi debate hoti hai.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Just build se do hafte baad wahi debate hoti hai.
:::

6. Do line bolo: fact, phir ek detail.

:::answer
**Jawab:** Model: Problem, two options, the decision, and what we will not do. A lock is option A. Decision ke bina doc notes hain. Decision likho, chahe woh temporary ho.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: Problem, two options, the decision, and what we will not do. A lock is option A.
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Decision ke bina doc notes hain. Decision likho, chahe woh temporary ho.
:::

## Assignment

Aaj office mein ek colleague ko "Problem, two options, the decision, and what we will not do" bolo, phir ek detail add karo. Phone pe record karo. Ek baar suno. Jo shabd jaldi ho gaya, use dubara bolo. Decision ke bina doc notes hain. Decision likho, chahe woh temporary ho.

## Q&A

:::qa
Main beech mein freeze ho jaata hoon. Pehli line kaun si rakhun?
---
Pehli line yeh rakho: "Problem, two options, the decision, and what we will not do". Problem, do options, decision, aur kya nahi karenge. Design doc tab jab do hafte se zyada kaam ho ya rollback mehnga ho. Chhoti bug ke liye ticket kaafi hai.

Agar beech mein ruk jao to "Let me think." bolo aur usi line pe wapas aao. Nayi kahani mat shuru karo.
:::

:::qa
Line ke hisse kis order mein aate hain?
---
Problem user ke words mein. Option A aur B, ek cost each. Decision ek line. Out of scope ek list. Open questions aakhir mein.

Doc ko novel mat banao. Do page. Diagram agar flow ho. Warna words.
:::

:::qa
Galat line itni buri nahi lagti. Log samajh jaate hain. Phir bhi kyun badlun?
---
Just build se do hafte baad wahi debate hoti hai. Sahi line: "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B".

Sunne wala meaning guess kar sakta hai, lekin aap ko har baar us guess pe depend nahi karna chahiye. Sahi line se aap kam mehnat mein clear hote ho.
:::

:::qa
Office mein is line ka ek version kya hai?
---
Decision pe comment karo, font pe nahi. Line: "Please comment on the decision, not the font".

Standup ya message mein yahi ek line kaafi hai. Uske baad blocker ya sawal, agar ho to.
:::

:::qa
Ghar ya bahar is line ko kaise bolun, bina office ke shabd ke?
---
Do page. Lamaba ho to decision abhi chhupa hai. Ek outline: problem, A, B, pick.

Users se do baar charge hua. Lock option A. Idempotency key option B. B chuna. Checkout redesign nahi.
:::

:::qa
Agar shabd bhool jaun to kya bolun?
---
Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho. Phir simple shabd se kaam chalao. Perfect noun ka wait mat karo.

Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye. Doosre insaan ko turn dene se aap ko ek second milta hai.
:::

