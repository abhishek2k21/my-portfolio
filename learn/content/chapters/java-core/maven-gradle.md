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

### Coordinates aur test scopes ko samjhein

Coordinate kisi library ka exact version lock karta hai taaki do machines par alag version na aa jaaye: `com.example` organization (`groupId`), `desk` project (`artifactId`), aur `1.0` release (`version`).

Utna hi zaroori hai **scope**: Maven mein `<scope>test</scope>` ya Gradle mein `testImplementation` lagane ka matlab hai ki `junit-jupiter` *sirf* `src/test/java` compile aur run karte waqt classpath par rahega. Isse test libraries kabhi aapke production JAR mein nahi ghusti.

### Maven ka fixed lifecycle vs Gradle ka task graph

**Maven (`pom.xml`)** ko ek seedhi assembly line samjho jiske fixed phases hain: `compile` -> `test` -> `package`. Jab aap `mvn -B test` (`-B` CI ke liye non-interactive batch mode hai) chalaate ho, to Maven main code aur test code compile karke **Surefire** (`3.5.2`) se JUnit 5 tests chalaata hai—aur `package` se *pehle* ruk jaata hai, yani JAR nahi banta. JAR banane ke liye `mvn -B package` chalana padta hai. Maven Central pehle se Maven ke super POM mein juda hota hai.

**Gradle (`build.gradle`)** kaam ko ek **directed task graph** mein rakhta hai aur check karta hai ki pichli baar ke baad inputs/outputs badle ya nahi. Agar source files nahi badlin, to Gradle tasks skip (`UP-TO-DATE`) karke bahut tez incremental builds deta hai. Lekin Maven ke ulta, Gradle default mein Maven Central ya JUnit 5 nahi lagata—aapko khud `repositories { mavenCentral() }` aur `test { useJUnitPlatform() }` likhna padta hai, warna dependencies nahi milengi ya JUnit 5 `@Test` methods chupchap skip ho jayenge.

| | Maven | Gradle |
| --- | --- | --- |
| Config file | `pom.xml` (XML) | `build.gradle` (Groovy/Kotlin DSL) |
| Execution model | Fixed lifecycle (`compile`, `test`, `package`) | Directed task graph + incremental caching |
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

Ab wahi `build.gradle` `java` plugin lagata hai, `mavenCentral()` add karta hai, aur `useJUnitPlatform()` wire karta hai.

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

CI ya local par tests aise chalayein:

```sh
mvn -B test
```

```sh
gradle test
```

**Expected output**

```output
BUILD SUCCESS
```

Compilation aur saare tests pass hone par Maven `BUILD SUCCESS` (aur Gradle `BUILD SUCCESSFUL`) print karta hai.

### Khud try karo

Agar Maven mein `<scope>test</scope>` hata dein to `junit-jupiter` par kya asar hoga, aur Gradle mein `useJUnitPlatform()` hatane par JUnit 5 `@Test` methods skip kyun hote hain?

:::answer
`<scope>test</scope>` hatane par `junit-jupiter` compile classpath par aa jaata hai aur production JAR mein pack ho sakta hai. `useJUnitPlatform()` ke bina Gradle ka `test` task purane JUnit 4 runner par chala jaata hai aur JUnit 5 `@Test` methods ko ignore kar deta hai.
:::

## Common mistakes

- `mvn -B test` se `.jar` file banne ki ummeed karna—yeh `test` phase par ruk jaata hai, isliye JAR ke liye `mvn -B package` chalana padta hai.
- `build.gradle` mein `repositories { mavenCentral() }` chhod dena, jisse dependencies resolve hi nahi hotin kyunki Gradle ka koi default repo nahi hota.
- `build.gradle` mein `test { useJUnitPlatform() }` bhool jaana, jisse JUnit 5 `@Test` methods bina error ke skip ho jaate hain.
- `pom.xml` ya `build.gradle` ke bajay `.jar` files Git mein commit kar dena, jo repo ko bhari aur builds ko unreliable banata hai.

## Summary

- Build tools committed `pom.xml` ya `build.gradle` padh kar dependencies laate hain, `src/main/java` compile karte hain, aur `src/test/java` chalate hain.
- Coordinates (`groupId:artifactId:version`, jaise `com.example:desk:1.0`) har machine par exact library versions pin karte hain.
- `<scope>test</scope>` aur `testImplementation` `junit-jupiter` (`5.11.4`) ko production JAR se bahar rakhte hain.
- `mvn -B test` Maven lifecycle ko `test` tak chalaata hai (Surefire `3.5.2` ke saath) aur `package` se pehle ruk jaata hai.
- `build.gradle` mein `mavenCentral()` aur `test { useJUnitPlatform() }` zaroori hai, aur yeh fast incremental builds ke liye task outputs cache karta hai.

Aage `JUnit and Mockito` dikhayega ki `@Test` assertions aur mocks bina real network ya mail call ke service behavior kaise verify karte hain.

## Practice

1. `com.example:desk:1.0` mein `desk` kya hai, aur `<scope>test</scope>` kya rokta hai?

:::answer
`desk` `artifactId` hai (`com.example` `groupId` aur `1.0` `version` hai). `<scope>test</scope>` `junit-jupiter` ko sirf test classpath par rakhta hai aur packaged application JAR se bahar rakhta hai.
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
mvn -B test JAR kyun nahi banata?
---
Maven lifecycle `compile` -> `test` -> `package` chalta hai. `mvn -B test` `test` ke baad ruk jaata hai; JAR banane ke liye `mvn -B package` chalana padta hai.
:::

:::qa
Gradle mein mavenCentral() aur useJUnitPlatform() dono kyun chahiye?
---
Gradle default mein Maven Central assume nahi karta, isliye libraries download karne ke liye `repositories { mavenCentral() }` chahiye. `test { useJUnitPlatform() }` JUnit 5 test engine enable karta hai taaki `@Test` methods skip na hon.
:::

:::qa
Test scope aur incremental skipped task mein kya farak hai?
---
Test scope (`<scope>test</scope>` / `testImplementation`) dependency ko test classpath tak seemit rakhta hai taaki woh production JAR mein na jaaye. Gradle mein skipped task (`UP-TO-DATE`) ek incremental-build optimization hai jab task inputs na badle hon.
:::
