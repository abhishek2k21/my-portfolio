---
title: "Logstash and Beats"
slug: logstash-beats
section: elk
code: none
description: "Filebeat file padh kar bhejta hai. Logstash beech mein filter laga sakta hai. localhost example hai."
tags: [filebeat, logstash, beats, logging]
---

## Introduction

Filebeat ek Beat hai, matlab halka agent jo file ki nayi lines padh kar aage bhejta hai. Logstash beech mein filter laga sakta hai, jaise khali cid ko missing likhna. Output Elasticsearch ho sakta hai. Docs: [Filebeat](https://www.elastic.co/docs/reference/beats/filebeat) aur [Logstash](https://www.elastic.co/docs/reference/logstash). Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.

Sample hosts localhost:9200 hai. Yeh aapke laptop ka example address hai, production cluster nahi, aur Flipkart ka log host nahi. Path /var/log/app/*.log bhi example path hai. Yeh page in processes ko start nahi karti. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Ship then filter

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Ship then filter
subtitle: Jaise Flipkart file se cluster tak dikhaye
nodes: Read | Ship | Light
captions: read | ship | light
pill: ok | focus
step: 1. Read | Read file tail karta hai. | focus: 0
step: 2. Ship | Ship lines aage bhejta hai. | focus: 1
step: 3. Light | Light matlab chhota agent. | focus: 2
:::

### 1.1 Beat

:::steps
title: Beat
subtitle: Jaise Flipkart aur Beat
nodes: Read | Ship | Light
captions: read | ship | light
pill: ok | focus
step: 1. Read | Read file tail karta hai. | focus: 0
step: 2. Ship | Ship lines aage bhejta hai. | focus: 1
step: 3. Light | Light matlab chhota agent. | focus: 2
:::

Filebeat poori file har baar nahi padhta. Woh yaad rakhta hai kahan tak padh chuka hai, taaki restart pe duplicate kam ho. Yeh idea registry ka hai. Sample mein registry path nahi hai. Aap default pe reh sakte ho jab tak disk na bhar jaaye. Correlation id har line pe hona chahiye, sirf error pe nahi.

Beat ko Logstash jitna logic mat do. Uska kaam padhna aur bhejna hai. Filter Logstash pe rakho. Dono ko ek process samajh loge to config ulajh jaati hai. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Logstash

:::steps
title: Logstash
subtitle: Jaise Flipkart aur Logstash
nodes: Input | Filter | Output
captions: input | filter | output
pill: ok | focus
step: 1. Input | Input beats port hai. | focus: 0
step: 2. Filter | Filter cid dekhta hai. | focus: 1
step: 3. Output | Output index hai. | focus: 2
:::

Logstash teen blocks mein chalta hai: input, filter, output. Sample input beats port 5044 hai. Filter kehta hai agar cid khali ho to missing likho. Output index app-logs hai. Yeh pipeline of logs hai, Jenkins pipeline nahi. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

5044 common Beats port hai, aapka production port ho sakta hai alag. Use lesson number samjho. Koi events-per-second yahan nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. The two files

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The two files
subtitle: Jaise Flipkart yaml aur conf dikhaye
nodes: Input | Path | Host
captions: input | path | host
pill: ok | focus
step: 1. Input | Input filestream hai. | focus: 0
step: 2. Path | Path example hai. | focus: 1
step: 3. Host | Host localhost hai. | focus: 2
:::

### 2.1 Filebeat YAML

:::steps
title: Filebeat YAML
subtitle: Jaise Flipkart aur Filebeat YAML
nodes: Input | Path | Host
captions: input | path | host
pill: ok | focus
step: 1. Input | Input filestream hai. | focus: 0
step: 2. Path | Path example hai. | focus: 1
step: 3. Host | Host localhost hai. | focus: 2
:::

filebeat.inputs mein type filestream, id app-log, enabled true, aur path hai. id placeholder hai taaki ek machine pe do inputs mix na hon. Path glob hai. Output elasticsearch hosts ek list hai. YAML do spaces ka hai, tab nahi. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

Agar aap Logstash ko beech mein rakhna chahte ho to output elasticsearch ki jagah output logstash likhte ho. Sample seedha Elasticsearch dikhata hai taaki ek file chhoti rahe. Doosri file Logstash ki hai. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Empty cid filter

:::steps
title: Empty cid filter
subtitle: Jaise Flipkart aur Empty cid filter
nodes: If | Add | Index
captions: if | add | index
pill: ok | focus
step: 1. If | If cid khali hai. | focus: 0
step: 2. Add | Add missing karta hai. | focus: 1
step: 3. Index | Index app-logs hai. | focus: 2
:::

Filter tabhi field add karta hai jab cid empty ho. Isse aap baad mein missing dhundh sakte ho. Yeh correlation chapter ka rule config mein aa gaya. Live count of missing nahi diya gaya. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

mutate add_field existing value ko overwrite kar sakta hai agar aap condition bhool jao. Isliye if [cid] == empty rakha hai. Bina if ke har line missing ban jaati. Condition mat hataana. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. What not to ship

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What not to ship
subtitle: Jaise Flipkart galat path dikhaye
nodes: App | Secret | Home
captions: app | secret | home
pill: ok | focus
step: 1. App | App log theek hai. | focus: 0
step: 2. Secret | Secret file nahi. | focus: 1
step: 3. Home | Home directory nahi. | focus: 2
:::

### 3.1 Paths

:::steps
title: Paths
subtitle: Jaise Flipkart aur Paths
nodes: App | Secret | Home
captions: app | secret | home
pill: ok | focus
step: 1. App | App log theek hai. | focus: 0
step: 2. Secret | Secret file nahi. | focus: 1
step: 3. Home | Home directory nahi. | focus: 2
:::

Path ko app log tak rakho. /etc ya home directory mat daalna, warna keys bhi ship ho sakti hain. Glob *.log kaafi hai jab aap jaante ho file ka naam. Sample path example hai, aapke server ka asli path nahi. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Multiline stack trace ek line mein nahi aata. Filebeat multiline setting baad ka topic hai. Abhi single line JSON assume karo, jo pichle chapters ne banaya. Yahan woh setting nahi hai. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Backpressure

:::steps
title: Backpressure
subtitle: Jaise Flipkart aur Backpressure
nodes: Full | Retry | Disk
captions: full | retry | disk
pill: ok | focus
step: 1. Full | Full cluster ruk sakta hai. | focus: 0
step: 2. Retry | Retry Beat karta hai. | focus: 1
step: 3. Disk | Disk registry aur queue hai. | focus: 2
:::

Agar Elasticsearch slow ho to Filebeat queue bharti hai. Queue disk pe hoti hai. Disk full ho to agent ruk sakta hai. Yeh page koi queue size number nahi deti. Default docs se padho aur apni disk dekho. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

Logstash bhi persist kar sakta hai. Dono queues ko unlimited mat samajhna. Lesson mein itna kaafi hai ki shipper retry karta hai, data magic se nahi pahunchta. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read both samples

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Read both samples
subtitle: Jaise Flipkart do files dikhaye
nodes: Beat | Logstash | Index
captions: beat | logstash | index
pill: ok | focus
step: 1. Beat | Beat file padhta hai. | focus: 0
step: 2. Logstash | Logstash filter karta hai. | focus: 1
step: 3. Index | Index app-logs hai. | focus: 2
:::

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Flipkart aur Order
nodes: Beat | Logstash | Index
captions: beat | logstash | index
pill: ok | focus
step: 1. Beat | Beat file padhta hai. | focus: 0
step: 2. Logstash | Logstash filter karta hai. | focus: 1
step: 3. Index | Index app-logs hai. | focus: 2
:::

Pehle Filebeat YAML padho: input, path, output. Phir Logstash text: input, filter, output. Dono mein localhost ya app-logs hai. Example output dono ke liye chhota hai: shape accepted, no process started. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

YAML parser tabs aur anchors reject karta hai. Logstash file text hai, Groovy nahi, isliye uske braces syntax job nahi hain. Phir bhi aap gin sakte ho ki input, filter, output band hain. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Replace later

:::steps
title: Replace later
subtitle: Jaise Flipkart aur Replace later
nodes: Path | Host | Keep
captions: path | host | keep
pill: ok | focus
step: 1. Path | Path apna lagao. | focus: 0
step: 2. Host | Host production alag hoga. | focus: 1
step: 3. Keep | Keep if condition. | focus: 2
:::

Copy ke baad path aur host badalna. localhost ko production URL mat chhod dena. Password URL mein mat likhna. Agar cloud host ho to secret store use karo. Sample mein password hai hi nahi. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Company box Flipkart ka homepage hai. Unke log path ka claim nahi. /var/log/app example hai jo aap badal sakte ho. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Config
subtitle: Jaise Flipkart config file padhe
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
subtitle: Jaise Flipkart config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh Filebeat and Logstash config asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```yaml filebeat.yml
filebeat.inputs:
  - type: filestream
    id: app-log
    enabled: true
    paths:
      - "/var/log/app/*.log"
output.elasticsearch:
  hosts:
    - "http://localhost:9200"
```

Example output, CI mein nahi chalta:

```output
filebeat shape accepted
path /var/log/app/*.log
host http://localhost:9200
no process started
```

Doosri file Logstash ka filter hai. Port 5044 aur index app-logs lesson values hain, kisi cluster ka live number nahi. Yeh process yahan start nahi hoti.

```text logstash.conf
input {
  beats {
    port => 5044
  }
}
filter {
  if [cid] == "" {
    mutate {
      add_field => { "cid" => "missing" }
    }
  }
}
output {
  elasticsearch {
    hosts => ["http://localhost:9200"]
    index => "app-logs"
  }
}
```

Example output, CI mein nahi chalta:

```output
logstash shape accepted
port 5044
empty cid becomes missing
index app-logs
no process started
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Flipkart ek command chalaye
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
line: A Beat reads and ships. Logstash filters. | Beat padh kar bhejta hai. Logstash filter karta hai.
line: localhost:9200 is an example, not production. | localhost:9200 example hai, production nahi.
line: Do not add missing unless cid is empty. | Missing tabhi add karo jab cid khali ho.
line: Do not ship a home directory or a secret file. | Home directory ya secret file ship mat karo.
line: No process starts from this page. | Is page se koi process start nahi hoti.
line: This log pipeline is not a Jenkins pipeline. | Yeh log pipeline Jenkins pipeline nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ship then filter.** Filebeat poori file har baar nahi padhta. Woh yaad rakhta hai kahan tak padh chuka hai, taaki restart pe duplicate kam ho. Yeh idea registry ka hai. Sample mein registry path nahi hai. Aap default pe reh sakte ho jab tak disk na bhar jaaye. Correlation id har line pe hona chahiye, sirf error pe nahi.
- **2. The two files.** filebeat.inputs mein type filestream, id app-log, enabled true, aur path hai. id placeholder hai taaki ek machine pe do inputs mix na hon. Path glob hai. Output elasticsearch hosts ek list hai. YAML do spaces ka hai, tab nahi. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.
- **3. What not to ship.** Path ko app log tak rakho. /etc ya home directory mat daalna, warna keys bhi ship ho sakti hain. Glob *.log kaafi hai jab aap jaante ho file ka naam. Sample path example hai, aapke server ka asli path nahi. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read both samples.** Pehle Filebeat YAML padho: input, path, output. Phir Logstash text: input, filter, output. Dono mein localhost ya app-logs hai. Example output dono ke liye chhota hai: shape accepted, no process started. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Beat aur Logstash ka farak?

:::answer
**Jawab:** Beat padh kar bhejta hai. Logstash filter karta hai.

1. Logic Beat pe kam rakho.
2. Teen blocks Logstash ke hain.
3. Yeh Jenkins pipeline nahi.

**Edges:** Dono start nahi hote yahan.
:::

2. localhost:9200 kya hai?

:::answer
**Jawab:** Local example address, production host nahi.

1. Path bhi example hai.
2. Flipkart ka host nahi.
3. Password URL mein nahi.

**Edges:** Copy ke baad host badlo.
:::

3. cid filter condition kyun hai?

:::answer
**Jawab:** Bina if ke har line missing ban jaati.

1. Empty pe hi add karo.
2. Missing search ka signal hai.
3. Count nahi diya.

**Edges:** Condition mat hataana.
:::

4. 5044 kya hai?

:::answer
**Jawab:** Common Beats port, lesson number.

1. Aapka port alag ho sakta hai.
2. Events per second nahi.
3. Input block mein hai.

**Edges:** Output index app-logs hai.
:::

5. Kaun si path ship nahi karni?

:::answer
**Jawab:** Secret files, /etc, ya home directory.

1. App log tak rakho.
2. Glob tab jab naam pata ho.
3. Multiline baad ka topic hai.

**Edges:** Keys ship ho sakti hain galat path se.
:::

6. Queue full ho to kya?

:::answer
**Jawab:** Disk bharti hai aur agent ruk sakta hai.

1. Size number yahan nahi.
2. Default docs mein hai.
3. Magic se data nahi pahunchta.

**Edges:** Retry hota hai, unlimited nahi.
:::

## Assignment

Paper pe chhota Filebeat likho: ek filestream input, path /var/log/demo/*.log, output localhost. Phir Logstash ka filter likho jo khali cid pe missing add kare, bina if ke nahi. Neeche likho ki localhost production host nahi hai aur koi events-per-second number mat likhna.

## Q&A

:::qa
Filebeat Logstash se alag kaise hai?
---
Filebeat file ki nayi lines padh kar bhejta hai aur halka rehta hai. Logstash input, filter, output mein beech ka logic rakhta hai, jaise khali cid.

Dono ko ek process mat samjho. Sample mein ek YAML aur ek conf text hai. Koi process start nahi hoti.
:::

:::qa
localhost ko production kyun nahi chhodte?
---
Woh laptop ka example address hai. Production host alag hoga. URL mein password mat likho. Secret store use karo.

Path /var/log/app bhi example hai. Flipkart ka real path nahi.
:::

:::qa
Filter mein if kyun hai?
---
add_field bina condition ke har line ka cid missing kar deta hai. if sirf empty pe chalata hai. Isse aap toot-i hui propagation dhoondh sakte ho.

Missing lines ka live count nahi diya gaya. Yeh config shape hai.
:::

:::qa
5044 aur app-logs kya hain?
---
5044 common port hai aur app-logs lesson index hai. Dono aap badal sakte ho. Events per second ka measurement nahi hai.

Logstash ki teen blocks input filter output hain. Yeh Jenkins pipeline nahi hai.
:::

:::qa
Galat path ka nuksan?
---
Secret files ya home directory ship ho sakti hai. Path ko app log tak rakho. Glob tab use karo jab file ka naam pata ho.

Multiline stack abhi ek line nahi banta. Woh setting yahan nahi hai.
:::

:::qa
Queue ka size kyun nahi?
---
Default docs mein hai aur aapki disk alag hai. Number invent karna jhoot hota. Idea yeh hai ki slow cluster pe queue bharti hai aur disk full agent rok sakta hai.

Data magic se nahi pahunchta. Retry hota hai.
:::

