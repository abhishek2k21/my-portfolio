---
title: "A starter dashboard"
slug: starter-dashboard
section: monitoring
code: none
description: "Ek panel sirf PromQL rakhta hai. Koi series value nahi, isliye koi live rate nahi."
tags: [grafana, dashboard, promql, starter]
---

## Introduction

Is starter dashboard mein ek single panel hai jismein sirf ek PromQL query rakhi gayi hai: `sum(rate(http_requests_total[5m]))`, jo request rate dikhati hai. Is file mein koi datapoint ya `12.4` jaisi live value nahi hai, aur `5m` window sirf seekhne ke liye ek choice hai, Amazon ka traffic nahi. Hamesha yaad rakho ki SLI ek measurement hai aur SLO ek target.

Pehle humne ek khali dashboard structure dekha tha; ab usmein ek query jodi gayi hai, phir bhi bina kisi fake output ke. Yahan koi Grafana process start nahi hua hai, aur jab aap apna Prometheus connect karoge tab live numbers aayenge—unhe is static page par wapas mat likhna.

## 1. One query

### 1.1 Expr

`rate()` hamesha `http_requests_total` jaise counter par lagta hai, gauge par nahi, aur `sum(...)` sabhi running instances ke rates ko jod deta hai. Yeh sample sirf ek `expr` string dikhata hai, koi live series nahi, aur examples ke sabhi numbers sirf seekhne ke liye hain.

`5m` ko `p95` percentile mat samajhna—yeh ek range vector window hai. Is file mein koi result number ya Amazon request rate nahi hai, aur metric labels mein kabhi secrets ya account IDs mat daalna.

### 1.2 No datapoints

Grafana panel JSON mein `targets` array hai jismein `refId: "A"` aur `expr` string di gayi hai, lekin koi `snapshotData` ya `values` key nahi hai. Isliye yahan koi live rate claim nahi hai aur example output ise query-only batata hai.

Agar aap apne running Grafana panel ka screenshot lete ho, to usmein aapka real data hoga jo aapke environment ka hai, is static course ka nahi.

## 2. Four panels later

### 2.1 One now

Pehla panel traffic ke liye hai kyunki request rate sabse seedhi counter query hoti hai. Ek pure four-panel board mein doosra panel error ratio (jiske liye do series chahiye), teesra latency histogram, aur chautha queue gauge hota hai—lekin shuruat hum sirf ek panel se kar rahe hain.

Bina test ki hui queries se ek saath char panels mat banao; pehle ek panel ko achhe se samjho aur phir agla add karo, kyunki bahut zyada panels wala dashboard incident ke waqt padhna mushkil ho jata hai.

### 2.2 Title

`Request rate lesson` title saaf batata hai ki yeh ek learning panel hai, production board nahi. Panel ke title mein "per second" jaisi unit likhna helpful hota hai, lekin title mein kabhi koi number mat likho kyunki live values badalti rehti hain.

Homepage par Amazon card unke store traffic ka chart nahi hai. Jab tak aapki team ka apna board na bane, tab tak demo names hi use karo.

## 3. When it breaks

### 3.1 No data

Agar panel khali dikhe to teen cheezein check karo: metric ka naam wahi hai jo app export kar raha hai, Prometheus target `up` hai, aur series sach mein ek counter hai. Khali panel ko kabhi zero traffic mat samajhna—aur yahan yeh checks nahi hue kyunki koi server nahi chal raha.

Agar aap gauge par `rate()` laga doge to query error ya bekaar graph milega. Isliye hamesha pehle metric type verify karo aur labels mein secrets mat daalna.

### 3.2 Labels

Bina `by` clause ke `sum(...)` sabhi series ko ek total mein jod deta hai. Aap baad mein `by (job)` seekh kar laga sakte ho, lekin kabhi `user_id` par sum mat karna kyunki isse cardinality phat jati hai. Hamare sample mein query ko chhota rakhne ke liye `by` nahi lagaya gaya hai.

Scrape chapter mein humne `demo-app` job naam use kiya tha, aur yahan `expr` us naam ko filter nahi karta taaki query simple rahe; jab kai jobs hon tab filter lagana.

## 4. Read the panel

### 4.1 JSON

Panel JSON mein `title`, `type: "timeseries"`, aur `refId: "A"` wala ek target hai. Ismein `datasource.uid` nahi hai taaki `PROM` jaisa koi fake uid na likhna pade, aur example output confirm karta hai ki koi datapoint nahi hai.

`timeseries` ka matlab line chart hota hai, halanki yahan table bhi ho sakti thi. Bina live data ke bhi yeh JSON saaf dikhata hai ki panel query kaise configure hoti hai.

### 4.2 Next step

Aapki machine par agle steps yeh honge: app ka `/metrics` endpoint, Prometheus scrape, Grafana datasource, aur phir yeh `expr`. Har step par khali graph ka matlab alag hota hai, jabki yeh course `expr` par ruk jata hai.

Jab real numbers dikhne lagein to unhe SLI se compare karo, is single panel ko SLO mat bana dena. Yaad rakho ki `5m` ek rate window hai, jabki success ratio ka formula alag hota hai.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Grafana panel query asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```json panel.json
{
  "title": "Request rate lesson",
  "type": "timeseries",
  "targets": [
    { "refId": "A", "expr": "sum(rate(http_requests_total[5m]))" }
  ]
}
```

Example output, CI mein nahi chalta:

```output
query only
sum(rate(http_requests_total[5m]))
5m is a lesson window
no datapoint
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The starter panel is a query, not a number. | Starter panel query hai, number nahi.
line: Five minutes is a range window, not a percentile. | Paanch minute range window hai, percentile nahi.
line: An empty panel is not zero traffic. | Khali panel zero traffic nahi hota.
line: rate belongs on a counter. | rate counter pe lagta hai.
line: This is not Amazon traffic. | Yeh Amazon ka traffic nahi hai.
line: Do not paste your graph number back into the lesson. | Apne graph ka number lesson mein wapas mat likho.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. One query.** rate counter pe lagta hai, gauge pe nahi. http_requests_total counter tha. sum kai instances ko jodta hai. Dono ke bina ek instance ka rate reh jaata hai. Sample ek expr hai, kai series nahi. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Four panels later.** Pehla panel traffic hai kyunki rate sabse seedha counter hai. Doosra errors ka ratio hona chahiye, lekin ratio ke liye do series chahiye aur yahan data nahi. Teesra latency histogram. Chautha queue gauge. Abhi sirf pehla hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako.
- **3. When it breaks.** Agar panel khali hai to teen check: metric naam same hai, Prometheus target up hai, aur series counter hai. Khali ko zero traffic mat bolo. Yahan teeno check hue hi nahi, kyunki process nahi chala.
- **4. Read the panel.** JSON title, type timeseries, aur ek target refId A. Datasource uid nahi hai, taaki PROM jaisa fake uid na ho. Example output query only, no datapoint.
- **5. Edge.** Grafana panel JSON mein targets array hai, refId A, expr string.

## Practice Questions

1. Panel mein number kyun nahi?

:::answer
**Jawab:** Sirf expr hai, datapoint nahi.

1. 5m window hai.
2. Amazon traffic nahi.
3. Screenshot aapka hoga.

**Edges:** 12.4 yahan nahi hai.
:::

2. rate gauge pe kyun nahi?

:::answer
**Jawab:** Rate counter ke liye hai.

1. http_requests_total counter hai.
2. Khali panel zero nahi.
3. Type chapter dekho.

**Edges:** sum instances jodta hai.
:::

3. 5m p95 hai?

:::answer
**Jawab:** Nahi. Range vector hai.

1. Result number nahi.
2. Window choice hai.
3. SLO alag formula hai.

**Edges:** Title mein number mat likho.
:::

4. Char panels abhi kyun nahi?

:::answer
**Jawab:** Ek query pehle samajh lo.

1. Errors ko do series chahiye.
2. Data nahi hai.
3. Bahut panels koi nahi padhta.

**Edges:** Queue gauge chautha hoga.
:::

5. Khali panel ke teen check?

:::answer
**Jawab:** Naam, target up, aur counter type.

1. Yahan check hue nahi.
2. Zero mat bolo.
3. Process nahi chala.

**Edges:** User id se sum mat karo.
:::

6. Datasource uid kyun nahi?

:::answer
**Jawab:** Fake PROM uid se bachne ke liye.

1. Aapka uid aapka hoga.
2. refId A hai.
3. Query only output hai.

**Edges:** timeseries line chart hai.
:::

## Assignment

Paper pe ek panel likho: title Demo rate, expr sum(rate(demo_requests_total[5m])). Likho ki 5m window hai, datapoint nahi likhna, aur khali panel ko zero traffic mat kehna. Amazon ya kisi company ka rate mat likhna.

## Q&A

:::qa
Starter panel kya dikhata hai?
---
Sirf ek PromQL expr, koi datapoint nahi. sum(rate(...[5m])) request rate ka idea hai. 5m lesson window hai.

Amazon traffic nahi. Grafana start nahi hua.
:::

:::qa
5m ko percentile kyun nahi maante?
---
Woh range vector hai, p95 nahi. Result ka number file mein hai hi nahi. Title mein bhi number nahi hai.

Jab number aaye woh aapka hoga. Course use repeat nahi karega.
:::

:::qa
rate counter pe hi kyun?
---
Counter badhta hai, rate uski speed nikalta hai. Gauge pe rate galat graph deta hai. Sample expr counter naam pe hai.

sum kai instances jodta hai. by (user) mat lagana.
:::

:::qa
Khali panel zero kyun nahi?
---
Naam galat ho sakta hai, target down ho sakta hai, ya type gauge ho. Yahan woh checks hue nahi. Zero claim jhoot hota.

Is page pe koi process start nahi hua.
:::

:::qa
Char signals ek panel kyun nahi?
---
Traffic pehla hai kyunki seedha counter hai. Errors ko ratio chahiye, latency ko histogram, saturation ko gauge. Data nahi hai, isliye sirf pehla panel hai.

Bahut panels ek saath mat banao.
:::

:::qa
Is panel ko SLO kyun nahi banate?
---
SLO success ratio ka target hai. Yeh panel rate ki query hai. 5m window choice hai. Dono formula alag hain.

Number aane ke baad compare karna, abhi number hai hi nahi.
:::

