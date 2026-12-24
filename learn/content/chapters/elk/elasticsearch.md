---
title: Elasticsearch
slug: elasticsearch
section: elk
code: none
description: "Index documents ka collection hai. Mapping batati hai cid keyword hai aur msg text hai."
tags: [elasticsearch, index, mapping, keyword]
---

## Introduction

Elasticsearch JSON documents ko store karta hai aur unhe fast search ke liye index karta hai. Index documents ka collection hota hai—ek database table jaisa, jahan har row ek JSON object (jaise ek log line) hoti hai—jiske baare mein aap [index basics](https://www.elastic.co/docs/manage-data/data-store/index-basics) mein padh sakte ho. Yahan sab kuch seekhne ke liye static example hai, koi live cluster nahi.

Mapping har field ka data type batati hai: sample mein `cid`, `level`, aur `service` exact match ke liye `keyword` hain, `msg` word search ke liye `text` hai, aur `@timestamp` `date` hai. Yahan koi document count, shard count, ya cluster health color measure nahi kiya gaya hai, aur Amazon box sirf homepage reference hai.

## 1. Index and document

### 1.1 Two nouns

Is lesson mein `app-logs` index ka naam hai, document woh ek JSON log object hai jismein `cid` aur `msg` hain, aur `cid` us document ke andar ek field key hai. In teeno ko mix mat karo—index koi SSH folder nahi hota.

Ek index mein kai documents reh sakte hain, halanki yeh sample mapping sirf index banane ka structure dikhati hai, koi bhara hua index nahi. Yaad rakho ki correlation ID har log line par hona chahiye, sirf errors par nahi.

### 1.2 Keyword versus text

`cid` ko `keyword` rakho taaki `ord-1042` jaisi ID poori ki poori exact match ho, hyphen par tukdon mein na bate. `level` aur `service` bhi `keyword` hain taaki `ERROR` ya `checkout` exact mile, jabki `msg` `text` hai taaki `order` aur `placed` jaise alag words search ho sakein.

Agar aap galti se `cid` ko `text` bana doge to exact-ID search ajeeb behave karega, aur data index hone ke baad field ka type badalna mushkil hota hai—isliye shuruat mein hi mapping sahi rakho.

## 2. Health words, not a reading

### 2.1 Three colors as names

Elasticsearch cluster health ke teen status names hote hain: `green` (sabhi primary aur replica shards assigned hain), `yellow` (sabhi primaries hain lekin kuch replicas unassigned hain), aur `red` (koi primary shard missing hai). Kyunki is page ne kisi live cluster ko ping nahi kiya, isliye hum koi health color claim nahi karte.

Shard index ka ek hissa hota hai aur replica uski copy. Kitne shards rakhne hain yeh aapke data aur cluster size par depend karta hai—yahan se koi arbitrary number copy karke production mein mat daalna, aur logs mein kabhi secrets ya customer data mat rakhna.

### 2.2 No invented stats

Document count, search latency, aur disk percentage tabhi bante hain jab asli cluster chal raha ho. Slides par dikhne wale numbers ko lesson assumptions samjho, live measurements nahi.

Amazon box ka matlab yeh nahi ki unka search cluster yahan describe hai; yeh bas itna dikhata hai ki badi sites logs ko searchable documents ki tarah rakhti hain.

## 3. Write path

### 3.1 Create empty

Documents likhne se pehle hamesha explicit mapping ke saath index define karo; warna Elasticsearch field types khud guess karta hai aur `cid` ko `text` bana sakta hai. Hamara sample saare types saaf likh deta hai.

Bulk write aage ka topic hai; abhi ke liye pichle chapter ke document shape ko mapping se match karo (`cid` as `keyword`, `msg` as `text`), aur kabhi secret fields mat bhejo.

### 3.2 Localhost later

Is mapping file mein koi cluster URL nahi hai; agle chapter mein Filebeat sample local testing ke liye `localhost` use karta hai, production nahi.

Apne index ka naam `demo-app-logs` jaisa prefix lagakar rakho taaki kisi shared cluster par naam takraye nahi.

## 4. Read the mapping

### 4.1 Five fields

`properties` ke andar paanch fields hain: `cid`, `level`, aur `service` (`keyword`), `msg` (`text`), aur `@timestamp` (`date`). Example output inhi types ko confirm karta hai, bina kisi live API `acknowledged` response ke.

JSON syntax strict hota hai, aur `@timestamp` ko `@` ki wajah se quotes mein rakha gaya hai—copy karte waqt quotes mat hatana.

### 4.2 What you change

Index ka naam badalna aasan hai, lekin data aane ke baad `cid` ka type badalna mehenga aur mushkil hota hai, isliye use experimental taur par mat badlo.

Yahan koi custom analyzer nahi lagaya gaya hai; shuruat mein Elasticsearch ka default text analyzer kaafi hota hai, isliye pehle din se custom analyzer likhne ki zaroorat nahi.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh index mapping asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```json mapping.json
{
  "mappings": {
    "properties": {
      "cid": { "type": "keyword" },
      "level": { "type": "keyword" },
      "service": { "type": "keyword" },
      "msg": { "type": "text" },
      "@timestamp": { "type": "date" }
    }
  }
}
```

Example output, CI mein nahi chalta:

```output
mapping shape accepted
cid keyword
level keyword
service keyword
msg text
@timestamp date
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An index is a collection of JSON documents. | Index JSON documents ka collection hai.
line: A keyword field matches the whole value. | Keyword field poori value match karti hai.
line: Text splits a message into words. | Text message ko words mein todta hai.
line: Green, yellow, and red are status names, not a reading from this page. | Green, yellow, aur red status ke naam hain, is page ki reading nahi.
line: The sample mapping does not include a document count. | Sample mapping mein document count nahi hai.
line: This page did not call Elasticsearch. | Is page ne Elasticsearch call nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Index and document.** Index ka naam app-logs ho sakta hai, lesson ke liye. Document woh JSON hai jisme cid aur msg hain. Field cid us document ki key hai. Yeh teen shabd mix mat karo. Index file system ka folder nahi hai jo aap SSH karke kholte ho. Docs link isliye hai taaki field ka naam aap khud check kar sako.
- **2. Health words, not a reading.** Elasticsearch health ke naam hain: green, yellow, red. Green ka matlab assigned shards theek maane jaate hain. Yellow ka matlab primary hai lekin koi replica assign nahi. Red ka matlab primary missing hai. Yeh shabd hain. Is page ne koi cluster ping nahi kiya, isliye hum koi color claim nahi karte. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.
- **3. Write path.** Pehle mapping ke saath index socho, phir documents likho. Bina mapping ke Elasticsearch guess karta hai, aur cid text ban sakta hai. Sample guess pe nahi chhodta. Woh types likhta hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the mapping.** properties ke andar paanch fields hain: cid, level, service, msg, @timestamp. Pehli teen keyword, msg text, timestamp date. Example output yahi types dohraata hai. Koi acknowledged true ka live response nahi, kyunki API call nahi hui.
- **5. Edge.** ord-1042 tukdon mein nahi katna chahiye.

## Practice Questions

1. Index aur document ka farak?

:::answer
**Jawab:** Index collection hai. Document ek JSON hai.

1. Field key hai.
2. SSH folder nahi.
3. Count yahan nahi.

**Edges:** Mapping types batati hai.
:::

2. cid keyword kyun hai?

:::answer
**Jawab:** Taaki poori id exact match ho.

1. level aur service bhi keyword.
2. msg text hai.
3. Type baad mein badalna mushkil hai.

**Edges:** ord-1042 tukdon mein nahi katna chahiye.
:::

3. Green yellow red kya nahi hain?

:::answer
**Jawab:** Is page ki live reading nahi. Woh status ke naam hain.

1. Humne cluster ping nahi kiya.
2. Shard count sample mein nahi.
3. Color claim mat karo.

**Edges:** Replica copy hai, number nahi diya.
:::

4. Mapping pehle kyun?

:::answer
**Jawab:** Bina mapping ke type guess ho sakta hai.

1. cid text ban sakta hai.
2. Sample types likhta hai.
3. Bulk baad mein.

**Edges:** Secret field mat bhejo.
:::

5. app-logs naam kya hai?

:::answer
**Jawab:** Lesson index name, production claim nahi.

1. Prefix demo laga sakte ho.
2. Localhost agle chapter mein hai.
3. Yahan URL nahi.

**Edges:** Amazon ka cluster nahi hai.
:::

6. @timestamp quotes mein kyun?

:::answer
**Jawab:** Naam mein @ hai.

1. Date type hai.
2. Quotes mat hatao.
3. Exact time assert nahi.

**Edges:** Paanch fields hain.
:::

## Assignment

Paper pe mapping likho: cid, level, service keyword, msg text, @timestamp date. Neeche likho keyword aur text ka farak, aur green yellow red ko status ke naam kaho, live color nahi. Koi document count ya shard number mat likhna. Index ka naam demo-logs rakhna.

## Q&A

:::qa
Elasticsearch ko table se kaise compare karoge?
---
Index collection hai, document JSON row hai, field key hai. Mapping type batati hai. Yeh exact SQL table nahi hai, lekin shuruat ke liye picture kaam karti hai.

Sample khaali mapping hai. Kitne documents hain yeh nahi bataya, kyunki cluster chala hi nahi.
:::

:::qa
keyword aur text?
---
Keyword exact value rakhta hai, jaise poori cid. Text words mein todta hai, jaise msg. cid ko keyword rakho taaki id na kate.

Type baad mein badalna mehnga hai. Pehli mapping soch kar likho.
:::

:::qa
Cluster green kyun claim nahi?
---
Green ek status ka naam hai, is page ka measurement nahi. Humne ping nahi kiya. Yellow aur red bhi naam hain: replica ya primary ki baat.

Shard ka count bhi nahi diya. Use docs se seekho, yahan se number utha kar production mat banao.
:::

:::qa
Document count kyun nahi?
---
Count tab banta hai jab index mein data ho. Yahan sirf mapping ka shape hai. Koi latency ya disk percent bhi nahi.

Agar kahin number dikhe to use assumption samjho jab tak aapne khud cluster na dekha ho.
:::

:::qa
localhost is mapping mein kyun nahi?
---
Mapping types ka document hai, address nahi. Address Filebeat sample mein aayega, aur woh local example hoga, production host nahi.

Index name app-logs lesson hai. Apna prefix laga dena.
:::

:::qa
@timestamp ko text kyun nahi rakha?
---
Date type time range search karti hai. Text use words mein tod degi. Quotes isliye hain kyunki naam mein @ hai.

Exact timestamp string yahan assert nahi hoti. Live document ka time aapka hoga.
:::

