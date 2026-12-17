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

Ek file pe `javac` kaafi hai. Doosri library aate hi jar ka path, version, aur test ka command har machine pe haath se likhna padta hai. Build tool woh file padhta hai jo aap commit karte ho, library download karta hai, code compile karta hai, aur tests chala sakta hai. Aap jars haath se paste nahi karte. Asli job mein naya laptop purani jar folder ke bina aata hai, aur committed `pom.xml` ya `build.gradle` usi coordinate se wahi library laata hai.

## Definition

Build tool ek aisi file padhta hai jo aap commit karte ho. English mein is tool ko build tool kehte hain. Woh file batati hai kaun si library chahiye, kaun sa version hai, aur test kis plugin se chalega. Tool library ko ek store se download karta hai, `src/main/java` compile karta hai, aur test phase pe tests chala sakta hai. Chhota example: `com.example`, `desk`, aur `1.0` ek coordinate hain, aur `mvn -B test` us project ke tests tak lifecycle chalata hai.

## How it works

### Coordinate teen naam hai

Library ka pata teen hisson mein hota hai. `groupId` owner ka naam hai, jaise `com.example`. `artifactId` library ka naam hai, jaise `desk`. `version` kaun si edition hai, jaise `1.0`. Log inhe ek line mein `com.example:desk:1.0` bhi likhte hain. Version file mein isliye hota hai kyunki agli run ko pata ho kaun si edition thi. Version chat mein reh gaya aur file mein nahi, to doosri machine doosri edition le aa sakti hai.

Test library ka coordinate alag hai. `org.junit.jupiter:junit-jupiter:5.11.4` JUnit 5 ka bundle hai. `scope` `test` ka matlab hai yeh jar test classpath pe hai aur application jar ke andar pack nahi hoti. Production code is jar ke bina chal sakta hai. Test code iske bina compile nahi hota. Scope isliye file mein likha hota hai taaki tool yeh faisla har machine pe wahi kare.

Jar haath se paste karne pe version commit mein nahi hota, aur doosra laptop woh file ke bina aata hai. Tool jar cache mein rakhta hai, aur agli run usi copy ko use karti hai jab tak version na badle.

### Maven lifecycle fixed naam hai

Maven ki file `pom.xml` hai. `modelVersion` `4.0.0` hai. Convention over configuration ka matlab hai normal project ko folder khud nahi sochna padta. Code `src/main/java` mein hota hai. Test `src/test/java` mein hota hai. `mvn -B test` har aise project pe wahi step hai. `-B` batch mode hai. Maven sawal nahi poochta aur log ko rang ke control characters nahi bhejta. Lifecycle wahi rehti hai jo `mvn test` ki hai.

Phases ka order hai. `compile` main code compile karta hai. `test` test compile karta hai aur unhe chalata hai. `package` uske baad jar banata hai. Order ki wajah yeh hai ki test compiled class ke bina nahi chal sakta, aur fail test ke baad bana jar ship karne layak nahi maanna chahiye. `mvn -B test` lifecycle ko test tak chala kar rukta hai. Woh `package` nahi karta. `mvn -B package` test ko bhi chalata hai, kyunki package test ke baad aata hai.

Surefire woh plugin hai jo test phase mein tests dhundhta hai aur chalata hai. Is pom mein version `3.5.2` likha hai. Version pin isliye hai kyunki purane Maven ka default plugin JUnit 5 ko chhod sakta hai. Pin har machine pe wahi plugin lata hai. `maven.compiler.release` `21` compiler ko JDK 21 ka release deta hai, taaki class files is course ke JDK se milen. Maven Central super POM mein pehle se hai, isliye is `pom.xml` ko repository dohrani nahi padti.

### Gradle task graph hai

Gradle ki file `build.gradle` hai. `plugins { id "java" }` Java plugin lagata hai. Plugin `compileJava`, `test`, aur `jar` tasks jodta hai. Task ek tukda kaam hai. Task graph tasks aur un edges ka set hai jo batati hain kaun sa task pehle chale. `gradle test` test task chalata hai, aur woh tasks bhi jo test se pehle hone chahiye. Jis task tak koi edge nahi pahunchti, woh nahi chalta. Sirf task likh dena use graph mein nahi jodta.

`repositories { mavenCentral() }` Gradle ko wohi public store batata hai. Gradle Maven ki tarah Central ko chupke se nahi maanta. Bina is block ke dependency resolve nahi hoti. `testImplementation` test classpath pe `junit-jupiter` `5.11.4` rakhta hai. `test { useJUnitPlatform() }` test task ko JUnit Platform deta hai. Bina is line ke Gradle ka purana test worker JUnit 4 dhundhta hai aur Jupiter ke `@Test` methods ko dekh hi nahi pata. Line isliye hai kyunki library classpath pe hona kaafi nahi. Runner ko platform batana padta hai.

Dono `src/main/java` aur `src/test/java` use kar sakte hain. Maven fixed phase names chalata hai. Gradle us graph ko chalata hai jo plugin ne joda, aur unchanged inputs pe task skip kar sakta hai. Yeh speed ka farak hai. Maven jis phase ka naam aap do, woh phase chalta hai.

| | Maven | Gradle |
| --- | --- | --- |
| Kya hai | `pom.xml` aur fixed lifecycle | `build.gradle` aur task graph |
| Syntax | `groupId`, Surefire, `mvn -B test` | `id "java"`, `mavenCentral()`, `test { useJUnitPlatform() }` |
| Kab use karo | `compile`, `test`, `package` pehle se naam wale hon | Tasks aur edges plugin se aayein, aur JUnit 5 platform chahiye |
| Speed ya memory | Jar ek baar cache mein aata hai. Naam wala phase chalta hai | Wahi cache, aur unchanged inputs pe task skip ho sakta hai |
| Common pitfall | `mvn -B test` ko jar bana lena. Woh test pe rukta hai | `useJUnitPlatform` bhoolna, phir Jupiter tests dikhte hi nahi |

Kaun sa chunoon? Pehli library ke liye Maven chuno, kyunki `compile`, `test`, aur `package` ke naam pehle se hain aur Central super POM mein hai. Gradle tab chuno jab task graph aur `useJUnitPlatform()` khud likhna ho.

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
