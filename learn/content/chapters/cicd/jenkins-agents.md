---
title: "Jenkins agents"
slug: jenkins-agents
section: cicd
description: "Controller schedule karta hai, agent steps chalata hai, aur label machine chunta hai."
tags: ["jenkins", "agent", "label"]
code: none
template: concept
---

## Why it matters

Agar controller pe heavy compile chalaoge, to UI usi load mein atak jaati hai, aur ek galat test poore Jenkins ko rok sakta hai. Isse scheduling aur build ka kaam ek hi process mein mix ho jaata hai. Asli job mein build agent pe chalta hai, aur controller sirf job dikhata aur queue manage karta hai. Interviewer controller, agent, aur label ka farak poochta hai. Yeh chapter woh do roles aur woh tag sikhata hai.

## Definition

Jenkins controller woh process hai jo UI dikhata hai, log rakhta hai, aur jobs schedule karta hai. Agent ek alag machine hoti hai jo steps sach mein chalati hai. Label ek tag hai jo agent register karte waqt lagaya jaata hai, aur scheduler us tag wali machines mein se ek free agent chunta hai.

Iska chhota example `agent { label 'linux' }` hai, jisme sirf `linux` tag wale agents kaam lete hain. Jenkins operating system scan karke yeh naam nahi banata, balki kisi ne agent ko woh string di hoti hai. Sample echo `run on a linux agent` print karta hai, aur yeh page koi agent start nahi karta.

## How it works

### Do role alag kyun hain

Controller ke paas job ki definition, build history, aur UI hota hai. Agent ke paas workspace hota hai jahan code checkout hota hai aur command chalti hai. Yeh split isliye hai taaki ek bhaari test controller ko kill na kar de. UI alag rehti hai, isliye log pipeline ka button dheere hone se bachta hai. Demo order service ki compile agent pe chalti hai. Controller sirf yeh batata hai ki kaun si job agli hai.

Purane docs mein controller ko doosra naam milta tha, lekin aaj ka shabd controller hai, aur jo machine kaam karti hai use agent kehte hain. Interview mein yahi words use karo: ek jobs schedule karta hai, aur doosra steps chalata hai. Dono ko ek machine mat samajhna, chahe practice mein dono ek laptop pe hi kyun na hon—tab bhi dono roles alag rehte hain.

### Controller pe build mat chalao

`agent any` tab bhi controller pe kaam daal sakta hai jab koi agent registered na ho. Yeh aadat kharab hai. Compile, tests, aur package agent pe rakho. Controller sirf orchestration kare. Busy controller pe log page bhi dheere kholta hai, kyunki CPU build aur UI ek hi process mein ladte hain. Echo ka load chhota hai, isliye sample safe hai. Jaise hi `sh` se test aayega, CPU agent pe chahiye.

Busy agent ka ilaaj doosra agent hai, controller pe build chalana nahi. File mein label likhna usi ki taiyari hai. Abhi Gradle yahan start nahi ho raha, lekin agar asli run waiting pe atak jaaye to iska matlab us label se koi agent free nahi hai. Queue check karo, aur command ko controller pe mat shift karo.

### Label tag hai, scan nahi

`label 'linux'` ka matlab hai sirf woh agents jo `linux` label ke saath registered hain. Jenkins disk ka operating system khud scan karke yeh naam nahi banata. Galat label de doge to job us machine pe ja sakti hai jisme JDK nahi hai. Ek se zyada agents same label rakh sakte hain. Scheduler unme se ek free agent chunta hai. Isliye ek tooti machine poori team ko nahi rokati, jab pool mein doosri machine ho.

Hostname file mein tab likho jab sach mein ek hi specific machine zaroori ho. Roz ke test ke liye label se pool milta hai. Label ek routing tag hai, secret nahi; security credentials aur branch protection se aati hai. Yahan label sirf itna kehta hai ki test linux agent pe chale, aur password file mein nahi hai.

### any tabhi theek hai jab tools same hon

`agent any` tab theek hai jab har agent pe wahi tools hon. Jaise hi ek agent pe JDK 21 ho aur doosre pe kuch na ho, `any` galat machine chun sakta hai. Label us maze ko band karta hai. Demo order service ke liye `linux` ek saaf filter hai. Dono jagah same string honi chahiye: agent ke register form pe aur Jenkinsfile mein. Sirf file mein naya naam likh dena kaafi nahi jab agent pe purana label ho.

Agent pe git chahiye taaki repo checkout ho, JDK chahiye taaki Java compile ho, aur build tool chahiye taaki tests chalen. Yeh tools sample file khud install nahi karti, kyunki woh machine ki taiyari hai. Agar laptop pe sab kuch ho aur agent pe na ho, to local green run sirf jhootha bharosa deta hai. Pipeline wahi machine maanti hai jo label se mili.

| | `agent any` | `label 'linux'` |
| --- | --- | --- |
| Kya hai | Koi bhi free agent | Sirf us tag wali machines |
| Syntax | `agent any` | `agent { label 'linux' }` |
| Kab use karo | Jab har agent pe same tools hon | Jab tool sirf ek pool pe ho |
| Speed ya memory | Jaldi schedule, galat machine ka risk | Pool ke andar choice, controller free |
| Common pitfall | JDK missing agent pe red stage | Label string agent se match na kare |

Jab tools alag hon to label choose karo, kyunki `any` us agent ko bhi chun sakta hai jisme test command hai hi nahi.

### Sample agent start nahi karta

Example output sirf echo line hai. Is page ne koi node provision nahi kiya aur koi label register nahi hua. File padh kar dekho ki agent block stages se bahar hai, stage ke andar nahi: machine pehle chunti hai, phir kaam shuru hota hai. Ulta likhoge to shape tootega. Braces ki nesting dekho: `pipeline`, `agent`, `stage`, aur `steps`. Label single quotes mein ek string hai, brace nahi.

Apni team ka label `linux` na ho to naam badal dena, jaise `jdk21`, lekin pehle samajh lo ki label ek agreement hai. Echo ko baad mein asli test command se replace karna. Us din check karna ki agent pe JDK aur build tool hain. Account id aur asli secret is file mein nahi hain.

## Example

Neeche ki file agent block dikhati hai. `label 'linux'` pipeline ke andar, stages se pehle hai. Test stage ek echo chalati hai. Syntax [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) ke agent section mein hai. `when` agle chapter ka topic hai. Yahan sirf machine ka choice hai.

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

Pehle andaaza lagao ki message mein kaun sa label aayega.

```output
run on a linux agent
Finished: SUCCESS
```

Echo line agent pe chalne wale step ko dikhati hai. `Finished: SUCCESS` sample ka end hai. Live run mein node ka naam aur timestamps extra aayenge. Waiting for agent ka matlab label se koi free agent nahi mila. Yeh page ne woh wait nahi kiya.

Khud try karo. `agent any` aur `label 'linux'` mein kaun sa tab chuno jab ek agent pe JDK ho aur doosre pe na ho?

:::answer
Label chuno. `any` kisi bhi free agent ko kaam de sakta hai, isliye JDK ke bina wali machine bhi test chala sakti hai. `linux` sirf un agents ko leta hai jinpe woh tag registered hai. Tag operating system ka scan nahi hai. Dono jagah same string honi chahiye.
:::

## Common mistakes

- Heavy compile controller pe chala dena. UI usi CPU pe atak jaati hai.
- Label ko operating system ka automatic scan samajhna. Woh sirf registered tag hai.
- `agent any` rakh dena jab agents pe tools alag hon. Galat machine red stage deti hai.
- File mein naya label likh dena aur agent pe purana chhod dena. Job wait karti rehti hai.
- Busy agent ka kaam controller pe shift kar dena. Doosra agent chahiye, controller nahi.

## Summary

- **Controller.** UI, history, aur schedule yahin rehte hain. Heavy build yahan nahi chalti.
- **Agent.** Workspace aur commands isi machine pe chalte hain.
- **Label.** Registered tag hai, disk ka scan nahi. Pool mein se ek free agent milta hai.
- **any.** Tabhi safe hai jab har agent pe wahi tools hon.
- **Tools.** Git, JDK, aur test command agent pe hone chahiye. Laptop ka green kaafi nahi.

Agle chapter Stages and when mein aap stage ka order aur `when` branch padhoge.

## Practice

1. Controller aur agent ka kaam alag kyun hai?

:::answer
Controller UI dikhata hai aur jobs schedule karta hai. Agent workspace pe checkout aur commands chalata hai. Heavy test controller pe ho to UI usi load mein atak jaati hai, aur ek galat test poori process ko rok sakta hai. Isliye compile, test, aur package agent pe rehte hain. Controller sirf orchestration karta hai.
:::

2. `label 'linux'` match kaise hota hai?

:::answer
Scheduler un agents ko dekhta hai jinpe register karte waqt `linux` string lagi ho. Yeh operating system ka magic scan nahi hai. Galat string se job us machine pe ja sakti hai jisme JDK nahi hai, ya waiting pe atak jaati hai. Agent aur Jenkinsfile dono pe same string honi chahiye. Ek se zyada agents same label rakh sakte hain.
:::

## Interview Q&A

:::qa
Controller aur agent ka farak interview mein kaise bolo ge?
---
Controller jobs schedule karta hai, UI dikhata hai, aur log rakhta hai. Agent woh machine hai jo steps chalati hai, checkout se lekar test tak. Heavy compile controller pe nahi rakhte, kyunki UI usi CPU pe atak jaati hai. Busy agent ka ilaaj doosra agent hai, controller pe build shift karna nahi. Sample echo controller ko load nahi deta.
:::

:::qa
Label operating system ka scan kyun nahi hai?
---
`label 'linux'` ek string hai jo agent register karte waqt lagti hai. Jenkins disk padh kar yeh naam khud nahi banata. Galat tag se job us machine pe chali jaati hai jisme zaroori JDK nahi hota. Kai agents same label rakh sakte hain, aur scheduler unme se ek free agent chunta hai. Hostname tab likho jab sach mein ek hi machine zaroori ho.
:::

:::qa
agent any kab kharab padta hai?
---
any tab theek hai jab har agent pe wahi git, JDK, aur test command hon. Jaise hi tools alag ho, any JDK ke bina wali machine chun sakta hai aur stage red ho jaati hai. Label us choice ko band karta hai. File ki string aur agent ka registered tag match karna chahiye. Sirf Jenkinsfile mein naya naam likhna kaafi nahi.
:::

:::qa
Sample ne agent start kiya hai ya nahi?
---
Nahi. Example output sirf echo line aur Finished SUCCESS dikhata hai. Is page ne koi node provision nahi kiya aur koi label register nahi hua. Live run mein node name aur timestamps extra aate hain. Waiting for agent ka matlab us label se koi free agent nahi mila. Echo tab bhi sahi ho sakta hai. Queue agent ki hai, file ke message ki nahi.
:::
