---
title: "Code Review"
slug: code-review
section: engineering-communication
code: none
description: "Retry pe double charge hoga. Kya key pehle store kar sakte hain? Sawal, attack nahi. Review code ka hai, insaan ka nahi. Bug, risk, aur sawal. Style tab jab team ki list mein ho."
tags: [communication, career, english]
---

## Introduction

Is chapter ki pehli line yeh hai: "This will double charge on retry. Can we store the key first?" Retry pe double charge hoga. Kya key pehle store kar sakte hain? Sawal, attack nahi. Review code ka hai, insaan ka nahi. Bug, risk, aur sawal. Style tab jab team ki list mein ho. Rule baad mein aata hai. Pehle muh se bolo, kyunki job aur sadak pe time table dekhne ka nahi hota.

Practice ka order yaad rakho. Line bolo. Phir dekho line kaise banti hai. Phir teen jagah ki line bolo. Phir galat line ko sahi line mein badlo: "This is bad code. Did you even test it?" ki jagah "This will double charge on retry. Can we store the key first?" Phone pe ek take lo. Ek baar suno. Ek jaldi shabd dubara bolo. Phir ruk jao. Dus take ki zaroorat nahi hai.

## 1. Pehle line bolo

### 1.1 Muh ki line

Pehle yeh bolo: "This will double charge on retry. Can we store the key first?" Retry pe double charge hoga. Kya key pehle store kar sakte hain? Sawal, attack nahi.

Review code ka hai, insaan ka nahi. Bug, risk, aur sawal. Style tab jab team ki list mein ho. Aaj office mein ek colleague ko sirf yeh line bolo aur ruk jao. Matlab itna hai ki sunne wala ek fact le jaye. Agar dimagh Hindi se translate kare, line dobara bolo. Grammar ka naam unhe nahi chahiye.

### 1.2 Flow dekho

Bolne se pehle flow ke sahi point pe aao. Galat point pe time word ajeeb lagega.

Bug: Kya toota. Ask: Kaise theek karein. Nit: Kam nits. Approve: Risk clear ho to approve. Jo point match kare, wahi line bolo. Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho.

## 2. Line kaise banti hai

### 2.1 Hisse

Nit: naam.

Bug: kya toota. Question: kyun yeh tareeka. Approve tab jab risk clear ho, perfect hone pe nahi. You always likhte ho galat hai. This line will double charge sahi hai.

### 2.2 Doosra hissa

You always likhte ho galat hai.

You always likhte ho galat hai. This line will double charge sahi hai. Ek baar dheere bolo, ek baar normal. Agar atak jao to "Let me think." bolo, phir "This will double charge on retry. Can we store the key first?" pe wapas aao.

## 3. Teen jagah, ek fact

### 3.1 Chhota turn

Char line ka chhota turn kaafi hai. Notes mat dekho.

Retry pe double charge, key pehle store karo, flag ka naam, retry test ke baad approve. English mein wahi turn: This will double charge on retry. Can we store the key first? Nit: rename the flag. I can approve after the retry test is in. Phir sawal: What do you think? Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye.

### 3.2 Kaun sun raha hai

Sunne wale ke hisaab se ek hi fact ki line badal sakti hai.

Office: "I left one bug and one question. I did not leave ten nits." — Ek bug, ek sawal. Das nit nahi. Street: "If I am angry, I wait an hour before I send the review." — Gussa ho to ek ghanta ruko, phir review bhejo. Home: "I will rewrite one sharp comment into a question." — Ek tez comment ko sawal banaunga. Aaj sirf ek jagah chuno. Teenon ek saath mat bolo.

## 4. Galti aur repair

### 4.1 Galat line

"This is bad code. Did you even test it?" mat bolo. "This will double charge on retry. Can we store the key first?" bolo.

Bad code insaan pe hai. Double charge kaam pe hai.  Yeh character ki galti nahi hai. Yeh translate karne ki aadat hai.

### 4.2 Zor se repair

Galat line ek baar, sahi line do baar. Doosri baar muh mein rukni chahiye.

Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho. Phir "This will double charge on retry. Can we store the key first?" bolo. Author ka time bhi team ka time hai. Nit ka dump unhe thaka deta hai.

## 5. Galtiyan jo chhodni hain

Galat line ek baar zor se padho, phir sahi line do baar. Doosri baar woh line hai jo muh mein rukni chahiye. Beech ka reason isliye hai taaki kal phir purani line pe na laut jao.

### 5.1 Slip aur fix

Log "This is bad code. Did you even test it?" bol dete hain. Aap "This will double charge on retry. Can we store the key first?" bolo. Bad code insaan pe hai. Double charge kaam pe hai.

### 5.2 Sahi line bolo

:::speak
voice: en-US
line: This will double charge on retry. Can we store the key first? | Bad code insaan pe hai. Double charge kaam pe hai.
:::

Speaker dabao, ruko, aur gap mein repeat karo. Aage mat padho. Ek line, phir aawaz, phir agali line.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Retry pe double charge hoga. Kya key pehle store kar sakte hain? Sawal, attack nahi.
line: I left one bug and one question. I did not leave ten nits. | Ek bug, ek sawal. Das nit nahi.
line: If I am angry, I wait an hour before I send the review. | Gussa ho to ek ghanta ruko, phir review bhejo.
line: I will rewrite one sharp comment into a question. | Ek tez comment ko sawal banaunga.
line: This will double charge on retry. Can we store the key first? | Bad code insaan pe hai. Double charge kaam pe hai.
line: Let me think. | Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho.
line: What do you think? | Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye.
line: Can we store the key first? | Turn ki doosri line, detail ke liye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehle line bolo.** Pehle yeh bolo: "This will double charge on retry. Can we store the key first?" Retry pe double charge hoga. Kya key pehle store kar sakte hain? Sawal, attack nahi.
- **3. Teen jagah, ek fact.** Char line ka chhota turn kaafi hai. Notes mat dekho.
- **4. Galti aur repair.** "This is bad code. Did you even test it?" mat bolo. "This will double charge on retry. Can we store the key first?" bolo.
- **4. Edge.** Apna naam ya sheher mat badlo is drill mein.
- **5. Edge.** Agar ending gir jaye to line do baar bolo.

## Practice Questions

1. Apni line bolo, jaise aap khud bol rahe ho.

:::answer
**Jawab:** Model: This will double charge on retry. Can we store the key first? Apna naam ya sheher mat badlo is drill mein.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: This will double charge on retry. Can we store the key first?
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Apna naam ya sheher mat badlo is drill mein.
:::

2. Wahi fact kisi aur ke baare mein bolo.

:::answer
**Jawab:** Model: I left one bug and one question. I did not leave ten nits. Agar ending gir jaye to line do baar bolo.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: I left one bug and one question. I did not leave ten nits
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Agar ending gir jaye to line do baar bolo.
:::

3. Negative bolo, taaki naa bhi clear ho.

:::answer
**Jawab:** Model: This will double charge on retry. Can we store the key first? Sirf head shake kaafi nahi hai.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: This will double charge on retry. Can we store the key first?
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
**Jawab:** Model: This will double charge on retry. Can we store the key first? Bad code insaan pe hai. Double charge kaam pe hai.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: This will double charge on retry. Can we store the key first?
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Bad code insaan pe hai. Double charge kaam pe hai.
:::

6. Do line bolo: fact, phir ek detail.

:::answer
**Jawab:** Model: This will double charge on retry. Can we store the key first? Can we store the key first? Author ka time bhi team ka time hai. Nit ka dump unhe thaka deta hai.

1. Line ek baar dheere bolo.
2. Line ek baar normal raftaar pe bolo.
3. Yeh shabd clear rakho: This will double charge on retry. Can we store the key first? Can we store the key first?
4. Agar atak jao to Let me think bolo, phir line khatam karo.

**Edges:** Author ka time bhi team ka time hai. Nit ka dump unhe thaka deta hai.
:::

## Assignment

Aaj office mein ek colleague ko "This will double charge on retry. Can we store the key first?" bolo, phir ek detail add karo. Phone pe record karo. Ek baar suno. Jo shabd jaldi ho gaya, use dubara bolo. Author ka time bhi team ka time hai. Nit ka dump unhe thaka deta hai.

## Q&A

:::qa
Main beech mein freeze ho jaata hoon. Pehli line kaun si rakhun?
---
Pehli line yeh rakho: "This will double charge on retry. Can we store the key first?" Retry pe double charge hoga. Kya key pehle store kar sakte hain? Sawal, attack nahi. Review code ka hai, insaan ka nahi. Bug, risk, aur sawal. Style tab jab team ki list mein ho.

Agar beech mein ruk jao to "Let me think." bolo aur usi line pe wapas aao. Nayi kahani mat shuru karo.
:::

:::qa
Line ke hisse kis order mein aate hain?
---
Nit: naam. Bug: kya toota. Question: kyun yeh tareeka. Approve tab jab risk clear ho, perfect hone pe nahi.

You always likhte ho galat hai. This line will double charge sahi hai.
:::

:::qa
Galat line itni buri nahi lagti. Log samajh jaate hain. Phir bhi kyun badlun?
---
Bad code insaan pe hai. Double charge kaam pe hai. Sahi line: "This will double charge on retry. Can we store the key first?"

Sunne wala meaning guess kar sakta hai, lekin aap ko har baar us guess pe depend nahi karna chahiye. Sahi line se aap kam mehnat mein clear hote ho.
:::

:::qa
Office mein is line ka ek version kya hai?
---
Ek bug, ek sawal. Das nit nahi. Line: "I left one bug and one question. I did not leave ten nits".

Standup ya message mein yahi ek line kaafi hai. Uske baad blocker ya sawal, agar ho to.
:::

:::qa
Ghar ya bahar is line ko kaise bolun, bina office ke shabd ke?
---
Gussa ho to ek ghanta ruko, phir review bhejo. Ek tez comment ko sawal banaunga.

Retry pe double charge, key pehle store karo, flag ka naam, retry test ke baad approve.
:::

:::qa
Agar shabd bhool jaun to kya bolun?
---
Sochne ke liye Let me think bolo, phir line poori karo. Khamoshi mat rakho. Phir simple shabd se kaam chalao. Perfect noun ka wait mat karo.

Wapas unki rai poochho. Baat ek taraf nahi rehni chahiye. Doosre insaan ko turn dene se aap ko ek second milta hai.
:::

