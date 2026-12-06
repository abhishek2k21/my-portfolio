---
title: "Load Scenarios"
slug: scenarios
section: performance-testing
code: none
description: "Smoke 5, average 50, peak 200, soak 30, spike 5 se 200. Sab lesson assumptions hain. IRCTC ki booking line nahi hai. Tool start nahi hota."
tags: [scenario, smoke, peak]
---

## Introduction

Scenario ek plan ka naam hai: kaun sa count, kitni der, kis sawal ke liye. Is chapter mein ek hi path hai, checkout nahi, booking classroom path. Counts yeh hain. Smoke 5 users, sirf yeh dekhne ke liye ki path jawab deta hai. Average 50, ordinary lesson load. Peak 200, lesson ka bada count. Soak 30, lamba idea. Spike 5 se 200, achanak jump. Inme se koi bhi IRCTC ki ticket line nahi hai. Tatkal ka real number aap nahi jaante aur likhte nahi. YAML kehti hai not_live_bookings true. Tool start nahi hota.

k6 wali 10 VU is list mein nahi hai. JMeter wali 20 bhi nahi. Unhe yahan mat ghusaana. Har file ka apna sawal hai. IRCTC ka naam is page pe story hai, proof nahi. Fresher 200 ko subah ki bheed samajh leta hai. Aap bolte ho 200 is a lesson assumption. Duration is YAML mein nahi hai, isliye aap minutes invent karke report mein mat likhna. Jab duration na ho, likho duration not set. Yeh bhi imaandari hai.

## 1. Paanch naam

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Paanch naam
subtitle: Jaise IRCTC smoke se spike dikhaye
nodes: Smoke | Average | Path | Label
captions: 5 | 50 | answers | assumption
pill: ok | focus
step: 1. Smoke | 5 users path check karte hain. | focus: 0
step: 2. Average | 50 ordinary lesson load hai. | focus: 1
step: 3. Path | Yeh live booking nahi hai. | focus: 2
step: 4. Label | Dono pe assumption hai. | focus: 3
:::

### 1.1 Chhote aur ordinary

:::steps
title: Chhote aur ordinary
subtitle: Jaise IRCTC aur Chhote aur ordinary
nodes: Smoke | Average | Path | Label
captions: 5 | 50 | answers | assumption
pill: ok | focus
step: 1. Smoke | 5 users path check karte hain. | focus: 0
step: 2. Average | 50 ordinary lesson load hai. | focus: 1
step: 3. Path | Yeh live booking nahi hai. | focus: 2
step: 4. Label | Dono pe assumption hai. | focus: 3
:::

Smoke ka kaam speed naapna nahi hai. Smoke yeh poochta hai ki path jawab deta hai ya nahi, chhote count pe. 5 users lesson choice hain. IRCTC ka login page aap claim nahi karte. Average 50 pichhle load chapter wala number hai, yahan bhi assumption. Use peak mat kehna. Ordinary ka matlab roz ka lesson plan hai, roz ki asli line nahi. Agar smoke pe hi error aaye, peak mat chalao. Yahan chalta kuch hai nahi, lekin rule yaad rakho. Pehle chhota, phir bada.

50 users ko 5 se compare kar sakte ho sirf is file ke andar, kyunki dono ek hi label aur ek hi path pe hain. IRCTC ke real din se compare nahi. k6 ke 10 se bhi nahi. Report mein likho source lesson-scenarios.yml. Bina source ke 50 kahin se bhi aa sakta hai. Reader ko source chahiye. Aap use dete ho.

### 1.2 Bada, lamba, achanak

:::steps
title: Bada, lamba, achanak
subtitle: Jaise IRCTC aur Bada, lamba, achanak
nodes: Peak | Soak | Spike | Off
captions: 200 | 30 | 5 to 200 | no tool
pill: ok | focus
step: 1. Peak | 200 lesson ka bada count hai. | focus: 0
step: 2. Soak | 30 lamba idea hai. | focus: 1
step: 3. Spike | 5 se 200 jump hai. | focus: 2
step: 4. Off | Tool start nahi hota. | focus: 3
:::

Peak 200 ko IRCTC ki subah mat kaho. Aapne measure nahi kiya. Soak 30 users ka idea hai, ghante ka run nahi. YAML mein minutes nahi hain. Spike from 5 to 200 achanak jump dikhane ke liye hai. Average is jump ko chhupa dega, isliye spike ka apna naam hai. Teeno numbers assumption hain. not_live_bookings true unhe booking proof banne se rokta hai. Agar koi true ko false kar de, aap wapas true karte ho.

Peak tab sochna jab smoke saaf ho. Yahan smoke chala nahi, isliye peak bhi nahi chalta. Yeh order hai, measurement nahi. IRCTC ka waitlist aapke 200 se nahi banta. Fresher spike ko bug ka proof maanta hai. Spike ek plan hai. Bug tab hota hai jab run fail ho. Run nahi hua. Aap plan dikhate ho, incident nahi.

## 2. Ek path

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Ek path
subtitle: Jaise IRCTC counts alag dikhaye
nodes: File | Path | Count | Flag
captions: yaml | classroom | named | true
pill: ok | focus
step: 1. File | Naam lesson scenarios hai. | focus: 0
step: 2. Path | Path classroom hai. | focus: 1
step: 3. Count | Har count ka naam hai. | focus: 2
step: 4. Flag | not live bookings true hai. | focus: 3
:::

### 2.1 Source

:::steps
title: Source
subtitle: Jaise IRCTC aur Source
nodes: File | Path | Count | Flag
captions: yaml | classroom | named | true
pill: ok | focus
step: 1. File | Naam lesson scenarios hai. | focus: 0
step: 2. Path | Path classroom hai. | focus: 1
step: 3. Count | Har count ka naam hai. | focus: 2
step: 4. Flag | not live bookings true hai. | focus: 3
:::

Ek path pe kai scenarios isliye hain taaki aap sawal badlo, system ka naam na badlo. IRCTC story ek hi rehti hai. Count badalta hai. Agar aap har count pe naya company naam likhoge, reader sochega paanch alag sites measure hui hain. Nahi hui. Ek file, paanch numbers, ek flag. Example output mein paanchon numbers aur flag dikhne chahiye. Duration not set bhi likhna, kyunki woh field gayab hai.

Assignment: yaml mein smoke_users 5 ko 3 mat karna purani file mein. Nayi file banao jismein search_smoke 3 ho, label lesson assumption, not_live_bookings true, aur duration not set ho. IRCTC PNR mat likhna. Tool mat chalao. Example output mein search smoke 3 aur not a booking line likho. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

### 2.2 Galat mix

:::steps
title: Galat mix
subtitle: Jaise IRCTC aur Galat mix
nodes: Ten | Twenty | City | Time
captions: k6 | jmeter | none | unset
pill: ok | focus
step: 1. Ten | 10 VU is list mein nahi. | focus: 0
step: 2. Twenty | 20 bhi nahi. | focus: 1
step: 3. City | Station naam nahi. | focus: 2
step: 4. Time | Minutes invent nahi. | focus: 3
:::

Teen mix galat hain. k6 ka 10, JMeter ka 20, aur is file ka 200 ek graph pe. Station ka naam, jaise koi shehar, taaki lage yeh live hai. Minutes jo YAML mein nahi. IRCTC ke against yeh teeno jhoot hain. Aap graph nahi banate. Aap list banate ho jismein har row ka source hai. Row mein sirf wahi number jo file mein hai. 5, 50, 200, 30, aur spike 5 se 200. Bas.

Spike ko peak se alag rakho. Peak steady bada count hai is lesson ki bhasha mein. Spike jump hai. Dono 200 chhoote hain, lekin sawal alag hai. IRCTC pe dono ho sakte hain. Aap unka schedule nahi likhte. Aap kehte ho same number, different question. 200 do baar isliye hai kyunki jump ka end aur peak ka level lesson mein barabar rakhe gaye, measure karke nahi.

## 3. Report line

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Report line
subtitle: Jaise IRCTC naam count source dikhaye
nodes: Name | Count | Source | Flag
captions: peak | 200 | file | not live
pill: ok | focus
step: 1. Name | Scenario ka naam likho. | focus: 0
step: 2. Count | Sirf file wala number. | focus: 1
step: 3. Source | File ka naam likho. | focus: 2
step: 4. Flag | Not live bookings likho. | focus: 3
:::

### 3.1 Kaise likho

:::steps
title: Kaise likho
subtitle: Jaise IRCTC aur Kaise likho
nodes: Name | Count | Source | Flag
captions: peak | 200 | file | not live
pill: ok | focus
step: 1. Name | Scenario ka naam likho. | focus: 0
step: 2. Count | Sirf file wala number. | focus: 1
step: 3. Source | File ka naam likho. | focus: 2
step: 4. Flag | Not live bookings likho. | focus: 3
:::

Ek report line aisi hoti hai: peak, 200, lesson-scenarios.yml, lesson assumption, not live bookings. IRCTC ka naam optional story hai, number ka source nahi. Agar line mein sirf IRCTC 200 ho, use kaato. Reader ko source chahiye. Duration not set alag line hai. Use khali mat chhodo, warna koi 60 minutes bhar dega. Khali field jhoot ko invite karti hai. Aap use bolte ho.

Paanch lines, paanch scenarios. Smoke 5. Average 50. Peak 200. Soak 30. Spike 5 to 200. Har line pe same source. IRCTC sirf title mein. Table ke andar company ko number mat banao. Yeh fresher ki report ko saaf rakhta hai. Jab asli run ho, tab source run id hogi. Abhi source file hai. Dono mein source hona zaroori hai. Bina source ke number gossip hai.

### 3.2 Aage results

:::steps
title: Aage results
subtitle: Jaise IRCTC aur Aage results
nodes: Table | Errors | p95 | No
captions: later | 10 | 450 | not yet
pill: ok | focus
step: 1. Table | Agle chapter mein table hai. | focus: 0
step: 2. Errors | 10 errors assumption honge. | focus: 1
step: 3. p95 | 450 ms assumption hoga. | focus: 2
step: 4. No | Woh is YAML ka result nahi. | focus: 3
:::

Agle chapter mein 1000 requests, 10 errors, p95 450 ms lesson assumption honge. Woh is scenario file ka output nahi hai. Use yahan mat chipkao. IRCTC ki speed 450 ms nahi hai is sentence mein. Woh PhonePe wali story ke chapter ka number hoga, phir bhi assumption. Aap pages ko alag rakhte ho. Scenario count hai. Result samples hai. Dono ko ek line mein milana tab jab ek hi run dono de. Woh run nahi hai.

Bottleneck uske baad aayega. Aap tab sochoge error, database, pool, ya lock. Koi IRCTC incident nahi likhoge. Abhi aap sirf paanch naam yaad rakhte ho aur flag yaad rakhte ho. Tool off hai. Duration set nahi hai. Yeh chapter yahin poora hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 4. Bolna

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Bolna
subtitle: Jaise IRCTC five names dikhaye
nodes: Five | Flag | Source | Off
captions: counts | true | file | tool
pill: ok | focus
step: 1. Five | Paanch counts hain. | focus: 0
step: 2. Flag | Live bookings nahi. | focus: 1
step: 3. Source | File ka naam source hai. | focus: 2
step: 4. Off | Tool off hai. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise IRCTC aur Minute
nodes: Five | Flag | Source | Off
captions: counts | true | file | tool
pill: ok | focus
step: 1. Five | Paanch counts hain. | focus: 0
step: 2. Flag | Live bookings nahi. | focus: 1
step: 3. Source | File ka naam source hai. | focus: 2
step: 4. Off | Tool off hai. | focus: 3
:::

Ek minute: smoke 5, average 50, peak 200, soak 30, spike 5 se 200. Sab lesson assumption hain. IRCTC ticket line nahi. Duration YAML mein nahi, isliye not set. Tool start nahi hota. Source file ka naam hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

Agar koi pooche subah kitni tickets biki, bolo is file mein tickets hain hi nahi. Users hain, aur woh bhi assumption. PNR nahi hai. Station nahi hai. Jawab paanch numbers aur ek flag hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise IRCTC aur Yaad
nodes: Order | Apart | Twice | Next
captions: smoke first | other files | 200 | results
pill: ok | focus
step: 1. Order | Pehle smoke, phir peak. | focus: 0
step: 2. Apart | 10 aur 20 yahan nahi. | focus: 1
step: 3. Twice | 200 do sawal hain. | focus: 2
step: 4. Next | Results alag page hai. | focus: 3
:::

Char lines. Smoke se pehle peak nahi. 10 aur 20 doosri files mein hain. 200 peak aur spike dono mein hai, sawal alag hai. Results ka 450 ms is page ka output nahi. IRCTC story hai. Flag true hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

Agla page table padhana sikhayega. Requests, errors, aur p95. Woh bhi assumption hoga. Use is YAML se mat jodna. Aap scenarios yahin band karte ho. Paanch naam kaafi hain. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 5. Commands aur config

:::company
name: IRCTC
url: https://www.irctc.co.in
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

Paanch counts lesson assumption hain. IRCTC booking nahi. Tool start nahi hota.

```yaml lesson-scenarios.yml
label: lesson assumption
smoke_users: 5
average_users: 50
peak_users: 200
soak_users: 30
spike_from: 5
spike_to: 200
not_live_bookings: true
```

Example output, CI mein nahi chalta:

```output
label lesson assumption
smoke 5
average 50
peak 200
soak 30
spike 5 to 200
duration not set
not live bookings
tool not started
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
line: Smoke is 5. Peak is 200. Both are lesson assumptions. | Smoke 5 hai. Peak 200 hai. Dono lesson assumption hain.
line: This is not an IRCTC ticket line. | Yeh IRCTC ki ticket line nahi hai.
line: Duration is not set. I do not invent minutes. | Duration set nahi hai. Main minutes invent nahi karta.
line: I do not mix these counts with the other tool cards. | Main in counts ko doosre tool cards se nahi milata.
line: Peak and spike can share 200 and still be different questions. | Peak aur spike 200 share kar sakte hain, sawal phir bhi alag hai.
line: Every row needs a file name as its source. | Har row ko source ke taur pe file ka naam chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Paanch naam.** Smoke ka kaam speed naapna nahi hai. Smoke yeh poochta hai ki path jawab deta hai ya nahi, chhote count pe. 5 users lesson choice hain. IRCTC ka login page aap claim nahi karte. Average 50 pichhle load chapter wala number hai, yahan bhi assumption. Use peak mat kehna. Ordinary ka matlab roz ka lesson plan hai, roz ki asli line nahi. Agar smoke pe hi error aaye, peak mat chalao. Yahan chalta kuch hai nahi, lekin rule yaad rakho. Pehle chhota, phir bada.
- **2. Ek path.** Ek path pe kai scenarios isliye hain taaki aap sawal badlo, system ka naam na badlo. IRCTC story ek hi rehti hai. Count badalta hai. Agar aap har count pe naya company naam likhoge, reader sochega paanch alag sites measure hui hain. Nahi hui. Ek file, paanch numbers, ek flag. Example output mein paanchon numbers aur flag dikhne chahiye. Duration not set bhi likhna, kyunki woh field gayab hai.
- **3. Report line.** Ek report line aisi hoti hai: peak, 200, lesson-scenarios.yml, lesson assumption, not live bookings. IRCTC ka naam optional story hai, number ka source nahi. Agar line mein sirf IRCTC 200 ho, use kaato. Reader ko source chahiye. Duration not set alag line hai. Use khali mat chhodo, warna koi 60 minutes bhar dega. Khali field jhoot ko invite karti hai. Aap use bolte ho.
- **4. Bolna.** Ek minute: smoke 5, average 50, peak 200, soak 30, spike 5 se 200. Sab lesson assumption hain. IRCTC ticket line nahi. Duration YAML mein nahi, isliye not set. Tool start nahi hota. Source file ka naam hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## Practice Questions

1. Paanch scenarios ke counts kya hain?

:::answer
**Jawab:** Smoke 5, average 50, peak 200, soak 30, spike 5 se 200. Sab assumption.

1. IRCTC ticket line nahi.
2. Duration set nahi hai.
3. Tool off hai.
4. Flag not live bookings true hai.

**Edges:** PNR nahi likhte.
:::

2. Smoke aur peak ka order kya hai?

:::answer
**Jawab:** Pehle smoke. Agar smoke pe error ho to peak nahi. Yahan koi run nahi hua.

1. 5 path check hai, speed nahi.
2. 200 morning crowd nahi.
3. Order measurement nahi hai.
4. Incident nahi likhte.

**Edges:** Waitlist 200 se nahi banti.
:::

3. 200 do baar kyun hai?

:::answer
**Jawab:** Peak steady bada count hai. Spike jump ka end hai. Lesson ne unhe barabar rakha, measure nahi kiya.

1. Sawal alag hai.
2. Schedule nahi likhte.
3. Average spike ko chhupata hai.
4. Flag true rehta hai.

**Edges:** Same number, different question.
:::

4. Duration blank kyun nahi chhodte?

:::answer
**Jawab:** Khali field mein koi 60 minutes bhar deta hai. Likho duration not set.

1. YAML mein minutes nahi hain.
2. Source file ka naam likho.
3. IRCTC 200 akela kaafi nahi.
4. Gossip bina source ke hai.

**Edges:** Minutes invent mat karna.
:::

5. 10 aur 20 is file mein kyun nahi?

:::answer
**Jawab:** Woh k6 aur JMeter ke cards hain. Alag sawal. Mix jhoot hai.

1. Ek graph pe mat lao.
2. Station naam mat jodo.
3. Paanch numbers kaafi hain.
4. Company number nahi hai.

**Edges:** Source har row pe likho.
:::

6. 450 ms is page pe kyun nahi?

:::answer
**Jawab:** Woh agle results chapter ka assumption hoga. Is YAML ka output nahi.

1. Scenario count hai.
2. Result samples hain.
3. Run dono nahi de raha.
4. Pages alag rakho.

**Edges:** IRCTC speed claim nahi.
:::

## Assignment

Nayi yaml: search_smoke 3, label lesson assumption, not_live_bookings true, duration not set. Purani smoke 5 mat badalna. IRCTC booking id mat likhna. Tool mat chalao. Example output: search smoke 3, not a booking line.

## Q&A

:::qa
Scenario kya hota hai?
---
Ek plan ka naam: kaun sa count, kis sawal ke liye. Smoke 5, average 50, peak 200, soak 30, spike 5 se 200.

Sab lesson assumption hain. IRCTC ki ticket line nahi. Tool start nahi hota.
:::

:::qa
Smoke peak se pehle kyun hai?
---
Smoke path jawab deta hai ya nahi, chhote count pe. Error pe bada count mat chalao.

Yahan koi run nahi hua. Order rule hai, measurement nahi. Incident nahi likhte.
:::

:::qa
200 do jagah kyun likha hai?
---
Peak steady bada count hai. Spike jump hai. Lesson ne number barabar rakha.

Measure nahi hua. Same number, different question. Schedule claim nahi.
:::

:::qa
Duration blank kyun nahi chhodte?
---
Koi 60 minutes bhar dega. Likho duration not set. YAML mein minutes nahi hain.

Source file ka naam hona chahiye. IRCTC 200 akela gossip hai.
:::

:::qa
Doosri files ke users yahan kyun nahi?
---
10 k6 ka hai. 20 JMeter ka hai. Mix ek jhoot graph hai.

Sirf 5, 50, 200, 30, aur spike 5 to 200. Station naam nahi.
:::

:::qa
Results ko is file se alag kyun rakhte ho?
---
Scenario count hai. Result samples hain. 450 ms is YAML ka output nahi.

Jab ek run dono de, tab jodo. Woh run nahi hai.
:::

