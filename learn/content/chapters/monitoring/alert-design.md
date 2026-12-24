---
title: "Alert design"
slug: alert-design
section: monitoring
code: none
description: "Alert symptom pe bajta hai, for 10m flap kam karta hai. 5 lesson threshold hai."
tags: [alerts, prometheus, page, symptom]
---

## Introduction

Ek achha alert hamesha user-facing symptom batata hai—jaise checkout errors high—na ki koi internal cause jaise disk 80% full. Jab alert symptom par hota hai, to on-call engineer turant user ke liye action le sakta hai, jabki cause-based alerts ko log aksar ignore kar dete hain. Hamare sample rule `CheckoutErrorsHigh` mein `expr` hai `checkout_errors > 5`, jahan `5` sirf seekhne ke liye ek lesson threshold hai, kisi live system ya PhonePe ka measured error nahi. Docs link isliye diya gaya hai taaki aap metric type ka naam khud verify kar sakein.

`for: 10m` ka matlab hai ki condition ko lagatar 10 minute tak true rehna hoga, tabhi alert fire hoga. Isse bekaar ka flapping kam hota hai. `10m` bhi sirf ek lesson choice hai, aur is page par na to Prometheus start hua hai aur na hi koi alert fire hua hai. Alert rules aapke Prometheus config ke saath rakhe jaate hain, aur main rule yahi hai ki alert tabhi bajna chahiye jab engineer kuch action le sake, har chhote fluctuation par nahi.

## 1. Symptom first

### 1.1 User

Checkout errors high hona ek clear symptom hai, jabki disk full hona ek cause hai jo hamesha seedha user ko nahi dikhta. Isliye sabse pehle apne SLI ke kareeb ka alert likho, kyunki CPU alerts aksar bahut noisy hote hain. Yaad rakho ki SLI ek measurement hai aur SLO uska target—dono ko ek hi cheez mat samajhna.

`summary` annotation mein saaf likho ki kya hua hai aur engineer ko sabse pehle kahan dekhna chahiye. Sample summary mein lesson threshold ka zikr hai, aur runbook link agle course mein cover hoga—yahan sirf uska basic idea dikhaya gaya hai. Is example ke numbers ko ek learning placeholder samjho, kisi live server ka scrape nahi.

### 1.2 Severity

`severity: page` sirf tab lagao jab user impact ho raha ho aur kisi ko turant action lena pade. Jo kaam subah ya working hours tak wait kar sakta hai, uske liye ticket bhejna behtar hai. Sample mein label `page` rakha gaya hai kyunki `CheckoutErrorsHigh` seedha checkout failure dikhata hai, lekin har rule ko page mat banao. Agar kisi example mein percentage dikhe, to use ek assumption samjho, kisi company ka real SLO nahi.

PhonePe ka actual on-call rota yahan nahi hai; yeh label sirf samjhane ke liye hai. Real setup mein aapki team `page` aur `ticket` ko alag-alag notification channels par bhejti hai, jinka naam yahan nahi diya gaya hai. Metric labels mein kabhi bhi secret ya account ID mat daalna, aur dhyaan rakho ki yeh page Prometheus start nahi karti.

## 2. for and threshold

### 2.1 Flap

Agar `for` na lagayein, to ek single scrape ka spike bhi page bhej dega aur agle hi minute resolve ho jayega, jisse logs mein alert storm ban jata hai. `for: 10m` is storm ko rokta hai, aur aap apni service ke hisaab se `2m` ya `15m` bhi choose kar sakte ho. Yahan koi measured flap count nahi hai; bas number dekhne se pehle yeh zaroor dekho ki metric ka type counter, gauge, ya histogram mein se kya hai.

Doosri taraf, bahut lamba `for` rakhne se aapko real outage ke baare mein bahut der se pata chalega, tab tak user 30 minute se pareshan ho chuka hoga. Isliye `for` ko hamesha SLO window se chhota rakho—yahan ka `10m` sample SLO chapter ke `30d` window se bilkul alag cheez hai. Neeche diya gaya output sirf ek example hai, kyunki is site ne Grafana ya Prometheus process start nahi kiya hai.

### 2.2 Threshold 5

`checkout_errors > 5` mein `5` sirf ek round lesson number hai; aapka asli threshold aapki service ke baseline table se aayega, isliye `5` ko production value mat maan lena. Yahan `expr` ko quotes mein string ki tarah likha gaya hai taaki YAML parser `>` ko block fold na samajh le.

Threshold aur `for` dono ko kabhi ek saath mat badlo, warna aapko pata hi nahi chalega ki noise kis change ki wajah se kam hua. Ek baar mein ek hi change karo aur uska clear reason note karo. Yahan koi before-after percentage compare nahi kiya gaya hai, aur yeh example sirf seekhne ke liye hai.

## 3. What the rule is not

### 3.1 Not an incident

Yeh YAML sirf ek alert rule ka structure dikhata hai; alert tabhi fire hota hai jab Prometheus condition ko true dekhe. Kyunki yahan Prometheus run hi nahi hua, isliye humne fire count `0` bhi nahi likha hai—warna `0` bhi ek live reading jaisa lagta. SLI aur SLO ka farak hamesha clear rakho: ek measurement hai aur doosra target.

Aapka asli incident tab shuru hota hai jab Alertmanager se message aata hai, isliye use is static example se match mat karo. Example output bas itna dikhata hai ki rule ka syntax aur shape valid hai, aur ismein diye numbers kisi live server ke scrape nahi hain.

### 3.2 Group

`groups` ke andar `checkout` naam ka ek group hai aur usmein ek rule hai. Production mein Prometheus kai rule files load karta hai, jabki yeh sample sirf ek file par focus karta hai taaki aap pehla rule achhe se samajh sakein. Agar kisi example mein percentage aaye, to use sirf seekhne ka assumption samjho.

Rule ka naam `CheckoutErrorsHigh` aapke logs aur alerts mein dikhega, isliye `step1` jaise vague naam ke bajaye seedha symptom batane wala naam rakho. Metric labels mein secrets ya account IDs se hamesha bacho.

## 4. Read the YAML

### 4.1 Lines

YAML ko padhte waqt paanch cheezein dekho: alert ka naam, quoted `expr` string, `for: 10m`, `severity: page` label, aur `summary` annotation. Example output batata hai ki alert fire nahi hua hai aur `5` ko ek lesson threshold kehta hai. Number par bharosa karne se pehle metric type (counter, gauge, ya histogram) zaroor check karo.

YAML mein indentation do spaces ki hoti hai, aur `expr` ko quotes mein isliye rakha gaya hai taaki `>` akela line par rehkar YAML fold na ban jaye. Neeche diya output sirf ek example hai.

### 4.2 Connect to SLO

Is rule ko jaan-boojhkar abhi SLO burn rate se nahi joda gaya hai, taaki aap pehle symptom aur `for` duration ko samajh sakein. Jab aapka SLI sahi se chalne lage, tab aap burn-rate alert likh sakte ho; is sample mein koi burn number nahi hai.

Dono chapters ke numbers ka role alag hai: `99.9` ek availability assumption hai aur `5` ek lesson threshold. Bina real data ke in dono ko ek math mein mat milao, aur yaad rakho ki alert tabhi bajna chahiye jab engineer us par koi action le sake.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Prometheus alert rule asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```yaml alerts.yml
groups:
  - name: checkout
    rules:
      - alert: CheckoutErrorsHigh
        expr: "checkout_errors > 5"
        for: 10m
        labels:
          severity: page
        annotations:
          summary: "Checkout errors stayed above the lesson threshold"
```

Example output, CI mein nahi chalta:

```output
rule CheckoutErrorsHigh
not fired
threshold 5 is a lesson choice
for 10m is a lesson choice
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Page on a symptom, not on every CPU spike. | Symptom pe page karo, har CPU spike pe nahi.
line: for 10m is a lesson wait, not a measured flap. | for 10m lesson wait hai, measured flap nahi.
line: The threshold 5 is a lesson choice. | Threshold 5 lesson choice hai.
line: This page did not fire an alert. | Is page ne alert fire nahi kiya.
line: Not every rule should wake someone at night. | Har rule ko raat ko nahi jagana chahiye.
line: Change one number at a time. | Ek waqt pe ek number badlo.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Symptom first.** Checkout errors high ek symptom hai. Disk full ek cause ho sakta hai, lekin disk full hamesha user ko nahi dikhta. Pehle SLI ke kareeb ka alert likho. CPU page aksar noisy hota hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. for and threshold.** Bina for ke ek scrape ka spike page bhej deta hai aur agle minute resolved. Log mein alert storm hota hai. for us storm ko kam karta hai. 10m lesson hai. 2m ya 15m aap choose kar sakte ho. Measured flap count nahi hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho.
- **3. What the rule is not.** YAML rule ka shape hai. Fire tab hota hai jab Prometheus condition true dekhe. Yahan Prometheus nahi chala. Isliye fire count 0 bhi nahi likha, kyunki 0 bhi reading hoti. SLI measurement hai. SLO target hai. Dono ko ek mat bolo.
- **4. Read the YAML.** Padho: alert name, expr string, for 10m, label severity page, annotation summary. Example output not fired kehta hai aur 5 ko lesson threshold kehta hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho.
- **5. Edge.** Summary mein kahan dekho likho.

## Practice Questions

1. Symptom aur cause?

:::answer
**Jawab:** Symptom user dekhta hai. Cause andar ka reason hai.

1. Page symptom pe.
2. Disk full hamesha user nahi.
3. CPU noisy ho sakta hai.

**Edges:** Summary mein kahan dekho likho.
:::

2. for 10m kya karta hai?

:::answer
**Jawab:** Condition ko 10 minute true rakhta hai, flap kam.

1. Bina for ke storm.
2. 10m lesson hai.
3. Flap count nahi.

**Edges:** Bahut lamba for dheere batata hai.
:::

3. 5 kya hai?

:::answer
**Jawab:** Lesson threshold, measured error nahi.

1. PhonePe ka number nahi.
2. Table se apna lo.
3. Expr string hai.

**Edges:** for ke saath ek saath mat badlo.
:::

4. severity page kab?

:::answer
**Jawab:** Jab user impact ho aur action turant ho.

1. Ticket wait kar sakta hai.
2. Har rule page nahi.
3. Rota yahan nahi.

**Edges:** Channel name nahi hai.
:::

5. Fire count kyun nahi?

:::answer
**Jawab:** Prometheus chala hi nahi.

1. 0 bhi reading hoti.
2. Aapka message aapka hai.
3. Example shape hai.

**Edges:** Alertmanager yahan nahi chala.
:::

6. SLO se yeh rule alag kyun hai?

:::answer
**Jawab:** Pehle symptom aur for. Burn baad mein.

1. 99.9 aur 5 alag hain.
2. Bina data ke math nahi.
3. Burn number nahi.

**Edges:** Naam symptom bole.
:::

## Assignment

Paper pe ek alert likho: naam DemoLatencyHigh, expr demo_latency_seconds > 2, for 5m, severity ticket. Likho ki 2 aur 5m lesson choices hain, fire count mat likho, aur yeh ticket kyun hai page nahi. PhonePe ka number mat use karna.

## Q&A

:::qa
Alert design ka pehla rule?
---
Symptom pe bajao, cause pe nahi. User impact dikhe aur koi action le sake. Har CPU spike page nahi hai.

Sample CheckoutErrorsHigh symptom hai. 5 lesson threshold hai.
:::

:::qa
for kyun hai?
---
Ek scrape ka spike page na bheje. 10 minute true rehna lesson choice hai. Flap count measure nahi hua.

Bahut lamba for outage ko dheere batata hai. SLO window se chhota rakho.
:::

:::qa
5 ko production kyun nahi?
---
Round lesson number hai. Aapka threshold aapke table se aayega. PhonePe ka error count nahi hai.

Expr quotes mein hai taaki YAML > ko fold na samjhe.
:::

:::qa
Page aur ticket?
---
Page raat ko jagata hai, turant action. Ticket subah tak wait kar sakta hai. Har rule page nahi hona chahiye.

On-call rota is chapter mein nahi hai. Label lesson hai.
:::

:::qa
Fire count gayab kyun?
---
Rule chali hi nahi. 0 bhi reading hoti, isliye nahi likha. Aapka Alertmanager message aapka hai.

Example output sirf itna kehta hai ki rule ka shape accepted hai.
:::

:::qa
Burn-rate yahan kyun nahi?
---
Pehle symptom aur for seekho. Burn tab jab SLI chal raha ho. 99.9 aur 5 ko bina data ke ek math mat banao.

Sample burn number nahi deta.
:::

