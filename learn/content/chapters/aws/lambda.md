---
title: Lambda
slug: lambda
section: aws
code: none
description: "Lambda event pe function chalata hai. Timeout 10 aur memory 256 lesson choices hain. Role ARN nahi hai."
tags: [lambda, aws, serverless, event]
---

## Introduction

Lambda ek function hai jo event aane pe chalta hai. Aap server provision nahi karte. AWS runtime deta hai, aap handler likhte ho. Docs: [Lambda welcome](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html). Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Sample function ka naam demo-order-hook hai, placeholder. Runtime nodejs20.x hai. Handler index.handler hai, yaani file index aur function handler. Timeout 10 second aur MemorySize 256 MB lesson choices hain, measured latency nahi. Role ARN isliye nahi hai kyunki usme account id hoti hai. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

## 1. Event in, result out

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Event in, result out
subtitle: Jaise PhonePe ek event dikhaye
nodes: Event | Handler | Result
captions: event | handler | result
pill: ok | focus
step: 1. Event | Event input hai. | focus: 0
step: 2. Handler | Handler function hai. | focus: 1
step: 3. Result | Result output hai. | focus: 2
:::

### 1.1 Handler

:::steps
title: Handler
subtitle: Jaise PhonePe aur Handler
nodes: Event | Handler | Result
captions: event | handler | result
pill: ok | focus
step: 1. Event | Event input hai. | focus: 0
step: 2. Handler | Handler function hai. | focus: 1
step: 3. Result | Result output hai. | focus: 2
:::

Handler tab chalta hai jab koi event aaye, jaise ek HTTP call ya ek queue message. Sample event ka JSON nahi dikhata, taaki aap function config aur event payload ko alag rakho. Payload baad mein aapki app ka hoga. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

index.handler ek naming convention hai. index file hai, handler export hai. Aap naam badal sakte ho, lekin config aur code ka naam match karna chahiye. Yahan koi JS file run nahi hoti, kyunki yeh chapter code none hai aur AWS start nahi hota. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

### 1.2 No server to patch

:::steps
title: No server to patch
subtitle: Jaise PhonePe aur No server to patch
nodes: Runtime | Patch | Limit
captions: runtime | patch | limit
pill: ok | focus
step: 1. Runtime | Runtime AWS deta hai. | focus: 0
step: 2. Patch | Patch aapka OS kaam nahi. | focus: 1
step: 3. Limit | Limit timeout aur memory hain. | focus: 2
:::

Aap EC2 ki tarah us machine pe SSH nahi karte. Runtime version aap choose karte ho, jaise nodejs20.x. Purana runtime baad mein hat jaata hai, isliye version ko docs se check karte rehna. Sample ek current LTS style naam dikhata hai, koi guarantee ki tarikh nahi. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

Cold start ka matlab pehli call dheemi ho sakti hai jab environment naya bane. Main koi millisecond number nahi de raha, kyunki woh aapke package pe depend karta hai aur yahan measure nahi hua. Size chhota rakho. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 2. Timeout and memory

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Timeout and memory
subtitle: Jaise PhonePe do lesson numbers dikhaye
nodes: Time | Memory | Choice
captions: time | memory | choice
pill: ok | focus
step: 1. Time | Time 10 second hai. | focus: 0
step: 2. Memory | Memory 256 MB hai. | focus: 1
step: 3. Choice | Choice measured nahi. | focus: 2
:::

### 2.1 Ten and 256

:::steps
title: Ten and 256
subtitle: Jaise PhonePe aur Ten and 256
nodes: Time | Memory | Choice
captions: time | memory | choice
pill: ok | focus
step: 1. Time | Time 10 second hai. | focus: 0
step: 2. Memory | Memory 256 MB hai. | focus: 1
step: 3. Choice | Choice measured nahi. | focus: 2
:::

Timeout 10 ka matlab function ko 10 second se zyada nahi milta is sample mein. Lambi job ke liye yeh kam hai. MemorySize 256 MB bhi chhota lesson choice hai. CPU memory ke saath scale hota hai Lambda mein, lekin exact CPU percent yahan nahi likha. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

In numbers ko kisi production latency ka average mat banana. PhonePe ke time nahi hain. Jab aap apni function chalao, logs mein duration dikhega. Us number ko is page pe wapas mat likhna jaise woh course ka fact ho. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

### 2.2 Retries

:::steps
title: Retries
subtitle: Jaise PhonePe aur Retries
nodes: Event | Twice | Idempotent
captions: event | twice | idempotent
pill: ok | focus
step: 1. Event | Event doosri baar aa sakta hai. | focus: 0
step: 2. Twice | Twice chalna possible hai. | focus: 1
step: 3. Idempotent | Idempotent handler safe hai. | focus: 2
:::

Kuch triggers event dubara bhejte hain agar function error de. Handler ko doosri baar safe hona chahiye, jaise same order id pe doosri baar charge na kare. Sample code yeh nahi dikhata, sirf idea hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Idempotent ka matlab same input pe doosri run nuksan na kare. Payment jaisi cheez mein yeh zaroori hai. Yahan koi payment call nahi hai. Demo naam hi rehne do. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 3. The role stays outside

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The role stays outside
subtitle: Jaise PhonePe bina role ARN dikhaye
nodes: Role | ARN | Later
captions: role | arn | later
pill: ok | focus
step: 1. Role | Role permission deta hai. | focus: 0
step: 2. ARN | ARN account id rakhta hai. | focus: 1
step: 3. Later | Later aap apna role lagate ho. | focus: 2
:::

### 3.1 Why no Role

:::steps
title: Why no Role
subtitle: Jaise PhonePe aur Why no Role
nodes: Role | ARN | Later
captions: role | arn | later
pill: ok | focus
step: 1. Role | Role permission deta hai. | focus: 0
step: 2. ARN | ARN account id rakhta hai. | focus: 1
step: 3. Later | Later aap apna role lagate ho. | focus: 2
:::

Lambda ko ek IAM role chahiye hota hai taaki woh logs likh sake ya kisi aur API ko call kare. Role ARN mein account id hoti hai. Sample Role field chhodta hai. Aap role banao, phir apna ARN lagao, yahan se copy nahi. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

Role ko least privilege do. Sirf logs ke liye basic execution kaafi hai jab tak function aur kuch na kare. S3 read tab jodo jab sach mein object chahiye. Action star mat do. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 3.2 Env and secrets

:::steps
title: Env and secrets
subtitle: Jaise PhonePe aur Env and secrets
nodes: Env | Secret | Store
captions: env | secret | store
pill: ok | focus
step: 1. Env | Env config hai. | focus: 0
step: 2. Secret | Secret value nahi. | focus: 1
step: 3. Store | Store bahar rehta hai. | focus: 2
:::

Environment variables mein stage=demo jaisa non-secret rakh sakte ho. Token ki value mat rakhna. Sample JSON mein Environment block hai hi nahi, taaki koi placeholder secret bhi na dikhe. Secret manager ya parameter store use karo. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

Logs mein event poora print mat karna agar usme personal data ho. Demo event mein fake id rakho. Real customer id se practice mat karna. Yeh page koi event bhejti nahi. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 4. Read the JSON

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Read the JSON
subtitle: Jaise PhonePe function config dikhaye
nodes: Name | Runtime | Limit
captions: name | runtime | limit
pill: ok | focus
step: 1. Name | Name placeholder hai. | focus: 0
step: 2. Runtime | Runtime node hai. | focus: 1
step: 3. Limit | Limit time aur memory hain. | focus: 2
:::

### 4.1 Five fields

:::steps
title: Five fields
subtitle: Jaise PhonePe aur Five fields
nodes: Name | Runtime | Limit
captions: name | runtime | limit
pill: ok | focus
step: 1. Name | Name placeholder hai. | focus: 0
step: 2. Runtime | Runtime node hai. | focus: 1
step: 3. Limit | Limit time aur memory hain. | focus: 2
:::

Fields: FunctionName, Runtime, Handler, Timeout, MemorySize. Role nahi, VPC config nahi, environment nahi. Itna isliye chhota hai taaki aap function ko event plus limits samjho. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Example output shape accepted kehta hai, role absent, numbers are lesson choices. Koi request id nahi, kyunki request id invoke ke waqt banti hai. Main use invent nahi karta. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 4.2 What you add

:::steps
title: What you add
subtitle: Jaise PhonePe aur What you add
nodes: Code | Role | Event
captions: code | role | event
pill: ok | focus
step: 1. Code | Code aap likhte ho. | focus: 0
step: 2. Role | Role aap lagate ho. | focus: 1
step: 3. Event | Event trigger baad mein. | focus: 2
:::

Pehle chhota handler likho jo event ka order id print kare, secret nahi. Phir role lagao jisme sirf logs hon. Phir trigger. VPC ke andar lambda tab daalna jab use private database chahiye, pehle din nahi. VPC config yahan nahi hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

Company box PhonePe ka homepage hai. Unka function count, memory, ya latency yahan nahi hai. Sirf idea hai ki ek payments system event pe chhota function chala sakta hai. Private ARN mat banana. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

## 5. Commands aur config

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Config
subtitle: Jaise PhonePe config file padhe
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
subtitle: Jaise PhonePe config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh Lambda function config asli request ka shape hai. Bucket name ho to woh placeholder hai, koi bana hua bucket nahi. Account id jaan boojh kar gayab hai. Neeche ka output example hai, kyunki yeh site AWS start nahi karti.

```json lambda.json
{
  "FunctionName": "demo-order-hook",
  "Runtime": "nodejs20.x",
  "Handler": "index.handler",
  "Timeout": 10,
  "MemorySize": 256
}
```

Example output, CI mein nahi chalta:

```output
shape accepted
function demo-order-hook
role absent
timeout 10 and memory 256 are lesson choices
no account id
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise PhonePe ek command chalaye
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
line: Lambda runs a function when an event arrives. | Lambda event aane pe function chalata hai.
line: I do not patch a server for this function. | Is function ke liye main server patch nahi karta.
line: Timeout 10 and memory 256 are lesson choices. | Timeout 10 aur memory 256 lesson choices hain.
line: The role ARN is omitted because it contains an account id. | Role ARN isliye nahi hai kyunki usme account id hoti hai.
line: A second delivery of the same event should be safe. | Same event doosri baar safe hona chahiye.
line: This page did not invoke a function. | Is page ne function invoke nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Event in, result out.** Handler tab chalta hai jab koi event aaye, jaise ek HTTP call ya ek queue message. Sample event ka JSON nahi dikhata, taaki aap function config aur event payload ko alag rakho. Payload baad mein aapki app ka hoga. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.
- **2. Timeout and memory.** Timeout 10 ka matlab function ko 10 second se zyada nahi milta is sample mein. Lambi job ke liye yeh kam hai. MemorySize 256 MB bhi chhota lesson choice hai. CPU memory ke saath scale hota hai Lambda mein, lekin exact CPU percent yahan nahi likha. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.
- **3. The role stays outside.** Lambda ko ek IAM role chahiye hota hai taaki woh logs likh sake ya kisi aur API ko call kare. Role ARN mein account id hoti hai. Sample Role field chhodta hai. Aap role banao, phir apna ARN lagao, yahan se copy nahi. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.
- **4. Read the JSON.** Fields: FunctionName, Runtime, Handler, Timeout, MemorySize. Role nahi, VPC config nahi, environment nahi. Itna isliye chhota hai taaki aap function ko event plus limits samjho. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Lambda ko EC2 se kaise alag karoge?

:::answer
**Jawab:** Lambda event pe chalta hai. Aap server patch nahi karte.

1. Runtime aap choose karte ho.
2. Handler code hai.
3. SSH nahi karte.

**Edges:** Yahan koi function invoke nahi hoti.
:::

2. index.handler ka matlab kya hai?

:::answer
**Jawab:** File index, function handler.

1. Naam code se match hona chahiye.
2. Yeh URL nahi hai.
3. JS yahan run nahi hoti.

**Edges:** Event payload alag hai.
:::

3. 10 aur 256 kya hain?

:::answer
**Jawab:** Timeout seconds aur memory MB, lesson choices.

1. Measured latency nahi.
2. PhonePe ke numbers nahi.
3. Apni duration log se aayegi.

**Edges:** CPU percent yahan nahi likha.
:::

4. Role ARN kyun nahi hai?

:::answer
**Jawab:** ARN mein account id hoti hai.

1. Apna role baad mein lagao.
2. Least privilege rakho.
3. Access key mat chipkao.

**Edges:** Sample Role field omit karta hai.
:::

5. Idempotent handler kyun sochte hain?

:::answer
**Jawab:** Event doosri baar aa sakta hai.

1. Same order do baar charge mat karo.
2. Sample code yeh nahi dikhata.
3. Koi payment call nahi hai.

**Edges:** Demo id fake rakhna.
:::

6. Environment block sample mein kyun nahi?

:::answer
**Jawab:** Taaki secret value dikhe hi nahi.

1. stage=demo non-secret ho sakta hai.
2. Token store mein rakho.
3. Event mein real customer id mat daalo.

**Edges:** Yeh page event bhejti nahi.
:::

## Assignment

Paper pe Lambda config likho: naam my-demo-hook, runtime nodejs20.x, handler index.handler, timeout 10, memory 256. Role ARN mat likho. Neeche likho ki 10 aur 256 lesson choices hain, cold start ka millisecond invent nahi karna, aur secret env mein nahi rakhna. Account id mat likhna.

## Q&A

:::qa
Lambda ki definition kya hai?
---
Ek function jo event aane pe chalta hai, bina us server ke jise aap khud patch karo. Runtime AWS deta hai, handler aap likhte ho.

Sample config hai, invoke nahi. Role ARN nahi hai kyunki usme account id hoti hai.
:::

:::qa
Timeout aur memory ko metric kyun nahi maante?
---
10 second aur 256 MB lesson choices hain. Koi duration measure nahi hui. PhonePe ka latency number nahi hai.

Jab aap chalaoge, log duration dikhayega. Us number ko course fact mat bana dena.
:::

:::qa
Cold start ka number kyun nahi diya?
---
Kyunki woh package pe depend karta hai aur yahan measure nahi hua. Idea sirf itna hai ki pehli call dheemi ho sakti hai. Package chhota rakho.

Millisecond invent karna jhoot hota. Apni function ke logs dekho.
:::

:::qa
Role ko chhota kyun rakhte hain?
---
Least privilege. Logs ke liye basic execution kaafi hai jab tak aur API na chahiye. Action star mat do. ARN apna lagao, sample se nahi.

Environment mein token mat rakho. Secret store use karo. Sample mein Environment block nahi hai.
:::

:::qa
Event do baar aaye to kya sochna?
---
Handler idempotent hona chahiye. Same order id pe doosri baar charge nahi hona chahiye. Kuch triggers retry karte hain.

Sample code yeh implement nahi karta. Koi payment API call yahan nahi hai. Demo id fake rakhna.
:::

:::qa
VPC config Lambda pe pehle din kyun nahi?
---
VPC tab chahiye jab function ko private database chahiye. Pehle din se VPC slow aur complex ho sakta hai. Sample use chhodta hai.

Pehle handler, phir role, phir trigger. Ids invent mat karo.
:::

