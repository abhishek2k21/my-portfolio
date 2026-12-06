---
title: "The Jenkinsfile"
slug: jenkinsfile
section: cicd
code: none
description: "Declarative Jenkinsfile ka pipeline block, stage, steps, aur post."
tags: [jenkins, jenkinsfile, groovy, pipeline]
---

## Introduction

Jenkinsfile woh text file hai jisme pipeline code ki tarah repo ke andar rehti hai, isliye review aur history usi change ke saath chalti hai. Declarative form mein upar pipeline block hota hai, uske andar agent, stages, aur post. Yeh shape beginner ke liye scripted Groovy se aasan hai kyunki jagah fixed hai. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

Is chapter ki file ek chhoti declarative pipeline hai: Build stage echo karti hai, Test stage echo karti hai, aur post always ek line bolta hai. Jenkins yahan start nahi hota. Syntax padhne ke liye [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) kholo. Braces ka hisaab match hona chahiye, warna file toot jaati hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

## 1. The pipeline block

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The pipeline block
subtitle: Jaise Zomato ek repo file dikhaye
nodes: Pipeline | Agent | Stages
captions: pipeline | agent | stages
pill: ok | focus
step: 1. Pipeline | Pipeline bahar wala block hai. | focus: 0
step: 2. Agent | Agent batata hai machine kaun si hai. | focus: 1
step: 3. Stages | Stages andar ke phases hain. | focus: 2
:::

### 1.1 pipeline, agent, stages

:::steps
title: pipeline, agent, stages
subtitle: Jaise Zomato aur pipeline, agent, stages
nodes: Pipeline | Agent | Stages
captions: pipeline | agent | stages
pill: ok | focus
step: 1. Pipeline | Pipeline bahar wala block hai. | focus: 0
step: 2. Agent | Agent batata hai machine kaun si hai. | focus: 1
step: 3. Stages | Stages andar ke phases hain. | focus: 2
:::

Sabse bahar pipeline likha hota hai. Uske turant andar agent any ka matlab hai koi bhi available agent chal sakta hai. Stages ke andar har stage ka apna naam aur steps hote hain. Yeh teen shabd file ka naksha hain, inhe mix mat karo. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

Agent ko stages ke andar mat chhupa dena shuruat mein. Pehle agent any rakho taaki shape saaf dikhe. Jab aapko linux label chahiye hoga, agle chapter mein agent block badlega. Abhi itna kaafi hai ki aap braces ko pipeline se post tak gin sako. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

### 1.2 Why declarative first

:::steps
title: Why declarative first
subtitle: Jaise Zomato aur Why declarative first
nodes: Fixed | Review | Script
captions: fixed | review | script
pill: ok | focus
step: 1. Fixed | Fixed jagah par blocks hain. | focus: 0
step: 2. Review | Review mein diff chhota rehta hai. | focus: 1
step: 3. Script | Script baad mein aata hai. | focus: 2
:::

Declarative pipeline mein aapko pata hota hai ki agent kahan likha jayega aur stage kahan. Scripted pipeline poori Groovy hoti hai, powerful hai, lekin beginner usme kho jaata hai. Isliye pehli file declarative rakho, jab tak steps seedhe na dikhen. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Repo mein file hone se pull request par pipeline ka diff dikhta hai. Koi Jenkins UI mein chhupa hua job config review se bahar nahi rehta. Yeh hi pipeline as code ka matlab hai: jo chalta hai woh git mein hai, sirf kisi ke click mein nahi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

## 2. Stages and steps

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Stages and steps
subtitle: Jaise Zomato do named stages dikhaye
nodes: Build | Test | Name
captions: build | test | name
pill: ok | focus
step: 1. Build | Build pehla stage hai. | focus: 0
step: 2. Test | Test doosra stage hai. | focus: 1
step: 3. Name | Name log mein dikhta hai. | focus: 2
:::

### 2.1 Name the stage

:::steps
title: Name the stage
subtitle: Jaise Zomato aur Name the stage
nodes: Build | Test | Name
captions: build | test | name
pill: ok | focus
step: 1. Build | Build pehla stage hai. | focus: 0
step: 2. Test | Test doosra stage hai. | focus: 1
step: 3. Name | Name log mein dikhta hai. | focus: 2
:::

stage('Build') aur stage('Test') naam isliye matter karte hain kyunki log aur UI unhi naam se phase dikhate hain. Naam chhota aur kaam wala rakho. Mystery ya step1 jaise naam se do hafte baad koi nahi samajhta ki phase mein kya hua tha. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Har stage ke andar steps block hota hai. Ek step ek kaam hai, jaise echo ya baad mein sh. Echo yahan message print karta hai, compile nahi. Woh placeholder hai taaki aap stage ke andar step ki jagah dekh sako. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

### 2.2 echo now, sh later

:::steps
title: echo now, sh later
subtitle: Jaise Zomato aur echo now, sh later
nodes: Echo | Shell | Tool
captions: echo | shell | tool
pill: ok | focus
step: 1. Echo | Echo sirf message hai. | focus: 0
step: 2. Shell | Shell baad mein command chalati hai. | focus: 1
step: 3. Tool | Tool install hone par hi chalao. | focus: 2
:::

Jab aap apni machine pe Jenkins chalaoge tab echo ki jagah sh './gradlew test' jaisa step aa sakta hai. Abhi woh command yahan nahi hai, kyunki yeh page Gradle start nahi karti. Pehle echo wale file ko braces samet kar padh lo. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

sh ke andar jo command hai woh agent pe chalti hai, aapke notebook pe comment ki tarah nahi. Isliye command ko wahi tool chahiye jo agent pe installed ho. Agar test command agent pe missing hai to stage red hogi, chahe aapke laptop pe green ho. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

## 3. The post block

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The post block
subtitle: Jaise Zomato pipeline ke end ki line dikhaye
nodes: Always | Success | Failure
captions: always | success | failure
pill: ok | focus
step: 1. Always | Always har run ke baad chalta hai. | focus: 0
step: 2. Success | Success sirf green pe chalta hai. | focus: 1
step: 3. Failure | Failure sirf red pe chalta hai. | focus: 2
:::

### 3.1 always runs

:::steps
title: always runs
subtitle: Jaise Zomato aur always runs
nodes: Always | Success | Failure
captions: always | success | failure
pill: ok | focus
step: 1. Always | Always har run ke baad chalta hai. | focus: 0
step: 2. Success | Success sirf green pe chalta hai. | focus: 1
step: 3. Failure | Failure sirf red pe chalta hai. | focus: 2
:::

post block stages ke baad aata hai. always ke andar ka step tab bhi chalta hai jab Build ya Test fail ho jaye. Isliye cleanup ya ek simple finished message yahan rakhte hain. Sample mein echo 'pipeline finished' always ke andar hai. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

success aur failure alag conditions hain. Success wala mail sirf green run pe bhejo, warna log har red pe bhi jeet ka message dekh lenge. Failure wala message red run ke liye rakho. Always ko un dono ka substitute mat banao agar message alag hona chahiye. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

### 3.2 Cleanup belongs here

:::steps
title: Cleanup belongs here
subtitle: Jaise Zomato aur Cleanup belongs here
nodes: Work | Post | Clean
captions: work | post | clean
pill: ok | focus
step: 1. Work | Work stages mein hota hai. | focus: 0
step: 2. Post | Post end mein hota hai. | focus: 1
step: 3. Clean | Clean workspace yahin socho. | focus: 2
:::

Agent ka workspace kabhi kabhi purani files chhod deta hai. Agar agli run un files ko test samajh le to result jhoot bolta hai. Post always ek natural jagah hai jahan aap baad mein cleanup sochoge. Is sample mein cleanup command nahi hai, sirf idea hai. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Cleanup ko test stage ke beech mein mat rakhna, kyunki fail hone par beech wala step chhoot sakta hai. Always isliye useful hai kyunki woh red run ke baad bhi chalta hai. Pehle message wala always likho, phir jab workspace problem dikhe tab delete step add karna. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

## 4. What this page checks

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: What this page checks
subtitle: Jaise Zomato balanced braces dikhaye
nodes: Open | Close | Match
captions: open | close | match
pill: ok | focus
step: 1. Open | Open brace block shuru karta hai. | focus: 0
step: 2. Close | Close brace block khatam karta hai. | focus: 1
step: 3. Match | Match hone par file valid hai. | focus: 2
:::

### 4.1 Count the braces

:::steps
title: Count the braces
subtitle: Jaise Zomato aur Count the braces
nodes: Open | Close | Match
captions: open | close | match
pill: ok | focus
step: 1. Open | Open brace block shuru karta hai. | focus: 0
step: 2. Close | Close brace block khatam karta hai. | focus: 1
step: 3. Match | Match hone par file valid hai. | focus: 2
:::

Groovy file mein har { ka ek } hona chahiye, aur parentheses bhi match hone chahiye. Site ki build Jenkins start nahi karti, lekin braces ka balance check kar sakti hai. Aap bhi aankh se gin sakte ho: pipeline, stages, do stage, do steps, post, always. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Ek missing brace se poori file padhna mushkil ho jaata hai, chahe idea sahi ho. Isliye copy karte waqt braces ko akela mat chhodna. Single quotes ke andar ka text brace count mein nahi aata, jaise echo 'compile the demo app'. Quote band hona bhi zaroori hai. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

### 4.2 Jenkins stays off

:::steps
title: Jenkins stays off
subtitle: Jaise Zomato aur Jenkins stays off
nodes: Text | Check | Later
captions: text | check | later
pill: ok | focus
step: 1. Text | Text abhi sirf file hai. | focus: 0
step: 2. Check | Check syntax tak hai. | focus: 1
step: 3. Later | Later apne Jenkins pe chalaoge. | focus: 2
:::

Example output mein teen echo lines aur Finished SUCCESS dikhaya gaya hai. Yeh ek padhne wala example hai, live controller ka log nahi. Is page ne koi agent provision nahi kiya. Jab aapke paas Jenkins ho, tab file ko repo mein rakh kar khud chalao aur compare karo. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

Agar aapka live log mein timestamps aur node ka naam ho to ghabrao mat. Order dekho: compile message, test message, phir pipeline finished. Extra lines setup ki hoti hain. Agar Test, Build se pehle dikhe to file ka order bigad gaya hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

## 5. Commands aur config

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Jaise Zomato config file padhe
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
subtitle: Jaise Zomato config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh declarative Jenkinsfile asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                echo 'compile the demo app'
            }
        }
        stage('Test') {
            steps {
                echo 'run unit tests'
            }
        }
    }
    post {
        always {
            echo 'pipeline finished'
        }
    }
}
```

Example output, CI mein nahi chalta:

```output
compile the demo app
run unit tests
pipeline finished
Finished: SUCCESS
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Zomato ek command chalaye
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
line: The Jenkinsfile in the repo is the pipeline. | Repo ki Jenkinsfile hi pipeline hai.
line: Declarative means agent, stages, and post have fixed places. | Declarative mein jagah fixed hoti hai.
line: A stage is a named phase. A step is one action inside it. | Stage phase hai, step uske andar kaam hai.
line: Echo in the sample only prints a message. | Sample ka echo sirf message hai.
line: Post always runs after a green run and a red run. | Always green aur red dono ke baad chalta hai.
line: Balanced braces do not mean Jenkins started. | Braces match hone se Jenkins start nahi hota.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. The pipeline block.** Sabse bahar pipeline likha hota hai. Uske turant andar agent any ka matlab hai koi bhi available agent chal sakta hai. Stages ke andar har stage ka apna naam aur steps hote hain. Yeh teen shabd file ka naksha hain, inhe mix mat karo. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.
- **2. Stages and steps.** stage('Build') aur stage('Test') naam isliye matter karte hain kyunki log aur UI unhi naam se phase dikhate hain. Naam chhota aur kaam wala rakho. Mystery ya step1 jaise naam se do hafte baad koi nahi samajhta ki phase mein kya hua tha. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.
- **3. The post block.** post block stages ke baad aata hai. always ke andar ka step tab bhi chalta hai jab Build ya Test fail ho jaye. Isliye cleanup ya ek simple finished message yahan rakhte hain. Sample mein echo 'pipeline finished' always ke andar hai. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.
- **4. What this page checks.** Groovy file mein har { ka ek } hona chahiye, aur parentheses bhi match hone chahiye. Site ki build Jenkins start nahi karti, lekin braces ka balance check kar sakti hai. Aap bhi aankh se gin sakte ho: pipeline, stages, do stage, do steps, post, always. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

## Practice Questions

1. Declarative Jenkinsfile ke bahar wale teen blocks kaun se hain?

:::answer
**Jawab:** pipeline ke andar agent, stages, aur post hain.

1. pipeline ko outer block bolo.
2. agent any ko machine ki jagah bolo.
3. post ko end wala block bolo.

**Edges:** Scripted pipeline mein yeh jagah fixed nahi hoti, isliye pehli file declarative rakho.
:::

2. stage ka naam kyun meaningful hona chahiye?

:::answer
**Jawab:** Log aur UI usi naam se phase dikhate hain.

1. Build aur Test jaise kaam wale naam rakho.
2. step1 jaise naam hatao.
3. Do hafte baad bhi naam se kaam pata chalna chahiye.

**Edges:** Naam change karne se steps ka code khud nahi badalta, lekin log padhna badal jaata hai.
:::

3. echo aur sh mein farak kya hai?

:::answer
**Jawab:** echo message print karta hai. sh agent pe command chalata hai.

1. Sample mein echo placeholder hai.
2. sh tab likho jab agent pe tool ho.
3. Laptop pe green hone se agent green nahi hota.

**Edges:** Is page ne sh se Gradle nahi chalaya.
:::

4. post always kab chalta hai?

:::answer
**Jawab:** Har run ke baad, chahe stage pass ho ya fail.

1. always ko end pe rakho.
2. Cleanup ka idea yahin socho.
3. Success aur failure ko alag message do.

**Edges:** Success block red run pe nahi chalta.
:::

5. Braces balance na hon to problem kya hai?

:::answer
**Jawab:** File toot jaati hai, chahe idea sahi ho.

1. Har open ka close dhundo.
2. Parentheses bhi gin lo.
3. Quotes ke andar ka text alag hai.

**Edges:** Site Jenkins start nahi karti, sirf balance dekh sakti hai.
:::

6. Example output ko live Jenkins log se kaise alag karoge?

:::answer
**Jawab:** Example mein sirf echo lines aur Finished SUCCESS hain, timestamps nahi.

1. Order match karo.
2. Node name ki ummeed mat rakho.
3. Apna Jenkins ho tab khud chalao.

**Edges:** Extra setup lines aana normal hai agar order same ho.
:::

## Assignment

Ek nayi declarative Jenkinsfile paper pe likho jisme agent any ho, teen stages hon: Compile, Test, aur Package, aur post always ek finished line bole. Har stage ke andar sirf ek echo step rakho, asli command mat likho. Braces gin kar match karo. Phir ek line likho ki success block red run pe kyun nahi chalna chahiye. Secret ki koi value file mein mat likhna.

## Q&A

:::qa
Jenkinsfile ko repo mein kyun rakhte hain?
---
Isse pipeline usi change ke saath review hoti hai. UI mein chhupa hua job config pull request mein nahi dikhta, isliye log bhool jaate hain kaun si command chal rahi hai.

Declarative file mein agent, stages, aur post ki jagah fixed hoti hai. Beginner us shape ko padh sakta hai. Scripted Groovy baad ka topic hai jab steps seedhe ho chuke hon.
:::

:::qa
agent any ka matlab kya hai, aur limit kya hai?
---
agent any ka matlab hai scheduler kisi bhi free agent ko kaam de sakta hai. Yeh shuruat ke liye theek hai kyunki file ka shape saaf rehta hai.

Limit yeh hai ki agent pe woh tool hona chahiye jo step maangta hai. Linux label agle chapter ka topic hai. Abhi any ko stages ke andar mat chhupao.
:::

:::qa
Stage aur step ka farak kya hai?
---
Stage ek named phase hai jo log mein dikhta hai, jaise Build ya Test. Step us phase ke andar ek kaam hai, jaise echo ya sh.

Agar naam step1 hai to do hafte baad koi phase ko nahi pehchanta. Naam kaam bataye. Sample mein echo compile nahi karta, sirf message hai.
:::

:::qa
post always aur post success alag kyun hain?
---
always har run ke baad chalta hai, red ho ya green. success sirf green pe chalta hai. Agar jeet ka message always mein daal doge to failed build bhi jeet dikhayegi.

Cleanup jaisa kaam always mein sochte hain kyunki beech ka step fail par skip ho sakta hai. Sample mein sirf finished echo hai, delete command nahi.
:::

:::qa
Build braces ko kaise check karti hai bina Jenkins ke?
---
Yeh site Jenkins controller start nahi karti. Woh file ko text ki tarah padh kar { } ( ) aur [ ] ka balance dekhti hai. Quotes ke andar ka text count se bahar hota hai.

Balance sahi hone ka matlab yeh nahi ki agent pe tools installed hain. Woh alag sawal hai jo tab aata hai jab aap asli Jenkins chalate ho. Pehle file structurally theek honi chahiye, braces match hone chahiye, aur quotes band hone chahiye.
:::

:::qa
Finished SUCCESS wala example kitna sach hai?
---
Woh example output hai jo echo lines ka order dikhata hai. Is page ne pipeline execute nahi ki. Live log mein timestamps aur node name extra honge.

Aap order compare karo: compile, tests, pipeline finished. Agar live log mein Test pehle aaye to file galat hai. Extra setup lines se ghabraana nahi hai.
:::

