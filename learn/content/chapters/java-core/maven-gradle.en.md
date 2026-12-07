---
title: Maven and Gradle
slug: maven-gradle
section: java-core
description: Why a build tool exists, a Maven pom, and the Gradle idea.
tags: [maven, gradle, build]
---

## Why it matters

So far you have run `javac File.java` and `java File`. For one file that is enough. As soon as a second library arrives, the command grows long. Where the jar is, how the test jar stays separate, and how a `jar` file is built: writing all of that by hand breaks every day. A build tool writes that work in one file and repeats it.

This chapter asks three questions. Why does the classpath hurt, and what does a coordinate mean? How does Maven treat the folder `src/main/java`, and what do `compile`, `test`, and `package` do? How does Gradle write the same idea in a different syntax? `SNAPSHOT` is kept in the prose here too, so the word for a version does not stay half explained.

This page has two small Java files. They also run without Maven, because the site compiles every `.java` file on its own. In a real project `App` lives inside `src/main/java` and `pom.xml` sits beside it. Below, the `pom` is XML, the commands are in a shell, and the Gradle file is in a separate fence. Do not treat those three as Java programs. They are talk about the build.

## Definition

A build tool compiles, tests, and fetches libraries. Maven uses a pom.xml. A dependency has a group, an artifact, and a version, written group:artifact:version. Gradle uses a build script and the same idea of a coordinate. The tool downloads the jar into a local cache. You do not copy jars by hand into the project.

## Example

Brute force downloads a jar in a browser and hopes the classpath is right on every machine. The better step declares the coordinate and lets the tool fetch it. The optimal build also runs the tests and uses one command the whole team shares. A version range that floats is the brute surprise. Pin the version. SLF4J on this site is the same idea: the build fetches slf4j-api and slf4j-simple because the source imports them.

#### 1.1 Classpath pain

Razorpay lets a build tool pull libraries and build the classpath, so a laptop path is not part of the source. That is the lesson. It is not Razorpay's private build file.

#### 1.2 Coordinates

```text
com.learn:notes:1.0.0
```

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

#### 2.1 Folders src/main/java

Maven follows a convention. Source code lives in `src/main/java`. Test code lives in `src/test/java`. `pom.xml` lives at the project root. You do not say where `App.java` is, unless you step outside the convention. The tool looks at the folder and finds the classes.

```text
notes/
  pom.xml
  src/main/java/App.java
  src/test/java/
```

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

The first time you run `mvn test`, Maven may download plugins and this jar. That needs a network. There is no property inside the `pom` that fetches its own text from the network. The tool downloads when the command runs. The cache lands in `~/.m2/repository`. The second time, the same jars are found there.

Razorpay compiles `src/main/java` with Maven and keep a test-scoped library out of the final jar. The `pom` above is a lesson file. It is not Razorpay's private pom.

#### 2.2 Commands compile test package

Three commands are enough to start. `-q` means quiet, so the long diary of progress stays hidden. The real work stays the same. On failure Maven still shows the error. Quiet does not mean "hide the mistake".

```bash
mvn -q compile
mvn -q test
mvn -q package
```

`compile` reads `src/main/java` and builds `.class` files in `target/classes`. Tests are not compiled. A dependency with `test` scope is not the main classpath of this step. `App` will compile here if it is in the right folder.

`package` builds a jar after the tests, often `target/notes-1.0.0.jar`. The name is built from `artifactId` and `version`. This jar contains the class of `App`. JUnit is not in this jar, because the scope was `test`. The customer should get this jar, not the whole `target` folder.

| Command | What happens |
| --- | --- |
| mvn -q compile | .class files from main source |
| mvn -q test | tests compile and run |
| mvn -q package | a jar is built |

#### 3.1 build file

`repositories` says where the jar will come from. `mavenCentral()` is the public place where JUnit lives. In `dependencies`, `testImplementation` is like the test scope. The string `org.junit.jupiter:junit-jupiter:5.11.0` is the same three parts that were written in Maven tags. One library, two ways to write it.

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

Razorpay pulls the same libraries with Gradle, with different syntax and the same source folders. The script above is a lesson. It is not Razorpay's private Gradle script.

#### 3.2 Same idea different syntax

| Maven | Gradle | Meaning |
| --- | --- | --- |
| mvn compile | gradlew compileJava | main classes |
| mvn test | gradlew test | tests |
| mvn package | gradlew jar | jar |

> Remember: a build tool builds the classpath and does compile, test, and package from one command. A coordinate is group:artifact:version. 1.0.0 is a release. 1.0.0-SNAPSHOT is still moving. Maven speaks XML, and Gradle speaks a script. Both use the folder src/main/java.

## Dry run

Coordinates prints com.learn:notes:1.0.0. That string is group, artifact, and version joined. App prints learn-app, the name the build would use. Neither file downloads a real library. They print the words the tool would read. When a chapter imports org.slf4j, the site build does the real fetch and puts those jars on the classpath.

## Common mistakes

- A jar in the git repo next to the source. Declare it.
- Two versions of the same artifact because two libraries asked for them. Read the tree.
- A compile that works in the IDE and fails in the build because the IDE had an extra jar.
- latest as a version. The next build is not the build you tested.

## Summary

- **1. Why build tools.** The classpath is the list of places where the JVM looks for classes.
- **2. Maven.** You do not say where `App.java` is, unless you step outside the convention.
- **3. Gradle.** Gradle also has a build file, often `build.gradle`.
- a build tool builds the classpath and does compile, test, and package from one command. A coordinate is group:artifact:version. 1.0.0 is a release. 1.0.0-SNAPSHOT is still moving. Maven speaks XML, and Gradle speaks a script. Both use the folder src/main/java.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why does a hand-written classpath start to break as soon as a new library arrives?

:::answer
**Answer:** A hand-written classpath starts to break as soon as a new library arrives because that list is maintained by hand. Every script, every teammate, and every jar the new library itself needs must be updated. Miss one jar and the JVM cannot load a class.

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
:::

2. What are the names of the three parts of `com.learn:notes:1.0.0`?

:::answer
**Answer:** The three parts of `com.learn:notes:1.0.0` are `groupId`, `artifactId`, and `version`. `com.learn` is the group, `notes` is the artifact, and `1.0.0` is the version. `groupId` is the family name, often a reversed domain. `artifactId` is this project's name. `version` is which release of that project you want.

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
:::

3. How is the promise of version `1.0.0-SNAPSHOT` different from `1.0.0`?

:::answer
**Answer:** `1.0.0-SNAPSHOT` promises a changing jar. A later build may replace the bytes stored under that same version string. `1.0.0` promises a release. Once published, those bytes are meant to stay frozen, so a build next week resolves the jar you tested.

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
:::

## Interview Q&A

:::qa
Why do you need a build tool when javac already exists?
---
`javac` turns one file into a class. The library jar, its jars, a separate classpath for tests, and the final package: if you write all of that in the command every time, one path will be wrong. The other laptop will not even have that path.
:::

:::qa
What do the three parts of a Maven coordinate mean?
---
`groupId` is the family, such as `com.learn`. `artifactId` is one thing in that family, such as `notes`. `version` is the number of that thing, such as `1.0.0`. The three together choose one build. People write it as `com.learn:notes:1.0.0`. `Coordinates.java` prints that string. The `pom` keeps the same three facts in tags. `modelVersion` `4.0.0` is a different thing.
:::

:::qa
Why is a SNAPSHOT version treated differently?
---
`1.0.0-SNAPSHOT` is a version that is still being built. Today's jar and tomorrow's jar can differ, even if the coordinate string looks the same. The tool can look for a new copy of a snapshot. `1.0.0` is a frozen release. What has been downloaded stays as it is.
:::

:::qa
What do mvn compile, test, and package do differently?
---
`compile` only turns main source into `.class` files. The program does not run, so `learn-app` is not printed by this command. `test` compiles test sources and runs them. JUnit does its work here. On an empty test folder the phase can run without any assertion. `package` builds a jar, such as `notes-1.0.0.jar`.
:::

:::qa
Why is the src/main/java convention there?
---
Maven and Gradle both treat this folder as the default source. Tests stay in `src/test/java`. You do not write every file's path in the `pom`. The tool knows the place. `App.java` is alone on this page, because the chapter compiles it directly. In a project, keep it at `src/main/java/App.java`.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Maven dependency mechanism](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html)
2. [Maven POM reference](https://maven.apache.org/pom.html)
3. [Gradle user guide](https://docs.gradle.org/current/userguide/userguide.html)
4. [Packages](https://docs.oracle.com/javase/tutorial/java/package/packages.html)
5. [javac](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)
6. [Getting started](https://docs.oracle.com/javase/tutorial/getStarted/index.html)
