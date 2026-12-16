---
title: "Autoscaling"
slug: autoscaling
section: aws
description: "Auto Scaling group desired count rakhta hai. Min 1, max 2, aur desired 1 lesson choices hain."
tags: ["autoscaling", "aws", "asg"]
code: none
template: concept
---

## Why it matters

Ek instance gir jaaye aur koi naya start na kare to users us machine ke bina reh jaate hain. Max bahut bada likh doge to galti se bahut si machines khul sakti hain. Asli job mein group desired count ke paas count rakhta hai, min floor hai, aur max ceiling hai. Interviewer teen numbers, ELB health, aur scale in poochta hai. Yeh chapter woh count sikhata hai. Yeh page AWS call nahi karti.

## Definition

Auto Scaling group, ya ASG, instances ki count ko desired number ke paas rakhta hai. English mein isse Auto Scaling group kehte hain. Koi instance gir jaye to group naya start kar sakta hai. Yeh load balancer se alag hai. Balancer traffic bhejta hai. ASG count rakhta hai.

Chhota example `MinSize` `1`, `MaxSize` `2`, `DesiredCapacity` `1` rakhta hai. Yeh lesson choices hain, kisi rush ka measurement nahi. `HealthCheckType` `ELB` hai. Subnet id, launch template id, aur account id is JSON mein nahi hain. Naam `demo-orders-asg` placeholder hai.

## How it works

### Teen numbers ka order

`MinSize` woh floor hai jisase kam instances nahi rehni chahiye. `DesiredCapacity` target hai. `MaxSize` ceiling hai. Sample mein floor `1`, target `1`, ceiling `2` hai taaki is lesson mein do machines se aage na badho. Yeh load test ka result nahi hai. Desired ko max se bada likhoge to group set nahi hota. Order yeh hai: min desired se chhota ya barabar, desired max se chhota ya barabar. Sample is order mein hai. Docs [EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html) pe field naam check karo.

Scaling policy CPU ya request count pe based ho sakti hai. Sample mein policy nahi hai, sirf sizes hain. Maine koi CPU percent nahi likha, kyunki woh measured metric hota aur yahan koi metric collect nahi hui. Jab policy lagao, threshold aapka faisla hoga. Use kisi blog ke number se copy karke production mat samajhna. Pehle desired count ko haath se samajho. Phir automatic policy.

### Health aur replace

`HealthCheckType` `ELB` ka matlab hai group load balancer ke health ko maane. Target unhealthy hai to group use replace kar sakta hai. EC2 health alag check hai. Sample ELB isliye likhta hai kyunki pichla chapter balancer tha. Replace ka matlab wahi launch se naya instance aana chahiye, haath se SSH karke fix nahi. Isliye launch template baad mein chahiye. Template id `lt-` se shuru hoti hai. Sample mein nahi hai.

Scale out nayi instance jodta hai jab load badhe. Scale in instance hataata hai jab load ghate. Sample mein yeh automatic nahi hai, kyunki policy nahi hai. Naam pehle seekho. Koi request-per-second number yahan nahi hai. Scale in ke waqt user us instance pe ho sakta hai. Balancer use pehle bahar kare, phir terminate. Yeh connection draining ka idea hai. Sample draining seconds nahi likhta. Default docs se padhna.

### Subnet aur template baad mein

ASG ko subnets chahiye hote hain taaki instance kisi network mein boot ho. Sample `VPCZoneIdentifier` chhodta hai. Apni subnet ids lagana jab VPC ho. `demo-orders-asg` naam placeholder hai. Launch template AMI, type, aur user data ikattha karta hai. AMI phir bhi catalog se aani chahiye, page ke placeholder se nahi. Template ko ASG se alag file mein rakh sakte ho. Yahan ek hi JSON hai, sizes ka.

`MaxSize` `2` isliye chhota hai taaki galti se sau machines na khul jayein. Production mein max aapka budget cap hai. Use anjaane mein `100` mat likh dena. Yeh page koi instance start nahi karti, isliye yahan se bill nahi banta. Desired `1` practice ke liye kaafi hai. Use `2` kar doge to do machines chalengi jab group sach mein create ho. Sample create nahi karta.

| | Load balancer | Auto Scaling group |
| --- | --- | --- |
| Kya hai | Traffic healthy targets tak bhejta hai | Instances ki count rakhta hai |
| Syntax | Target group aur `/health` | Min, desired, max, health type |
| Kab use karo | Jab user ek DNS se aaye | Jab giri machine ki jagah nayi chahiye |
| Speed ya memory | Check ka time | Nayi instance ka boot time |
| Common pitfall | Health hamesha 200 | Max bahut bada, bill ud jaata hai |

Dono chahiye, lekin kaam alag hai: balancer traffic bhejta hai, ASG count rakhta hai. Count ke liye ASG choose karo.

### Seekhne ka order

Pehle VPC, phir instance, phir balancer, phir ASG. ASG akela subnet ke bina boot nahi kar pata. Sample ids isliye chhodta hai taaki aap order na bhoolo. Example output sizes ko lesson choices kehta hai. Live activity nahi. Jab group banao tab console instances dikhayega. Unki id yahan mat laana. Account id is file mein nahi hai.

Desired `1` practice ke liye kaafi hai, lekin group create hote hi woh ek machine chal padegi aur bill banega. Yeh page create nahi karti. Scale in se pehle balancer target ko traffic se bahar kare, warna user beech mein kat sakta hai. Draining ka second yahan nahi likha. Policy ka CPU number bhi nahi likha, kyunki koi metric collect nahi hui. Pehle teen numbers ka order pakka karo, phir automatic rule. Launch template mein AMI catalog se aani chahiye, page ke placeholder se nahi. User data mein secret mat daalna. Group ka naam `demo-orders-asg` seekhne ke liye hai, kisi fleet ka measured size nahi. Max ko budget cap samjho, sau machines anjaane mein mat kholna.

## Example

Neeche ka group teen sizes aur ELB health dikhata hai. Subnet id nahi hai. Account id gayab hai.

```json asg.json
{
  "AutoScalingGroupName": "demo-orders-asg",
  "MinSize": 1,
  "MaxSize": 2,
  "DesiredCapacity": 1,
  "HealthCheckType": "ELB"
}
```

Pehle andaaza lagao ki desired max se bada hai ya nahi. Neeche ka text example output hai, live server nahi.

```output
shape accepted
min 1 desired 1 max 2
health ELB
lesson choices, no account id
```

Output teen numbers dikhata hai. Health ELB hai. Yeh lesson choices hain. Account id nahi hai. Yeh site ne group create nahi kiya.

Khud try karo. Desired `3` aur max `2` kyun nahi likhte?

:::answer
Desired max se bada nahi ho sakta. Min desired se bada nahi hona chahiye. Sample mein `1`, `1`, `2` yeh order follow karta hai. Yeh load test ka result nahi hai. Max chhota isliye hai taaki galti se bahut si machines na khul jayein.
:::

## Common mistakes

- Desired ko max se bada likh dena. Group set nahi hota.
- `1`, `2` ko kisi city ke rush ka measurement samajhna. Yeh lesson choices hain.
- CPU percent invent kar dena. Sample mein scaling policy hai hi nahi.
- Launch template id ya subnet id invent kar dena. Dono account ke andar bante hain.
- Max `100` anjaane mein likh dena. Woh budget cap hai, galti se bill bana deta hai.

## Summary

- **Count.** ASG desired ke paas instances rakhta hai. Min floor hai, max ceiling hai.
- **Sample.** `1`, `1`, aur `2` lesson choices hain, measured load nahi.
- **Health.** `ELB` ka matlab balancer ki health se replace ho sakta hai.
- **Order.** Min desired se chhota ya barabar, desired max se chhota ya barabar.
- **Absent.** Subnet id, template id, aur account id is file mein nahi hain.

Agle chapter Lambda mein aap event, timeout, aur role ke bina function padhoge.

## Practice

1. ASG load balancer se alag kya karta hai?

:::answer
Balancer traffic healthy targets tak bhejta hai. ASG instances ki count desired number ke paas rakhta hai. Koi instance gir jaaye to group naya start kar sakta hai. Sample `HealthCheckType` `ELB` isliye hai taaki unhealthy target replace ho sake. Dono kaam alag hain. Ek doosre ka substitute nahi hai.
:::

2. Max `2` budget se kaise judta hai?

:::answer
Max ceiling hai. Galti se sau machines na khul jayein, isliye lesson mein `2` hai. Production mein max aapka budget cap hai. Use `100` anjaane mein mat likhna. Yeh page koi instance start nahi karti. Desired `1` practice ke liye kaafi hai, aur yeh measured load nahi hai.
:::

## Interview Q&A

:::qa
Auto Scaling group ke teen numbers kya hain?
---
MinSize floor hai, DesiredCapacity target hai, aur MaxSize ceiling hai. Sample mein 1, 1, aur 2 hain. Yeh lesson choices hain, kisi rush ka measurement nahi. Desired max se bada nahi likhte, aur min desired se bada nahi hota. Scaling policy is JSON mein nahi hai. Maine CPU percent nahi likha, kyunki yahan koi metric collect nahi hui.
:::

:::qa
HealthCheckType ELB kya kehta hai?
---
Group load balancer ke health ko maanta hai. Target unhealthy hai to ASG use replace kar sakta hai. EC2 health alag check hai. Replace ka matlab naya instance launch se aana chahiye, SSH se haath ka fix nahi. Launch template id sample mein nahi hai, kyunki lt- id invent nahi karni. Balancer pehle target ko bahar kare, phir terminate. Draining seconds yahan nahi likhe.
:::

:::qa
Subnet id sample mein kyun nahi hai?
---
ASG ko subnet chahiye taaki instance boot ho, lekin subnet id account ke andar banti hai. VPCZoneIdentifier jaan boojh kar gayab hai. demo-orders-asg placeholder naam hai. Launch template bhi alag file ho sakti hai. AMI catalog se aani chahiye. Seekhne ka order VPC, instance, balancer, phir ASG hai. Account id is file mein nahi hai.
:::

:::qa
Scale out aur scale in alag kyun hain?
---
Scale out nayi instance jodta hai jab load badhe. Scale in instance hataata hai jab load ghate. Sample mein policy nahi hai, isliye yeh automatic nahi hai. Pehle teen numbers haath se samajho. Scale in pe user us instance pe ho sakta hai, isliye balancer use pehle traffic se bahar karta hai. Koi request-per-second number yahan measured nahi hai.
:::
