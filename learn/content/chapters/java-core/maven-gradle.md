---
title: Maven & Gradle
slug: maven-gradle
section: java-core
description: Why a build tool exists, a Maven pom, and the Gradle idea.
tags: [maven, gradle, build]
---

## Why it matters

Ab tak aapne `javac File.java` aur `java File` chalaya hai. Ek file ke liye yeh kaafi hai. Jaise hi doosri library aati hai, command lambi ho jaati hai. Jar kahan hai, test ka jar alag kaise rahe, aur `jar` file kaise bane, yeh sab haath se likhna roz toot jaata hai. Build tool yeh kaam ek file mein likh kar dobara karta hai.

Is chapter mein teen sawal hain. Classpath dukh kyun deti hai, aur coordinate ka matlab kya hai? Maven folder `src/main/java` ko kaise maanta hai, aur `compile`, `test`, `package` kya karte hain? Gradle wahi idea doosre syntax mein kaise likhta hai? `SNAPSHOT` ko bhi yahin prose mein rakha hai, taaki version ka word aadha na reh jaaye.

Is page pe do chhoti Java files hain. Woh Maven ke bina bhi chalti hain, kyunki site har `.java` file ko akela compile karti hai. Asli project mein `App` `src/main/java` ke andar hota hai aur `pom.xml` uske bagal mein hota hai. Neeche `pom` XML hai, commands shell mein hain, aur Gradle ki file alag fence mein hai. In teeno ko Java program mat samajhna. Yeh build ki baat hai.

## Definition

Build tool compile karta hai, tests chalata hai, aur libraries laata hai. Maven pom.xml use karta hai. Dependency ke paas group, artifact, aur version hote hain, group:artifact:version likhe. Gradle build script use karta hai aur coordinate ka wahi idea. Tool jar ko local cache mein download karta hai. Aap jars ko haath se project mein copy nahi karte.

## Example

Brute force browser se jar download karta hai aur ummeed karta hai ki classpath har machine pe sahi ho. Better step coordinate declare karta hai aur tool ko fetch karne deta hai. Optimal build tests bhi chalata hai aur ek command use karta hai jo poori team share kare. Float karne wali version range brute surprise hai. Version pin karo. Is site pe SLF4J wahi idea hai: build slf4j-api aur slf4j-simple isliye laata hai kyunki source unhe import karta hai.

#### 1.2 Coordinates

```text
com.learn:notes:1.0.0
```

Neeche wala program coordinate ko print karta hai. Yeh Maven nahi chalta. Yeh sirf teen strings jodta hai, taaki aankh us shape ko pehchaan le.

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

Ek line hai, teen naam, do colons. `group` parivaar hai, `artifact` project hai, `version` release hai. Isi teeno ko agle section ka `pom` XML tags mein rakhta hai. Print wala program aur `pom` wala file alag hain. Program seekhne ke liye chalta hai. `pom` build tool ke liye hai.

Version number ko string samajh ke mat kaato. `1.10` aur `1.9` ko number ki tarah compare karoge to dhoka ho sakta hai, kyunki version ke hisse alag hote hain. Abhi itna kaafi hai: poori string hi coordinate ka hissa hai. `1.0.0` ko `1` mat likh dena.

#### 2.1 Folders src/main/java

Maven ek convention maanta hai. Source code `src/main/java` mein hota hai. Test code `src/test/java` mein hota hai. `pom.xml` project ke root pe hota hai. Aap yeh batate nahi ki `App.java` kahan hai, jab tak aap convention se bahar na jao. Tool folder dekh kar classes dhundh leta hai.

```text
notes/
  pom.xml
  src/main/java/App.java
  src/test/java/
```

`App` is page pe akela dikhaya gaya hai, kyunki yahan har Java file alag compile hoti hai. Asli project mein wahi class `src/main/java/App.java` pe rahegi. Package line nahi hai, isliye default package hai. Badi service mein `package com.learn;` hoga aur folder `src/main/java/com/learn/` hoga. Abhi default package se idea saaf rehta hai.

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

#### 2.2 Commands compile test package

Teen commands kaafi hain shuru ke liye. `-q` quiet hai, taaki progress ki lambi diary chhup jaaye. Asli kaam wahi rehta hai. Failure pe Maven phir bhi error dikhata hai. Quiet ka matlab "galti chhupa do" nahi hai.

```bash
mvn -q compile
mvn -q test
mvn -q package
```

`compile` `src/main/java` ko padhta hai aur `target/classes` mein `.class` banata hai. Test compile nahi hota. Dependency jo `test` scope ki hai, woh is step ka main classpath nahi hai. `App` yahan compile ho jaayegi agar woh sahi folder mein ho.

`package` test ke baad ek jar banata hai, aksar `target/notes-1.0.0.jar`. Naam `artifactId` aur `version` se banta hai. Is jar mein `App` ki class hoti hai. JUnit is jar mein nahi hota, kyunki scope `test` tha. Customer ko yahi jar dena hai, poora `target` folder nahi.

| Command | Kya hota hai |
| --- | --- |
| mvn -q compile | main source se .class |
| mvn -q test | tests compile aur run |
| mvn -q package | jar banta hai |

#### 3.1 build file

`repositories` batata hai jar kahan se aayega. `mavenCentral()` woh public jagah hai jahan JUnit rehta hai. `dependencies` mein `testImplementation` test scope jaisa hai. String `org.junit.jupiter:junit-jupiter:5.11.0` wahi teen hissa hai jo Maven tags mein likha tha. Ek hi library, do likhne ke tareeke.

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

Folder convention Maven se milti-julti hai: `src/main/java` aur `src/test/java`. Isliye `App.java` dono tools mein same jagah reh sakta hai. Badlaav build file ka hai, source tree ka nahi. Yahi wajah hai ki aap ek baar folders seekh lo, phir tool badle to bhi class ki jagah na bhoolo.

#### 3.2 Same idea different syntax

| Maven | Gradle | Matlab |
| --- | --- | --- |
| mvn compile | gradlew compileJava | main classes |
| mvn test | gradlew test | tests |
| mvn package | gradlew jar | jar |

`SNAPSHOT` Gradle mein bhi wahi shabd hai. Version `1.0.0-SNAPSHOT` changing version hai. Release `1.0.0` frozen hai. Jo baat Maven ke liye thi, woh yahan bhi hai: seekhne ki dependency pe release version rakho, apni adhoori library pe snapshot ka naam tab rakho jab aap sach mein roz badal rahe ho.

> Yaad rakho: build tool classpath banata hai aur ek command se compile, test, package karta hai. Coordinate `group:artifact:version` hai. `1.0.0` release hai. `1.0.0-SNAPSHOT` abhi hil raha hai. Maven XML bolta hai, Gradle script. Dono ka folder `src/main/java` hai.

## Dry run

Coordinates com.learn:notes:1.0.0 print karta hai. Woh string group, artifact, aur version ko jodti hai. App learn-app print karta hai, woh naam jo build use karta. Koi file asli library download nahi karti. Woh woh words print karti hain jo tool padhta. Jab chapter org.slf4j import karta hai, site build asli fetch karti hai aur un jars ko classpath pe rakhti hai.

## Common mistakes

- Source ke paas git repo mein jar. Use declare karo.
- Same artifact ke do versions kyunki do libraries ne unhe maanga. Tree padho.
- IDE mein chalta compile jo build mein fail ho kyunki IDE ke paas extra jar tha.
- Version ke roop mein latest. Agla build woh build nahi jo aapne test kiya.

## Summary

- **1. Why build tools.** Classpath woh list hai jahan se JVM classes dhundhti hai.
- **2. Maven.** Source code `src/main/java` mein hota hai.
- **3. Gradle.** Gradle mein bhi ek build file hoti hai, aksar `build.gradle`.
- build tool classpath banata hai aur ek command se compile, test, package karta hai. Coordinate `group:artifact:version` hai. `1.0.0` release hai. `1.0.0-SNAPSHOT` abhi hil raha hai. Maven XML bolta hai, Gradle script. Dono ka folder `src/main/java` hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Ek nayi library aate hi haath se classpath kyun tootne lagti hai?

:::answer
**Jawab:** Haath se likhi classpath nayi library aate hi tootne lagti hai, kyunki woh list haath se chalti hai. Har script, har saathi, aur har woh jar jo nayi library khud maangti hai, update hona chahiye. Ek jar chhoot jaaye to JVM class load nahi kar paati.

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

2. `com.learn:notes:1.0.0` ke teen hisson ke naam kya hain?

:::answer
**Jawab:** `com.learn:notes:1.0.0` ke teen hisse `groupId`, `artifactId`, aur `version` hain. `com.learn` group hai, `notes` artifact hai, `1.0.0` version hai. `groupId` parivaar ka naam hai, aksar ulta domain. `artifactId` is project ka naam hai. `version` batata hai us project ki kaun si release chahiye.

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

3. `1.0.0-SNAPSHOT` aur `1.0.0` mein version ka wada alag kaise hai?

:::answer
**Jawab:** `1.0.0-SNAPSHOT` badalte jar ka wada hai. Baad ki build usi version string ke neeche bytes badal sakti hai. `1.0.0` release ka wada hai. Publish hone ke baad woh bytes frozen rehne chahiye, taaki agle hafte ki build wahi jar resolve kare jise aapne test kiya.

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
Build tool kyun chahiye jab javac maujood hai?
---
`javac` ek file ko class bana deta hai. Library ka jar, uske jar, test ka alag classpath, aur final package, yeh sab aap har baar command mein likhoge to ek path galat hoga. Doosre laptop pe wahi path hoga bhi nahi. Build tool coordinate padh kar jars laata hai aur classpath khud banata hai.
:::

:::qa
Maven coordinate ke teen hisson ka matlab kya hai?
---
`groupId` parivaar hai, jaise `com.learn`. `artifactId` us parivaar ki ek cheez hai, jaise `notes`. `version` us cheez ka number hai, jaise `1.0.0`. Teeno milkar ek build chunte hain. Log ise `com.learn:notes:1.0.0` likh kar bolte hain. `Coordinates.java` yahi string print karta hai. `pom` wahi teen baatein tags mein rakhta hai. `modelVersion` `4.0.0` alag cheez hai.
:::

:::qa
SNAPSHOT version kyun alag maana jaata hai?
---
`1.0.0-SNAPSHOT` abhi ban raha version hai. Aaj ka jar aur kal ka jar alag ho sakte hain, chahe coordinate ki string same dikhe. Tool snapshot ke liye nayi copy dhundh sakta hai. `1.0.0` release frozen hai. Jo download ho chuka, wohi rehta hai. Seekhne ki dependency pe release rakho, jaise JUnit `5.11.0`.
:::

:::qa
mvn compile, test, aur package alag kya karte hain?
---
`compile` sirf main source ko `.class` banata hai. Program run nahi hota, isliye `learn-app` is command pe print nahi hota. `test` test sources compile karta hai aur unhe chalata hai. JUnit yahin kaam aata hai. Khali test folder pe phase chal sakta hai bina kisi assertion ke. `package` ek jar banata hai, jaise `notes-1.0.0.jar`.
:::

:::qa
src/main/java convention kyun hai?
---
Maven aur Gradle dono isi folder ko default source maante hain. Test `src/test/java` mein rehta hai. Aap har file ka path `pom` mein nahi likhte. Tool jagah jaanta hai. `App.java` is page pe akela hai, kyunki chapter use seedha compile karta hai. Project mein use `src/main/java/App.java` pe rakho.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Maven dependency mechanism](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html)
2. [Maven POM reference](https://maven.apache.org/pom.html)
3. [Gradle user guide](https://docs.gradle.org/current/userguide/userguide.html)
4. [Packages](https://docs.oracle.com/javase/tutorial/java/package/packages.html)
5. [javac](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)
6. [Getting started](https://docs.oracle.com/javase/tutorial/getStarted/index.html)
