---
title: "Golden signals"
slug: golden-signals
section: monitoring
code: none
description: "Latency, traffic, errors, saturation. Sample lines lesson hain, live SRE numbers nahi."
tags: [golden-signals, latency, sre, metrics]
---

## Introduction

Golden signals char core sawal poochhte hain: latency (request mein kitna time laga), traffic (system par kitni demand hai), errors (kitni requests fail hui), aur saturation (resources kitne full hain). Yeh concept Google SRE book se liya gaya hai ([monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/)). Yahan Swiggy ka koi live latency number nahi hai, aur rule simple hai: alert tabhi bajna chahiye jab engineer us par action le sake, har chhote fluctuation par nahi.

Sample text mein `checkout_errors_total 1` aur `http_requests_total 3` dono seekhne ke liye lesson lines hain. Ismein ek `histogram` `TYPE` comment hai lekin buckets nahi hain, jiska matlab hai latency ka type alag hai aur yahan koi `p99` value nahi di gayi hai. Hamesha yaad rakho ki SLI ek measurement hai aur SLO ek target, aur is page ke numbers ko live production scrape mat samajhna.

## 1. Four questions

### 1.1 Latency and traffic

Latency ko seconds mein measure kiya jata hai, jabki traffic ko aksar requests per second ke roop mein dekha jata hai—jo ek counter se calculate hone wala rate hai. Hamare sample mein sirf raw totals hain, rate nahi, isliye `3` ko per second mat padhna. Is number ko sirf ek lesson line samjho, kisi live server ka scrape nahi.

Success latency aur error latency ko alag-alag track karna bahut kaam aata hai, kyunki ek slow error ya fast failure pure average ko bigaad sakta hai. Histogram is cheez ko buckets ke zariye solve karta hai jo hum aage padhenge; abhi ke liye in char sawalon par focus karo aur kisi bhi percentage ko assumption samjho, kisi company ka live SLO nahi.

### 1.2 Errors and saturation

Errors ko hamesha total requests ke ratio mein dekho, sirf raw count par bharosa mat karo. Sample mein `1` error aur `3` requests sirf lesson lines hain, isliye `1/3` ko kisi live system ka failure rate mat samajhna. Metric labels mein kabhi bhi secret ya account ID mat daalna, aur dhyaan rahe ki yeh page Prometheus start nahi karti.

Saturation batata hai ki CPU, memory, ya queue apni limit ke kitne kareeb hai. Queue ek gauge hoti hai, aur 100% CPU ka matlab hamesha yeh nahi hota ki user ko dikkat ho rahi hai. Isliye pehle errors aur latency dekho, aur kisi bhi number ko padhne se pehle uska metric type (counter, gauge, ya histogram) zaroor check karo.

## 2. What to page on

### 2.1 Page errors

Page tabhi bhejo jab error ratio ya latency seedha user ko pareshan kar rahi ho. Saturation par aksar ticket kaafi hota hai, jab tak ki bhari hui queue user ki request ko latka na de. Alert chapter mein bhi humne yahi dekha tha; yahan koi alert fire nahi hua hai aur is site ne Grafana ya Prometheus start nahi kiya hai.

Char signals hone ka matlab yeh nahi ki aap char alag-alag pages bana do. Error aur latency par page rakho aur baaki signals ko dashboard par dikhao, kyunki bahut zyada pages aane par log unhe ignore karne lagte hain. Metric type ka naam verify karne ke liye aap docs link dekh sakte ho.

### 2.2 Missing signal

Agar aap sirf CPU monitor kar rahe ho aur aapke paas koi error metric nahi hai, to aapko user ki asli problem dikh hi nahi rahi hai. Sabse pehle ek error counter add karo; sample mein woh counter sirf ek lesson line hai, koi live app nahi. Alert tabhi bajna chahiye jab us par koi actionable step liya ja sake.

Bina errors ke sirf traffic dekhna bhi adhura hai: agar 100 mein se 50 requests fail ho rahi hain, to dashboard par high traffic aur high errors dono saaf dikhne chahiye. Yahan aisa koi scenario measure nahi hua hai; bas SLI (measurement) aur SLO (target) ko hamesha alag rakhna.

## 3. Units

### 3.1 Names

`http_request_duration_seconds` ek histogram hona chahiye—isliye sample mein uska `TYPE` comment hai—jabki `checkout_errors_total` ek counter hai. Queue ki length ko kabhi seconds mein naam mat do, kyunki galat unit se galat alert banta hai. Yahan diye sabhi numbers sirf lesson lines hain, live server scrape nahi.

Prometheus format mein `HELP` comment optional hota hai; sample mein ek `HELP` line sirf yeh batane ke liye hai ki yeh ek lesson line hai, kisi company ka live documentation nahi.

### 3.2 No p99

`p99` tab calculate hota hai jab histogram buckets maujood hon, lekin is sample mein buckets nahi diye gaye hain—isliye yahan koi `200 ms` `p99` ya Swiggy ka number nahi hai. Metric labels mein secrets ya account IDs se bacho aur yaad rakho ki yahan Prometheus nahi chal raha.

Average latency ko apna primary golden signal mat banao, kyunki ek hi bahut slow request pure average ko upar kheench leti hai. Jab real bucket data ho tab percentile dekhna hamesha behtar hota hai, aur usse pehle metric type zaroor verify karo.

## 4. Read the text

### 4.1 Lines

Text ko upar se neeche padhein to usmein ek `TYPE` histogram comment, ek `HELP` sample line, aur phir do counters hain. Example output saaf kehta hai ki yeh lesson lines hain aur koi live scrape nahi hua, isliye `1` aur `3` ka ratio nikal kar use live mat samajhna.

Dashboard chapter mein hum in signals ko panels mein lagayenge, bina kisi fake number ke. Abhi ke liye in charon signals ke naam yaad rakho aur placeholder values ko real production values se alag samjho.

### 4.2 Order of learning

Ab tak humne metric types, scraping, dashboard, app counter, SLI, alert, aur ab golden signals dekhe hain. Yeh charon signals milkar aapko ek practical checklist dete hain, na ki koi fixed numbers.

Site par Swiggy box sirf ek homepage reference hai, unki order latency ka koi claim nahi. Aap apni demo service par yeh char sawal poochho aur measurement (SLI) aur target (SLO) ko hamesha alag rakho.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh golden signal sample lines asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```text signals.txt
# TYPE http_request_duration_seconds histogram
# HELP checkout_errors_total failed checkouts, sample line
checkout_errors_total 1
http_requests_total 3
```

Example output, CI mein nahi chalta:

```output
checkout_errors_total 1 lesson line
http_requests_total 3 lesson line
no p99 and no scrape
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The four signals are latency, traffic, errors, and saturation. | Char signals latency, traffic, errors, aur saturation hain.
line: Three requests in the sample are a total, not a rate. | Sample ke teen requests total hain, rate nahi.
line: Do not page on every full CPU. | Har full CPU pe page mat karo.
line: There is no p99 on this page. | Is page pe p99 nahi hai.
line: One and three are lesson lines. | Ek aur teen lesson lines hain.
line: Four signals are not four pages. | Char signals char pages nahi hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Four questions.** Latency seconds mein hoti hai. Traffic requests per second ho sakta hai, lekin woh rate hai jo counter se nikalta hai. Sample mein sirf totals hain, rate nahi. 3 ko per second mat padhna. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. What to page on.** Page tab jab error ratio ya latency user ko dukh de. Saturation pe aksar ticket kaafi hai, jab tak queue user ko wait na kara de. Alert chapter yahi kehta tha. Yahan koi fire nahi. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki.
- **3. Units.** http_request_duration_seconds histogram hona chahiye, sample mein TYPE comment hai. checkout_errors_total counter hai. Queue ko seconds mat naam do. Unit galat hone se alert galat hota hai.
- **4. Read the text.** Text mein TYPE histogram, HELP sample line, phir do counters. Example output lesson lines kehta hai aur no scrape. 1 aur 3 ko ratio mat bana ke live bolo. Neeche ka output example hai.
- **5. Edge.** Errors ko total requests se ratio mein dekho, sirf count se nahi.

## Practice Questions

1. Char signals ke naam?

:::answer
**Jawab:** Latency, traffic, errors, saturation.

1. Latency time hai.
2. Traffic demand hai.
3. Saturation full resource hai.

**Edges:** Char pages nahi.
:::

2. 3 per second kyun nahi?

:::answer
**Jawab:** Woh total lesson line hai.

1. Rate nahi nikala.
2. 1 error bhi lesson hai.
3. Ratio live nahi.

**Edges:** Histogram buckets nahi hain.
:::

3. CPU page kyun nahi?

:::answer
**Jawab:** User pain errors aur latency mein dikhta hai.

1. Saturation ticket ho sakti hai.
2. Queue wait alag hai.
3. Fire yahan nahi.

**Edges:** Sirf CPU adhura hai.
:::

4. Average latency kyun nahi?

:::answer
**Jawab:** Ek lambi request use kheenchti hai.

1. Percentile data maangta hai.
2. p99 yahan nahi.
3. Swiggy number nahi.

**Edges:** TYPE comment buckets nahi.
:::

5. Health check signal hai?

:::answer
**Jawab:** Nahi. User facing errors signal hain.

1. Health check SLI mein bhi nahi.
2. Traffic user demand hai.
3. Sample app nahi hai.

**Edges:** Checklist number nahi hai.
:::

6. HELP line kya hai?

:::answer
**Jawab:** Optional comment jo sample kehti hai.

1. Company ne nahi likha.
2. TYPE histogram hai.
3. Scrape nahi hua.

**Edges:** Do counters lesson hain.
:::

## Assignment

Paper pe char signals likho aur har ek ka ek metric naam: latency seconds, traffic requests_total, errors errors_total, saturation queue gauge. Likho ki koi rate ya p99 nahi likhna. 1 aur 3 ko lesson lines kaho. Page sirf user pain pe rakho.

## Q&A

:::qa
Golden signals kya hain?
---
Latency, traffic, errors, saturation. Yeh char sawal user ki sehat ke hain. SRE book ka idea hai. Swiggy ka number nahi.

Sample lines 1 aur 3 lesson hain. Rate nahi nikala gaya.
:::

:::qa
Traffic aur counter?
---
Traffic demand hai. Counter total rakhta hai. Per second rate alag function hai jo yahan nahi chala. 3 total hai.

Latency seconds hai. Unit mix mat karo.
:::

:::qa
Errors ko ratio kyun?
---
Sirf count traffic ke bina adhura hai. 1 aur 3 lesson text hain. Unka ratio live claim nahi karna.

Health checks ko error signal mat banao.
:::

:::qa
Saturation pe page kyun nahi?
---
CPU full hamesha user pain nahi. Ticket kaafi ho sakta hai jab tak queue wait na kare. Page error ya latency pe rakho.

Char signals char pages nahi hain.
:::

:::qa
p99 gayab kyun?
---
Buckets nahi hain. Average dhoka hai. Koi 200 ms nahi likha. Data nahi hai.

TYPE comment sirf type batata hai.
:::

:::qa
Checklist number kyun nahi?
---
Char naam hain, measurement nahi. Order of chapters yaad dilata hai. Aapka demo service pe sawal poochho.

Homepage company example hai.
:::

