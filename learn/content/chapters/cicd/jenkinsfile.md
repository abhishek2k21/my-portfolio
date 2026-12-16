---
title: "The Jenkinsfile"
slug: jenkinsfile
section: cicd
description: "Declarative Jenkinsfile repo mein pipeline rakhti hai: agent, stages, steps, aur post."
tags: ["jenkins", "jenkinsfile", "pipeline"]
code: none
template: concept
---

## Why it matters

Job ka config sirf Jenkins UI mein ho to pull request us command ko nahi dikhati, aur do hafte baad koi nahi batata kaun sa step chala. Aap review ke bina pipeline badal dete ho. Asli job mein jo chalta hai woh repo ki Jenkinsfile mein hota hai, usi change ke saath. Interviewer declarative block, stage, aur post always poochta hai. Yeh chapter woh file padhna sikhata hai, install nahi.

## Definition

Jenkinsfile woh text file hai jisme pipeline code ki tarah repo ke andar rehti hai. English mein isse pipeline as code kehte hain. Declarative form mein bahar `pipeline` block hota hai, aur uske andar `agent`, `stages`, aur `post` ki jagah fixed hoti hai. Ek stage named phase hai. Ek step us phase ke andar ek kaam hai.

Chhota example mein Build stage `echo` se ek message print karti hai, Test stage doosra message print karti hai, aur `post` ka `always` har run ke baad ek finished line bolta hai. Echo compile nahi karta. Woh step ki jagah dikhata hai. Scripted Groovy baad ka shape hai. Pehli file declarative rehti hai.

## How it works

### File repo mein kyun rehti hai

UI mein chhupa hua job config pull request mein diff nahi dikhata. Log bhool jaate hain kaun si command chal rahi hai, kyunki click history git history nahi hoti. Jenkinsfile usi commit ke saath review hoti hai. Jo line badli, woh line dikhti hai. Yeh isliye kaam karta hai kyunki pipeline bhi code hai, alag notebook ki yaad nahi.

Demo order service ki file repo ke root pe `Jenkinsfile` naam se rehti hai. Jenkins us naam ko dhundhta hai jab job pipeline from SCM use karti hai. Naam badloge to job ko naya path dena padega. Pehle standard naam rakho taaki shape saaf rahe. Is page ne koi controller start nahi kiya. Aap text padh rahe ho.

Secret is file mein nahi aata. Credential id baad ke deploy chapter ka topic hai. Yahan sirf echo hai, koi token nahi. Account id, asli bucket, ya live number bhi nahi hai. Braces ka hisaab match hona chahiye, warna file padhi hi nahi jaati.

### Declarative jagah fixed rakhta hai

Declarative pipeline mein aapko pata hota hai ki `agent` kahan likha jayega, `stage` kahan, aur `post` kahan. Yeh fixed map beginner ko file turant padhne deti hai. Scripted pipeline poori Groovy hoti hai. Woh powerful hai, lekin jagah aap khud choose karte ho, isliye review mein dhundhna padta hai ki agent kahan chhupa hai.

`agent any` ka matlab hai scheduler kisi bhi free agent ko kaam de sakta hai. Yeh shuruat ke liye theek hai kyunki machine ka choice file ko bhari nahi karta. Limit yeh hai ki agent pe woh tool hona chahiye jo step maangta hai. Linux label agle chapter ka topic hai. Abhi `any` ko stage ke andar mat chhupao. Agent block pipeline ke turant andar rehta hai.

Pehli file tab tak declarative rakho jab tak Build aur Test seedhe na dikhen. Scripted form tab sochna jab fixed shape ek step ko rok rahi ho. Us din bhi agent, stage, aur post ka idea wahi rehta hai. Sirf likhne ka style badalta hai.

### Stage naam hai, step kaam hai

`stage('Build')` aur `stage('Test')` isliye matter karte hain kyunki log aur UI phase ko usi naam se dikhate hain. Do hafte baad `step1` ya `mystery` kisi ko nahi batata ki phase mein kya hua. Naam chhota rakho aur kaam se jodo. Do stage ka ek hi naam mat rakho, warna fail kaun si phase mein hua, yeh log mein ghul jaata hai.

Har stage ke andar `steps` block hota hai. Ek step ek action hai. Sample mein `echo` message print karta hai. `sh` agent pe shell command chalata hai, lekin woh command yahan nahi hai, kyunki yeh page Gradle start nahi karti. Jab `sh` aayega, command agent pe chalegi, aapke laptop pe comment ki tarah nahi. Laptop pe green hone se agent green nahi hota.

`echo` ko placeholder ki tarah padho. Apni repo mein uski jagah wahi test command likhna jo fail pe non-zero exit de. Jab tak braces aur order clear na hon, badi command mat jodna. Pehle file structurally theek honi chahiye.

### post always har run ke baad chalta hai

`post` block `stages` ke baad aata hai. `always` ke andar ka step tab bhi chalta hai jab Build ya Test fail ho jaye. Isliye finished message yahin rakhte hain. Cleanup ka idea bhi yahin baithta hai, kyunki beech ka step fail par skip ho sakta hai. Workspace purani files chhod de to agli run unhe fresh test samajh sakti hai. Sample mein delete command nahi hai, sirf finished echo hai.

`success` sirf green run pe chalta hai. `failure` sirf red run pe chalta hai. Jeet ka message `always` mein daal doge to failed build bhi jeet dikhayegi. Message alag hona chahiye to alag condition use karo. `always` un dono ka substitute nahi hai. Pehle message wala `always` likho. Delete step tab jodna jab workspace ki purani file sach mein result ko jhoot bola de.

| | Declarative | Scripted |
| --- | --- | --- |
| Kya hai | Agent, stages, aur post ki jagah fixed | Poori Groovy, shape aap choose karte ho |
| Syntax | `pipeline { agent any stages post }` | `node` aur free Groovy |
| Kab use karo | Pehli file, review seedha ho | Jab fixed shape ek step rok de |
| Speed ya memory | Wahi agent, padhna tez | Wahi run, review lamba |
| Common pitfall | Ek missing brace poori file tod deti hai | Beginner script mein kho jaata hai |

Pehli file declarative choose karo, kyunki jagah fixed hai aur pull request ka diff seedha padh jaata hai.

### Braces bina Jenkins ke bhi ginne hain

Groovy file mein har `{` ka ek `}` hona chahiye, aur parentheses bhi match hone chahiye. Yeh site Jenkins controller start nahi karti. Woh file ko text ki tarah padh kar braces ka balance dekh sakti hai. Aap bhi gin sakte ho: `pipeline`, `stages`, do `stage`, do `steps`, `post`, aur `always`. Single quotes ke andar ka text brace count mein nahi aata, jaise `echo 'compile the demo app'`. Quote phir bhi band hona chahiye.

Balance sahi hone ka matlab yeh nahi ki agent pe tools installed hain. Woh alag sawal hai. Pehle file structurally theek honi chahiye. Ek missing brace se idea sahi ho to bhi file toot jaati hai. Copy karte waqt braces ko akela mat chhodna.

## Example

Neeche ki file chhoti declarative pipeline hai. Bahar `pipeline` hai, andar `agent any`, phir do stage, phir `post always`. Syntax [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) pe hai. Label agle chapter mein aayega. Yahan agent koi bhi free machine ho sakti hai.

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

Pehle andaaza lagao ki finished line stage ke baad aayegi ya pehle. Neeche ka text example output hai, live server nahi.

```output
compile the demo app
run unit tests
pipeline finished
Finished: SUCCESS
```

Pehli line Build ki hai, doosri Test ki, teesri `always` ki. `Finished: SUCCESS` sample ka end marker hai, live controller ka poora log nahi. Live log mein timestamps aur node ka naam extra aayenge. Order match karo. Test pehle dikhe to file galat hai. Yeh page ne agent provision nahi kiya.

Khud try karo. `post always` red run pe kyun chalta hai, aur `success` kyun nahi?

:::answer
`always` har run ke baad chalta hai, chahe stage pass ho ya fail, isliye cleanup ya finished message yahin rehta hai. `success` sirf green run pe chalta hai. Jeet ka message `always` mein ho to failed build bhi jeet dikhti hai.
:::

## Common mistakes

- Pipeline ko sirf UI ke click mein rakh dena. Pull request us command ka diff nahi dikhati.
- Stage ka naam `step1` rakh dena. Do hafte baad log se kaam pata nahi chalta.
- `echo` ko asli compile samajhna. Sample sirf message print karta hai.
- Jeet ka mail `always` mein daal dena. Red run bhi jeet dikha deti hai.
- Ek brace khula chhod dena. Idea sahi ho to bhi file padhi nahi jaati.

## Summary

- **Repo.** Jenkinsfile pipeline ko usi change ke saath review mein rakhti hai.
- **Declarative.** `agent`, `stages`, aur `post` ki jagah fixed hoti hai.
- **Stage.** Naam phase dikhata hai. Step uske andar ek kaam hai, jaise `echo`.
- **Post.** `always` green aur red dono ke baad chalta hai. `success` sirf green pe.
- **Braces.** Har open ka close hona chahiye. Balance ka matlab tools installed nahi.

Agle chapter Jenkins agents mein aap controller, agent, aur label padhoge.

## Practice

1. Declarative Jenkinsfile ke andar kaun se teen blocks hote hain?

:::answer
`pipeline` ke andar `agent`, `stages`, aur `post` hote hain. `agent any` kisi free agent ko kaam de sakta hai. `stages` ke andar har stage ka naam aur `steps` hote hain. `post` end pe aata hai. Scripted pipeline mein yeh jagah fixed nahi hoti, isliye pehli file declarative rakho.
:::

2. `post always` aur `post success` alag kyun hain?

:::answer
`always` har run ke baad chalta hai, red ho ya green. `success` sirf green pe chalta hai. Jeet ka message `always` mein daaloge to failed build bhi jeet dikhayegi. Cleanup jaisa kaam `always` mein sochte hain, kyunki beech ka step fail par skip ho sakta hai. Sample mein sirf finished echo hai.
:::

## Interview Q&A

:::qa
Jenkinsfile ko repo mein kyun rakhte hain?
---
Pipeline usi change ke saath review hoti hai. UI mein chhupa job config pull request mein nahi dikhta, isliye log bhool jaate hain kaun si command chal rahi hai. Declarative file mein agent, stages, aur post ki jagah fixed hoti hai. Beginner us shape ko padh sakta hai. Scripted Groovy tab aata hai jab fixed shape kam padne lage.
:::

:::qa
Stage aur step ka farak kya hai?
---
Stage ek named phase hai jo log mein dikhti hai, jaise Build ya Test. Step us phase ke andar ek kaam hai, jaise echo ya baad mein sh. Naam step1 ho to do hafte baad phase pehchan mein nahi aati. Naam kaam bataye. Sample ka echo compile nahi karta. Woh sirf message hai, taaki step ki jagah dikhe.
:::

:::qa
agent any ka matlab kya hai, aur limit kya hai?
---
agent any ka matlab hai scheduler kisi bhi free agent ko kaam de sakta hai. Shuruat mein shape saaf rehti hai, isliye any theek hai. Limit yeh hai ki agent pe woh tool hona chahiye jo step maangta hai. Laptop pe green hone se agent green nahi hota. Linux label agle chapter ka topic hai. Abhi any ko stage ke andar mat chhupana.
:::

:::qa
Braces ka balance Jenkins start kiye bina kaise dekha jaata hai?
---
Yeh site controller start nahi karti. Woh file ko text ki tarah padhti hai aur `{` `}` `(` `)` aur `[` `]` ka balance dekhti hai. Quotes ke andar ka text us count se bahar rehta hai. Balance sahi hone ka matlab yeh nahi ki agent pe JDK ya build tool installed hai. Pehle file structurally theek honi chahiye, phir tools ki baat aati hai.
:::
