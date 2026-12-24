---
title: "Kibana KQL"
slug: kibana-kql
section: elk
code: none
description: "KQL Kibana Query Language hai. Example filter hai, hit count nahi."
tags: [kibana, kql, search, logs]
---

## Introduction

KQL ka matlab hai Kibana Query Language, jahan aap SQL ke bajaye `field: "value"` expressions ko `and`, `or`, aur `not` se jodkar logs filter karte ho. Full syntax ke liye aap [KQL](https://www.elastic.co/docs/explore-analyze/query-filter/languages/kql) docs dekh sakte ho, aur dhyaan rakho ki is page par har example sirf ek static filter hai, koi live cluster result nahi.

Hamari sample query `level: "ERROR"`, `service: "checkout"`, aur `cid: "ord-1042"` ko `and` se jodti hai. Yeh teen ya tees hazar documents hone ka koi claim nahi karti—yeh sirf ek filter hai, aur `ord-1042` Myntra ka order ID nahi balki ek placeholder hai.

## 1. Field and value

### 1.1 Colon

KQL mein `level: "ERROR"` ka matlab hai `level` field ke andar exact `"ERROR"` value dhoondhna. Quotes tab madad karte hain jab value mein space ya hyphen ho, ya jab aapko exact match chahiye ho; bina field ke sirf `ERROR` likhne par search kai fields mein fail kar sakti hai.

`keyword` mapped fields—jaise `level` aur `cid`—exact filters ke liye best hain, jabki `msg` `text` hai taaki `order placed` jaise alag words match ho sakein.

### 1.2 and or not

`and` ka matlab hai dono conditions match hon, `or` ka matlab koi ek match ho, aur `not` matching documents ko exclude karta hai. Yeh SQL operators jaise dikhte hain, lekin KQL mein koi `SELECT` ya `FROM` nahi hota.

Galti se `ERROR or INFO` jaisi lambi `or` query mat likho jo lagbhag saare logs le aaye. Pehle ek chhoti `and` query se shuru karo, `or` tabhi lagao jab sach mein do values chahiye hon, aur logs mein kabhi secrets ya customer body mat daalna.

## 2. Not a count

### 2.1 Filter only

Live Kibana Discover mein query ke neeche hit count dikhta hai, lekin is page par koi index nahi hai, isliye humne koi count nahi likha—`0` bhi nahi, kyunki `0` bhi ek live reading jaisa lagega.

Agar aapke apne Kibana mein `42` hits aayein, to woh aapke environment ka number hai, is lesson ka fact nahi. Number ke bajaye query ka structure yaad rakho.

### 2.2 Time range is separate

Kibana mein time picker (jaise "last 15 minutes") KQL query bar ke bahar hota hai, isliye sample KQL mein koi time clause nahi hai. Time window aap UI mein chunte ho, aur "last 15 minutes" sirf ek UI option hai, koi fixed rule nahi.

## 3. Common slips

### 3.1 Field names

Field names case-sensitive hote hain: `level` aur `Level` alag hain, aur hamari mapping mein `level` lowercase hai. Galat field name likhne par kuch nahi milega, isliye hamesha mapping wala exact naam likho.

Bina quotes ke `service: checkout` kabhi chal jata hai, lekin `"checkout"` aur `"ord-1042"` mein quotes lagane ki aadat daalo taaki hyphen aur spaces mein galti na ho.

### 3.2 Lucene later

Kibana Lucene syntax bhi support karta hai, jismein `and` jaise operators ke rules alag hote hain. Abhi KQL par hi raho jab tak filter saaf na ho jaye, aur wildcards baad mein seekhna jab aap exact `cid` se ek request dhoondhna seekh lo.

## 4. Read the query

### 4.1 Three parts

Yeh query teen conditions ko `and` se jodti hai, aur example output inhi teeno parts ko dikhakar kehta hai ki hits shown nahi hain. Yahan `checkout` sirf ek lesson placeholder hai, Myntra ki internal service nahi; locally test karte waqt apna service name aur demo `cid` daalna.

### 4.2 Next is a page

Agla chapter isi KQL filter ko saved-search columns ke saath jodta hai, aur alerting chapter aage ispar threshold lagata hai—yaad rakho ki KQL query khud ek filter hai, koi alert threshold nahi.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh KQL filter asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```text query.kql
level: "ERROR" and service: "checkout" and cid: "ord-1042"
```

Example output, CI mein nahi chalta:

```output
filter level ERROR
filter service checkout
filter cid ord-1042
hits not shown
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: KQL is a filter: field, colon, value. | KQL filter hai: field, colon, value.
line: and means both. or means one. | and dono hai. or ek hai.
line: The sample does not say how many hits. | Sample nahi kehta kitne hits hain.
line: The time range sits outside the query. | Time range query ke bahar hota hai.
line: checkout and ord-1042 are placeholders. | checkout aur ord-1042 placeholders hain.
line: This query is not an alert. | Yeh query alert nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Field and value.** KQL mein level: "ERROR" ka matlab us field mein woh value. Quotes tab useful hain jab value mein space ho ya aap exact chahte ho. Bina field ke sirf ERROR likhoge to kai fields mein dhundh sakta hai. Field likhna seekho. Jab aap bina file dekhe level ka order bata sako, tab aage badho.
- **2. Not a count.** Kibana query ke neeche hit count dikhata hai jab index mein data ho. Is page pe index nahi hai, isliye koi count nahi likha. 0 bhi claim nahi, kyunki 0 bhi ek reading hoti. Hum kehte hain: count is page pe nahi hai. Query ko filter ki tarah padho, result count ki tarah nahi.
- **3. Common slips.** level aur Level alag ho sakte hain. Mapping ne level lowercase rakha hai. Query mein wahi naam likho. Galat naam zero jaisa dikhta hai, lekin yahan hum zero claim nahi karte. Sirf itna: naam match hona chahiye. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the query.** Query teen conditions ko and se jodti hai. Example output wahi teen naam likhta hai aur kehta hai hits not shown. Koi table of results nahi. Yeh padhne ka filter hai.
- **5. Edge.** cid hyphen ke saath quotes mein hai.

## Practice Questions

1. KQL SQL hai?

:::answer
**Jawab:** Nahi. Field colon value hai, SELECT nahi.

1. and or not hain.
2. FROM nahi hota.
3. Docs link hai.

**Edges:** Lucene alag language hai.
:::

2. Sample kitne hits kehti hai?

:::answer
**Jawab:** Koi nahi. Hits not shown.

1. 0 bhi claim nahi.
2. Aapka 42 aapka hai.
3. Use lesson mein mat laao.

**Edges:** Query filter hai.
:::

3. Time range query ke andar hai?

:::answer
**Jawab:** Nahi. Picker alag hai.

1. Sample mein time nahi.
2. 15 minutes measurement nahi.
3. Window aapki hogi.

**Edges:** Range '10 errors' nahi kehti.
:::

4. level aur Level?

:::answer
**Jawab:** Mapping lowercase hai. Wahi likho.

1. Galat naam ajeeb result de sakta hai.
2. Hum zero claim nahi karte.
3. Quotes space ke liye hain.

**Edges:** cid hyphen ke saath quotes mein hai.
:::

5. and aur or mein farak?

:::answer
**Jawab:** and dono. or koi ek.

1. Pehle chhoti and.
2. ERROR or INFO bahut bada ho sakta hai.
3. not hataata hai.

**Edges:** SQL jaisa padho, SQL mat likho.
:::

6. checkout kiska service hai?

:::answer
**Jawab:** Lesson naam, Myntra ka internal naam nahi.

1. cid placeholder hai.
2. Real customer id mat likho.
3. Alert baad mein threshold lagayega.

**Edges:** Query threshold nahi hai.
:::

## Assignment

Paper pe KQL likho: level ERROR, service demo, cid demo-22, and se. Neeche likho ki yeh filter hai aur hit count kyun nahi likhna. Time range ko query ke bahar ek alag line mein last 15 minutes likho aur likho ki woh UI choice hai, measurement nahi.

## Q&A

:::qa
KQL ko ek line mein kya kahenge?
---
Kibana Query Language: field, colon, value, aur and or not. SQL nahi hai.

Sample teen conditions ka filter hai. Kitne hits hain yeh nahi kehta.
:::

:::qa
Hit count yahan kyun nahi?
---
Index nahi chala. Count ek reading hoti, 0 bhi. Hum kehte hain count is page pe nahi hai. Aapka Kibana number aapka hai.

Use lesson mein paste mat karo. Query yaad rakho.
:::

:::qa
Time picker query ka hissa kyun nahi?
---
Kibana use alag rakhta hai, jaise last 15 minutes. Woh UI choice hai. Sample KQL mein time nahi hai aur koi '10 errors' claim nahi.

Incident ki window aap choose karoge. 15 ko default mat ratna.
:::

:::qa
Lucene ko abhi kyun nahi?
---
Doosri syntax hai. Beech mein switch karoge to and ka matlab badal sakta hai. Ek language pe filter seedha karo.

Wildcard baad mein seekhna. Pehle exact cid se ek request dhoondho.
:::

:::qa
Galat field name ka asar?
---
Query us field ko nahi dhoondhti jo mapping mein hai. Result ajeeb lag sakta hai. Hum use zero nahi kehte, kyunki zero bhi reading hoti.

level lowercase rakho jaise mapping mein hai.
:::

:::qa
Yeh query alert kyun nahi hai?
---
Query filter hai. Alert us filter pe threshold aur schedule lagata hai. Threshold agle chapters mein lesson choice hoga, measured spike nahi.

Dono ko ek cheez mat samjho, query alag hai aur alert alag hai.
:::

