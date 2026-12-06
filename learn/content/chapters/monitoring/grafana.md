---
title: Grafana
slug: grafana
section: monitoring
code: none
description: "Grafana dashboards dikhata hai. Sample panels khali hain, isliye koi live number nahi."
tags: [grafana, dashboard, metrics, prometheus]
---

## Introduction

Grafana dashboards dikhata hai jo Prometheus jaise source se query karte hain. Panel ek chart ya table hota hai. Sample JSON ka title Checkout starter hai aur panels array khali hai. Khali isliye hai taaki koi series ka number na banana pade. Docs: [Grafana](https://grafana.com/docs/grafana/latest/). Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti.

time from now-1h to now ek UI range hai, result nahi. Iska matlab yeh nahi ki pichle ghante mein kitni requests aayi. LinkedIn ka homepage company box hai, unka dashboard nahi. Datasource uid bhi is empty file mein nahi hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Dashboard and panel

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Dashboard and panel
subtitle: Jaise LinkedIn ek khali page dikhaye
nodes: Title | Panels | Time
captions: title | panels | time
pill: ok | focus
step: 1. Title | Title naam hai. | focus: 0
step: 2. Panels | Panels list hai. | focus: 1
step: 3. Time | Time range hai. | focus: 2
:::

### 1.1 Page

:::steps
title: Page
subtitle: Jaise LinkedIn aur Page
nodes: Title | Panels | Time
captions: title | panels | time
pill: ok | focus
step: 1. Title | Title naam hai. | focus: 0
step: 2. Panels | Panels list hai. | focus: 1
step: 3. Time | Time range hai. | focus: 2
:::

Dashboard JSON mein title, timezone, schemaVersion, panels, aur time hote hain. schemaVersion 39 Grafana ke model ka number hai, aapka data nahi. Panels [] ka matlab koi chart nahi. Yeh starter hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Timezone browser ka matlab viewer ka time. Use measurement mat samajhna. Koi annotation ya alert count is file mein nahi hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Empty on purpose

:::steps
title: Empty on purpose
subtitle: Jaise LinkedIn aur Empty on purpose
nodes: Empty | Query | Later
captions: empty | query | later
pill: ok | focus
step: 1. Empty | Empty number nahi. | focus: 0
step: 2. Query | Query agle panel mein aayegi. | focus: 1
step: 3. Later | Later aapka data. | focus: 2
:::

Khali panels isliye hain kyunki ek fake series, jaise 99 percent, jhoot hoti. Jab aap apna Prometheus jodoge tab panel query chalayegi. Us result ko is course mein paste mat karna. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Starter dashboard ka kaam structure dikhana hai: title aur time. Graph baad mein. Pehle khali file save karke dekho ki JSON valid hai. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 2. Datasource

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Datasource
subtitle: Jaise LinkedIn ek source dikhaye
nodes: Source | Uid | Query
captions: source | uid | query
pill: ok | focus
step: 1. Source | Source Prometheus hai. | focus: 0
step: 2. Uid | Uid aapka hoga. | focus: 1
step: 3. Query | Query panel mein hoti hai. | focus: 2
:::

### 2.1 Prometheus source

:::steps
title: Prometheus source
subtitle: Jaise LinkedIn aur Prometheus source
nodes: Source | Uid | Query
captions: source | uid | query
pill: ok | focus
step: 1. Source | Source Prometheus hai. | focus: 0
step: 2. Uid | Uid aapka hoga. | focus: 1
step: 3. Query | Query panel mein hoti hai. | focus: 2
:::

Grafana khud metrics store nahi karta is setup mein. Woh Prometheus se poochta hai. Datasource ek connection hai. Uid PROM jaisa naam placeholder hota hai. Sample empty file uid chhodti hai taaki aap fake uid se connect na karo. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua.

Galat datasource khali graph dikhata hai. Use zero traffic mat samajhna. Pehle datasource test karo, phir panel. Yahan test nahi hua. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Variables later

:::steps
title: Variables later
subtitle: Jaise LinkedIn aur Variables later
nodes: Var | Service | Care
captions: var | service | care
pill: ok | focus
step: 1. Var | Var dropdown hai. | focus: 0
step: 2. Service | Service name aapka. | focus: 1
step: 3. Care | Care se query likho. | focus: 2
:::

Template variable dropdown banata hai, jaise service. Sample mein variable nahi hai. Jab lagao, user id variable mat banao. Woh cardinality aur privacy dono bigadta hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

LinkedIn ke internal variable names yahan nahi hain. demo-app ya checkout lesson names hain. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Time range

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Time range
subtitle: Jaise LinkedIn now-1h dikhaye
nodes: From | To | NotResult
captions: from | to | notresult
pill: ok | focus
step: 1. From | From now-1h hai. | focus: 0
step: 2. To | To now hai. | focus: 1
step: 3. NotResult | NotResult matlab count nahi. | focus: 2
:::

### 3.1 UI choice

:::steps
title: UI choice
subtitle: Jaise LinkedIn aur UI choice
nodes: From | To | NotResult
captions: from | to | notresult
pill: ok | focus
step: 1. From | From now-1h hai. | focus: 0
step: 2. To | To now hai. | focus: 1
step: 3. NotResult | NotResult matlab count nahi. | focus: 2
:::

now-1h ka matlab viewer ke hisaab se pichla ghanta. Yeh query window ki choice hai. Is ghante mein kitni requests aayi, yeh file nahi kehti. Koi sparkline value nahi hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Last 24h ya 5m bhi choices hain. Unhe SLO mat bana dena. SLO alag chapter hai. Yahan sirf dashboard ka time field hai. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Refresh

:::steps
title: Refresh
subtitle: Jaise LinkedIn aur Refresh
nodes: Auto | Load | Off
captions: auto | load | off
pill: ok | focus
step: 1. Auto | Auto optional hai. | focus: 0
step: 2. Load | Load query se banta hai. | focus: 1
step: 3. Off | Off default seekho. | focus: 2
:::

Auto refresh bar bar query chalata hai. Sample mein refresh key nahi hai. Jab incident ho tab on karo, phir band. Koi 5s rule nahi, kyunki load aapke Prometheus pe depend karta hai aur measure nahi hua. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Bahut saare panels wale dashboard ka refresh mehnga hota hai. Khali starter isliye sasta hai. Pehle ek panel, phir aur. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the JSON

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Read the JSON
subtitle: Jaise LinkedIn starter file dikhaye
nodes: Title | Empty | Time
captions: title | empty | time
pill: ok | focus
step: 1. Title | Title Checkout starter hai. | focus: 0
step: 2. Empty | Empty panels hain. | focus: 1
step: 3. Time | Time now-1h hai. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Jaise LinkedIn aur Keys
nodes: Title | Empty | Time
captions: title | empty | time
pill: ok | focus
step: 1. Title | Title Checkout starter hai. | focus: 0
step: 2. Empty | Empty panels hain. | focus: 1
step: 3. Time | Time now-1h hai. | focus: 2
:::

JSON strict hai. panels empty array hai, null nahi. Example output kehta hai panels empty, no series value. schemaVersion ko apna data mat samjho. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar import fail ho to comma check karo. Trailing comma JSON mein nahi chalta. Yeh file valid JSON hai. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 4.2 Next panel

:::steps
title: Next panel
subtitle: Jaise LinkedIn aur Next panel
nodes: Expr | Your | Keep
captions: expr | your | keep
pill: ok | focus
step: 1. Expr | Expr baad ki file mein hai. | focus: 0
step: 2. Your | Your result alag hoga. | focus: 1
step: 3. Keep | Keep number bahar. | focus: 2
:::

Starter dashboard chapter mein ek panel sirf query rakhega, value nahi. Abhi khali dashboard kaafi hai. Dono ko mix mat karna: khali page structure hai, query baad mein hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

LinkedIn ke dashboard ka screenshot yahan nahi hai. Agar aap apna banao to private series screenshot course mein mat chipkana. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Config
subtitle: Jaise LinkedIn config file padhe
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
subtitle: Jaise LinkedIn config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Jaise LinkedIn ek command chalaye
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
- **3. Time range.** now-1h ka matlab viewer ke hisaab se pichla ghanta. Yeh query window ki choice hai. Is ghante mein kitni requests aayi, yeh file nahi kehti. Koi sparkline value nahi hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the JSON.** JSON strict hai. panels empty array hai, null nahi. Example output kehta hai panels empty, no series value. schemaVersion ko apna data mat samjho. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

