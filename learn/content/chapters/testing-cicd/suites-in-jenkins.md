---
title: "A Test Stage in Jenkins"
slug: suites-in-jenkins
section: testing-cicd
description: "Jenkinsfile ka test stage mvn -B test chalata hai. Surefire XML likhta hai, aur junit step us XML ko job ki report mein publish karta hai."
tags: ["jenkins", "stage", "surefire"]
code: none
template: concept
---

## Why it matters

Test machine pe green dikhe aur job ki report khali ho, to review ko pata nahi chalta kaun sa method toota. Bina stage ke aap command chat mein chipka dete ho aur agla insaan use dhoondhta hai. Interviewer poochta hai ki Maven test kahan chalti hai aur XML report tak kaise pahunchti hai. Asli job mein `Jenkinsfile` repo mein rehti hai, aur stage wahi command chalata hai jo aap laptop pe chalate ho. Yeh page Jenkins start nahi karta.

## Definition

Jenkins pipeline ek Groovy file hai jo stages ko order mein chalati hai. English mein ise Jenkinsfile kehte hain. Test stage woh hissa hai jo suite chalata hai. Is chapter ki suite `mvn -B test` hai. Maven Surefire test results ko XML files mein likhta hai. `junit` step un files ko job ki report banata hai. Chhota example: stage ka naam `test` hai, command `mvn -B test` hai, aur publish path `target/surefire-reports/*.xml` hai.

## How it works

### Pipeline stage ek command rakhti hai

`pipeline` poori job ka root hai. `agent any` ka matlab koi bhi free machine yeh job le sakti hai. Machine ka label baad ka choice hai. Yahan `any` isliye hai taaki file ek agent ke naam pe atak na jaaye. `stages` ke andar ek `stage('test')` hai. Naam `test` deploy nahi banata. Deploy alag stage hota, aur woh is file mein hai hi nahi. Naam isliye zaroori hai kyunki job ki timeline stage ka naam dikhati hai. Naam `build` rakh doge to reader sochta hai ki yahan package ban raha hai, jabki command tests chala rahi hai. Steps ke andar `sh` shell command hai. `sh 'mvn -B test'` wahi Maven hai jo project ke tests chalata hai.

`-B` batch mode hai. Batch mode isliye hai kyunki Jenkins ke paas koi insaan nahi baitha hota jo prompt ka jawab de. Bina `-B` ke Maven kabhi version confirm karne ke liye ruk sakta hai, aur job wahin latak jaati hai. `-B` us rukne ko band karta hai. Test fail ho to Maven non-zero exit ke saath khatam hota hai, aur stage fail hoti hai. Pipeline agle stage pe nahi badhti jab tak aap us fail ko ignore na likho. Is file mein ignore nahi hai. Fail ka matlab suite rukti hai.

### Surefire XML likhta hai

`mvn test` compile ke baad Surefire plugin ko tests dhoondhne ko kehta hai. Surefire `src/test/java` ke JUnit methods chalata hai aur har suite ki result file `target/surefire-reports` mein XML ke roop mein likhta hai. XML isliye hai kyunki result ko ek tool se doosre tool tak le jaana padta hai. Console ki coloured line copy karte waqt gir jaati hai. File repo ke workspace mein rehti hai, us machine pe jahan stage chali. File ka naam class ke naam se banta hai, jaise `TEST-desk.ui.LoginTest.xml`. Andar `testsuite` counts rakhta hai aur har `testcase` pass, failure, ya skipped batata hai. Aap yeh XML khud padh sakte ho. Jenkins ko bhi wahi file chahiye.

Surefire XML tab bhi likhta hai jab koi test fail ho. Fail hone ka matlab file gayab nahi hoti. File mein `<failure>` element aa jaata hai. Agar plugin XML likhe bina exit kar jaaye, to baad ka step ke paas publish karne ko kuch nahi hota. Isliye path `target/surefire-reports/*.xml` un sab files ko pakadta hai jo Surefire ne likhi. Star isliye hai kyunki ek project mein kai test classes hoti hain aur kai files banti hain.

### junit step XML ko report banata hai

`post { always { junit 'target/surefire-reports/*.xml' } }` stage ke baad chalta hai. `always` isliye hai kyunki report success pe bhi chahiye aur fail pe bhi. Sirf `success` likhoge to fail wali XML publish nahi hogi, aur wahi woh run hai jismein aap failure padhna chahte ho. `junit` yahan Jenkins ka step hai, Java library ka annotation nahi. Step XML padhta hai aur job ke UI mein test report banata hai: kitne pass, kitne fail, kaun sa method, kaun sa message. Bina is step ke XML disk pe padhi reh jaati hai aur job sirf ek red ball dikhati hai. Red ball yeh nahi kehta ki `addsToFour` toota ya `headingAfterSignIn` toota. Report method ka naam kehti hai.

`post` stage ke andar hai, pipeline ke bahar nahi, is example mein. Stage ke andar rakhne se yeh publish isi test stage se judi rehti hai. Doosra stage baad mein jodein to uska apna post alag hota hai. Path galat ho to step file nahi dhoondhta aur report khali rehti hai, chahe tests chal chuke hon. Isliye path wahi folder hai jahan Surefire likhta hai.

| | mvn -B test | junit publisher |
| --- | --- | --- |
| Kya hai | Tests chalaane ki command | XML ko job report banana |
| Syntax | `sh 'mvn -B test'` | `junit 'target/surefire-reports/*.xml'` |
| Kab use karo | Suite chalani ho | Method ka naam job mein dikhana ho |
| Speed ya memory | Compile aur test ka time | Files padhna, dubara test nahi |
| Common pitfall | `-B` hata dena aur prompt pe rukna | `always` ki jagah sirf success pe publish karna |

Dono rakho, kyunki command result banati hai aur publisher use dikhata hai. Ek ke bina ya to tests chalte hi nahi, ya chalte hain aur report khali rehti hai.

Braces balance hone chahiye. `pipeline`, `stages`, `stage`, `steps`, aur `post` har ek ka band hissa hota hai. Ek brace kam ho to file parse hi nahi hoti, aur command tak pahunchti nahi. Secret, password, aur host is stage mein nahi hain. Command sirf Maven test hai.

## Example

Poori Jenkinsfile neeche hai. Ise repo ke root pe `Jenkinsfile` naam se rakho.

```groovy
pipeline {
  agent any
  stages {
    stage('test') {
      steps { sh 'mvn -B test' }
      post { always { junit 'target/surefire-reports/*.xml' } }
    }
  }
}
```

`stage('test')` ek hi stage hai. `steps` Maven ko batch mode mein tests chalaane ko kehta hai. Surefire `target/surefire-reports` mein XML likhta hai. `post` `always` ke saath `junit` step ko woh XML deta hai, chahe stage pass ho ya fail.

Neeche wali file ek lesson sample hai. Fail wale testcase ka naam kya hai, yeh guess karo.

```xml
<testsuite name="desk.ui.LoginTest" tests="2" failures="1" skipped="0">
  <testcase name="headingAfterSignIn" classname="desk.ui.LoginTest"/>
  <testcase name="blankEmail" classname="desk.ui.LoginTest">
    <failure message="expected Cards but was Login">expected Cards but was Login</failure>
  </testcase>
</testsuite>
```

`headingAfterSignIn` ke paas failure element nahi hai, isliye woh pass hai. `blankEmail` ke andar `<failure>` hai, isliye woh fail hai. `tests="2"` aur `failures="1"` lesson counts hain, kisi company ki weekly report nahi. `junit` step isi tarah ki file padhta hai aur method ka naam job ki report mein rakhta hai. Message `expected Cards but was Login` failure ka text hai.

Khud try karo. `always` ko hata kar `post { success { junit 'target/surefire-reports/*.xml' } }` likh do. Fail wali run ki report ke saath kya hota hai?

:::answer
success block tabhi chalta hai jab stage pass ho. Test fail ho to stage fail hoti hai aur junit step chalta hi nahi. XML disk pe ho sakti hai, par job ki report mein blankEmail ka failure nahi dikhta. always isliye hai taaki fail wali file bhi publish ho.
:::

## Common mistakes

- `sh 'mvn -B test'` ki jagah koi local class ka naam chala dena.
- `-B` hata dena, taaki Maven prompt pe ruk sake.
- Surefire ki XML ko ignore karke sirf console ka colour padhna.
- `junit` step ko sirf success pe chalana, taaki fail chhup jaaye.
- Publisher ka path `target/surefire-reports` se alag folder bana dena.

## Summary

- **Stage.** `stage('test')` suite chalata hai. Naam deploy ka naam nahi hai.
- **Maven.** `sh 'mvn -B test'` batch mode mein tests chalata hai, bina prompt ke.
- **Surefire.** Plugin result XML `target/surefire-reports` mein likhta hai, pass aur fail dono pe.
- **Publisher.** `junit` step un XML files ko job ki report banata hai. Yeh annotation nahi hai.
- **Always.** `post { always { ... } }` fail wali run ki XML ko bhi publish karta hai.

Agla chapter Tests in GitHub Actions hai. Wahan wahi `mvn -B test` ek workflow file mein rehti hai.

## Practice

1. `mvn -B test` aur `junit 'target/surefire-reports/*.xml'` alag-alag kya karte hain?

:::answer
mvn -B test Surefire se tests chalata hai aur XML target/surefire-reports mein likhta hai. -B batch mode hai, taaki koi prompt na aaye. junit step un XML files ko padh kar job ki report banata hai. Step tests dubara nahi chalata. Bina publisher ke job sirf pass ya fail dikhati hai, method ka naam nahi.
:::

2. Test fail ho jaaye to `always` kyun zaroori hai?

:::answer
Fail pe Maven non-zero exit deta hai aur stage fail hoti hai. Surefire phir bhi XML likhta hai, aur usme failure element hota hai. always woh file publish karta hai. success sirf green run pe publish karta hai, isliye blankEmail jaisa failure report se gayab ho sakta hai.
:::

## Interview Q&A

:::qa
Yeh Jenkinsfile test stage mein kya chalati hai?
---
Stage ka naam test hai. steps ke andar sh mvn -B test hai. -B batch mode hai, taaki Maven kisi insaan ka jawab na maange. Maven Surefire tests chalata hai aur XML target/surefire-reports mein likhta hai. post always ke andar junit step un files ko job ki report banata hai. Agent any koi bhi free machine choose kar sakta hai.
:::

:::qa
Surefire aur Jenkins ka junit step alag kyun hain?
---
Surefire tests chalata hai aur result XML likhta hai. Jenkins ka junit step woh XML padhta hai aur job ke UI mein method ka naam, failure message, aur counts dikhata hai. Step tests dubara nahi chalata. Dono ke bina aap ya to suite chala nahi paate, ya chala kar sirf red ball dekhte ho. Red ball yeh nahi kehta ki kaun sa testcase toota.
:::

:::qa
post always success se kaise alag hai?
---
always stage ke baad chalta hai, chahe tests pass hon ya fail. success sirf tab chalta hai jab stage green ho. Failure wali XML tabhi kaam ki hai jab aap use report mein dekho. Sirf success pe publish karoge to sab se zaroori run ki report khali reh jaati hai. Is file mein always hai.
:::

:::qa
Publisher ka path galat ho to kya dikhta hai?
---
Tests chal sakte hain aur Surefire apne folder mein XML likh sakta hai. junit step us path pe file na paaye to job ki test report khali rehti hai. Is Jenkinsfile ka path target/surefire-reports/*.xml hai, wahi folder jahan Surefire likhta hai. Star kai class files ko ek saath pakadta hai. Path aur plugin ka output same hona chahiye.
:::
