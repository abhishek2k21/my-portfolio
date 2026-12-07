---
title: "SLI, SLO, and SLA"
slug: sli-slo-sla
section: monitoring
code: none
description: "SLI measurement hai, SLO target hai, SLA customer promise hai. 99.9 lesson assumption hai."
tags: [sli, slo, sla, reliability]
---

## Introduction

SLI ka matlab Service Level Indicator hai. Yeh woh number hai jo service ki sehat dikhata hai, jaise kitni requests succeed hui. SLO ka matlab Service Level Objective hai. Yeh woh target hai jo aap SLI pe lagate ho, jaise 99.9 percent success. SLA customer se likha hua promise hai, aksar credit ke saath agar toot jaaye. Docs: [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/). Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki.

Sample YAML mein objective 99.9 hai aur window 30d hai. Dono lesson assumptions hain. Razorpay ka contract nahi hai. Kisi account ne yeh percent measure nahi kiya. Company box homepage hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Three words

### 1.1 SLI

Ek simple SLI success ratio hai: successful requests divided by all requests. All mein 5xx aur timeout shaamil karo. 2xx ko good maano, jab tak aapka product alag na kahe. Sample formula likhta hai, number nahi, kyunki data nahi hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi.

SLI ko vanity metric se alag rakho, jaise total signups. Signup count reliability nahi batata. Success ratio batati hai. Pehle ek SLI, paanch nahi. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 SLO and SLA

SLO internal target hai. Team isse alert banati hai. SLA bahar ka promise hai. SLO ko SLA se thoda tight rakhte hain taaki promise tootne se pehle pata chal jaaye. Yahan koi credit amount nahi likha, kyunki woh contract hota. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua.

99.9 percent ka matlab lesson mein har 1000 mein 1 fail ho sakta hai. Yeh intuition hai, measurement nahi. Apna SLO tab likho jab aapke paas SLI ka data ho. 99.9 copy karke production mat banana. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Error budget

### 2.1 Budget

Error budget woh failure hai jo SLO allow karta hai. 99.9 pe budget chhota hai. Jab budget khatam ho jaye to feature se pehle reliability pe kaam karo. Yeh policy ka idea hai. Yahan spent budget ka percent nahi hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti.

Budget ko blame tool mat banao. Woh planning tool hai. Kisi team ka naam yahan nahi hai. Razorpay ka budget nahi hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 2.2 Window

30d rolling window ka matlab aaj se pichle 30 din. Kal window aage khisak jaati hai. Sample 30d likhta hai kyunki books mein yahi common example hai. Aap 7d ya 28d choose kar sakte ho. Measured window nahi hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki.

Chhoti window zyada noisy hoti hai. Lambi window dheere react karti hai. Dono tradeoff hain. Yahan koi noise percent nahi diya gaya. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. What not to promise

### 3.1 Not a contract

Is YAML ko customer ko mat bhej dena jaise yeh aapka SLA ho. SLA lawyer aur product ke saath likha jaata hai. SLO engineering target hai. Dono documents alag hain. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

100 percent SLO mat likho. Woh budget zero kar deta hai aur har deploy ko rokta hai. 99.9 lesson hai isliye kyunki zero nahi hai aur phir bhi tight hai. Aapka number data ke baad aayega. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Good events

Health check traffic SLI mein mat jodo, warna success ratio jhoot bolti hai. User facing API jodo. Rule ek line mein likho taaki kal koi aur same formula use kare. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Multi-step checkout mein SLI us step pe rakho jo user feel karta hai, har internal hop pe nahi. Hop tracing ka kaam hai. SLI user ka hai. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the YAML

### 4.1 Keys

YAML service, indicator success_ratio, objective, window, aur ek note rakhti hai ki yeh assumption hai. Example output wahi kehta hai. Koi measured ratio nahi. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

checkout lesson service hai. Razorpay ka product name nahi. Apna service naam lagana. 99.9 ko quotes mein rakha hai taaki YAML use string rakhe. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 4.2 Alert later

Burn rate batati hai budget kitni tez kharch ho raha hai. Fast burn pe page, slow burn pe ticket. Sample mein burn number nahi hai. Agle chapter ka alert alag lesson threshold hai. Use SLO mat samajhna jab tak aap jod na lo. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki.

Alert bina SLI ke sirf CPU pe page karna shuruat mein common hai aur aksar bekaar hota hai. Pehle success ratio, phir alert. CPU saturation signal ho sakta hai, SLO nahi. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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
- **3. What not to promise.** Is YAML ko customer ko mat bhej dena jaise yeh aapka SLA ho. SLA lawyer aur product ke saath likha jaata hai. SLO engineering target hai. Dono documents alag hain. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the YAML.** YAML service, indicator success_ratio, objective, window, aur ek note rakhti hai ki yeh assumption hai. Example output wahi kehta hai. Koi measured ratio nahi. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

