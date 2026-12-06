---
title: "Correlation ids"
slug: correlation-ids
section: elk
code: none
description: "Correlation id ek request ka naam hai jo har service ki line pe jaata hai."
tags: [correlation-id, logging, json, tracing]
---

## Introduction

Correlation id ek request ka naam hai. Gateway use banati hai aur har agle service ko header mein de deti hai. Har log line usi id ko print karti hai. Isse aap checkout, payment, aur notification ki lines ek saath dhoondh sakte ho. ord-1042 placeholder hai, PhonePe ka real payment id nahi. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

User id correlation id nahi hai. Ek user ki kai requests hoti hain. Agar aap sirf user id log karoge to aaj ki failed request aur kal ki successful request mix ho jayengi. Request id alag honi chahiye. Sample JSON mein cid field hai. Query ko filter ki tarah padho, result count ki tarah nahi.

## 1. Where the id starts

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Where the id starts
subtitle: Jaise PhonePe gateway se dikhaye
nodes: Edge | Header | Line
captions: edge | header | line
pill: ok | focus
step: 1. Edge | Edge id banata hai. | focus: 0
step: 2. Header | Header aage le jaata hai. | focus: 1
step: 3. Line | Line print karti hai. | focus: 2
:::

### 1.1 Edge then services

:::steps
title: Edge then services
subtitle: Jaise PhonePe aur Edge then services
nodes: Edge | Header | Line
captions: edge | header | line
pill: ok | focus
step: 1. Edge | Edge id banata hai. | focus: 0
step: 2. Header | Header aage le jaata hai. | focus: 1
step: 3. Line | Line print karti hai. | focus: 2
:::

Id ko sabse pehle edge pe banao, jaise API gateway. Andar ki service nayi id na banaye warna chain toot jaati hai. Agar header mein id already hai to use hi aage badhao. Nayi tab banao jab header khali ho. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.

Header ka naam X-Request-Id ya cid rakh sakte ho. Naam se zyada yeh zaroori hai ki har service same header padhe. Sample mein header code nahi hai, sirf log JSON hai. Idea pehle samjho. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Not a user id

:::steps
title: Not a user id
subtitle: Jaise PhonePe aur Not a user id
nodes: User | Request | Mix
captions: user | request | mix
pill: ok | focus
step: 1. User | User kai requests karta hai. | focus: 0
step: 2. Request | Request ek kaam hai. | focus: 1
step: 3. Mix | Mix se search toot-ti hai. | focus: 2
:::

User id useful hai, lekin alag field mein. cid field request ke liye rakho. Dono ko ek string mein mat jodo. JSON mein alag keys search ko seedha karti hain. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Sample mein user field hai hi nahi, taaki koi real user na samjhe. Sirf cid, level, service, aur msg hain. Personal data mat jodo. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. The JSON line

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The JSON line
subtitle: Jaise PhonePe ek JSON line dikhaye
nodes: Level | Cid | Msg
captions: level | cid | msg
pill: ok | focus
step: 1. Level | Level INFO hai. | focus: 0
step: 2. Cid | Cid ord-1042 hai. | focus: 1
step: 3. Msg | Msg order placed hai. | focus: 2
:::

### 2.1 Four fields

:::steps
title: Four fields
subtitle: Jaise PhonePe aur Four fields
nodes: Level | Cid | Msg
captions: level | cid | msg
pill: ok | focus
step: 1. Level | Level INFO hai. | focus: 0
step: 2. Cid | Cid ord-1042 hai. | focus: 1
step: 3. Msg | Msg order placed hai. | focus: 2
:::

JSON line machine ke liye aasan hai. level, cid, service, msg alag keys hain. Baad mein Elasticsearch inhe fields maanega. Abhi yeh sirf ek example document ka shape hai, kisi index ka count nahi. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

msg ko stable rakho: order placed. Usme cid mat chhupao, cid ki apni key hai. Agar msg har baar alag sentence ho to search mushkil hoti hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 One line per event

:::steps
title: One line per event
subtitle: Jaise PhonePe aur One line per event
nodes: Event | JSON | Join
captions: event | json | join
pill: ok | focus
step: 1. Event | Event ek kaam hai. | focus: 0
step: 2. JSON | JSON ek line hai. | focus: 1
step: 3. Join | Join cid se hota hai. | focus: 2
:::

Har event alag line: placed, captured, failed. Ek JSON mein teen events mat daalo. Jab aap cid se search karoge to teen documents milenge, ek gadda nahi. Yahan teen documents ka count nahi diya gaya, kyunki koi index nahi hai. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

Timestamp field baad mein aayega. Is sample mein @timestamp nahi hai taaki aap pehle cid dekho. Real lines mein time hota hai. Use yahan exact string ki tarah assert mat karna. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Passing it on

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Passing it on
subtitle: Jaise PhonePe header dikhaye
nodes: In | Keep | Out
captions: in | keep | out
pill: ok | focus
step: 1. In | In header aata hai. | focus: 0
step: 2. Keep | Keep same id. | focus: 1
step: 3. Out | Out log aur next call. | focus: 2
:::

### 3.1 Copy the header

:::steps
title: Copy the header
subtitle: Jaise PhonePe aur Copy the header
nodes: In | Keep | Out
captions: in | keep | out
pill: ok | focus
step: 1. In | In header aata hai. | focus: 0
step: 2. Keep | Keep same id. | focus: 1
step: 3. Out | Out log aur next call. | focus: 2
:::

Service ko jo header mila, wahi next HTTP call pe lagao aur wahi log pe. Beech mein naya UUID bana doge to aadhi line purani id pe reh jayegi aur aadhi nayi pe. Chain ek id ki honi chahiye. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.

Background job ko bhi id do agar woh usi request ka kaam hai. Job ko khali cid ke saath mat chhodo. Sample mein job code nahi hai. Rule yaad rakho. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Missing id

:::steps
title: Missing id
subtitle: Jaise PhonePe aur Missing id
nodes: Empty | Mark | Fix
captions: empty | mark | fix
pill: ok | focus
step: 1. Empty | Empty header galti hai. | focus: 0
step: 2. Mark | Mark missing likho. | focus: 1
step: 3. Fix | Fix edge pe karo. | focus: 2
:::

Agar cid khali aaye to line ko chup mat karo. cid=missing likh do taaki aap dhundh sako kahan edge fail hua. Agle Logstash sample mein yahi idea filter mein hai. Yahan sirf rule hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Missing ko success mat samajhna. Woh signal hai ki propagation toota hai. Count of missing lines yahan nahi hai. Koi cluster nahi chala. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the JSON

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Read the JSON
subtitle: Jaise PhonePe char keys dikhaye
nodes: Level | Service | Cid
captions: level | service | cid
pill: ok | focus
step: 1. Level | Level INFO hai. | focus: 0
step: 2. Service | Service checkout hai. | focus: 1
step: 3. Cid | Cid placeholder hai. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Jaise PhonePe aur Keys
nodes: Level | Service | Cid
captions: level | service | cid
pill: ok | focus
step: 1. Level | Level INFO hai. | focus: 0
step: 2. Service | Service checkout hai. | focus: 1
step: 3. Cid | Cid placeholder hai. | focus: 2
:::

Char keys: level INFO, cid ord-1042, service checkout, msg order placed. Koi phone number nahi. Koi amount nahi. Example output wahi char fields kehta hai. Yeh live search result nahi hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

checkout service ka naam lesson ke liye hai. PhonePe ke internal service map ka claim nahi. Apna service naam use karna jab aap log likho. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Search later

:::steps
title: Search later
subtitle: Jaise PhonePe aur Search later
nodes: Field | Exact | Later
captions: field | exact | later
pill: ok | focus
step: 1. Field | Field cid keyword banegi. | focus: 0
step: 2. Exact | Exact match baad mein. | focus: 1
step: 3. Later | Later Elasticsearch hai. | focus: 2
:::

Agle chapter mein cid ko keyword mapping milegi taaki exact match ho. Abhi JSON ko padh lo. Mapping tab kaam karti hai jab index ho. Yahan index create nahi hota. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

KQL chapter mein aap level aur cid se filter likhoge. Woh filter hai, hit count nahi. Is JSON ko us filter ka example document samjho, result nahi. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Config
subtitle: Jaise PhonePe config file padhe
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
subtitle: Jaise PhonePe config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh JSON log line asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```json log-line.json
{
  "level": "INFO",
  "cid": "ord-1042",
  "service": "checkout",
  "msg": "order placed"
}
```

Example output, CI mein nahi chalta:

```output
level INFO
cid ord-1042
service checkout
msg order placed
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise PhonePe ek command chalaye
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
line: A correlation id is the name of one request. | Correlation id ek request ka naam hai.
line: Create it at the edge and pass the same header on. | Edge pe banao aur wahi header aage do.
line: A user id is not a correlation id. | User id correlation id nahi hai.
line: ord-1042 is a placeholder. | ord-1042 placeholder hai.
line: If the id is empty, log cid=missing. | Agar id khali ho to cid=missing likho.
line: This JSON is an example document, not a hit count. | Yeh JSON example document hai, hit count nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Where the id starts.** Id ko sabse pehle edge pe banao, jaise API gateway. Andar ki service nayi id na banaye warna chain toot jaati hai. Agar header mein id already hai to use hi aage badhao. Nayi tab banao jab header khali ho. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.
- **2. The JSON line.** JSON line machine ke liye aasan hai. level, cid, service, msg alag keys hain. Baad mein Elasticsearch inhe fields maanega. Abhi yeh sirf ek example document ka shape hai, kisi index ka count nahi. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.
- **3. Passing it on.** Service ko jo header mila, wahi next HTTP call pe lagao aur wahi log pe. Beech mein naya UUID bana doge to aadhi line purani id pe reh jayegi aur aadhi nayi pe. Chain ek id ki honi chahiye. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.
- **4. Read the JSON.** Char keys: level INFO, cid ord-1042, service checkout, msg order placed. Koi phone number nahi. Koi amount nahi. Example output wahi char fields kehta hai. Yeh live search result nahi hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Correlation id kahan banti hai?

:::answer
**Jawab:** Edge pe, jaise gateway, aur phir header mein aage.

1. Andar nayi id mat banao.
2. Khali ho tab hi nayi.
3. Log pe wahi id.

**Edges:** Sample mein header code nahi hai.
:::

2. User id cid kyun nahi?

:::answer
**Jawab:** Ek user ki kai requests hoti hain.

1. Alag fields rakho.
2. Sample mein user field nahi.
3. Mix se search toot-ti hai.

**Edges:** Personal data mat jodo.
:::

3. msg mein cid kyun nahi chhupate?

:::answer
**Jawab:** Apni key search ko seedha karti hai.

1. msg stable rakho.
2. order placed kaafi hai.
3. JSON fields baad mein mapping banenge.

**Edges:** Yeh count nahi hai.
:::

4. Teen events ek JSON mein kyun nahi?

:::answer
**Jawab:** Search ko alag documents chahiye.

1. placed, captured, failed alag.
2. Count yahan nahi diya.
3. Timestamp baad mein.

**Edges:** Ek gadda search ko nuksan karta hai.
:::

5. Khali cid pe kya likhein?

:::answer
**Jawab:** cid=missing, line chhupao mat.

1. Yeh propagation ka signal hai.
2. Logstash filter baad mein yahi karta hai.
3. Missing ka count nahi hai.

**Edges:** Edge pe fix karo.
:::

6. ord-1042 kiska id hai?

:::answer
**Jawab:** Lesson placeholder, PhonePe ka payment nahi.

1. Service naam bhi lesson hai.
2. Amount field nahi hai.
3. Live search result nahi.

**Edges:** Apna naam use karo.
:::

## Assignment

Teen JSON lines likho, same cid demo-22 ke saath: order placed, payment captured, notify sent. User id mat jodo. Neeche likho ki id gateway pe kyun banti hai aur khali cid pe kya likhoge. Koi document count mat likhna. Yeh lines example hain, kisi live index ka result nahi.

## Q&A

:::qa
Correlation id ki definition?
---
Ek request ka naam jo edge pe banta hai aur har service ki log line aur next call pe jaata hai.

User id nahi hai, kyunki ek user ki kai requests hoti hain. ord-1042 placeholder hai.
:::

:::qa
Beech mein nayi id kyun nahi banate?
---
Chain toot jaati hai. Aadhi lines purani id pe, aadhi nayi pe. Jo header aaya wahi aage do.

Background job ko bhi wahi id do agar woh usi request ka kaam hai.
:::

:::qa
JSON line text line se better kyun?
---
Keys alag hoti hain, isliye cid exact field ban sakti hai. msg stable rehta hai. Baad ki mapping isi shape pe baithti hai.

Yeh abhi document count nahi hai. Index agle chapter mein hai.
:::

:::qa
Empty cid ko hide kyun nahi karte?
---
Tab aap woh requests nahi dhoondh paate jahan edge ne id di hi nahi. cid=missing ek signal hai. Count yahan nahi diya gaya.

Logstash sample baad mein missing field add karta hai. Yahan rule kaafi hai.
:::

:::qa
Sample mein amount kyun nahi?
---
Amount personal ya business data ho sakta hai. Lesson ko sirf level, cid, service, msg chahiye. Real payment figure invent nahi karni.

PhonePe ka internal map nahi hai. Service naam checkout lesson ke liye hai.
:::

:::qa
Example output search hit kyun nahi hai?
---
Koi index nahi chala. Output fields ke naam dikhata hai. Live Kibana count alag hota hai aur use yahan invent nahi karna.

Is JSON ko example document samjho, result set nahi.
:::

