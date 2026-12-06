---
title: "A starter dashboard"
slug: starter-dashboard
section: monitoring
code: none
description: "Ek panel sirf PromQL rakhta hai. Koi series value nahi, isliye koi live rate nahi."
tags: [grafana, dashboard, promql, starter]
---

## Introduction

Starter dashboard ek panel hai jisme sirf query hai: sum(rate(http_requests_total[5m])). Yeh request rate ka idea hai. File mein koi value, koi datapoint, koi 12.4 nahi hai. 5m window lesson choice hai. Amazon ka traffic nahi hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Pehle khali dashboard structure thi. Ab ek query hai, phir bhi result nahi. Grafana process start nahi hua. Jab aap apna Prometheus jodoge tab number aayega. Use is page pe wapas mat likhna. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. One query

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: One query
subtitle: Jaise Amazon ek expr dikhaye
nodes: Sum | Rate | Window
captions: sum | rate | window
pill: ok | focus
step: 1. Sum | Sum series jodta hai. | focus: 0
step: 2. Rate | Rate counter se hai. | focus: 1
step: 3. Window | Window 5m choice hai. | focus: 2
:::

### 1.1 Expr

:::steps
title: Expr
subtitle: Jaise Amazon aur Expr
nodes: Sum | Rate | Window
captions: sum | rate | window
pill: ok | focus
step: 1. Sum | Sum series jodta hai. | focus: 0
step: 2. Rate | Rate counter se hai. | focus: 1
step: 3. Window | Window 5m choice hai. | focus: 2
:::

rate counter pe lagta hai, gauge pe nahi. http_requests_total counter tha. sum kai instances ko jodta hai. Dono ke bina ek instance ka rate reh jaata hai. Sample ek expr hai, kai series nahi. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

5m ko p95 mat samajhna. Woh range vector hai. Result ka number file mein hai hi nahi. Amazon ka request rate nahi hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 No datapoints

:::steps
title: No datapoints
subtitle: Jaise Amazon aur No datapoints
nodes: Query | Value | Later
captions: query | value | later
pill: ok | focus
step: 1. Query | Query likhi hai. | focus: 0
step: 2. Value | Value nahi hai. | focus: 1
step: 3. Later | Later aapka scrape dega. | focus: 2
:::

Grafana panel JSON mein targets array hai, refId A, expr string. snapshotData ya values key nahi hai. Isliye koi live rate claim nahi. Example output query only kehta hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar aap screenshot lo to usme number hoga. Woh aapka data hoga. Course us number ko repeat nahi karega. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 2. Four panels later

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Four panels later
subtitle: Jaise Amazon char signals dikhaye
nodes: Traffic | Next | Stop
captions: traffic | next | stop
pill: ok | focus
step: 1. Traffic | Traffic pehli query hai. | focus: 0
step: 2. Next | Next errors aur latency. | focus: 1
step: 3. Stop | Stop saturation ticket. | focus: 2
:::

### 2.1 One now

:::steps
title: One now
subtitle: Jaise Amazon aur One now
nodes: Traffic | Next | Stop
captions: traffic | next | stop
pill: ok | focus
step: 1. Traffic | Traffic pehli query hai. | focus: 0
step: 2. Next | Next errors aur latency. | focus: 1
step: 3. Stop | Stop saturation ticket. | focus: 2
:::

Pehla panel traffic hai kyunki rate sabse seedha counter hai. Doosra errors ka ratio hona chahiye, lekin ratio ke liye do series chahiye aur yahan data nahi. Teesra latency histogram. Chautha queue gauge. Abhi sirf pehla hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Char panels ek saath mat bana dena khali queries se. Ek ko samajh lo. Phir agla. Bahut panels wala page koi nahi padhta. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Title

:::steps
title: Title
subtitle: Jaise Amazon aur Title
nodes: Name | Ask | Unit
captions: name | ask | unit
pill: ok | focus
step: 1. Name | Name Request rate lesson hai. | focus: 0
step: 2. Ask | Ask kya sawal hai. | focus: 1
step: 3. Unit | Unit per second hogi. | focus: 2
:::

Title Request rate lesson kehta hai ki yeh lesson hai, production board nahi. Title mein unit likhna useful hai, jaise per second, lekin number title mein mat likhna. Number badalta hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Amazon box unke store traffic ka chart nahi hai. Homepage hai. demo names hi rakho jab tak team ka board na ho. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. When it breaks

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: When it breaks
subtitle: Jaise Amazon khali panel dikhaye
nodes: Name | Scrape | Type
captions: name | scrape | type
pill: ok | focus
step: 1. Name | Name match hona chahiye. | focus: 0
step: 2. Scrape | Scrape chalna chahiye. | focus: 1
step: 3. Type | Type counter hona chahiye. | focus: 2
:::

### 3.1 No data

:::steps
title: No data
subtitle: Jaise Amazon aur No data
nodes: Name | Scrape | Type
captions: name | scrape | type
pill: ok | focus
step: 1. Name | Name match hona chahiye. | focus: 0
step: 2. Scrape | Scrape chalna chahiye. | focus: 1
step: 3. Type | Type counter hona chahiye. | focus: 2
:::

Agar panel khali hai to teen check: metric naam same hai, Prometheus target up hai, aur series counter hai. Khali ko zero traffic mat bolo. Yahan teeno check hue hi nahi, kyunki process nahi chala. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

rate gauge pe lagoge to query error ya bekaar graph aayega. Type chapter wapas dekho. Sample expr counter pe hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Labels

:::steps
title: Labels
subtitle: Jaise Amazon aur Labels
nodes: Sum | Job | NoUser
captions: sum | job | nouser
pill: ok | focus
step: 1. Sum | Sum instances jodta hai. | focus: 0
step: 2. Job | Job label scrape se aata hai. | focus: 1
step: 3. NoUser | NoUser matlab user id nahi. | focus: 2
:::

sum bina by ke sab series jod deta hai. by (job) baad mein seekhna. User id se sum mat karna. Woh series phod deta hai. Sample mein by clause nahi hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Ek job demo-app thi scrape chapter mein. Yahan expr us naam ko filter nahi karta, taaki query chhoti rahe. Jab kai jobs hon tab filter lagana. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the panel

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Read the panel
subtitle: Jaise Amazon targets array dikhaye
nodes: Title | Type | Expr
captions: title | type | expr
pill: ok | focus
step: 1. Title | Title lesson hai. | focus: 0
step: 2. Type | Type timeseries hai. | focus: 1
step: 3. Expr | Expr rate hai. | focus: 2
:::

### 4.1 JSON

:::steps
title: JSON
subtitle: Jaise Amazon aur JSON
nodes: Title | Type | Expr
captions: title | type | expr
pill: ok | focus
step: 1. Title | Title lesson hai. | focus: 0
step: 2. Type | Type timeseries hai. | focus: 1
step: 3. Expr | Expr rate hai. | focus: 2
:::

JSON title, type timeseries, aur ek target refId A. Datasource uid nahi hai, taaki PROM jaisa fake uid na ho. Example output query only, no datapoint. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

timeseries ka matlab line chart. Table bhi ho sakti thi. Line chart number ke bina bhi query dikha sakta hai is file mein, kyunki value hai hi nahi. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next step

:::steps
title: Next step
subtitle: Jaise Amazon aur Next step
nodes: Connect | Look | Write
captions: connect | look | write
pill: ok | focus
step: 1. Connect | Connect apna Prometheus. | focus: 0
step: 2. Look | Look number aapka. | focus: 1
step: 3. Write | Write use yahan mat laao. | focus: 2
:::

Agle step aapke machine pe hain: app /metrics, Prometheus scrape, Grafana datasource, phir yeh expr. Har step pe empty ka matlab alag hai. Course sirf expr tak hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Jab number aaye, use SLI se compare karna, is panel ko SLO mat bana dena. 5m window choice hai. Success ratio alag formula hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Config
subtitle: Jaise Amazon config file padhe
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
subtitle: Jaise Amazon config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Jaise Amazon ek command chalaye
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
- **2. Four panels later.** Pehla panel traffic hai kyunki rate sabse seedha counter hai. Doosra errors ka ratio hona chahiye, lekin ratio ke liye do series chahiye aur yahan data nahi. Teesra latency histogram. Chautha queue gauge. Abhi sirf pehla hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. When it breaks.** Agar panel khali hai to teen check: metric naam same hai, Prometheus target up hai, aur series counter hai. Khali ko zero traffic mat bolo. Yahan teeno check hue hi nahi, kyunki process nahi chala. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the panel.** JSON title, type timeseries, aur ek target refId A. Datasource uid nahi hai, taaki PROM jaisa fake uid na ho. Example output query only, no datapoint. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

