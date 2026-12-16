---
title: "Maven and Gradle"
slug: maven-gradle
section: java-core
description: "A build tool reads a file you commit, downloads libraries, compiles, and can run tests."
tags: ["maven", "gradle", "build"]
code: java
template: concept
---

## Why it matters

`javac` on one file is enough for that file. The moment a second library arrives, the jar path, the version, and the test command have to be written by hand on every machine. A build tool reads a file you commit, downloads libraries, compiles, and can run tests. You do not paste jars by hand. Where you'll see this in a real job: a new laptop arrives without the old jar folder, and the committed `pom.xml` or `build.gradle` fetches the same library from the same coordinate.

## Definition

A build tool reads a file you commit. The English term is build tool. That file says which library you need. The tool downloads the library, compiles the code, and can run tests. You do not copy a jar into the project folder by hand, because the next machine does not have that file.

Tiny example: the three parts of one coordinate are named `com.example`, `desk`, and `1.0`. The first program prints those three lines. That is not Maven running. It only shows the three names apart.

## How it works

### A coordinate is three names

A library address has three parts. `groupId` is the owner name, such as `com.example`. `artifactId` is the library name, such as `desk`. `version` is which edition, such as `1.0`. People also write them as one line, `com.example:desk:1.0`. The program prints three lines so each part is visible on its own. The version lives in the file so the next run knows which edition it was. A version that stays in a chat and never enters the file lets the next machine pick a different edition.

A jar pasted by hand has no version in the commit. The folder holds a file whose name can be wrong. The next laptop arrives without that file. The tool does the download because the coordinate stays in the committed file and the jar lands in a cache on the machine. A cache means one download, and the next run uses that copy until the version changes.

### The Maven lifecycle has fixed names

Maven's file is `pom.xml`. Convention over configuration means a normal project does not invent its folders. Code lives in `src/main/java`. Tests live in `src/test/java`. `mvn test` is the same step on every such project. The reason is that a new person can compile and test without reading a long script.

The lifecycle is an ordered list of phases. `compile` compiles the main code. `test` compiles the tests and runs them. `package` builds the jar after that. The order exists because a test cannot run without compiled classes, and a jar after a failed test should not be the one you ship. `mvn test` runs the lifecycle through `test` and stops. It does not `package`. `mvn package` also runs the tests, because `package` comes after `test`.

The three lines below are an example file. They are not a build this page runs. The page does not send them to `mvn`.

```text
<groupId>com.example</groupId>
<artifactId>desk</artifactId>
<version>1.0</version>
```

The second program prints `compile`, `test`, and `ok`. `ok` is not a Maven phase name. It is this page's word for the order finishing. The real phase after `test` is `package`. The program does not call Maven, so the long log is not here.

### Gradle is a task graph

Gradle's file is `build.gradle`. A plugin brings tasks. The Java plugin adds the compile and test tasks. A task is one piece of work. The task graph is the set of tasks plus the edges that say which task must run first. `gradle test` runs the test task, and also the tasks that must happen before test. A task with no edge reaching it does not run. The reason is that writing a task does not put it on the graph. You write the edge, or a plugin writes the edge.

Gradle can use `src/main/java` too, once the Java plugin is applied. The folder idea can be shared. The difference is the file and the choice. Maven runs fixed phase names. Gradle runs the graph you or a plugin connected. Gradle can skip a task whose inputs did not change. That is a speed difference, not a promise of a different result. Maven runs the phase you named.

In both tools you commit the build file, not every jar. The tool fetches the jar from a store. A store is a place of versioned files. Maven Central is that kind of public store. This page runs neither Maven nor Gradle. Both programs are plain Java, so JDK 21 alone can compile them.

| | Maven | Gradle |
| --- | --- | --- |
| What it is | `pom.xml` and a fixed lifecycle | `build.gradle` and a task graph |
| Syntax | `groupId`, `artifactId`, `version`, `mvn test` | `plugins`, `tasks`, `gradle test` |
| When to use | `compile`, `test`, and `package` should already have names | You need to write the tasks and the edges |
| Performance or memory | The jar arrives in a cache once | The same cache, and a task can skip when inputs did not change |
| Common pitfall | Thinking `mvn test` builds the jar. It stops at test | Writing a task and never connecting it to the graph |

Which one should you pick? For a first library, pick Maven, because convention over configuration already names `compile`, `test`, and `package`. Pick Gradle when you need to write the task graph yourself.

## Example

The three parts of the coordinate need their own lines. Guess before the output: what is the second line?

```java Coordinate.java run
public class Coordinate {
    public static void main(String[] args) {
        // group, artifact, and version on three lines
        System.out.println("com.example");
        System.out.println("desk");
        System.out.println("1.0");
    }
}
```

**Expected output**

```output
com.example
desk
1.0
```

The first line is the `groupId`, `com.example`. The second line is the `artifactId`, `desk`. The third line is the `version`, `1.0`. Together that is `com.example:desk:1.0`. The program leaves out the colon so each part has its own line. This is not a download. No jar arrived in this run.

The second program shows the lifecycle order. Guess before the output: is the third line `package` or `ok`?

```java Lifecycle.java run
public class Lifecycle {
    public static void main(String[] args) {
        // compile, then test, then ok when that order finishes
        System.out.println("compile");
        System.out.println("test");
        System.out.println("ok");
    }
}
```

**Expected output**

```output
compile
test
ok
```

The first line is `compile`. The second is `test`. The third is `ok`. `ok` is not a phase name. It means the order finished. In Maven the phase after `test` is `package`. `mvn test` does not reach that phase. This program does not call `mvn`, so Maven's long log is not here.

Try it yourself. If the version is `2.0`, what is the third line, and which real lifecycle phase comes after `test`?

:::answer
The third line is `2.0`, because version is the third part of the coordinate. The real phase after `test` is `package`. The program prints `ok`, not `package`, because this page does not run Maven. `mvn test` stops before package. `mvn package` runs the tests and then builds the jar.
:::

## Common mistakes

- Pasting a jar into the folder by hand, then finding the next machine does not have that file.
- Keeping the version in a chat and never writing it in the committed `pom.xml`.
- Thinking `mvn test` builds the jar. It stops the lifecycle at test.
- Writing a Gradle task and never connecting it to the graph, so it never runs.
- Treating the `pom` snippet on this page as a build that ran here. It is an example file.

## Summary

- **Build file.** The tool reads a committed file, downloads a library, compiles, and can run a test.
- **Coordinate.** `groupId`, `artifactId`, and `version` are three lines: `com.example`, `desk`, and `1.0`.
- **Maven.** `pom.xml` follows a convention, and the lifecycle is `compile`, then `test`, then `package`.
- **Gradle.** `build.gradle` gets tasks from plugins, and `gradle test` runs the task graph.
- **No mvn here.** Both programs are plain Java, and the `pom` snippet is an example file, not a build that ran.

The next chapter is JUnit and Mockito, where a small check says fail when the result is wrong.

## Practice

1. In `com.example`, `desk`, and `1.0`, which line is the `artifactId`, and how do people write all three on one line?

:::answer
The second line, `desk`, is the artifactId. The first is the groupId and the third is the version. On one line that is `com.example:desk:1.0`. The program uses three lines so each part is visible alone. Those same three names sit in `pom.xml`, and that snippet does not run on this page.
:::

2. Why does `mvn test` not run `package`, and why is the program's third line `ok` instead of `package`?

:::answer
`mvn test` takes the lifecycle through the test phase and stops. `package` comes after that, so the jar is not built by that command. The program prints `ok` because this page does not run Maven. `ok` means the order finished. The real next phase is `package`, and `mvn package` builds the jar after the tests.
:::

## Interview Q&A

:::qa
What does a build tool do that javac on one file does not?
---
javac on one file compiles that file. A build tool reads a file you commit, downloads the library named there, compiles, and can run tests. You do not paste a jar by hand, because the next machine does not have that file. The version stays with the coordinate in the file, so the next run can fetch the same edition.
:::

:::qa
What are the three parts of a Maven coordinate?
---
groupId is the owner name, such as com.example. artifactId is the library name, such as desk. version is the edition, such as 1.0. On one line that is com.example:desk:1.0. The program prints them on three lines so each part shows. Those three names are what you write in pom.xml, and that file is the one you commit.
:::

:::qa
Why does compile come before test in the Maven lifecycle?
---
A test cannot run without compiled classes, so compile comes first. test then runs the test code. package builds the jar after test, so a failed test does not become the jar you ship. mvn test stops at test and does not package. mvn package also runs the tests, because package comes after that phase.
:::

:::qa
How is a Gradle task graph different from the Maven lifecycle?
---
Maven runs fixed phase names: compile, then test, then package. Gradle runs a graph of tasks and edges. gradle test runs the test task and the tasks that must happen before it. A task with no edge reaching it does not run. A plugin often writes those edges. Writing a task alone does not put it on the graph.
:::
