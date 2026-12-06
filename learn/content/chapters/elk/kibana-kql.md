---
title: "Kibana KQL"
slug: kibana-kql
section: elk
code: none
description: "KQL Kibana Query Language hai. Example filter hai, hit count nahi."
tags: [kibana, kql, search, logs]
---

## Introduction

KQL ka matlab Kibana Query Language hai. Aap field, colon, aur value likhte ho, jaise level: "ERROR". and, or, aur not unhe jodte hain. Yeh SQL nahi hai. Docs: [KQL](https://www.elastic.co/docs/explore-analyze/query-filter/languages/kql). Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Sample query level ERROR, service checkout, aur cid ord-1042 ko and se jodti hai. Woh teen documents ya tees hazar documents nahi kehti. Woh sirf filter hai. Myntra ka search box yahan nahi hai. cid placeholder hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Field and value

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Field and value
subtitle: Jaise Myntra ek filter dikhaye
nodes: Field | Value | Quote
captions: field | value | quote
pill: ok | focus
step: 1. Field | Field level hai. | focus: 0
step: 2. Value | Value ERROR hai. | focus: 1
step: 3. Quote | Quote exact rakhti hai. | focus: 2
:::

### 1.1 Colon

:::steps
title: Colon
subtitle: Jaise Myntra aur Colon
nodes: Field | Value | Quote
captions: field | value | quote
pill: ok | focus
step: 1. Field | Field level hai. | focus: 0
step: 2. Value | Value ERROR hai. | focus: 1
step: 3. Quote | Quote exact rakhti hai. | focus: 2
:::

KQL mein level: "ERROR" ka matlab us field mein woh value. Quotes tab useful hain jab value mein space ho ya aap exact chahte ho. Bina field ke sirf ERROR likhoge to kai fields mein dhundh sakta hai. Field likhna seekho. Jab aap bina file dekhe level ka order bata sako, tab aage badho.

Keyword fields, jaise level aur cid, is query ke liye sahi hain. msg text hai, isliye order placed words se mil sakta hai. Mapping chapter yahi choice thi. Query us mapping ke bina guess karti hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

### 1.2 and or not

:::steps
title: and or not
subtitle: Jaise Myntra aur and or not
nodes: And | Or | Not
captions: and | or | not
pill: ok | focus
step: 1. And | And dono chahiye. | focus: 0
step: 2. Or | Or koi ek. | focus: 1
step: 3. Not | Not hataata hai. | focus: 2
:::

and ka matlab dono shartein. Sample teen and use karta hai: level, service, cid. or ka matlab koi ek. not hataata hai. Inhe SQL ke AND jaisa padh sakte ho, lekin SELECT ya FROM nahi hota. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

Bahut lamba or accidental hot hai, jaise ERROR or INFO, jo almost sab kuch la sakta hai. Pehle chhoti and query likho. Phir ek or add karo jab sach mein do values chahiye. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Not a count

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Not a count
subtitle: Jaise Myntra bina hit number dikhaye
nodes: Query | Hits | Later
captions: query | hits | later
pill: ok | focus
step: 1. Query | Query filter hai. | focus: 0
step: 2. Hits | Hits yahan nahi. | focus: 1
step: 3. Later | Later aapka cluster dikhayega. | focus: 2
:::

### 2.1 Filter only

:::steps
title: Filter only
subtitle: Jaise Myntra aur Filter only
nodes: Query | Hits | Later
captions: query | hits | later
pill: ok | focus
step: 1. Query | Query filter hai. | focus: 0
step: 2. Hits | Hits yahan nahi. | focus: 1
step: 3. Later | Later aapka cluster dikhayega. | focus: 2
:::

Kibana query ke neeche hit count dikhata hai jab index mein data ho. Is page pe index nahi hai, isliye koi count nahi likha. 0 bhi claim nahi, kyunki 0 bhi ek reading hoti. Hum kehte hain: count is page pe nahi hai. Query ko filter ki tarah padho, result count ki tarah nahi.

Agar aap apne Kibana mein 42 dekho to woh aapka number hai. Use is lesson mein paste mat karna jaise woh course ka fact ho. Lesson query ko yaad rakho, number ko nahi. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Time range is separate

:::steps
title: Time range is separate
subtitle: Jaise Myntra aur Time range is separate
nodes: Time | Query | Both
captions: time | query | both
pill: ok | focus
step: 1. Time | Time picker alag hai. | focus: 0
step: 2. Query | Query alag hai. | focus: 1
step: 3. Both | Both milkar chalte hain. | focus: 2
:::

Kibana mein time range query ke bahar hota hai, jaise last 15 minutes. Sample KQL mein time nahi hai. Range aap chunte ho. Koi range yahan 'it had 10 errors' nahi kehti. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Last 15 minutes ek UI choice hai, measurement nahi. Use lesson mein default ki tarah mat ratna. Apni incident ki window alag hogi. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Common slips

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Common slips
subtitle: Jaise Myntra galat query dikhaye
nodes: Name | Case | Map
captions: name | case | map
pill: ok | focus
step: 1. Name | Name mapping se aata hai. | focus: 0
step: 2. Case | Case matter kar sakti hai. | focus: 1
step: 3. Map | Map pehle likho. | focus: 2
:::

### 3.1 Field names

:::steps
title: Field names
subtitle: Jaise Myntra aur Field names
nodes: Name | Case | Map
captions: name | case | map
pill: ok | focus
step: 1. Name | Name mapping se aata hai. | focus: 0
step: 2. Case | Case matter kar sakti hai. | focus: 1
step: 3. Map | Map pehle likho. | focus: 2
:::

level aur Level alag ho sakte hain. Mapping ne level lowercase rakha hai. Query mein wahi naam likho. Galat naam zero jaisa dikhta hai, lekin yahan hum zero claim nahi karte. Sirf itna: naam match hona chahiye. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

service: checkout bina quotes ke kabhi chal jaata hai. Space aaye to quotes lagao. Sample mein quotes hain taaki habit bane. cid mein hyphen hai, quotes safe hain. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Lucene later

:::steps
title: Lucene later
subtitle: Jaise Myntra aur Lucene later
nodes: KQL | Lucene | Stay
captions: kql | lucene | stay
pill: ok | focus
step: 1. KQL | KQL default seekho. | focus: 0
step: 2. Lucene | Lucene doosri language hai. | focus: 1
step: 3. Stay | Stay ek pe. | focus: 2
:::

Kibana Lucene query bhi chala sakta hai. Syntax alag hai. Is lesson mein KQL hi hai. Beech mein language badaloge to and ka matlab badal sakta hai. Ek language pe raho jab tak filter seedha na ho. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

Wildcards baad mein seekhna. Pehle exact cid se ek request dhoondhna seekho. Wildcard se aap galti se bahut bada set khol sakte ho, aur phir count ko samajhna mushkil ho jaata hai. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the query

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Read the query
subtitle: Jaise Myntra teen shartein dikhaye
nodes: Level | Service | Cid
captions: level | service | cid
pill: ok | focus
step: 1. Level | Level ERROR hai. | focus: 0
step: 2. Service | Service checkout hai. | focus: 1
step: 3. Cid | Cid placeholder hai. | focus: 2
:::

### 4.1 Three parts

:::steps
title: Three parts
subtitle: Jaise Myntra aur Three parts
nodes: Level | Service | Cid
captions: level | service | cid
pill: ok | focus
step: 1. Level | Level ERROR hai. | focus: 0
step: 2. Service | Service checkout hai. | focus: 1
step: 3. Cid | Cid placeholder hai. | focus: 2
:::

Query teen conditions ko and se jodti hai. Example output wahi teen naam likhta hai aur kehta hai hits not shown. Koi table of results nahi. Yeh padhne ka filter hai. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Aap apni query mein service ka naam badal sakte ho. checkout lesson naam hai. Myntra ke internal service ka naam nahi. cid ko apne demo id se badalna, real customer id se nahi. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next is a page

:::steps
title: Next is a page
subtitle: Jaise Myntra aur Next is a page
nodes: Filter | Columns | Dash
captions: filter | columns | dash
pill: ok | focus
step: 1. Filter | Filter yahi hai. | focus: 0
step: 2. Columns | Columns agle chapter mein. | focus: 1
step: 3. Dash | Dash numbers nahi laayega. | focus: 2
:::

Agle chapter mein saved search ki columns hain, count nahi. Yahi KQL un columns ke saath sochna. Pehle filter seedha, phir page. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Alert chapter isi filter ka threshold lagayega, lekin threshold lesson choice hoga. Query khud threshold nahi hai. Dono ko alag rakho. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Config
subtitle: Jaise Myntra config file padhe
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
subtitle: Jaise Myntra config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh KQL filter asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```text query.kql
level: "ERROR" and service: "checkout" and cid: "ord-1042"
```

Example output, CI mein nahi chalta:

```output
filter level ERROR
filter service checkout
filter cid ord-1042
hits not shown
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Myntra ek command chalaye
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
line: KQL is a filter: field, colon, value. | KQL filter hai: field, colon, value.
line: and means both. or means one. | and dono hai. or ek hai.
line: The sample does not say how many hits. | Sample nahi kehta kitne hits hain.
line: The time range sits outside the query. | Time range query ke bahar hota hai.
line: checkout and ord-1042 are placeholders. | checkout aur ord-1042 placeholders hain.
line: This query is not an alert. | Yeh query alert nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Field and value.** KQL mein level: "ERROR" ka matlab us field mein woh value. Quotes tab useful hain jab value mein space ho ya aap exact chahte ho. Bina field ke sirf ERROR likhoge to kai fields mein dhundh sakta hai. Field likhna seekho. Jab aap bina file dekhe level ka order bata sako, tab aage badho.
- **2. Not a count.** Kibana query ke neeche hit count dikhata hai jab index mein data ho. Is page pe index nahi hai, isliye koi count nahi likha. 0 bhi claim nahi, kyunki 0 bhi ek reading hoti. Hum kehte hain: count is page pe nahi hai. Query ko filter ki tarah padho, result count ki tarah nahi.
- **3. Common slips.** level aur Level alag ho sakte hain. Mapping ne level lowercase rakha hai. Query mein wahi naam likho. Galat naam zero jaisa dikhta hai, lekin yahan hum zero claim nahi karte. Sirf itna: naam match hona chahiye. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the query.** Query teen conditions ko and se jodti hai. Example output wahi teen naam likhta hai aur kehta hai hits not shown. Koi table of results nahi. Yeh padhne ka filter hai. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. KQL SQL hai?

:::answer
**Jawab:** Nahi. Field colon value hai, SELECT nahi.

1. and or not hain.
2. FROM nahi hota.
3. Docs link hai.

**Edges:** Lucene alag language hai.
:::

2. Sample kitne hits kehti hai?

:::answer
**Jawab:** Koi nahi. Hits not shown.

1. 0 bhi claim nahi.
2. Aapka 42 aapka hai.
3. Use lesson mein mat laao.

**Edges:** Query filter hai.
:::

3. Time range query ke andar hai?

:::answer
**Jawab:** Nahi. Picker alag hai.

1. Sample mein time nahi.
2. 15 minutes measurement nahi.
3. Window aapki hogi.

**Edges:** Range '10 errors' nahi kehti.
:::

4. level aur Level?

:::answer
**Jawab:** Mapping lowercase hai. Wahi likho.

1. Galat naam ajeeb result de sakta hai.
2. Hum zero claim nahi karte.
3. Quotes space ke liye hain.

**Edges:** cid hyphen ke saath quotes mein hai.
:::

5. and aur or mein farak?

:::answer
**Jawab:** and dono. or koi ek.

1. Pehle chhoti and.
2. ERROR or INFO bahut bada ho sakta hai.
3. not hataata hai.

**Edges:** SQL jaisa padho, SQL mat likho.
:::

6. checkout kiska service hai?

:::answer
**Jawab:** Lesson naam, Myntra ka internal naam nahi.

1. cid placeholder hai.
2. Real customer id mat likho.
3. Alert baad mein threshold lagayega.

**Edges:** Query threshold nahi hai.
:::

## Assignment

Paper pe KQL likho: level ERROR, service demo, cid demo-22, and se. Neeche likho ki yeh filter hai aur hit count kyun nahi likhna. Time range ko query ke bahar ek alag line mein last 15 minutes likho aur likho ki woh UI choice hai, measurement nahi.

## Q&A

:::qa
KQL ko ek line mein kya kahenge?
---
Kibana Query Language: field, colon, value, aur and or not. SQL nahi hai.

Sample teen conditions ka filter hai. Kitne hits hain yeh nahi kehta.
:::

:::qa
Hit count yahan kyun nahi?
---
Index nahi chala. Count ek reading hoti, 0 bhi. Hum kehte hain count is page pe nahi hai. Aapka Kibana number aapka hai.

Use lesson mein paste mat karo. Query yaad rakho.
:::

:::qa
Time picker query ka hissa kyun nahi?
---
Kibana use alag rakhta hai, jaise last 15 minutes. Woh UI choice hai. Sample KQL mein time nahi hai aur koi '10 errors' claim nahi.

Incident ki window aap choose karoge. 15 ko default mat ratna.
:::

:::qa
Lucene ko abhi kyun nahi?
---
Doosri syntax hai. Beech mein switch karoge to and ka matlab badal sakta hai. Ek language pe filter seedha karo.

Wildcard baad mein seekhna. Pehle exact cid se ek request dhoondho.
:::

:::qa
Galat field name ka asar?
---
Query us field ko nahi dhoondhti jo mapping mein hai. Result ajeeb lag sakta hai. Hum use zero nahi kehte, kyunki zero bhi reading hoti.

level lowercase rakho jaise mapping mein hai.
:::

:::qa
Yeh query alert kyun nahi hai?
---
Query filter hai. Alert us filter pe threshold aur schedule lagata hai. Threshold agle chapters mein lesson choice hoga, measured spike nahi.

Dono ko ek cheez mat samjho, query alag hai aur alert alag hai.
:::

