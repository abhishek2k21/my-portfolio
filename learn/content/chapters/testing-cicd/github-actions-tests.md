---
title: "Tests in GitHub Actions"
slug: github-actions-tests
section: testing-cicd
description: "Workflow file .github/workflows/tests.yml push pe mvn -B test chalati hai. Checkout code lata hai, setup-java Temurin 21 lagata hai."
tags: ["github-actions", "workflow", "maven"]
code: none
template: concept
---

## Why it matters

Jenkinsfile ek machine maangti hai jo aapne khud join ki ho. GitHub pe code push hote hi wahi tests ek workflow se chal sakte hain, agar file repo mein ho. Bina file ke aap yaad se bolte ho ki push pe tests chalte hain, aur doosra insaan command dhoondhta hai. Interviewer checkout, Java setup, aur Maven step alag poochta hai. Asli job mein `.github/workflows/tests.yml` repo ka hissa hoti hai, aur push us file ko consider karti hai, aur yeh page runner start nahi karta.

## Definition

GitHub Actions workflow ek YAML file hai jo events pe jobs chalati hai. English mein ise workflow kehte hain. Is chapter ki file `.github/workflows/tests.yml` hai. Event `push` hai. Job `test` hai. Steps code laate hain, Java 21 lagate hain, aur `mvn -B test` chalate hain. Chhota example: `actions/checkout@v4` repo deta hai, `actions/setup-java@v4` Temurin 21 deta hai, aur aakhri step Maven test hai. Checkout pehle aata hai, kyunki bina `pom.xml` ke Maven ko project nahi milta.

## How it works

### File ka jagah aur event

GitHub workflow tab dhoondhta hai jab file `.github/workflows/` ke andar ho aur extension `.yml` ho. Naam `tests.yml` isliye hai taaki aap use tests wali file keh sako. `name: tests` UI mein dikhta hai. File ka naam aur `name` alag ho sakte hain. Dono ko ek hi word mat samajhna. `on: [push]` ka matlab hai ki push is workflow ko consider kar sakta hai. Yahan `[push]` ek scalar hai, list ka block nahi. Scalar isliye padhna aasaan hai kyunki event ek hi hai. Pull request ka event is file mein nahi hai. Aap use tab jodte ho jab sawal badalna ho. Push ka matlab branch pe naya commit aaya. Bina `on` ke file padi rehti hai aur koi event use nahi uthata.

Workflow aur job alag hain. Workflow poori file hai. Job us file ke andar steps ka group hai. Is file mein job ka naam `test` hai. `runs-on: ubuntu-latest` us job ko ek Linux machine ka label deta hai. Label ek promise hai ki runner, jab ho, us label ki machine de. Label khud machine nahi hai. Aap label badal sakte ho jab team Windows maange. Java project ke liye Linux kaafi hai, kyunki Maven wahan chalta hai.

### Checkout aur Java, phir Maven

Pehla step `actions/checkout@v4` hai. Checkout isliye pehla hai kyunki bina code ke Maven ko `pom.xml` nahi milta. `@v4` action ka major version hai. Major version isliye pin hota hai taaki aap soch samajh kar upgrade karo, har din naya code na aa jaaye. Doosra step `actions/setup-java@v4` hai. `with` ke neeche `distribution: temurin` aur `java-version: "21"` hain. Temurin Eclipse ki OpenJDK build hai. 21 woh release hai jis pe yeh course ke examples likhe gaye hain. Version string quotes mein hai taaki YAML use number samajh kar kaat na de. Setup Java `JAVA_HOME` set karta hai aur `java` ko PATH pe lata hai. Bina is step ke `mvn` galat Java pe chal sakta hai, ya Java milti hi nahi.

Teesra step `run: mvn -B test` hai. Yeh wahi command hai jo Jenkins stage mein thi. `-B` batch mode hai, taaki koi prompt na aaye. Workflow ke paas bhi koi insaan nahi baitha hota. Maven Surefire tests chalata hai aur XML `target/surefire-reports` mein likhta hai. Is file mein `junit` publisher nahi hai. Report padhna agle chapter ka kaam hai. Yahan sawal yeh hai ki command workflow ke andar kaise likhi jaati hai. Do jagah same command isliye hai taaki aap do suites na bana do. Jenkinsfile aur yeh YAML ek hi `mvn -B test` kehte hain.

### Indent do spaces hai

YAML indent se parent aur child batati hai. Is file mein har level do spaces hai. Tab allowed nahi hai, kyunki tab ki width har editor mein alag dikhti hai aur parser line ko reject kar deta hai. `jobs` ke neeche `test` do spaces pe hai. `runs-on` aur `steps` chaar spaces pe hain. List item `- uses` usse do space aur andar hai. `with` us step ke neeche hai, aur `distribution` `with` se aur andar hai. Ek space kam ya zyada ho to `java-version` galat parent ke neeche chala jaata hai, aur setup action use padhta hi nahi. Isliye aap file ko spaces se save karte ho.

`run` aur `uses` dono step ke roop hain. `uses` ek action lata hai. `run` shell command hai. Teeno steps ek list hain, isliye order fixed hai: pehle checkout, phir Java, phir Maven. Order ulta karoge to Maven code se pehle chalega aur `pom.xml` gayab hogi. Exit code step ka hota hai. Maven fail ho to step fail hota hai aur job fail hoti hai. File khud nahi badalti. Aap wahi YAML dubara padhte ho.

| | uses step | run step |
| --- | --- | --- |
| Kya hai | Ek action jo tool lagata hai | Ek shell command |
| Syntax | `uses: actions/checkout@v4` | `run: mvn -B test` |
| Kab use karo | Code ya Java chahiye ho | Suite chalani ho |
| Speed ya memory | Action ka download | Compile aur test ka time |
| Common pitfall | `@v4` hata dena | Java setup se pehle Maven chalana |

Maven ke liye `run` chuno, kyunki suite ek command hai. Checkout aur Java ke liye `uses` chuno, kyunki woh kaam actions pehle se karte hain.

`ubuntu-latest` ka matlab ek current Ubuntu image hai. Image ka exact number time ke saath badal sakta hai. Java version file mein 21 likha hai, taaki image badle tab bhi compiler 21 rahe. Dono pins alag hain. Ek machine ka label hai, doosra language ka version hai.

## Example

Poori file neeche hai. Do spaces hain, tab nahi. Ise `.github/workflows/tests.yml` pe rakho.

```yaml
name: tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
      - run: mvn -B test
```

`on: [push]` push ko event banata hai. Job `test` `ubuntu-latest` pe steps chalati hai. Pehla step repo checkout karta hai. Doosra Temurin 21 lagata hai. Teesra `mvn -B test` chalata hai.

Neeche wali line ek lesson sample hai. Job ka result kya hai, yeh guess karo.

```output
job test: mvn -B test, exit 0, java 21 temurin
```

Exit 0 ka matlab is lesson sample mein Maven tests pass hue. Java 21 Temurin wahi setup hai jo YAML ne manga. Yeh kisi company ki live run ka stamp nahi hai. Fail pe exit 0 nahi hota. Non-zero exit job ko fail karta hai, aur file waisi hi rehti hai.

Khud try karo. `java-version` ko `"21"` se `"17"` kar do aur command `mvn -B test` rehne do. Kaun si cheez badalti hai?

:::answer
Command wahi rehti hai, isliye suite wahi hai. Java 17 ho jaati hai, isliye compiler aur runtime ka version badal jaata hai. Course ke examples 21 pe likhe hain. 17 tab likho jab project 17 maange. distribution temurin tab bhi wahi rehta hai.
:::

## Common mistakes

- File ko `.github/workflows/` ke bahar rakh dena, taaki push use na dhoondhe.
- `on: [push]` hata dena aur sochna ki file khud chal padti hai.
- Checkout se pehle `mvn -B test` likh dena.
- `java-version` 21 ki jagah khaali chhod dena.
- Tab se indent karna, taaki parser line reject kar de.

## Summary

- **File.** `.github/workflows/tests.yml` workflow hai. `name: tests` UI ka naam hai.
- **Event.** `on: [push]` push ko is file se jodta hai.
- **Checkout.** `actions/checkout@v4` repo laata hai, taaki `pom.xml` mile.
- **Java.** `actions/setup-java@v4` distribution `temurin` aur `java-version` `"21"` lagata hai.
- **Maven.** `run: mvn -B test` wahi suite command hai, batch mode mein.

Agla chapter Reading a Test Report hai. Wahan pass, fail, aur skip alag counts hain, aur Surefire ki XML un counts ko dikhati hai.

## Practice

1. Teen steps kis order mein hain, aur order kyun hai?

:::answer
Pehle actions/checkout@v4 repo laata hai. Phir actions/setup-java@v4 Temurin 21 lagata hai. Phir run mvn -B test suite chalata hai. Checkout pehle isliye hai kyunki bina pom.xml ke Maven ke paas project nahi hota. Java Maven se pehle isliye hai kyunki command ko java chahiye. Order ulta ho to step fail ho sakta hai.
:::

2. `on: [push]` file mein kya karta hai?

:::answer
Yeh event hai. Push hone pe workflow consider hoti hai. Bina is line ke file repo mein padi rehti hai aur koi event use nahi uthata. [push] ek scalar hai. Job test uske baad steps chalati hai. Yeh line khud Maven nahi chalati. Maven teesra step hai.
:::

## Interview Q&A

:::qa
Tests wali GitHub Actions file mein kaun se steps hote hain?
---
File .github/workflows/tests.yml hai. on push event hai. Job test ubuntu-latest pe chalti hai. Pehla step actions/checkout@v4 hai. Doosra actions/setup-java@v4 hai, distribution temurin aur java-version 21 ke saath. Teesra step run mvn -B test hai. -B batch mode hai, taaki koi prompt na aaye.
:::

:::qa
setup-java mein temurin aur 21 kyun likhte hain?
---
distribution temurin woh OpenJDK build hai jo action download karti hai. java-version 21 woh release hai jis pe course ke examples likhe hain. Dono with ke neeche hain, uses ki line ke neeche. Version quotes mein hai taaki YAML use kaat na de. Bina setup ke mvn galat Java pe chal sakta hai ya Java milti hi nahi.
:::

:::qa
Checkout step pehla kyun hai?
---
Maven ko pom.xml aur src folder chahiye. Checkout woh files workspace mein lata hai. Java setup aur mvn uske baad aate hain. Checkout ke bina run step khali folder mein command chalata hai aur project gayab hota hai. actions/checkout@v4 action ka major version pin hai, taaki upgrade jaan boojh kar ho.
:::

:::qa
Job fail hone pe YAML file ka kya hota hai?
---
File waisi hi rehti hai. Exit code step ka hota hai. mvn -B test fail ho to woh step non-zero exit deta hai aur job fail hoti hai. Aap YAML ko dubara padhte ho aur command ko theek karte ho. runs-on ka label machine ka promise hai. Label khud pass ya fail nahi hota. Result command ka hota hai.
:::
