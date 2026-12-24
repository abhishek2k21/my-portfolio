---
title: "Maven aur Gradle"
slug: maven-gradle
section: java-core
description: "Build tool committed file padhta hai, libraries lata hai, compile karta hai, aur tests chala sakta hai."
tags: ["maven", "gradle", "build"]
code: none
template: concept
---

## Why it matters

Ek akeli file par `javac` chalana kaafi hota hai, lekin jaise hi doosri library judti hai, har machine par jar ka path, version, aur test command haath se likhna mushkil ho jaata hai. Build tool aapki commit ki hui config file padhta hai, exact libraries download karta hai, code compile karta hai, aur tests chala deta hai. Asli job mein jab koi naya laptop bina purane jar folder ke aata hai, to committed `pom.xml` ya `build.gradle` usi coordinate se wahi library apne aap le aata hai.

## Definition

Build tool ek aisa tool hai jo aapki commit ki hui build file padh kar code compile karne, dependencies download karne, aur tests chalane ka kaam automate karta hai. English mein ise build tool kehte hain. Yeh file batati hai ki kaun si library aur version chahiye, aur tests kis plugin se chalenge. Tool repository se library download karta hai, `src/main/java` compile karta hai, aur test phase mein tests chalata hai. Chhota example: `com.example`, `desk`, aur `1.0` ek library coordinate hai, aur `mvn -B test` is project ka lifecycle tests tak chalata hai.

## How it works

### Coordinate teen naam hai

Har library ka pata teen hisson mein hota hai: `groupId` owner ya organization ka naam hota hai (jaise `com.example`), `artifactId` library ka naam hota hai (jaise `desk`), aur `version` edition batata hai (jaise `1.0`). Log inhe ek line mein `com.example:desk:1.0` bhi likhte hain. Version build file mein isliye rakha jaata hai taaki har machine par bilkul wahi edition download ho, aur koi doosri machine galat version na utha le.

Test library ka apna coordinate hota hai, jaise JUnit 5 ke liye `org.junit.jupiter:junit-jupiter:5.11.4`. Iska `scope` `test` rakhne ka matlab hai ki yeh jar sirf test classpath par rahegi aur final application jar mein pack nahi hogi. Production code iske bina chal sakta hai, jabki test code iske bina compile nahi hota—aur file mein scope likhne se har machine par yeh rule ek jaisa lagta hai.

Haath se jar paste karne par version commit mein nahi rehta, jabki build tool jar ko ek baar local cache mein rakhta hai aur version badalne tak wahi copy reuse karta hai.

### Maven lifecycle fixed naam hai

Maven ki file `pom.xml` hoti hai (jisme `modelVersion` `4.0.0` hota hai), aur yeh convention over configuration par chalta hai—yani normal project mein source code `src/main/java` aur tests `src/test/java` mein rakhe jaate hain. `mvn -B test` har aise project par ek hi tarah chalta hai; `-B` batch mode hai, jisme Maven beech mein sawal nahi poochta aur logs mein color control characters nahi bhejta.

Maven ke phases ek fixed order mein chalte hain: `compile` main code compile karta hai, `test` tests compile karke chalata hai, aur `package` uske baad jar banata hai. Is order ki wajah yeh hai ki bina compiled classes ke tests nahi chal sakte, aur fail tests ke baad jar ship nahi hona chahiye. `mvn -B test` lifecycle ko `test` tak chala kar ruk jaata hai aur `package` nahi banata, jabki `mvn -B package` pehle tests chalata hai aur phir jar banata hai.

Surefire woh plugin hai jo test phase mein tests dhundh kar chalata hai. Is `pom.xml` mein version `3.5.2` pin kiya gaya hai kyunki purana default plugin JUnit 5 ko miss kar sakta hai. `maven.compiler.release` ko `21` set karne se JDK 21 ki class files banti hain, aur kyunki Maven Central super POM mein pehle se hota hai, isliye use `pom.xml` mein dobara likhne ki zaroorat nahi padti.

### Gradle task graph hai

Gradle ki file `build.gradle` hoti hai, jisme `plugins { id "java" }` Java plugin lagata hai aur `compileJava`, `test`, aur `jar` jaise tasks add karta hai. Har task kaam ki ek unit hoti hai, aur Gradle inhe ek task graph mein jodta hai jo batata hai ki kaun sa task pehle chalega. `gradle test` chalane par test task ke saath usse pehle ke zaroori tasks bhi chalte hain, jabki graph se alag koi standalone task apne aap nahi chalta.

Maven ke unlike, Gradle apne aap Maven Central ko assume nahi karta, isliye dependencies resolve karne ke liye `repositories { mavenCentral() }` likhna zaroori hota hai. `testImplementation` `junit-jupiter` `5.11.4` ko test classpath par rakhta hai, aur `test { useJUnitPlatform() }` test task ko JUnit Platform use karne ko kehta hai—bina is line ke Gradle ka purana runner JUnit 4 dhundhta hai aur JUnit 5 ke `@Test` methods ko skip kar deta hai.

Dono tools `src/main/java` aur `src/test/java` use kar sakte hain. Maven fixed phase names chalata hai, jabki Gradle apna task graph chalata hai aur agar kisi task ke inputs na badle hon to use skip karke build ko tez kar sakta hai.

| | Maven | Gradle |
| --- | --- | --- |
| Kya hai | `pom.xml` aur fixed lifecycle | `build.gradle` aur task graph |
| Syntax | `groupId`, Surefire, `mvn -B test` | `id "java"`, `mavenCentral()`, `test { useJUnitPlatform() }` |
| Kab use karo | `compile`, `test`, `package` pehle se naam wale hon | Tasks aur edges plugin se aayein, aur JUnit 5 platform chahiye |
| Speed ya memory | Jar ek baar cache mein aata hai. Naam wala phase chalta hai | Wahi cache, aur unchanged inputs pe task skip ho sakta hai |
| Common pitfall | `mvn -B test` ko jar bana lena. Woh test pe rukta hai | `useJUnitPlatform` bhoolna, phir Jupiter tests dikhte hi nahi |

Kaun sa use karein? Pehli library ke saath shuru karne ke liye Maven chuno, kyunki `compile`, `test`, aur `package` ke naam pehle se fixed hain aur Central super POM mein milta hai. Gradle tab chuno jab aapko apna task graph aur `useJUnitPlatform()` jaisi config khud likhni ho.

## Example

`pom.xml` coordinate, test dependency, aur Surefire rakhta hai. `junit-jupiter` `5.11.4` test scope pe hai. Surefire `3.5.2` test phase chalata hai.

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>desk</artifactId>
  <version>1.0</version>
  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.4</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>3.5.2</version>
      </plugin>
    </plugins>
  </build>
</project>
```

`build.gradle` Java plugin, Central, aur JUnit Platform rakhta hai. `test` block bina platform ke Jupiter ko skip kar sakta hai.

```groovy
plugins {
    id "java"
}

repositories {
    mavenCentral()
}

dependencies {
    testImplementation "org.junit.jupiter:junit-jupiter:5.11.4"
}

test {
    useJUnitPlatform()
}
```

`mvn -B test` lifecycle ko test tak le jaata hai. `gradle test` test task aur uske pehle wale tasks chalata hai.

```sh
mvn -B test
```

```sh
gradle test
```

Neeche ki line ek sample hai.

```output
BUILD SUCCESS
```

`BUILD SUCCESS` Maven ki line hai jab lifecycle test tak bina fail ke pahunch jaaye. Gradle apni line `BUILD SUCCESSFUL` likhta hai. Dono ka matlab yahi hai ki command ne fail report nahi kiya. Jar tab banta hai jab aap `package` tak jao. `mvn -B test` us phase se pehle rukta hai.

Khud try karo. `scope` `test` hata do to `junit-jupiter` application jar mein kyun aa sakta hai, aur `useJUnitPlatform()` hatao to Gradle Jupiter ke `@Test` ko kyun nahi dekhta?

:::answer
Bina `test` scope ke dependency compile classpath pe aa jaati hai aur package use application jar mein rakh sakta hai. `test` scope use test tak rokta hai. `useJUnitPlatform()` Gradle ke test task ko JUnit Platform deta hai. Bina us line ke purana worker JUnit 4 dhundhta hai aur Jupiter ke methods chhoot jaate hain. Library classpath pe hone se runner apne aap nahi badalta.
:::

## Common mistakes

- Jar haath se folder mein chipkana, phir agli machine pe woh file na hona.
- Version chat mein rakhna aur committed `pom.xml` mein na likhna.
- `mvn -B test` ko jar bana lena. Woh lifecycle test pe rok deta hai.
- Gradle mein `mavenCentral()` bhoolna, phir dependency resolve na hona.
- `useJUnitPlatform()` bhoolna, phir JUnit 5 ke tests dikhna band ho jaana.

## Summary

- **Build file.** Tool committed file padhta hai, library download karta hai, compile karta hai, aur test chala sakta hai.
- **Coordinate.** `groupId`, `artifactId`, aur `version` `com.example`, `desk`, aur `1.0` hain. Test jar ka scope `test` hai.
- **Maven.** `pom.xml` Surefire `3.5.2` rakhta hai, aur `mvn -B test` test pe rukta hai, `package` se pehle.
- **Gradle.** `build.gradle` Java plugin aur `mavenCentral()` rakhta hai, aur `test { useJUnitPlatform() }` Jupiter ko dikhata hai.
- **Cache.** Dono tools jar ek baar laate hain. Gradle unchanged inputs pe task skip kar sakta hai. Result ka wada alag nahi hai.

Agla chapter JUnit aur Mockito hai, jahan `@Test` result check karta hai aur mock mail bheje bina `send` yaad rakhta hai.

## Practice

1. `com.example`, `desk`, aur `1.0` mein kaun sa hissa `artifactId` hai, aur `junit-jupiter` ka scope `test` kya rokta hai?

:::answer
`desk` artifactId hai. `com.example` groupId hai aur `1.0` version hai. Ek line mein yahi `com.example:desk:1.0` hai. `scope` `test` `junit-jupiter` ko test classpath pe rakhta hai aur application jar se bahar rakhta hai. Version file mein isliye hai taaki doosri machine doosri edition na le aaye.
:::

2. `mvn -B test` `package` kyun nahi karta, aur Gradle ko `useJUnitPlatform()` kyun chahiye?

:::answer
`mvn -B test` lifecycle ko test phase tak le jaata hai aur rukta hai. `package` uske baad aata hai, isliye jar us command se nahi banta. `-B` batch mode hai, lifecycle nahi badalta. `useJUnitPlatform()` test task ko JUnit Platform deta hai. Bina uske Gradle Jupiter ke `@Test` methods nahi dekhta, chahe dependency likhi ho.
:::

## Interview Q&A

:::qa
Build tool committed file se kya karta hai?
---
Build tool pom.xml ya build.gradle padhta hai, coordinate se library download karta hai, src/main/java compile karta hai, aur tests chala sakta hai. Aap jar haath se paste nahi karte, kyunki agli machine ke paas woh file nahi hoti. Version file mein rehta hai, chat mein nahi. Cache ek baar download karti hai aur version badalne tak wahi copy use karti hai.
:::

:::qa
mvn -B test package kyun nahi banata?
---
Maven ki lifecycle mein compile, phir test, phir package aata hai. mvn -B test test phase tak chalta hai aur rukta hai. package uske baad jar banata hai. mvn -B package test ko bhi chalata hai, kyunki package test ke baad aata hai. -B batch mode hai, isliye Maven sawal nahi poochta. Surefire 3.5.2 test phase mein tests chalata hai.
:::

:::qa
Gradle mein mavenCentral aur useJUnitPlatform kyun likhte hain?
---
Gradle Central ko tabhi maanta hai jab repositories mein mavenCentral likha ho. Bina us block ke junit-jupiter resolve nahi hota. test { useJUnitPlatform() } test task ko JUnit Platform deta hai. Bina is line ke purana worker JUnit 4 dhundhta hai aur Jupiter ke Test methods chhoot jaate hain. Java plugin compileJava, test, aur jar tasks graph mein jodta hai.
:::

:::qa
Test scope aur task skip ka farak kya hai?
---
Maven mein scope test jar ko test classpath tak rokta hai aur application jar mein pack nahi hone deta. Gradle mein testImplementation wahi test classpath hai. Gradle woh task skip kar sakta hai jiske inputs na badle hon. Yeh speed ka farak hai, alag result ka wada nahi. Maven us phase ko chalata hai jiska naam aap dete ho. Dono tools build file commit karte hain, har jar nahi.
:::
