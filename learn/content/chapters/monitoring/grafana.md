---
title: Grafana
slug: grafana
section: monitoring
code: none
description: "Grafana dashboards dikhata hai. Sample panels khali hain, isliye koi live number nahi."
tags: [grafana, dashboard, metrics, prometheus]
---

## Introduction

Grafana aise dashboards dikhata hai jo Prometheus jaise data sources se metrics query karte hain, aur har chart ya table ko ek panel kaha jata hai. Hamare sample JSON ka title `Checkout starter` hai aur `panels` array jaan-boojhkar khali rakha gaya hai taaki koi fake series number na banana pade. Full schema details ke liye aap [Grafana](https://grafana.com/docs/grafana/latest/) docs dekh sakte hain; metric labels mein secrets ya account IDs mat daalna, aur dhyaan rahe ki yeh page Prometheus start nahi karti.

`time` block (`from: now-1h` se `to: now`) sirf ek UI query range hai, koi result nahi—yeh nahi batata ki pichle ghante mein kitni requests aayi. LinkedIn ka reference sirf company box ke liye hai, unka internal dashboard nahi, aur is khali file mein koi datasource `uid` bhi nahi hai. Kisi bhi number ko dekhne se pehle hamesha uska metric type (counter, gauge, ya histogram) check karo.

## 1. Dashboard and panel

### 1.1 Page

Dashboard JSON mein `title`, `timezone`, `schemaVersion`, `panels`, aur `time` hote hain. Yahan `schemaVersion: 39` Grafana ke apne JSON model ka version hai, aapka data nahi, aur `panels: []` ka matlab hai ki abhi koi chart configured nahi hai. Neeche diya gaya output sirf ek example hai, kyunki is site ne Grafana ya Prometheus start nahi kiya hai.

`timezone: "browser"` ka matlab hai ki timestamps viewer ke local time mein dikhenge; isse koi measurement mat samajhna. Is starter file mein koi annotation ya alert count nahi hai, aur har value sirf seekhne ke liye ek placeholder hai.

### 1.2 Empty on purpose

`panels` array ko jaan-boojhkar khali rakha gaya hai kyunki 99% availability jaisi koi fake series dikhana galat hota. Jab aap apna khud ka Prometheus connect karoge, tab har panel asli query chalayega—lekin apne live production results ko is course mein paste mat karna.

Is starter dashboard ka kaam sirf basic JSON structure (`title` aur `time`) dikhana hai, jabki graphs baad mein aayenge. Pehle khali file save karke check karo ki JSON valid hai, aur yaad rakho ki SLI ek measurement hai aur SLO ek target.

## 2. Datasource

### 2.1 Prometheus source

Is setup mein Grafana khud metrics store nahi karta, balki datasource connection ke zariye Prometheus se query karta hai. `PROM` jaisa datasource `uid` ek placeholder naam hota hai, aur is khali sample mein `uid` isliye hata diya gaya hai taaki aap kisi fake `uid` se connect karne ki koshish na karein.

Agar datasource galat set ho to graph khali dikhega, lekin use zero traffic mat samajhna. Pehle datasource connection test karo aur phir panel check karo; kisi bhi example percentage ko assumption samjho, kisi company ka live SLO nahi.

### 2.2 Variables later

Template variable dashboard par ek dropdown banata hai—jaise service select karne ke liye—lekin is sample mein abhi koi variable nahi hai. Jab aap baad mein variable add karein, to kabhi `user_id` variable mat banana kyunki isse cardinality aur privacy dono kharab hote hain.

LinkedIn ke internal variable names yahan nahi hain; `demo-app` aur `checkout` sirf lesson placeholders hain. Hamesha placeholder aur asli production value ka farak clear rakho.

## 3. Time range

### 3.1 UI choice

`now-1h` ka matlab hai viewer ke time ke hisaab se pichla ek ghanta. Yeh sirf query window ki ek UI choice hai; yeh file yeh nahi batati ki us ghante mein kitni requests aayi ya koi sparkline value kya thi.

Aap debugging ke liye `Last 24h` ya `5m` bhi choose kar sakte ho, lekin dashboard ke time picker ko SLO window mat samajhna. SLO ek alag chapter mein cover hota hai, jabki yahan sirf dashboard ka `time` field hai.

### 3.2 Refresh

Auto-refresh baar-baar panel ki queries ko run karta hai, aur is sample mein `refresh` key nahi di gayi hai. Incident ke dauran live updates ke liye ise on karo aur baad mein band kar do; iske liye koi fixed `5s` rule nahi hai kyunki query load aapke Prometheus par depend karta hai.

Bahut saare panels wale dashboard ko baar-baar refresh karna expensive hota hai. Isliye yeh khali starter file sasti aur safe hai—pehle ek panel se shuru karo aur phir aage badho.

## 4. Read the JSON

### 4.1 Keys

JSON ka syntax strict hota hai: `panels` ek empty array (`[]`) hona chahiye, `null` nahi, aur example output confirm karta hai ki yahan koi series value nahi hai. `schemaVersion` ko apna data mat samjho aur har number ko sirf ek lesson placeholder maano.

Agar Grafana mein JSON import fail ho, to commas check karo kyunki JSON mein trailing comma allow nahi hota. Yahan di gayi file bilkul valid JSON hai.

### 4.2 Next panel

`starter-dashboard` chapter mein hum ek panel rakhenge jismein sirf query hogi, koi fake value nahi. Abhi ke liye dono ko alag rakho: khali dashboard structure sikhata hai aur query panel uske baad aata hai.

Yahan LinkedIn ke dashboard ka koi screenshot nahi hai, aur agar aap apna dashboard banate ho to private production series ka screenshot public notes mein mat lagana. Number dekhne se pehle metric type zaroor check karo.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Grafana dashboard JSON asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```json dashboard.json
{
  "title": "Checkout starter",
  "timezone": "browser",
  "schemaVersion": 39,
  "panels": [],
  "time": { "from": "now-1h", "to": "now" }
}
```

Example output, CI mein nahi chalta:

```output
title Checkout starter
panels empty
no series value
time now-1h is a UI choice
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Grafana shows dashboards. Prometheus stores the series. | Grafana dashboards dikhata hai. Prometheus series store karta hai.
line: Empty panels mean no series value was invented. | Khali panels ka matlab hai series value invent nahi hui.
line: now-1h is a time window, not a request count. | now-1h time window hai, request count nahi.
line: An empty graph is not automatically zero traffic. | Khali graph apne aap zero traffic nahi hota.
line: This is not a LinkedIn dashboard. | Yeh LinkedIn ka dashboard nahi hai.
line: Do not paste a private series screenshot into the course. | Private series ka screenshot course mein mat chipkana.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Dashboard and panel.** Dashboard JSON mein title, timezone, schemaVersion, panels, aur time hote hain. schemaVersion 39 Grafana ke model ka number hai, aapka data nahi. Panels [] ka matlab koi chart nahi. Yeh starter hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Datasource.** Grafana khud metrics store nahi karta is setup mein. Woh Prometheus se poochta hai. Datasource ek connection hai. Uid PROM jaisa naam placeholder hota hai. Sample empty file uid chhodti hai taaki aap fake uid se connect na karo. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua.
- **3. Time range.** now-1h ka matlab viewer ke hisaab se pichla ghanta. Yeh query window ki choice hai. Is ghante mein kitni requests aayi, yeh file nahi kehti. Koi sparkline value nahi hai. Neeche ka output example hai.
- **4. Read the JSON.** JSON strict hai. panels empty array hai, null nahi. Example output kehta hai panels empty, no series value. schemaVersion ko apna data mat samjho.
- **5. Edge.** Bahut panels mehnga refresh hai.

## Practice Questions

1. Grafana metrics store karta hai?

:::answer
**Jawab:** Nahi. Woh Prometheus se poochta hai.

1. Datasource connection hai.
2. Uid sample mein nahi.
3. Khali graph zero nahi.

**Edges:** Pehle datasource test karo.
:::

2. panels [] kyun?

:::answer
**Jawab:** Taaki fake series na likhni pade.

1. 99 percent jhoot hota.
2. Structure pehle.
3. Result baad mein aapka.

**Edges:** schemaVersion data nahi hai.
:::

3. now-1h result hai?

:::answer
**Jawab:** Nahi. UI range hai.

1. Kitni requests nahi bataya.
2. 5m bhi choice hai.
3. SLO alag chapter hai.

**Edges:** Sparkline value nahi hai.
:::

4. Refresh key kyun nahi?

:::answer
**Jawab:** Auto refresh load hai aur measure nahi hua.

1. Incident mein on, phir off.
2. 5s rule nahi.
3. Ek panel pehle.

**Edges:** Bahut panels mehnga refresh hai.
:::

5. User id variable kyun nahi?

:::answer
**Jawab:** Cardinality aur privacy dono bigadte hain.

1. Service variable theek ho sakta hai.
2. Sample mein variable nahi.
3. LinkedIn names nahi hain.

**Edges:** demo-app lesson naam hai.
:::

6. Empty graph ka matlab?

:::answer
**Jawab:** Ho sakta hai datasource galat ho, zero traffic nahi.

1. Test pehle.
2. Phir panel.
3. Yahan test nahi hua.

**Edges:** Fake uid se connect mat karo.
:::

## Assignment

Paper pe chhota dashboard JSON likho: title Demo starter, panels empty array, time now-1h to now. Likho ki panels khali kyun hain aur now-1h request count kyun nahi hai. schemaVersion ko data mat samajhna. Koi series value mat likhna. Yeh file Grafana process start nahi karegi.

## Q&A

:::qa
Grafana aur Prometheus ka farak?
---
Is setup mein Prometheus store karta hai aur Grafana pooch kar dikhata hai. Datasource connection hai.

Sample panels khali hain. Koi series value nahi. LinkedIn ka dashboard nahi hai.
:::

:::qa
Khali panel zero traffic kyun nahi?
---
Galat datasource bhi khali graph dikhata hai. Pehle connection test karo. Fake 99 percent mat likho.

Uid PROM placeholder hota, is empty file mein hai hi nahi.
:::

:::qa
now-1h kya nahi kehta?
---
Pichle ghante ki request count nahi. Woh UI window hai. Sparkline value file mein nahi.

5m ya 24h bhi choices hain. SLO nahi.
:::

:::qa
schemaVersion 39 kya hai?
---
Grafana model ka version number, aapka metric nahi. Use data mat samjho.

JSON valid hai. Trailing comma mat chhodna.
:::

:::qa
Auto refresh rule kyun nahi?
---
Woh load hai jo aapke server pe depend karta hai. Measure nahi hua. Incident mein short, phir band.

Bahut panels refresh ko mehnga banate hain. Ek panel pehle.
:::

:::qa
User id dropdown kyun nahi?
---
Har user nayi series aur privacy risk hai. Service name variable theek ho sakta hai. Sample mein variable hai hi nahi.

LinkedIn ke internal names yahan nahi.
:::

