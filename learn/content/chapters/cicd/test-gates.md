---
title: "Test gates"
slug: test-gates
section: cicd
code: none
description: "Test command red gate hai, aur junit step report publish karke unstable mark karta hai."
tags: [jenkins, junit, tests, gate]
---

## Introduction

Test gate woh check hai jiske bina aage badhna mana hai. Do hisse hain. Pehla, test command khud non-zero exit de jab assertion fail ho, taaki sh step build ko red kare. Doosra, junit step XML report publish kare taaki log mein yeh dikhe kaun sa test toota. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Jenkins ka junit step, default pe, failed tests pe build ko unstable mark karta hai, failed nahi. Missing ya empty report pe build fail hoti hai jab tak aap allowEmptyResults true na kar do. Shuruat mein woh option mat chhedo. Sample mein echo placeholder hai aur path build/test-results/*.xml hai. Yahan koi test suite nahi chalti. Step reference [junit](https://www.jenkins.io/doc/pipeline/steps/junit/) pe hai. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

## 1. Two different signals

### 1.1 Exit code is red

Gradle ya Maven test command jab fail hoti hai to process non-zero exit karti hai. sh step us exit ko build failure maanta hai. Yeh red gate hai. Sirf XML file bana kar command ko zero exit de doge to pipeline aage badh sakti hai, jo galat hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

Sample mein echo 'run unit tests' hai, asli gradle nahi, kyunki yeh page tool start nahi karti. Aap shape dekh rahe ho: pehle command, phir junit publish. Apni repo mein echo ki jagah wahi command likhna jo fail pe non-zero deti ho. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

### 1.2 junit marks unstable

junit 'build/test-results/*.xml' report ko Jenkins UI mein laata hai. Agar report mein ek bhi failure ho to default build unstable hoti hai, jab tak skipMarkingBuildUnstable na laga ho. Unstable ka matlab yellow hai: publish hua, lekin result saaf nahi. Ise red exit code ka replacement mat samajhna. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Dono signals ek saath rakho. Command red kare, junit detail dikhaye. Sirf unstable pe depend karoge to koi step unstable ko success ki tarah aage badha sakta hai. Shuruat mein default chhod do aur command ka exit code tight rakho. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

## 2. Empty is not green

### 2.1 Missing files fail

allowEmptyResults default false hota hai. Matlab report file missing ho ya result empty ho to build fail hoti hai. Yeh isliye accha hai kyunki test command bhool jaane par bhi pipeline green nahi dikhti. Khali folder ko pass mat kehna. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Jab aap allowEmptyResults true kar dete ho to misconfigured job chhup jaati hai. Docs yahi kehte hain ki yeh setting galti pakadna mushkil bana deti hai. Is sample mein option likha hi nahi, taaki default fail rahe. Path galat ho to build red honi chahiye. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

### 2.2 A skipped suite

Agar filter itna sakht ho ki zero tests chalen, to green dekh kar khush mat hona. Gate ko kam se kam ek expected count chahiye, chahe woh aapka apna check ho. Sample number yahan nahi diya gaya kyunki yeh live suite nahi hai. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Demo order service mein socho ki checkout test file delete ho gayi aur command phir bhi zero ke saath exit ho gayi. XML empty hogi. Default junit us empty result pe fail karega. Us fail ko ignore mat karna, kyunki khali XML success nahi hoti. Test file wapas lao. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

## 3. Where the report sits

### 3.1 The glob

Gradle surefire aksar build/test-results ke neeche XML likhta hai, lekin aapka layout alag ho sakta hai. Glob wahi honi chahiye jahan tool likhta hai. Galat glob missing file jaisa dikhta hai aur default pe build fail hoti hai. Pehle ek local run mein path dekh lo. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

Glob mein non-report files mat daalna. Jenkins docs kehte hain ki pattern sirf report files pe ho. Sample path build/test-results/*.xml ek common shape hai, aapki company ka private path nahi. Copy karte waqt apna folder lagana. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

### 3.2 Publish after the command

Order yeh hai: tests chalao, XML banne do, phir junit se publish karo. Publish ko pehle rakhoge to file abhi hai hi nahi. Sample mein echo pehle hai aur junit baad mein, taaki yeh order dikhe. Echo XML nahi banata, yeh jaan lo. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Agar command fail ho kar sh stage ko red kar de, phir bhi aap report publish karna chahte ho to post ya catch ke baare mein baad mein padhna. Shuruat mein seedha order rakho. Pehle red gate, phir report. Dono ko ek step mein mat uljhao. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

## 4. Read the sample

### 4.1 What is real

File mein agent any, ek Test stage, echo, aur junit glob hai. allowEmptyResults likha nahi hai, isliye default fail-on-empty rehta hai. skipMarkingBuildUnstable bhi nahi hai, isliye failure report unstable mark karegi. Yeh teen facts file se seedhe nikalte hain. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Example output run unit tests aur junit report published dikhata hai. Yeh tab ka sample hai jab XML mil gayi ho. Is page ne XML banayi nahi. Agar aapki run pe missing report aaye to path galat hai ya command ne file likhi hi nahi. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

### 4.2 What you will change

Copy ke baad echo hatakar apni test command likho jo fail pe non-zero de. Glob ko us folder se match karo jahan XML banti hai. allowEmptyResults true tab tak mat likho jab tak aap jaan boojh kar optional report na bana rahe ho, aur deploy ko us optional report pe mat taalo. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Yellow unstable ko green success mat bolna interview mein. Bolo: exit code red gate hai, junit detail aur unstable signal hai, empty report default pe fail hai. Yeh teen line kaafi hain. Sample output ko live IRCTC system ka result mat samajhna. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Jenkins junit step asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Test') {
            steps {
                echo 'run unit tests'
                junit 'build/test-results/*.xml'
            }
        }
    }
}
```

Example output, CI mein nahi chalta:

```output
run unit tests
junit report published
Finished: SUCCESS
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The test command exit code is the red gate. | Exit code red gate hai.
line: The junit step publishes the report and can mark the build unstable. | junit report publish karta hai aur unstable mark kar sakta hai.
line: An empty report is not a pass. | Khali report pass nahi hai.
line: Do not set allowEmptyResults true at the start. | Shuru mein allowEmptyResults true mat karo.
line: Publish the report after the command writes it. | Report tab publish karo jab command likh chuke.
line: The sample did not run a test suite. | Sample ne suite nahi chalayi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Two different signals.** Gradle ya Maven test command jab fail hoti hai to process non-zero exit karti hai. sh step us exit ko build failure maanta hai. Yeh red gate hai. Sirf XML file bana kar command ko zero exit de doge to pipeline aage badh sakti hai, jo galat hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.
- **2. Empty is not green.** allowEmptyResults default false hota hai. Matlab report file missing ho ya result empty ho to build fail hoti hai. Yeh isliye accha hai kyunki test command bhool jaane par bhi pipeline green nahi dikhti. Khali folder ko pass mat kehna. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.
- **3. Where the report sits.** Gradle surefire aksar build/test-results ke neeche XML likhta hai, lekin aapka layout alag ho sakta hai. Glob wahi honi chahiye jahan tool likhta hai. Galat glob missing file jaisa dikhta hai aur default pe build fail hoti hai. Pehle ek local run mein path dekh lo. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.
- **4. Read the sample.** File mein agent any, ek Test stage, echo, aur junit glob hai. allowEmptyResults likha nahi hai, isliye default fail-on-empty rehta hai. skipMarkingBuildUnstable bhi nahi hai, isliye failure report unstable mark karegi. Yeh teen facts file se seedhe nikalte hain. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

## Practice Questions

1. Red gate kaun sa signal hai?

:::answer
**Jawab:** Test command ka non-zero exit, jo sh step ko fail karta hai.

1. Command zero exit pe na ruke.
2. XML akeli kaafi nahi.
3. Echo sample mein placeholder hai.

**Edges:** Sirf report file bana kar exit zero dena gate nahi hai.
:::

2. junit failed test pe build ko kya mark karta hai?

:::answer
**Jawab:** Default pe unstable, jab tak skipMarkingBuildUnstable na ho.

1. Yellow ko red mat bolo.
2. Detail report mein hai.
3. Exit code alag signal hai.

**Edges:** Unstable ko success ka replacement mat banao.
:::

3. allowEmptyResults true kyun nahi likhte shuru mein?

:::answer
**Jawab:** Kyunki missing report pe bhi build green dikh sakti hai.

1. Default false rakho.
2. Khali folder pass nahi hai.
3. Docs kehte hain galti chhupti hai.

**Edges:** Optional report deploy ka base nahi honi chahiye.
:::

4. Glob galat ho to kya dikhega?

:::answer
**Jawab:** Missing report, aur default pe build fail.

1. Local run mein path dekho.
2. Non-report files glob mein mat lo.
3. Sample path private nahi hai.

**Edges:** Tool alag folder mein likhe to glob ko wahi le jao.
:::

5. Publish ko command se pehle kyun nahi rakhte?

:::answer
**Jawab:** Kyunki XML tab tak banti nahi.

1. Pehle tests.
2. Phir junit.
3. Echo XML nahi banata.

**Edges:** Post se publish baad ka topic hai.
:::

6. Zero tests green kyun nahi?

:::answer
**Jawab:** Gate ko expected count chahiye, khali pass nahi.

1. Filter se saare tests na kat jaayein.
2. Empty XML default pe fail hai.
3. Yahan koi live count nahi hai.

**Edges:** Deleted test file ko success mat maano.
:::

## Assignment

Paper pe Test stage likho: pehle ek test command ka naam jo fail pe non-zero deti ho, phir junit glob. allowEmptyResults mat likho. Neeche teen lines likho: red signal kya hai, yellow signal kya hai, aur empty report pe kya hona chahiye. Koi asli failure count mat likhna. Yeh lesson ka shape hai, kisi live suite ka result nahi.

## Q&A

:::qa
Test gate ke do signals kaun se hain?
---
Pehla signal test command ka exit code hai. Non-zero exit sh step ko red karta hai. Doosra signal junit report hai jo detail dikhati hai aur default pe failed tests pe build ko unstable karti hai.

Dono ko ek mat karo. Sirf XML se red gate nahi banta agar command zero exit de. Sirf exit code se bhi detail chhoot jaati hai ki kaun sa test toota. Sample mein echo placeholder hai, asli suite nahi.
:::

:::qa
Unstable aur failed mein farak kya hai?
---
Failed, ya red, is sample ke hisaab se tab aata hai jab sh step non-zero exit dekhe. Unstable, ya yellow, junit step ka default hai jab report mein failure ho aur skipMarkingBuildUnstable na diya gaya ho.

Yellow ko green mat bolna. Woh kehta hai report publish hui lekin saaf nahi hai. Red kehta hai command ne gate tod di. Interview mein yeh farak seedha bolo.
:::

:::qa
Empty report ko pass kyun nahi maante?
---
Kyunki test command bhool sakti hai ya filter zero tests chhod sakta hai. allowEmptyResults ka default false hai, isliye missing ya empty result build ko fail karta hai. Docs kehte hain true karne se misconfiguration chhupti hai.

Sample mein option likha nahi gaya taaki default rahe. Khali folder ko success likhna gate ko bekaar bana deta hai. Test file delete ho aur exit zero ho, tab bhi empty XML fail honi chahiye.
:::

:::qa
Glob kaise choose karte hain?
---
Jahan tool XML likhta hai wahi path glob hona chahiye. Gradle often build/test-results use karta hai, lekin layout badal sakta hai. Galat glob missing file jaisa fail karta hai.

Pattern mein sirf report files rakho, random logs nahi. Sample path ek common shape hai, kisi company ka private folder nahi. Local run se path dekh kar copy karo.
:::

:::qa
junit ko command se pehle chalana kyun galat hai?
---
Report file command ke baad banti hai. Pehle publish karoge to file missing hogi aur default pe build fail hogi, chahe tests theek likhe hon. Order: command, file, phir junit.

Echo sample mein file banata nahi. Woh sirf jagah dikhata hai. Asli command XML likhegi. Post block se publish karna baad ka topic hai jab red exit ke baad bhi report chahiye.
:::

:::qa
Is chapter ka output live suite ka result hai?
---
Nahi. Output example hai jisme echo line aur published line ka order hai. Is page ne tests chalaye nahi aur XML file banayi nahi. Koi failure count yahan sach ke tor pe nahi diya gaya.

Apni run pe path aur exit code dekho. Missing report ka matlab glob ya command galat hai. Sample ko IRCTC ya kisi aur company ke production numbers mat samajhna.
:::

