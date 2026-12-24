---
title: "Stages and when"
slug: stages
section: cicd
description: "Stage named phase hai. when batata hai ki Deploy sirf main branch pe chale."
tags: ["jenkins", "stage", "when"]
code: none
template: concept
---

## Why it matters

Bina stage ke log mein sirf ek lamba step dikhta hai, aur feature branch bhi deploy chala deti hai. Isse test aur deploy ek hi phase mein mix ho jaate hain. Asli job mein Test har branch pe chalta hai, aur Deploy sirf main pe, kyunki `when` branch check karta hai. Interviewer skip aur failure ka farak poochta hai. Yeh chapter wahi order aur condition sikhata hai; Jenkins yahan start nahi hota.

## Definition

Stage pipeline ka ek named phase hota hai, jaise Test ya Deploy, aur log aur UI usi naam se phase dikhate hain. Stage ke andar `when` block yeh faisla karta hai ki yeh phase is run mein chale ya skip ho. Skip ka matlab file se stage hatna nahi hai; iska matlab bas itna hai ki yeh phase is run mein nahi chala.

Ek chhote example mein Test stage pe `when` nahi hai, isliye har branch pe unit tests chalte hain. Deploy stage pe `when { branch 'main' }` hai, isliye feature branch pe woh phase skip hota hai. Echo asli deploy nahi hai; woh sirf step ki jagah dikhata hai, aur `when` aur `steps` alag blocks hain.

## How it works

### Pehle Test, phir Deploy

Order file mein jo likha hai wahi run ka order hai: pehle Test, phir Deploy. Deploy ko upar rakhoge to test se pehle ship ho sakta hai, jo is lesson ka ulta hai. Demo order service mein pehle unit tests chalte hain, aur uske baad hi code aage bheja jaata hai. Stage ka naam log ka title hota hai, aur Test aur Deploy chhote aur saaf naam hain. Doosri stage ka naam bhi Test mat rakho, warna do titles ek jaise dikhenge aur pata nahi chalega kaun sa fail hua.

Test pe `when` isliye nahi hai taaki har pull request pe tests chalen, chahe deploy na ho. Agar Test ko bhi sirf main pe baandh doge, to feature branch pe bug chhup jaata hai aur merge ke din phatata hai. Har branch pe check, aur sirf main pe ship—yeh do rules ek saath rehte hain, isliye ek ko doosre ki jagah mat likho.

### Skip failure nahi hota

Jab branch main nahi hoti, Deploy stage skip hoti hai. Log mein skipped dikhna sahi hai, error nahi, kyunki is sample mein feature branch pe deploy nahi hona chahiye. Stage file mein rehti hai; bas is run ne use chhoda hai, aur jab agla run main pe hoga to wahi stage chalega. Skip ko delete mat samajhna, aur skip ko green pass bhi mat bolna, kyunki woh phase chala hi nahi.

`when { branch 'main' }` declarative syntax hai. Jenkins is run ki branch ko `main` se compare karta hai. Match ho to `steps` chalte hain; match na ho to stage skip hoti hai aur baaki pipeline aage badh sakti hai. String `main` aapki default branch se match honi chahiye, kyunki kuch repos `master` use karti hain. Agar naam alag hua, to deploy kabhi nahi chalega aur aapko lagega ki Jenkins kharab hai. Pehle branch ka naam check karo.

### when git ka lock nahi hai

`when` ek pipeline rule hai, git ka lock nahi. Koi insaan locally main pe merge karke bhi run chala sakta hai agar repo allow kare. Asli rok branch protection hai: review, aur direct push band. Dono layers alag hain. File yeh kehti hai ki is pipeline mein deploy stage sirf main pe chalegi. Kaun main pe code daal sakta hai, yeh git settings batati hain. Interview mein dono layers bolo. File ko security ka poora jawab mat banao.

Agar Test stage fail hoti hai to Deploy start nahi hona chahiye, chahe branch main ho. Pipeline ka default yahi hai jab aap failure ko ignore nahi karte. Isliye deploy test ke baad hai. Main branch bhi kharab test ke saath ship nahi honi chahiye. `catchError` se result badal kar aage badhna shuruat mein mat likho. Pehle seedha fail-stop seekho.

### Parallel baad mein aata hai

Parallel ka matlab do stages ek saath chalna, jaise unit tests aur ek style check. Yeh tab useful hai jab dono ek doosre ka result na maangen. Deploy ko tests ke parallel mein mat rakho, kyunki deploy ko test ke result ki zaroorat hai. Is sample mein parallel block nahi hai, jaan boojh kar. Serial file padhna aasan hai. Jab serial order aur `when` dono bina galti ke padh lo, tab parallel sochna. Us code ko yahan nahi dikhaya jaata.

Echo yahan asli deploy nahi hai. Woh dikhata hai ki step `when` ke andar nahi, `steps` ke andar hai. Dono blocks alag hain. Feature branch pe doosri line nahi aani chahiye. Yahan koi live branch check nahi hua. Example output us case ka hai jab branch main ho.

| | Bina `when` | `when { branch 'main' }` |
| --- | --- | --- |
| Kya hai | Phase har run pe chalti hai | Phase sirf main pe chalti hai |
| Syntax | Sirf `stage` aur `steps` | `when` phir `steps` |
| Kab use karo | Test, jo har branch pe chahiye | Deploy, jo feature branch pe nahi |
| Speed ya memory | Har PR pe check ka time | Skip pe deploy ka time bachta hai |
| Common pitfall | Deploy pe `when` bhoolna | `main` ki jagah galat branch string |

Test ko bina `when` rakho aur Deploy pe `when branch main` rakho, kyunki har branch pe check chahiye aur ship sirf main pe.

### Branch string aur order

Copy ke baad echo ki jagah test command aur deploy command tab likhna jab agent pe tools hon. `when` ki string ko apni default branch se match karna, aur secret deploy command mein mat likhna (credential id alag chapter ka topic hai). Agar Deploy ko Test se pehle rakh doge, to is file ka poora maksad khatam ho jaata hai. Copy ke baad order dobara padho, phir ek feature branch ka naam soch kar trace karo: Test chalegi, Deploy skip hogi.

Deploy skip ho to tests pass ho sakte hain, lekin deploy hua nahi. Log mein skipped alag se dikhe. Use pass mat bolo. Account id aur asli token is file mein nahi hain.

## Example

Neeche ki file `agent any` rakhti hai, phir Test bina `when` ke, phir Deploy jisme branch `main` hai. Syntax [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) pe stage aur when ke neeche hai. Artifact save agle chapter ka topic hai. Yahan sirf phase aur condition hain.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Test') {
            steps {
                echo 'unit tests'
            }
        }
        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo 'deploy only from main'
            }
        }
    }
}
```

Pehle andaaza lagao ki main pe doosri line aayegi ya nahi.

```output
unit tests
deploy only from main
Finished: SUCCESS
```

Pehli line Test ki hai. Doosri Deploy ki hai, aur yeh tab ki example hai jab branch main ho. Feature branch pe doosri line nahi aati, stage skip hoti hai. `Finished: SUCCESS` sample ka end hai. Yeh page ne branch check nahi kiya. Live log mein timestamps extra aayenge.

Khud try karo. Feature branch pe kaun si stage chalti hai, aur kaun si skip hoti hai?

:::answer
Test chalti hai, kyunki uspe `when` nahi hai. Deploy skip hoti hai, kyunki `when { branch 'main' }` match nahi karta. Skip failure nahi hai. Stage file mein rehti hai, sirf is run mein nahi chalti. Test fail ho to Deploy main pe bhi start nahi hoti.
:::

## Common mistakes

- Deploy ko Test se pehle rakh dena. Ship us code pe ho jaati hai jise tests ne nahi dekha.
- Test pe bhi `when branch main` laga dena. Feature branch pe bug merge ke din phatata hai.
- Skip ko failure ya green pass bol dena. Phase chali hi nahi.
- Branch string `main` rakhna jab default branch `master` ho. Deploy hamesha skip rehti hai.
- `when` ko git ki branch protection samajhna. Woh pipeline rule hai, push ka lock nahi.

## Summary

- **Order.** Pehle Test, phir Deploy. Fail hua test deploy ko start nahi karne deta.
- **Test.** Is stage pe `when` nahi hai, isliye har branch pe chalti hai.
- **when.** `branch 'main'` Deploy ko feature branch pe skip karta hai.
- **Skip.** Stage file mein rehti hai. Woh is run mein nahi chali, aur yeh error nahi hai.
- **Lock.** Branch protection alag layer hai. `when` sirf is pipeline ka rule hai.

Agle chapter Build artifacts mein aap saved file, archive, aur fingerprint padhoge.

## Practice

1. Feature branch pe Deploy stage kyun skip hoti hai?

:::answer
Deploy pe `when { branch 'main' }` hai. Feature branch ka naam main se match nahi karta, isliye steps nahi chalte. Stage file mein rehti hai. Log mein skipped dikhta hai, error nahi. Test phir bhi chalti hai, kyunki uspe `when` nahi hai. Isliye bug feature branch pe hi pakda ja sakta hai.
:::

2. Test fail ho aur branch main ho to Deploy kyun band rehti hai?

:::answer
Pipeline fail par aage nahi badhti jab aap result ko ignore nahi karte. Main branch bhi kharab test ke saath ship nahi honi chahiye. Isliye Deploy, Test ke baad hai. `when` sirf branch dekhta hai. Fail ka gate alag hai. Dono true hone chahiye: branch main ho, aur Test pass ho.
:::

## Interview Q&A

:::qa
Test har branch pe aur Deploy sirf main pe kaise likhte ho?
---
Test stage pe when nahi hota, isliye woh har branch aur har pull request pe chalti hai. Deploy stage pe when { branch 'main' } hota hai, isliye feature branch pe woh phase skip hoti hai. Skip failure nahi hai. Stage file mein rehti hai. Test fail ho to Deploy main pe bhi start nahi hoti, kyunki pipeline fail par rukti hai.
:::

:::qa
Skip aur failure alag kyun hain?
---
Skip ka matlab condition match nahi hui, isliye phase is run mein chali hi nahi. Failure ka matlab phase chali aur step ne non-zero result diya. Log mein skipped error nahi hota. Use green pass bhi mat bolo, kyunki deploy hua nahi. Feature branch pe Deploy ka skip expected hai. Test ka skip expected nahi, kyunki uspe when hai hi nahi.
:::

:::qa
when branch main git ko lock kyun nahi karta?
---
Yeh pipeline ka rule hai. Yeh batata hai ki deploy stage kab chale. Kaun seedha main pe push kar sakta hai, yeh branch protection batati hai: review, aur direct push band. Dono layers alag hain. Sirf when likh dena repo ko safe nahi banata. Interview mein pipeline rule aur git setting dono bolo.
:::

:::qa
Galat branch string se kya hota hai?
---
Agar file main likhti hai aur repo ki default branch master hai, to Deploy hamesha skip rehti hai. Aap sochoge Jenkins toota hai. Pehle git ki branch ka naam check karo, phir when ki string usse match karo. Test bina when ke phir bhi chalegi. Deploy ka echo tab tak nahi aayega jab tak naam match na ho.
:::
