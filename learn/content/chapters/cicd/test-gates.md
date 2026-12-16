---
title: "Test gates"
slug: test-gates
section: cicd
description: "Test command ka exit code red gate hai. junit report publish karta hai aur unstable mark kar sakta hai."
tags: ["jenkins", "junit", "test"]
code: none
template: concept
---

## Why it matters

Sirf XML file bana kar command ko zero exit de doge to pipeline aage badh jaati hai, chahe assertion fail ho. Khali report bhi green dikh sakti hai jab aap empty result allow kar do. Asli job mein test command hi red gate hai, aur junit detail dikhata hai. Interviewer exit code, unstable, aur empty report ka farak poochta hai. Yeh chapter woh do signals sikhata hai. Yeh page koi suite nahi chalati.

## Definition

Test gate woh check hai jiske bina aage badhna mana hai. English mein isse test gate kehte hain. Do signals hain. Pehla, test command khud non-zero exit deti hai jab assertion fail ho, taaki `sh` build ko red kare. Doosra, `junit` step XML report publish karta hai taaki log mein dikhe kaun sa test toota.

Chhota example mein echo `run unit tests` placeholder hai, aur path `build/test-results/*.xml` hai. `allowEmptyResults` likha nahi hai, isliye missing report pe build fail hoti hai. Yeh page koi test suite nahi chalati. Echo XML nahi banata.

## How it works

### Exit code red gate hai

Gradle ya Maven test command jab fail hoti hai to process non-zero exit karti hai. `sh` step us exit ko build failure maanta hai. Yeh red gate hai. Sirf XML bana kar command ko zero exit de doge to pipeline aage badh sakti hai, jo galat hai. Sample mein `echo 'run unit tests'` hai, asli Gradle nahi, kyunki yeh page tool start nahi karti. Shape yeh hai: pehle command, phir junit publish. Apni repo mein echo ki jagah wahi command likhna jo fail pe non-zero de.

Laptop pe green hone se pipeline green nahi hoti. Agent pe wahi command chalti hai jo file mein likhi hai. Zero exit ka matlab step pass hua. Non-zero ka matlab build red. Echo hamesha zero deta hai, isliye yeh step gate nahi ban sakta. Use placeholder ki tarah padho. Jab command badlo, pehle ek jaana hua failing test se red dekh lo.

### junit unstable mark karta hai

`junit 'build/test-results/*.xml'` report ko Jenkins UI mein laata hai. Report mein ek bhi failure ho to default build unstable hoti hai, jab tak `skipMarkingBuildUnstable` na laga ho. Sample mein woh option nahi hai. Unstable ka matlab yellow hai: publish hua, lekin result saaf nahi. Ise red exit code ka replacement mat samajhna. Dono signals ek saath rakho. Command red kare, junit detail dikhaye. Sirf unstable pe depend karoge to koi baad ka step yellow ko success ki tarah aage badha sakta hai.

Yellow ko green success mat bolo. Interview mein teen line kaafi hain: exit code red gate hai, junit detail aur unstable signal hai, empty report default pe fail hai. Unstable ka matlab build ruki nahi, lekin result saaf bhi nahi. Deploy ko yellow pe mat chalne do. Shuruat mein default chhod do aur command ka exit code tight rakho.

### Khali report pass nahi hai

`allowEmptyResults` default false hota hai. Report file missing ho ya result empty ho to build fail hoti hai. Yeh isliye accha hai kyunki test command bhool jaane par bhi pipeline green nahi dikhti. Khali folder ko pass mat kehna. `allowEmptyResults true` misconfigured job ko chhupa deta hai. Docs yahi kehte hain ki yeh setting galti pakadna mushkil bana deti hai. Is sample mein option likha hi nahi, taaki default fail rahe. Path galat ho to build red honi chahiye.

Agar filter itna sakht ho ki zero tests chalen, to green dekh kar khush mat hona. Gate ko kam se kam ek expected suite chahiye. Sample number yahan nahi hai, kyunki yeh live suite nahi hai. Checkout se test file delete ho jaaye aur command phir bhi zero exit de, to XML empty hogi. Default junit us empty result pe fail karta hai. Us fail ko ignore mat karna.

### Report command ke baad publish hoti hai

Order yeh hai: tests chalao, XML banne do, phir `junit` se publish karo. Publish ko pehle rakhoge to file abhi hai hi nahi. Sample mein echo pehle hai aur junit baad mein, taaki yeh order dikhe. Gradle surefire aksar `build/test-results` ke neeche XML likhta hai, lekin aapka layout alag ho sakta hai. Glob wahi honi chahiye jahan tool likhta hai. Galat glob missing file jaisa dikhta hai aur default pe build fail hoti hai. Pehle ek local run mein path dekh lo.

Glob mein non-report files mat daalna. Pattern sirf report files pe ho. Sample path `build/test-results/*.xml` ek common shape hai, kisi private folder ka naam nahi. Copy karte waqt apna folder lagana. Command fail ho kar stage red kar de, phir bhi report chahiye ho to `post` baad ka topic hai. Shuruat mein seedha order rakho. Pehle red gate, phir report.

| | Test command ka exit | `junit` step |
| --- | --- | --- |
| Kya hai | Fail pe non-zero, build red | XML publish, failure pe yellow |
| Syntax | `sh` ya echo ki jagah asli command | `junit 'build/test-results/*.xml'` |
| Kab use karo | Har gate, yahi rukna hai | Jab detail log mein chahiye |
| Speed ya memory | Process turant rukti hai | Report parse, UI mein list |
| Common pitfall | Zero exit ke saath khali suite | `allowEmptyResults true` se khali pass |

Exit code ko red gate rakho aur junit ko detail rakho, kyunki yellow akela deploy ko nahi rokta.

### Sample kya sach mein karta hai

File mein `agent any`, ek Test stage, echo, aur junit glob hai. `allowEmptyResults` nahi hai, isliye fail-on-empty rehta hai. `skipMarkingBuildUnstable` bhi nahi hai, isliye failure report unstable mark karti hai. Yeh teen facts file se seedhe nikalte hain. Example output tab ka sample hai jab XML mil gayi ho. Is page ne XML banayi nahi. Missing report aaye to path galat hai ya command ne file likhi hi nahi.

Copy ke baad echo hata kar apni test command likho. Glob ko us folder se match karo jahan XML banti hai. `allowEmptyResults true` tab tak mat likho jab tak aap jaan boojh kar optional report na bana rahe ho. Deploy ko us optional report pe mat taalo. Account id aur token is file mein nahi hain.

## Example

Neeche ki Test stage pehle echo chalati hai, phir XML glob publish karti hai. Step reference [junit](https://www.jenkins.io/doc/pipeline/steps/junit/) hai. Deploy agle chapter ka topic hai. Yahan sirf gate hai.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Test') {
            steps {
                echo 'run unit tests'
                junit 'build/test-results/*.xml'
            }
        }
    }
}
```

Pehle andaaza lagao ki publish ki line command ke baad aayegi. Neeche ka text example output hai, live server nahi.

```output
run unit tests
junit report published
Finished: SUCCESS
```

Pehli line echo ki hai. Doosri line tab ki hai jab report mil gayi ho. `Finished: SUCCESS` sample ka end hai, live suite ka result nahi. Yeh page ne XML nahi banayi. Khali glob pe yeh success nahi milna chahiye.

Khud try karo. `allowEmptyResults` default false kyun rehne do?

:::answer
Missing ya empty report pe build fail hoti hai, isliye test command bhool jaane par bhi pipeline green nahi dikhti. `true` misconfigured job ko chhupa deta hai. Shuruat mein option likho hi mat. Exit code alag se red gate rehta hai. junit detail aur yellow signal hai.
:::

## Common mistakes

- Test command ko zero exit de dena jab assertion fail ho. XML hone se red gate nahi banta.
- `allowEmptyResults true` shuru mein laga dena. Khali folder pass dikhta hai.
- Sirf unstable pe bharosa kar dena. Yellow deploy ko khud nahi rokta.
- junit ko command se pehle rakh dena. Report file abhi bani hi nahi hoti.
- Glob mein logs ya keys daal dena. Pattern sirf XML report pe hona chahiye.

## Summary

- **Exit.** Test command fail pe non-zero deti hai. Wahi red gate hai.
- **junit.** XML publish hoti hai. Failure report default pe build ko unstable karti hai.
- **Empty.** Missing report fail hai, jab tak `allowEmptyResults` true na karo.
- **Order.** Pehle command XML likhe, phir `junit` publish kare.
- **Echo.** Sample ka echo suite nahi chalata. Asli command non-zero deni chahiye.

Agle chapter Deployments mein aap main branch, input, aur credential id padhoge.

## Practice

1. Exit code aur junit ka unstable alag kyun hain?

:::answer
Exit code non-zero ho to `sh` build ko red karta hai aur agli stage start nahi hoti. junit report publish karta hai aur failure pe default unstable, yaani yellow, mark karta hai. Yellow ka matlab result saaf nahi, lekin yeh red ka replacement nahi. Dono rakho. Command roke, report detail dikhaye. Sirf yellow pe deploy mat chalao.
:::

2. Khali XML success kyun nahi hai?

:::answer
`allowEmptyResults` default false hai. Report missing ho ya result empty ho to build fail hoti hai. Test file delete ho jaaye aur command phir bhi zero exit de, to khali XML green nahi honi chahiye. `true` yeh galti chhupa deta hai. Shuruat mein woh option mat likho.
:::

## Interview Q&A

:::qa
Test gate ke do signals kya hain?
---
Pehla signal test command ka exit code hai. Assertion fail ho to process non-zero deti hai, aur sh build ko red karta hai. Doosra signal junit step hai, jo XML publish karta hai aur failure pe build ko unstable mark karta hai. Unstable yellow hai, red nahi. Dono ko ek saath rakho. Sirf report se pipeline nahi rukti agar command zero exit de de.
:::

:::qa
allowEmptyResults true shuru mein kyun nahi likhte?
---
Default false hai, isliye missing ya empty report build ko fail karti hai. true kar doge to test command bhool jaane par bhi job green dikh sakti hai. Docs is setting ko galti chhupane wali kehte hain. Sample mein option hai hi nahi. Path galat ho to build red honi chahiye. Khali folder pass nahi hai.
:::

:::qa
Report publish command se pehle kyun nahi hoti?
---
junit us XML ko padhta hai jo test command likhti hai. Publish pehle ho to file abhi hai hi nahi, aur default missing report pe build fail hoti hai. Sample mein echo pehle hai aur junit baad mein, taaki order dikhe. Echo khud XML nahi banata. Apni repo mein echo ki jagah wahi command likho jo fail pe non-zero de, phir glob us folder pe ho jahan XML banti hai.
:::

:::qa
Unstable ko success kyun nahi bolte?
---
Unstable ka matlab report mein failure thi, lekin build red exit se nahi ruki. Yellow result saaf nahi hota. Deploy ko is signal pe mat chalne do, kyunki baad ka step yellow ko ignore kar sakta hai. Asli rukna exit code se aata hai. Interview mein bolo: exit code red gate hai, junit detail aur unstable signal hai, empty report default pe fail hai.
:::
