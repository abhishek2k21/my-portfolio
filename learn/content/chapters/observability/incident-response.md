---
title: "Incident response"
slug: incident-response
section: observability
code: none
description: "Incident detect, mitigate, resolve, communicate hai. Impact number tab likho jab measure ho."
tags: [incident, severity, mitigate, comms]
---

## Introduction

Incident woh waqt hota hai jab users ko service mein dikkat aati hai aur engineering team use theek karne mein lagti hai. Ismein char main kaam hote hain: detect, mitigate, resolve, aur communicate. Mitigate ka matlab hai user ko turant raahat dena, jabki poora root cause baad mein dhoonda jata hai. Yahan Ola ka koi live outage nahi hai, aur is page par Jaeger ya collector start nahi hota.

Sample template mein incident ka naam `demo-checkout-slow` hai, status `template` hai, aur `impact` field yaad dilata hai ki sirf wahi likho jo aapne sach mein measure kiya ho. Yahan koi customer count, rupee loss, ya downtime minutes nahi diye gaye hain, aur `sev2` sirf runbook se match karne wala ek lesson label hai.

## 1. Four jobs

### 1.1 Detect and mitigate

Detection alert, user report, ya dashboard par anomaly se hoti hai, jabki mitigation rollback, feature flag toggle, ya traffic shift ho sakti hai. Hamara sample runbook se rollback leta hai taaki root cause dhoondte waqt users ko intezar na karna pade. Yaad rakho ki on-call ek role hai, kisi ka private phone number nahi.

Resolve ka matlab hai ki mitigation stable ho chuki hai aur system normal par wapas aa gaya hai. Mitigate aur resolve alag steps hain: mitigate turant lagaya gaya bandage hai, aur resolve is baat ki confirmation hai ki bandage kaam kar raha hai. Iske baad postmortem seekhne ke liye likha jata hai, blame ke liye nahi.

### 1.2 Communicate

Incident ke teen common roles hain: `incident-lead`, `comms`, aur `operator`. Lead priority set karta hai, comms bina andaze lagaye status update likhta hai, aur operator runbook chalata hai. Sample mein sirf yeh roles diye gaye hain, kisi insaan ka naam nahi.

Har status update mein saaf likho ki aapko kya pata hai aur kya abhi check ho raha hai. Bina measure kiye "10,000 users affected" mat likhna—template ka `impact` field yahi yaad dilata hai.

## 2. Severity

### 2.1 Label

`sev2` shuruat ka severity label hai, aur incident ke dauran agar user impact badle to aap ise update kar sakte ho—bas badlav ko openly note karo, chupke se nahi. Kyunki sample status `template` hai, isliye yeh koi active incident nahi hai, aur spans ya notes mein secrets, phone numbers, ya customer data kabhi mat daalna.

Apna severity level Ola ke trip count jaisi kisi aur company ke data se mat banao; use hamesha apne measured user impact par base karo.

### 2.2 Timeline

Timeline mein exact time ke saath verified facts likho—jaise alert kab aaya ya rollback kab shuru hua—kisi andaze ko fact mat banao. Kyunki yahan koi real incident nahi hua, sample mein timeline nahi di gayi hai.

Hamesha clock ka timezone (jaise UTC) zaroor likho taaki alag-alag jagah ke log timestamps se confuse na hon.

## 3. During

### 3.1 One channel

Poori coordination ek dedicated incident channel mein rakho, kyunki private DMs mein liye gaye faisle kho jaate hain. Sample mein channel ka naam nahi diya gaya hai kyunki woh aapka apna workspace hota hai.

Incident notes mein command output chhota rakho aur kabhi bhi poora customer dump ya PII incident log mein paste mat karo.

### 3.2 Mitigation ideas

Agar pehle se feature flag maujood ho, to use band karna sabse kam risk wali mitigation hoti hai; warna rollback kiya jata hai ya dusra region hone par traffic shift karte hain. Is sample mein koi dusra region nahi hai, isliye rollback likha gaya hai.

Mitigation apply karte hi turant `resolve` mat likho; pehle kuch minute dashboards aur logs watch karo taaki confirm ho jaye ki sab stable hai.

## 4. Read the template

### 4.1 Fields

JSON template mein `name`, `severity`, `status: "template"`, `impact` instruction, aur teen `roles` diye gaye hain. Example output confirm karta hai ki yeh active incident nahi hai aur koi impact ya rupee loss measure nahi hua.

`demo-checkout-slow` ko ek placeholder samjho, Ola ki slow trip ya asli incident nahi—jab aapka asli incident ho tab apna naam daalein.

### 4.2 After

Incident close hone ke baad blameless postmortem likha jata hai, aur isliye template mein `impact` field tab tak khali chhoda jata hai jab tak aap numbers verify na kar lein.

Incident ke baad on-call engineer ko rest dena bhi zaroori hai; agli hi subah unpar naya project mat daal dena.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh incident template asli shape hai. Koi trace count, outage cost, ya private phone number yahan nahi hai. Yeh site Jaeger ya collector start nahi karti.

```json incident.json
{
  "name": "demo-checkout-slow",
  "severity": "sev2",
  "status": "template",
  "impact": "write what you measured, do not invent a number",
  "roles": ["incident-lead", "comms", "operator"]
}
```

Example output, CI mein nahi chalta:

```output
status template
severity sev2 lesson label
impact not measured
not an active incident
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Mitigate first. Find the root cause after the user is safe. | Pehle mitigate. Root cause tab jab user safe ho.
line: Write an impact number only after you measure it. | Impact ka number tab likho jab measure kar lo.
line: sev2 here is a label, not a customer count. | sev2 yahan label hai, customer count nahi.
line: This template is not an active incident. | Yeh template active incident nahi hai.
line: Keep one incident channel, not a private DM. | Ek incident channel rakho, private DM nahi.
line: This is not a live Ola outage. | Yeh Ola ka live outage nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Four jobs.** Detect alert, user report, ya dashboard se hota hai. Mitigate rollback, feature flag, ya traffic shift ho sakta hai. Sample rollback runbook se aata hai. Root cause dhoondte hue user ko wait mat karao. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Severity.** sev2 shuruat ka label hai. Incident ke dauran use badal sakte ho agar impact badle. Badlav likho, chupke se mat badlo. Sample status template hai, active incident nahi. Secret, phone number, ya customer body span mein mat daalna.
- **3. During.** Ek incident channel rakho. Private DM se faisla kho jaata hai. Sample channel name nahi deta. Aapka workspace hai. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.
- **4. Read the template.** JSON name, severity, status template, impact instruction, aur teen roles. Example output kehta hai not an active incident, impact not measured. Koi rupee nahi.
- **5. Edge.** Flag sabse kam nuksan ho sakta hai.

## Practice Questions

1. Mitigate aur resolve?

:::answer
**Jawab:** Mitigate jaldi raahat. Resolve confirm ki kaafi hai.

1. Root cause baad mein.
2. User wait na kare.
3. Rollback ek mitigate hai.

**Edges:** Flag sabse kam nuksan ho sakta hai.
:::

2. Impact field kyun blank instruction?

:::answer
**Jawab:** Number tab jab measure ho.

1. 10000 mat likho.
2. Rupee nahi hai.
3. Ola trip count nahi.

**Edges:** Status template hai.
:::

3. Teen roles kaun?

:::answer
**Jawab:** Lead, comms, operator.

1. Naam nahi.
2. Comms andaza nahi likhta.
3. Operator runbook chalata hai.

**Edges:** Ek channel rakho.
:::

4. sev2 change ho sakta hai?

:::answer
**Jawab:** Haan, agar impact badle, likh kar.

1. Chupke se nahi.
2. Active incident nahi hai.
3. Label routing hai.

**Edges:** User count yahan nahi.
:::

5. Timeline mein guess?

:::answer
**Jawab:** Alag, fact ke saath mix nahi.

1. Time aur fact likho.
2. UTC theek hai.
3. Exact stamp yahan nahi.

**Edges:** Koi incident hua nahi.
:::

6. DM kyun nahi?

:::answer
**Jawab:** Faisla kho jaata hai.

1. Ek channel.
2. PII mat paste karo.
3. Chhota output.

**Edges:** Customer dump nahi.
:::

## Assignment

Paper pe incident template likho: name demo-login-slow, severity sev3, status template, impact write what you measured. Teen roles likho. Koi user count ya rupee mat likhna. Ek line likho mitigate pehle, root cause baad.

## Q&A

:::qa
Incident ke char kaam?
---
Detect, mitigate, resolve, communicate. Mitigate user ko jaldi raahat deta hai. Root cause baad mein.

Ola ka live outage nahi hai. Template hai.
:::

:::qa
Impact number kab likhein?
---
Jab measure kar lo. Template kehta hai write what you measured. 10000 users ya rupee loss invent mat karo.

sev2 label hai, count nahi.
:::

:::qa
Comms kya nahi likhta?
---
Andaza. Jo pata hai aur jo nahi, woh likho. Operator runbook chalata hai. Lead priority kehta hai.

Naam nahi, roles hain.
:::

:::qa
Rollback hi mitigate kyun nahi hamesha?
---
Feature flag kam nuksan ho sakta hai agar pehle se ho. Traffic shift doosra region maangta hai. Sample mein region nahi, isliye rollback likha hai.

Database rollback alag hai.
:::

:::qa
Timeline guess ko fact kyun nahi banate?
---
Baad mein postmortem galat seekhega. Guess alag likho. Exact timestamp yahan nahi hai kyunki incident hua nahi.

UTC timezone likh dena apni run mein.
:::

:::qa
Resolve turant kyun nahi?
---
Mitigate ke baad kuch minute dekho. Kitne minute aap choose karo. Yahan number nahi. Resolve confirm hai, bandaaz nahi.

Phir postmortem aur rest.
:::

