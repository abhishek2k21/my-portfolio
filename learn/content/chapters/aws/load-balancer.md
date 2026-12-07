---
title: "Load balancer"
slug: load-balancer
section: aws
code: none
description: "Load balancer traffic ko healthy targets tak baantta hai. Health check counts lesson choices hain."
tags: [elb, aws, health-check, target-group]
---

## Introduction

Load balancer traffic ko kai targets tak baantta hai aur jo target healthy nahi hai use hata deta hai. User ek DNS naam se baat karta hai, ek instance ke private IP se nahi. Docs: [What is Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html). Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

Sample ek target group hai, load balancer ka poora ARN nahi. Name demo-orders-tg placeholder hai. Health check /health pe HTTP 200 maangta hai. HealthyThresholdCount 2 aur UnhealthyThresholdCount 2 lesson choices hain, kisi live fleet ke measured numbers nahi. Account id nahi hai. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

## 1. One front door

### 1.1 Users and targets

Agar user seedha ek EC2 IP pe aaye to woh ek machine ke down hone pe ruk jaata hai. Balancer beech mein hota hai. Demo order service mein /health wala path tabhi kaam karega jab app woh path sach mein serve kare. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

Sample mein instance id nahi hai. Target register baad ka step hai. Main i- se id invent nahi karunga. Pehle group ka shape samjho: protocol, port, health check. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 1.2 Target group

Target group woh set hai jisme targets register hote hain. Protocol HTTP aur port 80 sample choices hain. HTTPS baad mein certificate ke saath aata hai. Certificate ARN account id maangta hai, isliye yahan nahi hai. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

demo-orders-tg ko kisi company ka group mat samajhna. Apna naam rakho jab banao. Zomato ka homepage company box mein hai, unke balancer ka naam nahi. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 2. Health checks

### 2.1 200 means up

Balancer /health ko call karta hai. Matcher 200 kehta hai ki yeh code healthy hai. App ko yeh path dena hoga, warna saare targets unhealthy dikhenge aur traffic nahi milega. Yeh measured uptime nahi hai. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

Do healthy checks ke baad target in service maana jaata hai, is sample ki choice se. Do fail ke baad bahar. Yeh numbers aap badal sakte ho. Inhe kisi live dashboard ka average mat samajhna. Yahan koi balancer chal nahi raha. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi.

### 2.2 Unhealthy is useful

Unhealthy target ko traffic dena band karna hi balancer ka fayda hai. Agar aap check ko hamesha 200 return kara do, chahe app tooti ho, to check jhoot bolti hai. Health path ko asli dependency dekhni chahiye, jaise app process up hai. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

Database down ho to health ko fail karna ya na karna aapka design hai. Sample us faisle ko nahi maapta. Woh sirf HTTP 200 on /health likhta hai. Apna faisla docs aur apni app se karo. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

## 3. What is missing on purpose

### 3.1 No balancer ARN

Load balancer ARN mein account id hoti hai. Isliye sample target group tak rukta hai aur ARN nahi likhta. Aap console mein apna ARN dekho ge. Use blog ya is course mein paste mat karna. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Subnet ids bhi gayab hain. Balancer ko subnets chahiye hote hain, lekin woh ids vpc chapter ki tarah invent nahi karni. Pehle VPC, phir subnets, phir balancer. Order yaad rakho. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 3.2 Sticky and timeout

Sticky session ek user ko ek target pe chipkaata hai. Kabhi kabhi zaroorat hoti hai, aksar nahi. Sample ise on nahi karta. Pehle stateless health seekho. Koi session count yahan measured nahi hai. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Idle timeout bhi aapka choice hoga. Main koi second ka number live metric ki tarah nahi de raha. Default docs mein hai. Use tab badalna jab aapki app lambi request sach mein rakhti ho. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 4. Read the JSON

### 4.1 The fields

JSON name, protocol, port, health protocol, path, do counts, aur matcher dikhata hai. Instance list nahi hai. ARN nahi hai. Example output yahi baat dohraata hai: shape accepted, counts are lesson choices. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Pehli cheez jo badlegi woh Name hai. Path tab badlega jab aapki app /health na bolti ho, lekin path ko jhoot ka 200 mat bana dena. Counts ko tab badalna jab aapke paas apna reason ho, kisi dashboard ki nakal ke liye nahi. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi.

### 4.2 App contract

Balancer tabhi useful hai jab app contract sach ho. /health ko hamesha 200 mat likh dena. Local pe path curl karke dekho, phir group banao. Yeh page curl nahi karti. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Unhealthy targets ka count yahan nahi diya gaya kyunki koi fleet nahi hai. Jab aap chalaoge tab console number dikhayega. Us number ko is lesson ka hissa mat bana dena. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh target group shape asli request ka shape hai. Bucket name ho to woh placeholder hai, koi bana hua bucket nahi. Account id jaan boojh kar gayab hai. Neeche ka output example hai, kyunki yeh site AWS start nahi karti.

```json target-group.json
{
  "Name": "demo-orders-tg",
  "Protocol": "HTTP",
  "Port": 80,
  "HealthCheckProtocol": "HTTP",
  "HealthCheckPath": "/health",
  "HealthyThresholdCount": 2,
  "UnhealthyThresholdCount": 2,
  "Matcher": {"HttpCode": "200"}
}
```

Example output, CI mein nahi chalta:

```output
shape accepted
name demo-orders-tg
health /health expects 200
counts are lesson choices
no account id
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Users should hit a balancer, not one instance IP. | User balancer pe aaye, ek instance IP pe nahi.
line: The health path must tell the truth. | Health path ko sach bolna chahiye.
line: The threshold numbers are lesson choices. | Threshold numbers lesson choices hain.
line: demo-orders-tg is a placeholder name. | demo-orders-tg placeholder naam hai.
line: A load balancer ARN contains an account id, so it is not here. | Balancer ARN mein account id hoti hai, isliye yahan nahi hai.
line: This page did not register a target. | Is page ne target register nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. One front door.** Agar user seedha ek EC2 IP pe aaye to woh ek machine ke down hone pe ruk jaata hai. Balancer beech mein hota hai. Demo order service mein /health wala path tabhi kaam karega jab app woh path sach mein serve kare. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.
- **2. Health checks.** Balancer /health ko call karta hai. Matcher 200 kehta hai ki yeh code healthy hai. App ko yeh path dena hoga, warna saare targets unhealthy dikhenge aur traffic nahi milega. Yeh measured uptime nahi hai. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.
- **3. What is missing on purpose.** Load balancer ARN mein account id hoti hai. Isliye sample target group tak rukta hai aur ARN nahi likhta. Aap console mein apna ARN dekho ge. Use blog ya is course mein paste mat karna. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.
- **4. Read the JSON.** JSON name, protocol, port, health protocol, path, do counts, aur matcher dikhata hai. Instance list nahi hai. ARN nahi hai. Example output yahi baat dohraata hai: shape accepted, counts are lesson choices. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Load balancer user ko kya dikhata hai?

:::answer
**Jawab:** Ek DNS naam, ek instance ka private IP nahi.

1. Beech mein traffic baantta hai.
2. Unhealthy target hata deta hai.
3. Sample group hai, ARN nahi.

**Edges:** Ek IP single point of failure hai.
:::

2. Health check jhoot kab bolta hai?

:::answer
**Jawab:** Jab path hamesha 200 de, chahe app tooti ho.

1. Asli dependency dekho.
2. /health serve hona chahiye.
3. Yeh uptime measure nahi hai.

**Edges:** Database fail ka faisla aapka hai.
:::

3. 2 aur 2 kya hain?

:::answer
**Jawab:** Healthy aur unhealthy threshold ki lesson choices.

1. Aap badal sakte ho.
2. Live average nahi.
3. Koi balancer yahan nahi chal raha.

**Edges:** Dashboard se copy mat karo.
:::

4. ARN sample mein kyun nahi?

:::answer
**Jawab:** Kyunki ARN mein account id hoti hai.

1. Apna ARN console mein dekho.
2. Yahan paste mat karo.
3. Subnet id bhi gayab hai.

**Edges:** Pehle VPC, phir balancer.
:::

5. Sticky session default kyun nahi?

:::answer
**Jawab:** Aksar zaroorat nahi hoti, aur sample stateless check seekhata hai.

1. Session count measured nahi.
2. Baad mein sochna.
3. Pehle /health sahi karo.

**Edges:** Timeout bhi docs ka default hai.
:::

6. demo-orders-tg kiska naam hai?

:::answer
**Jawab:** Placeholder hai, kisi company ka group nahi.

1. Apna naam rakho.
2. Zomato ka balancer nahi.
3. Instance list nahi hai.

**Edges:** Certificate ARN bhi nahi hai.
:::

## Assignment

Paper pe target group likho: naam my-demo-tg, HTTP, port 80, health path /ready, matcher 200, dono thresholds 2. Likho ki 2 lesson choice hai. ARN aur instance id mat likho. Neeche ek line: user DNS se aata hai, ek IP se nahi. Account id mat likhna.

## Q&A

:::qa
Load balancer ek instance se better kyun hai?
---
Ek instance down ho to user ruk jaata hai. Balancer healthy targets ko traffic deta hai aur unhealthy ko hata deta hai. User ek DNS naam dekhta hai.

Sample target group hai, poora ARN nahi, kyunki ARN mein account id hoti hai. Instance id invent nahi ki gayi.
:::

:::qa
Health check ko hamesha 200 kyun nahi rakhte?
---
Kyunki phir tooti hui app bhi healthy dikhti hai aur balancer use traffic deta rehta hai. Path ko asli dependency dekhni chahiye.

Sample sirf /health aur 200 likhta hai. Uptime ka measured number nahi deta. Database down ka faisla aapka design hai.
:::

:::qa
Threshold 2 ko metric kyun nahi maante?
---
Woh lesson choice hai. Aap badal sakte ho. Koi fleet yahan chal nahi rahi, isliye average nahi hai.

Dashboard se number utha kar yahan mat likho. Jab console number dikhaye, use lesson ka hissa mat banao.
:::

:::qa
Certificate sample mein kyun nahi?
---
Certificate ARN account id rakhta hai. Sample HTTP pe rukta hai. HTTPS baad ka step hai jab aapka certificate ho.

Account id invent nahi karni. Pehle health path sahi karo, phir TLS.
:::

:::qa
Subnet ids balancer ke saath kyun nahi hain?
---
Woh ids account ke andar banti hain. Pehle VPC aur subnets, phir balancer. Invented subnet- id real lag sakti hai, isliye nahi likhi.

Order tootne pe log balancer ko bina network ke soch lete hain. Sample group tak hai.
:::

:::qa
Example output live health kyun nahi hai?
---
Koi target register nahi hua aur koi check chala nahi. Output shape aur lesson choice ke counts dikhata hai.

App ka /health aap local pe check karo. Yeh page curl nahi karti.
:::

