---
title: "Deployments"
slug: deployments
section: cicd
description: "Deploy tested artifact ko sirf main pe bhejta hai, input ke baad. Token ki value file mein nahi."
tags: ["jenkins", "deploy", "credentials"]
code: none
template: concept
---

## Why it matters

Agar deploy dubara compile kare ya feature branch se chale, to users woh file dekhte hain jise tests ne kabhi nahi dekha. Aur agar token ki value file mein ho, to git history use pakad leti hai. Asli job mein deploy stage main branch par, kisi insaan ki haan ke baad, wahi artifact bhejti hai. Interviewer input, branch, aur credential id ke baare mein poochta hai. Yeh chapter wahi teen rules sikhata hai; yeh page koi asli deploy nahi karta.

## Definition

Deploy woh step hai jo tested artifact ko wahan rakhta hai jahan user us tak pahunch sake. Is file mein woh step sirf `main` branch pe chalta hai, aur `input` ek insaan se haan maangta hai. Artifact pehle se bana hona chahiye, kyunki deploy stage dubara compile nahi karti.

Chhota example `credentials('demo-token-id')` se `DEMO_TOKEN` bind karta hai. `demo-token-id` ek placeholder id hai, asli secret nahi, aur asli value store mein rehti hai. Echo sirf deploy ka message print karta hai, asli ship nahi, aur is page ne input pause nahi kiya.

## How it works

### Wahi file jo test ho chuki hai

Deploy command ko pichli stage ki file uthani chahiye, na ki dubara build. Sample ka echo yeh keh kar ruk jaata hai ki earlier stage ki artifact deploy hogi. Asli download step yahan nahi hai, kyunki Jenkins start nahi hota. Rule phir bhi wahi hai. Deploy machine pe naya compile chale to tests ne jo bytes dekhe woh ship nahi honge. Demo order service mein ek hi app file test aur ship dono ke liye honi chahiye. Doosri file banate hi aap alag release chhupa rahe ho.

Artifact chapter ne archive seekhaya. Yahan us file ko use karna hai. Naya `sh` build is stage mein mat jodna. Echo placeholder hai. Baad mein uski jagah woh command aayegi jo archived file ko demo environment tak le jaaye. Command ko env se token lene do, file se nahi.

### Sirf main

`when { branch 'main' }` deploy stage ko feature branch se rokta hai. Yeh pipeline rule hai, lekin git ki branch protection alag se chahiye, warna koi seedha main pe push kar sakta hai agar repo allow kare. Interview mein dono layers bolo. Agar branch string galat hui, to stage hamesha skip hogi aur aapko lagega ki deploy kharab hai, isliye pehle naam match karo. Sample `main` assume karta hai; agar default branch alag ho to string badalna, secret nahi.

Pull request pe input mat lagana. Woh wait authors ko atka deta hai, aur deploy jaisa kaam pull request pe hona hi nahi chahiye. Input sirf main wali deploy stage mein hai. Feature branch is file mein us stage tak pahunchti hi nahi, kyunki `when` pehle skip kar deta hai.

### input insaan se haan maangta hai

`input message` pipeline ko tab tak rokta hai jab tak koi insaan proceed na kare. Yeh Continuous Delivery ka click hai: artifact ready hai, lekin deploy automatic nahi. Sample ka message demo environment ke baare mein hai, kisi live production site ke baare mein nahi. Is page ne wait nahi kiya; example output mein input ko example line ki tarah dikhaya gaya hai, jabki live Jenkins pe pipeline paused dikhegi.

Timeout na ho to woh wait bahut der tak reh sakta hai. Shuruat mein message saaf rakho—pehle yeh samajh lo ki kaun haan dega aur kaun si file jayegi, phir timeout ka number choose karna, jo aapka faisla hoga, koi live metric nahi. Jo bhi input de, uska naam log mein aana chahiye. Sample mein submitter set nahi hai, lekin apni team mein sirf deploy role ko permission dena, har login ko nahi. Yeh Jenkins ki security hai; sirf file ki ek line se security poori nahi hoti.

### Token id hai, value nahi

`credentials('demo-token-id')` store se secret dhoondhta hai aur `DEMO_TOKEN` mein bind karta hai. File mein sirf id hai. Id ki jagah asli token likhoge to woh git history mein chala jayega. Placeholder ko replace karte waqt bhi value mat likhna, nayi id likhna. `DEMO_TOKEN` ko echo mat karna. Log team ke saamne hota hai. Masking kabhi kabhi chhoot jaati hai. Command ko env var use karne do, print karne mat do. Sample ka echo token ko chhuta hi nahi.

`demo-token-id` kisi account ki asli id nahi hai. Yeh seekhne ka naam hai. Apne Jenkins mein jo id banaoge woh alag hogi. File ko turant chala doge to credential not found aa sakta hai, kyunki store mein woh id hai hi nahi. Woh error expected hai. Pehle store mein id banao, phir file mein wahi id likho. Value chat mein mat bhejo.

| | `input` click | Automatic deploy |
| --- | --- | --- |
| Kya hai | Insaan haan bole, tab file jaaye | Pipeline khud ship kare |
| Syntax | `input message:` stage ke steps mein | Deploy step bina input ke |
| Kab use karo | Jab rollback abhi clear na ho | Jab wapas laana jaldi ho sake |
| Speed ya memory | Wait ka time, insaan ke faisle tak | Users tak jaldi, galat release ka risk |
| Common pitfall | Pull request pe input laga dena | Bina rollback ke automatic ship |

Pehle `input` wala deploy choose karo, kyunki tested artifact ready rehti hai aur ek insaan waqt chunta hai.

### File upar se neeche

File padho: `agent any`, `environment` with credentials, phir Deploy stage, `when` branch main, input message, phir echo. Echo deploy ka placeholder hai. Input `steps` ke andar hai, `when` ke andar nahi. Yeh alag blocks hain. Example output input line aur deploy line dikhata hai, phir `Finished: SUCCESS`. Yeh main branch par haan milne ke baad ka reading sample hai. Is page ne button nahi dikhaya aur token inject nahi kiya.

`when` aur input ko hata kar automatic deploy tab banana jab rollback clear ho. Rollback ka matlab purani tested file ko wapas lana hai. Naya compile nahi. Account id aur asli token value is file mein nahi hain.

## Example

Neeche ki file credential id bind karti hai, Deploy ko main tak limit karti hai, aur input se haan maangti hai. Syntax [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) pe environment aur input ke neeche hai. GitHub Actions agle chapter ka topic hai.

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

Pehle andaaza lagao ki haan wala message echo se pehle aayega.

```output
Deploy the tested artifact to the demo environment?
deploy the artifact from the earlier stage
Finished: SUCCESS
```

Pehli line input ka message hai. Doosri line placeholder deploy hai. `Finished: SUCCESS` sample ka end hai. Live run pause dikhati hai jab tak koi proceed na kare. Yeh page ne token inject nahi kiya. `demo-token-id` store mein pehle banana padega.

Khud try karo. File mein token ki value kyun nahi, sirf id kyun hai?

:::answer
File git mein jaati hai. Value history, fork, aur log mein reh sakti hai. `credentials('demo-token-id')` sirf placeholder id hai. Store value inject karta hai. Echo se `DEMO_TOKEN` mat dikhao. Id store mein pehle banti hai, phir file mein likhi jaati hai.
:::

## Common mistakes

- Deploy stage mein dubara compile kar dena. Ship woh bytes nahi hoti jo tests ne dekhi.
- Feature branch pe deploy chala dena. `when branch main` us phase ko skip karta hai.
- Pull request pe `input` laga dena. Authors wait mein atak jaate hain.
- `demo-token-id` ki jagah asli token likh dena. Git history secret ko pakad leti hai.
- `DEMO_TOKEN` ko log mein echo kar dena. Masking har baar kaafi nahi hoti.

## Summary

- **File.** Deploy wahi artifact bhejta hai jo pehle test aur archive ho chuki hai.
- **main.** `when { branch 'main' }` feature branch ko is stage se rokta hai.
- **input.** Pipeline tab tak rukti hai jab tak koi insaan haan na de.
- **Id.** File mein `demo-token-id` hai. Value credential store mein rehti hai.
- **Rollback.** Automatic deploy tab, jab purani tested file wapas aa sake.

Agle chapter GitHub Actions mein aap workflow, job, runner, aur steps padhoge.

## Practice

1. Deploy stage dubara build kyun nahi karti?

:::answer
Tests ne jo file dekhi, users ko wahi file chahiye. Naya compile alag bytes bana sakta hai. Sample ka echo earlier stage ki artifact ki baat karta hai. Asli download yahan nahi hai, lekin rule wahi hai. Archive wali file aage jaati hai. Deploy machine pe `sh` build mat jodna.
:::

2. `demo-token-id` asli secret kyun nahi hai?

:::answer
Yeh placeholder id hai, taaki file ka shape dikhe. Store mein yeh id hai hi nahi, isliye copy karke turant chalaoge to credential not found expected hai. Pehle apni id store mein banao, phir wahi naam file mein likho. Value kabhi file, chat, ya echo mein mat likhna.
:::

## Interview Q&A

:::qa
Deploy stage ko safe kaise rakho ge?
---
Main wahi artifact bhejunga jo tests aur archive pehle dekh chuke hon, dubara compile nahi. Stage sirf main pe chalegi, when branch main ki wajah se. input ek insaan se haan maangega, jab tak rollback clear na ho. Token ki value file mein nahi hogi. credentials sirf demo-token-id jaisi placeholder id bind karta hai, aur store value inject karta hai.
:::

:::qa
input aur automatic deploy alag kyun hain?
---
input pipeline ko rokta hai jab tak koi insaan proceed na kare. Yeh delivery ka click hai. Automatic deploy woh click pipeline ko de deta hai. Bina rollback ke automatic ship kharab release users tak chhod deta hai. Rollback ka matlab purani tested file wapas lana hai, naya compile nahi. Pull request pe input mat lagana, warna authors atak jaate hain.
:::

:::qa
Credential id aur value alag kyun rehti hain?
---
Jenkinsfile git mein commit hoti hai. Asli token usme likhoge to history, fork, aur logs use pakad sakte hain. File mein sirf id hoti hai, jaise demo-token-id, jo placeholder hai. Store run ke time DEMO_TOKEN mein value bind karta hai. Us variable ko echo mat karna. Pehle store mein id banao, phir file mein wahi id likho.
:::

:::qa
when branch main branch protection kyun nahi hai?
---
when sirf yeh kehta hai ki deploy stage is pipeline mein kab chale. Kaun seedha main pe push kar sakta hai, yeh git ki branch protection karti hai: review, aur direct push band. Dono layers chahiye. Sirf when likh dena repo ko lock nahi karta. Galat branch string se stage hamesha skip rehti hai, isliye pehle default branch ka naam match karo.
:::
