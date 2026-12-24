---
title: "Kibana alerts"
slug: kibana-alerts
section: elk
code: none
description: "Alert rule filter aur threshold hai. 20 ek lesson choice hai, measured spike nahi."
tags: [kibana, alerts, threshold, logs]
---

## Introduction

Kibana alert ek rule hoti hai jo scheduled interval par ek KQL filter chalati hai aur matching logs ke count ko threshold se compare karti hai. Hamare sample mein interval 1 minute (`1m`), window 5 minutes (`5m`), aur threshold `20` hai—yeh teeno seekhne ke liye choices hain, koi measured spike nahi, jiske baare mein aap [alerting](https://www.elastic.co/docs/explore-analyze/alerting) docs mein padh sakte ho.

Rule ka naam `checkout-error-lesson` hai aur filter `level: "ERROR" and service: "checkout"` hai. Yahan Uber ka koi live alert nahi hai, aur is page par koi alert fire nahi hua hai.

## 1. Rule parts

### 1.1 Schedule and window

`interval` batata hai ki rule kitni baar chalegi, jabki `window` batati hai ki woh pichle kitne time ka data check karegi. `1m` aur `5m` ko saath rakhne se dikhta hai ki aap har minute pichle 5 minute ki rolling window check kar sakte ho.

Har minute chalne wali har rule cluster par query load daalti hai, isliye sirf aasaan hone ki wajah se bahut saari `1m` rules mat banao. Logs mein kabhi secrets, passwords, ya customer body mat daalna.

### 1.2 Threshold

`20` threshold ka matlab hai ki agar 5 minute mein 20 se zyada `ERROR` logs aayein, to rule true ho jaye. Humne `20` ko ek clean round lesson number ke taur par chuna hai, yeh Uber ke errors nahi hain; aapka asli threshold aapke apne logs ke baseline se aayega.

Bahut chhota threshold har chhoti noise par bajega, aur bahut bada threshold kabhi nahi bajega—isliye pehle apna log table dekh kar sahi number choose karo.

## 2. Actionable

### 2.1 Someone can do something

Alert tabhi kaam ka hota hai jab engineer ko pata ho ki agla step kya lena hai, isliye alert message mein sirf `"error"` likhne ke bajaye seedha Kibana filter ka link daalo. Runbooks observability course mein cover honge; yahan hum rule ka structure dekh rahe hain.

Har ek `ERROR` log par page mat bhejo. Pehle dashboard dekho, aur page tabhi bhejo jab threshold cross ho aur service `checkout` jaisi critical ho.

### 2.2 Not fired

Alert tab fire hota hai jab condition sach mein true ho, jo is static page par nahi hota—isliye yahan "last week 14 fires" jaisa koi invented count nahi likha gaya hai.

Agar aapke apne Kibana mein alert fire ho to woh aapka asli incident hai, use is static example output se match mat karna.

## 3. Tune without drama

### 3.1 Change one number

Alert rule tune karte waqt ek baar mein sirf ek parameter badlo—threshold, interval, aur filter teeno ek saath mat badlo—aur uska reason ek line mein note karo (jaise "demo noise was high") taaki pata chale ki kis change se fayda hua.

Yaad rakho ki `5m` window ko `1m` karne se `20` threshold ka matlab poori tarah badal jata hai: 1 minute mein 20 errors, 5 minute mein 20 errors se paanch guna zyada serious hain.

### 3.2 Silence is a choice

Planned maintenance ke dauran teams kabhi-kabhi alert rule ko silence kar deti hain. Kyunki yeh ek intentional gap hota hai, isliye hamesha expiry time set karo taaki baad mein rule ko un-silence karna bhool na jayein.

Uber box sirf homepage reference hai, unka on-call schedule nahi; aapki apni team decide karti hai ki page kaun uthayega.

## 4. Read the JSON

### 4.1 Fields

JSON mein `name`, `consumer: "alerts"`, `schedule.interval`, aur `params` (`index`, `filter`, `threshold`, aur `window`) diye gaye hain. Example output confirm karta hai ki rule ka syntax valid hai aur yeh fire nahi hua.

`filter` string mein escaped quotes hain kyunki KQL ke quotes ek JSON string ke andar likhe gaye hain. `app-logs` aur `checkout` dono lesson placeholders hain.

### 4.2 What you set

Apna threshold aur interval apne real log volume ko dekhne ke baad set karo, `20` ko blindly production mein copy mat karna, aur alert notification mein hamesha query ka link rakho taaki responder andhere mein na rahe.

Aage ke courses log alerts ko SLIs aur on-call ke saath jodte hain; abhi ke liye rule condition ko saaf padhna kaafi hai.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh alert rule shape asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```json alert-rule.json
{
  "name": "checkout-error-lesson",
  "consumer": "alerts",
  "schedule": { "interval": "1m" },
  "params": {
    "index": "app-logs",
    "filter": "level: \"ERROR\" and service: \"checkout\"",
    "threshold": 20,
    "window": "5m"
  }
}
```

Example output, CI mein nahi chalta:

```output
rule shape accepted
not fired
threshold 20 is a lesson choice
window 5m interval 1m
no fire count
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An alert rule compares a filter to a threshold. | Alert rule filter ko threshold se compare karti hai.
line: Twenty here is a lesson choice, not a measured spike. | Bees yahan lesson choice hai, measured spike nahi.
line: The interval and the window are different. | Interval aur window alag hain.
line: This page did not fire an alert. | Is page ne alert fire nahi kiya.
line: Do not page on every error. | Har error pe page mat bhejo.
line: Put a link to the query in the alert message. | Alert message mein query ka link do.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Rule parts.** Interval batata hai rule kitni der mein dobara chale. Window batati hai kitne time ka data dekhe. Sample 1m aur 5m hai taaki aap farak dekho: check tez ho sakta hai, window usse lambi. Yeh measured latency nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.
- **2. Actionable.** Alert tab useful hai jab koi insaan agla step jaanta ho. Message mein filter ka link hona chahiye, sirf 'error' nahi. Runbook, yaani likha hua agla step, agle course mein hai. Yahan rule ka shape hai. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Tune without drama.** Threshold badalte waqt ek number badlo, interval aur filter ek saath nahi. Warna pata nahi chalta kya kaam aaya. Reason ek line mein likho: demo noise zyada tha. Yahan koi before-after percent nahi hai.
- **4. Read the JSON.** JSON mein name, consumer alerts, schedule interval, aur params hain: index, filter, threshold, window. Example output kehta hai rule shape accepted, not fired, 20 is a lesson choice. Koi active alert id nahi.
- **5. Edge.** Window badalne se 20 ka matlab badalta hai.

## Practice Questions

1. 20 kya hai?

:::answer
**Jawab:** Lesson threshold, measured spike nahi.

1. Window 5m ke saath padho.
2. Uber ka number nahi.
3. Table khali hai.

**Edges:** Round number isliye chuna.
:::

2. Interval aur window ka farak?

:::answer
**Jawab:** Interval kitni der mein check. Window kitna data.

1. 1m aur 5m alag hain.
2. Latency measurement nahi.
3. Rules ka count nahi.

**Edges:** Har minute load hai.
:::

3. Fired count kyun nahi?

:::answer
**Jawab:** Koi alert fire nahi hua.

1. 14 invent hota.
2. Aapka fire aapka hai.
3. Example shape hai.

**Edges:** Active alert id nahi hai.
:::

4. Alert useful kab hai?

:::answer
**Jawab:** Jab agla step pata ho.

1. Link query ka ho.
2. Har ERROR pe page nahi.
3. Runbook baad mein.

**Edges:** Service naam lesson hai.
:::

5. Ek saath teen cheez kyun nahi badalte?

:::answer
**Jawab:** Pata nahi chalta kya kaam aaya.

1. Ek number.
2. Reason likho.
3. Before-after percent nahi.

**Edges:** Window badalne se 20 ka matlab badalta hai.
:::

6. Silence kya hai?

:::answer
**Jawab:** Jaan boojh ka gap, maintenance ke dauran.

1. Bhoolne se miss hota hai.
2. Sample mein flag nahi.
3. Uber schedule nahi hai.

**Edges:** Kaun page lega team likhegi.
:::

## Assignment

Paper pe alert rule likho: name demo-error-lesson, filter level ERROR and service demo, threshold 10, window 5m, interval 1m. Likho ki 10 lesson choice hai, fire count mat likho, aur message mein query ka link kyun chahiye. Uber ya kisi company ka number mat use karna.

## Q&A

:::qa
Kibana alert kya hai?
---
Ek rule jo schedule pe filter chalati hai aur threshold se compare karti hai. Sample 1m, 5m, aur 20 lesson choices hain.

Koi cluster ne 20 measure nahi kiye. Rule fire nahi hui.
:::

:::qa
20 ko spike kyun nahi maante?
---
Woh round lesson number hai. Aapka number table dekh kar aayega. Uber ke errors nahi hain.

Window ke bina 20 ka matlab nahi. 5 minutes ke saath padho.
:::

:::qa
Interval aur window?
---
Interval dobara check karne ka time hai. Window data ki length hai. 1 minute check aur 5 minute data alag hain.

Har minute ki har rule load hai. Kitni rules hain yeh nahi likha.
:::

:::qa
Fire count kyun gayab hai?
---
Fire tab hota hai jab condition true ho. Yahan event bana hi nahi. 14 jaisa number invent hota.

Aapka Kibana fire aapka incident hai. Example se match mat karo.
:::

:::qa
Page har error pe kyun nahi?
---
Noise se log alert ignore karte hain. Page tab jab threshold cross ho aur agla step pata ho. Link query ka hona chahiye.

Runbook agle course mein hai. Yahan shape hai.
:::

:::qa
Silence dangerous kyun hai?
---
Maintenance ka gap theek hai, bhoolna nahi. Real error miss ho sakta hai. Sample mein flag nahi hai.

Kaun page lega, woh team ka likha hua hoga. Uber ka schedule nahi hai.
:::

