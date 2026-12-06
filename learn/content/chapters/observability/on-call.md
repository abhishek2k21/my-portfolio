---
title: On-call
slug: on-call
section: observability
code: none
description: "On-call role hai: primary aur secondary. Kisi ka private phone number yahan nahi hai."
tags: [on-call, incident, roles, handoff]
---

## Introduction

On-call ka matlab hai is hafte page kaun uthayega. Primary pehli call leti hai. Secondary tab aati hai jab primary jawab na de. Yeh roles hain, naam nahi. Zerodha ke engineers ki list yahan nahi hai. Unka homepage company box hai. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Handoff ka matlab shift badalte waqt primary next ko bataye kya open hai. Sample mein koi phone number, koi personal email, aur koi real week calendar nahi hai. Aap apni team ke roles likhoge, yahan se copy karke kisi ko assign nahi karoge. Pehle span aur trace ka farak bolo, phir file padho.

## 1. Two roles

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Two roles
subtitle: Jaise Zerodha primary secondary dikhaye
nodes: Page | Ack | Act
captions: page | ack | act
pill: ok | focus
step: 1. Page | Page aati hai. | focus: 0
step: 2. Ack | Ack matlab dekha. | focus: 1
step: 3. Act | Act pehla step hai. | focus: 2
:::

### 1.1 Primary

:::steps
title: Primary
subtitle: Jaise Zerodha aur Primary
nodes: Page | Ack | Act
captions: page | ack | act
pill: ok | focus
step: 1. Page | Page aati hai. | focus: 0
step: 2. Ack | Ack matlab dekha. | focus: 1
step: 3. Act | Act pehla step hai. | focus: 2
:::

Primary page ka acknowledgement deti hai taaki doosra insaan same page pe na jaage. Ack ka matlab fix nahi hai. Fix baad mein. Pehle bolo ki tumne dekha. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar primary 15 minute mein ack na kare to secondary ko escalate karo. 15 minute lesson choice hai, kisi company ka measured response time nahi. Apna number team ke saath choose karna. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Secondary

:::steps
title: Secondary
subtitle: Jaise Zerodha aur Secondary
nodes: Backup | Quiet | Swap
captions: backup | quiet | swap
pill: ok | focus
step: 1. Backup | Backup primary ke peeche. | focus: 0
step: 2. Quiet | Quiet jab primary ack kare. | focus: 1
step: 3. Swap | Swap hafte mein. | focus: 2
:::

Secondary hamesha parallel debug na kare, warna do log same cheez tod dete hain. Jab tak primary na kahe, secondary ready rahe aur docs padhe. Yeh coordination hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Swap ka matlab agle hafte roles badal jaayein taaki ek insaan hamesha raat na jaage. Sample mein hafte ka naam nahi hai. Koi public holiday claim nahi hai. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Handoff

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Handoff
subtitle: Jaise Zerodha ek note dikhaye
nodes: Open | Severity | Next
captions: open | severity | next
pill: ok | focus
step: 1. Open | Open alerts ka naam. | focus: 0
step: 2. Severity | Severity page ya ticket. | focus: 1
step: 3. Next | Next step ek line. | focus: 2
:::

### 2.1 What to say

:::steps
title: What to say
subtitle: Jaise Zerodha aur What to say
nodes: Open | Severity | Next
captions: open | severity | next
pill: ok | focus
step: 1. Open | Open alerts ka naam. | focus: 0
step: 2. Severity | Severity page ya ticket. | focus: 1
step: 3. Next | Next step ek line. | focus: 2
:::

Handoff note mein alert ka naam, severity, aur ek next step likho. Customer ka phone ya order list mat likho. Sample note roles use karta hai: checkout-primary, jo runbook ke owner se milta hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar kuch open na ho to bhi likho: nothing open. Khali handoff se next primary sochti hai ki note bhool gaya. Nothing open ek valid line hai, count nahi. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Tools

:::steps
title: Tools
subtitle: Jaise Zerodha aur Tools
nodes: Channel | Phone | Role
captions: channel | phone | role
pill: ok | focus
step: 1. Channel | Channel team ka hai. | focus: 0
step: 2. Phone | Phone yahan nahi. | focus: 1
step: 3. Role | Role naam hai. | focus: 2
:::

Page channel alag rakho, chat alag. Sample mein channel ka naam nahi hai kyunki woh aapka workspace hai. Private DM se incident mat chalao, warna log kho jaata hai. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Kisi ka mobile number is lesson mein paste nahi karna. Role likho. Number team ke private roster mein rehta hai, git mein nahi. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Load

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Load
subtitle: Jaise Zerodha sleep dikhaye
nodes: Week | Rest | Follow
captions: week | rest | follow
pill: ok | focus
step: 1. Week | Week ek shift hai. | focus: 0
step: 2. Rest | Rest agle hafte. | focus: 1
step: 3. Follow | Follow the sun baad mein. | focus: 2
:::

### 3.1 Fair weeks

:::steps
title: Fair weeks
subtitle: Jaise Zerodha aur Fair weeks
nodes: Week | Rest | Follow
captions: week | rest | follow
pill: ok | focus
step: 1. Week | Week ek shift hai. | focus: 0
step: 2. Rest | Rest agle hafte. | focus: 1
step: 3. Follow | Follow the sun baad mein. | focus: 2
:::

Ek insaan ko har hafte primary mat banao. Rotation fairness ka idea hai. Kitne log chahiye, yeh team size pe depend karta hai. Yahan headcount nahi diya gaya. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Follow-the-sun ka matlab doosre time zone ki team raat le. Yeh tab jab do teams hon. Sample ek team ke do roles tak hai. Time zone invent nahi kiya. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 After the page

:::steps
title: After the page
subtitle: Jaise Zerodha aur After the page
nodes: Sleep | Write | Review
captions: sleep | write | review
pill: ok | focus
step: 1. Sleep | Sleep shift ke baad. | focus: 0
step: 2. Write | Write chhota note. | focus: 1
step: 3. Review | Review baad mein postmortem. | focus: 2
:::

Page ke baad primary ko rest chahiye. Agli subah turant naya feature assign mat karo. Yeh health ka idea hai, medical claim nahi. Koi hours-of-sleep number nahi hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Chhota note likho ki kya hua, taaki postmortem mein timeline ho. Number, jaise kitne users, tab likho jab measure kiya ho. Yahan measure nahi hua. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the roles

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Read the roles
subtitle: Jaise Zerodha do naam nahi dikhaye
nodes: Primary | Secondary | Handoff
captions: primary | secondary | handoff
pill: ok | focus
step: 1. Primary | Primary pehli hai. | focus: 0
step: 2. Secondary | Secondary backup hai. | focus: 1
step: 3. Handoff | Handoff note hai. | focus: 2
:::

### 4.1 Sample

:::steps
title: Sample
subtitle: Jaise Zerodha aur Sample
nodes: Primary | Secondary | Handoff
captions: primary | secondary | handoff
pill: ok | focus
step: 1. Primary | Primary pehli hai. | focus: 0
step: 2. Secondary | Secondary backup hai. | focus: 1
step: 3. Handoff | Handoff note hai. | focus: 2
:::

Example output roles kehta hai: primary, secondary, no phone number. Yeh roster file nahi hai. Aap apne tool mein roles bharoge. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

15 minute escalate lesson choice hai. Use company SLA mat samajhna. Zerodha ka response time nahi hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 4.2 Next

:::steps
title: Next
subtitle: Jaise Zerodha aur Next
nodes: Book | Sev | Learn
captions: book | sev | learn
pill: ok | focus
step: 1. Book | Book runbook hai. | focus: 0
step: 2. Sev | Sev incident hai. | focus: 1
step: 3. Learn | Learn postmortem hai. | focus: 2
:::

On-call bina runbook ke page pe andha hota hai. Agle chapter mein pehla check aur next step hai. Owner role checkout-primary hai, insaan ka naam nahi. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Incident chapter severity rakhega. On-call us severity ko padhega. Abhi roles kaafi hain. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Config
subtitle: Jaise Zerodha config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Zerodha config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh on-call role note asli shape hai. Koi trace count, outage cost, ya private phone number yahan nahi hai. Yeh site Jaeger ya collector start nahi karti.

```text oncall.txt
primary: checkout-primary
secondary: checkout-secondary
escalate_after: 15m lesson choice
phone: not stored here
```

Example output, CI mein nahi chalta:

```output
roles only
no phone number
15m is a lesson choice
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Zerodha ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Primary takes the page. Secondary is the backup. | Primary page leti hai. Secondary backup hai.
line: Ack means I saw it. It does not mean it is fixed. | Ack matlab maine dekha. Fix nahi.
line: Fifteen minutes here is a lesson choice, not an SLA. | Pandrah minute yahan lesson choice hai, SLA nahi.
line: Write nothing open if nothing is open. | Agar kuch open na ho to nothing open likho.
line: Do not put a phone number in the lesson. | Phone number lesson mein mat daalo.
line: There is no Zerodha engineer list here. | Yahan Zerodha ki engineer list nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Two roles.** Primary page ka acknowledgement deti hai taaki doosra insaan same page pe na jaage. Ack ka matlab fix nahi hai. Fix baad mein. Pehle bolo ki tumne dekha. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Handoff.** Handoff note mein alert ka naam, severity, aur ek next step likho. Customer ka phone ya order list mat likho. Sample note roles use karta hai: checkout-primary, jo runbook ke owner se milta hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Load.** Ek insaan ko har hafte primary mat banao. Rotation fairness ka idea hai. Kitne log chahiye, yeh team size pe depend karta hai. Yahan headcount nahi diya gaya. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the roles.** Example output roles kehta hai: primary, secondary, no phone number. Yeh roster file nahi hai. Aap apne tool mein roles bharoge. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Primary aur secondary?

:::answer
**Jawab:** Primary pehli page. Secondary jab primary na uthaye.

1. Ack matlab dekha, fix nahi.
2. 15m lesson hai.
3. Parallel debug mat karo.

**Edges:** Naam nahi, role hai.
:::

2. Handoff mein kya likhein?

:::answer
**Jawab:** Alert naam, severity, ek next step.

1. Nothing open valid hai.
2. Phone mat likho.
3. Order list mat likho.

**Edges:** Private DM se incident nahi.
:::

3. 15 minute kya hai?

:::answer
**Jawab:** Lesson escalate choice, SLA nahi.

1. Zerodha time nahi.
2. Apna number choose karo.
3. Role roster private hai.

**Edges:** Git mein number nahi.
:::

4. Har hafte same insaan kyun nahi?

:::answer
**Jawab:** Rotation fairness hai.

1. Headcount nahi diya.
2. Follow-the-sun do teams maangta hai.
3. Time zone invent nahi.

**Edges:** Rest ka idea hai, medical claim nahi.
:::

5. Page ke baad kya?

:::answer
**Jawab:** Chhota note, phir rest.

1. Users ka number tab jab measure ho.
2. Yahan measure nahi.
3. Postmortem baad mein.

**Edges:** Feature turant assign mat karo.
:::

6. checkout-primary kaun hai?

:::answer
**Jawab:** Role, insaan nahi.

1. Runbook owner se milta hai.
2. Phone yahan nahi.
3. Zerodha list nahi.

**Edges:** Agla chapter runbook hai.
:::

## Assignment

Paper pe do roles likho: primary aur secondary. Escalate 10 minute rakho aur likho ki 10 lesson choice hai. Handoff ki ek line likho: nothing open. Koi phone number ya asli naam mat likhna. Zerodha ka response time mat likhna.

## Q&A

:::qa
On-call kya hai?
---
Is hafte page kaun uthayega, role ke roop mein. Primary pehli, secondary backup. Naam aur phone yahan nahi hain.

Zerodha ki employee list nahi hai. Homepage example hai.
:::

:::qa
Ack aur fix?
---
Ack matlab page dekhi. Fix baad mein hota hai. Ack se doosra insaan same page pe nahi jaagta.

15 minute escalate lesson choice hai, SLA nahi.
:::

:::qa
Handoff khali kyun nahi chhodte?
---
Next primary sochti hai note bhool gaya. Nothing open likho. Customer phone ya order list mat likho.

Channel aapka hai. Private DM se incident mat chalao.
:::

:::qa
Rotation kyun?
---
Ek insaan har raat na jaage. Headcount yahan nahi diya. Follow-the-sun do teams maangta hai, sample ek team hai.

Time zone invent nahi kiya.
:::

:::qa
Page ke baad rest kyun?
---
Health ka idea hai, medical number nahi. Agli subah feature assign mat karo. Chhota note timeline ke liye likho.

User count tab jab measure ho.
:::

:::qa
Role git mein, number nahi kyun?
---
Role public lesson ho sakta hai. Mobile number private roster mein rehta hai. Sample phone not stored kehta hai.

checkout-primary runbook se milta hai.
:::

