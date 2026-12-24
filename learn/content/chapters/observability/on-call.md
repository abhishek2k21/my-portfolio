---
title: On-call
slug: on-call
section: observability
code: none
description: "On-call role hai: primary aur secondary. Kisi ka private phone number yahan nahi hai."
tags: [on-call, incident, roles, handoff]
---

## Introduction

On-call ka matlab hai ki is shift mein production pages kaun handle karega: primary responder pehli call leta hai, aur agar primary jawab na de to secondary responder step in karta hai. Yeh rotating roles hain, kisi ek insaan ka naam nahi—yahan Zerodha ke engineers ki koi list nahi hai, aur lessons ya spans mein kabhi secrets ya phone numbers nahi daalte.

Shift badalte waqt handoff hota hai, jismein outgoing primary agle primary ko batata hai ki kaun se issues abhi open hain. Hamare sample mein koi phone number, personal email, ya live calendar nahi hai; bas ek saaf role template hai jise aap apni team ke hisaab se adapt kar sakte ho.

## 1. Two roles

### 1.1 Primary

Primary responder alert aate hi page ko acknowledge karta hai taaki kisi doosre engineer ko usi alert par na jagaya jaye. Acknowledge ("ack") karne ka matlab sirf itna hai ki aapne alert dekh liya hai—yeh nahi ki issue fix ho gaya.

Agar primary 15 minute mein ack na kare, to alert secondary responder ko escalate ho jata hai. Yahan `15m` sirf seekhne ke liye ek choice hai, kisi company ka SLA nahi—apni team ke hisaab se sahi window choose karo.

### 1.2 Secondary

Secondary responder ko bina poochhe parallel mein debugging shuru nahi karni chahiye, kyunki ek saath do log system chhedenge to outage aur badh sakta hai. Jab tak primary madad na maange, secondary ready rahe aur relevant docs ya runbooks padhe.

Har hafte rotation ("swap") karne se ek hi engineer ko har raat nahi jagna padta. Sample mein kisi specific calendar week ya holiday ka zikr nahi hai.

## 2. Handoff

### 2.1 What to say

Ek achhe handoff note mein alert ka naam, uski severity, aur ek clear next step likho—kabhi customer ka phone number ya order list mat likho. Hamare sample mein `checkout-primary` role diya gaya hai, jo runbook ke owner field se match karta hai.

Agar sab kuch shaant ho tab bhi `nothing open` zaroor likho, warna agla primary samajh sakta hai ki aap handoff note likhna bhool gaye. `nothing open` ek valid status line hai, koi count nahi.

### 2.2 Tools

Paging channel ko normal team chat se alag rakho, aur kabhi bhi private DM mein incident mat chalao kyunki wahan liye gaye faisle kho jaate hain. Sample mein channel ka naam nahi hai kyunki woh aapke workspace par depend karta hai.

Is lesson ya Git repository mein kisi ka mobile number paste mat karo; yahan sirf role likho aur asli phone numbers apni team ke private paging roster mein rakho.

## 3. Load

### 3.1 Fair weeks

Ek hi engineer ko har hafte primary mat banao; fair rotation se on-call sustainable rehta hai. Rotation mein kitne log chahiye yeh team ki size par depend karta hai, aur yahan koi fixed headcount nahi diya gaya hai.

Jab do alag timezones mein teams hon, to "follow-the-sun" model mein raat ki shift doosre timezone ki team sambhalti hai. Hamara sample ek hi team ke do roles tak seemit hai.

### 3.2 After the page

Raat ko bada page handle karne ke baad primary ko rest chahiye—agli hi subah turant unpar naya heavy feature mat daal do. Yeh ek practical health principle hai, koi medical rule nahi.

Jo kuch hua uska ek chhota note likh lo taaki postmortem mein sahi timeline mil sake, aur impacted users jaise numbers tabhi likho jab aapne unhe sach mein measure kiya ho.

## 4. Read the roles

### 4.1 Sample

Example output sirf roles (`primary`, `secondary`) dikhata hai aur confirm karta hai ki yahan koi phone number stored nahi hai. Ise ek live roster ke bajaye apne paging tool mein configure karne ka pattern samjho.

Yaad rakho ki `15m` escalation sirf ek lesson choice hai, kisi company ka SLA ya Zerodha ka response metric nahi.

### 4.2 Next

Bina runbook ke on-call engineer page aane par andhere mein rehta hai. Agle chapter mein hum pehla check aur next mitigation step dekhenge, jahan wahi `checkout-primary` owner role use hoga.

Uske baad incident-response chapter severity labels ko jodega taaki on-call responders ko pata rahe ki kitni tezi se react karna hai.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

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
- **2. Handoff.** Handoff note mein alert ka naam, severity, aur ek next step likho. Customer ka phone ya order list mat likho. Sample note roles use karta hai: checkout-primary, jo runbook ke owner se milta hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna.
- **3. Load.** Ek insaan ko har hafte primary mat banao. Rotation fairness ka idea hai. Kitne log chahiye, yeh team size pe depend karta hai. Yahan headcount nahi diya gaya. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota.
- **4. Read the roles.** Example output roles kehta hai: primary, secondary, no phone number. Yeh roster file nahi hai. Aap apne tool mein roles bharoge.
- **5. Edge.** Rest ka idea hai, medical claim nahi.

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

