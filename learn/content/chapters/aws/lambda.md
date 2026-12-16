---
title: "Lambda"
slug: lambda
section: aws
description: "Lambda event pe function chalata hai. Timeout 10 aur memory 256 lesson choices hain. Role ARN nahi hai."
tags: ["lambda", "aws", "serverless"]
code: none
template: concept
---

## Why it matters

Har chhoti call ke liye EC2 chalu rakhoge to bill chalta rehta hai, chahe event na aaye. Timeout chhota ho to lambi call beech mein kat jaati hai. Asli job mein function event pe chalti hai, aur role ki permission sirf logs tak hoti hai jab tak aur kaam na ho. Interviewer handler, timeout, aur role poochta hai. Yeh chapter woh function sikhata hai. Yeh page AWS call nahi karti.

## Definition

Lambda ek function hai jo event aane pe chalta hai. English mein isse serverless function kehte hain, kyunki aap server provision nahi karte. AWS runtime deta hai. Aap handler likhte ho. Handler woh code hai jo event aate hi chalta hai.

Chhota example ka naam `demo-order-hook` placeholder hai. Runtime `nodejs20.x` hai. Handler `index.handler` hai, yaani file `index` aur function `handler`. Timeout `10` second aur memory `256` MB lesson choices hain, measured latency nahi. Role ARN is file mein nahi hai, kyunki usme account id hoti hai.

## How it works

### Event aata hai, handler chalta hai

Handler tab chalta hai jab koi event aaye, jaise ek HTTP call ya ek queue message. Sample event ka JSON nahi dikhata, taaki function config aur event payload alag rahein. Payload baad mein aapki app ka hoga. `index.handler` ek naming habit hai. `index` file hai, `handler` export hai. Aap naam badal sakte ho, lekin config aur code ka naam match karna chahiye. Yahan koi JS file run nahi hoti, kyunki yeh chapter AWS start nahi karta. Docs [Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) pe field naam check karo.

Aap EC2 ki tarah us machine pe SSH nahi karte. Runtime version aap choose karte ho, jaise `nodejs20.x`. Purana runtime baad mein hat jaata hai, isliye version docs se check karte rehna. Sample ek runtime naam dikhata hai, koi guarantee ki tarikh nahi. Cold start ka matlab pehli call dheemi ho sakti hai jab environment naya bane. Main koi millisecond number nahi de raha, kyunki woh package pe depend karta hai aur yahan measure nahi hua. Package chhota rakho.

### Timeout aur memory lesson choices hain

Timeout `10` ka matlab function ko `10` second se zyada nahi milta is sample mein. Lambi job ke liye yeh kam hai. `MemorySize` `256` MB bhi chhota lesson choice hai. Lambda mein CPU memory ke saath badalta hai, lekin exact CPU percent yahan nahi likha. In numbers ko kisi production latency ka average mat banana. Jab apni function chalao, logs mein duration dikhega. Us number ko is page pe wapas mat likhna jaise woh course ka fact ho.

Kuch triggers event dubara bhejte hain agar function error de. Handler ko doosri baar safe hona chahiye. Same order id pe doosri baar charge na ho. Is idea ko idempotent kehte hain: same input doosri run pe nuksan na kare. Sample code yeh nahi dikhata, sirf idea hai. Yahan koi payment call nahi hai. Demo naam hi rehne do.

### Role field gayab hai

Lambda ko ek IAM role chahiye hota hai taaki woh logs likh sake ya kisi aur API ko call kare. Role ARN mein account id hoti hai. Sample `Role` field chhodta hai. Aap role banao, phir apna ARN lagao, yahan se copy nahi. Role ko least privilege do. Sirf logs ke liye basic execution kaafi hai jab tak function aur kuch na kare. S3 read tab jodo jab sach mein object chahiye. Action star mat do.

Environment variables mein `stage=demo` jaisa non-secret rakh sakte ho. Token ki value mat rakhna. Sample JSON mein `Environment` block hai hi nahi, taaki koi placeholder secret bhi na dikhe. Secret manager ya parameter store use karo. Logs mein event poora print mat karna agar usme personal data ho. Demo event mein fake id rakho. Real customer id se practice mat karna. Yeh page koi event bhejti nahi.

| | Lambda | EC2 |
| --- | --- | --- |
| Kya hai | Event pe function, server aap manage nahi karte | Virtual machine jo aap start karte ho |
| Syntax | Runtime, handler, timeout, memory | AMI, instance type, count |
| Kab use karo | Chhoti call jo event pe aaye | Jab machine pe lambi process chahiye |
| Speed ya memory | Memory size CPU ke saath badalti hai | Type size fixed rehti hai jab tak badlo |
| Common pitfall | Role ARN mein account id chipka dena | Running instance bhool kar bill |

Chhoti event call ke liye Lambda choose karo, kyunki aap server patch nahi karte, aur role ki permission chhoti rakhte ho.

### Paanch fields, teen missing

Fields hain: `FunctionName`, `Runtime`, `Handler`, `Timeout`, `MemorySize`. Role nahi, VPC config nahi, environment nahi. Itna chhota isliye hai taaki aap function ko event plus limits samjho. Example output `role absent` kehta hai aur numbers ko lesson choices kehta hai. Koi request id nahi, kyunki request id invoke ke waqt banti hai. Main use invent nahi karta.

Pehle chhota handler likho jo event ka order id log kare, secret nahi. Phir role lagao jisme sirf logs hon. Phir trigger. VPC ke andar lambda tab daalna jab use private database chahiye, pehle din nahi. VPC config yahan nahi hai. Account id is file mein nahi hai. Package chhota rakho, kyunki pehli call naye environment pe dheemi ho sakti hai. Millisecond yahan measure nahi hua.

## Example

Neeche ki config function ka naam, runtime, handler, aur do limits dikhati hai. Role absent hai. Account id gayab hai.

```json lambda.json
{
  "FunctionName": "demo-order-hook",
  "Runtime": "nodejs20.x",
  "Handler": "index.handler",
  "Timeout": 10,
  "MemorySize": 256
}
```

Pehle andaaza lagao ki role output mein hoga ya nahi. Neeche ka text example output hai, live server nahi.

```output
shape accepted
function demo-order-hook
role absent
timeout 10 and memory 256 are lesson choices
no account id
```

Output naam dikhata hai. Role absent hai. Timeout aur memory lesson choices hain. Account id nahi hai. Yeh site ne function invoke nahi kiya.

Khud try karo. Same order id doosri baar kyun charge nahi karni chahiye?

:::answer
Kuch triggers event dubara bhejte hain jab function error de. Doosri run same input pe nuksan na kare. Is idea ko idempotent kehte hain. Sample code yeh nahi dikhata. Yahan koi payment call nahi hai. Demo naam hi rehne do.
:::

## Common mistakes

- Timeout `10` aur memory `256` ko production latency ka average samajhna. Yeh lesson choices hain.
- Role ARN invent kar dena. Usme account id hoti hai, isliye field absent hai.
- Token ki value environment variable mein rakh dena. Sample mein `Environment` block hai hi nahi.
- Handler ka naam code se alag rakh dena. `index.handler` file aur export dono se match kare.
- Event log mein poora personal data print kar dena. Demo event mein fake id rakho.

## Summary

- **Event.** Function tab chalti hai jab event aaye. Aap server provision nahi karte.
- **Handler.** `index.handler` file `index` aur export `handler` hai. Naam match karna chahiye.
- **Limits.** Timeout `10` aur memory `256` lesson choices hain, measured latency nahi.
- **Role.** ARN is file mein nahi hai. Permission sirf logs tak rakho jab tak aur kaam na ho.
- **Retry.** Same input doosri baar nuksan na kare. Secret env mein mat rakho.

Agle course Agile, Scrum and Jira mein aap team ka kaam aur ticket ka flow padhoge.

## Practice

1. Role ARN sample mein kyun nahi hai?

:::answer
Role ARN mein account id hoti hai. Main use invent nahi karta. Aap apna role banao, phir apna ARN lagao. Shuruat mein sirf logs ki permission kaafi hai. S3 read tab jodo jab object sach mein chahiye. Action star mat do. Sample `Role` field chhodta hai.
:::

2. `index.handler` ka matlab kya hai?

:::answer
`index` file ka naam hai. `handler` us file ka export hai. Config aur code ka naam match karna chahiye, warna invoke pe function nahi milti. Aap naam badal sakte ho, lekin dono jagah ek saath. Yahan koi JS file run nahi hoti. Yeh sirf config ka shape hai.
:::

## Interview Q&A

:::qa
Lambda EC2 se alag kyun hai?
---
Lambda event aane pe function chalata hai. Main server provision nahi karta, aur SSH nahi karta. AWS runtime deta hai, sample mein nodejs20.x. EC2 ek virtual machine hai jise main start karta hoon aur jo running rehne pe bill banati hai. Chhoti event call ke liye Lambda theek hai. Lambi process ke liye machine chahiye. Role ARN is file mein nahi hai.
:::

:::qa
Timeout 10 aur memory 256 kya kehte hain?
---
Timeout 10 second is sample ki limit hai. Lambi job ke liye yeh kam ho sakta hai. MemorySize 256 MB bhi lesson choice hai, measured latency nahi. Lambda mein CPU memory ke saath badalta hai, lekin exact CPU percent yahan nahi likha. Apni run ke logs mein duration aayega. Us number ko course ka fact mat bana dena. Cold start ka millisecond bhi yahan measure nahi hua.
:::

:::qa
Retry pe handler safe kyun hona chahiye?
---
Kuch triggers event dubara bhejte hain agar function error de. Same order id pe doosri baar charge nuksan karta hai. Is idea ko idempotent kehte hain: same input doosri run pe nuksan na kare. Sample code yeh nahi dikhata. Yahan koi payment call nahi hai. Demo event mein fake id rakho, real customer id se practice mat karna.
:::

:::qa
Environment mein token kyun nahi rakhte?
---
Token secret hai. Sample JSON mein Environment block hai hi nahi, taaki placeholder secret bhi na dikhe. stage=demo jaisa non-secret rakh sakte ho. Value secret manager ya parameter store se aani chahiye. Logs mein poora event mat print karna agar usme personal data ho. Role ko sirf logs ki permission do jab tak function aur kuch na kare.
:::
