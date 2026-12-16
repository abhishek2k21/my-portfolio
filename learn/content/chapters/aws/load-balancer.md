---
title: "Load balancer"
slug: load-balancer
section: aws
description: "Load balancer traffic healthy targets tak bhejta hai. /health pe 200 chahiye. Counts lesson choices hain."
tags: ["elb", "aws", "health-check"]
code: none
template: concept
---

## Why it matters

User seedha ek instance IP pe aaye to woh ek machine ke down hone pe ruk jaata hai. Health path hamesha 200 de de to tooti app bhi healthy dikhti hai. Asli job mein users ek balancer ke DNS se baat karte hain, aur `/health` sach bolta hai. Interviewer target group, health check, aur threshold poochta hai. Yeh chapter woh front door sikhata hai. Yeh page AWS call nahi karti.

## Definition

Load balancer traffic ko kai targets tak bhejta hai aur jo target healthy nahi hai use hata deta hai. English mein isse load balancer kehte hain. User ek DNS naam se baat karta hai, ek instance ke private IP se nahi. Target group woh set hai jisme targets register hote hain.

Chhota example ka naam `demo-orders-tg` placeholder hai. Protocol HTTP hai, port `80`. Health check `/health` pe HTTP `200` maangta hai. `HealthyThresholdCount` `2` aur `UnhealthyThresholdCount` `2` lesson choices hain, measured fleet nahi. Account id aur balancer ARN is file mein nahi hain.

## How it works

### Ek front door

Agar user seedha ek EC2 IP pe aaye to ek machine down hone pe traffic ruk jaata hai. Balancer beech mein hota hai. Demo order service mein `/health` tabhi kaam karega jab app woh path sach mein serve kare. Sample mein instance id nahi hai. Target register baad ka step hai. Main `i-` se id invent nahi karunga. Pehle group ka shape samjho: protocol, port, health check. Docs [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html) pe field naam check karo.

Protocol HTTP aur port `80` sample choices hain. HTTPS baad mein certificate ke saath aata hai. Certificate ARN account id maangta hai, isliye yahan nahi hai. `demo-orders-tg` kisi company ka group nahi hai. Apna naam rakho jab banao.

### 200 ka matlab up

Balancer `/health` ko call karta hai. `Matcher` `200` kehta hai ki yeh code healthy hai. App ko yeh path dena hoga, warna saare targets unhealthy dikhenge aur traffic nahi milega. Yeh measured uptime nahi hai. Do healthy checks ke baad target in service maana jaata hai, is sample ki choice se. Do fail ke baad bahar. Yeh numbers aap badal sakte ho. Inhe kisi live dashboard ka average mat samajhna. Yahan koi balancer chal nahi raha.

Unhealthy target ko traffic dena band karna hi balancer ka fayda hai. Agar check hamesha `200` return kare, chahe app tooti ho, to check jhoot bolti hai. Health path ko asli dependency dekhni chahiye, jaise app process up hai. Database down ho to health ko fail karna ya na karna aapka design hai. Sample us faisle ko nahi maapta. Woh sirf HTTP `200` on `/health` likhta hai.

### ARN aur subnet jaan boojh kar gayab

Load balancer ARN mein account id hoti hai. Isliye sample target group tak rukta hai aur ARN nahi likhta. Aap console mein apna ARN dekho ge. Use is course mein paste mat karna. Subnet ids bhi gayab hain. Balancer ko subnets chahiye hote hain, lekin woh ids invent nahi karni. Pehle VPC, phir subnets, phir balancer. Order yaad rakho.

Sticky session ek user ko ek target pe chipkata hai. Kabhi kabhi zaroorat hoti hai, aksar nahi. Sample ise on nahi karta. Pehle stateless health seekho. Koi session count yahan measured nahi hai. Idle timeout bhi aapka choice hoga. Main koi second ka number live metric ki tarah nahi de raha. Default docs mein hai. Use tab badalna jab app lambi request sach mein rakhti ho.

| | Instance IP | Load balancer |
| --- | --- | --- |
| Kya hai | User seedha ek machine se baat karta hai | User ek DNS se baat karta hai |
| Syntax | Private ya public IP | Target group, health path, matcher |
| Kab use karo | Ek demo machine, users nahi | Jab ek machine down pe traffic rukna nahi chahiye |
| Speed ya memory | Ek target, koi health check nahi | Check ka time, unhealthy hataata hai |
| Common pitfall | Woh IP down ho to sab ruk jaata hai | `/health` hamesha 200, jhoot healthy |

Users ko balancer do, ek instance IP nahi, kyunki unhealthy target ko traffic band hona chahiye.

### App ka contract

Balancer tabhi useful hai jab `/health` sach ho. Hamesha `200` mat likh dena. Local pe path check karke dekho, phir group banao. Yeh page woh call nahi karti. Unhealthy targets ka count yahan nahi diya gaya kyunki koi fleet nahi hai. Jab chalaoge tab console number dikhayega. Us number ko is lesson ka hissa mat bana dena. Pehli cheez jo badlegi woh `Name` hai. Path tab badlega jab app `/health` na bolti ho. Counts tab badalna jab aapke paas apna reason ho.

Local pe `/health` ko pehle check karo, phir target group banao. Path galat ho to saare targets unhealthy dikhte hain aur traffic ruk jaata hai. Yeh page woh call nahi karti. HTTPS aur certificate baad ka step hai, kyunki certificate ARN mein account id hoti hai. Sticky session tab sochna jab app sach mein ek target pe state rakhti ho. Shuruat mein stateless health kaafi hai. Console ka unhealthy count is lesson ka fact nahi banega. Instance id yahan nahi hai, kyunki target register baad ka step hai aur `i-` id invent nahi karni. Users DNS se aate hain, ek private IP se nahi. Yahin rukna kaafi hai.

## Example

Neeche ka target group health check ka shape hai. Balancer ARN nahi hai. Account id gayab hai.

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

Pehle andaaza lagao ki healthy code 200 hai ya koi aur. Neeche ka text example output hai, live server nahi.

```output
shape accepted
name demo-orders-tg
health /health expects 200
counts are lesson choices
no account id
```

Output naam aur health path dikhata hai. Counts lesson choices hain. Account id nahi hai. Yeh site ne balancer create nahi kiya.

Khud try karo. Health path hamesha `200` kyun nahi dena chahiye?

:::answer
Hamesha `200` tooti app ko bhi healthy dikha deta hai, aur balancer use traffic deta rehta hai. Path ko sach bolna chahiye, jaise process up hai ya nahi. Sample matcher sirf `200` expect karta hai. Do fail ke baad target bahar hota hai, yeh lesson choice hai, measured fleet nahi.
:::

## Common mistakes

- Users ko ek instance IP dena. Woh machine down ho to traffic ruk jaata hai.
- `/health` ko hamesha `200` return karana, chahe app tooti ho.
- Threshold `2` ko kisi dashboard ka average samajhna. Yeh lesson choice hai.
- Balancer ARN ya certificate ARN invent karna. Dono mein account id hoti hai.
- Sticky session shuru mein on kar dena, bina yeh jaane ki app stateless hai ya nahi.

## Summary

- **Front door.** Users ek DNS se baat karte hain, ek instance IP se nahi.
- **Target group.** `demo-orders-tg` placeholder hai. HTTP port `80` lesson choice hai.
- **Health.** `/health` pe `200` chahiye. Jhoot ka `200` tooti app ko traffic deta hai.
- **Counts.** Healthy `2` aur unhealthy `2` lesson choices hain, measured fleet nahi.
- **Absent.** Balancer ARN, subnet id, aur account id is file mein nahi hain.

Agle chapter Autoscaling mein aap min, desired, aur max count padhoge.

## Practice

1. User seedha instance IP pe kyun nahi aata?

:::answer
Ek IP ek machine hai. Woh down ho to traffic ruk jaata hai. Balancer beech mein hota hai aur unhealthy target ko hata deta hai. User DNS naam se baat karta hai. Sample mein instance id nahi hai. Target register baad ka step hai. Pehle health path sach hona chahiye.
:::

2. `HealthyThresholdCount` 2 live metric kyun nahi hai?

:::answer
Yeh lesson choice hai. Do healthy checks ke baad target in service maana jaata hai, is sample ke hisaab se. Do fail ke baad bahar. Koi fleet yahan nahi hai, isliye koi average measure nahi hua. Apna reason ho to number badalna. Dashboard ki nakal mat banana.
:::

## Interview Q&A

:::qa
Load balancer ek instance IP se alag kyun hai?
---
User ek DNS naam se baat karta hai, ek machine ke IP se nahi. Balancer traffic healthy targets tak bhejta hai aur unhealthy ko hata deta hai. Sample target group demo-orders-tg hai, jo placeholder hai. Health check /health pe HTTP 200 maangta hai. Counts 2 aur 2 lesson choices hain. Account id aur balancer ARN is file mein nahi hain, kyunki ARN mein account id hoti hai.
:::

:::qa
Health check jhoot kab bolti hai?
---
Jab /health hamesha 200 return kare, chahe app tooti ho. Tab balancer toote target ko bhi traffic deta rehta hai. Path ko sach bolna chahiye, jaise process up hai. Database down pe fail karna ya nahi, yeh aapka design hai. Sample sirf matcher 200 likhta hai. Yeh measured uptime nahi hai.
:::

:::qa
Balancer ARN sample mein kyun nahi hai?
---
Load balancer ARN mein account id hoti hai. Main use invent nahi karta. Sample target group tak rukta hai: naam, protocol, port, health path, counts, aur matcher. Subnet ids bhi gayab hain. Pehle VPC, phir subnets, phir balancer. Certificate ARN bhi yahan nahi hai, kyunki woh bhi account id maangta hai. Apna ARN console se dekho, is page pe paste mat karna.
:::

:::qa
Sticky session shuru mein kyun off rehti hai?
---
Sticky ek user ko ek target pe chipkata hai. Aksar app ko yeh nahi chahiye. Pehle stateless health seekho. Sample sticky on nahi karta, aur koi session count measure nahi karta. Idle timeout bhi docs ka default hai. Use tab badalna jab app lambi request sach mein rakhti ho. Main koi second ka number live metric ki tarah nahi deta.
:::
