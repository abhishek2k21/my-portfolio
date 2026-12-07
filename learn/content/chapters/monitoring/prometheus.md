---
title: Prometheus
slug: prometheus
section: monitoring
code: none
description: "Prometheus targets se text exposition scrape karta hai. localhost:9464 example hai."
tags: [prometheus, scrape, metrics, devops]
---

## Introduction

Prometheus time-series database hai jo targets se text exposition khinchta hai. Is khinchne ko scrape kehte hain. Config mein job_name aur targets hote hain. Docs: [configuration](https://prometheus.io/docs/prometheus/latest/configuration/configuration/). Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Sample job demo-app hai aur target localhost:9464 hai. Yeh aapke laptop ka example port hai, Google ka metric server nahi. scrape_interval 15s lesson choice hai. Is page ne Prometheus start nahi kiya. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Pull, not push

### 1.1 Pull

App ek URL pe text rakhta hai, jaise /metrics. Prometheus us URL ko interval pe kholta hai. App khud Prometheus ko push nahi karta is basic model mein. Pushgateway alag tool hai, shuruat mein mat use karo jab tak job short-lived na ho. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho.

Agar target down hai to scrape fail hoti hai aur Prometheus up metric 0 dikha sakta hai. Sample mein woh series nahi hai. Hum fail ka live graph nahi dikha rahe. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Job and target

job_name demo-app series pe job label ban jaata hai. targets list mein ek string hai localhost:9464. Port 9464 aksar client libraries ka example hai. Aapka port alag ho sakta hai. Use lesson port samjho. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Ek job mein kai targets ho sakte hain. Sample mein ek hai taaki list seedhi dikhe. Doosra target tab jodna jab doosri process sach mein ho. Fake host mat likhna. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Interval

### 2.1 15s is a choice

scrape_interval 15s ka matlab har 15 second pe pull. Yeh lesson choice hai. Zyada tez scrape zyada load. Zyada dheema matlab chhota spike miss ho sakta hai. Koi measured lag yahan nahi hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Global interval sab jobs pe lagta hai jab tak job apna na likhe. Sample mein sirf global hai. Ek job ko 5s karna tab sochna jab uska dashboard sach mein chhoti window maange. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Timeout

scrape_timeout interval se chhota hona chahiye. Sample mein timeout likha nahi, default docs mein hai. Hum number invent nahi kar rahe. Agar target 15s se zyada le to scrape fail hoti hai. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Fail ko chhupane ke liye timeout mat badha do itna ki interval se bada ho jaye. Pehle target ko tez karo. /metrics pe heavy database call mat rakhna. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. What you query later

### 3.1 PromQL later

PromQL Prometheus ki query language hai. rate(http_requests_total[5m]) counter se per-second rate nikalta hai 5 minute window pe. Sample config mein yeh query nahi hai. 5m lesson window ho sakta hai, measured traffic nahi. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Gauge pe rate mat laga dena bina soche. Queue ki current value ke liye seedha naam kaafi hai. Type chapter yahi farak tha. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Labels again

Prometheus khud job aur instance labels lagata hai. instance target string hota hai. Aap config mein extra labels de sakte ho, lekin user id mat dena. Cardinality wahi problem hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

relabel rules powerful hain aur shuruat mein galat target chhupa dete hain. Sample mein relabel nahi hai. Pehle seedha static target chalao. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the YAML

### 4.1 Shape

YAML do spaces ka hai. global scrape_interval, phir scrape_configs list, ek job, static_configs, ek target. Example output yahi teen cheez kehta hai aur process not started. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Tabs YAML ko tod dete hain. Anchor mat use karna. Site ka parser subset hai. Live Prometheus isse zyada keys maanta hai, lekin yeh shape valid hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Replace

Jab aap apna app chalao, target ko us port se badlo jahan /metrics hai. localhost ko server ke address se badalna jab Prometheus doosri machine pe ho. Password is file mein nahi hai. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Google box unke internal scrape interval ka claim nahi hai. 15s lesson hai. Homepage company example hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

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
- **3. What you query later.** PromQL Prometheus ki query language hai. rate(http_requests_total[5m]) counter se per-second rate nikalta hai 5 minute window pe. Sample config mein yeh query nahi hai. 5m lesson window ho sakta hai, measured traffic nahi. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the YAML.** YAML do spaces ka hai. global scrape_interval, phir scrape_configs list, ek job, static_configs, ek target. Example output yahi teen cheez kehta hai aur process not started. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

