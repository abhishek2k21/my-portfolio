---
title: "Metric types"
slug: metric-types
section: monitoring
code: none
description: "Counter badhta hai, gauge up-down hota hai, histogram buckets mein time rakhta hai."
tags: [metrics, counter, gauge, histogram]
---

## Introduction

Metric ek aisa named number hota hai jo time ke saath badalta hai, aur Prometheus mein iske teen common types hote hain. Counter sirf upar badhta hai—jaise ab tak kitni requests aayi hain—jabki gauge upar aur neeche dono ja sakta hai, jaise queue ki current length. Histogram values ko buckets mein rakhta hai, jaise request complete hone mein kitna time laga. Zyada detail ke liye [metric types](https://prometheus.io/docs/concepts/metric_types/) docs dekh sakte ho, aur dhyaan rakho ki yahan diye numbers sirf lesson lines hain, koi live server scrape nahi.

Sample text mein `http_requests_total 3` aur `checkout_queue 4` sirf types samjhane ke liye likhe gaye hain. Yahan koi server scrape nahi hua, yeh Zerodha ka live queue size nahi hai, aur `3` aur `4` sirf seekhne ke liye placeholder numbers hain.

## 1. Counter

### 1.1 Only up

Application code se counter ko kabhi reset karke neeche nahi giraya jata; woh sirf badhta rehta hai. Process restart hone par counter phir se `0` se shuru ho sakta hai, aur Prometheus is reset ko samajh kar sahi rate calculate kar leta hai. Hamare sample mein abhi koi rate nahi hai, sirf `3` ka total hai, aur metric labels mein kabhi secrets ya account IDs mat daalna.

`http_requests_total` mein `_total` lagane se saaf pata chalta hai ki yeh ek counter hai, gauge nahi, aur unit ko naam mein rakhna ek achhi habit hai. Is line ko ek static exposition example samjho, live dashboard ki value nahi, aur number dekhne se pehle hamesha metric type check karo.

### 1.2 Rate later

Exposition file mein total dekh kar turant "3 requests per second" mat bol dena, kyunki `3` sirf ek cumulative total hai, rate nahi. Rate nikalne ke liye `rate()` function aur `5m` jaisa window use hota hai, jo hum aage Prometheus chapter mein dekhenge aur jo yahan run nahi hua hai.

Counter se average nikalne ka galat tarika yeh hai ki bina restarts ka hisaab lagaye last value ko time se divide kar diya jaye. Isliye pehle metric type samajhna zaroori hai, kyunki galat type se galat graph banta hai.

## 2. Gauge and histogram

### 2.1 Gauge

Is lesson line mein `checkout_queue 4` ka matlab hai ki abhi 4 kaam queue mein wait kar rahe hain, aur agli scrape par yeh ghat kar `2` bhi ho sakta hai. Gauge current snapshot dikhata hai, total nahi, aur `4` sirf ek example hai, kisi live broker ki queue nahi.

Temperature jaise gauges zero ya usse neeche ja sakte hain, lekin queue ki length kabhi negative nahi honi chahiye—agar negative dikhe to woh ek bug hai. Yaad rakho ki SLI ek measurement hai aur SLO ek target, isliye dono ko ek mat samajhna.

### 2.2 Histogram

Histogram request duration ko buckets mein baant kar rakhta hai, jaise `0.1` second se kam ya `0.5` second se kam, jisse aap baad mein percentiles nikal sakte ho. Sample text mein histogram ka `TYPE` comment diya gaya hai lekin bucket lines nahi hain, taaki aap pehle counter aur gauge par dhyan de sakein—isliye yahan koi `p99` number nahi hai.

Average duration aksar dhokha deta hai kyunki ek hi bahut slow request pure average ko upar kheench leti hai, jabki histogram us slow request ko alag bucket mein dikhata hai. Jab aapke paas real bucket data aaye tab percentiles calculate karo.

## 3. Exposition text

### 3.1 TYPE line

Prometheus text format (jise [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/) mein padha ja sakta hai) mein `# TYPE` line metric ka naam aur type batati hai, aur uske baad ki line mein naam aur value hoti hai. Hamara chhota sample counter aur gauge dono ko bina Prometheus chalaye dikhata hai.

Labels—jaise status code ya path—baad mein aate hain, lekin unmein kabhi `user_id` ya email mat daalna kyunki har unique label se nayi time series banti hai aur cardinality bigadti hai. Is sample mein abhi koi label nahi hai.

### 3.2 Lesson numbers

`3` aur `4` ko kisi live graph ka last point mat samajhna; yeh sirf ek text file mein likhe numbers hain. Jab aap apna app scrape karoge tab yeh numbers badlenge, aur un live numbers ko in static examples mein wapas mat daalna.

Site par Zerodha box unki trading latency ka koi claim nahi hai, sirf homepage ka ek reference hai. Systems metric ideas share karte hain, apni private series nahi.

## 4. Read the text

### 4.1 Order

File ko upar se neeche padhein to do `# TYPE` comments ke baad do value lines aati hain: `http_requests_total` ek counter hai aur `checkout_queue` ek gauge. Example output unhi dono numbers ko dikhata hai aur saaf kehta hai ki yeh lesson lines hain, live scrape nahi.

Aage signals file mein aapko buckets ke bina ek histogram `TYPE` comment bhi milega—iska matlab yahi hai ki type alag hai lekin live data abhi nahi aaya hai. Agle chapter mein hum scrape config dekhenge.

### 4.2 Names

Ek achha metric naam batata hai ki kya measure ho raha hai aur uski unit kya hai: `_total` count ke liye aur `seconds` time ke liye. Queue ko kabhi seconds mein naam mat do, kyunki galat unit se galat alert banta hai.

Production mein metric ka naam badalne se purani series peeche chhoot jati hai, isliye naam soch-samajhkar rakho. Sample names seekhne ke liye chhote rakhe gaye hain, jabki aap apne app mein `demo_http_requests_total` jaisa prefix laga sakte ho.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Prometheus text exposition asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```text metrics.txt
# TYPE http_requests_total counter
# TYPE checkout_queue gauge
http_requests_total 3
checkout_queue 4
```

Example output, CI mein nahi chalta:

```output
http_requests_total 3 lesson line
checkout_queue 4 lesson line
no scrape
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A counter only goes up. A gauge goes up and down. | Counter sirf badhta hai. Gauge up aur down hota hai.
line: Three and four are lesson lines, not a live scrape. | Teen aur char lesson lines hain, live scrape nahi.
line: A total is not a rate. | Total rate nahi hota.
line: A histogram keeps times in buckets. | Histogram time ko buckets mein rakhta hai.
line: Do not put a user id in a label. | User id label mein mat daalo.
line: This page did not scrape a server. | Is page ne server scrape nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Counter.** Counter ko reset karke neeche nahi girate, application code se. Woh badhta rehta hai. Restart pe process naya start karta hai aur counter 0 se shuru ho sakta hai. Prometheus is jump ko samajh kar rate nikalta hai. Sample mein rate nahi hai, sirf total 3 hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti.
- **2. Gauge and histogram.** checkout_queue 4 ka matlab abhi 4 kaam wait kar rahe hain, is lesson line mein. Agli scrape pe 2 ho sakta hai. Gauge current value hai. Use total mat bolo. 4 live broker queue nahi hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Exposition text.** Prometheus text format mein # TYPE naam aur type hota hai, phir naam value. Sample mein counter aur gauge dono hain. Yeh format [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/) pe likha hai. Humne chhoti lines likhi hain. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti.
- **4. Read the text.** File padho: do TYPE comments, phir do value lines. http_requests_total counter hai. checkout_queue gauge hai. Example output wahi do numbers kehta hai aur lesson line likhta hai.
- **5. Edge.** Restart counter ko 0 kar sakta hai.

## Practice Questions

1. Counter aur gauge ka farak?

:::answer
**Jawab:** Counter sirf badhta hai. Gauge up aur down hota hai.

1. total suffix counter ka hai.
2. Queue gauge hai.
3. 3 aur 4 lesson hain.

**Edges:** Restart counter ko 0 kar sakta hai.
:::

2. 3 requests per second kyun nahi?

:::answer
**Jawab:** 3 total hai, rate nahi.

1. rate function baad mein.
2. Window aap choose karte ho.
3. Yahan function nahi chala.

**Edges:** Galat type galat graph hai.
:::

3. Histogram average se better kab?

:::answer
**Jawab:** Jab ek lambi request average ko kheench le.

1. Buckets ranges hain.
2. p99 yahan nahi.
3. Data abhi nahi.

**Edges:** TYPE comment buckets nahi hai.
:::

4. Label mein email kyun nahi?

:::answer
**Jawab:** Har unique value nayi series banati hai.

1. Cardinality bigadti hai.
2. Sample mein label nahi.
3. User id bhi mat daalo.

**Edges:** Path label bhi soch kar rakho.
:::

5. Exposition scrape kyun nahi?

:::answer
**Jawab:** Humne lines file mein likhi hain.

1. Server start nahi hua.
2. Zerodha queue nahi hai.
3. Apna number yahan mat laana.

**Edges:** Format docs pe hai.
:::

6. Naam mein unit kyun?

:::answer
**Jawab:** Taaki seconds aur count mix na hon.

1. Queue ko seconds mat bolo.
2. Rename purani series chhodta hai.
3. Prefix demo laga sakte ho.

**Edges:** Galat unit galat alert hai.
:::

## Assignment

Paper pe teen lines likho: ek counter orders_total 2, ek gauge queue 1, aur ek sentence ki histogram buckets mein time rakhta hai. Likho ki 2 aur 1 lesson lines hain, live scrape nahi. Rate mat likhna. Email label mat likhna.

## Q&A

:::qa
Teen metric types kaun se hain?
---
Counter sirf badhta hai, gauge up-down hota hai, histogram buckets mein values rakhta hai. Naam type batata hai.

Sample 3 aur 4 lesson lines hain. Scrape nahi hua.
:::

:::qa
Counter se rate kaise nahi nikalte?
---
Last value ko time se seedha divide mat karo. Restart 0 kar deta hai. Prometheus rate window pe nikalta hai. Yahan woh function nahi chala.

5m window aapki choice hai. Sample mein rate line hai hi nahi.
:::

:::qa
Queue gauge kyun hai?
---
Woh badh aur ghat sakti hai. Current value hai, total nahi. Negative bug hota. Sample 4 lesson hai, live broker nahi.

Temperature bhi gauge ho sakta hai. Unit naam mein rakho.
:::

:::qa
p99 yahan kyun nahi?
---
Histogram buckets sample mein nahi hain, sirf TYPE ka idea. Percentile data maangta hai. Data nahi hai.

Average ek lambi request se dhoka kha sakta hai. Yeh idea hai, number nahi.
:::

:::qa
Label cardinality kya bigadti hai?
---
Har unique user id nayi series banati hai. Prometheus unhe store karta hai. Email ya user id label mat banao.

Sample mein label hai hi nahi. Path bhi soch kar.
:::

:::qa
3 aur 4 kiske hain?
---
Hamari likhi hui lesson lines. Zerodha ka queue nahi. Jab aap scrape karoge number badlega. Use yahan mat laana.

Exposition format docs pe hai. Process start nahi hua.
:::

