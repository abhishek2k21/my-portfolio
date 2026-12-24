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

`pom.xml` holds the coordinate, the test dependency, and Surefire. `junit-jupiter` `5.11.4` is on the test scope. Surefire `3.5.2` runs the test phase.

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

`build.gradle` holds the Java plugin, Central, and the JUnit Platform. The `test` block can skip Jupiter without the platform.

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

`mvn -B test` runs the lifecycle through test. `gradle test` runs the test task and the tasks that come before it.

```sh
mvn -B test
```

```sh
gradle test
```

The line below is a sample.

```output
BUILD SUCCESS
```

`BUILD SUCCESS` is Maven's line when the lifecycle reaches test without a failure. Gradle writes its own line, `BUILD SUCCESSFUL`. Both mean the command did not report a failure. The jar appears when you go on to `package`. `mvn -B test` stops before that phase.

Try it yourself. If you remove the `test` scope, why can `junit-jupiter` land in the application jar, and if you remove `useJUnitPlatform()`, why does Gradle miss Jupiter `@Test` methods?

:::answer
Without the `test` scope the dependency lands on the compile classpath, and package can keep it in the application jar. The `test` scope stops it at the tests. `useJUnitPlatform()` gives Gradle's test task the JUnit Platform. Without that line the older worker looks for JUnit 4 and the Jupiter methods are missed. A library on the classpath does not change the runner by itself.
:::

## Common mistakes

- Pasting a jar into the folder by hand, then finding the next machine does not have that file.
- Keeping the version in a chat and not in the committed `pom.xml`.
- Treating `mvn -B test` as building the jar. It stops the lifecycle at test.
- Forgetting `mavenCentral()` in Gradle, so the dependency does not resolve.
- Forgetting `useJUnitPlatform()`, so the JUnit 5 tests stop showing up.

## Summary

- **Build file.** The tool reads a committed file, downloads the library, compiles, and can run tests.
- **Coordinate.** `groupId`, `artifactId`, and `version` are `com.example`, `desk`, and `1.0`. The test jar's scope is `test`.
- **Maven.** `pom.xml` pins Surefire `3.5.2`, and `mvn -B test` stops at test, before `package`.
- **Gradle.** `build.gradle` applies the Java plugin and `mavenCentral()`, and `test { useJUnitPlatform() }` makes Jupiter visible.
- **Cache.** Both tools fetch a jar once. Gradle can skip a task when inputs did not change. That is not a promise of a different result.

The next chapter is JUnit and Mockito, where `@Test` checks a result and a mock remembers `send` without sending mail.

## Practice

1. Which part of `com.example`, `desk`, and `1.0` is the `artifactId`, and what does a `test` scope stop `junit-jupiter` from doing?

:::answer
`desk` is the artifactId. `com.example` is the groupId and `1.0` is the version. On one line that is `com.example:desk:1.0`. A `test` scope keeps `junit-jupiter` on the test classpath and out of the application jar. The version is in the file so the next machine does not fetch a different edition.
:::

2. Why does `mvn -B test` not run `package`, and why does Gradle need `useJUnitPlatform()`?

:::answer
`mvn -B test` takes the lifecycle through the test phase and stops. `package` comes after that, so the jar is not built by this command. `-B` is batch mode, and it does not change the lifecycle. `useJUnitPlatform()` gives the test task the JUnit Platform. Without it Gradle does not see Jupiter `@Test` methods, even when the dependency is written.
:::

## Interview Q&A

:::qa
What does a build tool do with the file you commit?
---
A build tool reads pom.xml or build.gradle, downloads the library from the coordinate, compiles src/main/java, and can run tests. You do not paste jars by hand, because the next machine does not have that file. The version stays in the file, not in a chat. The cache downloads once and uses that copy until the version changes.
:::

:::qa
Why does mvn -B test not build the package?
---
In Maven's lifecycle, compile comes first, then test, then package. mvn -B test runs through the test phase and stops. package builds the jar after that. mvn -B package also runs the tests, because package comes after test. -B is batch mode, so Maven does not ask questions. Surefire 3.5.2 runs the tests during the test phase.
:::

:::qa
Why do you write mavenCentral and useJUnitPlatform in Gradle?
---
Gradle accepts Central only when repositories contains mavenCentral. Without that block junit-jupiter does not resolve. test { useJUnitPlatform() } gives the test task the JUnit Platform. Without that line the older worker looks for JUnit 4 and misses Jupiter Test methods. The Java plugin connects compileJava, test, and jar in the graph.
:::

:::qa
What is the difference between test scope and a skipped task?
---
In Maven, scope test keeps the jar on the test classpath and out of the application jar. In Gradle, testImplementation is that same test classpath. Gradle can skip a task whose inputs did not change. That is a speed difference, not a promise of a different result. Maven runs the phase whose name you give. Both tools commit the build file, not every jar.
:::
