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

Ek file par haath se `javac` chalana kaam kar jaata hai, par real services mein Jackson, JUnit, SLF4J, aur Spring jaisi darjanon libraries hoti hain. `.jar` files manually manage karna naye developer ya CI runner par turant toot jaata hai.

Asli job mein yeh yahan dikhega: reproducible CI/CD builds (`mvn -B test` ya `gradle test`), Git mein library versions pin karna, aur test dependencies (`junit-jupiter`) ko production artifacts se bahar rakhna.

## Definition

**Build tool** ek committed config file (**Maven** ke liye `pom.xml`, **Gradle** ke liye `build.gradle`) se dependency resolution, compilation, testing, aur packaging automate karta hai.
- Har library teen-part **coordinate** se pehchani jaati hai: `groupId:artifactId:version` (jaise `com.example:desk:1.0`).
- Dependencies ek baar local cache mein download hoti hain aur aage ke builds mein reuse hoti hain.
- Standard layout mein main code `src/main/java` aur tests `src/test/java` mein rehte hain.

## How it works

### 1. Coordinates aur Scopes

Ek coordinate exact release pin karta hai: `com.example` (`groupId`), `desk` (`artifactId`), aur `1.0` (`version`).
- **Test scope:** `<scope>test</scope>` (Maven) ya `testImplementation` (Gradle) rakhne se `junit-jupiter` sirf test classpath par rehta hai aur production JAR mein bundle nahi hota.

### 2. Maven Lifecycle vs Gradle Task Graph

- **Maven (`pom.xml`):** Fixed lifecycle phases order mein chalata hai: `compile` -> `test` -> `package`. `mvn -B test` (`-B` = non-interactive batch mode) `test` ke baad ruk jaata hai aur JAR nahi banata; `mvn -B package` JAR bhi banata hai. Maven Central super POM mein pehle se hota hai, aur **Surefire** (`3.5.2`) JUnit 5 tests chalata hai.
- **Gradle (`build.gradle`):** Kaam ko **task graph** mein rakhta hai aur jinke inputs nahi badle un tasks ko skip kar deta hai (fast incremental builds). Isme `repositories { mavenCentral() }` aur `test { useJUnitPlatform() }` likhna zaroori hai taaki JUnit 5 `@Test` methods chalein.

| | Maven | Gradle |
| --- | --- | --- |
| Config file | `pom.xml` (XML) | `build.gradle` (Groovy/Kotlin DSL) |
| Execution model | Fixed lifecycle (`compile`, `test`, `package`) | Directed task graph + incremental caching |
| Default repo | Maven Central default enabled | `mavenCentral()` likhna zaroori |
| JUnit 5 setup | `maven-surefire-plugin` (`3.5.2`) pin karein | `test { useJUnitPlatform() }` add karein |
| Common pitfall | `mvn -B test` se JAR banne ki ummeed | `useJUnitPlatform()` bhoolna (JUnit 5 skip) |

Kaun sa chunein? Kam setup aur standardized builds ke liye **Maven** chunein; fast incremental builds ya custom build logic ke liye **Gradle** chunein.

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

- Saare tests pass hone par Maven `BUILD SUCCESS` (aur Gradle `BUILD SUCCESSFUL`) print karta hai.

### Khud try karo

Agar Maven mein `<scope>test</scope>` hata dein to `junit-jupiter` par kya asar hoga, aur Gradle mein `useJUnitPlatform()` hatane par JUnit 5 `@Test` methods skip kyun hote hain?

:::answer
`<scope>test</scope>` hatane par `junit-jupiter` compile classpath par aa jaata hai aur production JAR mein pack ho sakta hai. `useJUnitPlatform()` ke bina Gradle ka `test` task purane JUnit 4 runner par chala jaata hai aur JUnit 5 `@Test` methods ko ignore kar deta hai.
:::

## Common mistakes

- **`mvn -B test` se JAR banne ki ummeed:** Yeh `test` phase par ruk jaata hai; JAR banane ke liye `mvn -B package` chalayein.
- **Gradle mein `mavenCentral()` bhoolna:** Gradle default mein Central configure nahi karta, isliye dependencies resolve nahi hotin.
- **Gradle mein `useJUnitPlatform()` bhoolna:** JUnit 5 tests chupchap skip ho jaate hain.
- **`pom.xml`/`build.gradle` ke bajay `.jar` files commit karna:** Reproducibility toot jaati hai aur Git history bhari hoti hai.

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
