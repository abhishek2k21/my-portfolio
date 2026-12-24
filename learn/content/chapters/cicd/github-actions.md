---
title: "GitHub Actions"
slug: github-actions
section: cicd
description: "Workflow YAML mein trigger, job, aur steps hote hain. Runner woh machine hai jo steps chalati hai."
tags: ["github-actions", "workflow", "runner"]
code: none
template: concept
---

## Why it matters

Bina workflow ke har pull request pe alag command chalti hai, aur agar runner pe JDK na ho to jo test laptop pe green tha woh yahan red ho jaata hai—ya phir aap checkout step hi bhool jaate ho. Asli job mein `.github/workflows` ki file har push aur pull request pe wahi steps chalati hai. Interviewer aksar trigger, permissions, aur `uses` versus `run` ke baare mein poochta hai. Yeh chapter wahi YAML padhna sikhata hai; yeh site Actions start nahi karti hai.

## Definition

GitHub Actions mein workflow ek YAML file hoti hai jo repo ke `.github/workflows` folder mein rehti hai. Trigger batata hai ki workflow kab chale, job steps ka ek group hai, aur runner woh machine hai jo un steps ko chalati hai. Runner Jenkins agent jaisa hai: schedule GitHub karta hai, aur kaam runner pe hota hai.

Chhota example `order-service-ci` hai, jo `main` par `push` aur `pull_request` ke liye chalta hai aur permissions ko `contents: read` tak rakhta hai. Steps mein checkout, JDK 21, aur ek echo test hain. Echo sirf placeholder hai, aur yeh site Actions start nahi karti.

## How it works

### Teen naam mix mat karo

Workflow file ka naam `order-service-ci` hai, uske andar ek hi job `build` hai, aur job ke andar steps ki list hai. Yeh teen layers alag hain: Jenkins mein pipeline, stage, aur step the, jabki yahan workflow, job, aur step hain. Naam alag hain, lekin idea lagbhag wahi hai. Ek job ek runner pe chalti hai; doosri job parallel chal sakti hai, lekin is sample mein ek hi hai taaki list seedhi dikhe.

Step ya to `uses` se ek action bulata hai, ya `run` se ek shell command. Sample mein dono tarah ke steps hain. `uses` kisi aur ki likhi hui action ko version ke saath bulata hai. `run` aapka command hai. Dono ko ek line mein mat mila dena. Action tab lo jab kaam common ho, jaise checkout. Command tab likho jab test aapka ho.

### Runner aapka laptop nahi hai

`runs-on: ubuntu-latest` GitHub-hosted runner maangta hai. Jo command yahan chalegi woh us fresh machine pe chalegi, aapke installed tools pe nahi. Isliye JDK step alag se hai. Laptop pe Java hona kaafi nahi. `ubuntu-latest` ek moving label hai. GitHub use ek current Ubuntu image se jodta hai, aur image time ke saath badalti hai. Shuruat ke liye yeh theek hai. Baad mein pinned image tab sochna jab ek update ne build todi ho. Abhi label padhna kaafi hai.

Fail hua step agla step rok deta hai, bilkul Jenkins ki tarah. Echo hamesha zero exit deta hai, isliye aakhri step gate nahi ban sakta. Apni repo mein yahan wahi command likho jo fail pe non-zero de: zero exit job ko green karta hai, aur non-zero exit job ko red karta hai. Hamesha green rehne wale echo se yeh mat maan lena ki poora test suite pass ho gaya.

### Trigger aur permissions

`on` ke neeche `push` aur `pull_request` dono hain, aur dono ki branches list mein sirf `main` hai. Push ka matlab branch update. Pull request ka matlab review event. Dono pe tests chalne chahiye. Sirf push pe test rakhoge to pull request pe bug chhup jayega. Feature branch ka pull request `main` ko target kare to yeh filter us pull request ko pakadta hai. Yeh Jenkins ke `when` ka poora substitute nahi hai. Yahan trigger hi decide karta hai ki workflow start ho. Deploy is sample mein hai hi nahi, taaki har pull request pe ship na ho.

`permissions: contents: read` ka matlab default token repo padh sakta hai, likh nahi sakta. Checkout aur tests ke liye read kaafi hai. Extra write tab do jab aap jaan boojh kar release banao. Shuruat mein chhoti permission kam nuksan karti hai. Token ko log mein print mat karna. YAML mein koi password nahi hai. Secret chahiye ho to GitHub secret store use karo, file mein value mat likho. Sample mein aisa step hai hi nahi.

### checkout aur setup-java

`actions/checkout@v4` runner pe repo laata hai. Bina is step ke baad ki commands ko code dikhta hi nahi. `actions/setup-java@v4` Temurin distribution se Java 21 lagata hai. `java-version: "21"` is site ke JDK se match karti hai, kisi account id se nahi. `@v4` major version pin hai. Woh moving tag hai, commit SHA nahi. Shuruat mein v4 theek hai. Baad mein teams kabhi SHA pin karti hain taaki action update chupke se na badle. Abhi itna jaanna kaafi hai ki `uses` ek action ko bulata hai.

YAML mein tabs nahi hone chahiye. Indent do spaces ka hai. Site ka parser yahi simple subset padhta hai. Tab daaloge to file runner tak pahunche bina fail ho sakti hai. Koi account id, asli bucket, ya token value is file mein nahi hai.

| | `uses` | `run` |
| --- | --- | --- |
| Kya hai | Ek published action ko bulata hai | Runner pe aapki shell command |
| Syntax | `uses: actions/checkout@v4` | `run: echo "unit tests passed"` |
| Kab use karo | Checkout ya JDK jaisa common kaam | Apni test command |
| Speed ya memory | Action download, phir uska kaam | Sirf aapki process |
| Common pitfall | `@v4` ko SHA samajh lena | Echo hamesha zero, gate nahi |

Checkout aur JDK ke liye `uses` choose karo, aur test ke liye `run`, kyunki suite aapki command hai aur echo gate nahi ban sakta.

### Jenkins se milta-julta idea

Dono tools ka idea ek hai: fixed order, fail par rukna, secret file se bahar, aur wahi tests har change pe. Jenkins agent hai, Actions runner hai. Jenkins stage hai, Actions job aur step hai. Interview mein tool ka naam badal kar bhi gate same rakho. Is course ne Jenkins ya Actions start nahi kiye. Aapne files padhi hain. Jab tool ho, ek chhoti repo pe hello workflow chalao aur phir echo ko asli test se badlo. Usse pehle password YAML mein mat daalna.

Example output teen lines dikhata hai: checkout, JDK 21, aur unit tests passed. Yeh steps ka order hai. Live log mein timestamps aur download lines extra hoti hain. Order match karo, har extra line nahi.

## Example

Neeche ki workflow `.github/workflows` ka shape hai. Syntax [workflow syntax](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions) pe hai. AWS agle course ka topic hai. Yahan sirf CI workflow hai.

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

Pehle andaaza lagao ki test ki line checkout ke baad aayegi.

```output
checkout
JDK 21
unit tests passed
```

Pehli line checkout step ki hai. Doosri JDK step ki hai. Teesri echo ki hai, asli suite ki nahi. Yeh site ne GitHub ko call nahi kiya. Live log lamba hoga. Order wahi rehna chahiye.

Khud try karo. `contents: read` write se kam nuksan kyun karta hai?

:::answer
Default token repo padh sakta hai, likh nahi sakta. Checkout aur tests ke liye read kaafi hai. Write tab do jab release jaan boojh kar banani ho. Chhoti permission galat step ko repo badalne se rokati hai. Token ki value YAML mein mat likho.
:::

## Common mistakes

- Checkout bhool dena. Baad ki command ko repo dikhti hi nahi.
- Laptop pe Java hone ko kaafi maan lena. Runner fresh machine hai, JDK step alag se chahiye.
- Sirf `push` pe test rakhna. Pull request pe bug chhup jaata hai.
- `permissions` ko write kar dena jab sirf test chal raha ho. Token ko kam hak do.
- Echo ko suite ka pass samajhna. Echo hamesha zero exit deta hai.

## Summary

- **Workflow.** YAML trigger, job, aur steps rakhti hai. File `.github/workflows` mein rehti hai.
- **Runner.** `ubuntu-latest` aapka laptop nahi hai. Tools yahin install hote hain.
- **Trigger.** `push` aur `pull_request` dono `main` pe tests chalate hain.
- **Read.** `contents: read` token ko likhne se rokta hai.
- **uses aur run.** Checkout aur JDK action hain. Test aapki command hai, echo gate nahi.

Agle course Cloud Basics with AWS mein aap EC2 se shuru karke cloud ki basic services padhoge.

## Practice

1. Runner laptop se alag kyun hai?

:::answer
`runs-on: ubuntu-latest` ek fresh GitHub-hosted machine maangta hai. Aapke laptop ke installed tools uspe nahi hote. Isliye checkout aur setup-java alag steps hain. Laptop pe green hone se workflow green nahi hoti. Command us runner pe chalti hai, aur fail pe job red hoti hai.
:::

2. Echo test gate kyun nahi ban sakta?

:::answer
Echo hamesha zero exit deta hai, chahe suite fail honi chahiye thi. Zero job ko green karta hai. Non-zero job ko red karta hai. Sample ka echo sirf step ki jagah dikhata hai. Apni repo mein uski jagah wahi command likho jo assertion fail pe non-zero de. Pehle ek jaana hua failing test se red dekh lo.
:::

## Interview Q&A

:::qa
GitHub Actions workflow ke teen hisson ko kaise bolo ge?
---
Workflow YAML file hai jo .github/workflows mein rehti hai aur trigger se start hoti hai. Job uske andar steps ka group hai, aur ek job ek runner pe chalti hai. Step ya to uses se action bulata hai, jaise checkout, ya run se shell command. Runner Jenkins agent jaisa hai. Fail hua step agla step rok deta hai. Secret file mein nahi, GitHub secret store mein rehta hai.
:::

:::qa
push aur pull_request dono kyun hain?
---
Push branch update pe tests chalata hai. Pull request review event pe wahi tests chalata hai, taaki merge se pehle bug dikhe. Sirf push pe test rakhoge to pull request pe bug chhup jayega. Sample dono ko main branch tak limit karta hai. Deploy is file mein hai hi nahi, taaki har pull request ship na kare. Trigger Jenkins ke when ka poora substitute nahi hai.
:::

:::qa
contents read shuruat mein write se kam nuksan kyun karti hai?
---
Read token ko repo padhne deta hai, likhne nahi. Checkout aur tests ke liye itna kaafi hai. Write tab do jab aap jaan boojh kar release banao. Chhoti permission galat step ka nuksan kam karti hai. Token ko log mein print mat karna. YAML mein password nahi hota. Sample mein secret step hai hi nahi.
:::

:::qa
actions/checkout@v4 SHA pin kyun nahi hai?
---
@v4 major version ka moving tag hai, ek commit SHA nahi. Shuruat mein yeh theek hai, kyunki checkout ka kaam common hai. Baad mein team SHA pin kar sakti hai taaki action ka update chupke se build na tode. Bina checkout ke baad ki command ko code dikhta hi nahi. setup-java isi tarah Temurin se Java 21 lagata hai, kyunki runner pe JDK pehle se nahi hota.
:::
