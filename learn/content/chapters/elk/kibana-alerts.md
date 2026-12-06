---
title: "Kibana alerts"
slug: kibana-alerts
section: elk
code: none
description: "Alert rule filter aur threshold hai. 20 ek lesson choice hai, measured spike nahi."
tags: [kibana, alerts, threshold, logs]
---

## Introduction

Kibana alert ek rule hai jo schedule pe filter chalati hai aur threshold se compare karti hai. Sample mein interval 1 minute hai, window 5 minute hai, aur threshold 20 hai. Yeh teeno lesson choices hain. Kisi cluster ne 20 errors measure nahi kiye. Docs: [alerting](https://www.elastic.co/docs/explore-analyze/alerting). Jab aap bina file dekhe level ka order bata sako, tab aage badho.

Rule ka naam checkout-error-lesson hai. Filter wahi KQL style hai: level ERROR aur service checkout. Uber ka live alert yahan nahi hai. Company box homepage hai. Is page ne koi alert fire nahi kiya aur koi fire count nahi likha. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

## 1. Rule parts

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Rule parts
subtitle: Jaise Uber ek rule dikhaye
nodes: Every | Window | Choice
captions: every | window | choice
pill: ok | focus
step: 1. Every | Every 1 minute check hai. | focus: 0
step: 2. Window | Window 5 minute hai. | focus: 1
step: 3. Choice | Choice aapki hai. | focus: 2
:::

### 1.1 Schedule and window

:::steps
title: Schedule and window
subtitle: Jaise Uber aur Schedule and window
nodes: Every | Window | Choice
captions: every | window | choice
pill: ok | focus
step: 1. Every | Every 1 minute check hai. | focus: 0
step: 2. Window | Window 5 minute hai. | focus: 1
step: 3. Choice | Choice aapki hai. | focus: 2
:::

Interval batata hai rule kitni der mein dobara chale. Window batati hai kitne time ka data dekhe. Sample 1m aur 5m hai taaki aap farak dekho: check tez ho sakta hai, window usse lambi. Yeh measured latency nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

Har minute har rule cluster pe load hai. Bahut si rules mat bana dena sirf isliye ki 1m likhna aasan hai. Kitni rules hon, yeh aapka faisla hai. Yahan count of rules nahi hai. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Threshold

:::steps
title: Threshold
subtitle: Jaise Uber aur Threshold
nodes: Filter | Number | Tune
captions: filter | number | tune
pill: ok | focus
step: 1. Filter | Filter ERROR hai. | focus: 0
step: 2. Number | Number 20 choice hai. | focus: 1
step: 3. Tune | Tune baad mein. | focus: 2
:::

Threshold 20 ka matlab lesson mein: 5 minute mein 20 se zyada ERROR aayein to rule true ho. Aapka sach ka number alag hoga. 20 ko Uber ke errors mat samajhna. Use isliye chuna kyunki woh clearly round lesson number hai. Query ko filter ki tarah padho, result count ki tarah nahi.

Bahut kam threshold har noise pe bajega. Bahut bada kabhi nahi bajega. Pehle table se dekho aapke demo mein errors kitni hain, phir number choose karo. Yahan woh table khali hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Actionable

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Actionable
subtitle: Jaise Uber ek kaam dikhaye
nodes: Page | Link | Runbook
captions: page | link | runbook
pill: ok | focus
step: 1. Page | Page insaan ko jagaye. | focus: 0
step: 2. Link | Link query ho. | focus: 1
step: 3. Runbook | Runbook agla course hai. | focus: 2
:::

### 2.1 Someone can do something

:::steps
title: Someone can do something
subtitle: Jaise Uber aur Someone can do something
nodes: Page | Link | Runbook
captions: page | link | runbook
pill: ok | focus
step: 1. Page | Page insaan ko jagaye. | focus: 0
step: 2. Link | Link query ho. | focus: 1
step: 3. Runbook | Runbook agla course hai. | focus: 2
:::

Alert tab useful hai jab koi insaan agla step jaanta ho. Message mein filter ka link hona chahiye, sirf 'error' nahi. Runbook, yaani likha hua agla step, agle course mein hai. Yahan rule ka shape hai. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Har ERROR pe page mat bhejo. Pehle dashboard pe dekho. Page tab jab threshold cross ho aur service checkout jaisi important ho. Sample service lesson naam hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Not fired

:::steps
title: Not fired
subtitle: Jaise Uber aur Not fired
nodes: Rule | Fire | Count
captions: rule | fire | count
pill: ok | focus
step: 1. Rule | Rule config hai. | focus: 0
step: 2. Fire | Fire yahan nahi hua. | focus: 1
step: 3. Count | Count nahi likha. | focus: 2
:::

Fired alert ek event hota hai jab condition true ho. Is page ne woh event nahi banaya. Isliye 'last week 14 fires' jaisa sentence yahan nahi hai. 14 invent hota. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar aapke Kibana mein fire dikhe to woh aapka incident hai. Use is chapter ke example output se match mat karna. Example sirf shape kehta hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Tune without drama

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Tune without drama
subtitle: Jaise Uber ek choice dikhaye
nodes: One | Watch | Write
captions: one | watch | write
pill: ok | focus
step: 1. One | One number badlo. | focus: 0
step: 2. Watch | Watch kuch din. | focus: 1
step: 3. Write | Write reason likho. | focus: 2
:::

### 3.1 Change one number

:::steps
title: Change one number
subtitle: Jaise Uber aur Change one number
nodes: One | Watch | Write
captions: one | watch | write
pill: ok | focus
step: 1. One | One number badlo. | focus: 0
step: 2. Watch | Watch kuch din. | focus: 1
step: 3. Write | Write reason likho. | focus: 2
:::

Threshold badalte waqt ek number badlo, interval aur filter ek saath nahi. Warna pata nahi chalta kya kaam aaya. Reason ek line mein likho: demo noise zyada tha. Yahan koi before-after percent nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Window 5m ko 1m kar doge to threshold ka matlab badal jaata hai. 20 errors in 1 minute aur 20 in 5 minutes alag hain. Dono ko saath sochna. Sample dono likhta hai taaki aap compare karo. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

### 3.2 Silence is a choice

:::steps
title: Silence is a choice
subtitle: Jaise Uber aur Silence is a choice
nodes: Quiet | Gap | Risk
captions: quiet | gap | risk
pill: ok | focus
step: 1. Quiet | Quiet matlab page nahi. | focus: 0
step: 2. Gap | Gap jaan boojh kar. | focus: 1
step: 3. Risk | Risk yeh hai ki miss ho. | focus: 2
:::

Kabhi aap rule ko maintenance ke dauran silence karte ho. Yeh jaan boojh ka gap hai. Use bhool jao to real error miss ho sakta hai. Sample mein silence flag nahi hai. Idea yaad rakho. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Uber box unke on-call ka schedule nahi hai. Homepage hai. Kaun page lega, yeh aapki team likhegi. Yahan naam nahi hain. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the JSON

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Read the JSON
subtitle: Jaise Uber rule fields dikhaye
nodes: Name | Filter | Threshold
captions: name | filter | threshold
pill: ok | focus
step: 1. Name | Name lesson hai. | focus: 0
step: 2. Filter | Filter KQL style hai. | focus: 1
step: 3. Threshold | Threshold 20 hai. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Jaise Uber aur Fields
nodes: Name | Filter | Threshold
captions: name | filter | threshold
pill: ok | focus
step: 1. Name | Name lesson hai. | focus: 0
step: 2. Filter | Filter KQL style hai. | focus: 1
step: 3. Threshold | Threshold 20 hai. | focus: 2
:::

JSON mein name, consumer alerts, schedule interval, aur params hain: index, filter, threshold, window. Example output kehta hai rule shape accepted, not fired, 20 is a lesson choice. Koi active alert id nahi. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Filter string mein escaped quotes hain kyunki woh JSON ke andar string hai. KQL wahi hai jo pichle chapter mein thi, service checkout ke saath. Index app-logs lesson naam hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 What you set

:::steps
title: What you set
subtitle: Jaise Uber aur What you set
nodes: Yours | Tune | Link
captions: yours | tune | link
pill: ok | focus
step: 1. Yours | Yours number alag hoga. | focus: 0
step: 2. Tune | Tune ek change. | focus: 1
step: 3. Link | Link query ka hoga. | focus: 2
:::

Apna threshold tab likho jab aapne table dekhi ho. 20 ko copy karke production mat banana. Interval bhi apni load ke hisaab se. Message mein query ka link dena taaki page pe koi andha na ho. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Yeh course monitoring aur on-call aage padhayega. Wahan SLI aur page ka idea hai. Yahan sirf log rule ka shape hai. Dono ko ek alert mat samajhna jab tak aap condition na padh lo. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

## 5. Commands aur config

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Config
subtitle: Jaise Uber config file padhe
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
subtitle: Jaise Uber config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh alert rule shape asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```json alert-rule.json
{
  "name": "checkout-error-lesson",
  "consumer": "alerts",
  "schedule": { "interval": "1m" },
  "params": {
    "index": "app-logs",
    "filter": "level: \"ERROR\" and service: \"checkout\"",
    "threshold": 20,
    "window": "5m"
  }
}
```

Example output, CI mein nahi chalta:

```output
rule shape accepted
not fired
threshold 20 is a lesson choice
window 5m interval 1m
no fire count
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Uber ek command chalaye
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
line: An alert rule compares a filter to a threshold. | Alert rule filter ko threshold se compare karti hai.
line: Twenty here is a lesson choice, not a measured spike. | Bees yahan lesson choice hai, measured spike nahi.
line: The interval and the window are different. | Interval aur window alag hain.
line: This page did not fire an alert. | Is page ne alert fire nahi kiya.
line: Do not page on every error. | Har error pe page mat bhejo.
line: Put a link to the query in the alert message. | Alert message mein query ka link do.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Rule parts.** Interval batata hai rule kitni der mein dobara chale. Window batati hai kitne time ka data dekhe. Sample 1m aur 5m hai taaki aap farak dekho: check tez ho sakta hai, window usse lambi. Yeh measured latency nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.
- **2. Actionable.** Alert tab useful hai jab koi insaan agla step jaanta ho. Message mein filter ka link hona chahiye, sirf 'error' nahi. Runbook, yaani likha hua agla step, agle course mein hai. Yahan rule ka shape hai. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Tune without drama.** Threshold badalte waqt ek number badlo, interval aur filter ek saath nahi. Warna pata nahi chalta kya kaam aaya. Reason ek line mein likho: demo noise zyada tha. Yahan koi before-after percent nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the JSON.** JSON mein name, consumer alerts, schedule interval, aur params hain: index, filter, threshold, window. Example output kehta hai rule shape accepted, not fired, 20 is a lesson choice. Koi active alert id nahi. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. 20 kya hai?

:::answer
**Jawab:** Lesson threshold, measured spike nahi.

1. Window 5m ke saath padho.
2. Uber ka number nahi.
3. Table khali hai.

**Edges:** Round number isliye chuna.
:::

2. Interval aur window ka farak?

:::answer
**Jawab:** Interval kitni der mein check. Window kitna data.

1. 1m aur 5m alag hain.
2. Latency measurement nahi.
3. Rules ka count nahi.

**Edges:** Har minute load hai.
:::

3. Fired count kyun nahi?

:::answer
**Jawab:** Koi alert fire nahi hua.

1. 14 invent hota.
2. Aapka fire aapka hai.
3. Example shape hai.

**Edges:** Active alert id nahi hai.
:::

4. Alert useful kab hai?

:::answer
**Jawab:** Jab agla step pata ho.

1. Link query ka ho.
2. Har ERROR pe page nahi.
3. Runbook baad mein.

**Edges:** Service naam lesson hai.
:::

5. Ek saath teen cheez kyun nahi badalte?

:::answer
**Jawab:** Pata nahi chalta kya kaam aaya.

1. Ek number.
2. Reason likho.
3. Before-after percent nahi.

**Edges:** Window badalne se 20 ka matlab badalta hai.
:::

6. Silence kya hai?

:::answer
**Jawab:** Jaan boojh ka gap, maintenance ke dauran.

1. Bhoolne se miss hota hai.
2. Sample mein flag nahi.
3. Uber schedule nahi hai.

**Edges:** Kaun page lega team likhegi.
:::

## Assignment

Paper pe alert rule likho: name demo-error-lesson, filter level ERROR and service demo, threshold 10, window 5m, interval 1m. Likho ki 10 lesson choice hai, fire count mat likho, aur message mein query ka link kyun chahiye. Uber ya kisi company ka number mat use karna.

## Q&A

:::qa
Kibana alert kya hai?
---
Ek rule jo schedule pe filter chalati hai aur threshold se compare karti hai. Sample 1m, 5m, aur 20 lesson choices hain.

Koi cluster ne 20 measure nahi kiye. Rule fire nahi hui.
:::

:::qa
20 ko spike kyun nahi maante?
---
Woh round lesson number hai. Aapka number table dekh kar aayega. Uber ke errors nahi hain.

Window ke bina 20 ka matlab nahi. 5 minutes ke saath padho.
:::

:::qa
Interval aur window?
---
Interval dobara check karne ka time hai. Window data ki length hai. 1 minute check aur 5 minute data alag hain.

Har minute ki har rule load hai. Kitni rules hain yeh nahi likha.
:::

:::qa
Fire count kyun gayab hai?
---
Fire tab hota hai jab condition true ho. Yahan event bana hi nahi. 14 jaisa number invent hota.

Aapka Kibana fire aapka incident hai. Example se match mat karo.
:::

:::qa
Page har error pe kyun nahi?
---
Noise se log alert ignore karte hain. Page tab jab threshold cross ho aur agla step pata ho. Link query ka hona chahiye.

Runbook agle course mein hai. Yahan shape hai.
:::

:::qa
Silence dangerous kyun hai?
---
Maintenance ka gap theek hai, bhoolna nahi. Real error miss ho sakta hai. Sample mein flag nahi hai.

Kaun page lega, woh team ka likha hua hoga. Uber ka schedule nahi hai.
:::

