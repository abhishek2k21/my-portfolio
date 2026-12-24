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

Yahan `pom.xml` mein project coordinates, `junit-jupiter` `5.11.4` test dependency, aur test phase chalane ke liye Surefire `3.5.2` configure kiya gaya hai.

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

Iska barabar `build.gradle` Java plugin lagata hai, `mavenCentral()` add karta hai, aur JUnit Platform set karta hai taaki Gradle JUnit 5 tests ko pehchaan sake.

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

`mvn -B test` Maven ke lifecycle ko `test` phase tak chalata hai, jabki `gradle test` Gradle ka `test` task aur usse pehle ke zaroori tasks chalata hai.

```sh
mvn -B test
```

```sh
gradle test
```

Safal run ke baad aisi status line dikhti hai:

```output
BUILD SUCCESS
```

Bina failure ke `test` phase poora hone par Maven `BUILD SUCCESS` aur Gradle `BUILD SUCCESSFUL` print karta hai. Application jar banane ke liye Maven mein `package` (ya Gradle mein `jar`/`build`) chalana padta hai, kyunki `mvn -B test` tests ke baad ruk jaata hai.

Khud try karo: agar `<scope>test</scope>` hata dein to `junit-jupiter` application jar mein kyun aa sakta hai, aur `useJUnitPlatform()` hatane par Gradle JUnit 5 ke `@Test` methods ko miss kyun karta hai?

:::answer
`<scope>test</scope>` hatane par `junit-jupiter` compile classpath par aa jaata hai aur `package` ke dauran application jar mein pack ho sakta hai, jabki `test` scope ise sirf tests tak seemit rakhta hai. Gradle mein `useJUnitPlatform()` `test` task ko JUnit Platform se jodta hai; iske bina purana runner JUnit 4 dhundhta hai aur jar classpath par hone ke bawajood JUnit 5 `@Test` methods skip ho jaate hain.
:::

## Common mistakes

- Jar files ko haath se project folder mein copy karna, jisse naye laptops ya teammates ke paas woh dependencies nahi miltin.
- Dependency versions ko `pom.xml` ya `build.gradle` mein pin karne ke bajay alag se share karna.
- Yeh samajhna ki `mvn -B test` application jar bhi banata hai; yeh `package` se pehle `test` phase par hi ruk jaata hai.
- Gradle mein `mavenCentral()` likhna bhoolna, jisse dependencies resolve nahi ho paatin.
- Gradle mein `useJUnitPlatform()` bhoolna, jisse JUnit 5 tests bina error diye skip ho jaate hain.

## Summary

- **Committed build file.** Maven aur Gradle dono committed config file padh kar dependencies download karte hain, code compile karte hain, aur tests chalate hain.
- **Coordinates aur scope.** `com.example:desk:1.0` mein `groupId`, `artifactId`, aur `version` hota hai, aur `<scope>test</scope>` test jar ko application jar se bahar rakhta hai.
- **Maven lifecycle.** `pom.xml` Surefire `3.5.2` pin karta hai, aur `mvn -B test` `package` par jaane se pehle `test` phase par ruk jaata hai.
- **Gradle task graph.** `build.gradle` `java` plugin aur `mavenCentral()` lagata hai, aur `test { useJUnitPlatform() }` JUnit 5 discovery enable karta hai.
- **Cache aur incremental builds.** Dono tools downloaded jars ko local cache mein rakhte hain, aur Gradle unchanged inputs wale tasks ko skip kar sakta hai.

Agla chapter JUnit aur Mockito hai, jahan `@Test` result check karta hai aur mock mail bheje bina `send` yaad rakhta hai.

## Practice

1. `com.example`, `desk`, aur `1.0` mein kaun sa hissa `artifactId` hai, aur `<scope>test</scope>` `junit-jupiter` ko kya karne se rokta hai?

:::answer
`desk` `artifactId` hai (`com.example` `groupId` aur `1.0` `version` hai, jise saath mein `com.example:desk:1.0` likhte hain). `<scope>test</scope>` lagane se `junit-jupiter` sirf test classpath par rehta hai aur final application jar mein pack nahi hota, jabki version pin karne se har machine par wahi edition download hoti hai.
:::

2. `mvn -B test` `package` kyun nahi chalata, aur Gradle ko `useJUnitPlatform()` ki zaroorat kyun hoti hai?

:::answer
`mvn -B test` Maven lifecycle ko `test` phase tak chala kar ruk jaata hai aur `package` tak nahi jaata (`-B` sirf non-interactive batch mode ke liye hai). Gradle mein `useJUnitPlatform()` `test` task ko JUnit Platform use karne ke liye configure karta hai taaki woh purane JUnit 4 runner ke bajay JUnit 5 `@Test` methods chala sake.
:::

## Interview Q&A

:::qa
Build tool committed build file se kya karta hai?
---
Build tool `pom.xml` ya `build.gradle` padhta hai, diye gaye coordinates se dependencies local cache mein download karta hai, `src/main/java` compile karta hai, aur `src/test/java` ke tests chalata hai. Jars ke bajay build file commit karne se har developer aur CI machine par exact wahi dependency versions milte hain.
:::

:::qa
mvn -B test jar kyun nahi banata?
---
Maven ke standard lifecycle mein pehle `compile`, phir `test`, aur phir `package` chalta hai. `mvn -B test` `test` phase ke baad hi ruk jaata hai, jabki `mvn -B package` tests ke baad jar bhi banata hai. `-B` non-interactive batch mode enable karta hai, aur Surefire `3.5.2` `test` phase mein tests chalata hai.
:::

:::qa
Gradle mein mavenCentral() aur useJUnitPlatform() dono kyun likhte hain?
---
Maven ke unlike, Gradle mein Maven Central default nahi hota, isliye Central se dependencies download karne ke liye `repositories { mavenCentral() }` likhna padta hai. `test { useJUnitPlatform() }` Gradle ke `test` task ko JUnit Platform use karne ke liye kehta hai; iske bina purana runner JUnit 4 dhundhta hai aur JUnit 5 `@Test` methods skip ho jaate hain.
:::

:::qa
Test scope aur Gradle mein skipped task mein kya farak hai?
---
Maven mein `<scope>test</scope>` aur Gradle mein `testImplementation` library ko sirf test classpath tak seemit rakhta hai taaki woh application jar mein na jaaye. Gradle mein skipped task ek incremental-build optimization hai: agar kisi task ke inputs pichhle run se nahi badle hain, to Gradle bina build result badle us task ko dobara chalane se skip kar deta hai.
:::
