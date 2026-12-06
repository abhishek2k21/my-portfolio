---
title: Runbooks
slug: runbooks
section: observability
code: none
description: "Runbook pehla check aur next step hai. Owner role hai, insaan ka naam nahi."
tags: [runbook, incident, rollback, on-call]
---

## Introduction

Runbook woh chhoti file hai jo page aane pe padhte ho. Usme pehla check aur agla step hota hai. Sample mein first_check error log for one trace hai, next rollback the last demo change hai. IRCTC ka internal runbook nahi hai. Homepage company box hai. Pehle span aur trace ka farak bolo, phir file padho.

Owner checkout-primary role hai, jo on-call chapter se milta hai. Kisi ka naam nahi. Severity sev2 lesson label hai, measured impact nahi. Secret, password, ya production host is file mein nahi hai. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. First check then next

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: First check then next
subtitle: Jaise IRCTC ek page dikhaye
nodes: Check | Next | Stop
captions: check | next | stop
pill: ok | focus
step: 1. Check | Check pehle dekho. | focus: 0
step: 2. Next | Next ek action. | focus: 1
step: 3. Stop | Stop agar sure na ho. | focus: 2
:::

### 1.1 Order

:::steps
title: Order
subtitle: Jaise IRCTC aur Order
nodes: Check | Next | Stop
captions: check | next | stop
pill: ok | focus
step: 1. Check | Check pehle dekho. | focus: 0
step: 2. Next | Next ek action. | focus: 1
step: 3. Stop | Stop agar sure na ho. | focus: 2
:::

Pehla check trace ya error log hai, taaki andhe rollback se bacho. Next step ek hi rakho. Das steps wali file page pe nahi padhi jaati. Sample do actions tak hai. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar check kuch aur dikhaye to next step mat chalao. Ruko aur incident lead ko batao. Runbook script nahi hai jo hamesha chale. Woh suggestion hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Rollback

:::steps
title: Rollback
subtitle: Jaise IRCTC aur Rollback
nodes: Last | Demo | Care
captions: last | demo | care
pill: ok | focus
step: 1. Last | Last change wapas. | focus: 0
step: 2. Demo | Demo naam clearly. | focus: 1
step: 3. Care | Care se production. | focus: 2
:::

Rollback last known good change pe wapas jaana hai. Sample last demo change kehta hai taaki koi real release na samjhe. Production rollback tab jab aapke paas artifact ho, wahi jo tests ne dekha. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Database migration ka rollback alag hota hai. Sample use chhodta hai. Pehle app change ka rollback seekho. Data loss wala step runbook mein bina warning ke mat likho. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Owner is a role

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Owner is a role
subtitle: Jaise IRCTC checkout-primary dikhaye
nodes: Owner | Update | Leave
captions: owner | update | leave
pill: ok | focus
step: 1. Owner | Owner role hai. | focus: 0
step: 2. Update | Update role karti hai. | focus: 1
step: 3. Leave | Leave naam bahar. | focus: 2
:::

### 2.1 Role

:::steps
title: Role
subtitle: Jaise IRCTC aur Role
nodes: Owner | Update | Leave
captions: owner | update | leave
pill: ok | focus
step: 1. Owner | Owner role hai. | focus: 0
step: 2. Update | Update role karti hai. | focus: 1
step: 3. Leave | Leave naam bahar. | focus: 2
:::

Agar owner ek insaan ka naam ho to woh chhutti pe ho to runbook marr jaati hai. Role se koi bhi primary update kar sakti hai. Sample checkout-primary rakhta hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Runbook ko git mein rakho taaki review ho. Wiki mein chhupa page page ke waqt nahi milta. Link alert message mein hona chahiye. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 2.2 Severity label

:::steps
title: Severity label
subtitle: Jaise IRCTC aur Severity label
nodes: Sev | Label | NotCount
captions: sev | label | notcount
pill: ok | focus
step: 1. Sev | Sev2 lesson label hai. | focus: 0
step: 2. Label | Label impact nahi. | focus: 1
step: 3. NotCount | NotCount matlab number nahi. | focus: 2
:::

sev2 ka matlab is lesson mein user impact hai lekin poori site down nahi. Yeh aapka scale ho sakta hai alag. Sample number of users nahi deta. Label sirf routing ke liye hai. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

IRCTC ke passenger count se sev mat jodo. Woh unka data hai aur yahan nahi hai. Lesson label kaafi hai. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Keep it short

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Keep it short
subtitle: Jaise IRCTC ek page padh sake dikhaye
nodes: Short | Link | Fresh
captions: short | link | fresh
pill: ok | focus
step: 1. Short | Short do steps. | focus: 0
step: 2. Link | Link dashboard ka. | focus: 1
step: 3. Fresh | Fresh review karo. | focus: 2
:::

### 3.1 Length

:::steps
title: Length
subtitle: Jaise IRCTC aur Length
nodes: Short | Link | Fresh
captions: short | link | fresh
pill: ok | focus
step: 1. Short | Short do steps. | focus: 0
step: 2. Link | Link dashboard ka. | focus: 1
step: 3. Fresh | Fresh review karo. | focus: 2
:::

Lambi runbook purani ho jaati hai. Har quarter role se ek baar padhwao. Sample mein date nahi hai. Aap apni date lagana, yahan se copy mat karna. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Dashboard ya trace ka link rakho, screenshot nahi. Screenshot purana number chipka deta hai. Link hamesha current data dikhata hai jab tool chale. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 3.2 No secrets

:::steps
title: No secrets
subtitle: Jaise IRCTC aur No secrets
nodes: Host | Token | Role
captions: host | token | role
pill: ok | focus
step: 1. Host | Host placeholder ho. | focus: 0
step: 2. Token | Token file mein nahi. | focus: 1
step: 3. Role | Role kaafi hai. | focus: 2
:::

Production hostname aur token runbook mein mat likho. Woh git mein chale jayenge. Sample mein sirf action names hain. Command tab likho jab woh safe ho aur secret na maange. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar command chahiye to use alag private store mein rakho aur runbook mein naam do. Yahan woh command nahi hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the YAML

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Read the YAML
subtitle: Jaise IRCTC paanch keys dikhaye
nodes: Title | Owner | Next
captions: title | owner | next
pill: ok | focus
step: 1. Title | Title checkout-5xx hai. | focus: 0
step: 2. Owner | Owner role hai. | focus: 1
step: 3. Next | Next rollback hai. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Jaise IRCTC aur Keys
nodes: Title | Owner | Next
captions: title | owner | next
pill: ok | focus
step: 1. Title | Title checkout-5xx hai. | focus: 0
step: 2. Owner | Owner role hai. | focus: 1
step: 3. Next | Next rollback hai. | focus: 2
:::

Paanch keys: title, owner, first_check, next, severity. Example output yahi padhta hai aur kehta hai no secret, no user count. YAML do spaces. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

checkout-5xx lesson title hai. IRCTC ke 5xx ka count nahi. Apna title demo- se shuru karo jab practice karo. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 4.2 Use it

:::steps
title: Use it
subtitle: Jaise IRCTC aur Use it
nodes: Page | Open | Do
captions: page | open | do
pill: ok | focus
step: 1. Page | Page aati hai. | focus: 0
step: 2. Open | Open runbook. | focus: 1
step: 3. Do | Do first check. | focus: 2
:::

Drill mein bina real page ke runbook padho aur first check bolo. Isse pata chalta hai link tutta hai ya nahi. Drill ka time yahan nahi diya. Aap choose karo. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Incident chapter is runbook ko severity ke saath use karega. Abhi file ka shape kaafi hai. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Config
subtitle: Jaise IRCTC config file padhe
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
subtitle: Jaise IRCTC config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh runbook YAML asli shape hai. Koi trace count, outage cost, ya private phone number yahan nahi hai. Yeh site Jaeger ya collector start nahi karti.

```yaml runbook.yml
title: checkout-5xx
owner: checkout-primary
first_check: error_log_for_one_trace
next: rollback_the_last_demo_change
severity: sev2
```

Example output, CI mein nahi chalta:

```output
owner checkout-primary
first check error log
next rollback demo change
no secret and no user count
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise IRCTC ek command chalaye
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
line: A runbook has a first check and one next step. | Runbook mein pehla check aur ek next step hota hai.
line: The owner is a role, not a person's name. | Owner role hai, insaan ka naam nahi.
line: sev2 here is a label, not a user count. | sev2 yahan label hai, user count nahi.
line: Do not put a token in the runbook. | Token runbook mein mat daalo.
line: This is not an IRCTC internal document. | Yeh IRCTC ka internal document nahi hai.
line: If the check does not match, stop. | Agar check match na kare to ruk jao.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. First check then next.** Pehla check trace ya error log hai, taaki andhe rollback se bacho. Next step ek hi rakho. Das steps wali file page pe nahi padhi jaati. Sample do actions tak hai. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Owner is a role.** Agar owner ek insaan ka naam ho to woh chhutti pe ho to runbook marr jaati hai. Role se koi bhi primary update kar sakti hai. Sample checkout-primary rakhta hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Keep it short.** Lambi runbook purani ho jaati hai. Har quarter role se ek baar padhwao. Sample mein date nahi hai. Aap apni date lagana, yahan se copy mat karna. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the YAML.** Paanch keys: title, owner, first_check, next, severity. Example output yahi padhta hai aur kehta hai no secret, no user count. YAML do spaces. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Runbook mein pehli cheez?

:::answer
**Jawab:** Ek check, phir ek next step.

1. Das steps nahi.
2. Check fail ho to ruk jao.
3. Script nahi hai.

**Edges:** Blind rollback mat karo.
:::

2. Owner naam kyun nahi?

:::answer
**Jawab:** Chhutti pe runbook marr jaati hai.

1. Role checkout-primary hai.
2. Git mein rakho.
3. Link alert mein ho.

**Edges:** Wiki chhupi hoti hai.
:::

3. sev2 users ka number hai?

:::answer
**Jawab:** Nahi. Lesson label hai.

1. IRCTC count nahi.
2. Scale aapka ho sakta hai.
3. Routing ke liye hai.

**Edges:** Impact measure alag hai.
:::

4. Rollback database kyun nahi?

:::answer
**Jawab:** Data loss alag hai. Pehle app change.

1. Last demo change likha hai.
2. Artifact wahi ho jo test ho.
3. Warning ke bina data step nahi.

**Edges:** Production tab jab artifact ho.
:::

5. Screenshot kyun nahi?

:::answer
**Jawab:** Purana number chipak jaata hai.

1. Link rakho.
2. Quarter mein padho.
3. Date aap lagao.

**Edges:** Sample mein date nahi.
:::

6. Token runbook mein kyun nahi?

:::answer
**Jawab:** Git mein chala jaayega.

1. Action name kaafi hai.
2. Command private store mein.
3. Hostname bhi nahi.

**Edges:** Drill se link test karo.
:::

## Assignment

Paper pe runbook likho: title demo-slow, owner demo-primary, first_check one trace, next rollback last demo change, severity sev3. Likho ki sev3 lesson label hai aur user count mat likhna. Token mat likhna.

## Q&A

:::qa
Runbook kya hai?
---
Page pe padhne ki chhoti file: pehla check aur ek next step. Owner role hai. Sample IRCTC ka internal doc nahi hai.

Secret aur user count nahi hain.
:::

:::qa
Pehle check kyun?
---
Andha rollback galat change hata sakta hai. Check trace ya log dekhta hai. Agar check match na kare to ruko.

Das steps page pe nahi padhe jaate.
:::

:::qa
sev2 impact kyun nahi?
---
Label routing ke liye hai. Users ka number measure hota hai, yahan nahi hua. IRCTC passenger count nahi hai.

Aapka scale alag ho sakta hai.
:::

:::qa
Owner role kyun?
---
Naam chhutti pe file ko marr deta hai. checkout-primary on-call se milta hai. Git review deta hai.

Wiki page ke waqt nahi milti.
:::

:::qa
Command file mein kyun nahi?
---
Token aur hostname git mein chale jayenge. Action name kaafi hai. Command private store mein ho sakti hai.

Database rollback alag hai aur sample mein nahi.
:::

:::qa
Drill kya check karta hai?
---
Link tutta hai ya nahi, aur first check bol sakte ho ya nahi. Time yahan nahi diya. Real page ki zaroorat nahi drill ke liye.

Screenshot ki jagah link rakho.
:::

