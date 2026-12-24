---
title: "Kibana dashboards"
slug: kibana-dashboards
section: elk
code: none
description: "Dashboard panels ka page hai. Sample sirf columns dikhata hai, hit numbers nahi."
tags: [kibana, dashboard, saved-search, logs]
---

## Introduction

Kibana dashboard panels—jaise tables, time charts, ya filters—ka ek saved page hota hai jo aapko har outage mein wahi query dobara likhne se bachata hai. Hamare sample mein sirf ek saved search ke columns dikhaye gaye hain, koi chart number ya IRCTC ka live dashboard nahi, aur yaad rakho ki correlation ID har log line par hona chahiye.

Sample ke columns `@timestamp`, `level`, `service`, `cid`, aur `msg` hain—yeh field names hain, hit counts nahi. `@timestamp` ko descending sort karne se sabse nayi log lines upar dikhti hain, aur yahan koi top-10 error count invent nahi kiya gaya hai.

## 1. A page, not a number

### 1.1 Panels

Shuruat mein ek simple log table kaafi hoti hai; chart tabhi banao jab aapko pata ho ki kaun sa field count karna hai, kyunki bina kisi clear sawal ke chart sirf rang-birangi tasveer hota hai. Is lesson mein jaan-boojhkar koi chart nahi rakha gaya hai.

Panel ko dashboard par pin karne se poori team same layout dekh sakti hai, lekin pin karne se data freeze nahi hota—jab bhi time picker badalta hai, panel index se naya data query karta hai.

### 1.2 Columns

`@timestamp` se order dikhta hai, `cid` se ek request ki saari lines ek saath milti hain, `msg` se event padha jata hai, aur beech mein `level` aur `service` se `ERROR` aur `checkout` turant nazar aate hain. Paanch columns bilkul kaafi hain.

Card number, password, ya customer body ko kabhi column mat banao—yeh cheezein log mein honi hi nahi chahiye, aur dashboard unhe aur zyada logon ko dikha deta hai.

## 2. Saved search JSON

### 2.1 What is in the file

`attributes` ke andar JSON mein `title`, `columns`, aur `sort` hain, aur koi `hits`, `total`, ya `aggregations` nahi hai. Example output bhi yahi confirm karta hai ki yahan sirf columns hain.

Yeh poora Kibana saved-object export nahi hai (jismein internal IDs aur metadata hota hai); humne chhota shape rakha hai taaki aap seedha columns par focus kar sakein.

### 2.2 Title is not a claim

`"Checkout errors, lesson filter"` sirf ek static title hai, IRCTC ke checkout errors ka live page nahi. Jab aap apna search save karein to `demo checkout errors` jaisa clear title rakho, shared dashboard par koi joke title mat daalna.

## 3. How you use it

### 3.1 One question

Ek clear sawal se shuru karo—"is `cid` ki log lines kya hain?"—aur sirf wahi columns rakho jo uska jawab dein. Doosra sawal, jaise har minute kitne errors aaye, ek alag panel mein tab banao jab aapke paas real data ho.

Bahut saare panels se bhara dashboard koi nahi padhta; pehle paanch columns ki table rakho aur jab team use roz kholne lage tab chart add karo.

### 3.2 Refresh

Auto-refresh har 5 second mein query chala sakta hai, jisse cluster par lagatar load padta hai—iske liye koi fixed 5-second rule nahi hai, isliye short refresh sirf active incident ke dauran on karo aur baad mein band kar do.

"Last 15 minutes" jaisi time range ek UI choice hoti hai, dashboard ka result nahi, aur is sample JSON mein time range di hi nahi gayi hai.

## 4. Read the JSON

### 4.1 Three keys

File chhoti hai aur `attributes` ke andar teen keys hain; example output confirm karta hai ki yahan koi `hits` key ya hit count nahi hai.

`sort` array mein `["@timestamp", "desc"]` likha hai taaki sabse nayi log lines upar aayein, jabki `asc` sabse purani lines upar rakhta hai.

### 4.2 Later chart

Jab aap aage Kibana Lens mein charts banayenge, to aggregations aapke apne cluster data par chalengi—un live numbers ko is static course mein wapas mat chipkana. Pehle table se `cid` dhoondhna seekho, kyunki bina log table ke chart aapko andhere mein rakhta hai.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh saved search columns asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```json saved-search.json
{
  "attributes": {
    "title": "Checkout errors, lesson filter",
    "columns": ["@timestamp", "level", "service", "cid", "msg"],
    "sort": [["@timestamp", "desc"]]
  }
}
```

Example output, CI mein nahi chalta:

```output
columns only
@timestamp level service cid msg
sort timestamp desc
no hit count
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A dashboard is a saved page of panels. | Dashboard panels ka saved page hai.
line: These columns are field names, not counts. | Yeh columns field names hain, counts nahi.
line: There is no hit count in this file. | Is file mein hit count nahi hai.
line: This is not IRCTC's dashboard. | Yeh IRCTC ka dashboard nahi hai.
line: Start with one question and a table. | Ek sawal aur ek table se shuru karo.
line: A chart number from your cluster is not a course fact. | Aapke cluster ka chart number course fact nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. A page, not a number.** Shuruat mein ek table kaafi hai. Chart tab banao jab aap jaante ho kaun sa field count karna hai. Bina sawal ke chart sirf rang hota hai. Is lesson mein chart hai hi nahi, taaki number na banana pade. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.
- **2. Saved search JSON.** JSON attributes mein title, columns, aur sort hain. Title kehta hai lesson filter. Hits, total, ya aggregations nahi hain. Example output bhi yahi kehta hai: columns only. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. How you use it.** Sawaal likho: is cid ki lines kya hain. Phir columns wahi rakho. Doosra sawaal, jaise kitni errors per minute, alag panel hai aur use tab banao jab data ho. Abhi data nahi hai, isliye doosra panel nahi hai.
- **4. Read the JSON.** File chhoti hai. attributes ke andar teen cheezein. Example output columns only kehta hai. Agar aapko hits key dikhe kisi export mein to use yahan expect mat karo. Humne use chhoda hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.
- **5. Edge.** Lesson filter shabd title mein hai.

## Practice Questions

1. Dashboard kya hai?

:::answer
**Jawab:** Saved page of panels.

1. Table pehle.
2. Chart bina sawal ke rang hai.
3. Yahan chart nahi.

**Edges:** Pin data freeze nahi karta.
:::

2. Columns count kyun nahi?

:::answer
**Jawab:** Woh field names hain.

1. Paanch names hain.
2. Hits key nahi hai.
3. Sort desc latest hai.

**Edges:** Card column mat banao.
:::

3. Title IRCTC errors kyun nahi?

:::answer
**Jawab:** Yeh unka dashboard nahi hai.

1. Homepage company box hai.
2. Apna demo title rakho.
3. Numbers unke nahi hain.

**Edges:** Lesson filter shabd title mein hai.
:::

4. Doosra panel kab?

:::answer
**Jawab:** Jab data ho aur sawal alag ho.

1. Abhi data nahi.
2. Errors per minute baad mein.
3. Number aapka hoga.

**Edges:** Bahut panels koi nahi padhta.
:::

5. Auto refresh kyun optional?

:::answer
**Jawab:** Woh cluster pe load hai.

1. 5 second rule nahi.
2. Incident ke baad band karo.
3. Load number nahi hai.

**Edges:** Time range result nahi hai.
:::

6. Lens abhi kyun nahi?

:::answer
**Jawab:** Pehle table se cid dhoondho.

1. Chart baad mein.
2. Bina table ke andha.
3. Aggregation aapke data pe.

**Edges:** Screenshot number course ka nahi.
:::

## Assignment

Paper pe saved search likho: title demo logs, columns time, level, cid, msg. Sort desc. Hits mat likho. Neeche ek sawal likho jo yeh table jawab de, aur ek sawal jo yeh table jawab na de, jaise errors per minute. Doosre sawal ke saath likho ki number aapka hoga, course ka nahi.

## Q&A

:::qa
Dashboard aur saved search?
---
Saved search columns aur sort hai. Dashboard us jaise panels ka page hai. Sample search tak hai, poora dashboard export nahi.

Isliye hit count nahi hai. Columns field names hain.
:::

:::qa
Chart is lesson mein kyun nahi?
---
Chart number maangta hai. Data nahi hai, isliye number invent nahi karna. Table se sawal shuru hota hai.

Jab aapka cluster ho, aggregation aapka number degi. Use course fact mat banaana.
:::

:::qa
IRCTC ka data hai?
---
Nahi. Homepage company example hai. Title mein lesson filter likha hai. Unke error counts yahan nahi hain.

Apna demo title use karna. Shared page pe joke naam mat rakho.
:::

:::qa
Sort desc kyun?
---
Logs mein latest pehle dekhte ho. Asc ulta hai. Sample desc rakhta hai.

Yeh kitni lines hain yeh nahi kehta. Sirf order kehta hai.
:::

:::qa
Auto refresh 5 second kyun rule nahi?
---
Woh ek possible UI choice hai jo load banati hai. Lesson use measure nahi karta. Incident mein short, phir band.

Koi load percent yahan nahi hai.
:::

:::qa
Lens ko table se pehle kyun nahi?
---
Table se aap cid ki lines padhte ho. Chart aggregation hai. Bina lines ke chart andha hai. Lens baad ka tool hai.

Screenshot ka number aapka data hai, is chapter ka nahi.
:::

