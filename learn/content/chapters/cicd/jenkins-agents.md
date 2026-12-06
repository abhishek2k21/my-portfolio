---
title: "Jenkins agents"
slug: jenkins-agents
section: cicd
code: none
description: "Controller kaam baantta hai, agent steps chalata hai, aur label machine chunta hai."
tags: [jenkins, agent, controller, label]
---

## Introduction

Jenkins controller woh process hai jo UI dikhata hai aur jobs schedule karta hai. Agent alag machine hai jo steps sach mein chalati hai. Dono ko ek mat samajhna. Heavy compile controller pe rakhoge to UI bhi usi load mein atak jayegi, isliye build agent pe honi chahiye. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

Is chapter ki file agent { label 'linux' } dikhati hai. Label ek tag hai jo agent register karte waqt lagta hai. Jin agents pe linux tag hai, scheduler unme se ek ko kaam de sakta hai. Yahan koi agent start nahi hota. Docs ke liye [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) ka agent section dekho. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

## 1. Controller and agent

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Controller and agent
subtitle: Jaise Flipkart ek alag build machine dikhaye
nodes: Controller | Agent | Step
captions: controller | agent | step
pill: ok | focus
step: 1. Controller | Controller schedule karta hai. | focus: 0
step: 2. Agent | Agent machine hai. | focus: 1
step: 3. Step | Step agent pe chalta hai. | focus: 2
:::

### 1.1 Two roles

:::steps
title: Two roles
subtitle: Jaise Flipkart aur Two roles
nodes: Controller | Agent | Step
captions: controller | agent | step
pill: ok | focus
step: 1. Controller | Controller schedule karta hai. | focus: 0
step: 2. Agent | Agent machine hai. | focus: 1
step: 3. Step | Step agent pe chalta hai. | focus: 2
:::

Controller ke paas job ki definition, log, aur UI hota hai. Agent ke paas workspace hota hai jahan code checkout hota hai aur command chalti hai. Yeh split isliye hai taaki ek galat test controller ko kill na kar de. Demo order service ki compile agent pe socho, UI ko alag chhod do. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Purane docs mein controller ko doosra naam milta tha. Aaj ka shabd controller hai, aur jo machine kaam karti hai use agent bolo. Interview mein yahi words use karo. Role yaad rakho: ek schedule karta hai, doosra steps chalata hai. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

### 1.2 Do not build on the controller

:::steps
title: Do not build on the controller
subtitle: Jaise Flipkart aur Do not build on the controller
nodes: UI | Load | Agent
captions: ui | load | agent
pill: ok | focus
step: 1. UI | UI controller pe rehti hai. | focus: 0
step: 2. Load | Load compile se aata hai. | focus: 1
step: 3. Agent | Agent us load ko le. | focus: 2
:::

Controller pe agent any bhi lag sakta hai agar koi agent registered na ho, lekin yeh aadat bana lena kharab hai. Compile, tests, aur package agent pe rakho. Controller sirf orchestration kare. Ek busy controller pe log pipeline ka button bhi dheere kholta hai. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Agar sirf echo chal raha ho to load chhota hai, isliye sample safe hai. Jaise hi sh './gradlew test' aayega, CPU agent pe chahiye. File mein label likhna us future ke liye taiyari hai. Abhi Gradle yahan start nahi ho raha. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

## 2. Labels

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Labels
subtitle: Jaise Flipkart linux tag dikhaye
nodes: Tag | Pool | Pick
captions: tag | pool | pick
pill: ok | focus
step: 1. Tag | Tag agent pe laga hota hai. | focus: 0
step: 2. Pool | Pool un agents ka group hai. | focus: 1
step: 3. Pick | Pick scheduler karta hai. | focus: 2
:::

### 2.1 What a label matches

:::steps
title: What a label matches
subtitle: Jaise Flipkart aur What a label matches
nodes: Tag | Pool | Pick
captions: tag | pool | pick
pill: ok | focus
step: 1. Tag | Tag agent pe laga hota hai. | focus: 0
step: 2. Pool | Pool un agents ka group hai. | focus: 1
step: 3. Pick | Pick scheduler karta hai. | focus: 2
:::

label 'linux' ka matlab hai sirf woh agents jo linux label ke saath registered hain. Yeh operating system ka magic scan nahi hai. Kisi ne agent ko woh label diya hoga. Agar galat label de diya to job ek aisi machine pe ja sakti hai jisme JDK nahi hai. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Ek se zyada agents same label rakh sakte hain. Scheduler unme se ek free agent chunta hai. Aap file mein hostname mat likho jab tak ek hi machine zaroori na ho. Label se pool milta hai, aur pool se ek tooti hui machine poori team ko nahi rokti. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

### 2.2 any versus a label

:::steps
title: any versus a label
subtitle: Jaise Flipkart aur any versus a label
nodes: Any | Label | Tool
captions: any | label | tool
pill: ok | focus
step: 1. Any | Any koi bhi free agent hai. | focus: 0
step: 2. Label | Label filter lagata hai. | focus: 1
step: 3. Tool | Tool agent pe hona chahiye. | focus: 2
:::

agent any tab theek hai jab har agent pe wahi tools hon. Jaise hi ek agent pe JDK 21 ho aur doosre pe kuch na ho, any galat machine chun sakta hai. Label us maze ko band karta hai. Demo order service ke liye linux label ek saaf filter hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

Label ko secret mat samajhna. Woh sirf routing tag hai. Security ke liye alag credentials aur branch protection chahiye. Yahan label sirf itna kehta hai ki test linux agent pe chale. Koi password file mein nahi hai. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

## 3. What the agent must have

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What the agent must have
subtitle: Jaise Flipkart JDK wali machine dikhaye
nodes: Git | JDK | Build
captions: git | jdk | build
pill: ok | focus
step: 1. Git | Git checkout ke liye hai. | focus: 0
step: 2. JDK | JDK compile ke liye hai. | focus: 1
step: 3. Build | Build tool tests chalata hai. | focus: 2
:::

### 3.1 Tools live on the agent

:::steps
title: Tools live on the agent
subtitle: Jaise Flipkart aur Tools live on the agent
nodes: Git | JDK | Build
captions: git | jdk | build
pill: ok | focus
step: 1. Git | Git checkout ke liye hai. | focus: 0
step: 2. JDK | JDK compile ke liye hai. | focus: 1
step: 3. Build | Build tool tests chalata hai. | focus: 2
:::

Agent pe git chahiye taaki repo checkout ho, JDK chahiye taaki Java compile ho, aur build tool chahiye taaki tests chalen. Yeh tools Jenkinsfile khud install nahi karti is sample mein. Woh machine ki taiyari hai jo agent banane wala karta hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Agar aapke laptop pe sab kuch hai aur agent pe nahi, to local green run jhoot ka sukoon deti hai. Pipeline wahi machine maanti hai jo label se mili. Isliye tool list likh kar agent ke saath rakho: git, JDK 21, aur jo test command use karte ho. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

### 3.2 The sample does not start one

:::steps
title: The sample does not start one
subtitle: Jaise Flipkart aur The sample does not start one
nodes: File | Label | Later
captions: file | label | later
pill: ok | focus
step: 1. File | File mein label likha hai. | focus: 0
step: 2. Label | Label match yahan nahi hota. | focus: 1
step: 3. Later | Later apna agent jodna. | focus: 2
:::

Example output sirf echo line hai: run on a linux agent. Is page ne koi node provision nahi kiya aur koi label register nahi hua. Aap file padh kar yeh dekho ki agent block stages se bahar hai, stage ke andar nahi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Jab aap apna Jenkins chalaoge tab agent ko linux label dekar connect karna. Tab tak file ko text ki tarah rakho. Agar live run waiting for agent pe atak jaye to matlab koi agent us label se free nahi hai, file ka echo galat nahi hai. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

## 4. Read the agent block

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Read the agent block
subtitle: Jaise Flipkart label wali file dikhaye
nodes: Outer | Label | Stage
captions: outer | label | stage
pill: ok | focus
step: 1. Outer | Outer pipeline block hai. | focus: 0
step: 2. Label | Label agent ke andar hai. | focus: 1
step: 3. Stage | Stage uske baad aata hai. | focus: 2
:::

### 4.1 Where the block sits

:::steps
title: Where the block sits
subtitle: Jaise Flipkart aur Where the block sits
nodes: Outer | Label | Stage
captions: outer | label | stage
pill: ok | focus
step: 1. Outer | Outer pipeline block hai. | focus: 0
step: 2. Label | Label agent ke andar hai. | focus: 1
step: 3. Stage | Stage uske baad aata hai. | focus: 2
:::

File upar se neeche padho. pipeline ke andar pehle agent hai, uske andar label 'linux' hai, phir stages, phir ek Test stage, phir echo. Yeh order isliye hai taaki machine pehle chune, phir kaam shuru ho. Ulta likhoge to shape tootega. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Braces teen levels pe hain: pipeline, agent, stage, steps. Gin kar dekho ki har open band ho. Label single quotes mein hai, isliye woh string hai, brace nahi. Quote khula chhoot gaya to file syntax se fail hogi. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

### 4.2 What you change later

:::steps
title: What you change later
subtitle: Jaise Flipkart aur What you change later
nodes: Label | Tool | Keep
captions: label | tool | keep
pill: ok | focus
step: 1. Label | Label apne pool ke hisaab se badlo. | focus: 0
step: 2. Tool | Tool list agent pe honi chahiye. | focus: 1
step: 3. Keep | Keep controller ko halka. | focus: 2
:::

Apni team ka label linux na ho to naam badal dena, jaise jdk21, lekin pehle samajh lo ki label ek agreement hai agent aur file ke beech. Dono jagah same string honi chahiye. Sirf file mein naya naam likh dena kaafi nahi jab agent pe purana label ho. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

Echo ko baad mein asli test command se replace karna. Us din check karna ki agent pe JDK aur build tool hain. Controller pe woh command mat chala dena sirf isliye ki agent busy hai. Busy agent ka ilaaj doosra agent hai, controller pe build nahi. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

## 5. Commands aur config

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Config
subtitle: Jaise Flipkart config file padhe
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
subtitle: Jaise Flipkart config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh Jenkins agent block asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

```groovy Jenkinsfile
pipeline {
    agent {
        label 'linux'
    }
    stages {
        stage('Test') {
            steps {
                echo 'run on a linux agent'
            }
        }
    }
}
```

Example output, CI mein nahi chalta:

```output
run on a linux agent
Finished: SUCCESS
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Flipkart ek command chalaye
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
line: The controller schedules. The agent runs the steps. | Controller schedule karta hai, agent steps chalata hai.
line: Do not compile on the controller. | Compile controller pe mat chalao.
line: A label is a tag, not a scan of the operating system. | Label tag hai, OS ka scan nahi.
line: agent any is safe only when every agent has the same tools. | Any tabhi safe hai jab tools same hon.
line: The sample does not start an agent. | Sample agent start nahi karta.
line: A busy agent needs another agent, not the controller. | Busy agent ka ilaaj doosra agent hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Controller and agent.** Controller ke paas job ki definition, log, aur UI hota hai. Agent ke paas workspace hota hai jahan code checkout hota hai aur command chalti hai. Yeh split isliye hai taaki ek galat test controller ko kill na kar de. Demo order service ki compile agent pe socho, UI ko alag chhod do. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.
- **2. Labels.** label 'linux' ka matlab hai sirf woh agents jo linux label ke saath registered hain. Yeh operating system ka magic scan nahi hai. Kisi ne agent ko woh label diya hoga. Agar galat label de diya to job ek aisi machine pe ja sakti hai jisme JDK nahi hai. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.
- **3. What the agent must have.** Agent pe git chahiye taaki repo checkout ho, JDK chahiye taaki Java compile ho, aur build tool chahiye taaki tests chalen. Yeh tools Jenkinsfile khud install nahi karti is sample mein. Woh machine ki taiyari hai jo agent banane wala karta hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.
- **4. Read the agent block.** File upar se neeche padho. pipeline ke andar pehle agent hai, uske andar label 'linux' hai, phir stages, phir ek Test stage, phir echo. Yeh order isliye hai taaki machine pehle chune, phir kaam shuru ho. Ulta likhoge to shape tootega. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

## Practice Questions

1. Controller aur agent ka kaam alag kaise bataoge?

:::answer
**Jawab:** Controller schedule aur UI rakhta hai. Agent steps chalata hai.

1. UI ko controller pe chhod do.
2. Compile ko agent pe rakho.
3. Dono ko ek process mat bolo.

**Edges:** Controller kabhi agent ki tarah kaam kar sakta hai, lekin heavy build ke liye yeh aadat kharab hai.
:::

2. label 'linux' actually kya match karta hai?

:::answer
**Jawab:** Woh agents jinhe register karte waqt linux label diya gaya tha.

1. Yeh OS scan nahi hai.
2. Galat label galat machine chun sakta hai.
3. Same label se pool banta hai.

**Edges:** Hostname tab likho jab sach mein ek hi machine chahiye.
:::

3. agent any kab kharab padta hai?

:::answer
**Jawab:** Jab agents pe tools same na hon.

1. JDK wali aur khali machine ko alag karo.
2. Label se filter lagao.
3. Label ko password mat samjho.

**Edges:** Har agent same ho to any shuruat ke liye theek hai.
:::

4. Agent pe kaun se tools hone chahiye?

:::answer
**Jawab:** Git, JDK, aur woh build tool jo test command chalata hai.

1. Checkout ke liye git.
2. Compile ke liye JDK.
3. Sample file tools install nahi karti.

**Edges:** Laptop pe installed tool agent pe khud nahi pahunchta.
:::

5. Waiting for agent ka matlab kya hota hai?

:::answer
**Jawab:** Us label ka koi free agent nahi mila.

1. File ka echo galat nahi hai.
2. Agent ko wahi label do.
3. Controller pe build mat daal do.

**Edges:** Is page ne agent register nahi kiya, isliye yahan wait dikhega hi nahi.
:::

6. Agent block file mein kahan baithta hai?

:::answer
**Jawab:** pipeline ke andar, stages se pehle.

1. Pehle machine chuno.
2. Phir stage likho.
3. Quotes aur braces dono band karo.

**Edges:** Label string hai, brace nahi.
:::

## Assignment

Paper pe ek chhota Jenkinsfile likho jisme agent label jdk21 ho aur ek Test stage echo kare. Neeche teen lines likho: controller kya karta hai, agent kya karta hai, aur agent pe kaun se teen tools hone chahiye. Phir ek line likho ki busy agent ka ilaaj controller pe compile nahi hai. Koi hostname, password, ya live node name mat likhna. Braces gin lena.

## Q&A

:::qa
Controller pe build chalana kyun mana karte hain?
---
Controller UI aur schedule dono sambhalta hai. Wahi pe heavy compile rakhoge to UI atak jaati hai aur ek kharab test poore Jenkins ko daba sakta hai. Agent alag machine hai taaki yeh load alag rahe.

Sample mein sirf echo hai, isliye load chhota hai. Jaise hi asli test command aaye, use agent pe chalao. Busy agent ka ilaaj ek aur agent hai, controller pe sh step nahi.
:::

:::qa
Label aur operating system scan mein kya farak hai?
---
Label woh string hai jo agent register hote waqt milti hai. Jenkins file ke label ko us string se match karta hai. Woh khud disk pe OS detect karke linux nahi likhta.

Isliye galat label galat machine de sakta hai. Pool tabhi kaam karta hai jab har agent pe tools same hon aur label sach bolo. Hostname se kam label zyada useful hai.
:::

:::qa
agent any ko label se kab replace karna chahiye?
---
Jab saare agents ek jaise na hon. Ek pe JDK 21 hai aur doosre pe nahi, to any kabhi khali machine chun lega aur stage red ho jayegi bina aapke code ke bug ke.

Label filter hai, secret nahi. Security credentials aur branch protection se aati hai. Demo ke liye linux ek saaf naam hai jab tak aap apna pool na jodo.
:::

:::qa
Jenkinsfile tools install kyun nahi karti is sample mein?
---
Tool install machine ki taiyari hai, pipeline ke har run ka kaam nahi. Agent image mein git, JDK, aur build tool pehle se hone chahiye. File sirf unhe use karti hai.

Laptop pe green hone se agent green nahi hota. Tool list likh kar rakho. Jab echo ki jagah test command aaye, usi list se check karo ki agent ready hai.
:::

:::qa
Waiting for agent ko file ki galti kaise na maanein?
---
Woh message tab aata hai jab label se koi free agent match nahi hota. Echo line tabhi chalegi jab agent mil jaye. Is page ne koi agent register nahi kiya, isliye yahan woh wait hai hi nahi.

Ilaaj yeh hai ki agent ko wahi label do jo file maangti hai. Controller pe build daal dena ilaaj nahi hai. Pehle pool theek karo, phir command badlo.
:::

:::qa
Agent block ko stage ke andar kyun nahi rakhte shuruat mein?
---
Shuruat mein ek hi machine poori pipeline ke liye kaafi hai. Agent ko bahar rakhoge to shape seedha dikhta hai: pehle machine, phir stages. Padhna aasan rehta hai.

Baad mein alag stage ko alag label de sakte ho, jaise deploy ko doosri machine. Woh tab karna jab pehli file braces samet kar clear ho. Abhi sample mein agent stages se pehle hai.
:::

