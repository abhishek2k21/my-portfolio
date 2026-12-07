---
title: "Build artifacts"
slug: artifacts
section: cicd
code: none
description: "Artifact woh saved file hai jo baad wala step ya insaan dubara build kiye bina use karta hai."
tags: [artifact, jenkins, archive, fingerprint]
---

## Introduction

Artifact woh file hai jo pipeline banati hai aur save karti hai taaki baad wala step ya koi insaan wahi bytes download kar sake. Jar, zip, ya test report artifact ho sakte hain. Yeh source code nahi hai. Source git mein rehta hai. Artifact us build ka product hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Sample mein sh ek chhoti text file build/app.txt banata hai, phir archiveArtifacts us path ko save karta hai aur fingerprint true rakhta hai. Fingerprint us file ka checksum hai jo Jenkins record karta hai, taaki pata chale kaun si build ne file banayi. Yahan Jenkins start nahi hota. Path placeholder hai, asli payment file nahi. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

## 1. What you save

### 1.1 Bytes, not a folder story

Log yeh nahi kehta ki aapne kaam kar liya. Saved file kehti hai. Agar pipeline ke end pe koi jar, zip, ya report archive nahi hoti to agli stage ke paas rakhne ko kuch nahi hota. Demo order service mein socho ki app.txt wahi receipt hai jo aage jayegi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Source code ko artifact mat bolo. Source badalta rehta hai aur git uska ghar hai. Artifact ek build number se juda hota hai. Do builds do alag files ho sakti hain chahe git sha same ho, agar beech mein tool ka version badal gaya ho. Isliye file ko build se jod kar rakho. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

### 1.2 Build once

Sahi aadat yeh hai: ek baar build karo, artifact save karo, aur deploy wahi file use kare. Production machine pe dubara compile mat karo. Dubara compile karoge to test wali file aur ship wali file alag ho sakti hain, aur aap sochoge tests ne yahi file dekhi thi. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Sample ki text file asli jar nahi hai. Woh pattern dikhati hai: pehle file bano, phir archive karo. Apni repo mein path build/libs/*.jar jaisa ho sakta hai. Jab tak pattern ek bhi file se match na kare, archive step fail hona chahiye, chup chap success nahi. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

## 2. archiveArtifacts

### 2.1 The path pattern

archiveArtifacts artifacts: 'build/app.txt' Jenkins ko woh relative path archive karne ko kehta hai. Path workspace ke andar hona chahiye. Galat folder likh doge to step ko file nahi milegi. Default yeh hai ki koi match na ho to build fail ho, jo ek acchi gate hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

sh 'mkdir -p build && echo demo > build/app.txt' pehle directory banata hai phir ek line likhta hai. Yeh demo bytes hain, koi customer data nahi. Echo ke baad archive isliye hai taaki file exist kare. Ulta order archive ko khali chhod dega. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

### 2.2 fingerprint

fingerprint: true Jenkins se kehta hai ki file ka checksum record karo. Baad mein aap dekh sakte ho ki yeh bytes kis build se aayi. Yeh magic deploy nahi hai. Yeh identity hai. Bina fingerprint ke bhi archive ho sakta hai, lekin track karna mushkil hota hai. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Checksum ko secret mat samajhna. Woh file ke contents ka hash hai, password nahi. Sample file mein sirf shabd demo hai. Apni asli jar ka hash bhi public build log mein aa sakta hai. Secret us hash mein mat chhupana, secret file mein hona hi nahi chahiye. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

## 3. What not to archive

### 3.1 Secrets and junk

Artifact mein password file, key, ya customer export mat daalna. Archive aksar team download kar sakti hai. Jo bhi pattern mein aa gaya woh save ho jaata hai. Pattern ko chhota rakho: ek jar ya ek report. Poora home directory mat archive kar dena. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.

Test report ko artifact ke roop mein rakhna useful hai kyunki log scroll mein detail kho jaati hai. Lekin report mein bhi sensitive data aa sakta hai agar test ne use print kiya. Pehle tests ko secret print karne se roko, phir report archive karo. Step ke naam ek baar zor se bolo, pehle se aakhri tak, phir sample file ko dobara dekho kyunki order hi pipeline hai.

### 3.2 Do not rebuild to deploy

Deploy stage ko dubara sh './gradlew build' nahi karna chahiye. Use pichli stage ki archived file leni chahiye. Warna aap woh file ship karoge jo tests ne nahi dekhi. Yeh rule simple hai aur isse bohot si release bugs rukti hain. Agar koi step fail ho sakta hai to likho ki agla step tab tak kuch nahi karega jab tak failure fix na ho.

Agar artifact bahut badi hai to storage ka sawal alag hai. Use ignore mat karo, lekin pehle sahi file chuno. Sample ki app.txt chhoti hai taaki idea dikhe. Asli jar badi hogi. Pattern se sirf wahi file aani chahiye jo deploy karni hai, sources nahi. Is picture mein asli password, asli bucket name, ya live account se copy kiya hua number mat rakho.

## 4. Read the sample

### 4.1 Two lines inside steps

Stage ka naam Package hai. Steps mein pehli line file banati hai aur doosri archive karti hai. Dono ek hi stage mein hain taaki beech mein koi aur stage file ko na hata de. Aap padhte waqt path build/app.txt ko dono lines mein dhoondho. Woh match hona chahiye. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

Example output Archived build/app.txt aur ek fingerprint line dikhata hai, phir Finished SUCCESS. Yeh padhne ka sample hai. Is page ne shell command agent pe nahi chalayi. Jab aap khud chalaoge tab workspace ka path log mein zyada detail ke saath aayega. Dost ko yeh demo order service se samjhao, aur kisi company ki private kahani mat banao.

### 4.2 Replace the placeholder

Jab aap copy karo to echo demo ki jagah apna build command likhna, aur path ko us file se badalna jo command banati hai. Pattern itna chauda mat rakho ki logs aur keys bhi aa jayein. Ek baar local workspace mein file ka naam dekh kar pattern likho. File ke neeche wala output sirf example hai, aur yeh site build ke time tool start nahi karti.

Agar archive fail ho to pehle path check karo, Jenkins ko nahi. File bani ya nahi, yeh sh ki exit se pata chalega. Phir pattern. Fingerprint tab sochna jab archive green ho. Pehle file ka hona zaroori hai. File mein ek line pe ungli rakho aur bolo us line ka kaam kya hai, phir agali line pe wahi karo.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Jenkins archiveArtifacts step asli config ka shape hai. Neeche ka output example hai, kyunki yeh site build ke time Jenkins ya GitHub Actions start nahi karti. Demo naam ko apne naam se badal dena, aur secret ko file mein paste mat karna.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Package') {
            steps {
                sh 'mkdir -p build && echo demo > build/app.txt'
                archiveArtifacts artifacts: 'build/app.txt', fingerprint: true
            }
        }
    }
}
```

Example output, CI mein nahi chalta:

```output
Archived build/app.txt
fingerprint recorded
Finished: SUCCESS
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An artifact is the file a build saves, not the source code. | Artifact saved file hai, source nahi.
line: Build once, and deploy those same bytes. | Ek baar build karo, wahi bytes deploy karo.
line: If the archive path matches nothing, the build should fail. | Path match na kare to build fail honi chahiye.
line: A fingerprint is a checksum, not a password. | Fingerprint checksum hai, password nahi.
line: Do not archive keys or a customer export. | Keys ya customer export archive mat karo.
line: The sample app.txt is a placeholder, not a real jar. | app.txt placeholder hai, asli jar nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. What you save.** Log yeh nahi kehta ki aapne kaam kar liya. Saved file kehti hai. Agar pipeline ke end pe koi jar, zip, ya report archive nahi hoti to agli stage ke paas rakhne ko kuch nahi hota. Demo order service mein socho ki app.txt wahi receipt hai jo aage jayegi. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.
- **2. archiveArtifacts.** archiveArtifacts artifacts: 'build/app.txt' Jenkins ko woh relative path archive karne ko kehta hai. Path workspace ke andar hona chahiye. Galat folder likh doge to step ko file nahi milegi. Default yeh hai ki koi match na ho to build fail ho, jo ek acchi gate hai. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.
- **3. What not to archive.** Artifact mein password file, key, ya customer export mat daalna. Archive aksar team download kar sakti hai. Jo bhi pattern mein aa gaya woh save ho jaata hai. Pattern ko chhota rakho: ek jar ya ek report. Poora home directory mat archive kar dena. Jab failure path bina dekhe samajh aa jaye tab rukna, kyunki beginner aksar wahi hissa chhod dete hain.
- **4. Read the sample.** Stage ka naam Package hai. Steps mein pehli line file banati hai aur doosri archive karti hai. Dono ek hi stage mein hain taaki beech mein koi aur stage file ko na hata de. Aap padhte waqt path build/app.txt ko dono lines mein dhoondho. Woh match hona chahiye. Green line jisme check skip ho gaya ho, success nahi hai, isliye us check ka naam likho jo sach mein chalna chahiye.

## Practice Questions

1. Artifact ko source code se kaise alag karoge?

:::answer
**Jawab:** Source git mein rehta hai. Artifact ek build ka saved product hai.

1. Jar ya report ko product bolo.
2. Source ko artifact mat bolo.
3. File ko build number se jodo.

**Edges:** Same git sha bhi do alag files de sakta hai agar tool version badal gaya ho.
:::

2. Production pe dubara compile kyun nahi karte?

:::answer
**Jawab:** Kyunki test wali file aur ship wali file alag ho sakti hain.

1. Ek baar build karo.
2. Archive karo.
3. Deploy wahi bytes le.

**Edges:** Deploy stage mein dubara gradle build mat likho.
:::

3. archiveArtifacts ko file na mile to kya hona chahiye?

:::answer
**Jawab:** Build fail honi chahiye, chup success nahi.

1. Path workspace relative hai.
2. Pehle file banao.
3. Phir pattern match karo.

**Edges:** Ulta order archive ko khali chhod deta hai.
:::

4. fingerprint true kya record karta hai?

:::answer
**Jawab:** File ka checksum, taaki bytes kis build se aayi yeh pata chale.

1. Yeh deploy nahi hai.
2. Yeh identity hai.
3. Hash password nahi hai.

**Edges:** Bina fingerprint ke bhi archive ho sakta hai.
:::

5. Archive pattern chauda kyun nahi rakhte?

:::answer
**Jawab:** Keys, logs, aur customer export bhi match ho kar save ho sakte hain.

1. Ek jar ya ek report rakho.
2. Home directory mat archive karo.
3. Tests ko secret print karne se roko.

**Edges:** Jo pattern mein aaya woh team download kar sakti hai.
:::

6. Sample ki app.txt asli jar kyun nahi hai?

:::answer
**Jawab:** Woh placeholder bytes hain taaki archive ka order dikhe.

1. echo demo customer data nahi hai.
2. Path dono lines mein same hai.
3. Apni jar ka path baad mein lagana.

**Edges:** Example output live agent ka log nahi hai.
:::

## Assignment

Paper pe Package stage likho jisme pehle ek file bane aur phir archiveArtifacts usi path ko save kare, fingerprint true ke saath. Path ko demo-order.txt rakho, jar ka jhoot mat likho. Neeche teen rules likho: source artifact nahi hai, deploy dubara compile nahi karega, aur pattern mein secret file nahi aayegi. Example output ko live log mat samajhna, sirf order match karna.

## Q&A

:::qa
Artifact ki definition interview mein kaise doge?
---
Main bolunga ki artifact woh file hai jo ek build banati hai aur pipeline save karti hai, taaki baad wala step ya insaan wahi bytes use kare. Source code artifact nahi hai, woh git mein rehta hai.

Phir main build once ka rule bolunga. Production pe dubara compile karne se tested file aur shipped file alag ho sakti hain. Fingerprint checksum hai jo file ko build se jodta hai, deploy ka replacement nahi.
:::

:::qa
archiveArtifacts fail kab hona chahiye?
---
Jab pattern kisi file se match na kare. Chup success ka matlab hai agli stage ko kuch nahi milega aur log phir bhi green dekh kar aage badh jayenge. Default fail ek gate hai.

Pehle sh se file banao, phir archive karo. Path workspace ke andar relative hona chahiye, warna step file dhoondhta hi reh jaata hai. Galat folder sabse common galti hai, Jenkins ka poora crash nahi.
:::

:::qa
Fingerprint password kyun nahi hai?
---
Woh file contents ka checksum hai jo yeh batata hai ki yeh bytes kis build se aayi. Ise secret ki tarah treat mat karo, aur secret ko file ke andar chhupao bhi mat.

Sample mein sirf demo shabd hai. Asli jar ka hash log mein dikh sakta hai. Jo cheez download ho sakti hai usme key ya customer export mat daalo. Pattern chhota rakho.
:::

:::qa
Deploy stage dubara build kyun na kare?
---
Kyunki doosri compile alag bytes bana sakti hai. Tests ne pehli file dekhi thi. Aap dusri file ship karke sochoge ki tests pass the, jabki unhone yeh bytes dekhe hi nahi.

Sahi flow archive se file uthana hai. Sample mein deploy stage hai hi nahi, sirf package hai, taaki saved file ka idea alag se clear ho. Agle deploy chapter mein wahi file aage jaani chahiye.
:::

:::qa
Test report ko artifact banana kab theek hai?
---
Jab aap failed test ka detail log scroll ke bahar rakhna chahte ho. Report padhna aasan hota hai. Pehle yeh check karo ki report mein secret print to nahi ho raha.

Poori workspace ya home directory archive mat karo. Ek report path kaafi hai. Sensitive print ko test code se hatao, archive se nahi chhupana.
:::

:::qa
Example Archived line kitni live hai?
---
Woh example hai jo order dikhati hai: file bani, archive hui, fingerprint record hua. Is page ne agent pe shell nahi chalaya. Live log mein workspace ka lamba path hoga.

Aap apni run mein wahi order dhundo. Path alag ho sakta hai. Agar archive line test se pehle aaye to file ka order galat copy ho gaya hai.
:::

