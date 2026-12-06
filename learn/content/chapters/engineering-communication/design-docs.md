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

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Pehle line bolo
subtitle: Jaise Google yeh line timeline ya flow pe dikhaye
nodes: Problem | A | B | Pick
captions: user | cost | cost | B
pill: ok | focus
step: 1. Problem | Double charge. | focus: 0
step: 2. A | Lock, ek cost. | focus: 1
step: 3. B | Idempotency key. | focus: 2
step: 4. Pick | B chuna. Checkout nahi chhedenge. | focus: 3
:::

### 1.1 Muh ki line

:::steps
title: Muh ki line
subtitle: Jaise Google aur Muh ki line
nodes: Problem | A | B | Pick
captions: user | cost | cost | B
pill: ok | focus
step: 1. Problem | Double charge. | focus: 0
step: 2. A | Lock, ek cost. | focus: 1
step: 3. B | Idempotency key. | focus: 2
step: 4. Pick | B chuna. Checkout nahi chhedenge. | focus: 3
:::

Pehle yeh bolo: "Problem, two options, the decision, and what we will not do". Problem, do options, decision, aur kya nahi karenge.

Design doc tab jab do hafte se zyada kaam ho ya rollback mehnga ho. Chhoti bug ke liye ticket kaafi hai. Aaj office mein ek colleague ko sirf yeh line bolo aur ruk jao. Matlab itna hai ki sunne wala ek fact le jaye. Agar dimagh Hindi se translate kare, line dobara bolo. Grammar ka naam unhe nahi chahiye.

### 1.2 Flow dekho

:::steps
title: Flow dekho
subtitle: Jaise Google aur Flow dekho
nodes: Problem | A | B | Pick
captions: user | cost | cost | B
pill: ok | focus
step: 1. Problem | Double charge. | focus: 0
step: 2. A | Lock, ek cost. | focus: 1
step: 3. B | Idempotency key. | focus: 2
step: 4. Pick | B chuna. Checkout nahi chhedenge. | focus: 3
:::

Bolne se pehle flow ke sahi point pe aao. Galat point pe time word ajeeb lagega.

Problem: Double charge. A: Lock, ek cost. B: Idempotency key. Pick: B chuna. Checkout nahi chhedenge. Jo point match kare, wahi line bolo. Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho.

## 2. Line kaise banti hai

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Line kaise banti hai
subtitle: Jaise Google line ke hisse alag karke dikhaye
nodes: Subject | Verb | Rest | Stop
captions: who | action | detail | end
pill: ok | focus
step: 1. Subject | Kaun hai, woh pehla hissa hai. Naam ya I yahin aata hai. | focus: 0
step: 2. Verb | Verb uske baad aata hai, aur time isi pe dikhta hai. | focus: 1
step: 3. Rest | Phir ek hi detail jodo, jaise jagah, time, ya result. | focus: 2
step: 4. Stop | Line khatam karo. Doosra topic mat jodo. | focus: 3
:::

### 2.1 Hisse

:::steps
title: Hisse
subtitle: Jaise Google aur Hisse
nodes: Subject | Verb | Rest | Stop
captions: who | action | detail | end
pill: ok | focus
step: 1. Subject | Kaun hai, woh pehla hissa hai. Naam ya I yahin aata hai. | focus: 0
step: 2. Verb | Verb uske baad aata hai, aur time isi pe dikhta hai. | focus: 1
step: 3. Rest | Phir ek hi detail jodo, jaise jagah, time, ya result. | focus: 2
step: 4. Stop | Line khatam karo. Doosra topic mat jodo. | focus: 3
:::

Problem user ke words mein.

Option A aur B, ek cost each. Decision ek line. Out of scope ek list. Open questions aakhir mein. Doc ko novel mat banao. Do page. Diagram agar flow ho. Warna words.

### 2.2 Doosra hissa

:::steps
title: Doosra hissa
subtitle: Jaise Google aur Doosra hissa
nodes: Piece | Example | Slow | Normal
captions: idea | line | 0.75 | 1x
pill: ok | focus
step: 1. Piece | Doc ko novel mat banao. Do page. Diagram agar flow ho. Warna words. | focus: 0
step: 2. Example | Example line: Problem, two options, the decision, and what we will not do | focus: 1
step: 3. Slow | Pehle dheere bolo, har shabd alag. | focus: 2
step: 4. Normal | Phir normal raftaar pe wahi line bolo. | focus: 3
:::

Doc ko novel mat banao.

Doc ko novel mat banao. Do page. Diagram agar flow ho. Warna words. Ek baar dheere bolo, ek baar normal. Agar atak jao to "Let me think." bolo, phir "Problem, two options, the decision, and what we will not do" pe wapas aao.

## 3. Teen jagah, ek fact

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Teen jagah, ek fact
subtitle: Jaise Google wahi baat teen jagah bolte hue dikhaye
nodes: Line 1 | Line 2 | Line 3 | Line 4
captions: open | fact | detail | edge
pill: ok | focus
step: 1. Line 1 | Yeh line bolo: Users were charged twice. | focus: 0
step: 2. Line 2 | Yeh line bolo: A lock is option A. | focus: 1
step: 3. Line 3 | Yeh line bolo: An idempotency key is option B. | focus: 2
step: 4. Line 4 | Yeh line bolo: We pick B. We will not redesign checkout. | focus: 3
:::

### 3.1 Chhota turn

:::steps
title: Chhota turn
subtitle: Jaise Google aur Chhota turn
nodes: Line 1 | Line 2 | Line 3 | Line 4
captions: open | fact | detail | edge
pill: ok | focus
step: 1. Line 1 | Yeh line bolo: Users were charged twice. | focus: 0
step: 2. Line 2 | Yeh line bolo: A lock is option A. | focus: 1
step: 3. Line 3 | Yeh line bolo: An idempotency key is option B. | focus: 2
step: 4. Line 4 | Yeh line bolo: We pick B. We will not redesign checkout. | focus: 3
:::

Char line ka chhota turn kaafi hai. Notes mat dekho.

Users se do baar charge hua. Lock option A. Idempotency key option B. B chuna. Checkout redesign nahi. English mein wahi turn: Users were charged twice. A lock is option A. An idempotency key is option B. We pick B. We will not redesign checkout. Phir sawal: What do you think? Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye.

### 3.2 Kaun sun raha hai

:::steps
title: Kaun sun raha hai
subtitle: Jaise Google aur Kaun sun raha hai
nodes: Office | Street | Home | Ask
captions: one | two | three | return
pill: ok | focus
step: 1. Office | Decision pe comment karo, font pe nahi. | focus: 0
step: 2. Street | Do page. Lamaba ho to decision abhi chhupa hai. | focus: 1
step: 3. Home | Ek outline: problem, A, B, pick. | focus: 2
step: 4. Ask | Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye. | focus: 3
:::

Sunne wale ke hisaab se ek hi fact ki line badal sakti hai.

Office: "Please comment on the decision, not the font." — Decision pe comment karo, font pe nahi. Street: "Two pages. If it is longer, the decision is still hiding." — Do page. Lamaba ho to decision abhi chhupa hai. Home: "I will write one design doc outline: problem, A, B, pick." — Ek outline: problem, A, B, pick. Aaj sirf ek jagah chuno. Teenon ek saath mat bolo.

## 4. Galti aur repair

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Galti aur repair
subtitle: Jaise Google galat line pakad kar sahi line bolte hue dikhaye
nodes: Wrong | Why | Right | Keep
captions: habit | reason | say | tomorrow
pill: ok | focus
step: 1. Wrong | Log yeh bol dete hain: We should just build it, docs are waste | focus: 0
step: 2. Why | Just build se do hafte baad wahi debate hoti hai. | focus: 1
step: 3. Right | Iski jagah bolo: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B | focus: 2
step: 4. Keep | Kal seedha sahi line se shuru karo. | focus: 3
:::

### 4.1 Galat line

:::steps
title: Galat line
subtitle: Jaise Google aur Galat line
nodes: Wrong | Why | Right | Keep
captions: habit | reason | say | tomorrow
pill: ok | focus
step: 1. Wrong | Log yeh bol dete hain: We should just build it, docs are waste | focus: 0
step: 2. Why | Just build se do hafte baad wahi debate hoti hai. | focus: 1
step: 3. Right | Iski jagah bolo: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B | focus: 2
step: 4. Keep | Kal seedha sahi line se shuru karo. | focus: 3
:::

"We should just build it, docs are waste" mat bolo. "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B" bolo.

Just build se do hafte baad wahi debate hoti hai.  Yeh character ki galti nahi hai. Yeh translate karne ki aadat hai.

### 4.2 Zor se repair

:::steps
title: Zor se repair
subtitle: Jaise Google aur Zor se repair
nodes: Once | Twice | Pattern | Stop
captions: hear it | replace it | main line | enough
pill: ok | focus
step: 1. Once | Galat line ek baar dheere bolo, taaki kaan sun le. | focus: 0
step: 2. Twice | Sahi line do baar bolo: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B | focus: 1
step: 3. Pattern | Phir asli line: Problem, two options, the decision, and what we will not do | focus: 2
step: 4. Stop | Uske baad record band karo. | focus: 3
:::

Galat line ek baar, sahi line do baar. Doosri baar muh mein rukni chahiye.

Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho. Phir "Problem, two options, the decision, and what we will not do" bolo. Decision ke bina doc notes hain. Decision likho, chahe woh temporary ho.

## 5. Galtiyan jo chhodni hain

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Galat phir sahi
subtitle: Jaise Google galat line pakde
nodes: Wrong | Why | Right
captions: slip | reason | fix
pill: ok | focus
step: 1. Wrong | Pehli line woh hai jo log bol dete hain. | focus: 0
step: 2. Why | Beech wali line batati hai translator kahan atak gaya. | focus: 1
step: 3. Right | Aakhri line woh hai jo sunne wala seedha samajhta hai. | focus: 2
:::

Galat line ek baar zor se padho, phir sahi line do baar. Doosri baar woh line hai jo muh mein rukni chahiye. Beech ka reason isliye hai taaki kal phir purani line pe na laut jao.

### 5.1 Slip aur fix

:::steps
title: Slip
subtitle: Jaise Google slip mark kare
nodes: Slip | Fix
captions: old | new
pill: ok | focus
step: 1. Slip | Purani line yahan hai. | focus: 0
step: 2. Fix | Nayi line yahan hai. | focus: 1
:::

Log "We should just build it, docs are waste" bol dete hain. Aap "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B" bolo. Just build se do hafte baad wahi debate hoti hai.

### 5.2 Sahi line bolo

:::steps
title: Say it
subtitle: Jaise Google sahi line sun le
nodes: Hear | Repeat
captions: ear | mouth
pill: ok | focus
step: 1. Hear | Pehle sahi line suno. | focus: 0
step: 2. Repeat | Phir wahi line khud bolo. | focus: 1
:::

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

