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

Razorpay uses a build tool that pulls libraries and builds the classpath. The samples are that lesson. They are not Razorpay's private build file, pom, or Gradle script.

## 1. Why build tools

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: build tool libraries ko coordinate se kheench kar classpath bana de.
en: Swiggy uses a build tool that pulls libraries by coordinate and builds the classpath. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Pull a library
subtitle: Like Swiggy letting a build tool pull a library
nodes: Coordinate | Cache | Classpath
captions: group artifact version | jar | ready to compile
pill: ok | tool fetches
step: 1. Write the address | group, artifact, and version choose one library | focus: 0
step: 2. The tool fetches it | The jar lands on the classpath without a hand-written path | focus: 1
step: 3. Classpath | In "Pull a library", Classpath is the last stop, after Cache. The note "ready to compile" is what you check on this stop: Classpath means ready to compile at this moment. | focus: 2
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

Razorpay lets a build tool pull libraries and build the classpath, so a laptop path is not part of the source. That is the lesson. It is not Razorpay's private build file.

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
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: maven se src/main/java compile kare aur test scope ki library ko final jar se bahar rakhe.
en: Netflix compiles src/main/java with Maven and keep a test-scoped library out of the final jar. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Maven commands
subtitle: Like Netflix using Maven to handle a library and a jar
nodes: Compile | Test | Package
captions: classes | tests | jar
pill: ok | one lifecycle
step: 1. Compile | Class files are built from the main source | focus: 0
step: 3. Package | A jar is built, and the test library does not go inside | focus: 2
step: 2. Test | In "Maven commands", Test sits between Compile and Package. The note "tests" is what you check on this stop: Test means tests at this moment. | focus: 1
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

Razorpay compiles `src/main/java` with Maven and keep a test-scoped library out of the final jar. The `pom` above is a lesson file. It is not Razorpay's private pom.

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
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: gradle se wahi libraries kheenche, syntax alag ho par folders same hon.
en: IRCTC pulls the same libraries with Gradle, with different syntax and the same source folders. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Same idea, other syntax
subtitle: Like IRCTC pulling a library with Gradle too
nodes: Script | Task | Jar
captions: build.gradle | test | artifact
pill: ok | same folders
step: 1. Write the coordinate | testImplementation keeps the same three parts | focus: 0
step: 2. Run the task | compileJava, test, and jar match Maven's names | focus: 1
step: 3. Jar | In "Same idea, other syntax", Jar is the last stop, after Task. The note "artifact" is what you check on this stop: Jar means artifact at this moment. | focus: 2
:::

### 3.1 build file

:::steps
title: build file
subtitle: Like a worked trace of build file
nodes: build.gradle | pom.xml | plugins | group
captions: start | check | result | edge
pill: ok | trace
step: 1. build.gradle | Gradle also has a build file, often build.gradle. | focus: 0
step: 2. pom.xml | Like pom.xml, it keeps the project's address and its dependencies. | focus: 1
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

Razorpay pulls the same libraries with Gradle, with different syntax and the same source folders. The script above is a lesson. It is not Razorpay's private Gradle script.

### 3.2 Same idea different syntax

:::steps
title: Same idea different syntax
subtitle: Like a worked trace of Same idea different syntax
nodes: compile | test | package | compileJava
captions: start | check | result | edge
pill: ok | trace
step: 1. compile | Maven's lifecycle names are fixed: compile, test, package. | focus: 0
step: 2. test | builds a jar the way package does. | focus: 1
step: 3. package | Inside, Gradle sees that compile should happen before jar, so it builds that order itself. | focus: 2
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
**Answer:** A hand-written classpath starts to break as soon as a new library arrives because that list is maintained by hand. Every script, every teammate, and every jar the new library itself needs must be updated. Miss one jar and the JVM cannot load a class.

The classpath is the ordered list of folders and jars the JVM searches when it resolves a class name. A build tool reads coordinates and builds this list. A person typing jars does not see the jars those jars need.

Walk the prints. `path` starts as `notes.jar`, and that is the first line. Adding JUnit appends `:junit.jar`. The second line is `notes.jar:junit.jar`. The program only shows the list growing. In real use JUnit needs further jars. A hand-written list knows those names only if someone types them.

```java ClasspathBreakAnswer.java run
public class ClasspathBreakAnswer {
    public static void main(String[] args) {
        String path = "notes.jar";
        System.out.println(path);
        // A new library is another jar the hand-written list must not forget
        path = path + ":junit.jar";
        System.out.println(path);
    }
}
```

```output
notes.jar
notes.jar:junit.jar
```

**Edges:** An empty classpath sees the platform classes only. One jar is easy to type. A `null` entry is not a jar. The limit is the transitive jar you did not know about: the new library is on the list, and the run still fails because a second jar is missing.
:::

2. What are the names of the three parts of `com.learn:notes:1.0.0`?

:::answer
**Answer:** The three parts of `com.learn:notes:1.0.0` are `groupId`, `artifactId`, and `version`. `com.learn` is the group, `notes` is the artifact, and `1.0.0` is the version.

`groupId` is the family name, often a reversed domain. `artifactId` is this project's name. `version` is which release of that project you want. A repository uses the three together to find one jar.

Walk the prints. The first three lines are the labels `groupId`, `artifactId`, and `version`. `group` is `com.learn`, `artifact` is `notes`, and `version` is `1.0.0`. The last line joins them with colons: `com.learn:notes:1.0.0`. A `pom` stores the same three names as separate tags. The printed line is the compact form.

```java CoordPartsAnswer.java run
public class CoordPartsAnswer {
    public static void main(String[] args) {
        String group = "com.learn";
        String artifact = "notes";
        String version = "1.0.0";
        // groupId, artifactId, version
        System.out.println("groupId");
        System.out.println("artifactId");
        System.out.println("version");
        System.out.println(group + ":" + artifact + ":" + version);
    }
}
```

```output
groupId
artifactId
version
com.learn:notes:1.0.0
```

**Edges:** A missing version is not a full coordinate. One artifact still needs a group, or it is not unique in a repository. An empty artifact name would not select a jar. The limit is comparing version strings as decimals: `1.10` and `1.9` are not decimal numbers. Keep the whole version string.
:::

3. How is the promise of version `1.0.0-SNAPSHOT` different from `1.0.0`?

:::answer
**Answer:** `1.0.0-SNAPSHOT` promises a changing jar. A later build may replace the bytes stored under that same version string. `1.0.0` promises a release. Once published, those bytes are meant to stay frozen, so a build next week resolves the jar you tested.

The suffix `SNAPSHOT` is what marks the version as still moving. A version without that suffix is meant to be immutable after publication.

Walk the prints. The four lines are `1.0.0-SNAPSHOT`, the word `changing`, `1.0.0`, and the word `frozen`. Nothing is downloaded. The lines are the promise attached to each string. A lesson dependency should use the frozen form so two runs share bytes. Use the snapshot form only when you are really publishing a moving build of your own library.

```java SnapshotFreezeAnswer.java run
public class SnapshotFreezeAnswer {
    public static void main(String[] args) {
        // SNAPSHOT may be replaced. A release version stays the bytes you tested.
        System.out.println("1.0.0-SNAPSHOT");
        System.out.println("changing");
        System.out.println("1.0.0");
        System.out.println("frozen");
    }
}
```

```output
1.0.0-SNAPSHOT
changing
1.0.0
frozen
```

**Edges:** No suffix means treat the version as frozen. One snapshot coordinate can point at different bytes tomorrow. An empty version is neither a release nor a snapshot. The limit is a bug that vanishes because the snapshot jar was replaced under you.
:::

4. Why are `src/main/java` and `src/test/java` separate?

:::answer
**Answer:** `src/main/java` and `src/test/java` are separate so shipped code and test code do not mix. Main is what the jar is built from. Test code is compiled and run by the test command, and it is not packaged into the jar you give a customer.

Maven finds these folders by convention. You do not pass a file list unless you leave that convention. The test tree may call main code. Main code must not depend on the test tree, or the product would need the tests in order to compile.

Walk the prints. The first line is `src/main/java`. The second line is `src/test/java`. A class such as the application belongs in the first tree. A check that calls it belongs in the second.

```java SourceSplitAnswer.java run
public class SourceSplitAnswer {
    public static void main(String[] args) {
        // Shipped code and test code live in different trees
        System.out.println("src/main/java");
        System.out.println("src/test/java");
    }
}
```

```output
src/main/java
src/test/java
```

**Edges:** An empty test tree is allowed. The test command then has nothing to run. One class in main is enough for `compile`. A missing package line means the default package, which a short lesson can use and a large service should not. The limit is dropping a test into `src/main/java`: that test would ship.
:::

5. Why does `mvn -q compile` not run the program and print `learn-app`?

:::answer
**Answer:** `mvn -q compile` does not print `learn-app` because `compile` only turns main sources into `.class` files under `target/classes`. It never calls `main`. `-q` hides the progress log. It does not hide a run, because there is no run.

`compile` is preparation. A run is starting the JVM on the class, or a separate exec plugin. This chapter's three names are compile, test, and package. None of them means "call main."

Walk the prints. When this class is launched, `main` prints `learn-app` and `add(2, 3)`, which is `5`. Those two lines are what a run looks like. `mvn -q compile` stops after `javac` has written the class file. The Maven console does not include `learn-app`. You see these lines only when something actually starts the class.

```java CompileNotRunAnswer.java run
public class CompileNotRunAnswer {
    static int add(int left, int right) {
        return left + right;
    }

    public static void main(String[] args) {
        // This main is a run. mvn compile stops after writing class files.
        System.out.println("learn-app");
        System.out.println(add(2, 3));
    }
}
```

```output
learn-app
5
```

**Edges:** No sources means compile writes nothing and still does not run a program. One class is still only compiled. `compile` does not look for a `null` main either. The limit is expecting `package` to be a run: `package` builds the jar, and it still does not call `main`.
:::

6. What stays out of the final jar when the JUnit dependency has `test` scope?

:::answer
**Answer:** With `test` scope, the JUnit dependency stays out of the final jar. It is also off the compile classpath of `src/main/java`. Test sources can see it. The jar you ship cannot.

Scope is the boundary on a dependency. `test` means "needed to compile and run tests, not needed to compile or run the application." A hand-written classpath usually has one list for every step, which is how the test library leaks into the product.

Walk the prints. The lines name the artifact `junit-jupiter`, the scope `scope:test`, and the shipping result `in-final-jar:no`. Main code does not import JUnit, so main compile does not need that jar. A jar from `package` contains the application classes and does not contain JUnit.

```java TestScopeAnswer.java run
public class TestScopeAnswer {
    public static void main(String[] args) {
        // test scope stays out of the jar that ships
        System.out.println("junit-jupiter");
        System.out.println("scope:test");
        System.out.println("in-final-jar:no");
    }
}
```

```output
junit-jupiter
scope:test
in-final-jar:no
```

**Edges:** No dependencies means the jar is only your classes. One library on `compile` scope does travel with the app. An empty test tree does not pull the test jar into the package. The limit is leaving JUnit on the main classpath by mistake. `test` scope is the boundary that keeps it out.
:::

7. Why can a JUnit 5 test stay hidden in Gradle if you forget `useJUnitPlatform()`?

:::answer
**Answer:** A JUnit 5 test can stay hidden in Gradle if you forget `useJUnitPlatform()`, because the `test` task can still look for the older JUnit 4 runner. Jupiter tests are not discovered by that runner, so the build can report that there are no tests even though the methods are on disk.

JUnit 5 runs on the JUnit Platform. `useJUnitPlatform()` inside the `test` block tells Gradle to use that engine. The source folders can be right, and the tests can still be invisible without this line.

Walk the prints. The lines are `useJUnitPlatform` and `junit5-visible`. They are the two words to connect: the method in the `test` block is what makes Jupiter methods show up. This file does not run Gradle. It records the switch. With the line present, `test` can see a `@Test` method. Without it, a Jupiter-only project looks empty.

```java JunitPlatformAnswer.java run
public class JunitPlatformAnswer {
    public static void main(String[] args) {
        // Jupiter tests stay hidden until the platform runner is turned on
        System.out.println("useJUnitPlatform");
        System.out.println("junit5-visible");
    }
}
```

```output
useJUnitPlatform
junit5-visible
```

**Edges:** Zero tests is a real empty result, and the platform line does not invent a test. One JUnit 4 test can still run on the old runner. A `null` test class is not the failure this question names. The limit is a JUnit 5 class with the platform line missing: the task is green and the assertion never ran.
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

Razorpay pulls JUnit with a build tool the way this `pom` does. Your tree is a lesson project named `notes`. It is not a Razorpay repository.

## Q&A

:::qa
Why do you need a build tool when javac already exists?
---
`javac` turns one file into a class. The library jar, its jars, a separate classpath for tests, and the final package: if you write all of that in the command every time, one path will be wrong. The other laptop will not even have that path. A build tool reads a coordinate, fetches the jars, and builds the classpath itself.

It runs compile, test, and package in one order. You remember the name of the command, not the path of every jar. The small examples on this site run without a tool because they need no third library. In a real repo the tool is the default. Razorpay pulls libraries this way. The lesson is not a private build file.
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

For JUnit 5, do not forget to write `useJUnitPlatform()` in Gradle. Without it, tests can stay hidden. On the job you will often see `./gradlew test`, so the Gradle version is the one in the repo. Learn one tool deeply. Read the other file and recognize the coordinate. Razorpay uses either syntax to pull the same library. Neither sample is a private script.
:::
