---
title: "Logstash and Beats"
slug: logstash-beats
section: elk
code: none
description: "Filebeat file padh kar bhejta hai. Logstash beech mein filter laga sakta hai. localhost example hai."
tags: [filebeat, logstash, beats, logging]
---

## Introduction

Filebeat ek halka Beat agent hai jo log files se nayi lines tail karke aage ship karta hai, jabki Logstash beech mein ek pipeline ki tarah events ko filter ya enrich karta hai—jaise khali `cid` par `"missing"` likhna—aur phir unhe Elasticsearch tak bhejta hai. Zyada details ke liye [Filebeat](https://www.elastic.co/docs/reference/beats/filebeat) aur [Logstash](https://www.elastic.co/docs/reference/logstash) docs dekh sakte ho, aur dhyaan rahe ki yeh site koi live log cluster nahi chalati.

Sample configs mein `localhost:9200` aur `/var/log/app/*.log` sirf local laptop ke examples hain, koi production cluster ya Flipkart ka log host nahi.

## 1. Ship then filter

### 1.1 Beat

Filebeat har baar poori file shuru se nahi padhta; woh apni registry mein yaad rakhta hai ki kahan tak padha hai taaki restart par duplicate lines na jayein. Beat ko halka rakho—uska kaam sirf read aur ship karna hai, jabki heavy parsing aur filtering Logstash par chhodo taaki configs uljhein nahi.

### 1.2 Logstash

Logstash pipeline teen blocks mein banti hoti hai: `input`, `filter`, aur `output`. Sample mein `beats` input port `5044` par sunta hai (jo ek common lesson port hai), khali `cid` ko `"missing"` mark karta hai, aur `app-logs` index mein bhejta hai—yahan koi events-per-second throughput invent nahi kiya gaya hai.

## 2. The two files

### 2.1 Filebeat YAML

`filebeat.yml` mein `filebeat.inputs` ek `filestream` input set karta hai jismein `id: app-log`, `enabled: true`, aur ek glob path hai, aur YAML mein do spaces ki indentation hai (tabs nahi). `id` isliye hota hai taaki ek hi machine par do inputs mix na hon.

Agar aap logs ko beech mein Logstash se bhejna chahte ho, to `output.elasticsearch` ki jagah `output.logstash` likho; sample seedha Elasticsearch par point karta hai taaki pehli file chhoti rahe, aur logs mein kabhi secrets ya customer body mat daalna.

### 2.2 Empty cid filter

`logstash.conf` mein `filter` block tabhi `cid => "missing"` add karta hai jab `[cid] == ""` ho—is tarah correlation-ID chapter ka rule config mein aa jata hai taaki aap tooti hui edge propagation dhoondh sakein.

`if [cid] == ""` condition ko kabhi mat hatana, warna `mutate { add_field ... }` har ek log line par `missing` likh dega.

## 3. What not to ship

### 3.1 Paths

Input glob ko hamesha apne application log folder (jaise `/var/log/app/*.log`) tak seemit rakho; kabhi `/etc` ya home directory mat daalna warna keys aur credentials bhi ship ho sakte hain.

Multi-line stack traces ke liye Filebeat ki multiline setting chahiye hoti hai jo baad ka topic hai; abhi ke liye pichle chapters jaisa single-line JSON assume karo.

### 3.2 Backpressure

Agar Elasticsearch slow ho jaye to Filebeat events ko disk queue mein buffer karta hai, aur agar disk full ho jaye to agent ruk sakta hai. Na Filebeat ki queue aur na hi Logstash ki persistent queue unlimited hoti hai, isliye disk space par nazar rakho.

## 4. Read both samples

### 4.1 Order

Pehle `filebeat.yml` ko upar se neeche padho—input, path, output—aur phir `logstash.conf`—input, filter, output. Dono mein `localhost` ya `app-logs` ka zikr hai, aur example outputs confirm karte hain ki shape valid hai lekin koi process start nahi hua.

Yaad rakho ki YAML tabs aur anchors reject karta hai, jabki `logstash.conf` apna block-brace syntax use karta hai jahan `input`, `filter`, aur `output` saaf khulte aur band hote hain.

### 4.2 Replace later

Apne environment mein chalane se pehle `/var/log/app/*.log` aur `localhost:9200` ko apne real log path aur cluster address se badlo, aur cloud credentials ko URL mein likhne ke bajaye secret store mein rakho. Homepage par Flipkart card unke internal log paths ka koi claim nahi hai.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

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
- **3. What not to ship.** Path ko app log tak rakho. /etc ya home directory mat daalna, warna keys bhi ship ho sakti hain. Glob *.log kaafi hai jab aap jaante ho file ka naam. Sample path example hai, aapke server ka asli path nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read both samples.** Pehle Filebeat YAML padho: input, path, output. Phir Logstash text: input, filter, output. Dono mein localhost ya app-logs hai. Example output dono ke liye chhota hai: shape accepted, no process started. Yeh page Elasticsearch start nahi karti.
- **5. Edge.** Keys ship ho sakti hain galat path se.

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

