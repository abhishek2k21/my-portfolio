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

A plain folder of `.java` files does not tell a teammate which jars your code needs or which class starts the process, so the first day on an unfamiliar Boot app often goes into hunting for that setup. Interviewers ask about the `pom.xml`, the three source folders, and what a starter actually does. Where you'll see this in a real job: the library program's build file asks for the web starter, so the server arrives automatically when you compile.

## Definition

Think of `pom.xml` as a restaurant's supply manifest and the three source folders as labeled shelves—dry goods, spices, and quality checks—so any new cook finds everything in seconds. Maven is the build tool that compiles your code and fetches its libraries, using a `pom.xml` file to name the project and list its dependencies. A dependency is any library your project asks for, and a starter is a single curated dependency that brings an entire set of matching jars plus auto-configuration hooks. The project layout is a fixed folder convention: production code lives in `src/main/java`, settings live in `src/main/resources`, and tests live in `src/test/java`.

Tiny example: the entry class in this course prints `library ready`. You can run it before Boot takes over startup because it has a plain `main` method.

## How it works

### The pom

The project `learn/projects/spring-library` is the build this course compiles against, and its parent is `spring-boot-starter-parent` version `4.2.0`. The parent chooses plugin versions and Java release settings, while the child sets `java.version` to 21—the JDK this site runs. The group is `dev.learn` and the artifact is `spring-library`; together with the version, those names form the coordinates that another project uses to refer to this library, so you keep one group and one artifact per project.

Two starters are declared in that pom. `spring-boot-starter-webmvc` brings the embedded server—meaning the server runs inside your process as part of the program—along with the annotations that map a URL path to a method. `spring-boot-starter-validation` brings the checks you will put on a request body (the text a caller sends). A third dependency, `spring-boot-starter-webmvc-test`, has scope `test`, which controls when the jar sits on the classpath: it is present during test runs and stays out of the running service, because shipping a test jar to production adds extra weight and sometimes an extra security door.

```xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>4.2.0</version>
</parent>
<properties>
  <java.version>21</java.version>
</properties>
<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc-test</artifactId>
    <scope>test</scope>
  </dependency>
</dependencies>
```

Keep the version baseline clear: this `pom.xml` runs **Spring Boot 4.2.0** (`spring-boot-starter-webmvc`, `@WebMvcTest` in `org.springframework.boot.webmvc.test.autoconfigure`), while **Spring Boot 3.x** interviews use `spring-boot-starter-web` (`@WebMvcTest` in `org.springframework.boot.test.autoconfigure.web.servlet`). Both use `jakarta.*`. Starters also carry `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`, so Boot activates matching `@ConditionalOnClass` auto-configurations automatically—and you can inspect why a bean was or wasn't created by running with `--debug` to view the Conditions Evaluation Report.

Maven downloads these jars from Maven Central, the public store where Java libraries live. This project's wrapper points to the Google mirror of Central—a mirror is another copy of the same files—and the food-order build uses this mirror too because the Apache host rate-limits classrooms and CI. You commit the `pom.xml` and leave the jars out of the repo; when the next machine runs the wrapper, it gets the exact same versions because the parent pins them in the file rather than letting each machine pick its own.

`LibraryMain` is a plain entry point in the shape Boot will use: a `public` class with `main` that prints one stable line. Boot's class will look just like it, plus an annotation that the container chapter adds—putting that annotation here would use a word you have not learned yet, whereas printing `library ready` shows that the class runs.

### The folders

`src/main/java` holds packages, where a package is the folder name of a class written with dots. This project uses `dev.learn.library`, so the folder on disk must match at `src/main/java/dev/learn/library`, which is where `LibraryApplication` lives. Boot will start that class when you open it in the container chapter. Meanwhile, `src/main/resources` holds `application.properties`, which is not Java; Boot reads it at startup, and this project's copy turns off the banner and logging so sample programs can print a single clean number without log lines in the way (a real service logs, and the silence here is just for the lesson).

`src/test/java` holds `LibraryApplicationTests`, a test that starts the container and checks that the fee is 40. Even though you have not studied `@SpringBootTest` yet, the test sits there so the site build fails if the project stops booting. You will write tests in a later chapter; until then, remember the folder and remember that `mvn test` runs it.

`StarterList` prints the two starter names this course relies on, one per line, purely as a memory aid rather than a library class. The pom is the real list: if you add a starter in the pom and forget it in your head, the pom wins because Maven reads that file.

| | pom.xml | src/main/java | src/main/resources | src/test/java |
| --- | --- | --- | --- | --- |
| What it is | The build file | Your classes | Settings and other files Boot reads | Tests Maven runs |
| Syntax | `<dependency>` inside the pom | `package dev.learn.library;` | `application.properties` | a class whose name ends with Tests |
| When to use | Every library you need | Every class you ship | Ports, log levels, prices | Every check the build must repeat |
| Performance or memory | Jars download once and cache | Compiled into the jar | Loaded at startup | Not inside the running service |
| Common pitfall | Committing jars instead of the pom | A folder that does not match the package | A secret written in the file | A test that needs a server you start by hand |

Which one should you pick? Change the pom when you need a library, put classes in `src/main/java`, put settings in `src/main/resources`, and leave jars out of the repo. The wrapper plus the pom is the entire setup. `start.spring.io` is the website that generates this pom and folder structure for you—this course already wrote one so you can read the file on day one—and its form asks the same questions: Boot version, Java version, and the starters you want.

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

1. Suppose you add `spring-boot-starter-actuator` to `pom.xml` and run the app with `--debug`. What does Maven do with the starter, and what does `--debug` print?

:::answer
Maven downloads spring-boot-starter-actuator and its transitive jars from Central (aligned to Boot 4.2.0 by the parent pom) without you listing individual versions. Running with --debug prints the Conditions Evaluation Report, showing which auto-configurations matched (Positive matches) and which did not (Negative matches).
:::

2. If you create a class with `package dev.learn.billing;` and save it under `src/main/java/dev/learn/library/`, what breaks in Maven and Boot?

:::answer
The folder does not match the package declaration. Maven compiles into target/classes based on the package, but IDE tooling and Boot's component scan rooted at dev.learn.library will not treat dev.learn.billing as a subpackage, so beans there are missed. Always match src/main/java/<package-path> to the package name.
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

### Say this in the interview:

- "A Spring Boot starter is a curated dependency bundle whose transitive versions are aligned by `spring-boot-starter-parent`, and it brings auto-configuration classes discovered via `AutoConfiguration.imports`."
- "Maven enforces the standard layout: `src/main/java` for code, `src/main/resources` for `application.properties`, and `src/test/java` for `test`-scope dependencies."
- "Our project runs Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `jakarta.*`), whereas Spring Boot 3.x uses `spring-boot-starter-web`; passing `--debug` prints the Conditions Evaluation Report."
