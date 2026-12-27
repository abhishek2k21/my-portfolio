---
title: "Maven aur Gradle"
slug: maven-gradle
section: java-core
description: "Build tools committed config files (pom.xml ya build.gradle) padh kar coordinates resolve karte hain, code compile karte hain, aur tests chalate hain."
tags: ["maven", "gradle", "build"]
code: none
template: concept
---

## Why it matters

Ek `Main.java` file par haath se `javac` chalana aasaan hai, par asli backend service mein Jackson, JUnit, SLF4J, aur Spring jaisi darjanon libraries lagti hain—aur har library ki apni sub-dependencies hoti hain. Agar aap `.jar` files manually download karke `-cp` flags lagayenge, to naye teammate ke laptop ya CI server par build turant toot jayega.

Build tools iska seedha hal dete hain: aap Git mein ek chhoti si recipe file (`pom.xml` ya `build.gradle`) commit karte ho, aur koi bhi ek command chalakar bilkul same tareeke se code compile, test, aur package kar sakta hai.

## Definition

**Build tool** ek committed config file (**Maven** ke liye `pom.xml`, **Gradle** ke liye `build.gradle`) se dependency resolution, compilation, testing, aur packaging automate karta hai.

Har library ki pehchaan uske teen-part **coordinate** se hoti hai: `groupId:artifactId:version` (jaise `com.example:desk:1.0`). Build chalane par tool ek baar local cache (`~/.m2` ya `~/.gradle`) mein JARs download karta hai, `src/main/java` compile karta hai, aur `src/test/java` ke tests chalaata hai.

## How it works

### Coordinates, test scopes, aur build wrappers ko samjhein

Coordinate kisi library ka exact version lock karta hai taaki do machines par alag version na aa jaaye: `com.example` organization (`groupId`), `desk` project (`artifactId`), aur `1.0` release (`version`).

Utna hi zaroori hai **scope**: Maven mein `<scope>test</scope>` ya Gradle mein `testImplementation` lagane ka matlab hai ki `junit-jupiter` *sirf* `src/test/java` compile aur run karte waqt classpath par rahega. Yeh baat bilkul saaf rakhein ki `<scope>test</scope>` hatane se kya hota hai: JUnit aapke main compile aur runtime classpath par aa jaata hai (`src/main/java` mein `@Test` import ho sakta hai), par woh plain Maven JAR ke andar **nahi** jaata—`maven-jar-plugin` sirf aapke project ka apna output pack karta hai (compiled `.class` files plus `src/main/resources` ki files, jaise `application.properties`), aur dependencies sirf tab uber/fat JAR mein bundle hoti hain jab aap `maven-shade-plugin` ya Spring Boot ka `repackage` use karein.

Asli projects Git mein **wrapper scripts** bhi commit karte hain—Maven ke liye `mvnw` (Windows par `mvnw.cmd`) aur Gradle ke liye `gradlew` (`gradlew.bat`). `./mvnw -B test` ya `./gradlew test` chalane par `.mvn/wrapper/` ya `gradle/wrapper/` mein pinned exact version apne aap download hokar chalta hai, isliye teammates ya CI par global install ki zaroorat nahi padti.

### Maven ka fixed lifecycle vs Gradle ka task graph

**Maven (`pom.xml`)** ko ek seedhi assembly line samjho—iske default lifecycle mein total **23 phases** hain (`process-resources`, `test-compile` jaise helper phases bhi), jinmein se 7 commonly used phases yahan dikhaye gaye hain: `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy`. Kisi bhi phase ko chalane par usse pehle ke saare phases kram se chalte hain: `validate` project structure check karta hai, `compile` `src/main/java` compile karta hai, `test` **Surefire** (`3.5.2`) se unit tests chalaata hai, `package` `target/*.jar` banata hai, `verify` packaged artifact aur `integration-test` phase ke results check karta hai (Failsafe ke saath), `install` artifact ko local `~/.m2` cache mein rakhta hai, aur `deploy` remote repository par publish karta hai. Isi wajah se `mvn -B test` (`-B` CI batch mode hai) `package` se *pehle* ruk jaata hai aur JAR nahi banta; JAR ke liye `mvn -B package` chalana padta hai. Maven Central pehle se Maven ke super POM mein juda hota hai.

**Gradle (`build.gradle`)** kaam ko ek **directed task graph** mein rakhta hai aur check karta hai ki pichli baar ke baad inputs/outputs badle ya nahi. Agar source files nahi badlin, to Gradle tasks skip (`UP-TO-DATE`) karke bahut tez incremental builds deta hai. Lekin Maven ke ulta, Gradle default mein Maven Central ya JUnit 5 nahi lagata—aapko khud `repositories { mavenCentral() }` aur `test { useJUnitPlatform() }` likhna padta hai, warna dependencies nahi milengi ya JUnit 5 `@Test` methods chupchap skip ho jayenge.

| | Maven | Gradle |
| --- | --- | --- |
| Config & wrapper | `pom.xml` + `./mvnw` | `build.gradle` + `./gradlew` |
| Execution model | Fixed 23-phase default lifecycle (commonly used: `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy`) | Directed task graph + incremental caching |
| Default repo | Maven Central default enabled | `mavenCentral()` likhna zaroori |
| JUnit 5 setup | `maven-surefire-plugin` (`3.5.2`) pin karein | `test { useJUnitPlatform() }` add karein |
| Common pitfall | `mvn -B test` se JAR banne ki ummeed | `useJUnitPlatform()` bhoolna (JUnit 5 skip) |

Jo teams strict conventions aur kam setup chahti hain woh **Maven** leti hain; bade multi-module repos ya custom build logic ke liye **Gradle** apni incremental speed ke kaaran pasand kiya jaata hai.

## Example

Pehle `pom.xml` `com.example:desk:1.0` declare karta hai, Java 21 target karta hai, `junit-jupiter` `5.11.4` ko `test` scope deta hai, aur Surefire `3.5.2` pin karta hai.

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

Ab wahi `build.gradle` `java` plugin lagata hai, Java 21 toolchain declare karta hai (pom ke `maven.compiler.release` 21 se match karne ke liye), `mavenCentral()` add karta hai, aur `useJUnitPlatform()` wire karta hai.

```groovy
plugins {
    id "java"
}

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(21)
    }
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

CI ya local par committed `./mvnw` aur `./gradlew` wrappers se tests chalayein (taaki build tool version pinned rahe):

```sh
./mvnw -B test
```

```sh
./gradlew test
```

**Expected output**

```output
BUILD SUCCESS
```

Compilation aur saare tests pass hone par Maven `BUILD SUCCESS` (aur Gradle `BUILD SUCCESSFUL`) print karta hai.

### Khud try karo

Agar Maven mein `<scope>test</scope>` hata dein to `junit-jupiter` par kya asar hoga, aur Gradle mein `useJUnitPlatform()` hatane par JUnit 5 `@Test` methods skip kyun hote hain?

:::answer
`<scope>test</scope>` hatane par `junit-jupiter` main compile aur runtime classpath par aa jaata hai (woh plain Maven JAR ke andar pack **nahi** hota kyunki `maven-jar-plugin` sirf aapki apni compiled classes aur `src/main/resources` files pack karta hai—dependencies sirf `maven-shade-plugin` ya Spring Boot `repackage` se fat/uber JAR mein bundle hoti hain). `useJUnitPlatform()` ke bina Gradle ka `test` task JUnit 5 `@Test` methods ko ignore kar deta hai.
:::

## Common mistakes

- `mvn -B test` se `.jar` file banne ki ummeed karna—yeh `test` phase par ruk jaata hai, isliye JAR ke liye `mvn -B package` chalana padta hai.
- `build.gradle` mein `repositories { mavenCentral() }` chhod dena, jisse dependencies resolve hi nahi hotin kyunki Gradle ka koi default repo nahi hota.
- `build.gradle` mein `test { useJUnitPlatform() }` bhool jaana, jisse JUnit 5 `@Test` methods bina error ke skip ho jaate hain.
- `pom.xml` ya `build.gradle` ke bajay `.jar` files Git mein commit kar dena, jo repo ko bhari aur builds ko unreliable banata hai.

## Summary

- Build tools committed `pom.xml` ya `build.gradle` padhte hain—aur `./mvnw` ya `./gradlew` wrappers bina global install ke exact build-tool version pin karte hain.
- Coordinates (`groupId:artifactId:version`, jaise `com.example:desk:1.0`) har machine par exact library versions pin karte hain.
- `<scope>test</scope>` aur `testImplementation` `junit-jupiter` (`5.11.4`) ko main compile/runtime classpath se bahar rakhte hain (plain Maven JAR mein sirf aapki classes aur resources hote hain; fat JAR ke liye `maven-shade-plugin` ya Spring Boot `repackage` lagta hai).
- Maven ke default lifecycle mein 23 phases hain; commonly used phases `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy` chalte hain, isliye `./mvnw -B test` `package` se pehle ruk jaata hai.
- `build.gradle` mein `mavenCentral()` aur `test { useJUnitPlatform() }` zaroori hai, aur yeh fast incremental builds ke liye task outputs cache karta hai.

## Practice

1. `com.example:desk:1.0` mein `desk` kya hai, aur `<scope>test</scope>` hatane par kya hota hai?

:::answer
`desk` `artifactId` hai (`com.example` `groupId` aur `1.0` `version` hai). `<scope>test</scope>` hatane se `junit-jupiter` main compile/runtime classpath par aa jaata hai (plain Maven JAR mein ab bhi sirf aapke project ki apni classes aur `src/main/resources` files rehti hain jab tak `maven-shade-plugin` ya Spring Boot `repackage` jaisa fat-JAR plugin na laga ho).
:::

2. `mvn -B test` JAR kyun nahi banata, aur Gradle ko `useJUnitPlatform()` kyun chahiye?

:::answer
`mvn -B test` `package` se pehle `test` phase par ruk jaata hai (`-B` batch mode enable karta hai). Gradle mein `useJUnitPlatform()` `test` task ko purane JUnit 4 runner ke bajay JUnit 5 platform use karne ko kehta hai.
:::

## Interview Q&A

:::qa
Maven aur Gradle kaun si problem solve karte hain?
---
Yeh version-controlled build file (`pom.xml` ya `build.gradle`) se dependency resolution, compilation, testing, aur packaging automate karte hain, jisse har developer laptop aur CI runner par ek jaisa build milta hai.
:::

:::qa
mvn -B test JAR kyun nahi banata, aur Maven ke standard lifecycle phases kaun se hain?
---
Maven ke default lifecycle mein 23 phases hain; commonly used phases kram se `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy` chalte hain. `mvn -B test` `test` ke turant baad ruk jaata hai; JAR banane ke liye `mvn -B package` (ya aage ka phase) chalana padta hai.
:::

:::qa
Gradle mein mavenCentral() aur useJUnitPlatform() dono kyun chahiye?
---
Gradle default mein Maven Central assume nahi karta, isliye libraries download karne ke liye `repositories { mavenCentral() }` chahiye. `test { useJUnitPlatform() }` JUnit 5 test engine enable karta hai taaki `@Test` methods skip na hon.
:::

:::qa
Test scope aur mvnw / gradlew wrappers ka kya kaam hai?
---
Test scope (`<scope>test</scope>` / `testImplementation`) dependency ko test compile/runtime classpath tak seemit rakhta hai (plain Maven JAR mein sirf aapki apni classes aur resources hote hain; fat JAR ke liye `maven-shade-plugin` ya Spring Boot `repackage` chahiye). `mvnw` aur `gradlew` repo ke andar exact Maven ya Gradle version pin karte hain taaki bina global install ke har machine par same build chale.
:::

### Interview me ye bolo:

- "`./mvnw` aur `./gradlew` wrappers project ka exact build tool version lock rakhte hain taaki har laptop aur CI par same build chale."
- "Maven ke default lifecycle mein 23 phases hain jo kram se chalti hain (commonly used: `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy`)—`package` chalane par usse pehle `compile` aur `test` apne aap run hote hain."
- "Plain Maven JAR mein sirf aapki compiled classes aur `src/main/resources` files hoti hain, external dependencies bundle nahi hotin; fat JAR banane ke liye Spring Boot `repackage` ya `maven-shade-plugin` lagta hai."
