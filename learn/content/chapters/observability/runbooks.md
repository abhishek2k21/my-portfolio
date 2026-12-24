---
title: Runbooks
slug: runbooks
section: observability
code: none
description: "Runbook pehla check aur next step hai. Owner role hai, insaan ka naam nahi."
tags: [runbook, incident, rollback, on-call]
---

## Introduction

Runbook woh chhoti guide hoti hai jise on-call engineer page aate hi kholta hai, aur ismein ek clear first check aur ek next step hota hai. Hamare sample mein `first_check` ek trace ka error log dekhna hai aur `next` last demo change ko rollback karna hai. Yeh IRCTC ka koi internal runbook nahi hai, aur yahan Jaeger ya collector start nahi hota.

`owner` field mein kisi insaan ke naam ke bajaye `checkout-primary` role rakha gaya hai (jo on-call chapter se match karta hai), aur `severity: sev2` sirf ek lesson label hai, koi measured impact nahi. Is file mein koi secret, password, ya production host nahi hai.

## 1. First check then next

### 1.1 Order

Pehla check trace ya error log par rakhne se aap bina soche-samjhe blind rollback karne se bachte ho, aur sirf ek next step rakhne se responder raat ko 3 baje bhi turant kaam kar pata hai—das steps ki lambi file page ke waqt koi nahi padhta.

Agar pehle check mein kuch aur hi dikhe to next step mat chalao; wahin ruk jao aur incident lead ko batao. Runbook ek guide hai, blind automation script nahi.

### 1.2 Rollback

Rollback ka matlab hai aakhiri known-good change par wapas jaana, aur sample mein `rollback_the_last_demo_change` isliye likha hai taaki koi ise asli release na samjhe. Production mein hamesha usi artifact par rollback karo jo tests pass kar chuka ho.

Database migration rollbacks kaafi risky hote hain isliye sample mein unhe chhod diya gaya hai; pehle app change rollback seekho aur kabhi bhi data-loss wala step bina warning ke runbook mein mat likho.

## 2. Owner is a role

### 2.1 Role

Agar runbook ka owner kisi ek insaan ka naam ho, to uske chhutti par jaane par runbook update hona band ho jati hai. `checkout-primary` jaisa role rakhne se koi bhi current primary use maintain kar sakta hai.

Runbook ko Git mein rakho taaki har change ka review ho sake, aur uska link seedha alert message mein daalo taaki page aane par kisi wiki mein na dhoondhna pade. Runbooks ya spans mein kabhi secrets, phone numbers, ya customer data mat daalna.

### 2.2 Severity label

Is lesson mein `sev2` ka matlab hai ki users ko dikkat ho rahi hai lekin poori site down nahi hai, halanki aapki team ka scale alag ho sakta hai. Sample mein user counts nahi hain kyunki yeh label sirf routing ke liye hai.

Apni severity ko IRCTC ke passenger count jaisi kisi aur company ke data se mat jodo; use hamesha apne service impact par rakho.

## 3. Keep it short

### 3.1 Length

Lambi runbooks jaldi purani aur bekaar ho jati hain, isliye owning role ko har quarter ek baar runbook review karni chahiye. Sample mein koi date nahi hai—jab aap apni runbook banayein tab apni date daalein.

Runbook mein static screenshots ke bajaye live dashboards ya trace search ka link lagao, kyunki screenshots purane numbers chipka dete hain.

### 3.2 No secrets

Git mein rakhi runbook mein kabhi production hostnames, API tokens, ya passwords mat likho. Yahan sirf safe action names rakho, aur agar koi sensitive command zaroori ho to use ek secure vault mein rakh kar runbook mein sirf uska naam likho.

## 4. Read the YAML

### 4.1 Keys

YAML mein do spaces ki indentation aur paanch keys hain: `title`, `owner`, `first_check`, `next`, aur `severity`, jise example output confirm karta hai aur batata hai ki yahan koi secret ya user count nahi hai.

Yahan `checkout-5xx` sirf ek lesson title hai, IRCTC ke 5xx responses ka count nahi; practice karte waqt apna title `demo-` se shuru karo.

### 4.2 Use it

Drill ke dauran bina kisi real page ke runbook padh kar pehla check verify karo—isse broken dashboard links pehle hi pakad mein aa jaate hain.

Aage incident-response chapter is runbook pattern ko severity ke saath jodta hai, lekin abhi ke liye is YAML ka structure samajhna kaafi hai.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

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
- **2. Owner is a role.** Agar owner ek insaan ka naam ho to woh chhutti pe ho to runbook marr jaati hai. Role se koi bhi primary update kar sakti hai. Sample checkout-primary rakhta hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya.
- **3. Keep it short.** Lambi runbook purani ho jaati hai. Har quarter role se ek baar padhwao. Sample mein date nahi hai. Aap apni date lagana, yahan se copy mat karna.
- **4. Read the YAML.** Paanch keys: title, owner, first_check, next, severity. Example output yahi padhta hai aur kehta hai no secret, no user count. YAML do spaces. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya.
- **5. Edge.** Production tab jab artifact ho.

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

