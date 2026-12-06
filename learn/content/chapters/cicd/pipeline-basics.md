---
title: "Pipeline basics"
slug: pipeline-basics
section: cicd
code: none
description: "Pipeline kya hai, CI aur CD ka farak, aur failed step agla step kyun rok deta hai."
tags: [pipeline, ci, cd, devops]
---

## Introduction

Ek pipeline ek automatic path hai jo ek code change ko compile, test, aur package tak ek fixed order mein le jaati hai, taaki har change par wahi checks chalen. Agla step tabhi start hota hai jab pichla step pass ho, isliye failed test us jar ko nahi banne deta jise koi baad mein ship kar de. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Is chapter mein aap pipeline padhna seekhoge, Jenkins install nahi karoge. Continuous Integration, ya CI, ka matlab hai chhote changes ko baar baar merge karke pipeline se test karna. Continuous Delivery ka matlab hai tested file ko deploy ke liye ready rakhna, aur Continuous Deployment ka matlab hai deploy bhi automatic ho. Artifact woh file hai jo pipeline save karti hai, jaise ek jar, taaki baad wala step wahi file use kare. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

## 1. Fixed order

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Fixed order
subtitle: Jaise Swiggy ek order ticket dikhaye
nodes: Change | Build | Test
captions: change | build | test
pill: ok | focus
step: 1. Change | Naya commit line mein aata hai. | focus: 0
step: 2. Build | Build us commit ko compile karti hai. | focus: 1
step: 3. Test | Test tabhi chalta hai jab build pass ho. | focus: 2
:::

### 1.1 Change, build, test

:::steps
title: Change, build, test
subtitle: Jaise Swiggy aur Change, build, test
nodes: Change | Build | Test
captions: change | build | test
pill: ok | focus
step: 1. Change | Naya commit line mein aata hai. | focus: 0
step: 2. Build | Build us commit ko compile karti hai. | focus: 1
step: 3. Test | Test tabhi chalta hai jab build pass ho. | focus: 2
:::

Order hamesha upar se neeche padho: pehle change, phir build, phir test. Yeh order isliye fixed hai kyunki test us code pe chalna chahiye jo abhi compile hua hai, kisi purani folder pe nahi. Demo order service mein commit aata hai, compile hota hai, aur unit tests usi output pe chalte hain. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

Agar aap test ko build se pehle rakh doge to aap purana class file check karoge aur naya bug chhoot jayega. Isliye pipeline mein steps ko apni marzi se mat ulta karo. Ek chhoti list likho: compile, unit test, package. Jab tak yeh teen naam seedhe na hon, file ko ready mat maano. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

### 1.2 A failed step stops the line

:::steps
title: A failed step stops the line
subtitle: Jaise Swiggy aur A failed step stops the line
nodes: Pass | Fail | Next
captions: pass | fail | next
pill: ok | focus
step: 1. Pass | Pass ka matlab agla step chal sakta hai. | focus: 0
step: 2. Fail | Fail par line ruk jaati hai. | focus: 1
step: 3. Next | Next step tab tak idle rehta hai. | focus: 2
:::

Jab unit test fail hota hai to package step start nahi hota. Yeh rukna hi pipeline ka sabse useful hissa hai, kyunki tooti hui jar kabhi artifact nahi banti. Socho kitchen mein cook ne order galat bola: packer bag pack nahi karta, ticket wapas jaati hai. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

Log kabhi kabhi failed step ko skip karke aage badh jaate hain, aur wahi galti customer tak pahunchti hai. Aap aisa mat karo. Failure ka message padho, code theek karo, aur pipeline dubara chalao. Jab tak wahi step green na ho, agla step tumhare liye band hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

## 2. CI and the two CD words

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: CI and the two CD words
subtitle: Jaise Swiggy roz ka chhota change dikhaye
nodes: Commit | Merge | Check
captions: commit | merge | check
pill: ok | focus
step: 1. Commit | Chhota commit roz aata hai. | focus: 0
step: 2. Merge | Merge se code ek saath hota hai. | focus: 1
step: 3. Check | Pipeline us merge ko check karti hai. | focus: 2
:::

### 2.1 Continuous integration

:::steps
title: Continuous integration
subtitle: Jaise Swiggy aur Continuous integration
nodes: Commit | Merge | Check
captions: commit | merge | check
pill: ok | focus
step: 1. Commit | Chhota commit roz aata hai. | focus: 0
step: 2. Merge | Merge se code ek saath hota hai. | focus: 1
step: 3. Check | Pipeline us merge ko check karti hai. | focus: 2
:::

CI ka matlab hai aap lambi alag branch ko hafton tak mat chhupao. Chhota change merge karo aur pipeline ko test karne do. Yeh isliye kaam karta hai kyunki chhota diff padhna aasan hai, aur fail hua test turant usi change ki taraf ishara karta hai. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Agar paanch log alag se kaam karke ek din mein merge karte hain to conflicts aur chhupe hue bugs ek saath aate hain. CI unhe roz thoda thoda karke pakadta hai. Demo order service mein har pull request par wahi test command chalti hai, kisi ke laptop ke alag command pe nahi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

### 2.2 Delivery and deployment

:::steps
title: Delivery and deployment
subtitle: Jaise Swiggy aur Delivery and deployment
nodes: Artifact | Ready | Deploy
captions: artifact | ready | deploy
pill: ok | focus
step: 1. Artifact | Artifact wahi tested file hai. | focus: 0
step: 2. Ready | Ready ka matlab deploy ho sakti hai. | focus: 1
step: 3. Deploy | Deploy ka matlab users tak jaana. | focus: 2
:::

Continuous Delivery mein pipeline artifact ko itna aage le jaati hai ki deploy ek socha hua click reh jaata hai. Continuous Deployment mein woh click bhi pipeline karti hai. Dono ko ek hi CD mat bulao, kyunki interview mein yeh farak seedha sawal hota hai. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Beginner ke liye pehla target delivery hai: test pass ho, artifact save ho, aur deploy ka button alag ho. Automatic deploy tab add karna jab aap failure ko jaldi rollback kar sako. Jab tak rollback clear nahi hai, har deploy ko ek insaan ki haan chahiye. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

## 3. What stays out of the file

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What stays out of the file
subtitle: Jaise Swiggy ek khali secret box dikhaye
nodes: File | Secret | Store
captions: file | secret | store
pill: ok | focus
step: 1. File | File git mein rehti hai. | focus: 0
step: 2. Secret | Secret file mein nahi likhte. | focus: 1
step: 3. Store | Store credential ko alag rakhta hai. | focus: 2
:::

### 3.1 No secrets in git

:::steps
title: No secrets in git
subtitle: Jaise Swiggy aur No secrets in git
nodes: File | Secret | Store
captions: file | secret | store
pill: ok | focus
step: 1. File | File git mein rehti hai. | focus: 0
step: 2. Secret | Secret file mein nahi likhte. | focus: 1
step: 3. Store | Store credential ko alag rakhta hai. | focus: 2
:::

Pipeline file git mein jaati hai, isliye usme password, token, ya private key mat likho. Jo bhi git history mein ek baar chala gaya, use mitaana mushkil hai. Credential ka naam rakh sakte ho, jaise demo-token-id, lekin value Jenkins ke credential store mein rehti hai. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

Log mein secret print karna bhi wahi galti hai, kyunki build log aksar team ke saamne hota hai. Echo se token mat dikhao. Agar sample file mein koi value demo hai to samajh lo woh placeholder hai, asli key nahi. Apni key wahan paste mat karna. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

### 3.2 Demo names stay obvious

:::steps
title: Demo names stay obvious
subtitle: Jaise Swiggy aur Demo names stay obvious
nodes: Demo | Real | Replace
captions: demo | real | replace
pill: ok | focus
step: 1. Demo | Demo naam fake hona chahiye. | focus: 0
step: 2. Real | Real naam baad mein aata hai. | focus: 1
step: 3. Replace | Replace tab karo jab tool install ho. | focus: 2
:::

Sample mein job ka naam hello-pipeline hai, aur branch main hai. Yeh naam seekhne ke liye hain, kisi company ke andar ka naam nahi. Jab aap apni repo mein copy karo to naam badal dena, lekin pehle shape samajh lo: trigger, job, phir steps. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

Agar naam itna asli lage ki koi use production samajh le, to woh dangerous copy ban jaati hai. Isliye demo, example, ya placeholder shabd file mein rehne do jab tak aap sirf padh rahe ho. Tool chalane se pehle har naam ek baar check karo. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

## 4. How you read the sample

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: How you read the sample
subtitle: Jaise Swiggy ek chhoti workflow file dikhaye
nodes: Name | Job | Step
captions: name | job | step
pill: ok | focus
step: 1. Name | Name file ko pehchanta hai. | focus: 0
step: 2. Job | Job ek runner pe chalti hai. | focus: 1
step: 3. Step | Step ek command hai. | focus: 2
:::

### 4.1 Top to bottom

:::steps
title: Top to bottom
subtitle: Jaise Swiggy aur Top to bottom
nodes: Name | Job | Step
captions: name | job | step
pill: ok | focus
step: 1. Name | Name file ko pehchanta hai. | focus: 0
step: 2. Job | Job ek runner pe chalti hai. | focus: 1
step: 3. Step | Step ek command hai. | focus: 2
:::

Neeche wali file ek chhoti GitHub Actions workflow hai. Upar name hai, phir trigger workflow_dispatch hai, matlab koi insaan use haath se start karta hai. Phir ek job hai jo ubuntu-latest runner pe chalti hai, aur do steps echo se build aur test likhte hain. Syntax ka page yahan hai: [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions). File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Echo asli compile nahi karta. Woh isliye hai taaki aap step ka order dekh sako bina kisi tool ke. Jab aap apni repo mein jao to echo ki jagah apna test command laga dena. Jab tak order clear na ho, bada tool mat jodna. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

### 4.2 Example output is not a live run

:::steps
title: Example output is not a live run
subtitle: Jaise Swiggy aur Example output is not a live run
nodes: File | Log | Compare
captions: file | log | compare
pill: ok | focus
step: 1. File | File text hai. | focus: 0
step: 2. Log | Log example hai. | focus: 1
step: 3. Compare | Compare tab karo jab tool ho. | focus: 2
:::

Output fence mein jo lines hain woh example hain. Is site ne GitHub ko call nahi kiya, aur aapka laptop bhi yahan se workflow nahi chala raha. Aap lines ko file ke steps se match karo: pehli line build step hai, doosri test step hai. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Jab aap khud workflow chalaoge tab log lamba hoga, timestamps honge, aur runner ka setup dikhega. Example ko us pure log ka substitute mat samajhna. Use sirf itna dekhna hai ki kaun sa step kaun sa message deta hai. Extra lines aayengi, order wahi rehna chahiye. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

## 5. Commands aur config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Jaise Swiggy config file padhe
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
subtitle: Jaise Swiggy config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh GitHub Actions workflow asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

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

Example output, CI mein nahi chalta:

```output
build step
test step
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Swiggy ek command chalaye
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
line: A pipeline runs the same checks on every change. | Har change pe wahi checks, yeh line bolo.
line: If the test fails, the next step does not start. | Fail par agla step band hai.
line: Continuous integration means small merges and a shared test. | CI chhote merge aur ek shared test hai.
line: Continuous delivery keeps a tested artifact ready to deploy. | Delivery mein artifact ready rehti hai.
line: Continuous deployment lets the pipeline deploy on its own. | Deployment mein pipeline khud deploy karti hai.
line: I will not put a token value in the pipeline file. | Token ki value file mein nahi likhni.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Fixed order.** Order hamesha upar se neeche padho: pehle change, phir build, phir test. Yeh order isliye fixed hai kyunki test us code pe chalna chahiye jo abhi compile hua hai, kisi purani folder pe nahi. Demo order service mein commit aata hai, compile hota hai, aur unit tests usi output pe chalte hain. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.
- **2. CI and the two CD words.** CI ka matlab hai aap lambi alag branch ko hafton tak mat chhupao. Chhota change merge karo aur pipeline ko test karne do. Yeh isliye kaam karta hai kyunki chhota diff padhna aasan hai, aur fail hua test turant usi change ki taraf ishara karta hai. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.
- **3. What stays out of the file.** Pipeline file git mein jaati hai, isliye usme password, token, ya private key mat likho. Jo bhi git history mein ek baar chala gaya, use mitaana mushkil hai. Credential ka naam rakh sakte ho, jaise demo-token-id, lekin value Jenkins ke credential store mein rehti hai. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.
- **4. How you read the sample.** Neeche wali file ek chhoti GitHub Actions workflow hai. Upar name hai, phir trigger workflow_dispatch hai, matlab koi insaan use haath se start karta hai. Phir ek job hai jo ubuntu-latest runner pe chalti hai, aur do steps echo se build aur test likhte hain. Syntax ka page yahan hai: [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions). File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

## Practice Questions

1. Pipeline ko ek line mein kaise define karoge?

:::answer
**Jawab:** Pipeline ek fixed automatic order hai jo change ko build aur test se guzaarti hai.

1. Pehle bolo ki order fixed hai.
2. Phir bolo ki fail par agla step nahi chalta.
3. Akhri mein artifact ka naam ek file ke roop mein lo.

**Edges:** Sirf scripts ki list pipeline nahi hai agar koi step fail hone par bhi aage chalta rahe.
:::

2. CI aur lambi private branch mein kya farak hai?

:::answer
**Jawab:** CI chhote changes ko roz merge karke turant test karta hai.

1. Chhota diff dikhao.
2. Wahi test command har pull request pe rakho.
3. Hafton ka alag kaam ek din mein mat jodo.

**Edges:** Bahut chhoti repo mein bhi ek shared test command CI ka hisa hai.
:::

3. Continuous Delivery aur Continuous Deployment alag kyun hain?

:::answer
**Jawab:** Delivery artifact ko ready rakhti hai. Deployment use users tak bhejti hai.

1. Artifact ko tested file bolo.
2. Delivery mein deploy ka click alag rehta hai.
3. Deployment mein pipeline woh click khud karti hai.

**Edges:** Automatic deploy tab hi safe hai jab rollback clear ho.
:::

4. Failed unit test ke baad package step kyun nahi chalna chahiye?

:::answer
**Jawab:** Kyunki warna tooti hui jar artifact ban jaati hai.

1. Fail ko gate maano.
2. Package ko tab tak band rakho.
3. Fix ke baad poori pipeline dubara chalao.

**Edges:** Skip karke green dikhana asli pass nahi hai.
:::

5. Pipeline file mein token ki value kyun nahi likhte?

:::answer
**Jawab:** File git mein jaati hai, aur git history se secret mitaana mushkil hai.

1. Sirf credential id rakho.
2. Value store mein rakho.
3. Log mein token echo mat karo.

**Edges:** Demo-token-id ek placeholder id hai, asli secret nahi.
:::

6. Example output ko live run se alag kaise pehchanoge?

:::answer
**Jawab:** Example chhota hota hai aur site ne tool start nahi kiya hota.

1. File ke steps se lines match karo.
2. Timestamps ki ummeed mat rakho.
3. Apne run mein extra setup lines aayengi.

**Edges:** Order match hona chahiye, har extra log line match hona zaroori nahi.
:::

## Assignment

Paper pe demo order service ki char stage likho: compile, unit test, package, aur deploy. Har stage ke neeche ek line likho ki woh kya file banati hai ya kya check karti hai. Unit test ke fail hone par kaun si stage band ho jaati hai, woh alag se mark karo. Credential ki value mat likho, sirf itna likho ki token store mein rahega. Aakhir mein CI aur Continuous Delivery ko apne shabdon mein do alag lines mein likho, taaki dono CD words mix na hon.

## Q&A

:::qa
Interview mein pipeline ko kaise explain karoge?
---
Main bolunga ki pipeline ek automatic fixed order hai jo har code change ko compile, test, aur package se le jaata hai. Agla step tabhi chalta hai jab pichla step pass ho, isliye failed test aage ki file nahi banne deta.

Phir main CI ko chhote roz ke merges se jodunga, aur CD ke do matlab alag rakhunga: delivery mein artifact ready rehta hai, deployment mein deploy automatic hota hai. Main yeh bhi bolunga ki secret file mein nahi, credential store mein rehta hai.
:::

:::qa
Agar test fail ho aur koi package step chala de to kya hota hai?
---
Tooti hui jar artifact ban sakti hai, aur baad wala deploy usi file ko uthha leta hai. Problem yeh hai ki log green package dekh kar soch lete hain ki tests pass the, jabki tests skip ho chuke hote hain.

Sahi pipeline package ko tab tak start nahi karti. Aap failure padhte ho, code theek karte ho, aur poori line dubara chalate ho. Skip karke aage badhna pipeline ko list of scripts bana deta hai.
:::

:::qa
CI roz chhote merge se kaise madad karta hai?
---
Chhota diff padhna aasan hota hai, aur fail hua test usi change pe rukta hai. Lambi alag branch mein paanch din ke bugs ek saath aate hain, isliye pata nahi chalta kaun sa change responsible hai.

Shared test command bhi zaroori hai. Agar har laptop pe alag command chale to CI ka fayda nahi milta. Pull request par wahi command honi chahiye jo team ne file mein likhi hai.
:::

:::qa
Delivery aur deployment ko ek word kyun nahi bolna chahiye?
---
Dono ko CD keh dete hain, lekin kaam alag hai. Delivery tested artifact ko ready rakhti hai aur deploy ka faisla insaan ke paas chhod sakti hai. Deployment woh faisla pipeline ko de deti hai.

Agar aap rollback nahi samajhte aur phir bhi automatic deploy laga dete ho to ek kharab release users tak chala jaata hai. Beginner pehle delivery seekhe, phir deployment.
:::

:::qa
Secret ko pipeline file se door kyun rakhte hain?
---
File git mein commit hoti hai. Ek baar push ke baad history, forks, aur logs us value ko pakad sakte hain. Sirf credential id file mein likhna kaafi hai, value store inject karta hai.

Print karna bhi leak hai. Build log team ke saamne hota hai. Sample files mein demo shabd isliye rehta hai taaki koi asli key wahan paste na kar de.
:::

:::qa
Example output ko padhte waqt kaun si galti hoti hai?
---
Woh samajh lete hain ki site ne workflow chala diya aur yeh poora log hai. Asal mein output chhota example hai jo steps se match karta hai. Live run mein timestamps aur setup lines extra hoti hain.

Sahi tareeka yeh hai ki aap har example line ko file ke ek step se jodo. Order match karo. Jab tool install ho tab khud chala kar compare karo, yahan se nahi.
:::

