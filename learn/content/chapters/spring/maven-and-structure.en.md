---
title: Maven and the project layout
slug: maven-and-structure
section: spring
description: Maven reads a pom and downloads the starters. A Boot project keeps code under src/main/java, settings under src/main/resources, and tests under src/test/java.
tags: [maven, starter, layout]
template: concept
code: java
---

## Why it matters

A folder of `.java` files does not tell a teammate which jars you need or which class starts the process. The first day on a Boot app is lost if you look for the server jar by hand. Interviewers want the pom, the three source folders, and what a starter is. Where you'll see this in a real job: a library service whose build file asks for the web starter, so the server arrives with the compile instead of as a zip you install.

## Definition

Maven is the build tool. Its `pom.xml` names the project and the libraries. A starter is one dependency that pulls in a set of jars. The layout is a convention: production code in `src/main/java`, settings in `src/main/resources`, tests in `src/test/java`.

Think of a hostel admission form. The form lists the course you joined. The office then issues the books. You do not walk to each publisher. The pom is the form. Maven is the office. `src/main/java` is your desk, where the code you wrote sits.

Tiny example: the entry class in this course prints `library ready` when you run it before Boot takes over the start.

## How it works

### The pom

The project `learn/projects/spring-library` is the build this course compiles against. Its parent is `spring-boot-starter-parent` version `4.2.0`. The parent chooses plugin versions and Java release settings. The child sets `java.version` to 21, which is the JDK this site runs. The group is `dev.learn` and the artifact is `spring-library`. Those two names plus the version are the coordinates. Another project can depend on them later. You do not invent a second naming scheme.

Two starters are declared. `spring-boot-starter-webmvc` brings the embedded server and the annotations that map a path to a method. `spring-boot-starter-validation` brings the checks you will put on a request body. A test starter, `spring-boot-starter-webmvc-test`, is marked `test` scope so it is on the test classpath and not inside the running service. Scope matters. A test jar shipped to production is weight and sometimes a hole.

Maven downloads those jars from Maven Central. This project's wrapper is configured to use the Google mirror of Central, the same mirror the food-order build uses, because the Apache host rate-limits classrooms and CI. You do not commit the jars. You commit the pom. The next machine runs the wrapper and gets the same versions, because the parent pins them.

`LibraryMain` is not a Boot application. It is the shape of an entry point: a `public` class with `main`, printing one stable line. Boot's class will look like that, plus an annotation the container chapter adds. Putting the annotation here would use a word you have not learned. The line `library ready` is the proof the class runs.

### The folders

`src/main/java` holds packages. This project uses `dev.learn.library`. The folder must match the package. `LibraryApplication` lives there and is the class Boot will start. You will open it in the next container chapter. `src/main/resources` holds `application.properties`. That file is not Java. Boot reads it when the process starts. This project's copy turns the banner off and turns logging off so the sample programs can print a single number. A real service would log. The silence here is for the lesson, not for production.

`src/test/java` holds `LibraryApplicationTests`. It starts the container and asserts the fee is 40. You have not studied `@SpringBootTest` yet. The test exists so the site build can fail if the project does not boot. You will write tests in a later chapter. Until then, know the folder and know that `mvn test` runs it.

`StarterList` prints the two starter names this course relies on, one per line. That is a memory aid, not a library class. The pom is the real list. If you add a starter in the pom and forget it in your head, the pom wins.

| | pom.xml | src/main/java | src/main/resources | src/test/java |
| --- | --- | --- | --- | --- |
| What it is | The build file | Your classes | Settings and other files Boot reads | Tests Maven runs |
| Syntax | `<dependency>` inside the pom | `package dev.learn.library;` | `application.properties` | a class whose name ends with Tests |
| When to use | Every library you need | Every class you ship | Ports, log levels, prices | Every check the build must repeat |
| Performance or memory | Jars download once and cache | Compiled into the jar | Loaded at startup | Not inside the running service |
| Common pitfall | Committing jars instead of the pom | A folder that does not match the package | A secret written in the file | A test that needs a server you start by hand |

Which one should you pick? Change the pom when you need a library. Put a class in `src/main/java`. Put a setting in `src/main/resources`. Do not paste a jar into the repo. The wrapper plus the pom is the whole setup. start.spring.io is the website that writes this pom for you. This course already wrote one, so you can read it instead of clicking through the form on day one. The form asks the same questions: Boot version, Java version, and the starters.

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

`LibraryMain` has the method the JVM looks for: `public static void main`. The print is one line so a later Boot class can add a container without changing what "the app started" means in your head. `StarterList` names `webmvc` before `validation` because the pom lists the web starter first. The test scope starter is not in the list. It does not run in production.

Try it yourself. Which line does `LibraryMain` print, and which starter is not part of that two-line list?

:::answer
library ready. The webmvc test starter is the one left off the list, because its scope is test. webmvc and validation are the two compile dependencies. The pom, not the print, is what Maven downloads.
:::

## Common mistakes

- Committing the `.m2` cache or a `lib/` folder of jars. Commit the pom.
- Putting a class in `src/main/java` with a package that does not match the folders.
- Putting `application.properties` next to the class instead of in `src/main/resources`.
- Adding a starter and forgetting the scope, so a test library ships in the service.
- Editing versions of every Spring jar by hand. The parent picks them.
- Treating start.spring.io as a different framework. It writes this same layout.

## Summary

- **Pom.** Parent Boot `4.2.0`, Java 21, artifact `spring-library`.
- **Starters.** `webmvc` and `validation` are the compile dependencies. The test starter stays in test.
- **Code.** `src/main/java` and the package `dev.learn.library` must match.
- **Settings.** `src/main/resources` holds `application.properties`.
- **Check.** `src/test/java` is where `mvn test` looks. The entry print is `library ready`.

Next, inversion of control: a small box that stores the fee so your gate stops calling `new`.

## Practice

1. What does `LibraryMain` print, and why is that class not yet a Boot application?

:::answer
library ready. It has a main method and no container annotation. Boot's launcher class will have the same main shape, plus the annotation the container chapter adds. Printing the line now keeps the entry point familiar before that annotation arrives.
:::

2. Name the two starters `StarterList` prints, and where Maven reads the real list.

:::answer
webmvc and validation. Maven reads them from pom.xml as spring-boot-starter-webmvc and spring-boot-starter-validation. The test starter is a third dependency with test scope, so it is not in the two-line list and it is not on the runtime classpath of the service.
:::

## Interview Q&A

:::qa
What does Maven do on a Boot project?
---
It reads pom.xml, downloads the starters and the jars they pull in, compiles src/main/java, copies src/main/resources, and runs tests from src/test/java. The parent spring-boot-starter-parent 4.2.0 chooses the jar versions. This course sets Java to 21. You commit the pom, not the jars. The wrapper uses the Google mirror of Maven Central so the download does not depend on one overloaded host.
:::

:::qa
What is a starter?
---
A starter is one dependency that brings a set of jars. spring-boot-starter-webmvc brings the embedded server and the web annotations. spring-boot-starter-validation brings the checks for request bodies. You do not list every transitive jar. The parent aligns their versions. A starter with test scope, such as spring-boot-starter-webmvc-test, is for the test run only.
:::

:::qa
Why must the folder match the package?
---
The compiler and the container both find a class by its package plus its name. package dev.learn.library lives in src/main/java/dev/learn/library. If the folders disagree, javac can still be forced to compile a single file, but Maven's layout will not put the class where Boot's scan expects it. Match them from the first class. LibraryApplication in this project follows that rule.
:::

:::qa
Where do settings go, and where do tests go?
---
Settings go in src/main/resources, in application.properties for this project. Boot reads that file at startup. Tests go in src/test/java. mvn test compiles and runs them. They are not packaged into the service the same way production code is. This project's test checks that a fee bean answers 40. You will learn to write that test later. The folder is the point today.
:::

:::qa
What is start.spring.io?
---
It is the form that generates this layout: Boot version, Java version, group, artifact, and the starters you tick. The zip you download is a pom and the three folders. This course checked in spring-library so the lessons compile against a known Boot 4.2.0 build. Using the website later is the same result. It is not a second framework.
:::
