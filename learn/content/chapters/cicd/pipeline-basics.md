---
title: "Pipeline basics"
slug: pipeline-basics
section: cicd
description: "Pipeline ek fixed order hai. Fail hua step agla step rok deta hai, aur delivery deployment se alag hai."
tags: ["pipeline", "ci", "cd"]
code: none
template: concept
---

## Why it matters

Bina pipeline ke har laptop pe alag test command chalti hai, aur fail hua test package step ko nahi rokta. Aap ek change ko compile, test, aur package ke fixed order se nahi guzaar paate. Asli job mein pull request tabhi merge hoti hai jab yahi checks green hon. Interviewer poochta hai ki ek step fail hone par agla step kyun ruk jaata hai. Yeh chapter wahi order aur rukne ka rule sikhata hai.

## Definition

Pipeline ek automatic path hai jo ek code change ko build, test, aur package ke fixed order se le jaata hai. Agla step tabhi start hota hai jab pichla step pass ho. Artifact woh saved file hoti hai, jaise ek jar, jise baad wala step dubara compile kiye bina use karta hai.

Iska ek chhota example demo order service mein dikhta hai. Commit aata hai, code compile hota hai, aur unit test usi output pe chalta hai. Test fail ho to package step start nahi hota, isliye tooti hui jar save nahi hoti. Agar fail hone ke baad bhi agla step chalta rahe, to woh sirf scripts ki list hai, pipeline nahi.

## How it works

### Order fixed kyun rehta hai

Order upar se neeche padho: change, phir build, phir test, phir package. Yeh order isliye fixed hai kyunki test usi code pe chalna chahiye jo abhi compile hua hai. Purani class file pe test chalaoge to naya bug chhoot jaata hai. Package test ke baad isliye aata hai taaki fail hui test ki jar artifact na bane. Steps ka order ulta mat karo—pehle compile, phir unit test, aur phir package. Jab tak yeh teenon seedhe order mein na chalen, file ready nahi maani jaati.

Build bytes banata hai, test unhi bytes ko padhta hai, aur package unhi bytes ko save karta hai. Teeno steps ka apna alag kaam hai. Agar test command missing ho aur package phir bhi green ho, to pipeline ne kuch check hi nahi kiya, kyunki skip hua check success nahi hota. Demo order service mein har commit isi order se guzarta hai. File mein jo likha hai, wahi shared path hai, kisi laptop ki alag sequence nahi.

### Fail par line rukti hai

Unit test fail ho to package step start nahi hota. Yeh rukna pipeline ka sabse useful hissa hai. Tooti hui jar artifact nahi banti, isliye baad wala deploy us file ko utha nahi sakta. Failed step ko skip karke aage badhoge to wahi galti customer tak pahunchti hai. Failure ka message padho, code theek karo, aur poori pipeline dubara chalao. Jab tak wahi step green na ho, agla step band rehta hai.

Log green package dekh kar maan lete hain ki tests pass ho gaye, jabki tests chale hi nahi the. Isliye skip kiye gaye check ko pass mat maano. Jab fail ke baad bhi agla step chalta rahe, to pipeline sirf scripts ki list ban jaati hai. Ek optional style check alag reh sakta hai, lekin test aur deploy ke checks optional nahi hote.

### CI chhote merge se kaam karti hai

Continuous Integration, ya CI, ka matlab hai ki lambi private branch ko hafton tak mat chhupao. Chhota change merge karo aur pipeline ko use test karne do. Chhota diff padhna aasan hota hai, aur fail hua test seedha usi change ki taraf ishara karta hai. Agar paanch log ek hi din mein merge karen, to conflicts aur chhupe hue bugs ek saath aa jaate hain aur pata nahi chalta ki galti kis change mein thi. CI unhe roz thoda-thoda karke pakad leti hai.

Shared command bhi isi idea ka hissa hai, taaki har pull request pe wahi test command chale. Laptop ki alag command CI nahi hai, kyunki path aur JDK har machine pe alag ho sakte hain. File wali command runner pe chalti hai. CI code deploy nahi karti; woh sirf yeh pakka karti hai ki change ne shared checks pass kar liye hain.

### Delivery aur deployment alag hain

Continuous Delivery mein pipeline artifact ko itna aage le jaati hai ki deploy ek socha hua manual click reh jaata hai. Continuous Deployment mein woh click bhi pipeline khud karti hai. Dono ko log CD keh dete hain, lekin kaam alag hai: delivery tested file ko ready rakhti hai, jabki deployment us file ko seedha users tak bhej deti hai. Interview mein yeh farak seedha poocha jaata hai.

Beginner ka pehla target delivery hai. Tests pass hon, artifact save ho jaye, aur deploy ka button insaan ke control mein rahe. Automatic deploy tab jodna jab failure ko jaldi wapas la sako. Rollback ka matlab purani tested file ko wapas lana hai, naya compile nahi. Jab tak yeh plan clear nahi hai, har deploy ko ek insaan ki haan chahiye; bina is plan ke automatic deploy kharab release users tak pahuncha deti hai.

| | Continuous Integration | Continuous Delivery | Continuous Deployment |
| --- | --- | --- | --- |
| Kya hai | Chhote changes roz merge, ek shared test | Tested artifact ready, deploy ka click alag | Pipeline khud woh click karti hai |
| Syntax | Har pull request pe wahi test command | Artifact save, button alag | Deploy step bina input ke |
| Kab use karo | Roz ka review aur merge | Jab rollback abhi clear na ho | Jab rollback jaldi ho sake |
| Speed ya memory | Chhota diff, feedback minutes mein | Ek tested file, doosri compile nahi | Users tak jaldi, rollback ka time |
| Common pitfall | Lambi private branch hafte tak | Dono CD ko ek word bol dena | Bina rollback ke automatic ship |

Pehle Continuous Delivery choose karo, kyunki artifact test ho chuki hoti hai aur deploy ka waqt ek insaan chunta hai.

### Secret file mein nahi likhte

Pipeline file git mein jaati hai, isliye password, token, ya private key usme mat likho. History mein ek baar gayi value ko mitaana mushkil hota hai. Purani commit, fork, aur build log us value ko pakad sakte hain. Credential ka naam rakh sakte ho, jaise demo-token-id. Yeh placeholder id hai, asli secret nahi. Value store mein rehti hai. File sirf id rakhti hai, aur store run ke time value inject karta hai.

Log mein secret print karna bhi wahi leak hai, kyunki build log team ke saamne hota hai. Echo karke token log mein mat dikhao. Sample ka naam hello-pipeline seekhne ke liye hai. Copy karte waqt naam badal dena, lekin pehle shape samajh lo: trigger, phir job, phir steps. Is sample file mein koi account id, asli bucket name, ya live number nahi hai.

## Example

Neeche ki workflow pipeline ka shape dikhati hai. `workflow_dispatch` ka matlab hai koi insaan use haath se start karta hai. Job `ubuntu-latest` runner pe chalti hai. Do steps echo se build aur test likhte hain. Echo compile nahi karta. Woh order dikhane ke liye hai. Syntax ka page [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) hai. Actions ka baaki detail baad ke chapter mein aayega.

```yaml hello-pipeline.yml
name: hello-pipeline
on:
  workflow_dispatch:
jobs:
  demo:
    runs-on: ubuntu-latest
    steps:
      - name: Build
        run: echo "build step"
      - name: Test
        run: echo "test step"
```

Pehle andaaza lagao ki kaun si line pehle aayegi.

```output
build step
test step
```

Pehli line Build step ki hai. Doosri Test step ki hai. Live log mein timestamps aur runner setup extra aayenge. Order match karo, har extra line nahi. Yeh site ne GitHub ko call nahi kiya.

Khud try karo. Test fail ho to package kyun band rehta hai, aur delivery deployment se kaise alag hai?

:::answer
Package band rehta hai taaki tooti hui jar artifact na bane. Delivery tested file ko ready rakhti hai aur deploy ka click alag chhodti hai. Deployment woh click pipeline ko de deti hai. Bina rollback ke automatic deploy shuruat ka target nahi hai.
:::

## Common mistakes

- Test ko build se pehle rakh dena. Check purani class file pe chalta hai aur naya bug chhoot jaata hai.
- Failed step ko skip karke package chala dena. Green package ka matlab tests pass nahi hota.
- CI aur lambi private branch ko ek hi kaam samajhna. Hafte ka diff ek din mein phatata hai.
- Delivery aur deployment ko ek hi CD bol dena. Ek mein click insaan ka hai, doosre mein pipeline ka.
- Token ki value pipeline file mein likh dena. Git history se secret mitaana mushkil hota hai.

## Summary

- **Order.** Change, build, test, phir package. Test usi output pe chalta hai jo abhi compile hua hai.
- **Gate.** Fail hua step agla step rok deta hai. Skip hua check success nahi hota.
- **CI.** Chhota merge aur ek shared test command har pull request pe chalti hai.
- **Do CD.** Delivery artifact ready rakhti hai. Deployment use users tak khud bhejti hai.
- **Secret.** File mein sirf credential id rehti hai. Value store mein rehti hai, log mein nahi.

Agle chapter The Jenkinsfile mein aap declarative pipeline ka block, stage, aur post padhoge.

## Practice

1. Test fail hone ke baad package step kyun nahi chalna chahiye?

:::answer
Package chalega to tooti hui jar artifact ban sakti hai, aur baad wala deploy usi file ko uthha leta hai. Log green package dekh kar soch lete hain ki tests pass the, jabki tests skip ho chuke hote hain. Sahi pipeline package ko tab tak start nahi karti. Failure padho, code theek karo, aur poori line dubara chalao.
:::

2. Continuous Delivery aur Continuous Deployment alag kyun hain?

:::answer
Delivery tested artifact ko ready rakhti hai aur deploy ka click ek insaan ke paas chhod sakti hai. Deployment woh click pipeline ko de deti hai, isliye users tak file automatic jaati hai. Dono ko CD keh dete hain, lekin rollback clear hone se pehle automatic deploy kharab release chhod deta hai. Beginner pehle delivery seekhta hai.
:::

## Interview Q&A

:::qa
Pipeline ko ek interview answer mein kaise bolo ge?
---
Pipeline ek automatic fixed order hai jo har code change ko compile, test, aur package se le jaata hai. Agla step tabhi chalta hai jab pichla step pass ho, isliye failed test aage ki file nahi banne deta. Main CI ko chhote roz ke merges se jodta hoon. Delivery mein artifact ready rehti hai, aur deployment mein deploy automatic hota hai. Secret file mein nahi, credential store mein rehta hai.
:::

:::qa
CI lambi private branch se kaise alag hai?
---
CI chhote changes ko roz merge karti hai aur unhe turant shared test se guzaarti hai. Chhota diff padhna aasan hota hai, aur fail hua test usi change pe rukta hai. Lambi branch mein kai din ke bugs ek saath aate hain, isliye responsible change dikhta nahi. Laptop ki alag command CI nahi hai. Pull request pe wahi command chalti hai jo file mein likhi hai.
:::

:::qa
Delivery aur deployment ko ek word kyun nahi bolte?
---
Dono ko CD keh dete hain, lekin kaam alag hai. Delivery tested artifact ko ready rakhti hai aur deploy ka faisla insaan ke paas chhod sakti hai. Deployment woh faisla pipeline ko de deti hai. Rollback clear nahi hai aur automatic deploy laga diya to kharab release users tak chala jaata hai. Pehle delivery, phir deployment.
:::

:::qa
Token ki value pipeline file mein kyun nahi likhte?
---
File git mein commit hoti hai. Ek push ke baad history, fork, aur logs us value ko pakad sakte hain. File mein sirf credential id likhna kaafi hai, jaise demo-token-id, jo placeholder hai. Store value inject karta hai. Echo se token dikhana bhi leak hai, kyunki build log team ke saamne hota hai. Sample mein demo shabd asli key ki jagah nahi hai.
:::
