---
title: Jaeger
slug: jaeger
section: observability
code: none
description: "Jaeger traces dikhane wala UI hai. Yahan koi trace count nahi, UI start nahi hoti."
tags: [jaeger, tracing, ui, spans]
---

## Introduction

Jaeger traces store karke UI mein span tree dikhata hai. Aap trace id se search karte ho aur dekhte ho kaun sa span slow tha. Docs: [Jaeger docs](https://www.jaegertracing.io/docs/). Google ka homepage company box hai, unka tracing backend nahi. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya.

Is page ne Jaeger start nahi kiya. Koi trace count, jaise 10 hazar per second, nahi diya gaya. trace-demo-1 placeholder hai aur UI mein maujood nahi hai. Collector debug exporter store nahi karta, isliye Jaeger ko alag export chahiye hota hai. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. What you look at

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: What you look at
subtitle: Jaise Google ek tree dikhaye
nodes: Root | Child | Time
captions: root | child | time
pill: ok | focus
step: 1. Root | Root pehla span hai. | focus: 0
step: 2. Child | Child andar ka kaam hai. | focus: 1
step: 3. Time | Time bar length hai. | focus: 2
:::

### 1.1 Tree

:::steps
title: Tree
subtitle: Jaise Google aur Tree
nodes: Root | Child | Time
captions: root | child | time
pill: ok | focus
step: 1. Root | Root pehla span hai. | focus: 0
step: 2. Child | Child andar ka kaam hai. | focus: 1
step: 3. Time | Time bar length hai. | focus: 2
:::

UI mein root span request hai aur children database ya next service hain. Lamba bar slow span hai. Sample mein koi bar length nahi hai, kyunki koi trace render nahi hua. Idea tree ka hai. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Span ka naam operation hona chahiye. Agar sab span ka naam 'request' hai to tree bekaar hai. Naam pehle chapter wala rakho: GET /checkout, db query. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Search

:::steps
title: Search
subtitle: Jaise Google aur Search
nodes: Id | Service | Empty
captions: id | service | empty
pill: ok | focus
step: 1. Id | Id se exact trace. | focus: 0
step: 2. Service | Service se list. | focus: 1
step: 3. Empty | Empty matlab data nahi. | focus: 2
:::

Trace id se ek trace khulta hai. Service name se recent traces ki list. Sample mein list khali hai aur hum count 0 bhi nahi likhte, kyunki UI chali hi nahi. Khali screen ko zero traffic mat samajhna jab UI start hi na ho. Docs link isliye hai taaki aap naam khud check kar sako.

trace-demo-1 search karoge to nahi milega. Woh id capture nahi hui. Apni run ka id UI dikhayega, use yahan paste mat karna. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 2. How data gets there

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: How data gets there
subtitle: Jaise Google export dikhaye
nodes: App | Collector | Jaeger
captions: app | collector | jaeger
pill: ok | focus
step: 1. App | App spans banati hai. | focus: 0
step: 2. Collector | Collector bhej sakta hai. | focus: 1
step: 3. Jaeger | Jaeger store karta hai. | focus: 2
:::

### 2.1 Export

:::steps
title: Export
subtitle: Jaise Google aur Export
nodes: App | Collector | Jaeger
captions: app | collector | jaeger
pill: ok | focus
step: 1. App | App spans banati hai. | focus: 0
step: 2. Collector | Collector bhej sakta hai. | focus: 1
step: 3. Jaeger | Jaeger store karta hai. | focus: 2
:::

App OTLP se collector ko bhejti hai. Collector Jaeger exporter se Jaeger ko bhej sakta hai. Sample collector sirf debug tha, Jaeger exporter nahi. Isliye UI khali rahegi jab tak export na badlo. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Jaeger all-in-one local seekhne ke liye hai. Production mein storage alag hota hai. Hum all-in-one start nahi kar rahe. Port numbers docs se padhna, yahan se copy karke claim mat karna ki koi port live hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna.

### 2.2 Compare to logs

:::steps
title: Compare to logs
subtitle: Jaise Google aur Compare to logs
nodes: Log | Trace | Both
captions: log | trace | both
pill: ok | focus
step: 1. Log | Log line hai. | focus: 0
step: 2. Trace | Trace tree hai. | focus: 1
step: 3. Both | Both same id se. | focus: 2
:::

Log batata hai kya hua. Trace batata hai kahan time gaya. Dono chahiye. Sirf Jaeger se error message ka text nahi milta agar aapne use span pe likha hi nahi. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Metrics rate dikhate hain. Trace ek request dikhata hai. Golden signals mein latency ka p99 nahi tha. Jaeger us ek slow request ko dikha sakta hai jab data ho. Abhi data nahi hai. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Reading a tree without numbers

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Reading a tree without numbers
subtitle: Jaise Google kaun sa span dikhaye
nodes: Which | Child | Next
captions: which | child | next
pill: ok | focus
step: 1. Which | Which span lamba hai. | focus: 0
step: 2. Child | Child uske andar. | focus: 1
step: 3. Next | Next service ya db. | focus: 2
:::

### 3.1 Question

:::steps
title: Question
subtitle: Jaise Google aur Question
nodes: Which | Child | Next
captions: which | child | next
pill: ok | focus
step: 1. Which | Which span lamba hai. | focus: 0
step: 2. Child | Child uske andar. | focus: 1
step: 3. Next | Next service ya db. | focus: 2
:::

Sawal yeh hai: time kis span mein gaya. Root lamba aur child chhota ho to app khud slow hai. Child lamba ho to woh dependency slow hai. Yeh sawal tab poochhna jab tree dikhe. Yahan tree nahi hai. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Koi millisecond example, jaise 240 ms, yahan nahi hai. Woh aapki run ka hoga. Use lesson fact mat banaana. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 3.2 Errors on spans

:::steps
title: Errors on spans
subtitle: Jaise Google aur Errors on spans
nodes: Status | Tag | Log
captions: status | tag | log
pill: ok | focus
step: 1. Status | Status error ho sakta hai. | focus: 0
step: 2. Tag | Tag attribute hai. | focus: 1
step: 3. Log | Log text alag hai. | focus: 2
:::

Span status error dikha sakta hai. Usse aap failed request ka tree kholte ho. Error message poora log mein rakho, span pe chhota status. Body span pe mat likho. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Google box unke production traces ka screenshot nahi hai. Sirf itna hai ki ek badi site UI se ek request dekh sakti hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. What this page shows

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: What this page shows
subtitle: Jaise Google no UI dikhaye
nodes: Docs | Idea | Your
captions: docs | idea | your
pill: ok | focus
step: 1. Docs | Docs link hai. | focus: 0
step: 2. Idea | Idea tree hai. | focus: 1
step: 3. Your | Your run alag hogi. | focus: 2
:::

### 4.1 Not a screenshot

:::steps
title: Not a screenshot
subtitle: Jaise Google aur Not a screenshot
nodes: Docs | Idea | Your
captions: docs | idea | your
pill: ok | focus
step: 1. Docs | Docs link hai. | focus: 0
step: 2. Idea | Idea tree hai. | focus: 1
step: 3. Your | Your run alag hogi. | focus: 2
:::

Hum screenshot nahi laga rahe kyunki usme count ya duration ho sakta hai jo humne measure nahi kiya. Text se tree samjho. Jab aap Jaeger chalao tab screenshot apna rakho. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Example output kehta hai UI not started, trace-demo-1 not stored. Yeh honest line hai. Koi fake trace list nahi. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next human steps

:::steps
title: Next human steps
subtitle: Jaise Google aur Next human steps
nodes: Oncall | Book | Page
captions: oncall | book | page
pill: ok | focus
step: 1. Oncall | Oncall agla chapter hai. | focus: 0
step: 2. Book | Book runbook hai. | focus: 1
step: 3. Page | Page incident hai. | focus: 2
:::

Trace dekhna incident ka ek step hai, poora incident nahi. On-call, runbook, aur postmortem aage hain. Jaeger akele se page decide nahi karta. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Pehle local all-in-one docs se padho, phir ek demo request bhejo, phir tree dekho. Count report mat likhna jab tak aapka UI na ho. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Config
subtitle: Jaise Google config file padhe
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
subtitle: Jaise Google config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Jaise Google ek command chalaye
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
- **2. How data gets there.** App OTLP se collector ko bhejti hai. Collector Jaeger exporter se Jaeger ko bhej sakta hai. Sample collector sirf debug tha, Jaeger exporter nahi. Isliye UI khali rahegi jab tak export na badlo. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Reading a tree without numbers.** Sawal yeh hai: time kis span mein gaya. Root lamba aur child chhota ho to app khud slow hai. Child lamba ho to woh dependency slow hai. Yeh sawal tab poochhna jab tree dikhe. Yahan tree nahi hai. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. What this page shows.** Hum screenshot nahi laga rahe kyunki usme count ya duration ho sakta hai jo humne measure nahi kiya. Text se tree samjho. Jab aap Jaeger chalao tab screenshot apna rakho. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

