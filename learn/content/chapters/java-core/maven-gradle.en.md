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

`javac` on one file is enough for that file. The moment a second library arrives, the jar path, the version, and the test command have to be written by hand on every machine. A build tool reads a file you commit, downloads the library, compiles the code, and can run tests. You do not paste jars by hand. Where you'll see this in a real job: a new laptop arrives without the old jar folder, and the committed `pom.xml` or `build.gradle` fetches the same library from the same coordinate.

## Definition

A build tool reads a file you commit. The English term is build tool. That file says which library you need, which version it is, and which plugin runs the tests. The file is the build, not a line a program prints. The tool downloads the library from a store, compiles `src/main/java`, and can run tests in the test phase. Tiny example: `com.example`, `desk`, and `1.0` are one coordinate, and `mvn -B test` runs that project's lifecycle through the tests.

## How it works

### A coordinate is three names

A library address has three parts. `groupId` is the owner name, such as `com.example`. `artifactId` is the library name, such as `desk`. `version` is which edition, such as `1.0`. People also write them as one line, `com.example:desk:1.0`. The version lives in the file so the next run knows which edition it was. A version that stays in a chat and never enters the file lets the next machine pick a different edition.

The test library has its own coordinate. `org.junit.jupiter:junit-jupiter:5.11.4` is the JUnit 5 bundle. A `scope` of `test` means the jar is on the test classpath and is not packed into the application jar. Production code can run without this jar. Test code does not compile without it. The scope is written in the file so the tool makes that choice the same way on every machine.

A jar pasted by hand has no version in the commit, and the next laptop arrives without that file. The tool keeps the jar in a cache, and the next run uses that copy until the version changes.

### The Maven lifecycle has fixed names

Maven's file is `pom.xml`. `modelVersion` is `4.0.0`. Convention over configuration means a normal project does not invent its folders. Code lives in `src/main/java`. Tests live in `src/test/java`. `mvn -B test` is the same step on every such project. `-B` is batch mode. Maven does not ask questions and does not send color control characters into the log. The lifecycle is the same one `mvn test` uses.

The phases have an order. `compile` compiles the main code. `test` compiles the tests and runs them. `package` builds the jar after that. The order exists because a test cannot run without compiled classes, and a jar after a failed test should not be the one you ship. `mvn -B test` runs the lifecycle through `test` and stops. It does not `package`. `mvn -B package` also runs the tests, because `package` comes after `test`.

Surefire is the plugin that finds and runs tests during the test phase. This pom pins version `3.5.2`. The pin exists because an old Maven default plugin can skip JUnit 5. The pin fetches the same plugin on every machine. `maven.compiler.release` set to `21` gives the compiler the JDK 21 release, so the class files match this course. Maven Central is already in the super POM, so this `pom.xml` does not repeat the repository.

### Gradle is a task graph

Gradle's file is `build.gradle`. `plugins { id "java" }` applies the Java plugin. The plugin adds the `compileJava`, `test`, and `jar` tasks. A task is one piece of work. The task graph is the set of tasks and the edges that say which task runs first. `gradle test` runs the test task, and also the tasks that must happen before test. A task that no edge reaches does not run. Writing a task does not by itself connect it to the graph.

`repositories { mavenCentral() }` tells Gradle about that public store. Gradle does not assume Central the way Maven does. Without this block the dependency does not resolve. `testImplementation` puts `junit-jupiter` `5.11.4` on the test classpath. `test { useJUnitPlatform() }` gives the test task the JUnit Platform. Without that line, Gradle's older test worker looks for JUnit 4 and never sees Jupiter `@Test` methods. The line exists because a library on the classpath is not enough. The runner has to be told about the platform.

Both can use `src/main/java` and `src/test/java`. Maven runs fixed phase names. Gradle runs the graph the plugin connected, and it can skip a task whose inputs did not change. That is a speed difference. Maven runs the phase whose name you give.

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
