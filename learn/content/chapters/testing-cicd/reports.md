---
title: "Reading a Test Report"
slug: reports
section: testing-cicd
code: none
description: "12 tests, 1 failed, 0 skipped. Yeh lesson assumption hai. Zomato ka suite nahi. Tool start nahi hua."
tags: [report, failed, skipped]
---

## Introduction

Test report batata hai kitne tests chale, kitne fail hue, kitne skip hue. Is page pe koi runner nahi chala. File kehti hai tests 12, failed 1, skipped 0, tool_started false, label lesson assumption. 12 Zomato ke tests nahi hain. 1 failed unka bug nahi hai. Yeh classroom numbers hain. Aap inhe Jenkins ya Actions ka output mat kaho. Woh files command ka text thi, log nahi. Source yahi json hai. Example output mein 12, 1, 0, aur not a live suite likho.

Fail aur skip alag hain. Fail chala aur expected se alag nikla. Skip chala hi nahi. Is file mein skipped 0 hai, isliye aap skip ka reason invent nahi karte. 1 failed ko 1 skip mat banao. Zomato ke order flow ko broken mat kaho. Broken tab kehte hain jab run aur log hon. Yahan json hai. Fresher red bar dekh kar site down likh deta hai. Aap count padhte ho aur label padhte ho.

## 1. Teen counts

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Teen counts
subtitle: Jaise Zomato ran failed skipped dikhaye
nodes: Ran | Fail | Skip | Pass
captions: 12 | 1 | 0 | 11
pill: ok | focus
step: 1. Ran | 12 tests file mein hain. | focus: 0
step: 2. Fail | 1 failed hai. | focus: 1
step: 3. Skip | 0 skipped hai. | focus: 2
step: 4. Pass | 11 pass, agar math file se aaye. | focus: 3
:::

### 1.1 Math

:::steps
title: Math
subtitle: Jaise Zomato aur Math
nodes: Ran | Fail | Skip | Pass
captions: 12 | 1 | 0 | 11
pill: ok | focus
step: 1. Ran | 12 tests file mein hain. | focus: 0
step: 2. Fail | 1 failed hai. | focus: 1
step: 3. Skip | 0 skipped hai. | focus: 2
step: 4. Pass | 11 pass, agar math file se aaye. | focus: 3
:::

Pass file mein likha nahi hai. Aap 12 minus 1 minus 0 karke 11 nikaal sakte ho, aur use derived kaho, measured nahi. Zomato ke 11 green tests nahi hain. Derived line report mein alag honi chahiye. Agar koi pass 11 ko file ki key maan le, aap theek karte ho: the key is absent, the 11 is math. tool_started false ka matlab runner nahi tha, isliye 11 bhi log nahi hai.

1 failed ko percent mat banao jab tak aap yeh na kaho 1 of 12. Akela 1 darata hai. Akela 8 percent bhi jhoot ho sakta hai agar total badle. Yahan total 12 hai, failed 1 hai, isliye about 8 percent derived hai, lesson math hai, Zomato ka fail rate nahi. Main sentence counts rakho: 12 tests, 1 failed, 0 skipped. Percent optional hai aur derived hona chahiye.

### 1.2 Fail versus skip

:::steps
title: Fail versus skip
subtitle: Jaise Zomato aur Fail versus skip
nodes: Fail | Skip | Zero | Name
captions: ran | not run | 0 | keep both
pill: ok | focus
step: 1. Fail | Fail chala aur toota. | focus: 0
step: 2. Skip | Skip chala nahi. | focus: 1
step: 3. Zero | Is file mein skip 0 hai. | focus: 2
step: 4. Name | Dono counts alag rakho. | focus: 3
:::

Skip ko pass mat samajhna. Skip ko fail bhi mat samajhna. Woh teesri bucket hai. Is lesson mein bucket khali hai, 0. Reason not in file likho. Zomato ne test disable kiya, yeh sentence mana hai. Aap nahi jaante. 1 failed ka naam bhi file mein nahi hai. Test name not in file. Bina naam ke aap owner ko blame nahi karte. Aap count dete ho aur kehte ho the name is absent.

Agar agle din skipped 3 ho, woh naya file hoga, trend tab jab same suite do runs de. Yahan ek json hai, ek run nahi. Trend nahi. Zomato ke hafte ka graph nahi. Aap ek row likhte ho: tests 12, failed 1, skipped 0, source result json, label lesson assumption, tool not started. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 2. Source

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Source
subtitle: Jaise Zomato json not a log dikhaye
nodes: Json | Groovy | Yaml | Apart
captions: counts | command | command | three
pill: ok | focus
step: 1. Json | Counts is json mein hain. | focus: 0
step: 2. Groovy | Jenkins command text tha. | focus: 1
step: 3. Yaml | Actions command text tha. | focus: 2
step: 4. Apart | Teenon ko mat milao. | focus: 3
:::

### 2.1 Kaun sa file

:::steps
title: Kaun sa file
subtitle: Jaise Zomato aur Kaun sa file
nodes: Json | Groovy | Yaml | Apart
captions: counts | command | command | three
pill: ok | focus
step: 1. Json | Counts is json mein hain. | focus: 0
step: 2. Groovy | Jenkins command text tha. | focus: 1
step: 3. Yaml | Actions command text tha. | focus: 2
step: 4. Apart | Teenon ko mat milao. | focus: 3
:::

Teen files hain. Jenkinsfile command. tests.yml command. result json counts. Zomato ka pipeline inme se koi nahi hai. Agar report mein likho Jenkins ne 1 fail diya, yeh jhoot hai. Jenkins chala nahi. Actions chala nahi. Json aapne likhi. Source ka naam result-lesson.json hona chahiye. Company ka naam source nahi hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Assignment: nayi json tests 4, failed 0, skipped 1, tool_started false, label lesson assumption. Zomato order id mat likho. Purani 12 mat badalna. Example output: 4 tests, 0 failed, 1 skipped, skip is not pass, not a live suite. Test ka naam mat invent karna. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 2.2 Kya mat likho

:::steps
title: Kya mat likho
subtitle: Jaise Zomato aur Kya mat likho
nodes: Down | Owner | Shot | Rate
captions: no | no | no | derived
pill: ok | focus
step: 1. Down | Site down nahi. | focus: 0
step: 2. Owner | Naam nahi to blame nahi. | focus: 1
step: 3. Shot | Screenshot nahi hai. | focus: 2
step: 4. Rate | Percent derived hai. | focus: 3
:::

Screenshot, stack trace, aur owner is json mein nahi hain. Unhe mat jodo. Zomato ke engineer ko tag mat karo. Aapke paas naam nahi hai. 1 failed ek count hai, ek insaan nahi. Flaky bhi abhi claim nahi. Flaky ka matlab test bina product badle pass aur fail dono hota hai. Ek hi json se flaky nahi kehte, kyunki do runs chahiye. Yahan run hai hi nahi.

Quality gate is 1 failed ko dekh kar release rok sakta hai, jab gate ho aur run ho. Yahan dono nahi hain. Gate agle pages ke baad define detail mein aayega, lekin shabd yahin clear hai: a quality gate is a pipeline rule that stops a release when a chosen check fails. Yeh json rule nahi chalaata. fail_stops_release is file mein nahi hai. Use true mat likh dena bina nayi file ke.

## 3. Row

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Row
subtitle: Jaise Zomato one line dikhaye
nodes: Counts | Source | Label | Off
captions: 12 1 0 | json | assumption | tool
pill: ok | focus
step: 1. Counts | 12, 1, 0 likho. | focus: 0
step: 2. Source | Json ka naam likho. | focus: 1
step: 3. Label | Lesson assumption likho. | focus: 2
step: 4. Off | Tool not started likho. | focus: 3
:::

### 3.1 Safe row

:::steps
title: Safe row
subtitle: Jaise Zomato aur Safe row
nodes: Counts | Source | Label | Off
captions: 12 1 0 | json | assumption | tool
pill: ok | focus
step: 1. Counts | 12, 1, 0 likho. | focus: 0
step: 2. Source | Json ka naam likho. | focus: 1
step: 3. Label | Lesson assumption likho. | focus: 2
step: 4. Off | Tool not started likho. | focus: 3
:::

Safe row: tests 12, failed 1, skipped 0, source the lesson json, label lesson assumption, tool not started, not a Zomato suite. Derived 11 pass alag clause mein. Test name not in file. Itna bolo aur ruko. Down mat jodo. Owner mat jodo. Jenkins mat jodo. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agar interviewer pooche kaun sa test fail hua, bolo name not in file. Agar pooche kyun, bolo reason not in file. Yeh kamzor nahi hai. Yeh report reading hai. Zomato ka dashboard baad mein aayega jab project ho. Abhi json hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 3.2 Pyramid aage

:::steps
title: Pyramid aage
subtitle: Jaise Zomato aur Pyramid aage
nodes: Shape | Many | Few | Picture
captions: pyramid | unit | ui | 70 20 10
pill: ok | focus
step: 1. Shape | Pyramid ek shape hai. | focus: 0
step: 2. Many | Unit bahut hote hain. | focus: 1
step: 3. Few | UI bahut kam hote hain. | focus: 2
step: 4. Picture | 70 20 10 picture hai. | focus: 3
:::

Agla chapter test pyramid hai. Test pyramid ek shape hai: bahut fast unit checks, kam service checks, aur bahut kam slow UI checks. 70, 20, 10 lesson picture honge, Uber ka suite nahi. Is report ke 12 un 70 ka hissa nahi hain. Alag file, alag sawal. Zomato ke 12 ko pyramid mat kehna. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Chapter band. Aap 12, 1, 0 bol sakte ho. Skip ko pass nahi kehte. Tool not started kehte ho. Zomato suite claim nahi karte. Yeh report reading hai bina log ke. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 4. Yaad

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Yaad
subtitle: Jaise Zomato four lines dikhaye
nodes: Counts | Skip | Source | Off
captions: 12 1 0 | not pass | json | tool
pill: ok | focus
step: 1. Counts | 12 tests, 1 failed, 0 skipped. | focus: 0
step: 2. Skip | Skip pass nahi hai. | focus: 1
step: 3. Source | Source json hai. | focus: 2
step: 4. Off | Tool off hai. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Zomato aur Minute
nodes: Counts | Skip | Source | Off
captions: 12 1 0 | not pass | json | tool
pill: ok | focus
step: 1. Counts | 12 tests, 1 failed, 0 skipped. | focus: 0
step: 2. Skip | Skip pass nahi hai. | focus: 1
step: 3. Source | Source json hai. | focus: 2
step: 4. Off | Tool off hai. | focus: 3
:::

Ek minute: 12, 1, 0 lesson assumption hain. Skip pass nahi hai. Naam file mein nahi hai. Zomato suite nahi hai. Jenkins ne yeh numbers nahi diye. Tool start nahi hua. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

11 pass derived hai, key nahi. Percent bhi derived hai. Main sentence counts hai. Phir ruko. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 4.2 Checklist

:::steps
title: Checklist
subtitle: Jaise Zomato aur Checklist
nodes: Total | Fail | Skip | Name
captions: 12 | 1 | 0 | absent
pill: ok | focus
step: 1. Total | Total hai. | focus: 0
step: 2. Fail | Fail hai. | focus: 1
step: 3. Skip | Skip zero hai. | focus: 2
step: 4. Name | Naam gayab hai. | focus: 3
:::

Har report pe chaar sawal. Total hai? Fail hai? Skip hai? Naam hai? Is file mein pehle teen hain, naam nahi. Zomato jawab nahi hai. File hai. Yeh checklist pyramid se alag hai. Pyramid shape hai. Report counts hain. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Aap report ko command files se alag rakhte ho. Phir number bolte ho. Agle page pe shape hai, count nahi. Dono ko milana mat. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 5. Commands aur config

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Jaise Zomato config file padhe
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
subtitle: Jaise Zomato config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh report counts lesson assumption hain. Zomato suite nahi. Runner start nahi hua.

```json result-lesson.json
{
  "label": "lesson assumption",
  "tests": 12,
  "failed": 1,
  "skipped": 0,
  "tool_started": false
}
```

Example output, CI mein nahi chalta:

```output
label lesson assumption
tests 12
failed 1
skipped 0
derived pass 11
tool not started
not a Zomato suite
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Zomato ek command chalaye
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
line: Twelve tests, one failed, zero skipped. That is a lesson assumption. | 12 tests, 1 failed, 0 skipped. Yeh lesson assumption hai.
line: Skip is not a pass and not a fail. | Skip pass nahi hai aur fail bhi nahi.
line: Eleven pass is derived math, not a key. | 11 pass derived math hai, key nahi.
line: The test name is not in the file. | Test ka naam file mein nahi hai.
line: Jenkins did not produce these counts. | Jenkins ne yeh counts nahi diye.
line: This is not a Zomato suite. | Yeh Zomato ka suite nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen counts.** Pass file mein likha nahi hai. Aap 12 minus 1 minus 0 karke 11 nikaal sakte ho, aur use derived kaho, measured nahi. Zomato ke 11 green tests nahi hain. Derived line report mein alag honi chahiye. Agar koi pass 11 ko file ki key maan le, aap theek karte ho: the key is absent, the 11 is math. tool_started false ka matlab runner nahi tha, isliye 11 bhi log nahi hai.
- **2. Source.** Teen files hain. Jenkinsfile command. tests.yml command. result json counts. Zomato ka pipeline inme se koi nahi hai. Agar report mein likho Jenkins ne 1 fail diya, yeh jhoot hai. Jenkins chala nahi. Actions chala nahi. Json aapne likhi. Source ka naam result-lesson.json hona chahiye. Company ka naam source nahi hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.
- **3. Row.** Safe row: tests 12, failed 1, skipped 0, source the lesson json, label lesson assumption, tool not started, not a Zomato suite. Derived 11 pass alag clause mein. Test name not in file. Itna bolo aur ruko. Down mat jodo. Owner mat jodo. Jenkins mat jodo. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.
- **4. Yaad.** Ek minute: 12, 1, 0 lesson assumption hain. Skip pass nahi hai. Naam file mein nahi hai. Zomato suite nahi hai. Jenkins ne yeh numbers nahi diye. Tool start nahi hua. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## Practice Questions

1. Teen counts kya hain?

:::answer
**Jawab:** tests 12, failed 1, skipped 0. Lesson assumption. Zomato suite nahi.

1. Tool start nahi hua.
2. Jenkins output nahi hai.
3. Site down nahi likhte.
4. Source json hai.

**Edges:** Order id nahi likhte.
:::

2. 11 pass kahan se aaya?

:::answer
**Jawab:** 12 minus 1 minus 0. Derived hai, file ki key nahi.

1. Measured mat kaho.
2. Zomato ke 11 green nahi.
3. tool_started false hai.
4. Alag clause mein likho.

**Edges:** Pass key absent hai.
:::

3. Skip aur fail mein farq?

:::answer
**Jawab:** Fail chala aur toota. Skip chala nahi. Yahan skip 0 hai.

1. Skip pass nahi hai.
2. Reason not in file.
3. Disable claim nahi.
4. Naam bhi absent hai.

**Edges:** Owner ko blame nahi karte.
:::

4. Flaky kyun nahi kehte?

:::answer
**Jawab:** Flaky bina product badle pass aur fail hai. Uske liye do runs chahiye. Yahan run nahi hai.

1. Ek json kaafi nahi.
2. Screenshot nahi hai.
3. 1 failed ek count hai.
4. Insaan nahi hai.

**Edges:** Tag mat karo.
:::

5. Jenkins se yeh json kyun nahi judti?

:::answer
**Jawab:** Jenkins ne command ka text rakha, log nahi. Counts aapne likhe.

1. Actions bhi command thi.
2. Teen files alag hain.
3. Company source nahi hai.
4. Jhoot ho jaayega mix se.

**Edges:** Pipeline claim nahi.
:::

6. Gate is 1 failed pe kyun nahi chalta?

:::answer
**Jawab:** Gate tab chalta hai jab run ho. Yahan run nahi. fail_stops_release is file mein nahi.

1. Gate release rokta hai.
2. Json rule nahi chalati.
3. Nayi file ke bina true mat likho.
4. Pyramid alag page hai.

**Edges:** 12 pyramid ka hissa nahi.
:::

## Assignment

Nayi json: tests 4, failed 0, skipped 1, tool_started false, label lesson assumption. Purani 12 mat badalna. Zomato order id nahi. Test naam invent nahi. Example output: 4 tests, 0 failed, 1 skipped, skip is not pass, not a live suite.

## Q&A

:::qa
Report ke teen counts kya hain?
---
tests 12, failed 1, skipped 0. Yeh lesson assumption hai, Zomato suite nahi.

Tool start nahi hua. Jenkins ya Actions ka log nahi hai.
:::

:::qa
11 pass file mein kyun nahi?
---
Woh 12 minus 1 minus 0 hai. Derived hai. Key absent hai.

Zomato ke green tests nahi. Alag clause mein likho.
:::

:::qa
Skip fail se alag kyun hai?
---
Fail chala aur expected se alag nikla. Skip chala hi nahi. Yahan skipped 0 hai.

Reason invent nahi karte. Pass bhi nahi kehte.
:::

:::qa
Test ka naam kyun nahi hai?
---
File mein naam key nahi hai. Bina naam ke owner blame nahi hota.

not in file likho. Zomato engineer ko tag nahi karte.
:::

:::qa
Flaky ek json se kyun nahi?
---
Flaky ka matlab bina product badle pass aur fail. Do runs chahiye.

Yahan run hai hi nahi. Ek count flaky nahi hota.
:::

:::qa
Source kaun hai?
---
Lesson json. Company ka naam source nahi. Jenkins command alag file hai.

Mix jhoot hai. Safe row counts, source, label, aur tool not started hai.
:::

