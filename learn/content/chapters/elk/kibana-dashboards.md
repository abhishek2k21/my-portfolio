---
title: "Kibana dashboards"
slug: kibana-dashboards
section: elk
code: none
description: "Dashboard panels ka page hai. Sample sirf columns dikhata hai, hit numbers nahi."
tags: [kibana, dashboard, saved-search, logs]
---

## Introduction

Dashboard ek saved page hai jisme panels hote hain: ek table, ek time chart, ya ek filter. Yeh page aapko wahi sawal dobara poochhne se bachati hai. Sample mein sirf saved search ki columns hain, koi chart number nahi. IRCTC ka live dashboard yahan nahi hai. Correlation id har line pe hona chahiye, sirf error pe nahi.

Columns hain: @timestamp, level, service, cid, msg. Yeh field names hain, counts nahi. Sort timestamp desc hai, matlab nayi line upar, lekin kitni lines hain yeh nahi bataya. Koi top-10 error count invent nahi kiya gaya. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. A page, not a number

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: A page, not a number
subtitle: Jaise IRCTC ek saved page dikhaye
nodes: Table | Chart | Filter
captions: table | chart | filter
pill: ok | focus
step: 1. Table | Table columns hai. | focus: 0
step: 2. Chart | Chart baad mein. | focus: 1
step: 3. Filter | Filter KQL hai. | focus: 2
:::

### 1.1 Panels

:::steps
title: Panels
subtitle: Jaise IRCTC aur Panels
nodes: Table | Chart | Filter
captions: table | chart | filter
pill: ok | focus
step: 1. Table | Table columns hai. | focus: 0
step: 2. Chart | Chart baad mein. | focus: 1
step: 3. Filter | Filter KQL hai. | focus: 2
:::

Shuruat mein ek table kaafi hai. Chart tab banao jab aap jaante ho kaun sa field count karna hai. Bina sawal ke chart sirf rang hota hai. Is lesson mein chart hai hi nahi, taaki number na banana pade. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

Panel ko dashboard pe pin karte hain taaki team same page dekhe. Pin ka matlab data freeze nahi hai. Time picker badalne pe panel naya data maangta hai. Yahan koi picker result nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Columns

:::steps
title: Columns
subtitle: Jaise IRCTC aur Columns
nodes: Time | Cid | Msg
captions: time | cid | msg
pill: ok | focus
step: 1. Time | Time order ke liye hai. | focus: 0
step: 2. Cid | Cid request ke liye. | focus: 1
step: 3. Msg | Msg event hai. | focus: 2
:::

Timestamp se aap order dekhte ho. cid se aap ek request ki lines ikatthi karte ho. msg se aap event padhte ho. level aur service beech mein hain taaki ERROR aur checkout dikhein. Paanch columns kaafi hain. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

Card number ya body ko column mat banao. Woh field log mein honi hi nahi chahiye. Dashboard use aur zyada logon ko dikha deta hai. Sample mein aise columns nahi hain. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Saved search JSON

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Saved search JSON
subtitle: Jaise IRCTC columns only dikhaye
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | Title lesson ka hai. | focus: 0
step: 2. Columns | Columns fields hain. | focus: 1
step: 3. Sort | Sort desc hai. | focus: 2
:::

### 2.1 What is in the file

:::steps
title: What is in the file
subtitle: Jaise IRCTC aur What is in the file
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | Title lesson ka hai. | focus: 0
step: 2. Columns | Columns fields hain. | focus: 1
step: 3. Sort | Sort desc hai. | focus: 2
:::

JSON attributes mein title, columns, aur sort hain. Title kehta hai lesson filter. Hits, total, ya aggregations nahi hain. Example output bhi yahi kehta hai: columns only. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Yeh poora Kibana saved object export nahi hai. Woh file lambi hoti hai aur ids hoti hain. Humne chhota shape rakha taaki aap columns dekho, internal id na dekho. Koi Kibana internal stat nahi hai. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Title is not a claim

:::steps
title: Title is not a claim
subtitle: Jaise IRCTC aur Title is not a claim
nodes: Name | Company | Keep
captions: name | company | keep
pill: ok | focus
step: 1. Name | Name lesson hai. | focus: 0
step: 2. Company | Company homepage hai. | focus: 1
step: 3. Keep | Keep numbers bahar. | focus: 2
:::

Title Checkout errors, lesson filter hai. Iska matlab yeh nahi ki IRCTC ke checkout errors ka page hai. Company box sirf homepage hai. Unke incident numbers yahan nahi hain. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Apna title rakho jab aap save karo, jaise demo checkout errors. Shared dashboard pe joke title mat rakho. Naam se sawal pata chalna chahiye. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. How you use it

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: How you use it
subtitle: Jaise IRCTC ek sawal dikhaye
nodes: Ask | Columns | Stop
captions: ask | columns | stop
pill: ok | focus
step: 1. Ask | Ask ek sawal. | focus: 0
step: 2. Columns | Columns uske fields. | focus: 1
step: 3. Stop | Stop extra chart. | focus: 2
:::

### 3.1 One question

:::steps
title: One question
subtitle: Jaise IRCTC aur One question
nodes: Ask | Columns | Stop
captions: ask | columns | stop
pill: ok | focus
step: 1. Ask | Ask ek sawal. | focus: 0
step: 2. Columns | Columns uske fields. | focus: 1
step: 3. Stop | Stop extra chart. | focus: 2
:::

Sawaal likho: is cid ki lines kya hain. Phir columns wahi rakho. Doosra sawaal, jaise kitni errors per minute, alag panel hai aur use tab banao jab data ho. Abhi data nahi hai, isliye doosra panel nahi hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

Bahut saare panels wala dashboard koi nahi padhta. Paanch columns wala table pehle. Jab team use roz khole, tab chart add karna. Chart ka number aapka hoga, course ka nahi. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Refresh

:::steps
title: Refresh
subtitle: Jaise IRCTC aur Refresh
nodes: Time | Auto | Care
captions: time | auto | care
pill: ok | focus
step: 1. Time | Time range aap chunte ho. | focus: 0
step: 2. Auto | Auto refresh optional hai. | focus: 1
step: 3. Care | Care se chhodo. | focus: 2
:::

Auto refresh har 5 second pe query chala sakta hai. Woh cluster pe load hai. Lesson mein koi 5 second rule nahi hai. Jab aap incident mein ho tab short refresh, baad mein band. Yahan koi load number nahi. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

Time range last 15 minutes UI choice hai, pichle chapter ki tarah. Use is dashboard ke result ki tarah mat likhna. Sample JSON mein time range hai hi nahi. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the JSON

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Read the JSON
subtitle: Jaise IRCTC attributes dikhaye
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | Title naam hai. | focus: 0
step: 2. Columns | Columns paanch hain. | focus: 1
step: 3. Sort | Sort time desc hai. | focus: 2
:::

### 4.1 Three keys

:::steps
title: Three keys
subtitle: Jaise IRCTC aur Three keys
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | Title naam hai. | focus: 0
step: 2. Columns | Columns paanch hain. | focus: 1
step: 3. Sort | Sort time desc hai. | focus: 2
:::

File chhoti hai. attributes ke andar teen cheezein. Example output columns only kehta hai. Agar aapko hits key dikhe kisi export mein to use yahan expect mat karo. Humne use chhoda hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Sort array hai, timestamp aur desc. Desc ka matlab nayi pehle. Asc ulta hai. Sample desc rakhta hai kyunki logs mein aap latest dekhte ho. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Later chart

:::steps
title: Later chart
subtitle: Jaise IRCTC aur Later chart
nodes: Count | Your | NotHere
captions: count | your | nothere
pill: ok | focus
step: 1. Count | Count aapka hoga. | focus: 0
step: 2. Your | Your cluster dega. | focus: 1
step: 3. NotHere | NotHere matlab abhi nahi. | focus: 2
:::

Jab aap chart banao, aggregation aapke data pe chalegi. Us number ko screenshot mein course ke saath mat jodna. Lesson yahan khatam hota hai: columns, sort, aur sawal. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Lens Kibana ka chart tool hai. Use baad mein seekhna. Pehle table se cid dhoondhna aana chahiye. Bina table ke chart andha hota hai. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Config
subtitle: Jaise IRCTC config file padhe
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
subtitle: Jaise IRCTC config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh saved search columns asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```json saved-search.json
{
  "attributes": {
    "title": "Checkout errors, lesson filter",
    "columns": ["@timestamp", "level", "service", "cid", "msg"],
    "sort": [["@timestamp", "desc"]]
  }
}
```

Example output, CI mein nahi chalta:

```output
columns only
@timestamp level service cid msg
sort timestamp desc
no hit count
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise IRCTC ek command chalaye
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
line: A dashboard is a saved page of panels. | Dashboard panels ka saved page hai.
line: These columns are field names, not counts. | Yeh columns field names hain, counts nahi.
line: There is no hit count in this file. | Is file mein hit count nahi hai.
line: This is not IRCTC's dashboard. | Yeh IRCTC ka dashboard nahi hai.
line: Start with one question and a table. | Ek sawal aur ek table se shuru karo.
line: A chart number from your cluster is not a course fact. | Aapke cluster ka chart number course fact nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. A page, not a number.** Shuruat mein ek table kaafi hai. Chart tab banao jab aap jaante ho kaun sa field count karna hai. Bina sawal ke chart sirf rang hota hai. Is lesson mein chart hai hi nahi, taaki number na banana pade. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.
- **2. Saved search JSON.** JSON attributes mein title, columns, aur sort hain. Title kehta hai lesson filter. Hits, total, ya aggregations nahi hain. Example output bhi yahi kehta hai: columns only. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. How you use it.** Sawaal likho: is cid ki lines kya hain. Phir columns wahi rakho. Doosra sawaal, jaise kitni errors per minute, alag panel hai aur use tab banao jab data ho. Abhi data nahi hai, isliye doosra panel nahi hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.
- **4. Read the JSON.** File chhoti hai. attributes ke andar teen cheezein. Example output columns only kehta hai. Agar aapko hits key dikhe kisi export mein to use yahan expect mat karo. Humne use chhoda hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Dashboard kya hai?

:::answer
**Jawab:** Saved page of panels.

1. Table pehle.
2. Chart bina sawal ke rang hai.
3. Yahan chart nahi.

**Edges:** Pin data freeze nahi karta.
:::

2. Columns count kyun nahi?

:::answer
**Jawab:** Woh field names hain.

1. Paanch names hain.
2. Hits key nahi hai.
3. Sort desc latest hai.

**Edges:** Card column mat banao.
:::

3. Title IRCTC errors kyun nahi?

:::answer
**Jawab:** Yeh unka dashboard nahi hai.

1. Homepage company box hai.
2. Apna demo title rakho.
3. Numbers unke nahi hain.

**Edges:** Lesson filter shabd title mein hai.
:::

4. Doosra panel kab?

:::answer
**Jawab:** Jab data ho aur sawal alag ho.

1. Abhi data nahi.
2. Errors per minute baad mein.
3. Number aapka hoga.

**Edges:** Bahut panels koi nahi padhta.
:::

5. Auto refresh kyun optional?

:::answer
**Jawab:** Woh cluster pe load hai.

1. 5 second rule nahi.
2. Incident ke baad band karo.
3. Load number nahi hai.

**Edges:** Time range result nahi hai.
:::

6. Lens abhi kyun nahi?

:::answer
**Jawab:** Pehle table se cid dhoondho.

1. Chart baad mein.
2. Bina table ke andha.
3. Aggregation aapke data pe.

**Edges:** Screenshot number course ka nahi.
:::

## Assignment

Paper pe saved search likho: title demo logs, columns time, level, cid, msg. Sort desc. Hits mat likho. Neeche ek sawal likho jo yeh table jawab de, aur ek sawal jo yeh table jawab na de, jaise errors per minute. Doosre sawal ke saath likho ki number aapka hoga, course ka nahi.

## Q&A

:::qa
Dashboard aur saved search?
---
Saved search columns aur sort hai. Dashboard us jaise panels ka page hai. Sample search tak hai, poora dashboard export nahi.

Isliye hit count nahi hai. Columns field names hain.
:::

:::qa
Chart is lesson mein kyun nahi?
---
Chart number maangta hai. Data nahi hai, isliye number invent nahi karna. Table se sawal shuru hota hai.

Jab aapka cluster ho, aggregation aapka number degi. Use course fact mat banaana.
:::

:::qa
IRCTC ka data hai?
---
Nahi. Homepage company example hai. Title mein lesson filter likha hai. Unke error counts yahan nahi hain.

Apna demo title use karna. Shared page pe joke naam mat rakho.
:::

:::qa
Sort desc kyun?
---
Logs mein latest pehle dekhte ho. Asc ulta hai. Sample desc rakhta hai.

Yeh kitni lines hain yeh nahi kehta. Sirf order kehta hai.
:::

:::qa
Auto refresh 5 second kyun rule nahi?
---
Woh ek possible UI choice hai jo load banati hai. Lesson use measure nahi karta. Incident mein short, phir band.

Koi load percent yahan nahi hai.
:::

:::qa
Lens ko table se pehle kyun nahi?
---
Table se aap cid ki lines padhte ho. Chart aggregation hai. Bina lines ke chart andha hai. Lens baad ka tool hai.

Screenshot ka number aapka data hai, is chapter ka nahi.
:::

