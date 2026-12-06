---
title: "Incident response"
slug: incident-response
section: observability
code: none
description: "Incident detect, mitigate, resolve, communicate hai. Impact number tab likho jab measure ho."
tags: [incident, severity, mitigate, comms]
---

## Introduction

Incident woh time hai jab user ko service buri lage aur team use theek kare. Char kaam hain: detect, mitigate, resolve, communicate. Mitigate ka matlab user ko jaldi raahat, poora root cause baad mein. Ola ka live outage yahan nahi hai. Homepage company box hai. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota.

Template ka naam demo-checkout-slow hai, status template hai, impact likhta hai write what you measured. Koi customer count, koi rupee loss, koi minute down yahan nahi hai. sev2 lesson label hai jo runbook se milta hai. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Four jobs

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Four jobs
subtitle: Jaise Ola ek incident dikhaye
nodes: Detect | Mitigate | User
captions: detect | mitigate | user
pill: ok | focus
step: 1. Detect | Detect page ya ticket. | focus: 0
step: 2. Mitigate | Mitigate jaldi raahat. | focus: 1
step: 3. User | User pehle. | focus: 2
:::

### 1.1 Detect and mitigate

:::steps
title: Detect and mitigate
subtitle: Jaise Ola aur Detect and mitigate
nodes: Detect | Mitigate | User
captions: detect | mitigate | user
pill: ok | focus
step: 1. Detect | Detect page ya ticket. | focus: 0
step: 2. Mitigate | Mitigate jaldi raahat. | focus: 1
step: 3. User | User pehle. | focus: 2
:::

Detect alert, user report, ya dashboard se hota hai. Mitigate rollback, feature flag, ya traffic shift ho sakta hai. Sample rollback runbook se aata hai. Root cause dhoondte hue user ko wait mat karao. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Resolve ka matlab mitigate stable hai aur aap normal pe ho. Resolve aur mitigate alag hain. Mitigate bandaaz hai. Resolve confirm hai ki bandaaz kaafi hai. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Communicate

:::steps
title: Communicate
subtitle: Jaise Ola aur Communicate
nodes: Lead | Comms | Channel
captions: lead | comms | channel
pill: ok | focus
step: 1. Lead | Lead faisla karta hai. | focus: 0
step: 2. Comms | Comms likhta hai. | focus: 1
step: 3. Channel | Channel public log hai. | focus: 2
:::

Roles incident-lead, comms, aur operator hain. Lead priority kehta hai. Comms status likhta hai bina andaze ke number ke. Operator runbook chalata hai. Teen roles sample mein hain, naam nahi. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Status update mein likho kya pata hai aur kya nahi. Users affected 10000 mat likho jab tak measure na ho. Template impact field yahi yaad dilata hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Severity

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Severity
subtitle: Jaise Ola sev2 label dikhaye
nodes: Sev | Route | Change
captions: sev | route | change
pill: ok | focus
step: 1. Sev | Sev label hai. | focus: 0
step: 2. Route | Route kaun uthaye. | focus: 1
step: 3. Change | Change ho sakta hai. | focus: 2
:::

### 2.1 Label

:::steps
title: Label
subtitle: Jaise Ola aur Label
nodes: Sev | Route | Change
captions: sev | route | change
pill: ok | focus
step: 1. Sev | Sev label hai. | focus: 0
step: 2. Route | Route kaun uthaye. | focus: 1
step: 3. Change | Change ho sakta hai. | focus: 2
:::

sev2 shuruat ka label hai. Incident ke dauran use badal sakte ho agar impact badle. Badlav likho, chupke se mat badlo. Sample status template hai, active incident nahi. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Ola ke trip count se sev mat banao. Woh unka data hai. Aapka sev aapke user impact se aayega jab aap measure karo. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 2.2 Timeline

:::steps
title: Timeline
subtitle: Jaise Ola aur Timeline
nodes: Time | Fact | Guess
captions: time | fact | guess
pill: ok | focus
step: 1. Time | Time kab hua. | focus: 0
step: 2. Fact | Fact kya dekha. | focus: 1
step: 3. Guess | Guess alag likho. | focus: 2
:::

Timeline mein time aur fact likho: alert aaya, rollback shuru. Guess ko fact mat banao. Sample timeline nahi deta kyunki koi incident hua nahi. Aap apni run mein likhoge. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Clock timezone likh dena taaki log confuse na hon. UTC lesson ke liye theek hai. Koi exact timestamp yahan nahi hai. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. During

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: During
subtitle: Jaise Ola ek channel dikhaye
nodes: Room | Notes | DM
captions: room | notes | dm
pill: ok | focus
step: 1. Room | Room ek jagah. | focus: 0
step: 2. Notes | Notes timeline. | focus: 1
step: 3. DM | DM mat chalao. | focus: 2
:::

### 3.1 One channel

:::steps
title: One channel
subtitle: Jaise Ola aur One channel
nodes: Room | Notes | DM
captions: room | notes | dm
pill: ok | focus
step: 1. Room | Room ek jagah. | focus: 0
step: 2. Notes | Notes timeline. | focus: 1
step: 3. DM | DM mat chalao. | focus: 2
:::

Ek incident channel rakho. Private DM se faisla kho jaata hai. Sample channel name nahi deta. Aapka workspace hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

Notes mein command ka output chhota rakho. Poora customer dump mat paste karna. PII incident log mein bhi nahi honi chahiye. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 3.2 Mitigation ideas

:::steps
title: Mitigation ideas
subtitle: Jaise Ola aur Mitigation ideas
nodes: Flag | Back | Shift
captions: flag | back | shift
pill: ok | focus
step: 1. Flag | Flag band karo. | focus: 0
step: 2. Back | Back rollback. | focus: 1
step: 3. Shift | Shift traffic. | focus: 2
:::

Feature flag sabse kam nuksan wala mitigate ho sakta hai agar flag pehle se ho. Rollback tab jab flag na ho. Traffic shift tab jab doosra region ho. Sample mein region nahi hai, isliye rollback likha hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna.

Mitigate ke baad bhi watch karo. Turant resolve mat likho. Kuch minute dekho. Kitne minute, aap choose karo. Yahan number nahi hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the template

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Read the template
subtitle: Jaise Ola JSON template dikhaye
nodes: Name | Status | Impact
captions: name | status | impact
pill: ok | focus
step: 1. Name | Name demo hai. | focus: 0
step: 2. Status | Status template hai. | focus: 1
step: 3. Impact | Impact blank instruction hai. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Jaise Ola aur Fields
nodes: Name | Status | Impact
captions: name | status | impact
pill: ok | focus
step: 1. Name | Name demo hai. | focus: 0
step: 2. Status | Status template hai. | focus: 1
step: 3. Impact | Impact blank instruction hai. | focus: 2
:::

JSON name, severity, status template, impact instruction, aur teen roles. Example output kehta hai not an active incident, impact not measured. Koi rupee nahi. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

demo-checkout-slow ko real incident mat samajhna. Ola ka slow trip nahi hai. Aap apna naam lagana jab sach mein incident ho. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 4.2 After

:::steps
title: After
subtitle: Jaise Ola aur After
nodes: Note | Post | Rest
captions: note | post | rest
pill: ok | focus
step: 1. Note | Note timeline. | focus: 0
step: 2. Post | Post postmortem. | focus: 1
step: 3. Rest | Rest on-call. | focus: 2
:::

Incident band hone ke baad postmortem aata hai. Template uske liye khaali impact chhodta hai. Agla chapter blameless likhai hai. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

On-call ko rest do. Incident ke turant baad naya project mat thopna. Yeh wahi idea hai jo on-call chapter mein tha. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Config
subtitle: Jaise Ola config file padhe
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
subtitle: Jaise Ola config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Jaise Ola ek command chalaye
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
- **2. Severity.** sev2 shuruat ka label hai. Incident ke dauran use badal sakte ho agar impact badle. Badlav likho, chupke se mat badlo. Sample status template hai, active incident nahi. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. During.** Ek incident channel rakho. Private DM se faisla kho jaata hai. Sample channel name nahi deta. Aapka workspace hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.
- **4. Read the template.** JSON name, severity, status template, impact instruction, aur teen roles. Example output kehta hai not an active incident, impact not measured. Koi rupee nahi. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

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

