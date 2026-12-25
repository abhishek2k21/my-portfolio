---
title: "Maven and Gradle"
slug: maven-gradle
section: java-core
description: "Build tools read committed config files (pom.xml or build.gradle) to resolve coordinates, compile code, and run tests reproducibly."
tags: ["maven", "gradle", "build"]
code: none
template: concept
---

## Why it matters

Running `javac` by hand works for a single file, but real services pull in dozens of libraries (Jackson, JUnit, SLF4J, Spring). Managing `.jar` files manually breaks the moment a new developer or CI runner clones the repo.

Where you'll see this in a real job: reproducible CI/CD builds (`mvn -B test` or `gradle test`), pinning library versions in Git, and keeping test dependencies (`junit-jupiter`) out of production artifacts.

## Definition

A **build tool** automates dependency resolution, compilation, testing, and packaging from a committed configuration file (`pom.xml` for **Maven**, `build.gradle` for **Gradle**).
- Every library is identified by a three-part **coordinate**: `groupId:artifactId:version` (e.g. `com.example:desk:1.0`).
- Dependencies are downloaded once into a local cache and reused across builds.
- Standard layout puts main code in `src/main/java` and tests in `src/test/java`.

## How it works

### 1. Coordinates and Scopes

A coordinate uniquely pins an exact release: `com.example` (`groupId`), `desk` (`artifactId`), and `1.0` (`version`).
- **Test scope:** Setting `<scope>test</scope>` (Maven) or `testImplementation` (Gradle) keeps `junit-jupiter` on the test classpath only, so it is never bundled into your production JAR.

### 2. Maven Lifecycle vs Gradle Task Graph

- **Maven (`pom.xml`):** Runs fixed lifecycle phases in order: `compile` -> `test` -> `package`. `mvn -B test` (`-B` = non-interactive batch mode) stops after `test` without building a JAR; `mvn -B package` builds the JAR too. Maven Central is built into the super POM, and **Surefire** (`3.5.2`) discovers JUnit 5 tests.
- **Gradle (`build.gradle`):** Models work as a **task graph** and skips tasks whose inputs haven't changed (fast incremental builds). You must explicitly declare `repositories { mavenCentral() }` and `test { useJUnitPlatform() }` so Gradle runs JUnit 5 `@Test` methods instead of looking for JUnit 4.

| | Maven | Gradle |
| --- | --- | --- |
| Config file | `pom.xml` (XML) | `build.gradle` (Groovy/Kotlin DSL) |
| Execution model | Fixed lifecycle (`compile`, `test`, `package`) | Directed task graph with incremental caching |
| Default repo | Maven Central enabled by default | Must declare `mavenCentral()` |
| JUnit 5 setup | Pin `maven-surefire-plugin` (`3.5.2`) | Add `test { useJUnitPlatform() }` |
| Common pitfall | Expecting `mvn -B test` to build a JAR | Forgetting `useJUnitPlatform()` (skips JUnit 5) |

Which one should you pick? Pick **Maven** for standardized, predictable builds with minimal setup; pick **Gradle** when you want faster incremental builds or custom build logic.

## Example

First, `pom.xml` declares `com.example:desk:1.0`, targets Java 21, scopes `junit-jupiter` `5.11.4` to `test`, and pins Surefire `3.5.2`.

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

Next, the equivalent `build.gradle` enables the `java` plugin, adds `mavenCentral()`, and wires `useJUnitPlatform()`.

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

Run tests in CI or locally with:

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

- Maven prints `BUILD SUCCESS` (Gradle prints `BUILD SUCCESSFUL`) when all tests pass.

### Try it yourself

If you remove `<scope>test</scope>` in Maven, what happens to `junit-jupiter`, and if you remove `useJUnitPlatform()` in Gradle, why are JUnit 5 `@Test` methods skipped?

:::answer
Without `<scope>test</scope>`, `junit-jupiter` moves to the compile classpath and can be packaged into the production JAR. Without `useJUnitPlatform()`, Gradle's `test` task falls back to the legacy JUnit 4 runner and ignores JUnit 5 `@Test` methods.
:::

## Common mistakes

- **Expecting `mvn -B test` to build a JAR:** It stops at the `test` phase; use `mvn -B package` to build the JAR.
- **Omitting `mavenCentral()` in Gradle:** Gradle does not configure Central by default, so dependencies fail to resolve.
- **Omitting `useJUnitPlatform()` in Gradle:** JUnit 5 tests are silently skipped.
- **Committing `.jar` files instead of `pom.xml`/`build.gradle`:** Breaks reproducibility and bloats Git history.

## Summary

- Build tools read committed `pom.xml` or `build.gradle` files to fetch dependencies, compile `src/main/java`, and run `src/test/java`.
- Coordinates (`groupId:artifactId:version`, e.g. `com.example:desk:1.0`) pin exact library versions across every machine.
- `<scope>test</scope>` and `testImplementation` keep `junit-jupiter` (`5.11.4`) out of production JARs.
- `mvn -B test` runs Maven's lifecycle through `test` (using Surefire `3.5.2`), stopping before `package`.
- `build.gradle` requires `mavenCentral()` and `test { useJUnitPlatform() }`, and caches task outputs for fast incremental builds.

Next, `JUnit and Mockito` shows how `@Test` assertions and mocks verify service behavior without real network or mail calls.

## Practice

1. In `com.example:desk:1.0`, what is `desk`, and what does `<scope>test</scope>` prevent?

:::answer
`desk` is the `artifactId` (`com.example` is `groupId`, `1.0` is `version`). `<scope>test</scope>` keeps `junit-jupiter` on the test classpath and out of the packaged application JAR.
:::

2. Why does `mvn -B test` not produce a JAR, and why does Gradle need `useJUnitPlatform()`?

:::answer
`mvn -B test` stops after the `test` phase before `package` (`-B` enables batch mode). In Gradle, `useJUnitPlatform()` tells the `test` task to use the JUnit 5 platform rather than the older JUnit 4 runner.
:::

## Interview Q&A

:::qa
What problem do Maven and Gradle solve?
---
They automate dependency resolution, compilation, testing, and packaging from a version-controlled build file (`pom.xml` or `build.gradle`), guaranteeing identical builds across developer laptops and CI runners.
:::

:::qa
Why does mvn -B test not create a JAR?
---
Maven's lifecycle runs `compile` -> `test` -> `package`. `mvn -B test` stops right after `test`; you need `mvn -B package` to build the JAR.
:::

:::qa
Why do you need mavenCentral() and useJUnitPlatform() in Gradle?
---
Gradle doesn't assume Maven Central by default, so `repositories { mavenCentral() }` is required to download libraries. `test { useJUnitPlatform() }` enables the JUnit 5 test engine so `@Test` methods aren't skipped.
:::

:::qa
What is the difference between test scope and an incremental skipped task?
---
Test scope (`<scope>test</scope>` / `testImplementation`) restricts a dependency to the test classpath so it stays out of the production JAR. A skipped task in Gradle (`UP-TO-DATE`) is an incremental-build optimization when task inputs haven't changed.
:::
