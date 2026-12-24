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

Agar users seedha ek instance ke IP par hit karein, to us machine ke down hote hi saara traffic ruk jaata hai—aur agar `/health` endpoint hamesha `200` return kare, to tooti hui app bhi healthy dikhti rehti hai. Production mein users ek load balancer ke DNS naam par aate hain aur `/health` sach bolta hai. Interviewer aksar target group, health check, aur thresholds ke baare mein poochta hai.

## Definition

**Load balancer** incoming traffic ko multiple targets mein distribute karta hai aur kisi bhi unhealthy target ko automatically rotation se hata deta hai. Ek instance ke private IP ki jagah users ek single DNS endpoint se baat karte hain, jiske peeche ek **target group** mein instances registered hote hain.

Neeche diye gaye chhote example mein `Name` `demo-orders-tg` placeholder hai, `Protocol` `HTTP` aur `Port` `80` hai, aur health check `/health` par HTTP `200` expect karta hai. `HealthyThresholdCount` (`2`) aur `UnhealthyThresholdCount` (`2`) seekhne ke defaults hain, aur balancer ARN ya subnet IDs is file mein nahi rakhe gaye hain.

## How it works

### Ek front door

Ek akela EC2 IP single point of failure hota hai, isliye load balancer beech mein ek single DNS entry point ki tarah baith-ta hai. `/health` check tabhi pass hoga jab aapki app sach mein us path ko serve kare. Kyunki instance IDs (`i-...`) aapke account mein machine boot hone par banti hain, isliye targets register karne ka step group banane ke baad aata hai. Saare API fields aap [Elastic Load Balancing docs](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html) mein dekh sakte ho.

Is sample mein JSON ko simple rakhne ke liye HTTP aur port `80` rakha gaya hai; production mein aap ACM certificate ke saath HTTPS listener lagate ho aur `demo-orders-tg` ko apni service ke naam se badalte ho.

### 200 ka matlab up

Load balancer lagatar `/health` ko call karta hai aur `Matcher` `200` ko healthy maanta hai. Dono thresholds `2` hone ka matlab hai ki do lagatar `200` responses par target in-service maana jaata hai aur do lagatar failures par traffic se bahar ho jaata hai—aap apni app ki zaroorat ke hisaab se yeh numbers tune kar sakte ho.

Health check ka asli maksad kharab backend ko traffic bhejna rokna hai. Agar `/health` bina kuch check kiye hamesha `200` bhej de, to woh jhooth bol raha hai. Aapko yeh design khud decide karna hota hai ki `/health` sirf app process zinda hai ya nahi dekhe, ya database jaisi dependencies bhi check kare.

### ARN aur subnets kyun missing hain

Load balancer ARN aur subnet IDs aapke AWS account aur VPC se judi hoti hain, isliye yeh sample sirf portable target-group shape dikhata hai. Setup ka order yaad rakho: pehle VPC, phir subnets, aur phir load balancer.

Sticky sessions (ek user ko ek hi target par pin karna) aur custom idle timeout yahan default par chhode gaye hain; shuruat mein service ko stateless rakhna best rehta hai aur stickiness tabhi on karo jab sach mein zaroorat ho.

| | Instance IP | Load balancer |
| --- | --- | --- |
| Kya hai | User seedha ek machine se baat karta hai | User ek DNS se baat karta hai |
| Syntax | Private ya public IP | Target group, health path, matcher |
| Kab use karo | Ek demo machine, users nahi | Jab ek machine down pe traffic rukna nahi chahiye |
| Speed ya memory | Ek target, koi health check nahi | Check ka time, unhealthy hataata hai |
| Common pitfall | Woh IP down ho to sab ruk jaata hai | `/health` hamesha 200, jhoot healthy |

Users ko balancer do, ek instance IP nahi, kyunki unhealthy target ko traffic band hona chahiye.

### App ka contract

Load balancer tabhi kaam ka hai jab `/health` sach bole. Target group banane se pehle `/health` ko local par zaroor test karo—agar path ya port galat hua to saare targets unhealthy dikhenge aur saara traffic ruk jayega. Template use karte waqt `Name` update karo, zaroorat ho to `HealthCheckPath` badlo, aur domain ready hone par ACM certificate ke saath HTTPS add karo.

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

Pehle andaaza lagao ki healthy code 200 hai ya koi aur.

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
Load balancer ARN mein account id hoti hai. Sample use nahi rakhta. Sample target group tak rukta hai: naam, protocol, port, health path, counts, aur matcher. Subnet ids bhi gayab hain. Pehle VPC, phir subnets, phir balancer. Certificate ARN bhi yahan nahi hai, kyunki woh bhi account id maangta hai. Apna ARN console se dekho, is page pe paste mat karna.
:::

:::qa
Sticky session shuru mein kyun off rehti hai?
---
Sticky ek user ko ek target pe chipkata hai. Aksar app ko yeh nahi chahiye. Pehle stateless health seekho. Sample sticky on nahi karta, aur koi session count measure nahi karta. Idle timeout bhi docs ka default hai. Use tab badalna jab app lambi request sach mein rakhti ho.
:::
