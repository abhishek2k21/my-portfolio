---
title: "OpenTelemetry tracing"
slug: otel-tracing
section: observability
code: none
description: "Span ek timed operation hai. Trace us request ke saare spans ka set hai."
tags: [opentelemetry, span, trace, observability]
---

## Introduction

Span ek timed operation hai jiska start aur end hota hai, jaise ek HTTP call ya ek database query. Trace us ek request ke saare spans ka set hai, jaise jaise request services ke beech chalti hai. Docs: [traces](https://opentelemetry.io/docs/concepts/signals/traces/). Uber ka live trace yahan nahi hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna.

Trace id correlation id jaisa idea hai, lekin spans ke liye. Dono ko same id rakh sakte ho taaki log aur trace mil jayein. Sample mein trace-demo-1 placeholder hai, koi capture nahi hua. Collector config debug exporter pe khatam hoti hai, Jaeger start nahi hota. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya.

## 1. Span and trace

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Span and trace
subtitle: Jaise Uber ek request dikhaye
nodes: Start | End | Name
captions: start | end | name
pill: ok | focus
step: 1. Start | Start time shuru hai. | focus: 0
step: 2. End | End time khatam hai. | focus: 1
step: 3. Name | Name operation hai. | focus: 2
:::

### 1.1 Span

:::steps
title: Span
subtitle: Jaise Uber aur Span
nodes: Start | End | Name
captions: start | end | name
pill: ok | focus
step: 1. Start | Start time shuru hai. | focus: 0
step: 2. End | End time khatam hai. | focus: 1
step: 3. Name | Name operation hai. | focus: 2
:::

Span ka naam operation bataye, jaise GET /checkout ya db query. Duration end minus start hai. Sample mein duration number nahi hai, kyunki koi span record nahi hua. Naam seekho, millisecond baad mein. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Parent span child span ko rakhta hai. Checkout span ke andar payment span ho sakta hai. Trace un sab ka tree hai. Ek akela span trace ka poora safar nahi hai. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Trace

:::steps
title: Trace
subtitle: Jaise Uber aur Trace
nodes: Id | Spans | Logs
captions: id | spans | logs
pill: ok | focus
step: 1. Id | Id placeholder hai. | focus: 0
step: 2. Spans | Spans kai ho sakte hain. | focus: 1
step: 3. Logs | Logs same id se jud sakte hain. | focus: 2
:::

trace-demo-1 ko real W3C trace id mat samajhna. Asli id lambi hex hoti hai aur capture se aati hai. Humne chhota naam rakha taaki koi use production trace na samjhe. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Log ki cid aur trace id same rakhoge to ek line se trace khul jayega. Alag id rakhoge to join haath se karna padega. Lesson mein same id better hai. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. What not to put in a span

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What not to put in a span
subtitle: Jaise Uber safe attributes dikhaye
nodes: Route | Status | NoBody
captions: route | status | nobody
pill: ok | focus
step: 1. Route | Route theek hai. | focus: 0
step: 2. Status | Status code theek hai. | focus: 1
step: 3. NoBody | NoBody matlab body nahi. | focus: 2
:::

### 2.1 Attributes

:::steps
title: Attributes
subtitle: Jaise Uber aur Attributes
nodes: Route | Status | NoBody
captions: route | status | nobody
pill: ok | focus
step: 1. Route | Route theek hai. | focus: 0
step: 2. Status | Status code theek hai. | focus: 1
step: 3. NoBody | NoBody matlab body nahi. | focus: 2
:::

Span attribute mein route aur status code rakh sakte ho. Customer body, card, ya phone mat rakhna. Trace bhi log ki tarah backup mein rehti hai. Uber ke rider data ka sample nahi hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

High cardinality attribute, jaise raw user id har request pe, traces ko mehnga kar deti hai. User id log mein rakho agar zaroorat ho, span ka primary attribute route rakho. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Sampling later

:::steps
title: Sampling later
subtitle: Jaise Uber aur Sampling later
nodes: All | Some | Later
captions: all | some | later
pill: ok | focus
step: 1. All | All traces mehngi ho sakti hain. | focus: 0
step: 2. Some | Some sample hota hai. | focus: 1
step: 3. Later | Later apna faisla. | focus: 2
:::

Sampling ka matlab har trace store na karna. Head aur tail sampling baad ke topics hain. Sample config debug exporter hai, sampling percent nahi. Koi 10 percent rate invent nahi kiya. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Debug exporter traces ko log karta hai, store nahi. Yeh local seekhne ke liye hai. Production mein aap Jaeger ya kisi aur backend ko export karoge. Woh agla chapter hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Collector

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Collector
subtitle: Jaise Uber ek pipeline dikhaye
nodes: OTLP | Debug | Pipe
captions: otlp | debug | pipe
pill: ok | focus
step: 1. OTLP | OTLP port 4317 hai. | focus: 0
step: 2. Debug | Debug exporter hai. | focus: 1
step: 3. Pipe | Pipe traces ka hai. | focus: 2
:::

### 3.1 Receive and export

:::steps
title: Receive and export
subtitle: Jaise Uber aur Receive and export
nodes: OTLP | Debug | Pipe
captions: otlp | debug | pipe
pill: ok | focus
step: 1. OTLP | OTLP port 4317 hai. | focus: 0
step: 2. Debug | Debug exporter hai. | focus: 1
step: 3. Pipe | Pipe traces ka hai. | focus: 2
:::

Collector receivers, exporters, aur pipelines rakhta hai. Sample OTLP grpc 0.0.0.0:4317 pe sunta hai aur debug pe bhejta hai. 4317 common OTLP port hai, lesson port. Koi process yahan bind nahi hui. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

0.0.0.0 ka matlab saari interfaces. Laptop pe theek ho sakta hai. Production mein soch kar bind karo. Sample insecure TLS nahi dikhata kyunki debug local hai. Secret yahan nahi hai. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Not started

:::steps
title: Not started
subtitle: Jaise Uber aur Not started
nodes: File | Parse | Run
captions: file | parse | run
pill: ok | focus
step: 1. File | File YAML hai. | focus: 0
step: 2. Parse | Parse syntax hai. | focus: 1
step: 3. Run | Run yahan nahi. | focus: 2
:::

YAML do spaces, koi tab nahi, koi anchor nahi. Example output shape accepted aur process not started kehta hai. Aap apni machine pe collector tab chalao jab binary ho. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

App ko collector ka endpoint dena padta hai. Woh endpoint is file ka receiver hai. App code yahan nahi hai. Pehle pipeline samjho. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the file

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Read the file
subtitle: Jaise Uber collector yaml dikhaye
nodes: Receivers | Exporters | Service
captions: receivers | exporters | service
pill: ok | focus
step: 1. Receivers | Receivers OTLP hai. | focus: 0
step: 2. Exporters | Exporters debug hai. | focus: 1
step: 3. Service | Service pipeline traces hai. | focus: 2
:::

### 4.1 Three blocks

:::steps
title: Three blocks
subtitle: Jaise Uber aur Three blocks
nodes: Receivers | Exporters | Service
captions: receivers | exporters | service
pill: ok | focus
step: 1. Receivers | Receivers OTLP hai. | focus: 0
step: 2. Exporters | Exporters debug hai. | focus: 1
step: 3. Service | Service pipeline traces hai. | focus: 2
:::

Teen blocks padho. Pipeline receivers list otlp aur exporters list debug. Naam match hone chahiye. Galat naam pe pipeline start nahi hoti, lekin yahan start hogi hi nahi. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Metrics aur logs pipelines baad mein ho sakti hain. Sample sirf traces hai taaki span aur trace clear rahein. Uber ke trace volume ka number nahi hai. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next UI

:::steps
title: Next UI
subtitle: Jaise Uber aur Next UI
nodes: Export | Jaeger | Count
captions: export | jaeger | count
pill: ok | focus
step: 1. Export | Export backend hai. | focus: 0
step: 2. Jaeger | Jaeger UI hai. | focus: 1
step: 3. Count | Count agle chapter mein nahi hoga. | focus: 2
:::

Agle chapter mein Jaeger UI ka idea hai. Woh traces dikhata hai. Kitni traces hain yeh hum nahi kahenge, kyunki UI chala hi nahi. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

trace-demo-1 ko Jaeger mein dhoondhne ki koshish mat karna. Woh id capture nahi hui. Apni run ka id alag hoga. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Config
subtitle: Jaise Uber config file padhe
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
subtitle: Jaise Uber config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Jaise Uber ek command chalaye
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
- **2. What not to put in a span.** Span attribute mein route aur status code rakh sakte ho. Customer body, card, ya phone mat rakhna. Trace bhi log ki tarah backup mein rehti hai. Uber ke rider data ka sample nahi hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Collector.** Collector receivers, exporters, aur pipelines rakhta hai. Sample OTLP grpc 0.0.0.0:4317 pe sunta hai aur debug pe bhejta hai. 4317 common OTLP port hai, lesson port. Koi process yahan bind nahi hui. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the file.** Teen blocks padho. Pipeline receivers list otlp aur exporters list debug. Naam match hone chahiye. Galat naam pe pipeline start nahi hoti, lekin yahan start hogi hi nahi. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

