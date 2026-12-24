---
title: Prometheus
slug: prometheus
section: monitoring
code: none
description: "Prometheus targets se text exposition scrape karta hai. localhost:9464 example hai."
tags: [prometheus, scrape, metrics, devops]
---

## Introduction

Prometheus ek time-series database hai jo configured targets se regular interval par text exposition pull karta hai, aur is process ko scraping kehte hain. Ek basic config mein `job_name` aur `targets` hote hain, jinke baare mein aap [configuration](https://prometheus.io/docs/prometheus/latest/configuration/configuration/) docs mein padh sakte hain. Yahan diye sabhi examples sirf seekhne ke liye hain, kisi live production system ke nahi.

Hamare sample config mein job `demo-app` hai aur target `localhost:9464` hai—jo laptop par ek example port hai, Google ka koi metrics server nahi. `scrape_interval: 15s` bhi ek lesson choice hai, aur yeh page Prometheus start nahi karti.

## 1. Pull, not push

### 1.1 Pull

Aapka application `/metrics` jaise URL par text format mein metrics serve karta hai, aur Prometheus har interval par us URL ko fetch karta hai. Is basic pull model mein app khud Prometheus ko data push nahi karta; Pushgateway ek alag tool hai jo sirf short-lived batch jobs ke liye use hota hai.

Agar target down ho jaye to scrape fail ho jati hai aur Prometheus `up` metric ko `0` dikha sakta hai. Hamare static sample mein woh series nahi hai, kyunki is site ne Grafana ya Prometheus start nahi kiya hai.

### 1.2 Job and target

`job_name: demo-app` har scraped series par ek `job` label laga deta hai, jabki `targets` list mein `"localhost:9464"` diya gaya hai. Port `9464` client libraries ke liye ek common example port hai, halanki aapke app ka port alag ho sakta hai.

Ek job ke andar kai targets ho sakte hain, lekin sample mein ek hi target rakha gaya hai taaki config saaf aur simple rahe. Doosra target tabhi add karo jab sach mein doosra process chal raha ho, kabhi fake host mat likhna.

## 2. Interval

### 2.1 15s is a choice

`scrape_interval: 15s` ka matlab hai har 15 second mein metrics pull karna. Zyada tez scrape karne se CPU aur network load badhta hai, jabki zyada slow scrape se chhote traffic spikes miss ho sakte hain.

`global` interval sabhi jobs par lagu hota hai jab tak koi job apna alag interval na likhe. Is sample mein sirf global setting hai; kisi ek job ke liye `5s` tabhi rakho jab uske dashboard ko sach mein itni chhoti window chahiye ho.

### 2.2 Timeout

`scrape_timeout` hamesha `scrape_interval` se chhota hona chahiye. Sample mein timeout nahi likha gaya hai isliye yeh docs ke default par chalta hai; agar target interval se zyada time le le to scrape fail ho jati hai.

Failure ko chhupane ke liye timeout ko interval se bada mat karo, balki pehle apne target ko fast banao aur `/metrics` endpoint par heavy database calls mat chalao.

## 3. What you query later

### 3.1 PromQL later

PromQL Prometheus ki query language hai—jaise `rate(http_requests_total[5m])` ek counter se 5-minute window par per-second rate nikalta hai. Yeh query is sample config ka hissa nahi hai, aur `5m` sirf ek example window hai.

Gauge par bina soche `rate()` mat lagao; queue ki current length dekhne ke liye seedha gauge ka naam query karna kaafi hota hai.

### 3.2 Labels again

Prometheus khud har series par `job` aur `instance` labels lagata hai, jahan `instance` target address hota hai. Aap config mein extra labels add kar sakte ho, lekin `user_id` jaise high-cardinality fields kabhi mat daalna.

Relabeling rules bahut powerful hote hain, lekin shuruat mein woh galat target ko chhupa sakte hain. Isliye sample mein koi relabeling nahi hai taaki aap pehle ek seedha static target chala sakein.

## 4. Read the YAML

### 4.1 Shape

YAML mein do spaces ki indentation use hui hai: upar `global.scrape_interval`, phir `scrape_configs` list, ek job, `static_configs`, aur ek target. Example output inhi cheezon ko confirm karta hai aur batata hai ki Prometheus process start nahi hua hai.

Tabs YAML ko tod dete hain, aur YAML anchors se bhi bacho kyunki kai parsers unhe support nahi karte. Live Prometheus isse zyada keys accept karta hai, lekin yeh minimal shape bilkul valid hai.

### 4.2 Replace

Jab aap apna app chalayein, to target ko us port se badal dein jahan `/metrics` serve ho raha hai, aur agar Prometheus kisi doosri machine par ho to `localhost` ki jagah server ka address daalein.

Homepage par Google box unke internal scrape interval ka koi claim nahi hai; `15s` sirf seekhne ke liye ek starting point hai, aur metric labels mein secrets kabhi mat daalna.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Prometheus scrape config asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```yaml prometheus.yml
global:
  scrape_interval: 15s
scrape_configs:
  - job_name: demo-app
    static_configs:
      - targets:
          - "localhost:9464"
```

Example output, CI mein nahi chalta:

```output
job demo-app
target localhost:9464
interval 15s lesson choice
process not started
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A scrape is Prometheus pulling text from a target. | Scrape Prometheus ka target se text pull hai.
line: Fifteen seconds here is a lesson interval. | Pandrah second yahan lesson interval hai.
line: localhost:9464 is an example port. | localhost:9464 example port hai.
line: Do not put rate on a gauge without thinking. | Gauge pe bina soche rate mat lagao.
line: This page did not start Prometheus. | Is page ne Prometheus start nahi kiya.
line: Keep the YAML in two spaces, with no tabs. | YAML do spaces mein rakho, tab nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pull, not push.** App ek URL pe text rakhta hai, jaise /metrics. Prometheus us URL ko interval pe kholta hai. App khud Prometheus ko push nahi karta is basic model mein. Pushgateway alag tool hai, shuruat mein mat use karo jab tak job short-lived na ho. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho.
- **2. Interval.** scrape_interval 15s ka matlab har 15 second pe pull. Yeh lesson choice hai. Zyada tez scrape zyada load. Zyada dheema matlab chhota spike miss ho sakta hai. Koi measured lag yahan nahi hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. What you query later.** PromQL Prometheus ki query language hai. rate(http_requests_total[5m]) counter se per-second rate nikalta hai 5 minute window pe. Sample config mein yeh query nahi hai. 5m lesson window ho sakta hai, measured traffic nahi. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho.
- **4. Read the YAML.** YAML do spaces ka hai. global scrape_interval, phir scrape_configs list, ek job, static_configs, ek target. Example output yahi teen cheez kehta hai aur process not started. SLI measurement hai. SLO target hai. Dono ko ek mat bolo.
- **5. Edge.** Target down ka graph nahi dikhaya.

## Practice Questions

1. Scrape kya hai?

:::answer
**Jawab:** Prometheus ka pull of text exposition.

1. App push nahi karta basic model mein.
2. Pushgateway baad mein.
3. Yahan process nahi chala.

**Edges:** Target down ka graph nahi dikhaya.
:::

2. 9464 kya hai?

:::answer
**Jawab:** Lesson port, Google ka server nahi.

1. Aapka port alag ho sakta hai.
2. Job demo-app hai.
3. Ek target kaafi hai abhi.

**Edges:** Fake host mat likho.
:::

3. 15s measurement hai?

:::answer
**Jawab:** Nahi. Lesson interval hai.

1. Tez scrape zyada load.
2. Lag number nahi.
3. Global sab jobs pe lagta hai.

**Edges:** Timeout interval se chhota rakho.
:::

4. rate gauge pe kyun nahi?

:::answer
**Jawab:** Gauge current value hai.

1. Counter pe rate chalta hai.
2. 5m window choice hai.
3. Query config mein nahi hai.

**Edges:** Type chapter wahi farak tha.
:::

5. instance label kaun lagata hai?

:::answer
**Jawab:** Prometheus, target string se.

1. User id mat jodo.
2. Relabel shuru mein nahi.
3. Cardinality wahi problem hai.

**Edges:** Sample mein extra labels nahi.
:::

6. YAML mein tab kyun nahi?

:::answer
**Jawab:** Parser tabs reject karta hai.

1. Do spaces.
2. Anchor nahi.
3. Live Prometheus zyada keys maan sakta hai.

**Edges:** Shape valid hai.
:::

## Assignment

Paper pe scrape config likho: interval 30s, job demo-web, target localhost:8080. Likho ki 30s lesson choice hai aur 8080 aapka port ho sakta hai. PromQL rate mat likhna. Password mat likhna. Do spaces sochna. Yeh file process start nahi karegi, sirf shape hai.

## Q&A

:::qa
Prometheus scrape kya karta hai?
---
Woh target ke text exposition ko interval pe pull karta hai aur store karta hai. Basic model mein app push nahi karta.

Sample localhost:9464 aur 15s lesson hain. Process start nahi hua.
:::

:::qa
15s ko lag kyun nahi maante?
---
Woh interval choice hai, measured delay nahi. Tez scrape load badhati hai. Dheema spike miss kar sakta hai.

Timeout alag hai aur sample mein likha nahi. Default docs mein hai.
:::

:::qa
Job aur target?
---
Job naam hai jo label banta hai. Target host:port hai jahan text milta hai. Ek job mein kai targets ho sakte hain. Sample mein ek hai.

Doosra target tab jodna jab process sach mein ho.
:::

:::qa
rate() is config mein kyun nahi?
---
Config scrape ke liye hai. Query baad mein chalti hai. rate counter pe window leta hai. Gauge pe seedha naam kaafi hai.

5m window measured traffic nahi hai, sirf lesson choice hai.
:::

:::qa
Relabel shuru mein kyun nahi?
---
Woh target ko chhupa sakta hai. Pehle static target seedha chalao. Extra labels mein user id mat dena.

job aur instance Prometheus khud lagata hai.
:::

:::qa
Google ka interval hai kya?
---
Nahi. Homepage company example hai. 15s lesson choice hai. Unka internal config yahan nahi hai.

Password file mein nahi. Port aapka ho sakta hai.
:::

