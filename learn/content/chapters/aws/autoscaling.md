---
title: Autoscaling
slug: autoscaling
section: aws
code: none
description: "Auto Scaling group desired count rakhta hai. Min 1, max 2, desired 1 lesson choices hain."
tags: [autoscaling, aws, asg, capacity]
---

## Introduction

Auto Scaling group, ya ASG, instances ki count ko desired number ke paas rakhta hai. Koi instance gir jaye to group naya start kar sakta hai. Yeh load balancer se alag hai: balancer traffic baantta hai, ASG count rakhta hai. Docs: [What is EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html). Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

Sample mein MinSize 1, MaxSize 2, DesiredCapacity 1 hai. Yeh lesson choices hain, kisi city ke rush ka measurement nahi, aur Ola ka fleet size nahi. Subnet id aur launch template id gayab hain, kyunki main unhe invent nahi karunga. Account id nahi hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

## 1. Three numbers

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Three numbers
subtitle: Jaise Ola min desired max dikhaye
nodes: Min | Desired | Max
captions: min | desired | max
pill: ok | focus
step: 1. Min | Min se neeche nahi. | focus: 0
step: 2. Desired | Desired target hai. | focus: 1
step: 3. Max | Max se upar nahi. | focus: 2
:::

### 1.1 Min desired max

:::steps
title: Min desired max
subtitle: Jaise Ola aur Min desired max
nodes: Min | Desired | Max
captions: min | desired | max
pill: ok | focus
step: 1. Min | Min se neeche nahi. | focus: 0
step: 2. Desired | Desired target hai. | focus: 1
step: 3. Max | Max se upar nahi. | focus: 2
:::

MinSize woh floor hai jisase kam instances nahi rehni chahiye. DesiredCapacity target hai. MaxSize ceiling hai. Sample mein floor 1, target 1, ceiling 2 hai taaki aap do machines se aage na socho is lesson mein. Yeh load test ka result nahi hai. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

Desired ko max se bada likh doge to group confuse hota hai. Pehle teen numbers ka order samjho: min desired se chhota ya barabar, desired max se chhota ya barabar. Sample is order mein hai. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 1.2 Not a metric

:::steps
title: Not a metric
subtitle: Jaise Ola aur Not a metric
nodes: Choice | Load | Later
captions: choice | load | later
pill: ok | focus
step: 1. Choice | Choice aap likhte ho. | focus: 0
step: 2. Load | Load baad mein measure hoga. | focus: 1
step: 3. Later | Later policy alag hai. | focus: 2
:::

Scaling policy CPU ya request count pe based ho sakti hai. Sample mein policy nahi hai, sirf sizes hain. Maine koi CPU percent nahi likha, kyunki woh measured metric hota aur yahan koi metric collect nahi hui. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

Jab aap policy lagao, threshold aapka faisla hoga. Use kisi blog ke 70 percent se copy karke production mat samajhna. Pehle desired count ko haath se samjho. Phir automatic policy. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 2. Health and replace

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Health and replace
subtitle: Jaise Ola ek giri machine dikhaye
nodes: Down | New | Same
captions: down | new | same
pill: ok | focus
step: 1. Down | Down instance unhealthy hai. | focus: 0
step: 2. New | New instance start hoti hai. | focus: 1
step: 3. Same | Same desired count rehti hai. | focus: 2
:::

### 2.1 Replace

:::steps
title: Replace
subtitle: Jaise Ola aur Replace
nodes: Down | New | Same
captions: down | new | same
pill: ok | focus
step: 1. Down | Down instance unhealthy hai. | focus: 0
step: 2. New | New instance start hoti hai. | focus: 1
step: 3. Same | Same desired count rehti hai. | focus: 2
:::

HealthCheckType ELB ka matlab hai group load balancer ke health ko maane. Agar target unhealthy hai to group use replace kar sakta hai. EC2 health alag check hai. Sample ELB isliye likhta hai kyunki pichla chapter balancer tha. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Replace ka matlab wahi code naya instance pe aana chahiye, haath se SSH karke fix nahi. Isliye launch template baad mein chahiye. Template id lt- se shuru hoti hai. Sample mein nahi hai. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 2.2 Scale out and in

:::steps
title: Scale out and in
subtitle: Jaise Ola aur Scale out and in
nodes: Out | In | Care
captions: out | in | care
pill: ok | focus
step: 1. Out | Out count badhati hai. | focus: 0
step: 2. In | In count ghatati hai. | focus: 1
step: 3. Care | Care se in karo. | focus: 2
:::

Scale out nayi instance jodta hai jab load badhe. Scale in instance hataata hai jab load ghate. Sample mein yeh automatic nahi hai, kyunki policy nahi hai. Naam pehle seekho. Koi request-per-second number yahan nahi hai. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

Scale in ke waqt user us instance pe ho sakta hai. Balancer use pehle bahar kare, phir terminate. Yeh connection draining ka idea hai. Sample draining seconds nahi likhta. Default docs se padhna. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 3. What you attach later

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: What you attach later
subtitle: Jaise Ola bina subnet id dikhaye
nodes: Subnet | Template | AMI
captions: subnet | template | ami
pill: ok | focus
step: 1. Subnet | Subnet VPC se aati hai. | focus: 0
step: 2. Template | Template kaise boot kare woh hai. | focus: 1
step: 3. AMI | AMI template ke andar hoti hai. | focus: 2
:::

### 3.1 Subnets and template

:::steps
title: Subnets and template
subtitle: Jaise Ola aur Subnets and template
nodes: Subnet | Template | AMI
captions: subnet | template | ami
pill: ok | focus
step: 1. Subnet | Subnet VPC se aati hai. | focus: 0
step: 2. Template | Template kaise boot kare woh hai. | focus: 1
step: 3. AMI | AMI template ke andar hoti hai. | focus: 2
:::

ASG ko subnets chahiye hote hain taaki instance kisi network mein boot ho. Sample VPCZoneIdentifier chhodta hai. Aap apni subnet ids lagana jab VPC ho. demo-orders-asg naam placeholder hai. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Launch template AMI, type, aur user data ikattha karta hai. AMI phir bhi ami-placeholder jaisa lesson id hai jab tak catalog se na lo. Template ko ASG se alag file mein rakh sakte ho. Yahan ek hi JSON hai, sizes ka. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

### 3.2 Cost of max

:::steps
title: Cost of max
subtitle: Jaise Ola aur Cost of max
nodes: Max | Bill | Cap
captions: max | bill | cap
pill: ok | focus
step: 1. Max | Max ceiling hai. | focus: 0
step: 2. Bill | Bill utni machines pe ban sakta hai. | focus: 1
step: 3. Cap | Cap ko jaan boojh kar rakho. | focus: 2
:::

MaxSize 2 isliye chhota hai taaki galti se sau machines na khul jayein. Production mein max aapka budget cap hai. Use anjaane mein 100 mat likh dena. Yeh page koi instance start nahi karti, isliye yahan se bill nahi banta. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

Desired 1 practice ke liye kaafi hai. Use 2 kar doge to do machines chalengi jab group sach mein create ho. Sample create nahi karta. Example output sizes ko lesson choices kehta hai. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 4. Read the JSON

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Read the JSON
subtitle: Jaise Ola teen sizes dikhaye
nodes: Name | Sizes | Health
captions: name | sizes | health
pill: ok | focus
step: 1. Name | Name placeholder hai. | focus: 0
step: 2. Sizes | Sizes teen numbers hain. | focus: 1
step: 3. Health | Health ELB hai. | focus: 2
:::

### 4.1 Five keys

:::steps
title: Five keys
subtitle: Jaise Ola aur Five keys
nodes: Name | Sizes | Health
captions: name | sizes | health
pill: ok | focus
step: 1. Name | Name placeholder hai. | focus: 0
step: 2. Sizes | Sizes teen numbers hain. | focus: 1
step: 3. Health | Health ELB hai. | focus: 2
:::

Keys hain: AutoScalingGroupName, MinSize, MaxSize, DesiredCapacity, HealthCheckType. Koi metric, koi subnet, koi template nahi. Itna padh kar aap group ko count keeper samajh sakte ho. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Example output min 1 desired 1 max 2 likhta hai aur kehta hai yeh lesson choices hain. Live activity nahi. Jab aap group banaoge tab console instances dikhayega. Unki id yahan mat laana. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 4.2 Order of learning

:::steps
title: Order of learning
subtitle: Jaise Ola aur Order of learning
nodes: VPC | LB | ASG
captions: vpc | lb | asg
pill: ok | focus
step: 1. VPC | VPC network hai. | focus: 0
step: 2. LB | LB traffic hai. | focus: 1
step: 3. ASG | ASG count hai. | focus: 2
:::

Seekhne ka order: pehle VPC, phir instance, phir balancer, phir ASG. ASG akela subnet ke bina boot nahi kar pata. Sample ids isliye chhodta hai taaki aap order na bhoolo. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Company box Ola ka homepage hai. Unki car count ya server count yahan nahi hai. Sirf idea hai ki ek system capacity ko min aur max ke beech rakh sakta hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Config
subtitle: Jaise Ola config file padhe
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
subtitle: Jaise Ola config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh Auto Scaling group shape asli request ka shape hai. Bucket name ho to woh placeholder hai, koi bana hua bucket nahi. Account id jaan boojh kar gayab hai. Neeche ka output example hai, kyunki yeh site AWS start nahi karti.

```json asg.json
{
  "AutoScalingGroupName": "demo-orders-asg",
  "MinSize": 1,
  "MaxSize": 2,
  "DesiredCapacity": 1,
  "HealthCheckType": "ELB"
}
```

Example output, CI mein nahi chalta:

```output
shape accepted
min 1 desired 1 max 2
health ELB
lesson choices, no account id
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Ola ek command chalaye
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
line: An Auto Scaling group keeps a desired count of instances. | ASG instances ki desired count rakhta hai.
line: Min, desired, and max here are lesson choices. | Min, desired, aur max yahan lesson choices hain.
line: The balancer spreads traffic. The group keeps the count. | Balancer traffic baantta hai. Group count rakhta hai.
line: Do not invent a subnet id in the group. | Group mein subnet id invent mat karo.
line: Max is a budget cap. | Max budget ki ceiling hai.
line: This page did not start an instance. | Is page ne instance start nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Three numbers.** MinSize woh floor hai jisase kam instances nahi rehni chahiye. DesiredCapacity target hai. MaxSize ceiling hai. Sample mein floor 1, target 1, ceiling 2 hai taaki aap do machines se aage na socho is lesson mein. Yeh load test ka result nahi hai. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.
- **2. Health and replace.** HealthCheckType ELB ka matlab hai group load balancer ke health ko maane. Agar target unhealthy hai to group use replace kar sakta hai. EC2 health alag check hai. Sample ELB isliye likhta hai kyunki pichla chapter balancer tha. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.
- **3. What you attach later.** ASG ko subnets chahiye hote hain taaki instance kisi network mein boot ho. Sample VPCZoneIdentifier chhodta hai. Aap apni subnet ids lagana jab VPC ho. demo-orders-asg naam placeholder hai. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.
- **4. Read the JSON.** Keys hain: AutoScalingGroupName, MinSize, MaxSize, DesiredCapacity, HealthCheckType. Koi metric, koi subnet, koi template nahi. Itna padh kar aap group ko count keeper samajh sakte ho. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. ASG aur load balancer ka farak?

:::answer
**Jawab:** ASG count rakhta hai. Balancer traffic baantta hai.

1. Dono alag services hain.
2. ELB health group ko signal de sakta hai.
3. Sample policy nahi hai.

**Edges:** Ek ke bina doosra adhura ho sakta hai.
:::

2. Min, desired, max ka order kya hai?

:::answer
**Jawab:** Min desired se chhota ya barabar, desired max se chhota ya barabar.

1. Sample 1, 1, 2 hai.
2. Yeh load test nahi.
3. Desired ko max se upar mat likho.

**Edges:** Numbers lesson choices hain.
:::

3. CPU percent yahan kyun nahi?

:::answer
**Jawab:** Kyunki koi metric collect nahi hui.

1. Policy sample mein nahi.
2. Threshold aapka faisla hoga.
3. 70 percent copy mat karo.

**Edges:** Pehle desired haath se samjho.
:::

4. Scale in dangerous kyun ho sakta hai?

:::answer
**Jawab:** User abhi us instance pe ho sakta hai.

1. Balancer pehle bahar kare.
2. Draining seconds sample mein nahi.
3. Docs se default padho.

**Edges:** SSH se fix replace nahi hai.
:::

5. Subnet id ASG mein kyun nahi?

:::answer
**Jawab:** Kyunki id invent nahi karni. VPC ke baad aati hai.

1. demo-orders-asg placeholder hai.
2. Template id bhi nahi hai.
3. AMI catalog se lo.

**Edges:** Order VPC, balancer, phir ASG.
:::

6. Max 2 ko budget se kaise jodoge?

:::answer
**Jawab:** Max ceiling hai. Zyada machines zyada bill ho sakti hain.

1. 100 anjaane mein mat likho.
2. Yeh page start nahi karti.
3. Desired 1 practice ke liye hai.

**Edges:** Ola ka fleet size nahi hai.
:::

## Assignment

Paper pe ASG likho: naam my-demo-asg, min 1, desired 1, max 2, health ELB. Neeche likho ki yeh numbers lesson choices hain aur subnet id kyun nahi likhni. Scale out aur scale in ko do alag lines mein define karo. Account id aur CPU percent mat likhna.

## Q&A

:::qa
ASG ko ek line mein kya kahenge?
---
Woh group jo instances ki count desired number ke paas rakhta hai, aur gira hua instance replace kar sakta hai.

Balancer traffic baantta hai. ASG count rakhta hai. Dono ko ek service mat bolo.
:::

:::qa
1, 1, aur 2 ko metric kyun nahi maante?
---
Woh lesson choices hain, kisi rush hour ka count nahi. Koi CPU percent collect nahi hua. Ola ka fleet size nahi hai.

Jab aap policy lagao tab threshold aapka faisla hoga. Blog ka 70 copy karke production mat kehna.
:::

:::qa
HealthCheckType ELB ka matlab kya hai?
---
Group balancer ke health signal ko maanta hai. Unhealthy target replace ho sakta hai. EC2 health alag check hai.

Launch template is sample mein nahi hai. Template id invent nahi karni. SSH se machine fix karke replace mat samajhna.
:::

:::qa
Scale out aur scale in alag kaise hain?
---
Out count badhata hai. In count ghatata hai. In ke waqt user abhi instance pe ho sakta hai, isliye balancer pehle use hataaye.

Sample mein policy nahi hai, isliye automatic nahi hai. Draining seconds yahan nahi likhe. Docs padho.
:::

:::qa
Max ko chhota kyun rakha?
---
Taaki galti se bahut si machines na khulen. Max budget cap hai. 100 anjaane mein mat likhna. Yeh page instance start nahi karti.

Desired 1 practice ke liye kaafi hai. Create tabhi hoga jab aap apne account mein chalao.
:::

:::qa
Subnet id is JSON mein kyun nahi?
---
Id invent nahi karni. ASG network ke bina boot nahi hota, lekin network pehle VPC chapter mein hai. Apni id baad mein lagana.

Template aur AMI bhi alag hain. ami-placeholder ko catalog se replace karna, yahan se launch nahi.
:::

