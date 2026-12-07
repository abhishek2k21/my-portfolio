---
title: "GitHub Actions"
slug: github-actions
section: cicd
code: none
description: "Workflow YAML mein job runner pe chalti hai, aur steps checkout, JDK, aur test hain."
tags: [github-actions, yaml, ci, runner]
---

## Introduction

GitHub Actions mein workflow ek YAML file hoti hai jo repo ke .github/workflows folder mein rehti hai. Trigger batata hai kab chale, job batati hai kya group of steps hai, aur runner woh machine hai jo steps chalati hai. Runner ko Jenkins agent jaisa socho: controller jaisa schedule GitHub karta hai, kaam runner pe hota hai. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Is chapter ki file push aur pull_request dono pe main branch ke liye chalti hai. Permissions contents read tak simti hain. Steps checkout, JDK 21, aur ek echo test hain. Echo placeholder hai. Yeh site Actions start nahi karti. Syntax [workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) aur intro [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) pe hai. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

## 1. Workflow, job, step

### 1.1 Three names

Workflow file ka name order-service-ci hai. Uske andar ek hi job build hai. Job ke steps list hain. Yeh teen layers mix mat karo. Jenkins mein pipeline, stage, aur step the. Yahan workflow, job, aur step hain. Naam alag hain, idea paas hai. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Ek job ek runner pe chalti hai. Doosri job parallel ho sakti hai, lekin is sample mein ek hi hai taaki list seedhi dikhe. Step ya to uses se ek action bulata hai, ya run se ek command. Sample mein dono tarah ke steps hain. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

### 1.2 The runner

runs-on ubuntu-latest GitHub-hosted runner maangta hai. Yeh aapka laptop nahi hai. Jo command yahan chalegi woh us fresh machine pe chalegi, aapke installed tools pe nahi. Isliye JDK step alag se hai. Laptop pe Java hona kaafi nahi. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

ubuntu-latest ek moving label hai. GitHub usse ek current Ubuntu image se jodta hai, aur image time ke saath badalti hai. Shuruat ke liye yeh theek hai. Baad mein aap pinned image soch sakte ho jab ek update ne build todi ho. Abhi label padhna kaafi hai. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

## 2. Triggers

### 2.1 push and pull_request

on ke neeche push aur pull_request dono hain, aur dono branches list mein sirf main hai. Push ka matlab branch update. Pull request ka matlab review event. Dono pe tests chalne chahiye. Sirf push pe test rakhoge to PR pe bug chhup jayega. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Feature branch ka pull request main ko target kare to yeh filter us PR ko pakadta hai. Yeh Jenkins ke when jaisa poora substitute nahi hai. Yahan trigger hi decide karta hai ki workflow start ho. Deploy ko is sample mein rakha hi nahi, taaki har PR pe ship na ho. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

### 2.2 permissions

permissions contents read ka matlab hai default token repo padh sakta hai, likh nahi sakta. Checkout aur tests ke liye read kaafi hai. Extra write tab do jab aap jaan boojh kar release banani ho. Shuruat mein chhota permission kam nuksan karta hai. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Token ko log mein print mat karna, Jenkins secret jaisa hi rule hai. YAML mein koi password nahi hai. Agar koi step secret maange to GitHub secret store use karo, file mein value mat likho. Sample mein aisa step hai hi nahi. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

## 3. The three steps

### 3.1 checkout and setup-java

actions/checkout@v4 runner pe repo laata hai. Bina is step ke baad ki commands ko code dikhega hi nahi. actions/setup-java@v4 Temurin distribution se Java 21 lagata hai. java-version 21 is site ke JDK se match karti hai, kisi account id se nahi. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

@v4 major version pin hai. Woh moving tag hai, commit SHA nahi. Shuruat mein v4 theek hai. Baad mein teams kabhi kabhi SHA pin karti hain taaki action update chupke se na badle. Abhi itna jaanna kaafi hai ki uses ek action ko bulata hai. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

### 3.2 The test placeholder

Aakhri step run echo unit tests passed hai. Yeh asli test nahi hai. Yeh dikhata hai ki command step kahan baithta hai. Apni repo mein yahan wahi command likho jo fail pe non-zero exit de, jaise gradle test. Zero exit green hota hai, non-zero job ko red karta hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

Echo hamesha zero exit deta hai, isliye yeh step gate nahi ban sakta. Use placeholder ki tarah padho. Jab aap command badlo, pehle ek jaana hua failing test se red dekh lo. Hamesha green echo se yeh mat sochna ki suite pass hai. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

## 4. What this page does not run

### 4.1 Example lines

Example output teen lines dikhata hai: checkout, JDK 21, aur unit tests passed. Yeh un steps ka order hai. Is site ne GitHub ko call nahi kiya. Live log mein action ke apne timestamps aur download lines honge. Aap order match karna, har extra line nahi. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

YAML mein tabs nahi hone chahiye, indent do spaces ka hai, aur koi anchor nahi hai. Site ka parser yahi subset check karta hai. Agar aap copy karte waqt tab daal doge to file padhai mein fail ho sakti hai, runner tak pahunche bina. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

### 4.2 Jenkins beside Actions

Dono tools ka idea ek hai: fixed order, fail par rukna, secret file se bahar, aur wahi tests har change pe. Jenkins agent hai, Actions runner hai. Jenkins stage hai, Actions job aur step hai. Interview mein tool ka naam badal kar bhi gate same rakho. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Is course ne Jenkins ya Actions start nahi kiye. Aapne files padhi hain. Jab tool ho, ek chhoti repo pe hello workflow chalao aur phir echo ko asli test se badlo. Usse pehle password YAML mein mat daalna. Demo naam hi rehne do jab tak aap sirf seekh rahe ho. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh GitHub Actions workflow asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

```yaml ci.yml
name: order-service-ci
on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main
permissions:
  contents: read
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Set up JDK 21
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
      - name: Run tests
        run: echo "unit tests passed"
```

Example output, CI mein nahi chalta:

```output
checkout
JDK 21
unit tests passed
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A workflow has a trigger, a job, and steps. | Workflow mein trigger, job, aur steps hote hain.
line: The runner is not my laptop. | Runner mera laptop nahi hai.
line: Tests should run on the pull request too. | Tests pull request pe bhi chalne chahiye.
line: contents read is enough for checkout and tests. | Checkout aur tests ke liye contents read kaafi hai.
line: Echo is not a test gate. | Echo test gate nahi hai.
line: This page did not call GitHub. | Is page ne GitHub ko call nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Workflow, job, step.** Workflow file ka name order-service-ci hai. Uske andar ek hi job build hai. Job ke steps list hain. Yeh teen layers mix mat karo. Jenkins mein pipeline, stage, aur step the. Yahan workflow, job, aur step hain. Naam alag hain, idea paas hai. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.
- **2. Triggers.** on ke neeche push aur pull_request dono hain, aur dono branches list mein sirf main hai. Push ka matlab branch update. Pull request ka matlab review event. Dono pe tests chalne chahiye. Sirf push pe test rakhoge to PR pe bug chhup jayega. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.
- **3. The three steps.** actions/checkout@v4 runner pe repo laata hai. Bina is step ke baad ki commands ko code dikhega hi nahi. actions/setup-java@v4 Temurin distribution se Java 21 lagata hai. java-version 21 is site ke JDK se match karti hai, kisi account id se nahi. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.
- **4. What this page does not run.** Example output teen lines dikhata hai: checkout, JDK 21, aur unit tests passed. Yeh un steps ka order hai. Is site ne GitHub ko call nahi kiya. Live log mein action ke apne timestamps aur download lines honge. Aap order match karna, har extra line nahi. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

## Practice Questions

1. Workflow, job, aur step ka farak kya hai?

:::answer
**Jawab:** Workflow file hai, job runner pe chalti hai, step ek action ya command hai.

1. Teeno ko ek naam mat do.
2. Sample mein ek job hai.
3. uses aur run do tarah ke steps hain.

**Edges:** Jenkins ke stage se naam alag hai, idea paas hai.
:::

2. Runner laptop kyun nahi hai?

:::answer
**Jawab:** runs-on ubuntu-latest ek fresh GitHub machine maangta hai.

1. JDK step isliye alag hai.
2. Laptop pe Java kaafi nahi.
3. ubuntu-latest moving label hai.

**Edges:** Local green run runner ko green nahi banati.
:::

3. Push aur pull_request dono kyun hain?

:::answer
**Jawab:** Taaki review event pe bhi wahi tests chalen.

1. Sirf push pe bug chhup sakta hai.
2. Filter main hai.
3. Deploy is file mein nahi hai.

**Edges:** Trigger Jenkins when ka poora substitute nahi hai.
:::

4. contents read kyun kaafi hai?

:::answer
**Jawab:** Checkout aur tests ke liye likhne ki zaroorat nahi.

1. Write tab do jab release chahiye.
2. Token print mat karo.
3. YAML mein password nahi hai.

**Edges:** Extra permission zyada nuksan karti hai.
:::

5. @v4 ka matlab kya hai?

:::answer
**Jawab:** Action ka major version tag, commit SHA nahi.

1. uses action bulata hai.
2. SHA pin baad ka faisla hai.
3. checkout ke bina code nahi milta.

**Edges:** java-version 21 account id nahi hai.
:::

6. Echo step gate kyun nahi hai?

:::answer
**Jawab:** Echo hamesha zero exit deta hai.

1. Failing test se red dekho.
2. Command badlo.
3. Example log live nahi hai.

**Edges:** Hamesha green echo suite pass nahi kehlata.
:::

## Assignment

Paper pe ek chhoti workflow likho: trigger push aur pull_request on main, permissions contents read, ek job, teen steps checkout, setup-java 21, aur ek test command ka naam jo fail pe non-zero de. Echo ko gate mat likhna. Neeche ek line likho ki runner laptop nahi hai. Koi token value mat likhna. Indent do spaces soch kar likhna, tab nahi.

## Q&A

:::qa
GitHub Actions ko Jenkins se kaise map karoge?
---
Runner ko agent jaisa bolo, aur GitHub ke schedule ko controller jaisa. Workflow file pipeline file hai. Job aur step stages aur steps ke kareeb hain, naam same nahi hain.

Gate same rehni chahiye: fail pe rukna, secret file se bahar, aur har change pe wahi tests. Tool badalne se yeh rules nahi badalte.
:::

:::qa
ubuntu-latest ko pinned image kyun nahi maante shuru mein?
---
Woh moving label hai jo current Ubuntu image se juda hai. Shuruat mein yeh theek hai kyunki aap shape seekh rahe ho. Jab koi image update build tode, tab pin sochna.

Runner aapka laptop nahi hai. JDK step isliye alag hai. Local Java se yeh job green nahi hoti. Sample ne runner start nahi kiya.
:::

:::qa
Pull request pe tests kyun chahiye?
---
Kyunki review ke waqt bug dikhna chahiye, merge ke baad nahi. Sirf push trigger se PR event chhoot sakta hai. Sample dono triggers rakhta hai, sirf main branch filter ke saath.

Deploy is file mein nahi hai. Har PR pe ship karna is lesson ka hissa nahi. Trigger ko Jenkins when ka poora security lock mat samajhna.
:::

:::qa
contents read se kya nahi kar sakte?
---
Default token repo likh nahi sakta. Checkout aur tests ke liye read kaafi hai. Release banana ho to alag se write dena, har job ko nahi.

Token ko log mein mat daalna. YAML mein password nahi hai. Secret chahiye to store use karo. Sample mein secret step hai hi nahi.
:::

:::qa
Echo ko test gate kyun nahi maante?
---
Echo hamesha zero pe exit hota hai, chahe code toota ho. Gate woh command hai jo fail pe non-zero deti hai. Sample echo sirf step ki jagah dikhata hai.

Jab command badlo, ek known failing test se red confirm karo. Hamesha green line se suite pass mat kehna. Example output live run nahi hai.
:::

:::qa
YAML parser yahan kya check karta hai?
---
Do-space indent, koi tab nahi, aur koi anchor nahi. Yeh subset hai jo site build padhti hai. Iska matlab yeh nahi ki GitHub ne workflow chala di.

Tabs copy ke waqt file ko padhai mein fail kar dete hain, runner se pehle. Example lines order dikhati hain. Live log mein extra download lines aayengi.
:::

