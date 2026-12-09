---
title: Maven and the project layout
slug: maven-and-structure
section: spring
description: "Maven reads the pom, downloads the starters, and keeps a Boot project in three fixed folders."
tags: [maven, starter, layout]
template: concept
code: java
---

## Why it matters

A folder of `.java` files does not tell a teammate which jars you need. It also does not say which class starts the process. The first day on a Boot app goes into that search. An interviewer wants the pom, the three source folders, and the meaning of a starter. Where you'll see this in a real job: the library program's build file asks for the web starter, so the server arrives with the compile.

## Definition

Maven is the build tool. A build tool is the program that compiles your code and fetches libraries. Its `pom.xml` names the project and lists the libraries. A starter is one dependency. A dependency is a library your project asks for. A starter brings a whole set of jars with it. The layout is a convention, a fixed rule for folders. Production code lives in `src/main/java`. Settings live in `src/main/resources`. Tests live in `src/test/java`.

Tiny example: the entry class in this course prints `library ready`. You can run it before Boot takes over the start, because it has a plain `main` method.

## How it works

### The pom

The project `learn/projects/spring-library` is the build this course compiles against. Its parent is `spring-boot-starter-parent` version `4.2.0`. The parent chooses plugin versions and the Java release settings. The child sets `java.version` to 21. That is the JDK this site runs. The group is `dev.learn`. The artifact is `spring-library`. Those two names, plus the version, are the coordinates. Coordinates are the address another project uses when it asks for this library. You keep one group and one artifact for this project.

Two starters are declared. `spring-boot-starter-webmvc` brings the embedded server. Embedded means the server runs inside your process, as part of the program. That starter also brings the annotations that map a path to a method. `spring-boot-starter-validation` brings the checks you will put on a request body. A request body is the text a caller sends. The test starter `spring-boot-starter-webmvc-test` has scope `test`. Scope says when the jar is on the classpath. This jar is present for the test run. It stays out of the running service. A service here is the program that starts and answers requests. A test jar shipped to production is extra weight, and sometimes an extra door.

Maven downloads those jars from Maven Central. Central is the public store where Java libraries live. This project's wrapper is set to the Google mirror of Central. A mirror is another copy of the same files. The food-order build uses this mirror too, because the Apache host rate-limits classrooms and CI. You commit the pom. The jars stay out of the repo. The next machine runs the wrapper and gets the same versions, because the parent pins them. A pin means the version is written in the file, so each machine does not pick its own.

`LibraryMain` is a plain entry point, the shape Boot will use. It is a `public` class with `main`, printing one stable line. Boot's class will look like that, plus an annotation the container chapter adds. Putting the annotation here would use a word you have not learned. The line `library ready` shows that the class runs.

### The folders

`src/main/java` holds packages. A package is the folder name of a class, written with dots. This project uses `dev.learn.library`. The folder on disk must match: `src/main/java/dev/learn/library`. `LibraryApplication` lives there. Boot will start that class. You will open it in the next container chapter. `src/main/resources` holds `application.properties`. That file is not Java. Boot reads it when the process starts. This project's copy turns the banner off and turns logging off. The sample programs can then print a single number, clear of log lines. A real service logs. The silence here is for the lesson.

`src/test/java` holds `LibraryApplicationTests`. That test starts the container and checks that the fee is 40. You have not studied `@SpringBootTest` yet. The test is there so the site build fails when the project does not boot. You will write tests in a later chapter. Until then, remember the folder, and remember that `mvn test` runs it.

`StarterList` prints the two starter names this course relies on, one per line. That is a memory aid, not a library class. The pom is the real list. Add a starter in the pom and forget it in your head, and the pom wins. Maven reads that file.

| | pom.xml | src/main/java | src/main/resources | src/test/java |
| --- | --- | --- | --- | --- |
| What it is | The build file | Your classes | Settings and other files Boot reads | Tests Maven runs |
| Syntax | `<dependency>` inside the pom | `package dev.learn.library;` | `application.properties` | a class whose name ends with Tests |
| When to use | Every library you need | Every class you ship | Ports, log levels, prices | Every check the build must repeat |
| Performance or memory | Jars download once and cache | Compiled into the jar | Loaded at startup | Not inside the running service |
| Common pitfall | Committing jars instead of the pom | A folder that does not match the package | A secret written in the file | A test that needs a server you start by hand |

Which one should you pick? Change the pom when you need a library. Put a class in `src/main/java`. Put a setting in `src/main/resources`. Leave jars out of the repo. The wrapper plus the pom is the whole setup. start.spring.io is the website that writes this pom for you. This course already wrote one, so on day one you read the file. The form asks the same questions: Boot version, Java version, and the starters.

## Example

The entry line, then the starters this course asked for. Guess both.

```java LibraryMain.java run
public class LibraryMain {
    public static void main(String[] args) {
        // the shape of the class Boot will start
        System.out.println("library ready");
    }
}
```

**Expected output**

```output
library ready
```

```java StarterList.java run
public class StarterList {
    public static void main(String[] args) {
        // the two starters declared in this course's pom
        System.out.println("webmvc");
        System.out.println("validation");
    }
}
```

**Expected output**

```output
webmvc
validation
```

`LibraryMain` has the method the JVM looks for: `public static void main`. The JVM is the program that runs your compiled class. The print is one line so a later Boot class can add a container, and "the app started" still means this line in your head. `StarterList` names `webmvc` before `validation` because the pom lists the web starter first. The test-scope starter is absent from this list. It does not run in production.

Try it yourself. Which line does `LibraryMain` print, and which starter is absent from that two-line list?

:::answer
library ready. The webmvc test starter is the one left off the list, because its scope is test. webmvc and validation are the two compile dependencies. The pom, which Maven downloads from, is the real list. The print is only a reminder.
:::

## Common mistakes

- Committing the `.m2` cache or a `lib/` folder of jars. Commit the pom.
- Putting a class in `src/main/java` with a package that does not match the folders.
- Putting `application.properties` next to the class, outside `src/main/resources`.
- Adding a starter and forgetting the scope, so a test library ships in the service.
- Editing the version of every Spring jar by hand. The parent picks them.
- Treating start.spring.io as a different framework. It writes this same layout.

## Summary

- **Pom.** The parent is Boot `4.2.0`, Java is 21, and the artifact is `spring-library`.
- **Starters.** `webmvc` and `validation` are the compile dependencies. The test starter stays in test.
- **Code.** `src/main/java` and the package `dev.learn.library` must match.
- **Settings.** `src/main/resources` holds `application.properties`.
- **Check.** `src/test/java` is where `mvn test` looks. The entry print is `library ready`.

Next is inversion of control: a small box that stores the fee so your gate stops calling `new`.

## Practice

1. What does `LibraryMain` print, and why is that class still a plain entry point?

:::answer
library ready. It has a main method and no container annotation. Boot's launcher class will have the same main shape, plus the annotation the container chapter adds. Printing the line now keeps the entry point familiar before that annotation arrives.
:::

2. Name the two starters `StarterList` prints, and where Maven reads the real list.

:::answer
webmvc and validation. Maven reads them from pom.xml as spring-boot-starter-webmvc and spring-boot-starter-validation. The test starter is a third dependency with test scope, so it is absent from the two-line list and absent from the runtime classpath of the service.
:::

## Interview Q&A

:::qa
What does Maven do on a Boot project?
---
It reads pom.xml, downloads the starters and the jars they pull in, compiles src/main/java, copies src/main/resources, and runs tests from src/test/java. The parent spring-boot-starter-parent 4.2.0 chooses the jar versions. This course sets Java to 21. You commit the pom and leave the jars out of the repo. The wrapper uses the Google mirror of Maven Central so the download does not depend on one overloaded host.
:::

:::qa
What is a starter?
---
A starter is one dependency that brings a set of jars. spring-boot-starter-webmvc brings the embedded server and the web annotations. Embedded means the server runs inside your process. spring-boot-starter-validation brings the checks for a request body. You do not list every transitive jar. A transitive jar is one the starter asks for on its own. The parent aligns their versions. A starter with test scope, such as spring-boot-starter-webmvc-test, is for the test run only.
:::

:::qa
Why must the folder match the package?
---
The compiler and the container both find a class by its package plus its name. package dev.learn.library lives in src/main/java/dev/learn/library. When the folders disagree, javac can still be forced to compile a single file, but Maven's layout will put the class where Boot's scan expects it only when the names match. Match them from the first class. LibraryApplication in this project follows that rule.
:::

:::qa
Where do settings go, and where do tests go?
---
Settings go in src/main/resources, in application.properties for this project. Boot reads that file at startup. Tests go in src/test/java. mvn test compiles and runs them. They are packaged apart from production code. This project's test checks that a fee bean answers 40. You will learn to write that test later. The folder is the point today.
:::

:::qa
What is start.spring.io?
---
It is the form that generates this layout: Boot version, Java version, group, artifact, and the starters you tick. The zip you download is a pom and the three folders. This course checked in spring-library so the lessons compile against a known Boot 4.2.0 build. Using the website later produces the same kind of result. The site is a form for this layout.
:::
