---
title: "Maven and Gradle"
slug: maven-gradle
section: java-core
description: "A build tool reads a file you commit, downloads libraries, compiles, and can run tests."
tags: ["maven", "gradle", "build"]
code: none
template: concept
---

## Why it matters

Running `javac` on a single file works fine when there are no external libraries. As soon as your project needs a library, managing jar paths, versions, and test commands by hand on every machine quickly breaks down. A build tool reads a configuration file you commit to Git, downloads the exact libraries, compiles your code, and runs your tests consistently. Where you'll see this in a real job: a teammate sets up a brand-new laptop with no local jar folder, and the committed `pom.xml` or `build.gradle` automatically fetches the exact same libraries from the same coordinates.

## Definition

A build tool is a program that automates compiling, dependency management, and testing by reading a committed build file. That file declares which libraries your project needs, which versions to use, and which plugin runs the tests. The tool downloads libraries from a repository, compiles `src/main/java`, and runs tests during the test step. Tiny example: `com.example`, `desk`, and `1.0` form one dependency coordinate, and `mvn -B test` runs that project's build lifecycle through the test phase.

## How it works

### A coordinate is three names

Every library in a repository has a three-part address called a coordinate. `groupId` identifies the organization or owner (such as `com.example`), `artifactId` identifies the library name (such as `desk`), and `version` specifies the release (such as `1.0`), often written together as `com.example:desk:1.0`. Keeping the version inside the build file ensures every machine resolves the exact same edition, rather than guessing or picking a different version.

Test libraries have their own coordinates—for example, `org.junit.jupiter:junit-jupiter:5.11.4` for JUnit 5. Setting its `scope` to `test` places the jar on the test classpath only, keeping it out of the final application jar. Production code runs without it, while test code relies on it to compile and run, and writing the scope in the build file guarantees every machine applies that rule identically.

Unlike a jar pasted manually into a folder, a build tool downloads each dependency once into a local cache and reuses that cached copy on future runs until the version changes.

### The Maven lifecycle has fixed names

Maven uses `pom.xml` (with `modelVersion` `4.0.0`) and follows convention over configuration, meaning standard projects keep source code in `src/main/java` and tests in `src/test/java` without extra setup. Running `mvn -B test` executes the same steps on every Maven project; `-B` enables batch mode so Maven never pauses for interactive input or writes color escape codes into logs.

Maven's lifecycle phases run in a fixed order: `compile` compiles the main code, `test` compiles and runs the tests, and `package` builds the final jar afterward. This order ensures tests cannot run without compiled classes and prevents packaging a jar after failing tests. `mvn -B test` stops right after the `test` phase without building the jar, whereas `mvn -B package` runs `compile`, `test`, and then `package`.

Surefire is the Maven plugin that discovers and executes tests during the `test` phase. Pinning version `3.5.2` in `pom.xml` ensures every machine uses a modern plugin that supports JUnit 5, rather than falling back to an older default. Setting `maven.compiler.release` to `21` targets JDK 21 bytecode, and because Maven Central is already configured in Maven's super POM, `pom.xml` does not need to declare it again.

### Gradle is a task graph

Gradle uses `build.gradle`, where `plugins { id "java" }` applies the Java plugin and adds tasks such as `compileJava`, `test`, and `jar`. Each task is a unit of work, and Gradle organizes them into a task graph that defines which tasks must run before others. Running `gradle test` executes `test` along with all prerequisite tasks, while any standalone task not connected to that graph will not run automatically.

Unlike Maven, Gradle does not assume Maven Central by default, so `repositories { mavenCentral() }` is required to resolve dependencies from Central. `testImplementation` places `junit-jupiter` `5.11.4` on the test classpath, and `test { useJUnitPlatform() }` tells Gradle's test task to use the JUnit Platform—without that line, Gradle's older test runner looks for JUnit 4 and skips JUnit 5 `@Test` methods.

Both tools support the same `src/main/java` and `src/test/java` layout. Maven executes fixed lifecycle phases in order, while Gradle executes its task graph and can skip tasks whose inputs have not changed, which often makes incremental builds faster.

| | Maven | Gradle |
| --- | --- | --- |
| What it is | `pom.xml` and a fixed lifecycle | `build.gradle` and a task graph |
| Syntax | `groupId`, Surefire, `mvn -B test` | `id "java"`, `mavenCentral()`, `test { useJUnitPlatform() }` |
| When you use it | `compile`, `test`, and `package` already have names | Tasks and edges come from the plugin, and JUnit 5 needs the platform |
| Speed or memory | The jar arrives in the cache once. The named phase runs | The same cache, and a task can skip when inputs did not change |
| Common pitfall | Treating `mvn -B test` as building the jar. It stops at test | Forgetting `useJUnitPlatform`, so Jupiter tests never appear |

Which one should you pick? For a first library, pick Maven, because `compile`, `test`, and `package` already have names and Central is in the super POM. Pick Gradle when you want to write the task graph and `useJUnitPlatform()` yourself.

## Example

Here `pom.xml` declares the project coordinates, the `junit-jupiter` `5.11.4` test dependency, and Surefire `3.5.2` to run the test phase.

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

The equivalent `build.gradle` applies the Java plugin, adds `mavenCentral()`, and configures the JUnit Platform so Gradle discovers JUnit 5 tests.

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

Running `mvn -B test` executes Maven's lifecycle through the `test` phase, while `gradle test` runs Gradle's `test` task and its prerequisite tasks.

```sh
mvn -B test
```

```sh
gradle test
```

A successful run ends with a status line like:

```output
BUILD SUCCESS
```

Maven prints `BUILD SUCCESS` when the lifecycle reaches `test` with no failures, while Gradle prints `BUILD SUCCESSFUL`. Building the application jar requires running `package` in Maven (or `jar`/`build` in Gradle), because `mvn -B test` stops right after running tests.

Try it yourself: if you remove `<scope>test</scope>`, why can `junit-jupiter` end up inside the application jar, and if you remove `useJUnitPlatform()`, why does Gradle miss JUnit 5 `@Test` methods?

:::answer
Without `<scope>test</scope>`, `junit-jupiter` defaults to the compile classpath and gets bundled when packaging the application jar, whereas `test` scope restricts it to test compilation and execution. In Gradle, `useJUnitPlatform()` wires the JUnit Platform into the `test` task; without it, Gradle's older runner looks for JUnit 4 tests and skips JUnit 5 `@Test` methods even though the jar is on the classpath.
:::

## Common mistakes

- Copying jars manually into a project folder so new machines or teammates are missing dependencies.
- Sharing dependency versions informally instead of pinning them in the committed `pom.xml` or `build.gradle`.
- Expecting `mvn -B test` to build the application jar; it stops at the `test` phase before `package`.
- Omitting `mavenCentral()` in Gradle, preventing dependencies from resolving.
- Omitting `useJUnitPlatform()` in Gradle, causing JUnit 5 tests to be skipped silently.

## Summary

- **Committed build config.** Both Maven and Gradle read a committed build file to download dependencies, compile sources, and run tests consistently.
- **Coordinates and scope.** `com.example:desk:1.0` specifies `groupId`, `artifactId`, and `version`, while `<scope>test</scope>` keeps test libraries out of the application jar.
- **Maven lifecycle.** `pom.xml` pins Surefire `3.5.2`, and `mvn -B test` runs through `test` without continuing to `package`.
- **Gradle task graph.** `build.gradle` applies the `java` plugin and `mavenCentral()`, and `test { useJUnitPlatform() }` enables JUnit 5 discovery.
- **Caching and incremental builds.** Both tools cache downloaded jars locally, and Gradle can skip tasks whose inputs have not changed.

The next chapter is JUnit and Mockito, where `@Test` checks a result and a mock remembers `send` without sending mail.

## Practice

1. In `com.example`, `desk`, and `1.0`, which part is the `artifactId`, and what does `<scope>test</scope>` prevent `junit-jupiter` from doing?

:::answer
`desk` is the `artifactId` (`com.example` is the `groupId` and `1.0` is the `version`, written together as `com.example:desk:1.0`). Setting `<scope>test</scope>` keeps `junit-jupiter` on the test classpath and out of the packaged application jar, while pinning the version ensures every machine downloads the exact same release.
:::

2. Why does `mvn -B test` not run `package`, and why does Gradle require `useJUnitPlatform()`?

:::answer
`mvn -B test` executes Maven's lifecycle through the `test` phase and stops before `package` (the `-B` flag simply enables non-interactive batch mode). In Gradle, `useJUnitPlatform()` configures the `test` task to use the JUnit Platform so it discovers and runs JUnit 5 `@Test` methods instead of falling back to the older JUnit 4 runner.
:::

## Interview Q&A

:::qa
What does a build tool do with the build file you commit?
---
A build tool reads `pom.xml` or `build.gradle`, downloads the declared dependencies from their coordinates into a local cache, compiles `src/main/java`, and runs tests in `src/test/java`. Committing the build file instead of jars ensures every developer and CI machine resolves the exact same dependency versions automatically.
:::

:::qa
Why does mvn -B test not create a jar?
---
In Maven's standard lifecycle, `compile` runs first, then `test`, and then `package`. Running `mvn -B test` stops right after the `test` phase, whereas `mvn -B package` continues on to build the jar (after running tests). The `-B` flag enables batch mode for non-interactive runs, and Surefire `3.5.2` executes the tests during the `test` phase.
:::

:::qa
Why do you need both mavenCentral() and useJUnitPlatform() in Gradle?
---
Unlike Maven, Gradle does not configure Maven Central by default, so `repositories { mavenCentral() }` is required to download dependencies from Central. `test { useJUnitPlatform() }` tells Gradle's `test` task to run tests with the JUnit Platform; without it, the older test runner looks for JUnit 4 and skips JUnit 5 `@Test` methods.
:::

:::qa
What is the difference between test scope and a skipped task in Gradle?
---
In Maven (`<scope>test</scope>`) and Gradle (`testImplementation`), test scope restricts a library to the test classpath so it is excluded from the application jar. A skipped task in Gradle is an incremental-build optimization: if a task's inputs have not changed since the last run, Gradle skips re-executing it without changing the build result.
:::
