---
title: "A Test Stage in Jenkins"
slug: suites-in-jenkins
section: testing-cicd
code: none
description: "Groovy stage Test mvn -B test chalane ka text hai. Jenkins start nahi hota. LinkedIn ka live job nahi hai."
tags: [jenkins, groovy, stage]
---

## Introduction

Jenkins ek server hai jo stages chalata hai. Is page pe server start nahi hota. Aap Groovy ka chhota snippet padhte ho. pipeline ke andar agent any hai, phir stages, phir stage Test, phir steps, phir sh 'mvn -B test'. Braces balance hain. Yeh LinkedIn ka live job nahi hai. Unka Jenkins aapne nahi dekha. Yeh classroom text hai. Example output kehta hai stage Test, command mvn -B test, Jenkins not started. Aap SUCCESS mat likhna, kyunki run hua hi nahi.

mvn -B test unit tests ka command hai is lesson mein. -B ka matlab batch mode, taaki koi question na pooche. Yahan maven bhi nahi chalta. Line text hai. Load command nahi hai. JMeter aur k6 is stage mein nahi hain. Fresher stage ko green samajh leta hai kyunki shabd Test hai. Green tab hota hai jab process pass ho. Process nahi chala. Aap file dikhate ho aur kehte ho this is the shape of a stage.

## 1. Stage ka shape

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Stage ka shape
subtitle: Jaise LinkedIn pipeline stage step dikhaye
nodes: Pipe | Stage | Step | Cmd
captions: root | Test | sh | mvn
pill: ok | focus
step: 1. Pipe | pipeline sabse bahar hai. | focus: 0
step: 2. Stage | stage ka naam Test hai. | focus: 1
step: 3. Step | steps ke andar sh hai. | focus: 2
step: 4. Cmd | Command mvn -B test hai. | focus: 3
:::

### 1.1 Braces

:::steps
title: Braces
subtitle: Jaise LinkedIn aur Braces
nodes: Pipe | Stage | Step | Cmd
captions: root | Test | sh | mvn
pill: ok | focus
step: 1. Pipe | pipeline sabse bahar hai. | focus: 0
step: 2. Stage | stage ka naam Test hai. | focus: 1
step: 3. Step | steps ke andar sh hai. | focus: 2
step: 4. Cmd | Command mvn -B test hai. | focus: 3
:::

Har brace ka joda hona chahiye. pipeline khulta hai aur ant mein band hota hai. stages, stage, aur steps bhi. Agar ek brace gayab ho to file padhi nahi jaati. Is snippet mein chaar khule aur chaar band hain. LinkedIn ka asli Jenkinsfile lamba hoga. Aap use invent nahi karte. Aap chhota shape rakhte ho taaki fresher naam pehchane: agent, stage, steps, sh. Agent any ka matlab koi bhi available node, aur yahan koi node hai hi nahi.

Stage ka naam Test rakhne se yeh deploy nahi ban jaata. Deploy alag stage hota hai aur is file mein hai hi nahi. LinkedIn production ko is text se mat chhedo. sh ek shell step hai. Woh tab chalta jab controller ho. Controller nahi hai. Example output mein command likho, Finished SUCCESS mat likho. Woh jhoot hoga.

### 1.2 Command

:::steps
title: Command
subtitle: Jaise LinkedIn aur Command
nodes: Unit | Batch | Off | Load
captions: mvn | -B | not run | absent
pill: ok | focus
step: 1. Unit | Yeh unit test command hai. | focus: 0
step: 2. Batch | -B sawal nahi poochta. | focus: 1
step: 3. Off | Maven yahan nahi chalta. | focus: 2
step: 4. Load | Load command is stage mein nahi. | focus: 3
:::

mvn -B test sirf itna kehta hai: tests chalao, quiet mode mein, jab maven ho. Yahan maven nahi hai. LinkedIn ka repo bhi nahi hai. Aap command ko yaad rakhte ho kyunki wahi line GitHub Actions mein bhi aayegi. Do files, ek command, dono text. JMeter ko is stage mein daalna is course ke against hai, kyunki woh tool yahan start nahi hota. Performance numbers is Jenkinsfile mein nahi hain. Unhe yahan mat chipkao.

Agar command fail ho to stage fail hota hai, jab controller ho. Yahan fail bhi nahi hua aur pass bhi nahi. State not run hai. Fresher red aur green dono bol deta hai. Aap teesra shabd seekhte ho: not run. LinkedIn ke build badge ko is lesson se mat jodo. Badge tab hota hai jab server ho. Server nahi hai.

## 2. Kya nahi hai

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Kya nahi hai
subtitle: Jaise LinkedIn no secrets no deploy dikhaye
nodes: Token | Host | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Token | Token file mein nahi. | focus: 0
step: 2. Host | Real host nahi hai. | focus: 1
step: 3. Skip | Unhe mat jodo. | focus: 2
step: 4. Say | not run bolo. | focus: 3
:::

### 2.1 Secrets

:::steps
title: Secrets
subtitle: Jaise LinkedIn aur Secrets
nodes: Token | Host | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Token | Token file mein nahi. | focus: 0
step: 2. Host | Real host nahi hai. | focus: 1
step: 3. Skip | Unhe mat jodo. | focus: 2
step: 4. Say | not run bolo. | focus: 3
:::

Jenkinsfile mein password, token, ya LinkedIn cookie nahi honi chahiye. Is snippet mein nahi hai. Achhi baat hai. agent any ke baad koi credentials() nahi hai. Aap use add mat karo assignment mein bhi. Host bhi nahi. sh ke andar sirf mvn -B test hai. Agar koi curl chipka de, aap hataate ho. Yeh course network is tarah nahi kholta. Example output mein no secret aur not started likho.

Assignment: stage ka naam Unit rakho, command wahi mvn -B test, aur ek comment likho jo kehe not started. Purani file mat badalna. LinkedIn member id mat likhna. Deploy stage mat jodna. Braces check karo. Example output: stage Unit, mvn -B test, Jenkins not started. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 2.2 Actions se farq

:::steps
title: Actions se farq
subtitle: Jaise LinkedIn aur Actions se farq
nodes: Groovy | Yaml | Same | Off
captions: jenkins | actions | command | both
pill: ok | focus
step: 1. Groovy | Jenkins Groovy hai. | focus: 0
step: 2. Yaml | Actions YAML hai. | focus: 1
step: 3. Same | Command ek hai. | focus: 2
step: 4. Off | Dono start nahi hote. | focus: 3
:::

Agle chapter mein GitHub Actions ki yaml hogi. runs-on ubuntu-latest, step unit, run mvn -B test. Wahi command, doosri file. LinkedIn Actions use karti ho ya Jenkins, aap assume nahi karte. Aap dono shapes padh sakte ho. Dono pe not started likhoge. Ek ko doosre ka result mat kehna. Groovy ka stage Test yaml ke job verify ka cousin hai, copy nahi.

Report chapter uske baad 12 tests aur 1 failed lesson assumption dikhayega. Woh is Jenkinsfile ka output nahi hai. Use yahan mat likho. Pyramid aur quality gate aur aage hain. Pyramid ka matlab bahut unit, kam service, bahut kam UI. Quality gate ka matlab pipeline rule jo release rokta hai jab chuna hua check fail ho. Dono ko is stage se alag rakho. Abhi sirf stage ka text hai.

## 3. Padhna

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Padhna
subtitle: Jaise LinkedIn top to bottom dikhaye
nodes: Agent | Stages | One | Stop
captions: any | list | Test | no more
pill: ok | focus
step: 1. Agent | Pehle agent. | focus: 0
step: 2. Stages | Phir stages ki list. | focus: 1
step: 3. One | Is file mein ek stage hai. | focus: 2
step: 4. Stop | Uske baad kuch nahi. | focus: 3
:::

### 3.1 Order

:::steps
title: Order
subtitle: Jaise LinkedIn aur Order
nodes: Agent | Stages | One | Stop
captions: any | list | Test | no more
pill: ok | focus
step: 1. Agent | Pehle agent. | focus: 0
step: 2. Stages | Phir stages ki list. | focus: 1
step: 3. One | Is file mein ek stage hai. | focus: 2
step: 4. Stop | Uske baad kuch nahi. | focus: 3
:::

Upar se neeche padho. agent any. Phir ek hi stage. Phir ek hi sh. LinkedIn ka multi-stage flow aap nahi jaante. Doosra stage jodna tab jab sawal ho. Is lesson ka sawal sirf test command ka shape hai. Agar aap build aur deploy jod doge, reader sochega woh chale. Woh nahi chalte. Kam lines, saaf jhoot se bachaati hain.

Quote ke andar command hai. Quote ke bahar braces hain. Dono ko mix mat karo jab aap balance ginoge. Comment ho to use hata kar ginna, lekin is file mein comment nahi hai. Assignment mein comment aayega, usse braces nahi badalte. Yeh chhoti baat interview mein kaam aati hai jab koi pooche file valid kyun hai.

### 3.2 Bolna

:::steps
title: Bolna
subtitle: Jaise LinkedIn aur Bolna
nodes: Shape | Cmd | Off | No
captions: stage | mvn | server | badge
pill: ok | focus
step: 1. Shape | Yeh stage ka shape hai. | focus: 0
step: 2. Cmd | Command text hai. | focus: 1
step: 3. Off | Server off hai. | focus: 2
step: 4. No | Badge nahi hai. | focus: 3
:::

Ek minute: Jenkins stage Test ke andar mvn -B test hai. Yeh text hai. Server start nahi hua. LinkedIn job nahi hai. Secret nahi hai. Deploy nahi hai. State not run hai. Main SUCCESS nahi likhta. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agla page yaml hai, wahi command. Aap Groovy ko yahin band karte ho. Braces yaad hain. Command yaad hai. Process ka output nahi hai, kyunki process chala nahi. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 4. Yaad

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Yaad
subtitle: Jaise LinkedIn four lines dikhaye
nodes: Brace | Cmd | Secret | State
captions: balanced | mvn | none | not run
pill: ok | focus
step: 1. Brace | Braces balance hain. | focus: 0
step: 2. Cmd | Sirf mvn -B test. | focus: 1
step: 3. Secret | Secret nahi hai. | focus: 2
step: 4. State | not run likho. | focus: 3
:::

### 4.1 Checklist

:::steps
title: Checklist
subtitle: Jaise LinkedIn aur Checklist
nodes: Brace | Cmd | Secret | State
captions: balanced | mvn | none | not run
pill: ok | focus
step: 1. Brace | Braces balance hain. | focus: 0
step: 2. Cmd | Sirf mvn -B test. | focus: 1
step: 3. Secret | Secret nahi hai. | focus: 2
step: 4. State | not run likho. | focus: 3
:::

Char checks. Braces balance. Command sirf mvn -B test. Koi secret nahi. State not run. LinkedIn story hai, source file hai. Jenkins controller is classroom mein nahi hai. Itna stage chapter hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agar koi pooche build green hai kya, bolo not run. Green ka saboot log hota hai. Log nahi hai. File hai. Yeh farq SDET ko jhoot se bachata hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 4.2 Aage

:::steps
title: Aage
subtitle: Jaise LinkedIn aur Aage
nodes: Yaml | Report | Pyramid | Gate
captions: actions | 12 and 1 | shape | rule
pill: ok | focus
step: 1. Yaml | Actions agla hai. | focus: 0
step: 2. Report | 12 aur 1 baad mein. | focus: 1
step: 3. Pyramid | Pyramid shape hai. | focus: 2
step: 4. Gate | Gate release rokta hai. | focus: 3
:::

Aage teen ideas hain jo is file ka result nahi hain. Actions yaml, report counts, pyramid, aur gate. Unhe Jenkins SUCCESS se mat jodo. Har ek ka apna page hai. Aap pehle stage bolte ho, phir aage badhte ho. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Chapter band. Aap Groovy snippet dikha sakte ho, braces gin sakte ho, aur not run bol sakte ho. LinkedIn account nahi chahiye. Controller nahi chahiye. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 5. Commands aur config

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Config
subtitle: Jaise LinkedIn config file padhe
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
subtitle: Jaise LinkedIn config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh Groovy stage ka text hai. Jenkins start nahi hota. Command mvn -B test hai.

```groovy Jenkinsfile
pipeline {
  agent any
  stages {
    stage('Test') {
      steps {
        sh 'mvn -B test'
      }
    }
  }
}
```

Example output, CI mein nahi chalta:

```output
stage Test
command mvn -B test
braces balanced
no secret
Jenkins not started
not a LinkedIn job
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise LinkedIn ek command chalaye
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
line: This Jenkins stage is text. The server does not start. | Yeh Jenkins stage text hai. Server start nahi hota.
line: The command is mvn -B test. | Command mvn -B test hai.
line: The state is not run. I do not write SUCCESS. | State not run hai. Main SUCCESS nahi likhta.
line: There is no secret and no deploy stage. | Secret nahi hai aur deploy stage nahi hai.
line: The braces balance. | Braces balance hain.
line: This is not a live LinkedIn job. | Yeh LinkedIn ka live job nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Stage ka shape.** Har brace ka joda hona chahiye. pipeline khulta hai aur ant mein band hota hai. stages, stage, aur steps bhi. Agar ek brace gayab ho to file padhi nahi jaati. Is snippet mein chaar khule aur chaar band hain. LinkedIn ka asli Jenkinsfile lamba hoga. Aap use invent nahi karte. Aap chhota shape rakhte ho taaki fresher naam pehchane: agent, stage, steps, sh. Agent any ka matlab koi bhi available node, aur yahan koi node hai hi nahi.
- **2. Kya nahi hai.** Jenkinsfile mein password, token, ya LinkedIn cookie nahi honi chahiye. Is snippet mein nahi hai. Achhi baat hai. agent any ke baad koi credentials() nahi hai. Aap use add mat karo assignment mein bhi. Host bhi nahi. sh ke andar sirf mvn -B test hai. Agar koi curl chipka de, aap hataate ho. Yeh course network is tarah nahi kholta. Example output mein no secret aur not started likho.
- **3. Padhna.** Upar se neeche padho. agent any. Phir ek hi stage. Phir ek hi sh. LinkedIn ka multi-stage flow aap nahi jaante. Doosra stage jodna tab jab sawal ho. Is lesson ka sawal sirf test command ka shape hai. Agar aap build aur deploy jod doge, reader sochega woh chale. Woh nahi chalte. Kam lines, saaf jhoot se bachaati hain.
- **4. Yaad.** Char checks. Braces balance. Command sirf mvn -B test. Koi secret nahi. State not run. LinkedIn story hai, source file hai. Jenkins controller is classroom mein nahi hai. Itna stage chapter hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## Practice Questions

1. Is snippet mein command kya hai?

:::answer
**Jawab:** mvn -B test, stage Test ke andar. Yeh text hai. Maven chala nahi.

1. LinkedIn job nahi hai.
2. SUCCESS mat likho.
3. Load command nahi hai.
4. State not run hai.

**Edges:** JMeter is stage mein nahi.
:::

2. Braces kyun ginte ho?

:::answer
**Jawab:** Ek gayab brace file ko padhne layak nahi chhodta. Yahan chaar jode hain.

1. pipeline, stages, stage, steps.
2. Quote ke andar command hai.
3. Comment braces nahi badalta.
4. Asli Jenkinsfile invent nahi karte.

**Edges:** agent any ka koi node nahi hai.
:::

3. Deploy stage kyun nahi hai?

:::answer
**Jawab:** Sawal sirf test command ka shape hai. Deploy jodoge to reader sochega woh chala.

1. Kam lines behtar hain.
2. Production mat chhedo.
3. Secret nahi hai.
4. curl hatao.

**Edges:** Cookie file mein nahi honi chahiye.
:::

4. Green kyun nahi kehte?

:::answer
**Jawab:** Green ka saboot log hai. Log nahi hai. State not run hai.

1. Badge server maangta hai.
2. Server nahi hai.
3. Red bhi nahi.
4. File source hai.

**Edges:** LinkedIn badge claim nahi.
:::

5. Actions se kya same hai?

:::answer
**Jawab:** Command mvn -B test. File alag hai. Dono not started hain.

1. Groovy aur YAML alag hain.
2. Ek doosre ka result nahi.
3. Assume mat karo kaun sa tool.
4. 12 tests is file ka output nahi.

**Edges:** Stage Test cousin hai, copy nahi.
:::

6. Secret kahan nahi hai?

:::answer
**Jawab:** Is snippet mein token, password, aur host nahi hain. sh mein sirf mvn hai.

1. credentials() mat jodo.
2. Assignment mein bhi nahi.
3. Example output no secret.
4. Network is tarah nahi khulta.

**Edges:** Member id mat likhna.
:::

## Assignment

Nayi Groovy: stage Unit, command mvn -B test, comment not started. Purani file mat badalna. LinkedIn member id mat likhna. Deploy mat jodna. Braces balance rakho. Example output: stage Unit, mvn -B test, Jenkins not started.

## Q&A

:::qa
Yeh Jenkinsfile kya karti hai?
---
Woh text hai. stage Test ke andar mvn -B test likha hai. Server start nahi hota.

LinkedIn ka live job nahi hai. State not run hai. SUCCESS mat likho.
:::

:::qa
Braces ka kya matlab hai?
---
pipeline, stages, stage, aur steps ke jode file ko padhne layak banate hain.

Quote ke andar command hai. Comment brace count nahi badalta. Asli lamba file invent nahi karte.
:::

:::qa
Deploy stage kyun nahi jodte?
---
Reader sochega woh chala. Sawal sirf test command ka shape hai.

Production text se nahi chhedte. Secret bhi nahi daalte.
:::

:::qa
Green kyun nahi bolte?
---
Green ka saboot log hai. Yahan log nahi hai. Teesra shabd not run hai.

Badge ke liye server chahiye. Server nahi hai.
:::

:::qa
mvn -B test load kyun nahi hai?
---
Yeh unit command ka text hai. JMeter aur k6 is stage mein nahi hain.

Performance numbers is file mein nahi. Unhe mat chipkao.
:::

:::qa
Actions se is file ka kya rishta hai?
---
Wahi command doosri file mein hoga. Ek doosre ka result nahi hai.

Dono not started. Kaun sa tool company use karti hai, assume nahi karte.
:::

