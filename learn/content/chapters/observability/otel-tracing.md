---
title: "OpenTelemetry tracing"
slug: otel-tracing
section: observability
code: none
description: "Span ek timed operation hai. Trace us request ke saare spans ka set hai."
tags: [opentelemetry, span, trace, observability]
---

## Introduction

Span ek single timed operation hota hai jiska start aur end time hota hai—jaise ek HTTP call ya ek database query—jabki trace ek request ke dauran alag-alag services mein bane sabhi spans ka poora set hota hai. Details ke liye aap [traces](https://opentelemetry.io/docs/concepts/signals/traces/) docs dekh sakte ho; yahan Uber ka koi live trace nahi hai, aur is page par collector ya Jaeger start nahi hota.

Trace ID ka idea correlation ID jaisa hi hai, bas spans ke liye—aur agar aap logs mein bhi wahi ID rakho to log aur trace seedha jud jaate hain. Sample mein `trace-demo-1` sirf ek placeholder hai, kuch capture nahi hua hai, aur collector config `debug` exporter par khatam hoti hai.

## 1. Span and trace

### 1.1 Span

Har span ka naam uske operation ke hisaab se rakho, jaise `GET /checkout` ya `db query`, jahan duration end time minus start time hoti hai. Sample mein millisecond duration nahi diya gaya hai kyunki koi span record nahi hua, aur spans mein kabhi secrets, phone numbers, ya customer payloads mat daalna.

Ek parent span ke andar child spans ho sakte hain—jaise `checkout` span ke andar `payment` span—aur in sabka tree milkar ek trace banta hai. Yaad rakho ki ek akela span poori request ka safar nahi hota.

### 1.2 Trace

`trace-demo-1` ko kabhi asli W3C trace ID mat samajhna; asli IDs lambi hexadecimal strings hoti hain jo live capture se banti hain, jabki yahan chhota placeholder rakha gaya hai taaki koi ise production data na maane.

Agar aapke log ki `cid` aur trace ID same hon, to ek hi log line se poora trace khul jata hai; agar alag hon to dono ko haath se milana padta hai.

## 2. What not to put in a span

### 2.1 Attributes

Span attributes mein route aur HTTP status code rakhna safe hai, lekin customer body, card details, ya phone number kabhi mat rakho kyunki traces bhi logs ki tarah backups mein store hote hain.

Har span par raw `user_id` jaise high-cardinality attributes rakhne se trace storage aur indexing mehengi ho jati hai; zaroorat ho to `user_id` logs mein rakho aur span ka primary attribute route rakho.

### 2.2 Sampling later

Sampling ka matlab hai har request ka trace store karne ke bajaye sirf ek hissa store karna—head aur tail sampling aage ke topics hain. Hamara sample config `debug` exporter use karta hai, ismein koi `10%` sampling rate invent nahi kiya gaya hai.

`debug` exporter local seekhne ke liye traces ko sirf console par log karta hai, store nahi karta. Production mein aap Jaeger ya kisi aur tracing backend ko export karoge, jo agle chapter mein aayega.

## 3. Collector

### 3.1 Receive and export

OpenTelemetry Collector mein receivers, exporters, aur pipelines hote hain. Hamara sample `0.0.0.0:4317` par OTLP gRPC sunta hai aur traces ko `debug` par bhejta hai, jahan `4317` standard OTLP port hai aur yahan koi live process bind nahi hua hai.

`0.0.0.0` ka matlab sabhi network interfaces par sunna hai—laptop par theek hai, lekin production mein dhyan se bind karo. Kyunki `debug` sirf local hai, isliye sample mein TLS ya secrets nahi hain.

### 3.2 Not started

YAML mein do spaces ki indentation hai, koi tabs ya anchors nahi, aur example output confirm karta hai ki config ka shape valid hai lekin process start nahi hua. Binary install karne ke baad aap ise apni machine par chala sakte ho.

Aapke app ko collector ka endpoint dena hota hai jo is file ke receiver se match kare, halanki yahan app code nahi diya gaya hai taaki aap pehle pipeline samajh sakein.

## 4. Read the file

### 4.1 Three blocks

Teeno top-level blocks padhein to `traces` pipeline `otlp` receiver ko `debug` exporter se jodti hai. Yeh naam upar wale definitions se bilkul match hone chahiye; typo hone par real environment mein pipeline start nahi hogi.

Metrics aur logs pipelines baad mein add ki ja sakti hain; yahan sirf `traces` rakha gaya hai taaki span aur trace ka concept saaf rahe, bina Uber ke kisi trace volume ka andaza lagaye.

### 4.2 Next UI

Agle chapter mein hum Jaeger UI dekhenge jo traces ko visualize karta hai, bina kisi live trace count ke kyunki yahan UI start nahi hua hai.

Jaeger mein `trace-demo-1` dhoondhne ki koshish mat karna kyunki woh capture hi nahi hua tha—aapke apne local run ki trace ID alag hogi.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh OpenTelemetry collector config asli shape hai. Koi trace count, outage cost, ya private phone number yahan nahi hai. Yeh site Jaeger ya collector start nahi karti.

```yaml otel-collector.yaml
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: "0.0.0.0:4317"
exporters:
  debug:
    verbosity: basic
service:
  pipelines:
    traces:
      receivers:
        - otlp
      exporters:
        - debug
```

Example output, CI mein nahi chalta:

```output
receiver otlp 4317
exporter debug
process not started
trace-demo-1 is a placeholder
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A span is one timed operation. A trace is all of its spans. | Span ek timed operation hai. Trace uske saare spans hain.
line: trace-demo-1 is a placeholder, not a captured id. | trace-demo-1 placeholder hai, captured id nahi.
line: Do not put a customer body in a span. | Customer body span mein mat daalo.
line: The debug exporter logs traces. It does not store them. | Debug exporter traces log karta hai. Store nahi karta.
line: Port 4317 is a lesson port. | Port 4317 lesson port hai.
line: This page did not start a collector. | Is page ne collector start nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Span and trace.** Span ka naam operation bataye, jaise GET /checkout ya db query. Duration end minus start hai. Sample mein duration number nahi hai, kyunki koi span record nahi hua. Naam seekho, millisecond baad mein. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. What not to put in a span.** Span attribute mein route aur status code rakh sakte ho. Customer body, card, ya phone mat rakhna. Trace bhi log ki tarah backup mein rehti hai. Uber ke rider data ka sample nahi hai. On-call role hai, kisi insaan ka private number nahi.
- **3. Collector.** Collector receivers, exporters, aur pipelines rakhta hai. Sample OTLP grpc 0.0.0.0:4317 pe sunta hai aur debug pe bhejta hai. 4317 common OTLP port hai, lesson port. Koi process yahan bind nahi hui.
- **4. Read the file.** Teen blocks padho. Pipeline receivers list otlp aur exporters list debug. Naam match hone chahiye. Galat naam pe pipeline start nahi hoti, lekin yahan start hogi hi nahi.
- **5. Edge.** trace-demo-1 ko real W3C trace id mat samajhna.

## Practice Questions

1. Span aur trace ka farak?

:::answer
**Jawab:** Span ek operation hai. Trace us request ke saare spans hain.

1. Start aur end span ke hain.
2. Parent child rakhta hai.
3. Duration number yahan nahi.

**Edges:** Ek span poora trace nahi.
:::

2. trace-demo-1 kya hai?

:::answer
**Jawab:** Placeholder, captured id nahi.

1. W3C hex lamba hota hai.
2. Jaeger mein mat dhoondho.
3. Log cid same rakh sakte ho.

**Edges:** Koi capture nahi hua.
:::

3. Span mein phone kyun nahi?

:::answer
**Jawab:** Trace backup mein rehti hai.

1. Route aur status kaafi hain.
2. User id cardinality badhati hai.
3. Uber rider data nahi hai.

**Edges:** Card bhi mat daalo.
:::

4. 4317 kya hai?

:::answer
**Jawab:** Common OTLP port, lesson port.

1. Process bind nahi hua.
2. 0.0.0.0 laptop pe sochna.
3. Secret nahi hai.

**Edges:** Debug store nahi karta.
:::

5. Sampling percent kyun nahi?

:::answer
**Jawab:** Config debug exporter hai, rate nahi.

1. 10 percent invent hota.
2. Head aur tail baad mein.
3. Production export alag hai.

**Edges:** Pehle pipeline samjho.
:::

6. Pipeline naam match kyun?

:::answer
**Jawab:** Receiver aur exporter ke naam same hone chahiye.

1. Galat naam start nahi karta.
2. Yahan start hoga hi nahi.
3. Sirf traces hain.

**Edges:** Metrics pipeline baad mein.
:::

## Assignment

Paper pe span aur trace ka farak do lines mein likho. Phir ek chhota collector socho: OTLP 4317 aur debug exporter. trace-demo-9 ko placeholder kaho. Duration ya trace count mat likhna. Customer body attribute mat likhna.

## Q&A

:::qa
Span aur trace ki definition?
---
Span ek timed operation hai, start aur end ke saath. Trace us request ke saare spans ka set hai jab woh services ke beech chalti hai.

trace-demo-1 placeholder hai. Koi duration capture nahi hua. Uber ka trace nahi hai.
:::

:::qa
Correlation id aur trace id?
---
Dono request ka naam ho sakte hain. Same id se log aur trace milte hain. Alag id pe join haath se hota hai.

Lesson mein same id better hai. Real hex id capture se aati hai.
:::

:::qa
Span attribute mein kya nahi?
---
Customer body, card, phone, aur raw user id har request pe. Route aur status theek hain. Trace backup mein rehti hai.

High cardinality mehngi hoti hai.
:::

:::qa
Debug exporter kya nahi karta?
---
Woh store nahi karta, sirf log karta hai. Sampling percent nahi hai. Production mein Jaeger jaisa backend aayega.

10 percent rate invent nahi kiya gaya.
:::

:::qa
4317 aur 0.0.0.0?
---
4317 common OTLP port hai, lesson port. 0.0.0.0 saari interfaces hai, laptop pe sochna, production mein careful. Process bind nahi hui.

Secret file mein nahi hai.
:::

:::qa
Pipeline sirf traces kyun?
---
Taaki span aur trace clear rahein. Metrics aur logs baad mein. Galat naam se pipeline nahi chalti, lekin yahan chalegi hi nahi.

Uber ke volume ka number nahi hai.
:::

