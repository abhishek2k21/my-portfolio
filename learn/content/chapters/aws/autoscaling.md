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

Agar ek instance crash ho jaaye aur koi naya instance start na ho, to users ke liye service down ho jaati hai. Doosri taraf, agar aap `MaxSize` bahut bada rakh do, to ek chhoti si galti ya traffic spike par galti se bahut saari machines khul sakti hain. Production mein Auto Scaling group fleet ko `DesiredCapacity` ke aas-paas rakhta hai, jahan `MinSize` floor aur `MaxSize` safety ceiling ka kaam karta hai. Interviewer in teen numbers, ELB health checks, aur scale-in behavior ke baare mein poochta hai taaki dekh sake ki aap availability aur cost control dono samajhte ho ya nahi.

## Definition

**Auto Scaling group (ASG)** ek AWS service hai jo EC2 instances ki count ko ek target number ke paas rakhti hai aur unhealthy ya band hue instances ko automatically replace karti hai. Yeh load balancer se bilkul alag hai: load balancer incoming traffic ko healthy targets tak bhejta hai, jabki ASG peeche chal rahe instances ki count manage karta hai.

Neeche diye gaye chhote example mein `MinSize` `1`, `MaxSize` `2`, aur `DesiredCapacity` `1` rakha gaya hai. Yeh sirf seekhne ke liye safe defaults hain, kisi live load test ka result nahi. `HealthCheckType` `ELB` hai, `demo-orders-asg` ek placeholder naam hai, aur subnet ID, launch template ID, ya account ID is JSON mein jaan-boojh kar nahi daale gaye hain.

## How it works

### Teen numbers ka order

`MinSize` woh minimum floor hai jisse kam instances kabhi nahi hone chahiye, `DesiredCapacity` woh target count hai jise group maintain karta hai, aur `MaxSize` maximum ceiling hai. Is sample mein floor `1`, target `1`, aur ceiling `2` hai taaki practice ke dauran galti se do se zyada machines na khulein. Agar aap desired ko max se bada likhoge, to AWS configuration reject kar dega—hamesha `MinSize <= DesiredCapacity <= MaxSize` hona chahiye. Exact field names aap [EC2 Auto Scaling docs](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html) mein check kar sakte ho.

Production mein scaling policies CPU utilization ya request count ke hisaab se `DesiredCapacity` ko apne aap upar-neeche karti hain. Is sample mein koi policy ya CPU threshold nahi hai kyunki sahi threshold aapke actual traffic pattern par depend karta hai, kisi blog ke random number par nahi. Pehle manual capacity bounds ko achhe se samjho, phir automatic scaling policy lagao.

### Health checks aur replacement

`HealthCheckType` `ELB` ka matlab hai ki ASG sirf EC2 status par nahi, balki load balancer ke health check par bharosa karega. Agar koi target unhealthy mark hota hai, to group use terminate karke launch template (`lt-...`) se ek bilkul naya instance boot karta hai—instead of ki aap SSH karke haath se fix karo.

Jab load badhta hai to **scale out** naye instances add karta hai, aur jab load ghat-ta hai to **scale in** extra instances hataata hai. Scale-in ke waqt kuch users ki active requests us instance par chal rahi ho sakti hain, isliye load balancer ko pehle connection draining ke zariye traffic rokna chahiye aur phir ASG ko instance terminate karna chahiye.

### Subnets aur launch template

Instances ko kisi network mein boot karne ke liye ASG ko subnets (`VPCZoneIdentifier`) aur ek launch template (jisme AMI, instance type, aur user data hota hai) chahiye hota hai. Sample in account-specific IDs ko chhodta hai aur `MaxSize` `2` par rakhta hai taaki aapka budget safe rahe. Dhyaan rakho ki real AWS mein `DesiredCapacity: 1` set karte hi ek billable machine chal padti hai, halanki yeh page koi live AWS resource create nahi karta.

| | Load balancer | Auto Scaling group |
| --- | --- | --- |
| Kya hai | Traffic healthy targets tak bhejta hai | Instances ki count rakhta hai |
| Syntax | Target group aur `/health` | Min, desired, max, health type |
| Kab use karo | Jab user ek DNS se aaye | Jab giri machine ki jagah nayi chahiye |
| Speed ya memory | Check ka time | Nayi instance ka boot time |
| Common pitfall | Health hamesha 200 | Max bahut bada, bill ud jaata hai |

Dono chahiye, lekin kaam alag hai: balancer traffic bhejta hai, ASG count rakhta hai. Count ke liye ASG choose karo.

### Seekhne ka order

AWS setup sahi order mein karo: pehle VPC, phir EC2 instance, phir load balancer, aur uske baad Auto Scaling group. Subnets ke bina ASG akela boot nahi kar sakta, isliye yeh sample account-specific IDs ko chhod kar sirf capacity structure par focus karta hai. Launch template mein AMI hamesha catalog se lo aur user data mein kabhi secrets mat daalna.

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

Pehle andaaza lagao ki desired max se bada hai ya nahi.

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
Group load balancer ke health ko maanta hai. Target unhealthy hai to ASG use replace kar sakta hai. EC2 health alag check hai. Replace ka matlab naya instance launch se aana chahiye, SSH se haath ka fix nahi. Is sample mein launch template id nahi hai, kyunki lt- id account ke andar banti hai. Balancer pehle target ko bahar kare, phir terminate. Draining seconds yahan nahi likhe.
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
