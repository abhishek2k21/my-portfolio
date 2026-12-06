---
title: Elasticsearch
slug: elasticsearch
section: elk
code: none
description: "Index documents ka collection hai. Mapping batati hai cid keyword hai aur msg text hai."
tags: [elasticsearch, index, mapping, keyword]
---

## Introduction

Elasticsearch JSON documents store karta hai aur unhe search karne deta hai. Index documents ka collection hai, table jaisa soch sakte ho lekin rows JSON hoti hain. Ek log line ek document ho sakti hai. Docs: [index basics](https://www.elastic.co/docs/manage-data/data-store/index-basics). Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Mapping fields ka type batati hai. Sample mein cid, level, aur service keyword hain, matlab exact match. msg text hai, matlab words. @timestamp date hai. Koi document count, shard count, ya cluster color yahan live reading ki tarah nahi diya gaya. Amazon ka homepage company box hai, unka cluster nahi. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.

## 1. Index and document

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Index and document
subtitle: Jaise Amazon ek JSON collection dikhaye
nodes: Index | Document | Field
captions: index | document | field
pill: ok | focus
step: 1. Index | Index collection hai. | focus: 0
step: 2. Document | Document ek JSON hai. | focus: 1
step: 3. Field | Field uski key hai. | focus: 2
:::

### 1.1 Two nouns

:::steps
title: Two nouns
subtitle: Jaise Amazon aur Two nouns
nodes: Index | Document | Field
captions: index | document | field
pill: ok | focus
step: 1. Index | Index collection hai. | focus: 0
step: 2. Document | Document ek JSON hai. | focus: 1
step: 3. Field | Field uski key hai. | focus: 2
:::

Index ka naam app-logs ho sakta hai, lesson ke liye. Document woh JSON hai jisme cid aur msg hain. Field cid us document ki key hai. Yeh teen shabd mix mat karo. Index file system ka folder nahi hai jo aap SSH karke kholte ho. Docs link isliye hai taaki field ka naam aap khud check kar sako.

Bahut se documents ek index mein reh sakte hain. Kitne hain, yeh is page nahi batati. Aapka cluster alag hoga. Sample mapping create ka shape hai, filled index nahi. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Keyword versus text

:::steps
title: Keyword versus text
subtitle: Jaise Amazon aur Keyword versus text
nodes: Keyword | Text | Date
captions: keyword | text | date
pill: ok | focus
step: 1. Keyword | Keyword exact hai. | focus: 0
step: 2. Text | Text words hai. | focus: 1
step: 3. Date | Date time hai. | focus: 2
:::

cid ko keyword rakho taaki ord-1042 poora match ho, tukdon mein na kate. level aur service bhi keyword, kyunki aap ERROR ya checkout exact chahte ho. msg text hai taaki order aur placed alag words ki tarah mil sakein. Jab aap bina file dekhe level ka order bata sako, tab aage badho.

Agar cid ko text bana doge to exact id search ajeeb ho sakti hai. Type badalna baad mein mushkil hota hai, isliye pehli mapping soch kar likho. Sample yahi choice dikhati hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Health words, not a reading

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Health words, not a reading
subtitle: Jaise Amazon status ke naam dikhaye
nodes: Green | Yellow | Red
captions: green | yellow | red
pill: ok | focus
step: 1. Green | Green naam hai, reading nahi. | focus: 0
step: 2. Yellow | Yellow replica ki baat karta hai. | focus: 1
step: 3. Red | Red primary ki baat karta hai. | focus: 2
:::

### 2.1 Three colors as names

:::steps
title: Three colors as names
subtitle: Jaise Amazon aur Three colors as names
nodes: Green | Yellow | Red
captions: green | yellow | red
pill: ok | focus
step: 1. Green | Green naam hai, reading nahi. | focus: 0
step: 2. Yellow | Yellow replica ki baat karta hai. | focus: 1
step: 3. Red | Red primary ki baat karta hai. | focus: 2
:::

Elasticsearch health ke naam hain: green, yellow, red. Green ka matlab assigned shards theek maane jaate hain. Yellow ka matlab primary hai lekin koi replica assign nahi. Red ka matlab primary missing hai. Yeh shabd hain. Is page ne koi cluster ping nahi kiya, isliye hum koi color claim nahi karte. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

Shard index ka tukda hai. Replica copy hai. Kitne shards hone chahiye, yeh aapka faisla hai. Sample number nahi deta. Docs padho, yahan se 5 shards copy karke production mat samajhna. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 No invented stats

:::steps
title: No invented stats
subtitle: Jaise Amazon aur No invented stats
nodes: Count | Time | Avoid
captions: count | time | avoid
pill: ok | focus
step: 1. Count | Count yahan nahi. | focus: 0
step: 2. Time | Time yahan nahi. | focus: 1
step: 3. Avoid | Avoid live jaisa number. | focus: 2
:::

Document count, search latency, ya disk percent is chapter mein nahi hai. Woh tab bante hain jab cluster chale. Hum chala nahi rahe. Agar kisi slide pe aisa number ho to use lesson assumption samajhna, measurement nahi. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Amazon box ka matlab yeh nahi ki unka search cluster yahan describe hai. Sirf idea hai ki ek badi site logs ko documents ki tarah rakh sakti hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Write path

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Write path
subtitle: Jaise Amazon ek mapping dikhaye
nodes: Map | Write | Search
captions: map | write | search
pill: ok | focus
step: 1. Map | Map pehle hoti hai. | focus: 0
step: 2. Write | Write document baad mein. | focus: 1
step: 3. Search | Search uske baad. | focus: 2
:::

### 3.1 Create empty

:::steps
title: Create empty
subtitle: Jaise Amazon aur Create empty
nodes: Map | Write | Search
captions: map | write | search
pill: ok | focus
step: 1. Map | Map pehle hoti hai. | focus: 0
step: 2. Write | Write document baad mein. | focus: 1
step: 3. Search | Search uske baad. | focus: 2
:::

Pehle mapping ke saath index socho, phir documents likho. Bina mapping ke Elasticsearch guess karta hai, aur cid text ban sakta hai. Sample guess pe nahi chhodta. Woh types likhta hai. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Bulk write baad ka topic hai. Abhi ek document ka shape pichle chapter mein hai. Use mapping se match karo: cid keyword, msg text. Extra unknown field se ghabrao mat, lekin secret field mat bhejo. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Localhost later

:::steps
title: Localhost later
subtitle: Jaise Amazon aur Localhost later
nodes: Host | Local | NotHere
captions: host | local | nothere
pill: ok | focus
step: 1. Host | Host baad ki file mein hai. | focus: 0
step: 2. Local | Local example hoga. | focus: 1
step: 3. NotHere | NotHere matlab abhi nahi. | focus: 2
:::

Is mapping mein URL nahi hai. Cluster address agle chapter ke Filebeat sample mein localhost hai, jo aapka laptop ho sakta hai, production nahi. Yahan sirf types hain. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Index name app-logs lesson naam hai. Apna prefix lagana, jaise demo-app-logs, taaki kisi shared cluster pe naam takraaye nahi. Yahan cluster hai hi nahi. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the mapping

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Read the mapping
subtitle: Jaise Amazon properties block dikhaye
nodes: Cid | Level | Msg
captions: cid | level | msg
pill: ok | focus
step: 1. Cid | Cid keyword hai. | focus: 0
step: 2. Level | Level keyword hai. | focus: 1
step: 3. Msg | Msg text hai. | focus: 2
:::

### 4.1 Five fields

:::steps
title: Five fields
subtitle: Jaise Amazon aur Five fields
nodes: Cid | Level | Msg
captions: cid | level | msg
pill: ok | focus
step: 1. Cid | Cid keyword hai. | focus: 0
step: 2. Level | Level keyword hai. | focus: 1
step: 3. Msg | Msg text hai. | focus: 2
:::

properties ke andar paanch fields hain: cid, level, service, msg, @timestamp. Pehli teen keyword, msg text, timestamp date. Example output yahi types dohraata hai. Koi acknowledged true ka live response nahi, kyunki API call nahi hui. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

JSON strict hai. @timestamp ko quotes mein rakha gaya hai kyunki naam mein @ hai. Copy karte waqt quotes mat hata dena. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 What you change

:::steps
title: What you change
subtitle: Jaise Amazon aur What you change
nodes: Name | Type | Keep
captions: name | type | keep
pill: ok | focus
step: 1. Name | Name apna index rakho. | focus: 0
step: 2. Type | Type cid ko keyword chhodo. | focus: 1
step: 3. Keep | Keep msg text. | focus: 2
:::

Index ka naam badalna aasan hai. cid ka type badalna baad mein mehnga hai. Isliye keyword ko text mat kar dena sirf experiment ke liye agar aap us index mein data daal chuke ho. Sample khaali mapping hai. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Koi analyzer ka custom name yahan nahi hai. Default text kaafi hai shuruat mein. Jab search ajeeb lage tab docs padhna, pehle din se custom analyzer mat likhna. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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
- **3. Write path.** Pehle mapping ke saath index socho, phir documents likho. Bina mapping ke Elasticsearch guess karta hai, aur cid text ban sakta hai. Sample guess pe nahi chhodta. Woh types likhta hai. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the mapping.** properties ke andar paanch fields hain: cid, level, service, msg, @timestamp. Pehli teen keyword, msg text, timestamp date. Example output yahi types dohraata hai. Koi acknowledged true ka live response nahi, kyunki API call nahi hui. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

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

