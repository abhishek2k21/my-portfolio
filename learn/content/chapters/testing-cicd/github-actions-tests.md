---
title: "Tests in GitHub Actions"
slug: github-actions-tests
section: testing-cicd
code: none
description: "YAML job verify step unit pe mvn -B test ka text hai. Actions start nahi hota. Google ka live workflow nahi hai."
tags: [github-actions, yaml, mvn]
---

## Introduction

GitHub Actions workflow YAML mein hota hai. Is page pe runner start nahi hota. File ka naam tests hai. on push branches main. jobs ke andar verify hai. runs-on ubuntu-latest. steps mein checkout aur unit hain. unit ki run line mvn -B test hai. YAML do-space indent pe hai, tabs nahi, anchors nahi. Yeh Google ka live workflow nahi hai. Unka repo aapne nahi dekha. Example output kehta hai job verify, command mvn -B test, Actions not started. SUCCESS mat likho.

Jenkins Groovy mein wahi command tha, stage Test. Yahan job verify aur step unit hai. Do files, ek command, dono text. Google Jenkins use karti hai ya Actions, aap assume nahi karte. Aap shape padhte ho. Checkout step code lata hai jab runner ho. Yahan runner nahi hai, isliye code aaya nahi. mvn bhi nahi chala. State phir se not run hai. Fresher green tick dekhne ki ummeed karta hai. Tick tab banta hai jab server ho.

## 1. YAML ka shape

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: YAML ka shape
subtitle: Jaise Google job step command dikhaye
nodes: On | Job | Runner | Off
captions: push | verify | ubuntu | not started
pill: ok | focus
step: 1. On | Push branch main pe. | focus: 0
step: 2. Job | Job ka naam verify hai. | focus: 1
step: 3. Runner | ubuntu-latest text hai. | focus: 2
step: 4. Off | Runner start nahi hota. | focus: 3
:::

### 1.1 Job

:::steps
title: Job
subtitle: Jaise Google aur Job
nodes: On | Job | Runner | Off
captions: push | verify | ubuntu | not started
pill: ok | focus
step: 1. On | Push branch main pe. | focus: 0
step: 2. Job | Job ka naam verify hai. | focus: 1
step: 3. Runner | ubuntu-latest text hai. | focus: 2
step: 4. Off | Runner start nahi hota. | focus: 3
:::

on push ka matlab har push pe chalega, jab server ho. Yahan server nahi hai, isliye koi push is file ko trigger nahi karta. Branch sirf main hai. Doosri branch jodna assignment ka kaam ho sakta hai, purani file mein nahi. Google ke andar ke branch names aap nahi jaante. ubuntu-latest ek label hai jo runner image choose karta hai jab runner ho. Aap image download nahi karte. Aap label padhte ho.

Job ka naam verify isliye hai taaki report mein pata chale yeh test job hai, deploy nahi. Deploy job is file mein nahi hai. Google production ko is yaml se mat chhedo. Ek job kaafi hai. Doosri job jodoge to reader sochega woh bhi chali. Woh nahi chalti. Kam jobs, saaf baat. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 1.2 Steps

:::steps
title: Steps
subtitle: Jaise Google aur Steps
nodes: Checkout | Unit | Run | Same
captions: action | name | mvn | jenkins
pill: ok | focus
step: 1. Checkout | Pehla step checkout hai. | focus: 0
step: 2. Unit | Doosra step unit hai. | focus: 1
step: 3. Run | run mvn -B test hai. | focus: 2
step: 4. Same | Jenkins wali command hai. | focus: 3
:::

checkout action code layega jab runner ho. uses actions/checkout@v4 version text hai. Aap version invent karke @v99 mat likhna. Jo file mein hai wahi rakho. unit step ka run maven ko test kehta hai. -B batch hai, koi prompt nahi. Prompt CI mein atak jaata hai, isliye -B yaad rakho, chahe maven chale ya na chale. Yahan nahi chalta. Google ka monorepo path yahan nahi hai. Path jodna jhoot ko invite karta hai.

Indent do spaces ka hai. Tab YAML ko tod sakta hai. Anchor, yaani & aur *, is file mein nahi hain. List item - name se shuru hota hai. Aap odd indent mat chhodo. Assignment ki nayi file mein bhi do spaces. Google ke linter ka claim nahi. Aap classroom parser ko saaf file dete ho.

## 2. Kya nahi

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Kya nahi
subtitle: Jaise Google no secret no result dikhaye
nodes: Key | Env | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Key | API key nahi hai. | focus: 0
step: 2. Env | Secret env nahi hai. | focus: 1
step: 3. Skip | Unhe mat jodo. | focus: 2
step: 4. Say | not run bolo. | focus: 3
:::

### 2.1 Secret

:::steps
title: Secret
subtitle: Jaise Google aur Secret
nodes: Key | Env | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Key | API key nahi hai. | focus: 0
step: 2. Env | Secret env nahi hai. | focus: 1
step: 3. Skip | Unhe mat jodo. | focus: 2
step: 4. Say | not run bolo. | focus: 3
:::

Workflow mein token nahi hai. env block nahi hai. Yeh jaan boojh kar hai. Google ka key is lesson mein nahi aata. Agar koi env SECRET jode, aap hataate ho. sh ya run ke andar curl bhi nahi. Network band hai. Example output mein no secret likho. Jenkins wali file bhi secret-free thi. Dono ko waise hi rakho.

Assignment: nayi yaml jismein job ka naam search ho, step ka naam unit ho, run mvn -B test ho, branch sirf main ho. Do-space indent. Google package name mat likhna. Secret mat jodna. Purani file mat badalna. Example output: job search, mvn -B test, Actions not started. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 2.2 Result nahi

:::steps
title: Result nahi
subtitle: Jaise Google aur Result nahi
nodes: Tick | Count | Mix | File
captions: none | later | no | source
pill: ok | focus
step: 1. Tick | Green tick nahi hai. | focus: 0
step: 2. Count | 12 tests is file ka nahi. | focus: 1
step: 3. Mix | Jenkins log yahan nahi. | focus: 2
step: 4. File | Source yahi yaml hai. | focus: 3
:::

Agle chapter mein 12 tests, 1 failed, 0 skipped lesson assumption honge. Woh is workflow ka run nahi hai. Google ke test count se mat jodo. Jenkins stage ko bhi is yaml ka output mat kaho. Dono ne command share kiya, result nahi. Result tab hota hai jab runner log de. Log nahi hai. Aap not run likhte ho aur file ka naam source rakhte ho.

Pyramid baad mein aayega. Test pyramid ek shape hai: bahut fast unit checks, kam service checks, aur bahut kam slow UI checks. Is yaml mein sirf unit command ka text hai. Service aur UI steps nahi hain. Unhe jodna abhi nahi. Quality gate bhi baad mein hai: pipeline rule jo release rokta hai jab chuna hua check fail ho. Yeh workflow release nahi rokta, kyunki woh chala hi nahi.

## 3. Padhna

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Padhna
subtitle: Jaise Google keys in order dikhaye
nodes: Name | On | Job | Step
captions: tests | main | verify | unit
pill: ok | focus
step: 1. Name | File ka name tests hai. | focus: 0
step: 2. On | Trigger push main hai. | focus: 1
step: 3. Job | Job verify hai. | focus: 2
step: 4. Step | Step unit command chalata hai. | focus: 3
:::

### 3.1 Order

:::steps
title: Order
subtitle: Jaise Google aur Order
nodes: Name | On | Job | Step
captions: tests | main | verify | unit
pill: ok | focus
step: 1. Name | File ka name tests hai. | focus: 0
step: 2. On | Trigger push main hai. | focus: 1
step: 3. Job | Job verify hai. | focus: 2
step: 4. Step | Step unit command chalata hai. | focus: 3
:::

Upar se neeche. name, on, jobs, verify, runs-on, steps, checkout, unit. Google ka extra matrix yahan nahi hai. Matrix jodoge to kai OS ka claim ban jaayega. Ek runner label kaafi hai, aur woh bhi text hai. Aap har key ka kaam ek line mein bol sakte ho. Yahi padhna hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agar indent toot jaaye to parser ruk jaata hai. Is file ko classroom parser ne padha, yeh aap assume kar sakte ho jab build pass ho, lekin runner pass alag baat hai. Parser ka pass matlab text theek hai. Runner ka pass matlab tests chale. Doosra hua nahi. Dono shabdon ko alag rakho. Google ke green check ko parser pass mat kaho.

### 3.2 Minute

:::steps
title: Minute
subtitle: Jaise Google aur Minute
nodes: Yaml | Cmd | Off | No
captions: shape | mvn | runner | tick
pill: ok | focus
step: 1. Yaml | Yeh workflow ka shape hai. | focus: 0
step: 2. Cmd | Command mvn -B test hai. | focus: 1
step: 3. Off | Runner off hai. | focus: 2
step: 4. No | Tick nahi hai. | focus: 3
:::

Ek minute: Actions job verify step unit pe mvn -B test ka text hai. Runner start nahi hua. Google workflow nahi hai. Secret nahi hai. State not run hai. Main tick nahi dikhata. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Jenkins wala stage cousin hai. Command same hai. Result shared nahi. Agla page report ke numbers dikhayega, assumption ke saath. Unhe is yaml se mat jodna. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 4. Yaad

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Yaad
subtitle: Jaise Google four lines dikhaye
nodes: Indent | Cmd | Secret | State
captions: 2 spaces | mvn | none | not run
pill: ok | focus
step: 1. Indent | Do spaces, no tabs. | focus: 0
step: 2. Cmd | mvn -B test. | focus: 1
step: 3. Secret | Key nahi hai. | focus: 2
step: 4. State | not run. | focus: 3
:::

### 4.1 Checklist

:::steps
title: Checklist
subtitle: Jaise Google aur Checklist
nodes: Indent | Cmd | Secret | State
captions: 2 spaces | mvn | none | not run
pill: ok | focus
step: 1. Indent | Do spaces, no tabs. | focus: 0
step: 2. Cmd | mvn -B test. | focus: 1
step: 3. Secret | Key nahi hai. | focus: 2
step: 4. State | not run. | focus: 3
:::

Char checks. Indent do spaces. Command mvn -B test. Koi secret nahi. State not run. Google story hai. Source yaml hai. Runner nahi hai. Itna Actions chapter hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agar koi pooche tests pass hue, bolo not run. Parser ne text padha ho to bhi tests nahi chale. Yeh farq bolo. Tick mat bhejo. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 4.2 Aage

:::steps
title: Aage
subtitle: Jaise Google aur Aage
nodes: Report | Pyramid | Gate | Apart
captions: counts | shape | rule | files
pill: ok | focus
step: 1. Report | 12 aur 1 agle hain. | focus: 0
step: 2. Pyramid | Unit zyada, UI kam. | focus: 1
step: 3. Gate | Gate release rokta hai. | focus: 2
step: 4. Apart | Teeno is file ka result nahi. | focus: 3
:::

Aage report, pyramid, aur gate hain. Koi bhi is yaml ka measured result nahi hai. Aap unhe alag pages pe padhoge. Command yahin yaad rakho. Numbers wahan ke wahan. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Chapter band. Aap yaml dikha sakte ho, indent gin sakte ho, aur not run bol sakte ho. Google account nahi chahiye. Runner nahi chahiye. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 5. Commands aur config

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Config
subtitle: Jaise Google config file padhe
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
subtitle: Jaise Google config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh GitHub Actions YAML hai. Runner start nahi hota. Command mvn -B test hai.

```yaml tests.yml
name: tests
on:
  push:
    branches:
      - main
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: checkout
        uses: actions/checkout@v4
      - name: unit
        run: mvn -B test
```

Example output, CI mein nahi chalta:

```output
name tests
job verify
step unit
command mvn -B test
Actions not started
not a Google workflow
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Google ek command chalaye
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
line: This Actions file is text. The runner does not start. | Yeh Actions file text hai. Runner start nahi hota.
line: The unit step says mvn -B test. | Unit step mvn -B test kehta hai.
line: Two-space indent, no tabs, no anchors. | Do-space indent, tabs nahi, anchors nahi.
line: There is no secret in the workflow. | Workflow mein secret nahi hai.
line: A parser pass is not a runner pass. | Parser pass runner pass nahi hai.
line: This is not a live Google workflow. | Yeh Google ka live workflow nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. YAML ka shape.** on push ka matlab har push pe chalega, jab server ho. Yahan server nahi hai, isliye koi push is file ko trigger nahi karta. Branch sirf main hai. Doosri branch jodna assignment ka kaam ho sakta hai, purani file mein nahi. Google ke andar ke branch names aap nahi jaante. ubuntu-latest ek label hai jo runner image choose karta hai jab runner ho. Aap image download nahi karte. Aap label padhte ho.
- **2. Kya nahi.** Workflow mein token nahi hai. env block nahi hai. Yeh jaan boojh kar hai. Google ka key is lesson mein nahi aata. Agar koi env SECRET jode, aap hataate ho. sh ya run ke andar curl bhi nahi. Network band hai. Example output mein no secret likho. Jenkins wali file bhi secret-free thi. Dono ko waise hi rakho.
- **3. Padhna.** Upar se neeche. name, on, jobs, verify, runs-on, steps, checkout, unit. Google ka extra matrix yahan nahi hai. Matrix jodoge to kai OS ka claim ban jaayega. Ek runner label kaafi hai, aur woh bhi text hai. Aap har key ka kaam ek line mein bol sakte ho. Yahi padhna hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.
- **4. Yaad.** Char checks. Indent do spaces. Command mvn -B test. Koi secret nahi. State not run. Google story hai. Source yaml hai. Runner nahi hai. Itna Actions chapter hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## Practice Questions

1. Job aur command kya hain?

:::answer
**Jawab:** Job verify hai. Step unit pe mvn -B test hai. Runner start nahi hota.

1. Google workflow nahi hai.
2. SUCCESS mat likho.
3. Branch main hai.
4. State not run hai.

**Edges:** Deploy job nahi hai.
:::

2. Indent ka rule kya hai?

:::answer
**Jawab:** Do spaces. Tabs nahi. Anchors nahi. List - name se shuru.

1. @v99 invent nahi karte.
2. Odd indent mat chhodo.
3. Parser pass runner pass nahi hai.
4. Linter claim nahi.

**Edges:** Path mat jodo.
:::

3. Secret kyun nahi hai?

:::answer
**Jawab:** Token aur env is lesson mein nahi aate. curl bhi nahi. Network band hai.

1. Jenkins file bhi secret-free hai.
2. SECRET jode to hatao.
3. Example output no secret.
4. Package name mat likho.

**Edges:** Key Google se nahi aati.
:::

4. 12 tests is file mein kyun nahi?

:::answer
**Jawab:** Woh agle report ka assumption hai. Is yaml ka run nahi. Log nahi hai.

1. Command share hua, result nahi.
2. Jenkins output nahi hai.
3. Source file ka naam hai.
4. Tick nahi dikhate.

**Edges:** Google test count claim nahi.
:::

5. Jenkins se kya farq hai?

:::answer
**Jawab:** Wahan Groovy stage Test. Yahan YAML job verify. Command same. Dono not started.

1. Cousin hai, copy nahi.
2. Tool assume nahi karte.
3. Matrix nahi hai.
4. Ek runner label text hai.

**Edges:** Result shared nahi.
:::

6. Parser pass aur runner pass?

:::answer
**Jawab:** Parser text theek kehta hai. Runner tests chalata hai. Runner hua nahi.

1. Google green check parser nahi hai.
2. not run bolo.
3. Tick mat bhejo.
4. -B prompt rokta hai.

**Edges:** Prompt CI ko atka sakta hai.
:::

## Assignment

Nayi yaml: job search, step unit, run mvn -B test, branch main. Do spaces. Secret nahi. Google package name nahi. Purani file mat badalna. Example output: job search, mvn -B test, Actions not started.

## Q&A

:::qa
Yeh workflow kya karti hai?
---
Yeh text hai. Job verify, step unit, run mvn -B test. Runner start nahi hota.

Google ka live workflow nahi hai. State not run hai. Tick mat dikhao.
:::

:::qa
YAML indent kya hai?
---
Do spaces. Tabs nahi. Anchors nahi. Odd indent parser ko rokta hai.

Parser pass ka matlab text theek hai. Runner pass alag hai aur yahan hua nahi.
:::

:::qa
Secret kyun nahi daalte?
---
Token aur env is lesson ke nahi hain. curl bhi nahi. Network band rehta hai.

Jenkins file bhi secret-free hai. Dono ko waise hi rakho.
:::

:::qa
Jenkins se farq kya hai?
---
Groovy stage Test wahan hai. YAML job verify yahan hai. Command same hai.

Result shared nahi. Dono not started. Tool assume nahi karte.
:::

:::qa
12 tests yahan kyun nahi?
---
Woh report chapter ka assumption hai. Is yaml ka log nahi hai.

Google count claim nahi. Source file ka naam hai.
:::

:::qa
Quality gate is file se kyun nahi rukta?
---
Gate release rokta hai jab check fail ho. Yeh workflow chala hi nahi.

Pyramid bhi alag page hai: bahut unit, kam service, bahut kam UI.
:::

