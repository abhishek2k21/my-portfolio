---
title: "Correlation ids"
slug: correlation-ids
section: elk
code: none
description: "Correlation id ek request ka naam hai jo har service ki line pe jaata hai."
tags: [correlation-id, logging, json, tracing]
---

## Introduction

Correlation ID ek single request ka unique naam hota hai, jise API gateway request aate hi banata hai aur header ke zariye har downstream service tak bhejta hai. Jab har service apni har log line mein wahi ID print karti hai, to aap checkout, payment, aur notification ke sabhi logs ek saath dhoondh sakte ho. Yahan `ord-1042` sirf ek placeholder hai, PhonePe ka koi asli payment ID nahi, aur yeh page Elasticsearch start nahi karti.

User ID ko kabhi correlation ID mat samajhna: ek user din mein kai requests bhejta hai, isliye agar aap sirf `user_id` log karoge to aaj ki failed request aur kal ki successful request aapas mein mix ho jayengi. Request ki `cid` hamesha alag JSON field mein rakho, aur logs mein kabhi secrets, passwords, ya customer body mat daalna.

## 1. Where the id starts

### 1.1 Edge then services

Correlation ID hamesha edge par (jaise API gateway mein) create karo, aur andar ki services ko kaho ki woh naya ID banane ke bajaye aaye hue header ko hi aage pass karein, warna poori chain toot jayegi. Naya ID tabhi banao jab incoming header khali ho.

Header ka naam `X-Request-Id` ho ya `cid`, isse zyada zaroori yeh hai ki har service wahi same header padhe aur aage bheje. Hamare sample mein header-parsing code ke bajaye sirf JSON log ka structure dikhaya gaya hai.

### 1.2 Not a user id

`user_id` debugging mein kaam aata hai, lekin use apni ek alag JSON key mein rakho, `cid` ke saath merge mat karo. Alag keys rakhne se search seedha aur fast hota hai, aur correlation ID har log line par hona chahiye—sirf error lines par nahi.

Is sample mein koi user field nahi rakha gaya hai taaki koi real user record na samjhe; yahan sirf `cid`, `level`, `service`, aur `msg` hain.

## 2. The JSON line

### 2.1 Four fields

Structured JSON logs machines ke liye padhna aasan hota hai kyunki `level`, `cid`, `service`, aur `msg` alag keys mein hote hain jinhe Elasticsearch alag fields ki tarah index karta hai. Abhi ke liye yeh sirf ek example document ka shape hai, kisi index ka count nahi.

`msg` ko stable aur chhota rakho—jaise `"order placed"`—uske andar `cid` chhupane ya har baar naya sentence likhne se search mushkil ho jati hai.

### 2.2 One line per event

Har event ke liye apni alag JSON log line likho—jaise placed, captured, aur failed—ek hi JSON object mein teen events mat bharo. Aisa karne par jab aap `cid` se search karoge to teen alag aur saaf documents milenge.

Asli production logs mein `@timestamp` field bhi hota hai, jise yahan chhoda gaya hai taaki aap pehle `cid` par focus kar sakein.

## 3. Passing it on

### 3.1 Copy the header

Service ko jo correlation ID header mila hai, wahi har outgoing HTTP call aur har log line par copy karo. Agar beech ki kisi service ne naya UUID bana diya, to aadhi logs purani ID par aur aadhi nayi ID par chali jayengi.

Agar woh request koi background job trigger karti hai, to us job ko bhi wahi `cid` pass karo taaki async kaam ka context na khoye.

### 3.2 Missing id

Agar kabhi `cid` khali aaye, to log line ko chhupao mat—`cid=missing` likho taaki turant pakad mein aaye ki edge par propagation kahan toota. Aage Logstash chapter mein yahi rule ek filter mein dikhaya gaya hai.

`cid=missing` ko normal traffic ke bajaye ek propagation bug ka signal samjho, halanki yahan koi cluster missing lines count karne ke liye nahi chal raha.

## 4. Read the JSON

### 4.1 Keys

Sample JSON mein char keys hain: `level` (`INFO`), `cid` (`ord-1042`), `service` (`checkout`), aur `msg` (`order placed`), jismein koi phone number ya payment amount nahi hai. Yahan `checkout` sirf ek lesson service naam hai, PhonePe ke internal architecture ka koi claim nahi.

### 4.2 Search later

Agle chapter mein `cid` ko Elasticsearch mein `keyword` mapping milegi taaki index banne par exact-match search sahi chale. Uske baad KQL chapter mein aap `level` aur `cid` ko milakar filter query likhoge—yaad rakho ki query ko ek filter ki tarah padhna hai, kisi hit count ki tarah nahi.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh JSON log line asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```json log-line.json
{
  "level": "INFO",
  "cid": "ord-1042",
  "service": "checkout",
  "msg": "order placed"
}
```

Example output, CI mein nahi chalta:

```output
level INFO
cid ord-1042
service checkout
msg order placed
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A correlation id is the name of one request. | Correlation id ek request ka naam hai.
line: Create it at the edge and pass the same header on. | Edge pe banao aur wahi header aage do.
line: A user id is not a correlation id. | User id correlation id nahi hai.
line: ord-1042 is a placeholder. | ord-1042 placeholder hai.
line: If the id is empty, log cid=missing. | Agar id khali ho to cid=missing likho.
line: This JSON is an example document, not a hit count. | Yeh JSON example document hai, hit count nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Where the id starts.** Id ko sabse pehle edge pe banao, jaise API gateway. Andar ki service nayi id na banaye warna chain toot jaati hai. Agar header mein id already hai to use hi aage badhao. Nayi tab banao jab header khali ho. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.
- **2. The JSON line.** JSON line machine ke liye aasan hai. level, cid, service, msg alag keys hain. Baad mein Elasticsearch inhe fields maanega. Abhi yeh sirf ek example document ka shape hai, kisi index ka count nahi. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.
- **3. Passing it on.** Service ko jo header mila, wahi next HTTP call pe lagao aur wahi log pe. Beech mein naya UUID bana doge to aadhi line purani id pe reh jayegi aur aadhi nayi pe. Chain ek id ki honi chahiye. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.
- **4. Read the JSON.** Char keys: level INFO, cid ord-1042, service checkout, msg order placed. Koi phone number nahi. Koi amount nahi. Example output wahi char fields kehta hai. Yeh live search result nahi hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **5. Edge.** Sample mein header code nahi hai.

## Practice Questions

1. Correlation id kahan banti hai?

:::answer
**Jawab:** Edge pe, jaise gateway, aur phir header mein aage.

1. Andar nayi id mat banao.
2. Khali ho tab hi nayi.
3. Log pe wahi id.

**Edges:** Sample mein header code nahi hai.
:::

2. User id cid kyun nahi?

:::answer
**Jawab:** Ek user ki kai requests hoti hain.

1. Alag fields rakho.
2. Sample mein user field nahi.
3. Mix se search toot-ti hai.

**Edges:** Personal data mat jodo.
:::

3. msg mein cid kyun nahi chhupate?

:::answer
**Jawab:** Apni key search ko seedha karti hai.

1. msg stable rakho.
2. order placed kaafi hai.
3. JSON fields baad mein mapping banenge.

**Edges:** Yeh count nahi hai.
:::

4. Teen events ek JSON mein kyun nahi?

:::answer
**Jawab:** Search ko alag documents chahiye.

1. placed, captured, failed alag.
2. Count yahan nahi diya.
3. Timestamp baad mein.

**Edges:** Ek gadda search ko nuksan karta hai.
:::

5. Khali cid pe kya likhein?

:::answer
**Jawab:** cid=missing, line chhupao mat.

1. Yeh propagation ka signal hai.
2. Logstash filter baad mein yahi karta hai.
3. Missing ka count nahi hai.

**Edges:** Edge pe fix karo.
:::

6. ord-1042 kiska id hai?

:::answer
**Jawab:** Lesson placeholder, PhonePe ka payment nahi.

1. Service naam bhi lesson hai.
2. Amount field nahi hai.
3. Live search result nahi.

**Edges:** Apna naam use karo.
:::

## Assignment

Teen JSON lines likho, same cid demo-22 ke saath: order placed, payment captured, notify sent. User id mat jodo. Neeche likho ki id gateway pe kyun banti hai aur khali cid pe kya likhoge. Koi document count mat likhna. Yeh lines example hain, kisi live index ka result nahi.

## Q&A

:::qa
Correlation id ki definition?
---
Ek request ka naam jo edge pe banta hai aur har service ki log line aur next call pe jaata hai.

User id nahi hai, kyunki ek user ki kai requests hoti hain. ord-1042 placeholder hai.
:::

:::qa
Beech mein nayi id kyun nahi banate?
---
Chain toot jaati hai. Aadhi lines purani id pe, aadhi nayi pe. Jo header aaya wahi aage do.

Background job ko bhi wahi id do agar woh usi request ka kaam hai.
:::

:::qa
JSON line text line se better kyun?
---
Keys alag hoti hain, isliye cid exact field ban sakti hai. msg stable rehta hai. Baad ki mapping isi shape pe baithti hai.

Yeh abhi document count nahi hai. Index agle chapter mein hai.
:::

:::qa
Empty cid ko hide kyun nahi karte?
---
Tab aap woh requests nahi dhoondh paate jahan edge ne id di hi nahi. cid=missing ek signal hai. Count yahan nahi diya gaya.

Logstash sample baad mein missing field add karta hai. Yahan rule kaafi hai.
:::

:::qa
Sample mein amount kyun nahi?
---
Amount personal ya business data ho sakta hai. Lesson ko sirf level, cid, service, msg chahiye. Real payment figure invent nahi karni.

PhonePe ka internal map nahi hai. Service naam checkout lesson ke liye hai.
:::

:::qa
Example output search hit kyun nahi hai?
---
Koi index nahi chala. Output fields ke naam dikhata hai. Live Kibana count alag hota hai aur use yahan invent nahi karna.

Is JSON ko example document samjho, result set nahi.
:::

