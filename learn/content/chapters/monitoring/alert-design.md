---
title: "Alert design"
slug: alert-design
section: monitoring
code: none
description: "Alert symptom pe bajta hai, for 10m flap kam karta hai. 5 lesson threshold hai."
tags: [alerts, prometheus, page, symptom]
---

## Introduction

Achha alert symptom batata hai, jaise checkout errors high, cause nahi, jaise disk 80. Symptom pe insaan user ko dekh kar kaam karta hai. Cause pe aksar koi page ignore karta hai. Sample rule CheckoutErrorsHigh hai. expr checkout_errors > 5 hai. 5 lesson choice hai, PhonePe ka measured error nahi. Docs link isliye hai taaki metric type ka naam aap khud check kar sako.

for: 10m ka matlab condition 10 minute tak true rahe tab hi alert fire ho. Yeh flap kam karta hai. 10m bhi lesson choice hai. Is page ne Prometheus start nahi kiya aur koi alert fire nahi hua. Docs alert rules Prometheus config ke saath aate hain. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi.

## 1. Symptom first

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Symptom first
subtitle: Jaise PhonePe user impact dikhaye
nodes: Symptom | Cause | Page
captions: symptom | cause | page
pill: ok | focus
step: 1. Symptom | Symptom user dekhta hai. | focus: 0
step: 2. Cause | Cause andar ka reason hai. | focus: 1
step: 3. Page | Page symptom pe. | focus: 2
:::

### 1.1 User

:::steps
title: User
subtitle: Jaise PhonePe aur User
nodes: Symptom | Cause | Page
captions: symptom | cause | page
pill: ok | focus
step: 1. Symptom | Symptom user dekhta hai. | focus: 0
step: 2. Cause | Cause andar ka reason hai. | focus: 1
step: 3. Page | Page symptom pe. | focus: 2
:::

Checkout errors high ek symptom hai. Disk full ek cause ho sakta hai, lekin disk full hamesha user ko nahi dikhta. Pehle SLI ke kareeb ka alert likho. CPU page aksar noisy hota hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Summary annotation mein likho kya hua aur kahan dekho. Sample summary lesson threshold kehta hai. Runbook link baad ke course mein hai. Yahan link ka idea hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Severity

:::steps
title: Severity
subtitle: Jaise PhonePe aur Severity
nodes: Page | Ticket | Choose
captions: page | ticket | choose
pill: ok | focus
step: 1. Page | Page raat ko jagata hai. | focus: 0
step: 2. Ticket | Ticket subah kaafi hai. | focus: 1
step: 3. Choose | Choose symptom se. | focus: 2
:::

severity page sirf tab jab user impact ho aur koi turant action le sake. Ticket us cheez ke liye hai jo wait kar sakti hai. Sample label page hai kyunki naam CheckoutErrorsHigh hai. Har rule ko page mat banao. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi.

PhonePe ka on-call rota yahan nahi hai. Label lesson hai. Apni team page aur ticket alag channel pe bhejti hai. Yahan channel name nahi hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. for and threshold

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: for and threshold
subtitle: Jaise PhonePe 10 minutes dikhaye
nodes: Spike | For | Quiet
captions: spike | for | quiet
pill: ok | focus
step: 1. Spike | Spike ek scrape hai. | focus: 0
step: 2. For | For 10m wait hai. | focus: 1
step: 3. Quiet | Quiet flap kam hai. | focus: 2
:::

### 2.1 Flap

:::steps
title: Flap
subtitle: Jaise PhonePe aur Flap
nodes: Spike | For | Quiet
captions: spike | for | quiet
pill: ok | focus
step: 1. Spike | Spike ek scrape hai. | focus: 0
step: 2. For | For 10m wait hai. | focus: 1
step: 3. Quiet | Quiet flap kam hai. | focus: 2
:::

Bina for ke ek scrape ka spike page bhej deta hai aur agle minute resolved. Log mein alert storm hota hai. for us storm ko kam karta hai. 10m lesson hai. 2m ya 15m aap choose kar sakte ho. Measured flap count nahi hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho.

Bahut lamba for real outage ko dheere batata hai. User 30 minute wait kar chuka hota hai. for ko SLO window se chhota rakho. Sample 10m hai, SLO chapter ka 30d alag cheez hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Threshold 5

:::steps
title: Threshold 5
subtitle: Jaise PhonePe aur Threshold 5
nodes: Five | Tune | One
captions: five | tune | one
pill: ok | focus
step: 1. Five | Five lesson hai. | focus: 0
step: 2. Tune | Tune ek change. | focus: 1
step: 3. One | One cheez ek waqt. | focus: 2
:::

checkout_errors > 5 ka 5 round lesson number hai. Aapka threshold table dekh kar aayega. 5 ko production mat banana. Expr string mein hai taaki > YAML fold na bane. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Threshold aur for ek saath mat badalna. Pata nahi chalega kya kaam aaya. Ek change, ek reason line. Before-after percent yahan nahi hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. What the rule is not

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: What the rule is not
subtitle: Jaise PhonePe not fired dikhaye
nodes: Rule | Fire | Count
captions: rule | fire | count
pill: ok | focus
step: 1. Rule | Rule config hai. | focus: 0
step: 2. Fire | Fire event hota. | focus: 1
step: 3. Count | Count nahi likha. | focus: 2
:::

### 3.1 Not an incident

:::steps
title: Not an incident
subtitle: Jaise PhonePe aur Not an incident
nodes: Rule | Fire | Count
captions: rule | fire | count
pill: ok | focus
step: 1. Rule | Rule config hai. | focus: 0
step: 2. Fire | Fire event hota. | focus: 1
step: 3. Count | Count nahi likha. | focus: 2
:::

YAML rule ka shape hai. Fire tab hota hai jab Prometheus condition true dekhe. Yahan Prometheus nahi chala. Isliye fire count 0 bhi nahi likha, kyunki 0 bhi reading hoti. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Aapka alertmanager message aapka incident hai. Use is example se match mat karo. Example shape accepted kehta hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 3.2 Group

:::steps
title: Group
subtitle: Jaise PhonePe aur Group
nodes: Name | Rules | File
captions: name | rules | file
pill: ok | focus
step: 1. Name | Name checkout hai. | focus: 0
step: 2. Rules | Rules list hai. | focus: 1
step: 3. File | File YAML hai. | focus: 2
:::

groups ke andar ek group checkout hai aur ek rule hai. Prometheus kai files load karta hai. Sample ek file hai. Doosra rule tab jodna jab pehla samajh aa jaye. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Rule ka naam CheckoutErrorsHigh log mein dikhega. step1 mat rakhna. Naam symptom bole. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the YAML

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Read the YAML
subtitle: Jaise PhonePe ek rule dikhaye
nodes: Alert | Expr | For
captions: alert | expr | for
pill: ok | focus
step: 1. Alert | Alert naam hai. | focus: 0
step: 2. Expr | Expr condition hai. | focus: 1
step: 3. For | For wait hai. | focus: 2
:::

### 4.1 Lines

:::steps
title: Lines
subtitle: Jaise PhonePe aur Lines
nodes: Alert | Expr | For
captions: alert | expr | for
pill: ok | focus
step: 1. Alert | Alert naam hai. | focus: 0
step: 2. Expr | Expr condition hai. | focus: 1
step: 3. For | For wait hai. | focus: 2
:::

Padho: alert name, expr string, for 10m, label severity page, annotation summary. Example output not fired kehta hai aur 5 ko lesson threshold kehta hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

YAML do spaces. expr quotes mein hai. Greater-than ko akela line pe mat chhodna warna parser use fold samajh sakta hai. Humne string rakhi hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Connect to SLO

:::steps
title: Connect to SLO
subtitle: Jaise PhonePe aur Connect to SLO
nodes: SLI | Burn | Later
captions: sli | burn | later
pill: ok | focus
step: 1. SLI | SLI pehle hai. | focus: 0
step: 2. Burn | Burn baad mein. | focus: 1
step: 3. Later | Later jodna. | focus: 2
:::

Yeh rule seedha SLO se juda hua nahi hai. Woh jaan boojh kar hai. Pehle symptom aur for seekho. Burn-rate alert tab likhna jab SLI chal raha ho. Sample burn number nahi deta. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Dono chapters ke numbers alag hain: 99.9 assumption, 5 lesson threshold. Unhe ek math mat bana dena bina data ke. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Config
subtitle: Jaise PhonePe config file padhe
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
subtitle: Jaise PhonePe config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Jaise PhonePe ek command chalaye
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
- **3. What the rule is not.** YAML rule ka shape hai. Fire tab hota hai jab Prometheus condition true dekhe. Yahan Prometheus nahi chala. Isliye fire count 0 bhi nahi likha, kyunki 0 bhi reading hoti. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the YAML.** Padho: alert name, expr string, for 10m, label severity page, annotation summary. Example output not fired kehta hai aur 5 ko lesson threshold kehta hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

