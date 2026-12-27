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

### Tracing coordinates, test scopes, and build wrappers

A coordinate pins an exact artifact so two machines never silently pull different versions: `com.example` is the organization (`groupId`), `desk` is the project (`artifactId`), and `1.0` is the release (`version`).

Just as important is **scope**: marking `junit-jupiter` as `<scope>test</scope>` in Maven or `testImplementation` in Gradle puts JUnit on the classpath *only* while compiling and running `src/test/java`. Be precise about what happens if you omit `<scope>test</scope>`: JUnit moves onto your main compile and runtime classpath (allowing `src/main/java` to import `@Test`), though it does **not** end up inside a plain Maven JAR—`maven-jar-plugin` packs only your project's own output (compiled `.class` files plus anything in `src/main/resources`, such as `application.properties`), and third-party dependencies are only bundled into an uber/fat JAR when you use `maven-shade-plugin` or Spring Boot's `repackage` goal.

Real repositories also commit **wrapper scripts**—`mvnw` (`mvnw.cmd` on Windows) for Maven and `gradlew` (`gradlew.bat`) for Gradle. Running `./mvnw -B test` or `./gradlew test` automatically downloads and runs the exact Maven or Gradle version pinned in `.mvn/wrapper/` or `gradle/wrapper/`, so teammates and CI runners never need a global install or suffer version-mismatch bugs.

### Maven's fixed lifecycle vs Gradle's task graph

Think of **Maven (`pom.xml`)** as a straight assembly line whose default lifecycle has **23 phases** in total (including helper phases such as `process-resources` and `test-compile`)—the 7 commonly used ones shown here are `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy`. Running any phase executes every phase before it in order: `validate` checks project structure, `compile` compiles `src/main/java`, `test` runs unit tests via **Surefire** (`3.5.2`), `package` builds `target/*.jar`, `verify` checks the packaged artifact and `integration-test` phase results (typically via Failsafe), `install` copies the artifact into your local `~/.m2` cache, and `deploy` publishes it to a remote artifact registry. That is why `mvn -B test` (`-B` turns on batch mode for CI) stops *before* `package` and produces no JAR; to build the JAR too, run `mvn -B package`. Maven Central is already wired in through Maven's super POM.

**Gradle (`build.gradle`)**, on the other hand, models work as a **directed task graph** and checks whether inputs/outputs changed since the last run. If your source files haven't changed, Gradle skips tasks (`UP-TO-DATE`) for much faster incremental builds. Unlike Maven, Gradle does not assume Maven Central or JUnit 5 out of the box—you must explicitly add `repositories { mavenCentral() }` and `test { useJUnitPlatform() }`, otherwise Gradle won't find libraries or will silently skip JUnit 5 `@Test` methods.

| | Maven | Gradle |
| --- | --- | --- |
| Config & wrapper | `pom.xml` + `./mvnw` | `build.gradle` + `./gradlew` |
| Execution model | Fixed 23-phase default lifecycle (commonly used: `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy`) | Directed task graph with incremental caching |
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

Next, the equivalent `build.gradle` enables the `java` plugin, declares a Java 21 toolchain (matching `maven.compiler.release` 21 in the pom), adds `mavenCentral()`, and wires `useJUnitPlatform()`.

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

Run tests in CI or locally (preferring the committed `./mvnw` and `./gradlew` wrappers so the build tool version is pinned):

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

Maven prints `BUILD SUCCESS` (and Gradle prints `BUILD SUCCESSFUL`) once compilation and all tests pass.

### Try it yourself

If you remove `<scope>test</scope>` in Maven, what happens to `junit-jupiter`, and if you remove `useJUnitPlatform()` in Gradle, why are JUnit 5 `@Test` methods skipped?

:::answer
Without `<scope>test</scope>`, `junit-jupiter` moves onto the main compile and runtime classpath (it is **not** packed into a plain Maven JAR because `maven-jar-plugin` packs only your own compiled classes and `src/main/resources` files—dependencies are only bundled into a fat/uber JAR if you use `maven-shade-plugin` or Spring Boot `repackage`). Without `useJUnitPlatform()`, Gradle's `test` task falls back to legacy runner defaults and ignores JUnit 5 `@Test` methods.
:::

## Common mistakes

- Expecting `mvn -B test` to output a `.jar` file—it stops after the `test` phase, so you need `mvn -B package` to build the JAR.
- Leaving out `repositories { mavenCentral() }` in `build.gradle`, which causes dependency resolution to fail because Gradle has no default repository.
- Forgetting `test { useJUnitPlatform() }` in `build.gradle`, which silently skips JUnit 5 `@Test` methods.
- Committing `.jar` files into Git instead of `pom.xml` or `build.gradle`, which bloats the repo and breaks reproducibility.

## Summary

- Build tools read committed `pom.xml` or `build.gradle` files—typically invoked via `./mvnw` or `./gradlew` wrappers that pin the exact tool version without a global install.
- Coordinates (`groupId:artifactId:version`, e.g. `com.example:desk:1.0`) pin exact library versions across every machine.
- `<scope>test</scope>` and `testImplementation` keep `junit-jupiter` (`5.11.4`) off the main compile/runtime classpath (plain Maven JARs pack only your own classes and resources; fat JARs require `maven-shade-plugin` or Spring Boot `repackage`).
- Maven's default lifecycle has 23 phases; the commonly used ones run `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy`, so `./mvnw -B test` stops before `package`.
- `build.gradle` requires `mavenCentral()` and `test { useJUnitPlatform() }`, and caches task outputs for fast incremental builds.

## Practice

1. In `com.example:desk:1.0`, what is `desk`, and what happens if you remove `<scope>test</scope>`?

:::answer
`desk` is the `artifactId` (`com.example` is `groupId`, `1.0` is `version`). Removing `<scope>test</scope>` puts `junit-jupiter` onto the main compile/runtime classpath (a plain Maven JAR still contains only your project's own classes and `src/main/resources` files unless a fat-JAR plugin like `maven-shade-plugin` or Spring Boot `repackage` is used).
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
Why does mvn -B test not create a JAR, and what are Maven's standard lifecycle phases?
---
Maven's default lifecycle has 23 phases; the commonly used ones run `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy` in order. Running `mvn -B test` stops right after `test`; you need `mvn -B package` (or later) to build the JAR.
:::

:::qa
Why do you need mavenCentral() and useJUnitPlatform() in Gradle?
---
Gradle doesn't assume Maven Central by default, so `repositories { mavenCentral() }` is required to download libraries. `test { useJUnitPlatform() }` enables the JUnit 5 test engine so `@Test` methods aren't skipped.
:::

:::qa
What do test scope and mvnw / gradlew wrappers each do?
---
Test scope (`<scope>test</scope>` / `testImplementation`) restricts a dependency to the test compile/runtime classpath (plain Maven JARs contain only your own classes and resources unless you build a fat JAR with `maven-shade-plugin` or Spring Boot `repackage`). `mvnw` and `gradlew` pin the exact Maven or Gradle version inside the repo so builds work identically without global tool installs.
:::

### Say this in the interview:

- "Maven (`pom.xml`) and Gradle (`build.gradle`) resolve transitive dependencies, run tests, and package artifacts reproducibly across machines using `./mvnw` and `./gradlew` wrappers."
- "Maven's default lifecycle has 23 phases that run in order; the commonly used ones are `validate` -> `compile` -> `test` -> `package` -> `verify` -> `install` -> `deploy`."
- "A plain Maven `jar` packs only your own compiled classes and `src/main/resources` files; dependencies are bundled into a fat/executable JAR only by plugins like `spring-boot-maven-plugin` (`repackage`) or `maven-shade-plugin`."
