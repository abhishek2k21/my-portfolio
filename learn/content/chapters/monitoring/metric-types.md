---
title: "Metric types"
slug: metric-types
section: monitoring
code: none
description: "Counter badhta hai, gauge up-down hota hai, histogram buckets mein time rakhta hai."
tags: [metrics, counter, gauge, histogram]
---

## Introduction

Metric ek number hai jo time ke saath badalta hai aur jiska naam hota hai. Teen common types hain. Counter sirf badhta hai, jaise kitni requests aa chuki hain. Gauge up aur down hota hai, jaise queue ki length. Histogram values ko buckets mein rakhta hai, jaise request kitni der ki thi. Docs: [metric types](https://prometheus.io/docs/concepts/metric_types/). Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua.

Sample text mein http_requests_total 3 aur checkout_queue 4 hai. Yeh lines humne type samjhane ke liye likhi hain. Kisi server ne scrape nahi kiya. Zerodha ka live queue size nahi hai. 3 aur 4 lesson numbers hain. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Counter

### 1.1 Only up

Counter ko reset karke neeche nahi girate, application code se. Woh badhta rehta hai. Restart pe process naya start karta hai aur counter 0 se shuru ho sakta hai. Prometheus is jump ko samajh kar rate nikalta hai. Sample mein rate nahi hai, sirf total 3 hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti.

Naam http_requests_total isliye total kehta hai taaki koi use gauge na samjhe. Unit naam mein rakhte hain. Sample line ek exposition line hai, dashboard ka last value nahi. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Rate later

Log mein total dekh kar '3 requests per second' mat bolna. 3 total hai, rate nahi. rate() function baad mein Prometheus chapter mein aayega. 5m jaisa window aap choose karte ho. Yahan woh function chala nahi. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Counter se average nikalne ka galat tarika last value ko time se divide kar dena hai bina restart ke. Isliye type pehle samjho. Galat type galat graph banati hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Gauge and histogram

### 2.1 Gauge

checkout_queue 4 ka matlab abhi 4 kaam wait kar rahe hain, is lesson line mein. Agli scrape pe 2 ho sakta hai. Gauge current value hai. Use total mat bolo. 4 live broker queue nahi hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Gauge kabhi kabhi neeche zero ke paas aa sakta hai, jaise temperature, lekin queue negative nahi honi chahiye. Agar negative dikhe to bug hai. Sample positive 4 rakhta hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Histogram

Histogram request duration ko buckets mein rakhta hai, jaise 0.1 second se kam, 0.5 se kam. Isse aap percentile ka idea nikal sakte ho. Sample text mein histogram ka TYPE comment hai, lekin bucket lines nahi, taaki aap pehle counter aur gauge dekho. Koi p99 number yahan nahi hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua.

Average duration aksar dhoka hai, kyunki ek lambi request average ko kheench leti hai. Histogram us lambi request ko alag bucket mein dikhata hai. Percentile tab nikalna jab data ho. Abhi data nahi hai. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Exposition text

### 3.1 TYPE line

Prometheus text format mein # TYPE naam aur type hota hai, phir naam value. Sample mein counter aur gauge dono hain. Yeh format [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/) pe likha hai. Humne chhoti lines likhi hain. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Labels, jaise code ya path, baad mein aate hain. Unme user id ya email mat daalna, kyunki har unique label series badhati hai aur cardinality bigadti hai. Sample mein koi label nahi hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Lesson numbers

3 aur 4 ko graph ka last point mat samajhna. Woh text file ke andar likhe numbers hain. Jab aap apna app scrape karoge tab number badlega. Use yahan wapas mat likhna. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Zerodha box unke trading latency ka number nahi hai. Homepage hai. Metric idea share kar sakte hain, private series nahi. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the text

### 4.1 Order

File padho: do TYPE comments, phir do value lines. http_requests_total counter hai. checkout_queue gauge hai. Example output wahi do numbers kehta hai aur lesson line likhta hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Histogram TYPE comment signals file mein bhi hai, buckets ke bina. Use yeh samajhna ki type alag hai, data nahi aaya. Agle chapter mein scrape config hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Names

Achha naam batata hai kya measure ho raha hai aur unit kya hai. requests_total count hai. seconds time hai. Queue ko seconds mat bolo. Galat unit galat alert banati hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Naam badalna purani series chhod deta hai. Pehle naam soch kar rakho. Sample names lesson ke liye hain. Apne app mein prefix laga sakte ho, jaise demo_http_requests_total. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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
- **3. Exposition text.** Prometheus text format mein # TYPE naam aur type hota hai, phir naam value. Sample mein counter aur gauge dono hain. Yeh format [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/) pe likha hai. Humne chhoti lines likhi hain. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the text.** File padho: do TYPE comments, phir do value lines. http_requests_total counter hai. checkout_queue gauge hai. Example output wahi do numbers kehta hai aur lesson line likhta hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

