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

Har chhoti event-based call ke liye EC2 instance 24/7 chalu rakhoge to bekaar ka bill banta rahega, aur agar Lambda ka timeout bahut chhota rakhoge to lamba kaam beech mein hi kat jayega. Production mein Lambda function sirf event aane par chalta hai, aur uske IAM role ko sirf logs aur zaroori APIs ki permission di jaati hai. Interviewer aksar handler, timeout, memory-to-CPU scaling, aur IAM role ke baare mein poochta hai.

## Definition

**AWS Lambda** ek serverless compute service hai jo event aane par aapka code chalaati hai, bina aapko koi server provision ya patch kiye. AWS runtime environment manage karta hai, aur aap sirf **handler** likhte ho—woh entry-point function jo event aate hi execute hota hai.

Neeche diye gaye chhote example mein `FunctionName` `demo-order-hook` hai, `Runtime` `nodejs20.x` hai, aur `Handler` `index.handler` hai (yaani `index` file ka `handler` export). `Timeout` (`10` seconds) aur `MemorySize` (`256` MB) seekhne ke liye safe defaults hain, aur `Role` ARN isliye nahi diya gaya kyunki usme aapki account ID hoti hai.

## How it works

### Event aata hai, handler chalta hai

Jab bhi koi trigger fire hota hai—jaise API Gateway HTTP request, SQS queue message, ya S3 event—Lambda aapka handler invoke karta hai. Function configuration ko event payload se alag rakhne ka fayda yeh hai ki ek hi function alag-alag triggers handle kar sakta hai, bas file aur export ka naam `Handler` (`index.handler`) se match hona chahiye. Supported runtimes aur fields aap [Lambda guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) mein dekh sakte ho.

EC2 ki tarah aap Lambda machine par SSH nahi karte, aur AWS purane runtimes ko time ke saath retire karta hai isliye version lifecycle docs mein check karte rehna chahiye. Jab pehli baar naya environment spin up hota hai to **cold start** lagta hai, jise kam rakhne ke liye deployment package chhota rakho.

### Timeout, memory, aur idempotency

`Timeout: 10` ka matlab hai ki ek invocation zyada se zyada 10 seconds chal sakti hai, aur `MemorySize: 256` function ko 256 MB RAM deta hai—Lambda mein memory badhane par CPU power bhi proportionally badhti hai. Yeh numbers sirf starting bounds hain; deploy karne ke baad CloudWatch Logs aapko actual billed duration dikhayega.

Kyunki queues aur async triggers error ke baad ek hi event dobara bhej sakte hain, isliye aapka handler **idempotent** hona chahiye taaki same `orderId` do baar aane par customer se double charge na ho.

### Role field aur secrets

Har Lambda function ko CloudWatch Logs likhne ya kisi aur AWS service ko call karne ke liye ek execution **IAM role** chahiye hota hai. Kyunki role ARN mein account ID hoti hai, isliye sample mein `Role` chhoda gaya hai; apne account mein shuruat mein sirf basic log-writing permission do aur S3 ya database access tabhi jodo jab sach mein zaroorat ho.

`stage=demo` jaise non-sensitive values aap environment variables mein rakh sakte ho, lekin API tokens ya passwords hamesha Secrets Manager ya Parameter Store mein rakho. Agar event mein personal customer data ho to poora event kabhi logs mein print mat karo.

| | Lambda | EC2 |
| --- | --- | --- |
| Kya hai | Event pe function, server aap manage nahi karte | Virtual machine jo aap start karte ho |
| Syntax | Runtime, handler, timeout, memory | AMI, instance type, count |
| Kab use karo | Chhoti call jo event pe aaye | Jab machine pe lambi process chahiye |
| Speed ya memory | Memory size CPU ke saath badalti hai | Type size fixed rehti hai jab tak badlo |
| Common pitfall | Role ARN mein account id chipka dena | Running instance bhool kar bill |

Chhoti event call ke liye Lambda choose karo, kyunki aap server patch nahi karte, aur role ki permission chhoti rakhte ho.

### Paanch fields, teen missing

Sample config mein `FunctionName`, `Runtime`, `Handler`, `Timeout`, aur `MemorySize` diye gaye hain, jabki `Role`, VPC config, aur `Environment` bahar rakhe gaye hain taaki aap pehle event-aur-limits model samajh sako. Real setup mein pehle ek chhota handler likho jo order ID log kare, phir logs-only role aur trigger attach karo, aur Lambda ko VPC mein tabhi daalo jab use kisi private database se connect hona ho.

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

Pehle andaaza lagao ki role output mein hoga ya nahi.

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
Role ARN mein account id hoti hai. Sample use nahi rakhta. Aap apna role banao, phir apna ARN lagao. Shuruat mein sirf logs ki permission kaafi hai. S3 read tab jodo jab object sach mein chahiye. Action star mat do. Sample `Role` field chhodta hai.
:::

2. `index.handler` ka matlab kya hai?

:::answer
`index` file ka naam hai. `handler` us file ka export hai. Config aur code ka naam match karna chahiye, warna invoke pe function nahi milti. Aap naam badal sakte ho, lekin dono jagah ek saath. Yahan koi JS file run nahi hoti. Yeh sirf config ka shape hai.
:::

## Interview Q&A

:::qa
Lambda EC2 se alag kyun hai?
---
Lambda event aane pe function chalata hai. Aap server provision nahi karte, aur SSH nahi karte. AWS runtime deta hai, sample mein nodejs20.x. EC2 ek virtual machine hai jise aap start karte ho aur jo running rehne pe bill banati hai. Chhoti event call ke liye Lambda theek hai. Lambi process ke liye machine chahiye. Role ARN is file mein nahi hai.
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
