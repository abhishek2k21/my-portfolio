---
title: Deployments
slug: deployments
section: cicd
code: none
description: "Deploy wahi artifact bhejta hai jo test ho chuka hai, sirf main pe, aur secret file mein nahi hota."
tags: [deploy, jenkins, credentials, input]
---

## Introduction

Deploy woh step hai jo tested artifact ko wahan rakhta hai jahan user us tak pahunch sake. Is file mein woh step sirf main branch pe chalta hai, aur input ek insaan se haan maangta hai. Artifact pehle se bana hua hona chahiye. Deploy stage dubara compile nahi karti. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

environment block credentials('demo-token-id') se DEMO_TOKEN bind karta hai. demo-token-id ek placeholder id hai, asli secret nahi. Value Jenkins ke credential store mein rehti hai aur file mein likhi nahi hoti. Is page ne input pause nahi kiya aur koi deploy hua nahi. Syntax [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) pe environment aur input ke neeche hai. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

## 1. Ship the file you tested

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Ship the file you tested
subtitle: Jaise Ola wahi artifact dikhaye
nodes: Tested | Saved | Ship
captions: tested | saved | ship
pill: ok | focus
step: 1. Tested | Tested build pehle ho chuki hai. | focus: 0
step: 2. Saved | Saved artifact wahi file hai. | focus: 1
step: 3. Ship | Ship usi file ko bhejta hai. | focus: 2
:::

### 1.1 No second compile

:::steps
title: No second compile
subtitle: Jaise Ola aur No second compile
nodes: Tested | Saved | Ship
captions: tested | saved | ship
pill: ok | focus
step: 1. Tested | Tested build pehle ho chuki hai. | focus: 0
step: 2. Saved | Saved artifact wahi file hai. | focus: 1
step: 3. Ship | Ship usi file ko bhejta hai. | focus: 2
:::

Deploy command ko pichli stage ki file uthani chahiye, na ki dubara build. Sample mein echo yeh keh kar ruk jaata hai ki earlier stage ki artifact deploy hogi. Asli download step yahan nahi hai, kyunki Jenkins start nahi hota. Rule phir bhi wahi hai. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

Agar deploy machine pe naya compile chale to tests ne jo bytes dekhe woh ship nahi honge. Demo order service mein ek hi app file test aur ship dono ke liye honi chahiye. Doosri file banate hi aap alag release chhupa rahe ho. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

### 1.2 Only main

:::steps
title: Only main
subtitle: Jaise Ola aur Only main
nodes: Branch | When | Stage
captions: branch | when | stage
pill: ok | focus
step: 1. Branch | Branch ka naam aata hai. | focus: 0
step: 2. When | When main se match karta hai. | focus: 1
step: 3. Stage | Stage tabhi steps chalati hai. | focus: 2
:::

when { branch 'main' } deploy stage ko feature branch se rokta hai. Yeh pipeline rule hai. Git ki branch protection alag se chahiye, warna koi seedha main pe push kar sakta hai agar repo allow kare. Dono layers bolo. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

Branch string galat ho to stage hamesha skip hogi aur aapko lagega deploy toota hai. Pehle naam match karo. Sample main assume karta hai. Aapki default branch alag ho to string badalna, secret nahi. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

## 2. A person says yes

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: A person says yes
subtitle: Jaise Ola ek input step dikhaye
nodes: Ask | Wait | Go
captions: ask | wait | go
pill: ok | focus
step: 1. Ask | Ask insaan se sawal hai. | focus: 0
step: 2. Wait | Wait pipeline rukti hai. | focus: 1
step: 3. Go | Go haan ke baad hai. | focus: 2
:::

### 2.1 input pauses

:::steps
title: input pauses
subtitle: Jaise Ola aur input pauses
nodes: Ask | Wait | Go
captions: ask | wait | go
pill: ok | focus
step: 1. Ask | Ask insaan se sawal hai. | focus: 0
step: 2. Wait | Wait pipeline rukti hai. | focus: 1
step: 3. Go | Go haan ke baad hai. | focus: 2
:::

input message pipeline ko tab tak rokta hai jab tak koi insaan proceed na kare. Yeh Continuous Delivery ka click hai: artifact ready hai, lekin deploy automatic nahi. Sample ka message demo environment ke baare mein hai, kisi live city ke baare mein nahi. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

Is page ne wait nahi kiya. Example output mein input ko example line ki tarah dikhaya gaya hai. Live Jenkins pe pipeline paused dikhegi. Timeout na ho to woh wait bahut der tak reh sakta hai, isliye baad mein timeout sochna. Abhi idea kaafi hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

### 2.2 Who may click

:::steps
title: Who may click
subtitle: Jaise Ola aur Who may click
nodes: Person | Role | Log
captions: person | role | log
pill: ok | focus
step: 1. Person | Person button dabata hai. | focus: 0
step: 2. Role | Role Jenkins permission hai. | focus: 1
step: 3. Log | Log mein decision rehta hai. | focus: 2
:::

Jo bhi input de, uska naam log mein aana chahiye taaki pata chale kisne haan ki. Sample mein submitter set nahi hai. Apni team mein sirf deploy role ko permission dena, har login ko nahi. Yeh Jenkins ki security hai, file ki ek line se poori nahi hoti. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Pull request pe input mat lagana. Woh wait authors ko atka deta hai aur deploy jaisa kaam PR pe hona hi nahi chahiye. Input sirf main wali deploy stage mein hai. Feature branch is file mein us stage tak pahunchti hi nahi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

## 3. The token stays outside

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: The token stays outside
subtitle: Jaise Ola credential id dikhaye
nodes: Id | Store | Env
captions: id | store | env
pill: ok | focus
step: 1. Id | Id file mein hai. | focus: 0
step: 2. Store | Store value rakhta hai. | focus: 1
step: 3. Env | Env var run pe banti hai. | focus: 2
:::

### 3.1 Id versus value

:::steps
title: Id versus value
subtitle: Jaise Ola aur Id versus value
nodes: Id | Store | Env
captions: id | store | env
pill: ok | focus
step: 1. Id | Id file mein hai. | focus: 0
step: 2. Store | Store value rakhta hai. | focus: 1
step: 3. Env | Env var run pe banti hai. | focus: 2
:::

credentials('demo-token-id') store se secret text ya username-password dhoondhta hai aur DEMO_TOKEN mein bind karta hai. File mein sirf id hai. Agar aap id ki jagah asli token likh doge to woh git history mein chala jayega. Placeholder ko replace karte waqt bhi value mat likhna, nayi id likhna. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

DEMO_TOKEN ko echo mat karna. Log team ke saamne hota hai. Masking kabhi kabhi chhoot jaati hai. Command ko env var use karne do, print karne mat do. Sample mein echo token ko chhuta hi nahi. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

### 3.2 Placeholder only

:::steps
title: Placeholder only
subtitle: Jaise Ola aur Placeholder only
nodes: Demo | Real | Never
captions: demo | real | never
pill: ok | focus
step: 1. Demo | Demo id fake hai. | focus: 0
step: 2. Real | Real id aap banate ho. | focus: 1
step: 3. Never | Never value commit karo. | focus: 2
:::

demo-token-id kisi account ki asli id nahi hai. Yeh seekhne ka naam hai. Apne Jenkins mein aap jo id banaoge woh alag hogi. Is chapter mein koi cloud account, koi city, aur koi live trip nahi hai. Sirf file ka shape hai. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

Agar sample ko copy karke turant chala doge to credential not found aayega, kyunki store mein woh id hai hi nahi. Woh error expected hai. Pehle store mein id banao, phir file mein wahi id likho. Order ulta mat karo aur value chat mein mat bhejo. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

## 4. Read the deploy file

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Read the deploy file
subtitle: Jaise Ola deploy stage dikhaye
nodes: Env | When | Input
captions: env | when | input
pill: ok | focus
step: 1. Env | Env token id bind karta hai. | focus: 0
step: 2. When | When branch main hai. | focus: 1
step: 3. Input | Input haan maangta hai. | focus: 2
:::

### 4.1 Top to bottom

:::steps
title: Top to bottom
subtitle: Jaise Ola aur Top to bottom
nodes: Env | When | Input
captions: env | when | input
pill: ok | focus
step: 1. Env | Env token id bind karta hai. | focus: 0
step: 2. When | When branch main hai. | focus: 1
step: 3. Input | Input haan maangta hai. | focus: 2
:::

File padho: agent any, environment with credentials, phir Deploy stage, when branch main, input message, phir echo. Echo deploy ka placeholder hai. Input steps ke andar hai, when ke andar nahi. Yeh alag blocks hain. Braces gin lena. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

Example output input line aur deploy line dikhata hai, phir Finished SUCCESS. Yeh main branch par haan milne ke baad ka reading sample hai. Is page ne button nahi dikhaya aur token inject nahi kiya. Live run mein pause dikhega jab tak koi proceed na kare. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

### 4.2 Later changes

:::steps
title: Later changes
subtitle: Jaise Ola aur Later changes
nodes: Id | Command | Timeout
captions: id | command | timeout
pill: ok | focus
step: 1. Id | Id apni store id hogi. | focus: 0
step: 2. Command | Command asli deploy hogi. | focus: 1
step: 3. Timeout | Timeout baad mein sochna. | focus: 2
:::

Baad mein echo ki jagah woh command likhna jo archived file ko demo environment tak le jaye. Command ko DEMO_TOKEN env se lene do. File mein naya compile mat jodna. when aur input ko hata kar automatic deploy tab banana jab rollback clear ho. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

Timeout isliye useful hai kyunki input bina limit ke pipeline ko dinon tak rok sakta hai. Shuruat mein message saaf rakho. Pehle yeh samajh lo ki kaun haan dega aur kaun si file jayegi. Phir timeout ki number choose karna, jo aapka faisla hoga, koi live metric nahi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

## 5. Commands aur config

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Config
subtitle: Jaise Ola config file padhe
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
subtitle: Jaise Ola config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh Jenkins deploy stage asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

```groovy Jenkinsfile
pipeline {
    agent any
    environment {
        DEMO_TOKEN = credentials('demo-token-id')
    }
    stages {
        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                input message: 'Deploy the tested artifact to the demo environment?'
                echo 'deploy the artifact from the earlier stage'
            }
        }
    }
}
```

Example output, CI mein nahi chalta:

```output
Deploy the tested artifact to the demo environment?
deploy the artifact from the earlier stage
Finished: SUCCESS
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Ola ek command chalaye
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
line: Deploy the artifact the tests already saw. | Wahi artifact deploy karo jo tests ne dekhi.
line: The deploy stage runs only on main. | Deploy stage sirf main pe chalti hai.
line: Input pauses until a person says yes. | Input tab tak rukta hai jab tak koi haan na de.
line: demo-token-id is a placeholder, not a secret value. | demo-token-id placeholder hai, secret value nahi.
line: Do not echo the token. | Token ko echo mat karo.
line: This page did not deploy anything. | Is page ne kuch deploy nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ship the file you tested.** Deploy command ko pichli stage ki file uthani chahiye, na ki dubara build. Sample mein echo yeh keh kar ruk jaata hai ki earlier stage ki artifact deploy hogi. Asli download step yahan nahi hai, kyunki Jenkins start nahi hota. Rule phir bhi wahi hai. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.
- **2. A person says yes.** input message pipeline ko tab tak rokta hai jab tak koi insaan proceed na kare. Yeh Continuous Delivery ka click hai: artifact ready hai, lekin deploy automatic nahi. Sample ka message demo environment ke baare mein hai, kisi live city ke baare mein nahi. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.
- **3. The token stays outside.** credentials('demo-token-id') store se secret text ya username-password dhoondhta hai aur DEMO_TOKEN mein bind karta hai. File mein sirf id hai. Agar aap id ki jagah asli token likh doge to woh git history mein chala jayega. Placeholder ko replace karte waqt bhi value mat likhna, nayi id likhna. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.
- **4. Read the deploy file.** File padho: agent any, environment with credentials, phir Deploy stage, when branch main, input message, phir echo. Echo deploy ka placeholder hai. Input steps ke andar hai, when ke andar nahi. Yeh alag blocks hain. Braces gin lena. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

## Practice Questions

1. Deploy stage dubara compile kyun nahi karti?

:::answer
**Jawab:** Kyunki ship wali bytes tested bytes hone chahiye.

1. Pichli artifact use karo.
2. Doosri file alag release hai.
3. Echo yahan placeholder hai.

**Edges:** Production machine pe gradle build deploy nahi hai.
:::

2. input step kya karta hai?

:::answer
**Jawab:** Pipeline ko rokta hai jab tak koi insaan haan na de.

1. Yeh delivery ka click hai.
2. Is page ne wait nahi kiya.
3. PR pe input mat lagao.

**Edges:** Bina timeout ke wait lambi ho sakti hai.
:::

3. demo-token-id kya nahi hai?

:::answer
**Jawab:** Woh asli secret ya asli account id nahi hai.

1. File mein sirf id hai.
2. Value store mein rehti hai.
3. Echo token mat karo.

**Edges:** Credential not found is expected jab tak aap store mein id na banao.
:::

4. when branch main git lock kyun nahi hai?

:::answer
**Jawab:** Yeh sirf pipeline ko batata hai kab stage chale.

1. Git protection alag hai.
2. Direct push band karna git ka kaam hai.
3. Dono layers bolo.

**Edges:** Galat branch string se stage hamesha skip hoti hai.
:::

5. DEMO_TOKEN ko log mein kyun nahi dekhte?

:::answer
**Jawab:** Kyunki print karna leak hai, masking poori nahi hoti.

1. Command env use kare.
2. Sample echo token ko nahi chhuta.
3. Value chat mein mat bhejo.

**Edges:** Masking ke bharose secret print mat karo.
:::

6. Example output kis moment ka hai?

:::answer
**Jawab:** Main branch par haan ke baad ka reading sample.

1. Live pause yahan nahi hai.
2. Token inject nahi hua.
3. Finished SUCCESS example hai.

**Edges:** Feature branch pe yeh stage skip honi chahiye.
:::

## Assignment

Paper pe deploy stage likho: when branch main, input ka ek message, aur echo jo yeh bole ki earlier artifact jayegi. Environment mein credentials ke saath ek placeholder id likho, value nahi. Neeche likho kaun haan dega aur file dubara compile kyun nahi hogi. Timeout ka koi live number mat chuno. Sirf likho ki baad mein ek limit lagani hai.

## Q&A

:::qa
Deploy ko test ke baad kyun rakhte hain?
---
Kyunki ship hone wali file wahi honi chahiye jise tests ne dekha. Deploy stage dubara compile karegi to bytes badal sakte hain aur aap galat release ko tested samajh loge.

Sample echo yahi rule bolta hai aur asli download nahi karta. Jenkins yahan start nahi hota. Rule file ke order se aata hai, kisi company ke live trip se nahi.
:::

:::qa
input aur automatic deploy mein farak kya hai?
---
input pipeline ko rok kar insaan se haan leta hai. Yeh Continuous Delivery ka click hai. Automatic deploy woh click hata deta hai, jo Continuous Deployment ke kareeb hai, aur tabhi theek hai jab rollback clear ho.

Is page ne pause nahi kiya. Example line reading ke liye hai. Live run mein button dikhega. Pull request pe input mat lagana, warna authors atak jayenge.
:::

:::qa
Credential id aur value alag kyun hain?
---
Id file mein reh sakti hai kyunki woh naam hai. Value store mein rehti hai aur run pe env var ban kar aati hai. Value ko Jenkinsfile mein likhna git history mein secret daal deta hai.

demo-token-id placeholder hai. Asli id aap store mein banaoge. DEMO_TOKEN ko echo mat karna. Credential not found tab aata hai jab store mein id hai hi nahi, aur woh expected hai.
:::

:::qa
Branch protection is file ke ilawa kyun chahiye?
---
when sirf yeh kehta hai ki deploy stage main pe chale. Woh yeh nahi rokta ki kaun main pe commit kare. Woh git ki setting hai: review, aur direct push band.

Galat branch naam se stage skip hoti rehti hai. Pehle string match karo. Sample main assume karta hai. Security ka poora jawab ek when block nahi hai.
:::

:::qa
Timeout ko abhi number kyun nahi diya?
---
Kyunki koi live queue time yahan measured nahi hai. Timeout aapka faisla hoga jab aap jaano ki wait kitni der acceptable hai. Abhi itna kaafi hai ki bina limit ke input dinon tak ruk sakta hai.

Pehle message, file, aur role clear karo. Phir ek limit choose karna. Sample number ko production SLO mat samajhna. Yahan koi SLO measure nahi hua.
:::

:::qa
Example Finished SUCCESS ka matlab kya nahi hai?
---
Iska matlab yeh nahi ki kisi environment mein deploy ho gaya. Iska matlab yeh hai ki file ka order padhne ke liye likha gaya: input line, phir echo line. Token inject nahi hua aur button nahi dikha.

Live run main pe pause dikhayegi. Feature branch pe stage skip hogi. Dono ko is example se match mat karo. Example sirf haan ke baad wala main case hai.
:::

