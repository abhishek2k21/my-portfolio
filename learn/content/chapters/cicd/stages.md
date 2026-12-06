---
title: "Stages and when"
slug: stages
section: cicd
code: none
description: "Stage named phase hai, aur when batata hai ki woh phase kis branch pe chale."
tags: [jenkins, stage, when, branch]
---

## Introduction

Stage pipeline ka named phase hota hai, jaise Test ya Deploy. Log mein wahi naam dikhta hai, isliye naam kaam bataye. when block stage ke andar yeh faisla karta hai ki yeh phase is run mein chale ya skip ho. Sample mein Deploy tabhi chalta hai jab branch main ho. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

Test stage pehle hai aur uspe when nahi hai, isliye woh har branch pe chalega. Deploy uske baad hai, taaki bina test ke deploy is file mein ho hi na sake. Yeh page Jenkins start nahi karti. Syntax [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) pe when aur stage ke neeche likha hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

## 1. Named phases

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Named phases
subtitle: Jaise Paytm do phase dikhaye
nodes: Test | When | Deploy
captions: test | when | deploy
pill: ok | focus
step: 1. Test | Test pehle chalta hai. | focus: 0
step: 2. When | When branch check karta hai. | focus: 1
step: 3. Deploy | Deploy sirf main pe. | focus: 2
:::

### 1.1 Test then Deploy

:::steps
title: Test then Deploy
subtitle: Jaise Paytm aur Test then Deploy
nodes: Test | When | Deploy
captions: test | when | deploy
pill: ok | focus
step: 1. Test | Test pehle chalta hai. | focus: 0
step: 2. When | When branch check karta hai. | focus: 1
step: 3. Deploy | Deploy sirf main pe. | focus: 2
:::

Order file mein jo likha hai wahi run ka order hai: pehle Test, phir Deploy. Aap Deploy ko upar rakh doge to test se pehle deploy ho sakta hai, jo is lesson ka ulta hai. Demo order service mein pehle unit tests, phir kahin bhejna. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Stage ka naam log ka title hota hai. Test aur Deploy chhote aur saaf hain. Doosra stage bhi Test naam ka mat rakho, warna log mein do same titles honge aur pata nahi chalega kaun fail hua. Ek phase, ek naam. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

### 1.2 Skip is not delete

:::steps
title: Skip is not delete
subtitle: Jaise Paytm aur Skip is not delete
nodes: Run | Skip | Log
captions: run | skip | log
pill: ok | focus
step: 1. Run | Run ka matlab stage chala. | focus: 0
step: 2. Skip | Skip ka matlab condition false thi. | focus: 1
step: 3. Log | Log mein skip dikhta hai. | focus: 2
:::

Jab branch main nahi hoti, Deploy stage skip hoti hai. Skip ka matlab file se stage hatna nahi hai. Woh run mein nahi chali. Log mein skipped dikhna sahi hai, error nahi. Feature branch pe deploy nahi hona chahiye is sample ke hisaab se. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Test skip nahi hota kyunki uspe when nahi hai. Yeh jaan boojh kar hai. Har pull request pe tests chalne chahiye, chahe deploy na ho. Agar test bhi sirf main pe chale to feature branch pe bug chhup jaata hai aur merge ke din phatata hai. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

## 2. when branch main

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: when branch main
subtitle: Jaise Paytm sirf main branch dikhaye
nodes: Branch | Main | Other
captions: branch | main | other
pill: ok | focus
step: 1. Branch | Branch ka naam aata hai. | focus: 0
step: 2. Main | Main pe deploy chalta hai. | focus: 1
step: 3. Other | Other pe deploy skip hota hai. | focus: 2
:::

### 2.1 The condition

:::steps
title: The condition
subtitle: Jaise Paytm aur The condition
nodes: Branch | Main | Other
captions: branch | main | other
pill: ok | focus
step: 1. Branch | Branch ka naam aata hai. | focus: 0
step: 2. Main | Main pe deploy chalta hai. | focus: 1
step: 3. Other | Other pe deploy skip hota hai. | focus: 2
:::

when { branch 'main' } declarative syntax hai. Jenkins us run ki branch ko main se compare karta hai. Match ho to steps chalte hain. Match na ho to stage skip hoti hai aur baaki pipeline aage badh sakti hai agar koi stage baaki ho. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

String 'main' aapki default branch se match honi chahiye. Kuch repos master use karti hain. File mein jo naam hai woh git ki default branch se alag ho to deploy kabhi nahi chalega aur aap sochoge Jenkins toota hai. Pehle branch ka naam check karo. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

### 2.2 Not a full lock

:::steps
title: Not a full lock
subtitle: Jaise Paytm aur Not a full lock
nodes: When | Git | People
captions: when | git | people
pill: ok | focus
step: 1. When | When file ka rule hai. | focus: 0
step: 2. Git | Git branch ko protect karta hai. | focus: 1
step: 3. People | People phir bhi force push kar sakte hain agar lock na ho. | focus: 2
:::

when branch main ek pipeline rule hai, git ka lock nahi. Koi insaan locally main pe merge karke bhi run chala sakta hai agar repo allow kare. Asli rok branch protection hai: review, aur direct push band. Dono cheezein alag hain. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

File ko security ka poora jawab mat banao. Woh yeh kehti hai ki is pipeline mein deploy stage sirf main pe chalegi. Kaun main pe code daal sakta hai, yeh git settings batati hain. Interview mein dono layers bolo. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

## 3. Order is the safety

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Order is the safety
subtitle: Jaise Paytm test se pehle deploy nahi dikhaye
nodes: Fail | Stop | Deploy
captions: fail | stop | deploy
pill: ok | focus
step: 1. Fail | Fail test stage mein hota hai. | focus: 0
step: 2. Stop | Stop pipeline ko rokta hai. | focus: 1
step: 3. Deploy | Deploy start nahi hota. | focus: 2
:::

### 3.1 Fail closes deploy

:::steps
title: Fail closes deploy
subtitle: Jaise Paytm aur Fail closes deploy
nodes: Fail | Stop | Deploy
captions: fail | stop | deploy
pill: ok | focus
step: 1. Fail | Fail test stage mein hota hai. | focus: 0
step: 2. Stop | Stop pipeline ko rokta hai. | focus: 1
step: 3. Deploy | Deploy start nahi hota. | focus: 2
:::

Agar Test stage fail hoti hai to Deploy start nahi hona chahiye, chahe branch main ho. Pipeline ka default yahi hai jab aap failure ko ignore nahi karte. Isliye deploy ko test ke baad rakha hai. Main branch bhi kharab test ke saath ship nahi honi chahiye. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Kuch log catchError ya currentBuild.result ko badal kar aage badh jaate hain. Shuruat mein woh shortcuts mat likho. Pehle seedha fail-stop seekho. Jab aap jaan boojh kar ek optional check chahiye, tab hi usse alag stage mein skippable banao, deploy ko nahi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

### 3.2 Parallel comes later

:::steps
title: Parallel comes later
subtitle: Jaise Paytm aur Parallel comes later
nodes: One | Two | Later
captions: one | two | later
pill: ok | focus
step: 1. One | One line abhi serial hai. | focus: 0
step: 2. Two | Two stages ek saath baad mein ho sakti hain. | focus: 1
step: 3. Later | Later parallel seekhna. | focus: 2
:::

Parallel ka matlab do stages ek saath chalna, jaise unit tests aur ek style check. Yeh tab useful hai jab dono ek doosre ka result na maangte hon. Deploy ko tests ke parallel mein mat rakho, kyunki deploy ko test ke result ki zaroorat hai. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Is sample mein parallel block nahi hai, jaan boojh kar. Serial file padhna aasan hai. Jab aap serial order aur when dono bina galti ke padh lo, tab parallel add karna. Pehle do stage ki file ko braces samet kar stable rakho. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

## 4. Read this file

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Read this file
subtitle: Jaise Paytm when wali Jenkinsfile dikhaye
nodes: Agent | Test | When
captions: agent | test | when
pill: ok | focus
step: 1. Agent | Agent any shuruat hai. | focus: 0
step: 2. Test | Test bina when ke hai. | focus: 1
step: 3. When | When deploy ko main pe rokta hai. | focus: 2
:::

### 4.1 Line by line

:::steps
title: Line by line
subtitle: Jaise Paytm aur Line by line
nodes: Agent | Test | When
captions: agent | test | when
pill: ok | focus
step: 1. Agent | Agent any shuruat hai. | focus: 0
step: 2. Test | Test bina when ke hai. | focus: 1
step: 3. When | When deploy ko main pe rokta hai. | focus: 2
:::

File mein agent any hai, phir Test stage bina when ke, phir Deploy stage jisme when branch main hai, phir echo. Echo yahan asli deploy nahi hai. Woh dikhata hai ki step when ke andar nahi, steps ke andar hai. when aur steps alag blocks hain. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

Example output unit tests aur deploy only from main dikhata hai, phir Finished SUCCESS. Yeh tab wala example hai jab branch main ho. Feature branch pe doosri line nahi aani chahiye, stage skip honi chahiye. Yahan koi live branch check nahi hua. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

### 4.2 What you replace

:::steps
title: What you replace
subtitle: Jaise Paytm aur What you replace
nodes: Echo | Command | Branch
captions: echo | command | branch
pill: ok | focus
step: 1. Echo | Echo placeholder hai. | focus: 0
step: 2. Command | Command baad mein aayegi. | focus: 1
step: 3. Branch | Branch naam git se match karo. | focus: 2
:::

Apni repo mein echo ki jagah test command aur deploy command tab likhna jab agent pe tools hon. when ki branch string ko apni default branch se match karna. Secret deploy command mein mat likhna. Credential id alag chapter ka topic hai, value phir bhi file mein nahi aani chahiye. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

Agar aap deploy ko test se pehle kar doge to yeh file ka sabak khatam ho jaata hai. Copy ke baad order dobara padho. Phir ek feature branch ka naam soch kar bolo: Test chalegi, Deploy skip hogi. Yeh ek minute ka check hai jo badi galti rokta hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

## 5. Commands aur config

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Jaise Paytm config file padhe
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
subtitle: Jaise Paytm config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh Jenkinsfile with when asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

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

Example output, CI mein nahi chalta:

```output
unit tests
deploy only from main
Finished: SUCCESS
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Paytm ek command chalaye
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
line: Test runs on every branch. Deploy runs only on main. | Test har branch pe, deploy sirf main pe.
line: A skip is not a failure. | Skip failure nahi hota.
line: when is not branch protection. | when branch protection nahi hai.
line: If Test fails, Deploy does not start. | Test fail ho to Deploy start nahi hota.
line: Do not put Deploy in parallel with Test. | Deploy ko Test ke parallel mein mat rakho.
line: The example output is the main branch case. | Example output main branch ka case hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Named phases.** Order file mein jo likha hai wahi run ka order hai: pehle Test, phir Deploy. Aap Deploy ko upar rakh doge to test se pehle deploy ho sakta hai, jo is lesson ka ulta hai. Demo order service mein pehle unit tests, phir kahin bhejna. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.
- **2. when branch main.** when { branch 'main' } declarative syntax hai. Jenkins us run ki branch ko main se compare karta hai. Match ho to steps chalte hain. Match na ho to stage skip hoti hai aur baaki pipeline aage badh sakti hai agar koi stage baaki ho. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.
- **3. Order is the safety.** Agar Test stage fail hoti hai to Deploy start nahi hona chahiye, chahe branch main ho. Pipeline ka default yahi hai jab aap failure ko ignore nahi karte. Isliye deploy ko test ke baad rakha hai. Main branch bhi kharab test ke saath ship nahi honi chahiye. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.
- **4. Read this file.** File mein agent any hai, phir Test stage bina when ke, phir Deploy stage jisme when branch main hai, phir echo. Echo yahan asli deploy nahi hai. Woh dikhata hai ki step when ke andar nahi, steps ke andar hai. when aur steps alag blocks hain. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

## Practice Questions

1. Is file mein Test har branch pe kyun chalti hai?

:::answer
**Jawab:** Kyunki Test stage pe when block nahi hai.

1. when na ho to stage chalti hai.
2. Pull request pe tests chahiye.
3. Deploy alag stage mein hai.

**Edges:** Agar test bhi sirf main pe ho to feature branch pe bug chhupta hai.
:::

2. when { branch 'main' } false ho to kya hota hai?

:::answer
**Jawab:** Deploy stage skip hoti hai, file se gayab nahi hoti.

1. Skip ko error mat bolo.
2. Log mein skipped dekhna sahi hai.
3. Test phir bhi chalti hai.

**Edges:** Branch naam master ho aur file main kehe to deploy kabhi nahi chalega.
:::

3. when branch protection ka substitute kyun nahi hai?

:::answer
**Jawab:** when pipeline ka rule hai. Kaun main pe push kar sakta hai, yeh git batata hai.

1. File deploy ko main pe limit karti hai.
2. Git review aur direct push band karta hai.
3. Interview mein dono layers bolo.

**Edges:** Local merge ke baad bhi run tab chalegi jab repo allow kare.
:::

4. Deploy ko Test ke parallel mein kyun nahi rakhte?

:::answer
**Jawab:** Deploy ko test ke result ki zaroorat hai.

1. Parallel tab jab result share na ho.
2. Style check tests ke saath chal sakta hai.
3. Is sample mein parallel nahi hai.

**Edges:** Serial file pehle stable rakho, phir parallel socho.
:::

5. Test fail ho aur branch main ho to Deploy kyun rukta hai?

:::answer
**Jawab:** Failure ko ignore na karo to agla stage start nahi hota.

1. Order test phir deploy hai.
2. Main bhi kharab test ship nahi karti.
3. catchError shuruat mein mat likho.

**Edges:** Optional check ko alag stage banao, deploy ko skippable mat banao.
:::

6. Example output kis branch ka case hai?

:::answer
**Jawab:** Main branch ka case, jisme dono echo lines dikhti hain.

1. Feature branch pe deploy line nahi aani chahiye.
2. Yahan live check nahi hua.
3. Echo asli deploy nahi hai.

**Edges:** when aur steps alag blocks hain.
:::

## Assignment

Paper pe wohi do stage likho: Test bina when ke, Deploy with when branch main. Feature branch release/demo ke liye ek chhota table banao jisme likho kaun si stage chalegi aur kaun si skip hogi. Phir ek line likho ki branch protection alag se kyun chahiye. Echo ko command se replace mat karo is assignment mein. Braces ka count likh dena.

## Q&A

:::qa
Stage aur when ka relation kya hai?
---
Stage named phase hai. when usi stage ke andar ka faisla hai ki yeh run mein phase chale ya skip ho. when steps ke andar nahi likha jaata, steps ke bagal mein hota hai.

Sample mein Test ke paas when nahi hai aur Deploy ke paas branch main hai. Isse tests har branch pe rehte hain aur deploy ek branch pe simat ta hai. Naam log mein title banta hai, isliye do stage ka naam same mat rakho.
:::

:::qa
Skip aur failure mein farak kya hai?
---
Skip ka matlab condition false thi, jaise branch main nahi hai. Yeh expected ho sakta hai. Failure ka matlab step chala aur galat nikla, jaise test assertion toota.

Feature branch pe Deploy skipped dikhe to file sahi kaam kar rahi hai. Test red ho to code ya command theek karo, when ko hatao mat. Dono messages ko ek mat samajhna.
:::

:::qa
Branch string galat ho to kya dikhta hai?
---
Agar git ki branch master hai aur file main kehti hai to Deploy hamesha skip hogi. Log mein error ki jagah skip dikhega, isliye log theek lag sakta hai jabki deploy kabhi hua hi nahi.

Pehla check branch ka naam hai, Jenkins ko restart nahi. File ki string aur default branch ko ek line mein likh kar compare karo. Match ke bina when kabhi true nahi hota.
:::

:::qa
Pipeline rule aur git protection alag kyun hain?
---
when yeh kehta hai ki is job mein deploy stage kis branch pe chale. Woh yeh nahi rokta ki kaun us branch pe commit daal sakta hai. Woh git ka branch protection hai: review aur direct push ka band hona.

Interview mein sirf when bol dena adhura hai. Bolo ki file stage ko limit karti hai aur git branch ko protect karta hai. Ek ke bina doosra chhoot jaata hai.
:::

:::qa
Parallel ko is chapter mein kyun nahi dikhaya?
---
Serial order aur when pehle stable hone chahiye. Parallel do independent stages ke liye hai, jaise tests aur style check. Deploy tests ka result maangta hai, isliye usse parallel mein nahi rakhte.

Sample jaan boojh kar serial hai taaki braces aur when ek saath padhe ja sakein. Jab yeh file bina galti ke samajh aa jaye, tab parallel add karna. Pehle fail-stop seekho.
:::

:::qa
Example output feature branch ke liye kyun galat hoga?
---
Example dono echo lines dikhata hai, jo main branch ka case hai. Feature branch pe deploy only from main print nahi hona chahiye, kyunki when false hai aur stage skip hai.

Yahan live Jenkins ne branch check nahi kiya. Output padhne ka sample hai. Apni run pe branch ke hisaab se doosri line ki maujoodgi check karna.
:::

