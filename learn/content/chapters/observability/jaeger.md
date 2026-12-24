---
title: Jaeger
slug: jaeger
section: observability
code: none
description: "Jaeger traces dikhane wala UI hai. Yahan koi trace count nahi, UI start nahi hoti."
tags: [jaeger, tracing, ui, spans]
---

## Introduction

Jaeger distributed traces ko store karta hai aur unhe ek web UI mein span tree ke roop mein dikhata hai, jisse aap trace ID search karke dekh sakte ho ki kaun sa span slow tha. Setup details ke liye aap [Jaeger docs](https://www.jaegertracing.io/docs/) dekh sakte ho; Google ka box sirf homepage reference hai, aur is page par Jaeger ya collector start nahi hota.

Kyunki yahan Jaeger nahi chal raha, isliye koi trace count (jaise "10,000 per second") nahi diya gaya hai. `trace-demo-1` sirf ek placeholder hai jo kisi UI mein stored nahi hai, aur kyunki pichle chapter ka debug exporter traces store nahi karta, isliye Jaeger ko alag exporter chahiye hota hai. Spans mein kabhi secrets, phone numbers, ya customer data mat daalna.

## 1. What you look at

### 1.1 Tree

Jaeger UI mein root span incoming request hota hai aur child spans database calls ya agle services ko dikhate hain, jahan lamba bar ek slow span ko highlight karta hai. Hamare sample mein koi bar length nahi hai kyunki yahan koi trace render nahi hua—sirf tree ka concept samjhaya gaya hai.

Har span ka naam uske operation ke hisaab se rakho (jaise `GET /checkout` ya `db query`); agar har span ka naam sirf `request` rakh doge to poora tree bekaar ho jayega.

### 1.2 Search

Trace ID se search karne par ek single trace khulta hai, jabki service name se recent traces ki list milti hai. Yahan list khali hai—aur hum `0` count bhi nahi likhte—kyunki UI chala hi nahi. Jab UI start hi na hua ho to khali screen ko zero traffic mat samajhna.

Agar aap `trace-demo-1` search karoge to kuch nahi milega kyunki woh capture hi nahi hua tha; aapke apne local run mein jo trace ID aayegi woh aapke environment ki hogi.

## 2. How data gets there

### 2.1 Export

Aapka application OTLP ke zariye OpenTelemetry Collector ko data bhejta hai, aur collector Jaeger exporter ke through traces ko Jaeger tak pahunchata hai. Hamare sample collector mein sirf `debug` exporter tha, isliye jab tak aap export config nahi badloge tab tak Jaeger UI khali rahega.

Jaeger `all-in-one` local seekhne ke liye achha hai, jabki production mein storage alag rakha jata hai. Port numbers hamesha official docs se padho, yahan ke static notes ko live port mat samajhna.

### 2.2 Compare to logs

Log batata hai ki *kya* hua, jabki trace batata hai ki *time kahan gaya*—outage ke waqt dono ki zaroorat padti hai. Agar aapne error text log ya span par nahi likha hai, to sirf Jaeger dekh kar error message nahi milega.

Metrics overall request rate dikhate hain, jabki ek trace kisi ek particular request ko dikhata hai. Jab live data hoga tab Jaeger aapko us ek slow request ki detail dikha sakta hai.

## 3. Reading a tree without numbers

### 3.1 Question

Trace tree padhte waqt sabse bada sawal yeh hota hai: *sabse zyada time kis span ne liya?* Agar root span lamba hai aur child spans chhote hain, to aapka apna app slow hai; agar koi child span lamba hai, to woh downstream dependency slow hai.

Yahan `240 ms` jaisa koi millisecond number nahi diya gaya hai, kyunki asli durations aapke apne local runs mein aayenge.

### 3.2 Errors on spans

Span par error status set kiya ja sakta hai, jisse UI mein failed requests ko filter karna aasaan ho jata hai. Poora error message hamesha logs mein rakho aur span par sirf chhota error status lagao—request body kabhi span par mat daalna.

Google box unke production traces ka screenshot nahi hai; yeh bas itna dikhata hai ki badi teams UI mein individual requests ko inspect karti hain.

## 4. What this page shows

### 4.1 Not a screenshot

Humne yahan jaan-boojhkar koi screenshot nahi lagaya hai kyunki usmein aise counts ya durations dikhte jo humne measure hi nahi kiye. Pehle text se span tree samjho, aur jab aap locally Jaeger chalayein tab apne screenshots rakho.

Example output saaf kehta hai ki UI start nahi hua aur `trace-demo-1` store nahi hua—yahan koi fake trace list nahi hai.

### 4.2 Next human steps

Trace dekhna incident debugging ka sirf ek step hai, poora incident nahi. Uske baad on-call, runbooks, aur postmortems aate hain, aur sirf Jaeger yeh decide nahi karta ki page kab bajna chahiye.

Local testing ke liye pehle docs se `all-in-one` setup padho, phir ek demo request bhejo, aur tree dekhne ke baad hi koi latency report likho.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Jaeger UI note asli shape hai. Koi trace count, outage cost, ya private phone number yahan nahi hai. Yeh site Jaeger ya collector start nahi karti.

```text jaeger.txt
ui: not started
stored traces: not claimed
placeholder: trace-demo-1
```

Example output, CI mein nahi chalta:

```output
UI not started
trace-demo-1 not stored
no trace count
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Jaeger shows a span tree. This page did not start it. | Jaeger span tree dikhata hai. Is page ne use start nahi kiya.
line: trace-demo-1 was not captured. | trace-demo-1 capture nahi hua.
line: A blank UI is not zero traffic. | Khali UI zero traffic nahi hoti.
line: Ask which span holds the time. | Poocho time kis span mein gaya.
line: Keep the full error text in the log. | Poora error text log mein rakho.
line: Do not invent a millisecond for the lesson. | Lesson ke liye millisecond invent mat karo.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. What you look at.** UI mein root span request hai aur children database ya next service hain. Lamba bar slow span hai. Sample mein koi bar length nahi hai, kyunki koi trace render nahi hua. Idea tree ka hai. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. How data gets there.** App OTLP se collector ko bhejti hai. Collector Jaeger exporter se Jaeger ko bhej sakta hai. Sample collector sirf debug tha, Jaeger exporter nahi. Isliye UI khali rahegi jab tak export na badlo. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna.
- **3. Reading a tree without numbers.** Sawal yeh hai: time kis span mein gaya. Root lamba aur child chhota ho to app khud slow hai. Child lamba ho to woh dependency slow hai. Yeh sawal tab poochhna jab tree dikhe. Yahan tree nahi hai.
- **4. What this page shows.** Hum screenshot nahi laga rahe kyunki usme count ya duration ho sakta hai jo humne measure nahi kiya. Text se tree samjho. Jab aap Jaeger chalao tab screenshot apna rakho. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna.
- **5. Edge.** Jaeger exporter sample mein nahi tha.

## Practice Questions

1. Jaeger kya dikhata hai?

:::answer
**Jawab:** Span tree, trace id se.

1. Lamba bar slow span hai.
2. Yahan bar length nahi.
3. UI start nahi hui.

**Edges:** Screenshot nahi lagaya.
:::

2. trace-demo-1 milega?

:::answer
**Jawab:** Nahi. Capture nahi hua.

1. Apni run ka id alag hoga.
2. Use yahan paste mat karna.
3. Debug exporter store nahi karta.

**Edges:** Jaeger exporter sample mein nahi tha.
:::

3. Khali UI zero traffic hai?

:::answer
**Jawab:** Nahi, jab UI start hi na ho.

1. Count 0 bhi nahi likha.
2. Export pehle chahiye.
3. All-in-one local hai.

**Edges:** Port docs se padho.
:::

4. Log aur trace dono kyun?

:::answer
**Jawab:** Log kya hua. Trace time kahan gaya.

1. Error text log mein.
2. Same id se join.
3. Metrics rate dikhate hain.

**Edges:** p99 yahan nahi tha.
:::

5. 240 ms kyun nahi?

:::answer
**Jawab:** Woh aapki run ka hoga, lesson fact nahi.

1. Tree yahan nahi.
2. Sawal: kaun sa span.
3. Number invent mat karo.

**Edges:** Root lamba ho to app slow hai.
:::

6. Jaeger page decide karta hai?

:::answer
**Jawab:** Nahi. Woh ek step hai.

1. On-call aage hai.
2. Runbook aage hai.
3. Count report mat likho.

**Edges:** Google traces ka screenshot nahi.
:::

## Assignment

Paper pe Jaeger tree ka sawal likho: root lamba hai ya child. Trace id ko trace-demo-2 kaho aur likho ki woh placeholder hai. Koi millisecond ya trace count mat likhna. Ek line likho ki log aur trace dono kyun chahiye.

## Q&A

:::qa
Jaeger kya hai?
---
Traces ka UI jo span tree dikhata hai. Aap id se search karte ho. Yeh page UI start nahi karti aur count nahi deti.

Google ka backend nahi hai. Homepage example hai.
:::

:::qa
Debug exporter Jaeger kyun nahi?
---
Debug log karta hai, store nahi. Jaeger ko alag export chahiye. Sample mein woh exporter nahi tha, isliye UI khali rahegi.

All-in-one local seekhne ke liye hai. Hum start nahi kar rahe.
:::

:::qa
Blank screen ka matlab?
---
Ho sakta hai UI start hi na ho, ya export na ho. Use zero traffic mat kaho. Hum count 0 bhi nahi likhte.

trace-demo-1 maujood nahi hai.
:::

:::qa
Tree se kya poochte ho?
---
Time kis span mein gaya. Root lamba ho to app slow. Child lamba ho to dependency slow. Yahan tree nahi hai.

Millisecond aapki run ka hoga. 240 jaisa number invent nahi karna.
:::

:::qa
Log ke bina Jaeger kyun adhura?
---
Error ka poora text log mein hota hai. Trace time dikhata hai. Same id se dono milte hain.

Metrics rate dikhate hain, ek request nahi.
:::

:::qa
Is page ka output kya claim nahi karta?
---
Koi trace count nahi, koi stored trace-demo-1 nahi, koi screenshot nahi. UI not started honest line hai.

Aapka id yahan paste mat karna.
:::

