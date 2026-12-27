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

Think of a shopping list. You write "rice, dal, oil" on paper. Another person goes to the shop and brings exactly those things. The `pom.xml` is that list, and Maven is the person who brings the jars.

A plain folder of `.java` files does not tell a teammate which jars your code needs or which class starts the process, so the first day on an unfamiliar Boot app often goes into hunting for that setup. Interviewers ask about the `pom.xml`, the three source folders, and what a starter actually does. Where you'll see this in a real job: the library program's build file asks for the web starter, so the server arrives automatically when you compile.

## Definition

Maven is the build tool that compiles your code and fetches its libraries, using a `pom.xml` file to name the project and list its dependencies. A dependency is any library your project asks for, and a starter is a single dependency that brings an entire set of matching jars with it. The project layout is a fixed folder convention: production code lives in `src/main/java`, settings live in `src/main/resources`, and tests live in `src/test/java`.

Tiny example: the entry class in this course prints `library ready`. You can run it before Boot takes over startup because it has a plain `main` method.

## How it works

### The pom

The project `learn/projects/spring-library` is the build this course compiles against, and its parent is `spring-boot-starter-parent` version `4.2.0`. The parent chooses plugin versions and Java release settings, while the child sets `java.version` to 21—the JDK this site runs. The group is `dev.learn` and the artifact is `spring-library`; together with the version, those names form the coordinates that another project uses to refer to this library, so you keep one group and one artifact per project.

Two starters are declared in that pom. `spring-boot-starter-webmvc` brings the embedded server—meaning the server runs inside your process as part of the program—along with the annotations that map a URL path to a method. `spring-boot-starter-validation` brings the checks you will put on a request body (the text a caller sends). A third dependency, `spring-boot-starter-webmvc-test`, has scope `test`, which controls when the jar sits on the classpath: it is present during test runs and stays out of the running service, because shipping a test jar to production adds extra weight and sometimes an extra security door.

Here is the real pom, shortened. Nothing is magic: every jar starts from a line you can read.

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version> <!-- Boot version of this course -->
    <relativePath/>
</parent>
<groupId>dev.learn</groupId>
<artifactId>spring-library</artifactId>
<version>0.0.1-SNAPSHOT</version>
<properties>
    <java.version>21</java.version>
</properties>
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-webmvc</artifactId> <!-- Boot 4 name -->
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

In Boot 3.x, the same web starter is called `spring-boot-starter-web`, and the test starter is `spring-boot-starter-test`. Same job, older name. Do not paste the Boot 4 name into a Boot 3 pom; Maven will not find it.

A starter also pulls transitive jars: jars it asks for itself, like the embedded server. They are not hidden. Run `mvn dependency:tree` and Maven prints the full tree, so you can see which starter brought which jar and which version the parent chose.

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
- Pasting `spring-boot-starter-webmvc` into a Boot 3.x pom. Boot 3.x calls it `spring-boot-starter-web`.

## Summary

- **Pom.** The parent is Boot `4.2.0`, Java is 21, and the artifact is `spring-library`. The pom snippet above is the real list.
- **Starters.** `spring-boot-starter-webmvc` and `spring-boot-starter-validation` are the compile dependencies. In Boot 3.x the web starter is `spring-boot-starter-web`.
- **Visible jars.** Transitive jars are not magic. `mvn dependency:tree` prints which starter brought which jar.
- **Folders.** Code in `src/main/java`, settings in `src/main/resources`, tests in `src/test/java`. Package and folder must match.
- **Check.** `mvn test` runs the tests. The entry print is `library ready`.

Next is inversion of control (chapter 3): a small box that stores the fee so your gate stops calling `new`.

## Practice

1. A friend's Boot 3.x project has `spring-boot-starter-web` in its pom. You copy that line into this course's Boot 4.2.0 pom. What should you change, and what does the starter bring?

:::answer
Change the name to spring-boot-starter-webmvc, the Boot 4 name. It brings the embedded server and the web annotations. The Boot 3.x name belongs in a Boot 3.x pom; each version uses its own starter name for the same job.
:::

2. `mvn dependency:tree` shows an embedded server jar under `spring-boot-starter-webmvc`, but no server line is written in your pom. Is the server a direct or a transitive dependency, and who chose its version?

:::answer
It is transitive: the starter asked for it, not your pom directly. The spring-boot-starter-parent 4.2.0 chose its version. The tree makes this visible, so the jar is not magic.
:::

## Interview Q&A

:::qa
What does Maven do on a Boot project?
---
Say: "Maven reads pom.xml, downloads the starters and their jars, compiles src/main/java, and runs tests from src/test/java. The Boot parent chooses the jar versions."
:::

:::qa
What is a starter?
---
Say: "A starter is one dependency that brings a set of matching jars. For example, the web starter brings the embedded server and the web annotations."
:::

:::qa
What is the web starter called in Boot 3 and Boot 4?
---
Say: "In Boot 3.x it is spring-boot-starter-web. In this Boot 4.2.0 course it is spring-boot-starter-webmvc. Same job, new name."
:::

:::qa
How do you see transitive dependencies?
---
Say: "I run mvn dependency:tree. It prints every jar, which starter brought it, and the version the parent chose. Nothing is hidden."
:::

:::qa
Where do code, settings, and tests go?
---
Say: "Code goes in src/main/java, settings in src/main/resources, and tests in src/test/java. The package name must match the folder path."
:::
