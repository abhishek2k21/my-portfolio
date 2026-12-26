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

Running `javac` by hand works fine when you have one `Main.java` file, but real backend services pull in dozens of libraries—Jackson for JSON, JUnit for tests, SLF4J for logging, Spring for web APIs—and each of those pulls in its own dependencies. If you download `.jar` files manually and pass `-cp` flags around, the build breaks the moment a teammate or CI server clones your repo.

Build tools solve this by letting you commit one small recipe file (`pom.xml` or `build.gradle`) to Git so anyone can compile, test, and package the exact same way with a single command.

## Definition

A **build tool** automates dependency resolution, compilation, testing, and packaging from a committed configuration file (`pom.xml` for **Maven**, `build.gradle` for **Gradle**).

Every library is identified by a three-part **coordinate**: `groupId:artifactId:version` (for example `com.example:desk:1.0`). When you run a build, the tool downloads those JARs once into a local cache (`~/.m2` or `~/.gradle`), compiles `src/main/java`, and runs tests from `src/test/java`.

## How it works

### Tracing coordinates and test scopes

A coordinate pins an exact artifact so two machines never silently pull different versions: `com.example` is the organization (`groupId`), `desk` is the project (`artifactId`), and `1.0` is the release (`version`).

Just as important is **scope**: marking `junit-jupiter` as `<scope>test</scope>` in Maven or `testImplementation` in Gradle tells the build tool to put JUnit on the classpath *only* while compiling and running `src/test/java`. That way, test libraries never bloat or leak into your production JAR.

### Maven's fixed lifecycle vs Gradle's task graph

Think of **Maven (`pom.xml`)** as a straight assembly line with fixed phases: `compile` -> `test` -> `package`. When you run `mvn -B test` (`-B` turns on non-interactive batch mode for CI), Maven compiles main code, compiles test code, and runs **Surefire** (`3.5.2`) to execute your JUnit 5 tests—then stops *before* `package`, so no JAR is built. To build the JAR too, you run `mvn -B package`. Maven Central is already wired in by default through Maven's super POM.

**Gradle (`build.gradle`)**, on the other hand, models work as a **directed task graph** and checks whether inputs/outputs changed since the last run. If your source files haven't changed, Gradle skips tasks (`UP-TO-DATE`) for much faster incremental builds. Unlike Maven, Gradle does not assume Maven Central or JUnit 5 out of the box—you must explicitly add `repositories { mavenCentral() }` and `test { useJUnitPlatform() }`, otherwise Gradle won't find libraries or will silently skip JUnit 5 `@Test` methods.

| | Maven | Gradle |
| --- | --- | --- |
| Config file | `pom.xml` (XML) | `build.gradle` (Groovy/Kotlin DSL) |
| Execution model | Fixed lifecycle (`compile`, `test`, `package`) | Directed task graph with incremental caching |
| Default repo | Maven Central enabled by default | Must declare `mavenCentral()` |
| JUnit 5 setup | Pin `maven-surefire-plugin` (`3.5.2`) | Add `test { useJUnitPlatform() }` |
| Common pitfall | Expecting `mvn -B test` to build a JAR | Forgetting `useJUnitPlatform()` (skips JUnit 5) |

Teams that value strict conventions and minimal configuration usually reach for **Maven**; teams with large multi-module repos or custom build steps often prefer **Gradle** for its incremental speed.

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

Maven prints `BUILD SUCCESS` (and Gradle prints `BUILD SUCCESSFUL`) once compilation and all tests pass.

### Try it yourself

If you remove `<scope>test</scope>` in Maven, what happens to `junit-jupiter`, and if you remove `useJUnitPlatform()` in Gradle, why are JUnit 5 `@Test` methods skipped?

:::answer
Without `<scope>test</scope>`, `junit-jupiter` moves to the compile classpath and can be packaged into the production JAR. Without `useJUnitPlatform()`, Gradle's `test` task falls back to the legacy JUnit 4 runner and ignores JUnit 5 `@Test` methods.
:::

## Common mistakes

- Expecting `mvn -B test` to output a `.jar` file—it stops after the `test` phase, so you need `mvn -B package` to build the JAR.
- Leaving out `repositories { mavenCentral() }` in `build.gradle`, which causes dependency resolution to fail because Gradle has no default repository.
- Forgetting `test { useJUnitPlatform() }` in `build.gradle`, which silently skips JUnit 5 `@Test` methods.
- Committing `.jar` files into Git instead of `pom.xml` or `build.gradle`, which bloats the repo and breaks reproducibility.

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
