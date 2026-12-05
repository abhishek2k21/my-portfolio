---
title: Maven and Gradle
slug: maven-gradle
section: java-core
description: Why a build tool exists, a Maven pom, and the Gradle idea.
tags: [maven, gradle, build]
---

## Introduction

So far you have run `javac File.java` and `java File`. For one file that is enough. As soon as a second library arrives, the command grows long. Where the jar is, how the test jar stays separate, and how a `jar` file is built: writing all of that by hand breaks every day. A build tool writes that work in one file and repeats it.

This chapter asks three questions. Why does the classpath hurt, and what does a coordinate mean? How does Maven treat the folder `src/main/java`, and what do `compile`, `test`, and `package` do? How does Gradle write the same idea in a different syntax? `SNAPSHOT` is kept in the prose here too, so the word for a version does not stay half explained.

This page has two small Java files. They also run without Maven, because the site compiles every `.java` file on its own. In a real project `App` lives inside `src/main/java` and `pom.xml` sits beside it. Below, the `pom` is XML, the commands are in a shell, and the Gradle file is in a separate fence. Do not treat those three as Java programs. They are talk about the build.

The first day of a backend job is often this: open the repo, run `mvn test` or `gradle test`, and see whether it is green or red. You do not have to memorize the whole inner space of the tool. You need to know where a dependency is written, what the command does, and that version `1.0.0` and `1.0.0-SNAPSHOT` are not the same.

A system like Razorpay could use a build tool that pulls libraries and builds the classpath. The samples are that lesson. They are not Razorpay's private build file, pom, or Gradle script.

## 1. Why build tools

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka build tool libraries ko coordinate se kheench kar classpath bana de. Yeh Razorpay ka private build file nahi hai.
en: A system like Razorpay could use a build tool that pulls libraries by coordinate and builds the classpath. This is not Razorpay's private build file.
:::

:::steps
title: Pull a library
subtitle: Like Razorpay letting a build tool pull a library
nodes: Coordinate | Cache | Classpath
captions: group artifact version | jar | ready to compile
pill: ok | tool fetches
step: 1. Write the address | group, artifact, and version choose one library | focus: 0
step: 2. The tool fetches it | The jar lands on the classpath without a hand-written path | focus: 1
step: 3. Classpath | This node is Classpath. Its role in the picture is ready to compile. | focus: 2
:::

### 1.1 Classpath pain

:::steps
title: Classpath pain
subtitle: Like a worked trace of Classpath pain
nodes: java -cp . App | ClassNotFoundException | test | javac
captions: start | check | result | edge
pill: ok | trace
step: 1. java -cp . App | The classpath is the list of places where the JVM looks for classes. | focus: 0
step: 2. ClassNotFoundException | With one folder, feels like enough. | focus: 1
step: 3. test | A second library arrives and you attach its jar path. | focus: 2
step: 4. javac | A third library asks for more jars from inside that jar. | focus: 3
:::

The classpath is the list of places where the JVM looks for classes. With one folder, `java -cp . App` feels like enough. A second library arrives and you attach its jar path. A third library asks for more jars from inside that jar. A wrong path, a wrong version, or a different separator on Windows and Linux, and you get `ClassNotFoundException`. That mistake is not in the code. That mistake is in the bag.

If every developer keeps a different path on a laptop, the project runs on one machine and not on another. A build tool does not ask you for the path. It reads a coordinate, fetches the jar from a known place, and builds the classpath itself. You write business code. The tool handles the line of jars.

A test library should not go into the program's final jar. A customer does not need JUnit. By hand you would keep two classpaths: one for compile, one for test, one for package. Forget, and a test class walks into the production jar, or the test does not compile at all. The scopes of a build tool reduce that mistake. A `test` scope means: run the test, and do not put it in the package.

This site's builder is separate. It runs `javac` on a lesson `.java` file alone, so the chapter's example shows up without a bag. In a real repo you do not run that lone `javac` every day. You run one command that does compile, test, and package in one order. That command is Maven or Gradle.

A system like Razorpay could let a build tool pull libraries and build the classpath, so a laptop path is not part of the source. That is the lesson. It is not Razorpay's private build file.

### 1.2 Coordinates

A coordinate is an address in three parts: `groupId`, `artifactId`, and `version`. Think of it as a library's phone number. `groupId` is the family of a company or a project, such as `com.learn`. `artifactId` is the name of one thing in that family, such as `notes`. `version` is the fixed number of that thing, such as `1.0.0`. The three together choose one build.

```text
com.learn:notes:1.0.0
```

People say this shape joined by colons. Maven writes it in XML tags. Gradle writes it in one string. Both look up the same address. If the jar is already in the local cache, there is no download. If the cache is empty, the jar comes from the network the first time. The `pom` in this chapter does not use a remote property of its own. The version is written directly in the tag.

`SNAPSHOT` is the name of a version that has not settled yet. `1.0.0-SNAPSHOT` means: this is the moving copy from before `1.0.0` exists. This morning's jar and this evening's jar can differ, even if the version string looks the same. Maven looks for a new copy of a snapshot. Release `1.0.0` is frozen. What was downloaded yesterday is still the same today.

While you are learning, keep a release version, such as `1.0.0` below and JUnit's `5.11.0`. While you are still changing your own library every day, `SNAPSHOT` names the fact that this is not a firm release yet. Do not attach someone else's snapshot as a production dependency. Today's test can be green, and tomorrow the same coordinate can bring different code. A repeatable build is made from a release version.

The program below prints a coordinate. It does not run Maven. It only joins three strings, so your eye recognizes the shape.

```java Coordinates.java run
public class Coordinates {
    public static void main(String[] args) {
        // group, artifact, and version, printed the Maven way.
        String group = "com.learn";
        String artifact = "notes";
        String version = "1.0.0";
        System.out.println(group + ":" + artifact + ":" + version);
    }
}
```

**Expected output**

```output
com.learn:notes:1.0.0
```

One line, three names, two colons. `group` is the family, `artifact` is the project, and `version` is the release. The next section's `pom` keeps those same three in XML tags. The printing program and the `pom` file are different. The program runs so you can learn. The `pom` is for the build tool.

Do not slice a version number as if it were a plain number. Comparing `1.10` and `1.9` as numbers can fool you, because the parts of a version are separate. For now this is enough: the whole string is part of the coordinate. Do not write `1.0.0` as `1`.

## 2. Maven

:::company
name: Razorpay
hi: Ek system jaise Razorpay Maven se src/main/java compile kare aur test scope ki library ko final jar se bahar rakhe. Yeh Razorpay ka private pom nahi hai.
en: A system like Razorpay could compile src/main/java with Maven and keep a test-scoped library out of the final jar. This is not Razorpay's private pom.
:::

:::steps
title: Maven commands
subtitle: Like Razorpay using Maven to handle a library and a jar
nodes: Compile | Test | Package
captions: classes | tests | jar
pill: ok | one lifecycle
step: 1. Compile | Class files are built from the main source | focus: 0
step: 2. Package | A jar is built, and the test library does not go inside | focus: 2
step: 3. Test | This node is Test. Its role in the picture is tests. | focus: 1
:::

### 2.1 Folders src/main/java

:::steps
title: Folders src/main/java
subtitle: Like a worked trace of Folders src/main/java
nodes: src/main/java | src/test/java | pom.xml | App.java
captions: start | check | result | edge
pill: ok | trace
step: 1. src/main/java | Maven follows a convention. | focus: 0
step: 2. src/test/java | lives at the project root. | focus: 1
step: 3. pom.xml | You do not say where is, unless you step outside the convention. | focus: 2
step: 4. App.java | The tool looks at the folder and finds the classes. | focus: 3
:::

Maven follows a convention. Source code lives in `src/main/java`. Test code lives in `src/test/java`. `pom.xml` lives at the project root. You do not say where `App.java` is, unless you step outside the convention. The tool looks at the folder and finds the classes.

```text
notes/
  pom.xml
  src/main/java/App.java
  src/test/java/
```

`App` is shown alone on this page, because every Java file here compiles separately. In a real project that same class will sit at `src/main/java/App.java`. There is no package line, so this is the default package. In a large service there will be `package com.learn;` and the folder `src/main/java/com/learn/`. For now the default package keeps the idea clear.

`App` shows a small method `add` and prints two lines. The name `learn-app` is there so you recognize the project the build is talking about. The result of `add(2, 3)` is `5`. Maven can call this method from a test. There is no test Java file on this page, because that is the next chapter's topic. Here there is only the application class.

```java App.java run
public class App {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        // Tiny app method. Maven would compile this from src/main/java.
        System.out.println("learn-app");
        System.out.println(add(2, 3));
    }
}
```

**Expected output**

```output
learn-app
5
```

The first line is the name `main` chose for the project. The second line is `2 + 3`. The build tool shows this output when you run the program. `mvn compile` does not run the program. It only builds `.class` files. Remember the difference. Compile is preparation. Run is a separate command, with `java` or with Maven's exec plugin. Run is not among the three commands of this chapter. Compile, test, and package are.

The `pom` below is in plain tags. `modelVersion` `4.0.0` is the number of Maven's model, not your app's version. The app's version is `1.0.0`. `groupId` and `artifactId` are the same ones `Coordinates` printed. The dependency is JUnit Jupiter `5.11.0`, with scope `test`. There is no `<properties>` block, so no version is resolved from far away. The number is written directly.

```xml
<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.learn</groupId>
  <artifactId>notes</artifactId>
  <version>1.0.0</version>
  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.0</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>
```

`junit-jupiter` is a bundle that brings the test-writing API and the engine together. Scope `test` means `src/test/java` can see it. `App` in `src/main/java` will not see it, and this library will not go into the final jar. That is the mistake a hand-written classpath used to make every day. The tag writes it down.

The first time you run `mvn test`, Maven may download plugins and this jar. That needs a network. There is no property inside the `pom` that fetches its own text from the network. The tool downloads when the command runs. The cache lands in `~/.m2/repository`. The second time, the same jars are found there.

A system like Razorpay could compile `src/main/java` with Maven and keep a test-scoped library out of the final jar. The `pom` above is a lesson file. It is not Razorpay's private pom.

### 2.2 Commands compile test package

Three commands are enough to start. `-q` means quiet, so the long diary of progress stays hidden. The real work stays the same. On failure Maven still shows the error. Quiet does not mean "hide the mistake".

```bash
mvn -q compile
mvn -q test
mvn -q package
```

`compile` reads `src/main/java` and builds `.class` files in `target/classes`. Tests are not compiled. A dependency with `test` scope is not the main classpath of this step. `App` will compile here if it is in the right folder.

`test` compiles the test code and runs the tests. JUnit does its work in this step. If `src/test/java` is empty right now, Maven often says no tests were found, and the command can still succeed. Success means "the tests were green" when tests exist. On an empty folder it only means the tool ran the test phase.

`package` builds a jar after the tests, often `target/notes-1.0.0.jar`. The name is built from `artifactId` and `version`. This jar contains the class of `App`. JUnit is not in this jar, because the scope was `test`. The customer should get this jar, not the whole `target` folder.

| Command | What happens |
| --- | --- |
| mvn -q compile | .class files from main source |
| mvn -q test | tests compile and run |
| mvn -q package | a jar is built |

The three are one lifecycle. `package` also runs compile and test on the way in. You are looking at them separately so each name keeps a separate meaning. In daily work `mvn test` is often enough. When you need a release, `package` comes in, or `install` beyond it. `install` puts the jar in the local `~/.m2`, so another project can use that coordinate. That is a fourth command. The three that matter on this page are above.

If `mvn` is not found in the terminal, Maven is not installed or it is not on the PATH. The JDK is needed separately. Maven is not the compiler. It calls `javac`. Both `java -version` and Maven should be on the machine. You do not have to run the command right now in order to read this chapter. Learn what they do.

## 3. Gradle

:::company
name: Razorpay
hi: Ek system jaise Razorpay Gradle se wahi libraries kheenche, syntax alag ho par folders same hon. Yeh Razorpay ka private Gradle script nahi hai.
en: A system like Razorpay could pull the same libraries with Gradle, with different syntax and the same source folders. This is not Razorpay's private Gradle script.
:::

:::steps
title: Same idea, other syntax
subtitle: Like Razorpay pulling a library with Gradle too
nodes: Script | Task | Jar
captions: build.gradle | test | artifact
pill: ok | same folders
step: 1. Write the coordinate | testImplementation keeps the same three parts | focus: 0
step: 2. Run the task | compileJava, test, and jar match Maven's names | focus: 1
step: 3. Jar | This node is Jar. Its role in the picture is artifact. | focus: 2
:::

### 3.1 build file

:::steps
title: build file
subtitle: Like a worked trace of build file
nodes: build.gradle | pom.xml | plugins | group
captions: start | check | result | edge
pill: ok | trace
step: 1. build.gradle | Gradle also has a build file, often . | focus: 0
step: 2. pom.xml | Like , it keeps the project's address and its dependencies. | focus: 1
step: 3. plugins | says Java support is wanted. | focus: 2
step: 4. group | The artifact's name is not written as a separate tag in this small file. | focus: 3
:::

Gradle also has a build file, often `build.gradle`. Like `pom.xml`, it keeps the project's address and its dependencies. The syntax is not XML. It is a small script. `plugins` says Java support is wanted. `group` is `com.learn` and `version` is `1.0.0`. The artifact's name is not written as a separate tag in this small file. Gradle often treats the project folder's name, or the root name in `settings.gradle`, as the artifact. If the folder is `notes`, the coordinate can become `com.learn:notes:1.0.0`, the same three parts written directly in Maven's `pom`.

`repositories` says where the jar will come from. `mavenCentral()` is the public place where JUnit lives. In `dependencies`, `testImplementation` is like the test scope. The string `org.junit.jupiter:junit-jupiter:5.11.0` is the same three parts that were written in Maven tags. One library, two ways to write it.

`useJUnitPlatform()` inside the `test` block is required. Without it, Gradle can look toward the old JUnit 4 runner and quietly say "no tests" about your JUnit 5 tests. That is a very common stall. The `pom` in this chapter does not write a Surefire version. On a recent Maven, JUnit 5 runs from that default. A very old Maven needs the plugin to use a JUnit 5 runner. In Gradle the point is written directly: `useJUnitPlatform()`. A short line, a large calm.

```gradle
plugins {
    id "java"
}

group = "com.learn"
version = "1.0.0"

repositories {
    mavenCentral()
}

dependencies {
    testImplementation "org.junit.jupiter:junit-jupiter:5.11.0"
}

test {
    useJUnitPlatform()
}
```

This file does not run on this page either. It is here to be seen. It has no remote property that pulls a version from far away. The version is inside the string. On the first build, the Gradle wrapper or an installed Gradle will download jars. The wrapper is the `gradlew` script that stays with the repo, so the Gradle version is the same on every laptop. On the job you will see `gradlew test` more often, and a global `gradle` less often.

The folder convention is close to Maven's: `src/main/java` and `src/test/java`. That is why `App.java` can stay in the same place in both tools. The change is the build file, not the source tree. That is why you learn the folders once, and then you do not forget where the class sits when the tool changes.

A system like Razorpay could pull the same libraries with Gradle, with different syntax and the same source folders. The script above is a lesson. It is not Razorpay's private Gradle script.

### 3.2 Same idea different syntax

:::steps
title: Same idea different syntax
subtitle: Like a worked trace of Same idea different syntax
nodes: compile | test | package | compileJava
captions: start | check | result | edge
pill: ok | trace
step: 1. compile | Maven's lifecycle names are fixed: , , . | focus: 0
step: 2. test | builds a jar the way package does. | focus: 1
step: 3. package | Inside, Gradle sees that compile should happen before , so it builds that order itself. | focus: 2
step: 4. compileJava | You do not have to chain all three by hand every time. | focus: 3
:::

Maven's lifecycle names are fixed: `compile`, `test`, `package`. Gradle keeps task names. `compileJava` compiles the main code. `test` runs the tests. `jar` builds a jar the way package does. You write `./gradlew test`. Inside, Gradle sees that compile should happen before `jar`, so it builds that order itself. You do not have to chain all three by hand every time.

| Maven | Gradle | Meaning |
| --- | --- | --- |
| mvn compile | gradlew compileJava | main classes |
| mvn test | gradlew test | tests |
| mvn package | gradlew jar | jar |

The difference is syntax, and a little of the model. Maven trusts XML and a long fixed lifecycle. Gradle trusts a script and tasks. Both fetch a jar from a coordinate. Both treat `src/main/java` as source. Both can keep a test library out of the production jar. You do not need to become an expert in both. Go deep on one tool in your repo. Read the other and recognize it.

`SNAPSHOT` is the same word in Gradle too. Version `1.0.0-SNAPSHOT` is a changing version. Release `1.0.0` is frozen. What was true for Maven is true here as well: keep a release version on a dependency you are learning, and put the snapshot name on your own unfinished library only when you really are changing it every day.

> Remember: a build tool builds the classpath and does compile, test, and package from one command. A coordinate is group:artifact:version. 1.0.0 is a release. 1.0.0-SNAPSHOT is still moving. Maven speaks XML, and Gradle speaks a script. Both use the folder src/main/java.

## Summary

- **1. Why build tools.** The classpath is the list of places where the JVM looks for classes.
- **2. Maven.** You do not say where `App.java` is, unless you step outside the convention.
- **3. Gradle.** Gradle also has a build file, often `build.gradle`.
- a build tool builds the classpath and does compile, test, and package from one command. A coordinate is group:artifact:version. 1.0.0 is a release. 1.0.0-SNAPSHOT is still moving. Maven speaks XML, and Gradle speaks a script. Both use the folder src/main/java.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does a hand-written classpath start to break as soon as a new library arrives?

:::answer
Start from the sample in the question. So far you have run `javac File.java` and `java File`. As soon as a second library arrives, the command grows long. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. What are the names of the three parts of `com.learn:notes:1.0.0`?

:::answer
Start from `com.learn:notes:1.0.0`. A coordinate is an address in three parts: `groupId`, `artifactId`, and `version`. `groupId` is the family of a company or a project, such as `com.learn`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. How is the promise of version `1.0.0-SNAPSHOT` different from `1.0.0`?

:::answer
Start from `1.0.0-SNAPSHOT`, `1.0.0`. While you are learning, keep a release version, such as `1.0.0` below and JUnit's `5.11.0`. While you are still changing your own library every day, `SNAPSHOT` names the fact that this is not a firm release yet. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why are `src/main/java` and `src/test/java` separate?

:::answer
Start from `src/main/java`, `src/test/java`. The first line is the name `main` chose for the project. The build tool shows this output when you run the program. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does `mvn -q compile` not run the program and print `learn-app`?

:::answer
Start from `mvn -q compile`, `learn-app`. A test library should not go into the program's final jar. By hand you would keep two classpaths: one for compile, one for test, one for package. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. What stays out of the final jar when the JUnit dependency has `test` scope?

:::answer
Start from `test`. A test library should not go into the program's final jar. By hand you would keep two classpaths: one for compile, one for test, one for package. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why can a JUnit 5 test stay hidden in Gradle if you forget `useJUnitPlatform()`?

:::answer
Start from `useJUnitPlatform()`. `useJUnitPlatform()` inside the `test` block is required. Without it, Gradle can look toward the old JUnit 4 runner and quietly say "no tests" about your JUnit 5 tests. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

On a notebook page, or in an empty folder, write the tree of a `notes` project. At the root, write the small shape of `pom.xml` from this chapter: `modelVersion` `4.0.0`, `groupId` `com.learn`, `artifactId` `notes`, `version` `1.0.0`. Do not change the dependency. Leave JUnit Jupiter `5.11.0` on the test scope.

In `src/main/java/App.java`, write a public class `App` whose `main` prints `learn-app` and prints the result of `2 + 3`. A test class is not required in this assignment.

Rules:

- Do not treat the Java file as a second running file inside this chapter. This work belongs in your folder.
- Do not pull the version in the `pom` from `<properties>`. Write the number directly in the tag.
- Keep version `1.0.0`. Write `SNAPSHOT` only when you deliberately want to show a moving build. This assignment uses a release version.
- If Maven is on the machine and the network is available, you may run `mvn -q compile`. If it is not, a correct tree and correct files are enough.
- The output of `App` should be two lines: `learn-app` then `5`.

Bonus: beside it, write a five-idea `build.gradle` with `group`, `version`, and the same JUnit `testImplementation`. Do not forget `useJUnitPlatform()`. If Gradle is not installed, writing the file is enough.

A system like Razorpay could pull JUnit with a build tool the way this `pom` does. Your tree is a lesson project named `notes`. It is not a Razorpay repository.

## Q&A

:::qa
Why do you need a build tool when javac already exists?
---
`javac` turns one file into a class. The library jar, its jars, a separate classpath for tests, and the final package: if you write all of that in the command every time, one path will be wrong. The other laptop will not even have that path. A build tool reads a coordinate, fetches the jars, and builds the classpath itself.

It runs compile, test, and package in one order. You remember the name of the command, not the path of every jar. The small examples on this site run without a tool because they need no third library. In a real repo the tool is the default. A system like Razorpay could pull libraries this way. The lesson is not a private build file.
:::

:::qa
What do the three parts of a Maven coordinate mean?
---
`groupId` is the family, such as `com.learn`. `artifactId` is one thing in that family, such as `notes`. `version` is the number of that thing, such as `1.0.0`. The three together choose one build. People write it as `com.learn:notes:1.0.0`.

`Coordinates.java` prints that string. The `pom` keeps the same three facts in tags. `modelVersion` `4.0.0` is a different thing. It is the number of Maven's XML model, not your app's version. Do not read `4.0.0` and `1.0.0` as one number.
:::

:::qa
Why is a SNAPSHOT version treated differently?
---
`1.0.0-SNAPSHOT` is a version that is still being built. Today's jar and tomorrow's jar can differ, even if the coordinate string looks the same. The tool can look for a new copy of a snapshot. `1.0.0` is a frozen release. What has been downloaded stays as it is.

Keep a release on a dependency you are learning, such as JUnit `5.11.0`. If you are changing your own library every day, a snapshot tells that truth. Attaching someone else's snapshot in production breaks a repeatable build. Tomorrow the same tests will run on different code.
:::

:::qa
What do mvn compile, test, and package do differently?
---
`compile` only turns main source into `.class` files. The program does not run, so `learn-app` is not printed by this command. `test` compiles test sources and runs them. JUnit does its work here. On an empty test folder the phase can run without any assertion.

`package` builds a jar, such as `notes-1.0.0.jar`. A library with test scope does not go into that jar. `package` also runs compile and test on the way in. Day to day, `mvn test` is enough. When you need the release jar, use `package`. `-q` only hides progress, not a mistake.
:::

:::qa
Why is the src/main/java convention there?
---
Maven and Gradle both treat this folder as the default source. Tests stay in `src/test/java`. You do not write every file's path in the `pom`. The tool knows the place. `App.java` is alone on this page, because the chapter compiles it directly. In a project, keep it at `src/main/java/App.java`.

If you add a package, the folder goes deeper to match. `package com.learn` means the folder `src/main/java/com/learn`. The default package is the small example of this chapter. In a large service, keep a package, so names do not collide.
:::

:::qa
How does Gradle do the same work while looking different from Maven?
---
Both fetch a jar from a coordinate, read `src/main/java`, and keep the test library separate. Maven says this in XML and a fixed lifecycle: `compile`, `test`, `package`. Gradle says it in `build.gradle` and tasks: `compileJava`, `test`, `jar`.

For JUnit 5, do not forget to write `useJUnitPlatform()` in Gradle. Without it, tests can stay hidden. On the job you will often see `./gradlew test`, so the Gradle version is the one in the repo. Learn one tool deeply. Read the other file and recognize the coordinate. A system like Razorpay could use either syntax to pull the same library. Neither sample is a private script.
:::
