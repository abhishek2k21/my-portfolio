---
title: "Build artifacts"
slug: artifacts
section: cicd
description: "Artifact woh saved file hai. Build ek baar hoti hai, aur deploy wahi bytes leta hai."
tags: ["artifact", "jenkins", "archive"]
code: none
template: concept
---

## Why it matters

Archive ke bina agli stage ke paas wahi bytes nahi rehti, aur deploy machine dubara compile karke alag file bana sakti hai. Isse test wali jar aur deploy hone wali jar alag-alag ho jaati hain. Asli job mein build ek baar hoti hai, aur phir wahi artifact aage jaata hai. Interviewer aksar archive path, empty match, aur fingerprint ke baare mein poochta hai. Yeh chapter usi saved file ke baare mein sikhata hai; Jenkins yahan start nahi hota.

## Definition

Artifact woh file hai jo pipeline banati aur save karti hai, taaki baad wala step ya koi insaan wahi bytes download kar sake. Jar, zip, ya test report artifact ho sakte hain. Yeh source code nahi hai, kyunki source git mein rehta hai; artifact ek specific build number se juda hota hai.

Iska chhota example `build/app.txt` hai, jahan `sh` pehle directory banata hai aur usme `demo` likhta hai. `archiveArtifacts` us path ko save karta hai, aur `fingerprint: true` file ka checksum record karta hai. Yeh text file asli jar nahi hai, balki sirf pattern dikhane ke liye hai, aur isme koi customer data nahi hai.

## How it works

### Bytes save hoti hain, folder ki kahani nahi

Sirf log dekh kar kaam poora nahi maana jaata; saved file hi asli saboot hoti hai. Agar pipeline ke end pe koi jar, zip, ya report archive nahi hoti, to agli stage ke paas rakhne ko kuch nahi hota. Demo order service mein `app.txt` wahi receipt hai jo aage jayegi. Source ko artifact mat bolo, kyunki source badalta rehta hai, jabki artifact us build ka product hai. Agar beech mein tool ka version badal gaya ho, to same git sha par bhi do builds alag-alag files bana sakti hain, isliye file ko build se jod kar rakho.

Sahi aadat yeh hai: ek baar build karo, artifact save karo, aur deploy wahi file use kare. Production machine pe dubara compile mat karo, kyunki dubara compile karne se test wali file aur ship wali file alag ho sakti hain. Aap maan loge ki tests ne yahi bytes check ki thi, jabki tests ne doosri file dekhi thi. Yeh rule simple hai, aur isse release ki badi galtiyan rukti hain.

### archiveArtifacts path maangta hai

`archiveArtifacts artifacts: 'build/app.txt'` Jenkins ko workspace ke andar woh relative path archive karne ko kehta hai. Galat folder likhoge to step ko file nahi milegi, aur default yeh hai ki koi match na ho to build fail ho. Yeh ek accha gate hai, isliye khali pattern ko chup-chaap success mat banana. Pattern itna chauda bhi mat rakho ki logs aur keys bhi aa jayein—ek jar ya ek report kaafi hai, poora home directory kabhi archive mat karna.

`sh 'mkdir -p build && echo demo > build/app.txt'` pehle directory banata hai, phir demo bytes ki ek line likhta hai. Echo ke baad archive isliye hai taaki file exist kare, kyunki ulta order archive ko khali chhod deta hai. Dono lines ek hi Package stage mein hain taaki beech mein koi aur stage file ko na hata de, aur path `build/app.txt` dono jagah match hona chahiye.

### Fingerprint checksum hai

`fingerprint: true` Jenkins se kehta hai ki file ka checksum record karo, taaki baad mein dikhe ki yeh bytes kis build se aayi. Yeh deploy nahi hai; yeh file ki identity hai. Bina fingerprint ke bhi archive ho sakta hai, lekin track karna mushkil hota hai. Checksum secret nahi hai—woh file ke contents ka hash hai, password nahi. Sample file mein sirf shabd `demo` hai, jabki asli jar ka hash bhi build log mein aa sakta hai, isliye secret file mein hona hi nahi chahiye.

Artifact mein password file, private key, ya customer export mat daalna. Archive aksar team download kar sakti hai. Jo bhi pattern mein aa gaya woh save ho jaata hai. Test report ko rakhna useful hai, kyunki log scroll mein detail kho jaati hai. Report mein bhi sensitive line aa sakti hai agar test ne use print kiya. Pehle tests ko secret print karne se roko, phir report archive karo.

| | Ek baar archive | Deploy pe dubara build |
| --- | --- | --- |
| Kya hai | Tested bytes save, wahi file aage | Deploy machine naya compile karti hai |
| Syntax | `archiveArtifacts` aur path | Deploy stage mein phir se `sh` build |
| Kab use karo | Jab ship wahi file ho jo test ne dekhi | Kabhi nahi, jab tak lesson yeh na ho |
| Speed ya memory | Ek file store, doosri CPU nahi | Doosri compile, alag bytes ka risk |
| Common pitfall | Path match na kare aur empty success | Tests ne jo file dekhi woh ship nahi hoti |

Tested file ko archive karke wahi bytes deploy karo, kyunki doosri compile alag jar bana sakti hai.

### Kya archive nahi karte

Pattern `build/libs/*.jar` jaisa ho sakta hai jab apni repo mein asli jar bane. Jab tak pattern ek bhi file se match na kare, archive step fail hona chahiye. Sample ki `app.txt` chhoti hai taaki idea dikhe. Asli jar badi hogi. Sirf wahi file pattern mein aani chahiye jo deploy karni hai, sources nahi. Storage ka sawal alag hai. Use ignore mat karo, lekin pehle sahi file chuno.

Agar archive fail ho to pehle path check karo—file bani ya nahi, yeh `sh` ke exit se pata chalega—aur phir pattern dekho. Fingerprint tab sochna jab archive green ho, kyunki pehle file ka hona zaroori hai. Is page ne agent par shell nahi chalaya hai, aur example output sirf padhne ke liye hai; account id aur asli bucket name is file mein nahi hain.

## Example

Neeche ki Package stage pehle file banati hai, phir us path ko archive karti hai. `fingerprint: true` checksum record karta hai. Jenkins step ka reference [archiveArtifacts](https://www.jenkins.io/doc/pipeline/steps/core/#archiveartifacts-archive-the-artifacts) hai. Test gate agle chapter ka topic hai. Yahan sirf saved file hai.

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

Pehle andaaza lagao ki archive ki line file banne ke baad aayegi.

```output
Archived build/app.txt
fingerprint recorded
Finished: SUCCESS
```

Pehli line batati hai ki path archive hua. Doosri line checksum ki hai. `Finished: SUCCESS` sample ka end hai. Live log mein workspace ka path zyada detail ke saath aayega. Yeh page ne `sh` nahi chalaya. Path match na kare to yeh success nahi milna chahiye.

Khud try karo. Deploy stage dubara `sh` se build kyun nahi karti?

:::answer
Doosri build alag bytes bana sakti hai. Tests ne pehli file dekhi, aur ship doosri file le jaata hai. Sahi pipeline ek baar build karti hai, `archiveArtifacts` se save karti hai, aur deploy wahi file download karta hai. Path khali ho to archive fail hona chahiye.
:::

## Common mistakes

- Source code ko artifact bol dena. Source git mein rehta hai. Artifact build ka product hai.
- Deploy machine pe dubara compile kar dena. Test wali file aur ship wali file alag ho jaati hain.
- Path itna chauda rakh dena ki keys aur logs bhi archive ho jayein.
- Koi file match na ho aur phir bhi success maan lena. Khali pattern gate tod deta hai.
- Fingerprint ko password samajhna. Woh checksum hai, secret nahi.

## Summary

- **Artifact.** Saved file hai, source nahi. Build number se judi hoti hai.
- **Ek baar.** Build ek baar hoti hai. Deploy wahi bytes leta hai.
- **Path.** `archiveArtifacts` workspace ke relative path ko save karta hai. Khali match fail hona chahiye.
- **Fingerprint.** Checksum record hota hai, taaki pata chale file kis build se aayi.
- **Secret.** Password, key, aur customer export pattern mein nahi aane chahiye.

Agle chapter Test gates mein aap exit code aur junit report padhoge.

## Practice

1. Deploy pe dubara build karna kyun galat hai?

:::answer
Tests ne jo bytes dekhe, ship ko wahi bytes chahiye. Deploy machine pe naya compile alag jar bana sakta hai, aur aap sochoge tests ne yahi file dekhi thi. Sahi order yeh hai: build, archive, phir wahi file deploy. Doosri compile is rule ko todti hai.
:::

2. Archive path kisi file se match na kare to kya hona chahiye?

:::answer
Build fail honi chahiye. Khali pattern ko success mat banao, warna agli stage ke paas rakhne ko kuch nahi hota aur log green dekh kar aage badh jaate hain. Pehle `sh` se file bani ya nahi, yeh dekho. Phir pattern ko us naam se match karo. Fingerprint tab sochna jab archive green ho.
:::

## Interview Q&A

:::qa
Artifact aur source code alag kyun hain?
---
Source git mein rehta hai aur badalta rehta hai. Artifact woh file hai jo ek build banati hai aur save karti hai, jaise jar ya test report. Do builds do alag files ho sakti hain chahe git sha same ho, agar tool ka version badal gaya ho. Isliye file ko build number se jod kar rakho. Log yeh nahi kehta ki kaam ho gaya. Saved file kehti hai.
:::

:::qa
Build once ka matlab kya hai?
---
Ek baar compile karo, archiveArtifacts se file save karo, aur deploy wahi bytes download kare. Production machine pe dubara build mat chalao. Doosri compile test wali file se alag jar bana sakti hai. Sample mein pehle app.txt banti hai, phir wahi path archive hota hai. Echo demo placeholder bytes hain, customer data nahi.
:::

:::qa
fingerprint true kya record karta hai?
---
Yeh file ka checksum record karta hai, taaki baad mein pata chale yeh bytes kis build se aayi. Yeh deploy nahi hai aur password bhi nahi hai. Bina fingerprint ke archive ho sakta hai, lekin track karna mushkil hota hai. Hash build log mein aa sakta hai, isliye secret us file mein hona hi nahi chahiye. Sample ki file mein sirf shabd demo hai.
:::

:::qa
Khali archive pattern success kyun nahi hai?
---
Agar pattern kisi file se match na kare to default build fail honi chahiye. Khali success ka matlab hai agli stage ke paas kuch nahi, aur log phir bhi green dikhta hai. Pattern chhota rakho: ek jar ya ek report. Keys, password file, aur customer export usme mat aane do. Pehle file ka hona zaroori hai, phir checksum.
:::
