---
title: "Reading a Result Table"
slug: reading-results
section: performance-testing
code: none
description: "1000 requests, 10 errors, 1 percent, p95 450 ms. Yeh lesson assumption hai. PhonePe ka dashboard nahi. Throughput invent nahi karte."
tags: [results, error-rate, p95]
---

## Introduction

Result table tab banti hai jab run ho. Is page pe run nahi hua. Phir bhi aap columns padhna seekhte ho, kyunki fresher graph dekh kar ghabra jaata hai. Is lesson ki file kehti hai requests 1000, errors 10, error_rate_percent 1, p95_ms 450, not_a_live_dashboard true. Error rate ka matlab fails ko total requests se baantna. 10 ko 1000 se baantoge to 0.01, yani 1 percent. p95 ka matlab 95 percent samples is time ya usse kam pe khatam hue. 450 ms har payment ka wait nahi hai. Yeh PhonePe ka live dashboard nahi hai. Yeh lesson assumption hai.

Throughput completed requests ko seconds se baantta hai. Is file mein seconds nahi hain. Isliye aap requests per second invent nahi karte. Likho throughput not in file. Scenario chapter ke 200 users is table ka source nahi hain. Alag file, alag sawal. PhonePe ke real payments ko 1000 mat kehna. 1000 samples hain, assumption. Agar koi inhe users keh de, aap theek karte ho. Sample aur user alag hain. Ek user kai samples bhej sakta hai. Yahan woh link hai hi nahi.

## 1. Columns

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Columns
subtitle: Jaise PhonePe requests errors time dikhaye
nodes: All | Fail | Rate | Label
captions: 1000 | 10 | 1 percent | assumption
pill: ok | focus
step: 1. All | 1000 requests hain. | focus: 0
step: 2. Fail | 10 errors hain. | focus: 1
step: 3. Rate | 1 percent rate hai. | focus: 2
step: 4. Label | Dashboard live nahi hai. | focus: 3
:::

### 1.1 Rate

:::steps
title: Rate
subtitle: Jaise PhonePe aur Rate
nodes: All | Fail | Rate | Label
captions: 1000 | 10 | 1 percent | assumption
pill: ok | focus
step: 1. All | 1000 requests hain. | focus: 0
step: 2. Fail | 10 errors hain. | focus: 1
step: 3. Rate | 1 percent rate hai. | focus: 2
step: 4. Label | Dashboard live nahi hai. | focus: 3
:::

Error rate bina total ke bekaar hai. 10 errors 100 requests pe 10 percent hote. 1000 pe 1 percent. File ne dono rakhe hain, requests aur errors, isliye 1 percent check ho sakta hai. PhonePe ka fraud rate aap nahi jaante aur yahan nahi likhte. 1 percent lesson math hai. Timeout ko error mein ginna hai ya alag column, file nahi kehti. Aap alag column invent nahi karte. Jo key nahi hai, uske baare mein not in file likhte ho.

1 percent ko theek ya kharab mat kaho jab tak team ki limit na ho. Limit is file mein nahi hai. PhonePe ki limit guess mat karo. Bolo the rate is 1 percent in the lesson file, and there is no pass line. Quality gate baad mein aayega. Yahan sirf padhna hai. not_a_live_dashboard true isliye hai taaki koi screenshot na samjhe. Example output mein 1 percent aur not a live dashboard dono hone chahiye.

### 1.2 Time column

:::steps
title: Time column
subtitle: Jaise PhonePe aur Time column
nodes: p95 | Avg | p99 | Skip
captions: 450 | absent | absent | not invented
pill: ok | focus
step: 1. p95 | 450 ms file mein hai. | focus: 0
step: 2. Avg | Average key nahi hai. | focus: 1
step: 3. p99 | p99 key nahi hai. | focus: 2
step: 4. Skip | Gayab key invent nahi. | focus: 3
:::

p95 450 ms lesson assumption hai. Iska matlab yeh nahi ki PhonePe payment 450 ms leta hai. Iska matlab file kehti hai 95 percent samples 450 ms ke andar hain, is imaginary table mein. Average key nahi hai. Use 450 mat bana dena. p99 bhi nahi hai. Pehle chapter mein 800 ms tha, woh doosri file thi. 450 aur 800 ko ek trend mat banao. Trend ke liye same test, same day, do runs chahiye. Yahan ek bhi run nahi.

Time ko error rate ke bagal mein padho, uske neeche nahi. Dono alag sawal hain. 1 percent errors ke saath 450 ms ek sentence ho sakta hai, lekin sirf file ke numbers ke saath. PhonePe ko slow mat kaho. Slow tab kehte hain jab limit ho aur aap usse upar ho. Limit nahi hai. Aap numbers padhte ho aur label padhte ho. Itna kaafi hai.

## 2. Jo nahi hai

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Jo nahi hai
subtitle: Jaise PhonePe seconds aur users dikhaye
nodes: Need | Missing | Write | Stop
captions: seconds | no key | not in file | no guess
pill: ok | focus
step: 1. Need | Throughput ko seconds chahiye. | focus: 0
step: 2. Missing | Seconds key nahi hai. | focus: 1
step: 3. Write | not in file likho. | focus: 2
step: 4. Stop | Guess mat karo. | focus: 3
:::

### 2.1 Throughput

:::steps
title: Throughput
subtitle: Jaise PhonePe aur Throughput
nodes: Need | Missing | Write | Stop
captions: seconds | no key | not in file | no guess
pill: ok | focus
step: 1. Need | Throughput ko seconds chahiye. | focus: 0
step: 2. Missing | Seconds key nahi hai. | focus: 1
step: 3. Write | not in file likho. | focus: 2
step: 4. Stop | Guess mat karo. | focus: 3
:::

Agar koi kahe 1000 requests 10 seconds mein, to 100 per second banega. File mein 10 seconds nahi hain. Woh sentence aapka nahi hai. PhonePe ka TPS aap invent karke interview mein mat bolo. Bolo throughput is not in the lesson file because seconds are absent. Yeh jawab kamzor nahi hai. Yeh SDET wala jawab hai. Jo nahi maapa, use chup nahi karte, use not in file kehte hain.

Assignment: result json mein seconds mat jodna purani file mein. Nayi file banao jismein requests 100, errors 0, error_rate_percent 0, p95_ms absent as a string not measured, seconds absent, label lesson assumption, not_a_live_dashboard true. PhonePe transaction id mat likhna. Example output: 0 percent, p95 not measured, throughput not in file. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

### 2.2 Users nahi

:::steps
title: Users nahi
subtitle: Jaise PhonePe aur Users nahi
nodes: Sample | User | Link | Source
captions: 1000 | unknown | none | this file
pill: ok | focus
step: 1. Sample | 1000 samples hain. | focus: 0
step: 2. User | User count file mein nahi. | focus: 1
step: 3. Link | Ek user kai samples bhej sakta hai. | focus: 2
step: 4. Source | Source yahi file hai. | focus: 3
:::

Scenario file users rakhti hai. Yeh file requests rakhti hai. Dono ko jodne ke liye aapko run chahiye jo dono likhe. Woh run nahi hai. PhonePe ke 1000 customers nahi hain is table mein. 1000 rows hain, imaginary. Source result-lesson.json hona chahiye. Agar report mein IRCTC 200 aur yeh 1000 ek saath hon bina do sources ke, use kaato. Har number ka apna file naam hota hai.

Dashboard ka naam mat likho. Grafana, vendor, cluster, kuch nahi. PhonePe ka monitoring aapne nahi dekha. not_a_live_dashboard true wahi keh raha hai. Example output mein tool not started bhi likho, kyunki JMeter aur k6 ne yeh table nahi banayi. Aapne json likhi. Farq yahi hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 3. Kaise bolo

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Kaise bolo
subtitle: Jaise PhonePe ek sentence dikhaye
nodes: Rate | Time | Missing | Source
captions: 1 percent | 450 ms | throughput | file
pill: ok | focus
step: 1. Rate | 1 percent errors hain. | focus: 0
step: 2. Time | p95 450 ms hai. | focus: 1
step: 3. Missing | Throughput file mein nahi. | focus: 2
step: 4. Source | Yeh lesson file hai. | focus: 3
:::

### 3.1 Safe sentence

:::steps
title: Safe sentence
subtitle: Jaise PhonePe aur Safe sentence
nodes: Rate | Time | Missing | Source
captions: 1 percent | 450 ms | throughput | file
pill: ok | focus
step: 1. Rate | 1 percent errors hain. | focus: 0
step: 2. Time | p95 450 ms hai. | focus: 1
step: 3. Missing | Throughput file mein nahi. | focus: 2
step: 4. Source | Yeh lesson file hai. | focus: 3
:::

Safe sentence: in the lesson file, 10 of 1000 requests are errors, which is 1 percent, and p95 is 450 ms. Throughput is not in the file. This is not a PhonePe dashboard. Itna bolo aur ruko. Slow mat jodo. Customers mat jodo. Trend mat jodo. 800 ms mat jodo. Yeh discipline result reading hai. Graph ki rangin line baad mein aayegi jab run ho.

Agar interviewer pooche kya karoge agar rate 20 percent ho, to bolo pehle confirm karo ki total aur fails same file mein hain, phir count mat badhao, phir team ki limit dekho. Limit na ho to not in file. PhonePe ko down mat kaho. Yahan 20 percent hai hi nahi. Sample 1 percent hai. Hypothetical ko file se alag rakho.

### 3.2 Bottleneck aage

:::steps
title: Bottleneck aage
subtitle: Jaise PhonePe aur Bottleneck aage
nodes: Signal | Path | Look | No
captions: error | checkout | list | incident
pill: ok | focus
step: 1. Signal | Error rate ek signal hai. | focus: 0
step: 2. Path | Path checkout hoga. | focus: 1
step: 3. Look | DB, pool, lock agle hain. | focus: 2
step: 4. No | Incident nahi hai. | focus: 3
:::

Agle chapter mein bottleneck define hoga: woh sabse dheema hissa jo poore path ko limit karta hai. Aap error rate, slow database, pool, aur lock dekhenge. Razorpay story hogi. PhonePe ka 1 percent unka incident nahi banega. Numbers yahan ke yahan rahenge. Aap sirf itna le jaoge ki rate aur p95 alag columns hain, aur jo key nahi hai use invent nahi karte.

Chapter band. Aap 1000, 10, 1 percent, 450 ms bol sakte ho, aur throughput not in file bol sakte ho. PhonePe dashboard claim nahi. Tool start nahi hua. Yeh result reading hai bina graph ke. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 4. Yaad

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Yaad
subtitle: Jaise PhonePe char lines dikhaye
nodes: Math | Tail | Gap | Flag
captions: 1 percent | 450 | no seconds | not live
pill: ok | focus
step: 1. Math | 10 of 1000 is 1 percent. | focus: 0
step: 2. Tail | p95 450 ms hai. | focus: 1
step: 3. Gap | Seconds nahi hain. | focus: 2
step: 4. Flag | Dashboard live nahi. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise PhonePe aur Minute
nodes: Math | Tail | Gap | Flag
captions: 1 percent | 450 | no seconds | not live
pill: ok | focus
step: 1. Math | 10 of 1000 is 1 percent. | focus: 0
step: 2. Tail | p95 450 ms hai. | focus: 1
step: 3. Gap | Seconds nahi hain. | focus: 2
step: 4. Flag | Dashboard live nahi. | focus: 3
:::

Ek minute mein wahi safe sentence. 10 of 1000 is 1 percent. p95 is 450 ms in the lesson file. Throughput is not in the file. This is not a PhonePe dashboard. Users nahi, samples hain. 200 users doosri file hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

Agar woh trend maangein 800 se 450, bolo yeh alag files hain, koi run nahi hua, isliye trend nahi hai. PhonePe ko slow nahi kehte. Limit is file mein nahi hai. Jawab yahin rukta hai, aur 450 ko unke payment ka time nahi maante. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

### 4.2 Checklist

:::steps
title: Checklist
subtitle: Jaise PhonePe aur Checklist
nodes: Total | Fails | Time | Absent
captions: yes | yes | yes | say it
pill: ok | focus
step: 1. Total | Total hai ya nahi. | focus: 0
step: 2. Fails | Fails hain ya nahi. | focus: 1
step: 3. Time | Kaun sa time column hai. | focus: 2
step: 4. Absent | Gayab ko naam do. | focus: 3
:::

Har table pe chaar sawal. Total hai? Fails hain? Kaun sa time column hai? Kya gayab hai? Is file mein total hai, fails hain, p95 hai, seconds nahi, users nahi, average nahi, p99 nahi. PhonePe ka naam in sawalon ka jawab nahi hai. File hai. Yeh checklist agle bottleneck page pe bhi kaam aayegi.

Aap result ko scenario se alag rakhte ho, tool se alag rakhte ho, aur company ke live graph se alag rakhte ho. Teen alag. Phir number bolo. Yahi chapter ka ant hai. Agle page pe dheema hissa dhundhne ka tareeka hai, phir bhi bina incident ke. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 5. Commands aur config

:::company
name: PhonePe
url: https://www.phonepe.com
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

Yeh table lesson assumption hai. PhonePe dashboard nahi. Seconds nahi hain, throughput invent nahi karte.

```json result-lesson.json
{
  "label": "lesson assumption",
  "requests": 1000,
  "errors": 10,
  "error_rate_percent": 1,
  "p95_ms": 450,
  "not_a_live_dashboard": true
}
```

Example output, CI mein nahi chalta:

```output
label lesson assumption
requests 1000
errors 10
error rate 1 percent
p95 450 ms
throughput not in file
not a live dashboard
tool not started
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
line: Ten of one thousand is 1 percent in the lesson file. | 10 of 1000 lesson file mein 1 percent hai.
line: p95 of 450 ms is not every payment. | p95 450 ms har payment nahi hai.
line: Throughput is not in the file because seconds are absent. | Seconds nahi hain, isliye throughput file mein nahi.
line: I do not call this a live dashboard. | Main ise live dashboard nahi kehta.
line: Samples are not users. | Samples users nahi hain.
line: I do not invent a missing key. | Main gayab key invent nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Columns.** Error rate bina total ke bekaar hai. 10 errors 100 requests pe 10 percent hote. 1000 pe 1 percent. File ne dono rakhe hain, requests aur errors, isliye 1 percent check ho sakta hai. PhonePe ka fraud rate aap nahi jaante aur yahan nahi likhte. 1 percent lesson math hai. Timeout ko error mein ginna hai ya alag column, file nahi kehti. Aap alag column invent nahi karte. Jo key nahi hai, uske baare mein not in file likhte ho.
- **2. Jo nahi hai.** Agar koi kahe 1000 requests 10 seconds mein, to 100 per second banega. File mein 10 seconds nahi hain. Woh sentence aapka nahi hai. PhonePe ka TPS aap invent karke interview mein mat bolo. Bolo throughput is not in the lesson file because seconds are absent. Yeh jawab kamzor nahi hai. Yeh SDET wala jawab hai. Jo nahi maapa, use chup nahi karte, use not in file kehte hain.
- **3. Kaise bolo.** Safe sentence: in the lesson file, 10 of 1000 requests are errors, which is 1 percent, and p95 is 450 ms. Throughput is not in the file. This is not a PhonePe dashboard. Itna bolo aur ruko. Slow mat jodo. Customers mat jodo. Trend mat jodo. 800 ms mat jodo. Yeh discipline result reading hai. Graph ki rangin line baad mein aayegi jab run ho.
- **4. Yaad.** Ek minute mein wahi safe sentence. 10 of 1000 is 1 percent. p95 is 450 ms in the lesson file. Throughput is not in the file. This is not a PhonePe dashboard. Users nahi, samples hain. 200 users doosri file hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## Practice Questions

1. 1 percent kaise bana?

:::answer
**Jawab:** 10 errors ko 1000 requests se baanta. Lesson math hai. PhonePe fraud rate nahi.

1. Total ke bina rate bekaar hai.
2. Limit file mein nahi.
3. Pass line nahi hai.
4. Dashboard live nahi hai.

**Edges:** Timeout ka column invent nahi karte.
:::

2. 450 ms ka kya matlab hai?

:::answer
**Jawab:** File kehti hai 95 percent samples 450 ms ke andar. Har payment nahi. PhonePe slow nahi.

1. Average key nahi hai.
2. p99 key nahi hai.
3. 800 ms doosri file hai.
4. Trend ke liye do runs chahiye.

**Edges:** Ek bhi run nahi hua.
:::

3. Throughput kyun nahi likhte?

:::answer
**Jawab:** Seconds file mein nahi hain. Invent mat karo. Likho not in file.

1. 100 per second aapka sentence nahi.
2. TPS guess nahi karte.
3. Yeh kamzor jawab nahi hai.
4. Jo nahi maapa use chhupate nahi.

**Edges:** 10 seconds file mein nahi.
:::

4. 1000 users kyun nahi hain?

:::answer
**Jawab:** Woh samples hain. User count file mein nahi. Ek user kai samples bhej sakta hai.

1. 200 users doosri file hai.
2. Customers nahi hain.
3. Source result file hai.
4. Do numbers bina do sources ke kaato.

**Edges:** PhonePe customers claim nahi.
:::

5. Safe sentence kya hai?

:::answer
**Jawab:** 10 of 1000 is 1 percent, p95 450 ms, throughput not in file, not a PhonePe dashboard.

1. Slow mat jodo.
2. Trend mat jodo.
3. Phir ruko.
4. Hypothetical alag rakho.

**Edges:** 20 percent is file mein nahi.
:::

6. Gayab key ka kya karte ho?

:::answer
**Jawab:** not in file likhte ho. Average, p99, seconds, users gayab hain.

1. Checklist chaar sawal hai.
2. Company naam jawab nahi hai.
3. Tool ne table nahi banayi.
4. Json aapne likhi.

**Edges:** Dashboard naam mat likho.
:::

## Assignment

Nayi json: requests 100, errors 0, error rate 0, p95 not measured, seconds absent, label lesson assumption, not a live dashboard. Purani file mein seconds mat jodo. PhonePe transaction id mat likho. Throughput not in file example output mein likho.

## Q&A

:::qa
Error rate kaise padhte ho?
---
Fails ko total se baanto. 10 of 1000 is 1 percent. Yeh lesson math hai.

PhonePe fraud rate nahi. Limit file mein nahi, isliye theek ya kharab mat kaho.
:::

:::qa
p95 450 ms kya kehta hai?
---
95 percent samples is imaginary table mein 450 ms ke andar khatam hue. Har payment nahi.

Average aur p99 file mein nahi. 800 ms doosri file hai. Trend nahi.
:::

:::qa
Throughput kyun gayab hai?
---
Throughput ko seconds chahiye. Seconds key nahi hai. Invent mat karo.

not in file likho. PhonePe TPS guess nahi karte.
:::

:::qa
1000 customers kyun nahi?
---
Woh samples hain. User count is file mein nahi. Scenario ke 200 alag source hain.

Har number ka file naam likho. PhonePe customers claim nahi.
:::

:::qa
Safe sentence kya rokta hai?
---
Woh slow, customers, trend, aur 800 ms ko rokta hai. Sirf file ke numbers rehte hain.

20 percent hypothetical hai. Use file se alag rakho. Down mat kaho.
:::

:::qa
Tool ne yeh table banayi?
---
Nahi. Aapne json likhi. JMeter aur k6 start nahi hue.

not a live dashboard true hai. Dashboard ka naam mat likho.
:::

