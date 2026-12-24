---
title: Postmortems
slug: postmortems
section: observability
code: none
description: "Postmortem blameless hota hai. Impact tab likho jab number measure ho, invent nahi."
tags: [postmortem, blameless, incident, learning]
---

## Introduction

Postmortem kisi incident ke baad likhi gayi woh kahani hoti hai jisse agli baar system ko aur behtar banaya ja sake. Blameless hone ka matlab hai kisi ek insaan ko dosh dene ke bajaye system ki kamiyon ko samajhna, jiske baare mein aap [postmortem culture](https://sre.google/workbook/postmortem-culture/) mein padh sakte ho. Yahan Netflix ka koi asli outage report nahi hai—yeh sirf ek static template hai.

Hamara sample template (`demo checkout template`) kehta hai ki `impact` ko tab tak khali rakho jab tak aapke paas koi measured figure na ho, timeline ko `detect`, `mitigate`, aur `resolve` mein rakhta hai, aur action items ke liye bina kisi fake date ya rupee loss ke owner, date, aur check dikhata hai.

## 1. Blameless

### 1.1 Person and system

Agar postmortem mein likh diya jaye ki "X ne galat button daba diya," to log apni galtiyan chhupane lagenge. Iske bajaye yeh likho ki kaun sa safeguard missing tha—jaise peer review, confirmation prompt, ya feature flag—isliye template mein `blameless: true` rakha gaya hai aur kisi ka naam nahi likha gaya.

Blameless hone ka matlab yeh nahi ki accountability khatam ho jati hai: har action item ka ek role owner hota hai jo us kaam ko poora karne ke liye zimmedar hota hai. Kisi doshi ko dhoondhna sirf time barbaad karta hai.

### 1.2 What went well

Postmortem mein sirf kharab cheezein hi mat likho; jo cheezein achhi chalin—jaise rollback jaldi mil gaya—unhe bhi likho taaki team ki achhi habits bani rahein. Sample mein minutes nahi diye gaye hain kyunki asli timings aapki incident notes se aayengi.

Timeline mein har slow step guess nahi balki verified fact hona chahiye. Agar koi fact confirm na ho to `unknown` likho, aur notes mein kabhi secrets, phone numbers, ya customer data mat daalna.

## 2. Timeline and impact

### 2.1 Three beats

Template mein timestamps ke bajaye teen stages (`detect`, `mitigate`, `resolve`) diye gaye hain, kyunki asli timestamps aapki incident notes se aayenge—yahan `14:02 UTC` jaisa koi time nahi hai kyunki koi outage hua hi nahi.

Aap in teeno ke beech ke steps bhi jod sakte ho, lekin yeh teen main stages saaf dikhne chahiye; sirf "humne fix kar diya" likh dena kaafi nahi hota.

### 2.2 Impact blank

Impact mein users, minutes, ya revenue tabhi likho jab woh numbers seedha dashboard ya log query se mile hon. Template mein `impact` ko blank instruction ke roop mein rakha gaya hai, aur yahan Netflix ka koi revenue loss invent nahi kiya gaya hai.

Agar aapke paas koi measured number nahi hai to `unknown` likho, bina measure kiye `0` mat likhna kyunki `0` bhi ek measurement maana jata hai.

## 3. Action items

### 3.1 Owner date check

Har action item mein teen cheezein honi chahiye: kaun karega (role), kab tak karega (target date), aur complete hone ki verification kaise hogi (check). Bina check ke action items adhure reh jaate hain.

Ek postmortem mein shuruat mein teen se zyada action items mat rakho; das items ki lambi list jo kabhi poori na ho woh bekaar hai, jabki ek solid aur poora hua fix sach mein reliability badhata hai.

### 3.2 Follow through

Action items ko sirf incident channel mein chhod mat do—unka proper ticket banao aur team ke saath regular review karo.

Agar koi action item baad mein cancel ho jaye to chupke se delete karne ke bajaye uska reason likho, kyunki blameless culture tabhi bharosemand rehta hai jab record sachha ho.

## 4. Read the template

### 4.1 Fields

JSON template mein `title: "demo checkout template"`, `blameless: true`, `impact` instruction, teen shabdon ki `timeline`, aur teen parts wala `action_items` hai. Example output confirm karta hai ki yahan koi revenue number ya asli calendar date nahi hai.

Is outline ko kisi real Netflix outage se mat jodo; jab aapka apna incident ho tab ise copy karke apne measured numbers bharein.

### 4.2 Share

Postmortem ko team ke andar share karne se baaki log bhi seekh paate hain, aur agar kabhi bahar share karna ho to pehle saara customer data aur PII hata dein.

Postmortem meeting mein milkar timeline padho, kisi ko blame mat karo, aur meeting ko chhota aur system improvements par focused rakho.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh postmortem template asli shape hai. Koi trace count, outage cost, ya private phone number yahan nahi hai. Yeh site Jaeger ya collector start nahi karti.

```json postmortem.json
{
  "title": "demo checkout template",
  "blameless": true,
  "impact": "leave blank until you have a measurement",
  "timeline": ["detect", "mitigate", "resolve"],
  "action_items": ["one owner", "one date", "one check"]
}
```

Example output, CI mein nahi chalta:

```output
blameless true
impact left blank
no revenue number
no real date
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A postmortem looks at the missing guard, not the person. | Postmortem missing guard dekhta hai, insaan ko nahi.
line: Leave impact blank until you measure it. | Impact tab tak khali chhodo jab tak measure na ho.
line: An action item needs an owner, a date, and a check. | Action item ko owner, date, aur check chahiye.
line: Do not invent a revenue number. | Revenue number invent mat karo.
line: This template is not a Netflix outage report. | Yeh template Netflix ka outage report nahi hai.
line: Unknown is honest when you have no number. | Jab number na ho to unknown sach hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Blameless.** Agar likho 'X ne galat button dabaya' to log chhupayenge. Likho kaun sa guard missing tha, jaise review ya flag. Template blameless true rakhta hai. Naam nahi hai. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Timeline and impact.** Template teen shabd deta hai, timestamps nahi. Timestamps aapki incident notes se aayenge. Yahan koi 14:02 UTC nahi hai kyunki koi incident nahi hua. Pehle span aur trace ka farak bolo, phir file padho. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.
- **3. Action items.** Action item mein teen cheezein: kaun (role), kab (date aapki), aur check kya hai. Bina check ke item kabhi khatam nahi hota. Sample mein placeholder words hain, asli calendar date nahi. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna.
- **4. Read the template.** JSON title demo checkout template, blameless true, impact instruction, timeline teen words, action_items teen words. Example output no revenue number, no real date.
- **5. Edge.** Button wala sentence mat likho.

## Practice Questions

1. Blameless ka matlab?

:::answer
**Jawab:** System samjho, insaan ko dosh mat do.

1. Guard missing likho.
2. Accountability action item se.
3. Naam template mein nahi.

**Edges:** Button wala sentence mat likho.
:::

2. Impact blank kyun?

:::answer
**Jawab:** Jab tak measurement na ho.

1. Zero bhi reading hai.
2. Unknown likho.
3. Netflix revenue nahi.

**Edges:** Dashboard se aaye tab likho.
:::

3. Action item ke teen parts?

:::answer
**Jawab:** Owner role, date, check.

1. Asli date aap doge.
2. Teen se zyada shuru mein nahi.
3. Bina check ke khatam nahi.

**Edges:** Cancel ho to kyun likho.
:::

4. Timeline timestamps yahan kyun nahi?

:::answer
**Jawab:** Koi incident hua nahi.

1. Teen words hain.
2. 14:02 invent hota.
3. Aapki notes se aayenge.

**Edges:** Guess ko unknown rakho.
:::

5. What went well kyun?

:::answer
**Jawab:** Taaki achhi aadat rahe.

1. Minutes sample mein nahi.
2. Slow hissa fact ho.
3. Dono likho.

**Edges:** Sirf 'we fixed it' kaafi nahi.
:::

6. Bahar share karte waqt kya?

:::answer
**Jawab:** PII hatao.

1. Template mein PII nahi.
2. Aapki likhai mein ho sakti hai.
3. Meeting chhoti rakho.

**Edges:** Minute count nahi diya.
:::

## Assignment

Paper pe postmortem template likho: title demo login template, blameless true, impact unknown, timeline detect mitigate resolve. Ek action item likho: owner demo-primary, date your-date, check a drill of the runbook. Koi rupee ya real timestamp mat likhna.

## Q&A

:::qa
Postmortem kyun likhte hain?
---
Taaki agli baar system better ho. Blameless insaan ko nahi, missing guard ko dekhta hai. Netflix ka report nahi hai, template hai.

Docs postmortem culture pe hain.
:::

:::qa
Naam kyun nahi likhte?
---
Log chhupate hain. Guard likho, jaise review ya flag. Accountability action item ke owner role se aati hai.

Template mein naam hai hi nahi.
:::

:::qa
Impact unknown kab?
---
Jab number measure na ho. Zero mat likho jab tak zero na napaa ho. Revenue invent mat karo.

Users minutes money dashboard se aayein.
:::

:::qa
Action item complete kaise hota hai?
---
Check pass ho. Owner role kare. Date aapki ho. Bina check ke list jhoot ho jaati hai.

Teen se zyada shuru mein mat daalo. Cancel pe reason likho.
:::

:::qa
Timestamps template mein kyun nahi?
---
Incident hua nahi, 14:02 invent hota. Teen beats hain. Aapki notes se time aayega.

Guess ko fact mat banao.
:::

:::qa
Meeting mein kya nahi karte?
---
Dosh nahi dete. Timeline padhte ho. Minute count yahan nahi. PII bahar share se pehle hataate ho.

Template khaka hai, aap measure karke bharoge.
:::

