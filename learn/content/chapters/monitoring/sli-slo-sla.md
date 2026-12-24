---
title: "SLI, SLO, and SLA"
slug: sli-slo-sla
section: monitoring
code: none
description: "SLI measurement hai, SLO target hai, SLA customer promise hai. 99.9 lesson assumption hai."
tags: [sli, slo, sla, reliability]
---

## Introduction

SLI (Service Level Indicator) woh measurement hai jo batata hai ki aapki service kaisi chal rahi hai—jaise kitni percent requests succeed ho rahi hain. SLO (Service Level Objective) woh internal target hai jo aap SLI par set karte ho, jaise 99.9% success, jabki SLA (Service Level Agreement) customer se kiya gaya ek formal promise hai jiske tootne par aksar credit dena padta hai. Is par Google SRE book ka [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/) chapter padh sakte ho, aur dhyaan rahe ki is site ne Grafana ya Prometheus start nahi kiya hai.

Sample YAML mein `99.9` objective aur `30d` window dono sirf seekhne ke assumptions hain—yeh kisi Razorpay contract ya live account ka data nahi hai. Is page ke numbers ko sirf learning example samjho, production values nahi.

## 1. Three words

### 1.1 SLI

Ek simple SLI success ratio hai: successful requests divided by total requests, jahan `5xx` errors aur timeouts denominator mein aate hain aur `2xx` ko good maana jata hai (jab tak product ki definition alag na ho). Sample mein koi percentage number nahi likha gaya hai kyunki yahan koi live data measure nahi hua.

SLI ko total signups jaise vanity metrics se alag rakho, kyunki signups growth batate hain, reliability nahi. Shuruat mein ek clear SLI rakho, aur hamesha yaad rakho ki SLI ek measurement hai jabki SLO ek target hai.

### 1.2 SLO and SLA

SLO aapki team ka internal engineering target hai jisse alerts aur reliability kaam decide hota hai, jabki SLA bahari customers ko diya gaya promise hai. Teams aksar SLO ko SLA se thoda tight rakhti hain taaki customer promise tootne se pehle hi problem pakad mein aa jaye. Yahan koi credit amount nahi likha gaya hai kyunki woh legal contract ka hissa hota hai.

Lesson mein `99.9%` ka intuition yeh hai ki lagbhag har 1,000 requests mein 1 failure tolerate ho sakta hai. Jab aapke paas apni service ka asli SLI data aaye, tab apna target khud set karo, `99.9` ko blindly production mein copy mat karna.

## 2. Error budget

### 2.1 Budget

Error budget woh failure margin hai jise aapka SLO apni window mein allow karta hai. `99.9%` par yeh budget kaafi chhota hota hai, aur jab budget khatam ho jaye to naye features ke bajaye reliability par kaam kiya jata hai—halanki is static page par koi spent-budget percentage track nahi hua hai.

Error budget ko kabhi blame game ka tool mat banao; yeh speed aur stability balance karne ka ek planning tool hai. Yahan kisi team ya Razorpay ka budget nahi diya gaya hai, aur metric labels mein kabhi secrets ya account IDs mat daalna.

### 2.2 Window

`30d` rolling window ka matlab hai aaj se pichle 30 din, aur kal yeh window ek din aage khisak jayegi. Sample mein `30d` isliye likha hai kyunki books mein yahi common example hai, lekin aap `7d` ya `28d` bhi choose kar sakte ho.

Chhoti window zyada noisy hoti hai, jabki lambi window spikes ko smooth kar deti hai par dheere react karti hai. Har window mein ek tradeoff hota hai.

## 3. What not to promise

### 3.1 Not a contract

Is SLO YAML file ko kabhi customer ko SLA samajh kar mat bhej dena. SLA legal aur product teams ke saath milkar likha jata hai, jabki SLO ek internal engineering target hai—dono bilkul alag documents hain.

`100%` SLO kabhi mat likho, kyunki zero error budget ka matlab hai ki maintenance ya deploy ke liye koi jagah nahi bachti aur har release ruk jati hai. `99.9` ek strict lekin realistic lesson example hai, aur aapka asli target hamesha live data se aana chahiye.

### 3.2 Good events

Health-check traffic ko SLI mein shaamil mat karo, warna aapka success ratio nakli taur par achha dikhega jabki asli users fail ho rahe honge. Sirf user-facing API ko measure karo aur formula ek clear line mein likho taaki kal poori team wahi formula use kare.

Multi-step checkout flow mein SLI us step par rakho jo user seedha feel karta hai, har internal service hop par nahi. Internal hops ko track karna distributed tracing ka kaam hai, jabki SLI user experience ke liye hota hai.

## 4. Read the YAML

### 4.1 Keys

Is YAML mein `service`, `indicator: success_ratio`, `objective`, `window`, aur ek `note` hai jo batata hai ki yeh sirf ek assumption hai. Example output bhi yahi fields dikhata hai aur confirm karta hai ki koi measured ratio nahi hai.

Yahan `checkout` sirf ek lesson service naam hai, Razorpay ka product nahi—apni service ka naam khud daalein. `"99.9"` ko quotes mein isliye rakha gaya hai taaki YAML use string ki tarah preserve kare.

### 4.2 Alert later

Burn rate batata hai ki aapka error budget kitni tezi se kharch ho raha hai: fast burn par page bhejo aur slow burn par ticket. Is sample mein koi burn-rate calculation nahi hai, aur alert-design chapter ka threshold tab tak alag rehta hai jab tak aap dono ko connect na karein.

Bina SLI ke sirf CPU par page karna shuruat mein aam galti hai jo aksar bekaar noise banati hai. Pehle success ratio define karo, phir uspe alert banao, aur CPU ko sirf ek supporting saturation signal ki tarah dekho.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh SLO note asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```yaml slo.yml
service: checkout
indicator: success_ratio
objective: "99.9"
window: 30d
note: lesson assumption, not a customer contract
```

Example output, CI mein nahi chalta:

```output
indicator success_ratio
objective 99.9 lesson assumption
window 30d lesson choice
not a measured ratio
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An SLI is a measurement. An SLO is a target. | SLI measurement hai. SLO target hai.
line: An SLA is a promise to a customer. | SLA customer se promise hai.
line: 99.9 here is a lesson assumption. | 99.9 yahan lesson assumption hai.
line: Do not send this note to a customer as an SLA. | Is note ko customer ko SLA ki tarah mat bhejo.
line: Leave health checks out of the success ratio. | Health checks ko success ratio se bahar rakho.
line: No percent was measured on this page. | Is page pe koi percent measure nahi hua.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Three words.** Ek simple SLI success ratio hai: successful requests divided by all requests. All mein 5xx aur timeout shaamil karo. 2xx ko good maano, jab tak aapka product alag na kahe. Sample formula likhta hai, number nahi, kyunki data nahi hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi.
- **2. Error budget.** Error budget woh failure hai jo SLO allow karta hai. 99.9 pe budget chhota hai. Jab budget khatam ho jaye to feature se pehle reliability pe kaam karo. Yeh policy ka idea hai. Yahan spent budget ka percent nahi hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti.
- **3. What not to promise.** Is YAML ko customer ko mat bhej dena jaise yeh aapka SLA ho. SLA lawyer aur product ke saath likha jaata hai. SLO engineering target hai. Dono documents alag hain. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the YAML.** YAML service, indicator success_ratio, objective, window, aur ek note rakhti hai ki yeh assumption hai. Example output wahi kehta hai. Koi measured ratio nahi. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti.
- **5. Edge.** Formula likho, number baad mein.

## Practice Questions

1. SLI kya hai?

:::answer
**Jawab:** Woh number jo service ki sehat naapta hai.

1. Success ratio ek example hai.
2. Signup count SLI nahi.
3. Data yahan nahi.

**Edges:** Formula likho, number baad mein.
:::

2. SLO aur SLA ka farak?

:::answer
**Jawab:** SLO internal target hai. SLA customer promise hai.

1. SLO tight rakhte hain.
2. Credit amount nahi likha.
3. 99.9 assumption hai.

**Edges:** YAML ko customer mat bhejo.
:::

3. 100 percent kyun nahi?

:::answer
**Jawab:** Budget zero ho jaata hai.

1. Har deploy rukta hai.
2. 99.9 lesson tight hai.
3. Aapka number data ke baad.

**Edges:** Copy karke production mat banao.
:::

4. Health check SLI mein kyun nahi?

:::answer
**Jawab:** Woh ratio ko jhoot bolate hain.

1. User facing API jodo.
2. Rule ek line mein likho.
3. Hop tracing ka kaam hai.

**Edges:** User wala step rakho.
:::

5. 30d kya hai?

:::answer
**Jawab:** Lesson rolling window, measurement nahi.

1. 7d bhi choice hai.
2. Noise percent nahi diya.
3. Window aage khisakti hai.

**Edges:** Books ka common example hai.
:::

6. Error budget blame hai?

:::answer
**Jawab:** Nahi. Planning tool hai.

1. Spent percent yahan nahi.
2. Team naam nahi.
3. Razorpay ka budget nahi.

**Edges:** Budget khatam ho to reliability pehle.
:::

## Assignment

Paper pe SLO note likho: service demo-pay, indicator success_ratio, objective 99.0, window 28d. Likho ki 99.0 lesson assumption hai, SLA nahi, aur health checks ratio mein kyun nahi aate. Koi measured percent mat likhna. Credit amount mat likhna.

## Q&A

:::qa
SLI, SLO, SLA ko alag kaise karoge?
---
SLI measurement hai, jaise success ratio. SLO uska internal target hai. SLA customer promise hai, aksar credit ke saath. Teeno ek shabd nahi hain.

99.9 yahan assumption hai. Razorpay ka contract nahi. Data measure nahi hua.
:::

:::qa
Success ratio mein kya aata hai?
---
User facing requests. Good 2xx, all mein 5xx aur timeout. Health checks bahar. Formula likho taaki kal same ho.

Sample number nahi deta kyunki events nahi hain.
:::

:::qa
99.9 ko copy kyun nahi karte?
---
Woh lesson assumption hai, aapka data nahi. 100 percent budget zero kar deta hai. Apna target tab likho jab SLI chale.

Intuition: har 1000 mein 1. Yeh measurement nahi.
:::

:::qa
Error budget kya hai?
---
Woh failure jo SLO allow karta hai. Khatam ho to reliability pehle. Blame tool nahi, planning tool hai.

Spent percent yahan nahi. Team ka naam nahi.
:::

:::qa
Window 30d kyun example hai?
---
Books mein common hai. Rolling hai, aage khisakti hai. 7 din ya 28 din aap choose kar sakte ho. Noise percent nahi diya.

Chhoti window noisy, lambi dheemi. Tradeoff hai.
:::

:::qa
CPU page SLO kyun nahi?
---
CPU saturation signal ho sakta hai. User success ratio SLO ke kareeb hai. Pehle SLI, phir alert. Burn rate baad ka idea hai aur sample mein number nahi.

YAML objective assumption hai, alert rule nahi.
:::

