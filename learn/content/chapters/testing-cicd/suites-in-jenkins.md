---
title: "A Test Stage in Jenkins"
slug: suites-in-jenkins
section: testing-cicd
description: "Jenkins ka test stage suite chalata hai aur suite fail ho to pipeline rok deta hai. Stage ka text repo mein rehta hai. Jenkins yahan nahi chal raha."
tags: ["jenkins", "stage", "suite"]
code: java
template: concept
---

## Why it matters

Suite ko sirf apni machine pe chalaoge to doosre insaan ka push bina check ke aage badh sakta hai. Stage woh jagah hai jahan pipeline suite ko bulati hai aur fail pe rukti hai, aur bina is rule ke green button ek yaad reh jaata hai, result nahi. Interviewer poochta hai stage fail hone pe aage ka stage kyun nahi chalta. Asli job mein stage ka text repo ki file mein rehta hai, taaki review wahi line dekhe jo pipeline padhegi. Is page pe Jenkins nahi chal raha, aap text padhte ho, controller nahi, aur SUCCESS ki line bina process ke jhoot hogi.

## Definition

Jenkins test stage suite chalata hai aur suite fail ho to pipeline rok deta hai. Stage ka text repo mein rehta hai. English mein is hisse ko stage kehte hain, aur rukne ko stop. Jenkins is page pe nahi chal raha. Aap shape seekhte ho.

Chhota example: result `pass` ho to lines `stage test` aur `result pass` hain. Result `fail` ho to line `stop` hai. Yeh lesson words hain. Koi controller ne inhe print nahi kiya.

## How it works

### Stage suite ko bulata hai

Stage ka naam is lesson mein `test` hai. Naam se yeh deploy nahi ban jaata. Deploy alag stage hota, aur woh is page pe hai hi nahi. Test stage ka kaam suite chalana hai. Suite woh checks hain jo ek main se chalte hain. Is lesson ki example line `java DeskSuite` hai. Woh line text hai. Java process yahan us naam se start nahi hota, kyunki Jenkins nahi chal raha. Aap line isliye padhte ho kyunki wahi shape baad ke chapter ke workflow mein bhi aata hai. Abhi sirf itna hai ki stage ek command rakhta hai, aur command suite ko bulati hai.

Neeche ka Groovy example text hai. Yeh kisi controller ka log nahi hai. Jenkins yahan nahi chal raha. Braces ka joda hai.

```groovy
stage('test') {
    sh 'java DeskSuite'
}
```

### Fail pe pipeline rukti hai

Agar suite fail ho, stage `stop` kehta hai. Wajah yeh hai ki galat check ke baad aage ka kaam usi galat code pe chalega. Stop us aage ke kaam ko rokta hai. Pass pe stage result `pass` dikhata hai, aur pipeline agla stage soch sakti hai. Is page pe agla stage likha hi nahi hai, taaki reader yeh na samjhe ki deploy ho gaya. Sirf test stage hai. Fail ko ignore karke aage badhna stage ka kaam nahi hai. Program doosri file mein result `fail` ko `stop` banata hai. Yeh Jenkins ka red ball nahi hai. Yeh rule hai, plain Java mein.

### Text green nahi hota

File mein word test likha hai, itna green nahi hai. Green tab hota hai jab process pass ho. Process yahan chala hi nahi. Isliye aap `result pass` ko lesson word kehte ho, controller ki SUCCESS line nahi. Jo koi file dikha kar bole build green hai, aap poochte ho log kahan hai. Log nahi hai. Text hai. Yeh farak jhoot se bachata hai. Secret, password, ya host is snippet mein nahi hai. `sh` ke andar sirf suite ka naam hai. Koi network call nahi hai.

### Naam test kyun hai

Stage ka naam `test` isliye hai kyunki yeh suite chalata hai, build ka number nahi banata. Build naam se reader sochta hai ki artifact ban gaya. Is page pe koi artifact nahi hai. Ek hi `sh` line isliye hai kyunki doosri line deploy jaisi dikhegi, aur deploy is chapter ka sawal nahi hai. Braces ka joda isliye zaroori hai kyunki ek khula stage file ko tod deta hai. Aap gin sakte ho: `stage` ka khula brace, aur uska band brace. Quote ke andar command hai, braces nahi. Jenkins chal raha hota to fail pe controller aage ka stage skip karta. Yahan controller nahi hai, isliye program word `stop` print karta hai. Word aur log alag hain. Log tab banta hai jab process chale. Process nahi chala.

| | Pass | Fail |
| --- | --- | --- |
| Kya hai | Suite sahi hui | Suite galat hui |
| Syntax | `result pass` | `stop` |
| Kab use karo | Aage sochna allowed ho | Pipeline rukni ho |
| Speed ya memory | Stage khatam hota hai | Aage ka stage nahi chalta |
| Common pitfall | Text ko green keh dena | Fail ko chhod kar deploy likhna |

Fail pe stop chuno, kyunki galat suite ke baad pipeline aage nahi badhni chahiye. Pass wala program do lines isliye deta hai taaki naam aur result alag dikhen. Sirf pass likhoge to reader stage ka naam bhool jaayega. Sirf stage test likhoge to result gayab hai. Dono lines lesson hain. Inhe controller ki stamp mat kehna.

Groovy fence example text hai. Yeh command ka output nahi hai. Jenkins ne use chalaya nahi.

## Example

Pehla program pass wala stage print karta hai. Doosri line kya hogi?

```java StagePass.java run
public class StagePass {
    public static void main(String[] args) {
        // a test stage that finished with pass
        System.out.println("stage test");
        System.out.println("result pass");
    }
}
```

**Expected output**

```output
stage test
result pass
```

Pehli line stage ka naam hai, test. Doosri line result pass hai. Yeh lesson words hain. Jenkins nahi chal raha, isliye yeh controller ki SUCCESS line nahi hai. Stage ne suite ko pass maana, is lesson ke fixed word mein. Dono lines isliye alag hain taaki naam aur result ek stamp mein na mil jayein. Groovy fence ab bhi example text hai, is output ka log nahi.

Doosra program result fail dekhta hai. Line kya hogi?

```java StageStop.java run
public class StageStop {
    public static void main(String[] args) {
        // a failed suite stops the pipeline
        String result = "fail";
        if (result.equals("fail")) {
            System.out.println("stop");
        } else {
            System.out.println("go");
        }
    }
}
```

**Expected output**

```output
stop
```

Result `fail` hai, isliye line `stop` hai. `go` tab hota jab result fail na ho. Stop ka matlab pipeline aage nahi badhti. Yeh red ball ka screenshot nahi hai. Yeh rule hai. Jenkins chal raha hota to yahi stop agle stage ko rokta. Yahan agla stage likha hi nahi gaya.

Khud try karo. Result `pass` ho to doosra program kaun sa word print karega?

:::answer
`pass` fail ke barabar nahi hai, isliye word `go` hoga. Is page pe pass wala alag program `stage test` aur `result pass` print karta hai. `go` sirf itna kehta hai ki fail wala stop nahi laga. Jenkins phir bhi nahi chal raha.
:::

## Common mistakes

- Stage ke text ko green build keh dena. Jenkins yahan nahi chal raha.
- Fail ke baad bhi agla stage likh dena aur use chala hua maan lena.
- `java DeskSuite` ko is page ka live process keh dena. Yeh example text hai.
- Groovy ki braces ka joda tod dena. Khula stage band hona chahiye.
- Password ya host stage ke text mein chipka dena. Is snippet mein sirf suite ka naam hai.

## Summary

- **Stage.** Test stage suite chalata hai. Naam test hai, deploy nahi.
- **Stop.** Result fail ho to pipeline `stop` karti hai. Aage ka stage nahi chalta.
- **Pass.** Lesson word `result pass` hai. Yeh controller ki SUCCESS line nahi hai.
- **Repo text.** Stage ka text repo mein rehta hai. Review wahi line padhta hai.
- **Not running.** Jenkins is page pe nahi chal raha. Groovy fence example text hai.

Agla chapter Tests in GitHub Actions hai. Wahan wahi suite ek workflow file mein hai, aur koi runner start nahi hota.

## Practice

1. Suite fail ho to stage kya karta hai, aur kyun?

:::answer
Stage `stop` kehta hai. Galat suite ke baad aage ka kaam usi galat code pe chalega, isliye pipeline rukti hai. Yeh Jenkins ka live red ball nahi hai. Program fixed word `fail` se `stop` print karta hai. Jenkins is page pe nahi chal raha.
:::

2. `stage('test')` ke andar `sh 'java DeskSuite'` live command kyun nahi hai?

:::answer
Yeh Groovy example text hai. Jenkins nahi chal raha, isliye controller ne yeh line chalayi nahi. Braces ka joda hai, aur command suite ka naam hai. Output is page pe Java programs ka hai, controller ka log nahi.
:::

## Interview Q&A

:::qa
Jenkins test stage kya karta hai?
---
Test stage suite chalata hai. Suite fail ho to pipeline ruk jaati hai. Stage ka text repo mein rehta hai, is lesson mein stage test aur command java DeskSuite. Jenkins is page pe nahi chal raha. Groovy fence example text hai, controller ka log nahi. Aap shape bolte ho, green ball nahi.
:::

:::qa
Fail aur pass mein pipeline ka farak kya hai?
---
Pass pe lesson word result pass hai, aur aage ka stage socha ja sakta hai. Fail pe word stop hai, kyunki galat check ke baad aage badhna usi galat code ko aage le jaata hai. Is page pe deploy stage likha hi nahi hai. Dono words lesson hain. Koi controller ne inhe print nahi kiya.
:::

:::qa
Stage ka text green kyun nahi hai?
---
Word test file mein hai, itna process pass nahi hai. Green tab hota hai jab suite chale aur result pass ho. Yahan Jenkins nahi chal raha, isliye log nahi hai. Aap text dikhate ho aur kehte ho this is example text. SUCCESS ki line likhna jhoot hoga.
:::

:::qa
Is snippet mein secret kyun nahi hai?
---
Stage ke text mein password, token, ya host nahi hona chahiye. Is example mein sh ke andar sirf java DeskSuite hai. Koi network call nahi hai. Braces balance hain. Jenkins start nahi hota. Aap file padh sakte ho bina kisi secret ke.
:::
