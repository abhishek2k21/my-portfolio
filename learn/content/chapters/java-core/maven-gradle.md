---
title: Maven & Gradle
slug: maven-gradle
section: java-core
description: Why a build tool exists, a Maven pom, and the Gradle idea.
tags: [maven, gradle, build]
---

## Introduction

Ab tak aapne `javac File.java` aur `java File` chalaya hai. Ek file ke liye yeh kaafi hai. Jaise hi doosri library aati hai, command lambi ho jaati hai. Jar kahan hai, test ka jar alag kaise rahe, aur `jar` file kaise bane, yeh sab haath se likhna roz toot jaata hai. Build tool yeh kaam ek file mein likh kar dobara karta hai.

Is chapter mein teen sawal hain. Classpath dukh kyun deti hai, aur coordinate ka matlab kya hai? Maven folder `src/main/java` ko kaise maanta hai, aur `compile`, `test`, `package` kya karte hain? Gradle wahi idea doosre syntax mein kaise likhta hai? `SNAPSHOT` ko bhi yahin prose mein rakha hai, taaki version ka word aadha na reh jaaye.

Is page pe do chhoti Java files hain. Woh Maven ke bina bhi chalti hain, kyunki site har `.java` file ko akela compile karti hai. Asli project mein `App` `src/main/java` ke andar hota hai aur `pom.xml` uske bagal mein hota hai. Neeche `pom` XML hai, commands shell mein hain, aur Gradle ki file alag fence mein hai. In teeno ko Java program mat samajhna. Yeh build ki baat hai.

Backend job ka pehla din aksar yahi hota hai: repo kholo, `mvn test` ya `gradle test` chalao, dekho hari hai ya laal. Aapko tool ka pura antariksh yaad nahi karna. Aapko itna chahiye ki dependency kahan likhi hai, command kya karti hai, aur version `1.0.0` aur `1.0.0-SNAPSHOT` ek nahi hain.

## 1. Why build tools

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: build tool libraries ko coordinate se kheench kar classpath bana de.
en: Swiggy uses a build tool that pulls libraries by coordinate and builds the classpath. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Pull a library
subtitle: Jaise Swiggy build tool library kheenche
nodes: Coordinate | Cache | Classpath
captions: group artifact version | jar | ready to compile
pill: ok | tool fetches
step: 1. Pata likho | group, artifact, aur version ek library chunte hain | focus: 0
step: 2. Tool lata hai | Jar classpath pe aata hai, haath se path nahi | focus: 1
step: 3. Classpath | "Pull a library" mein Classpath aakhri stop hai, Cache ke baad. Neeche likha "ready to compile" batata hai ki is stop pe kya dekhna hai: Classpath ka matlab yahan ready to compile hai. | focus: 2
:::

### 1.1 Classpath pain

:::steps
title: Classpath pain
subtitle: Jaise Classpath pain ko chhote example se trace karo
nodes: java -cp . App | ClassNotFoundException | test | .java
captions: shuru | check | result | edge
pill: ok | trace
step: 1. java -cp . App | Classpath woh list hai jahan se JVM classes dhundhti hai. | focus: 0
step: 2. ClassNotFoundException | Ek folder ho to kaafi lagta hai. | focus: 1
step: 3. test | Doosri library aayi to aap uska jar path lagate ho. | focus: 2
step: 4. .java | Teesri library us jar ke andar se aur jars maangti hai. | focus: 3
:::

Classpath woh list hai jahan se JVM classes dhundhti hai. Ek folder ho to `java -cp . App` kaafi lagta hai. Doosri library aayi to aap uska jar path lagate ho. Teesri library us jar ke andar se aur jars maangti hai. Path galat hua, version galat hua, ya Windows aur Linux pe separator alag hua, to `ClassNotFoundException` aata hai. Yeh galti code mein nahi hoti. Yeh galti bag mein hoti hai.

Har developer apne laptop pe alag path rakhe, to project ek machine pe chalta hai aur doosri pe nahi. Build tool path ko aapse nahi maangta. Woh coordinate padhta hai, jar ko ek jaani hui jagah se lata hai, aur classpath khud banata hai. Aap business code likhte ho. Tool jars ki line sambhalta hai.

Test ki library ko program ke final jar mein nahi jaana chahiye. Customer ko JUnit nahi chahiye. Haath se aap do classpaths rakhoge: ek compile ke liye, ek test ke liye, ek package ke liye. Bhool jaoge to test class production jar mein chali jaayegi, ya test compile hi nahi hogi. Build tool ke scopes yahi bhool kam karte hain. `test` scope ka matlab hai: test chalao, package mein mat daalo.

Is site ka builder alag hai. Woh seekhne wali `.java` file ko akela `javac` karta hai, taaki chapter ka example bag ke bina dikhe. Asli repo mein aap wahi akela `javac` roz nahi chalate. Aap ek command chalate ho jo compile, test, aur package ko ek order mein karti hai. Woh command Maven ya Gradle hoti hai.

### 1.2 Coordinates

Coordinate teen hisson ka pata hai: `groupId`, `artifactId`, aur `version`. Socho library ka phone number. `groupId` company ya project ka parivaar hai, jaise `com.learn`. `artifactId` us parivaar ki ek cheez ka naam hai, jaise `notes`. `version` us cheez ka fixed number hai, jaise `1.0.0`. Teeno milkar ek hi build ko chunte hain.

```text
com.learn:notes:1.0.0
```

Colon se juda hua yahi shape log bolte hain. Maven ise XML ke tags mein likhta hai. Gradle ise ek string mein likhta hai. Dono usi pata ko dhundhte hain. Local cache mein jar pehle se ho to download nahi hota. Cache khali ho to pehli baar network se jar aata hai. Is chapter ka `pom` khud koi remote property use nahi karta. Version seedha tag mein likha hai.

`SNAPSHOT` us version ka naam hai jo abhi thirra nahi. `1.0.0-SNAPSHOT` ka matlab hai: yeh `1.0.0` banne se pehle ki moving copy hai. Aaj subah ka jar aur aaj shaam ka jar alag ho sakte hain, chahe version string same dikhe. Maven snapshot ke liye nayi copy dhundhta hai. Release `1.0.0` frozen hai. Jo kal download hua, wahi aaj bhi hai.

Seekhte waqt release version rakho, jaise neeche `1.0.0` aur JUnit ka `5.11.0`. Apni library ko jab tak aap roz badal rahe ho, tab `SNAPSHOT` us baat ko naam deta hai ki yeh abhi pakka release nahi. Production dependency mein doosre bande ka snapshot mat lagaao. Aaj test hari hoga, kal wahi coordinate doosra code le aayega. Repeatable build release version se banti hai.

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

## 2. Maven

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: maven se src/main/java compile kare aur test scope ki library ko final jar se bahar rakhe.
en: Netflix compiles src/main/java with Maven and keep a test-scoped library out of the final jar. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Maven commands
subtitle: Jaise Netflix Maven se library aur jar sambhale
nodes: Compile | Test | Package
captions: classes | tests | jar
pill: ok | one lifecycle
step: 1. Compile | Main source se class files bante hain | focus: 0
step: 3. Package | Jar banta hai, test library usme nahi jaati | focus: 2
step: 2. Test | "Maven commands" mein Test Compile aur Package ke beech hai. Neeche likha "tests" batata hai ki is stop pe kya dekhna hai: Test ka matlab yahan tests hai. | focus: 1
:::

### 2.1 Folders src/main/java

:::steps
title: Folders src/main/java
subtitle: Jaise Folders src/main/java ko chhote example se trace karo
nodes: src/main/java | src/test/java | pom.xml | App.java
captions: shuru | check | result | edge
pill: ok | trace
step: 1. src/main/java | Maven ek convention maanta hai. | focus: 0
step: 2. src/test/java | Source code mein hota hai. | focus: 1
step: 3. pom.xml | project ke root pe hota hai. | focus: 2
step: 4. App.java | Aap yeh batate nahi ki kahan hai, jab tak aap convention se bahar na jao. | focus: 3
:::

Maven ek convention maanta hai. Source code `src/main/java` mein hota hai. Test code `src/test/java` mein hota hai. `pom.xml` project ke root pe hota hai. Aap yeh batate nahi ki `App.java` kahan hai, jab tak aap convention se bahar na jao. Tool folder dekh kar classes dhundh leta hai.

```text
notes/
  pom.xml
  src/main/java/App.java
  src/test/java/
```

`App` is page pe akela dikhaya gaya hai, kyunki yahan har Java file alag compile hoti hai. Asli project mein wahi class `src/main/java/App.java` pe rahegi. Package line nahi hai, isliye default package hai. Badi service mein `package com.learn;` hoga aur folder `src/main/java/com/learn/` hoga. Abhi default package se idea saaf rehta hai.

`App` ek chhota method `add` dikhata hai aur do line print karta hai. Naam `learn-app` hai, taaki aap pehchaan lo yeh wahi project hai jiski baat build karta hai. `add(2, 3)` ka result `5` hai. Maven is method ko test se bula sakta hai. Is page pe test Java file nahi hai, kyunki woh agle chapter ka topic hai. Yahan sirf application class hai.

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

Pehli line project ka naam hai jo `main` ne chuna. Doosri line `2 + 3` hai. Build tool is output ko tab dikhata hai jab aap program chalate ho. `mvn compile` program nahi chalaata. Woh sirf `.class` banata hai. Farak yaad rakho. Compile tayyari hai. Run alag command hai, `java` se ya Maven ke exec plugin se. Is chapter ki teen commands mein run nahi hai. Compile, test, aur package hain.

`pom` neeche plain tags mein hai. `modelVersion` `4.0.0` Maven ke model ka number hai, aapki app ka version nahi. App ka version `1.0.0` hai. `groupId` aur `artifactId` wahi hain jo `Coordinates` ne print kiye. Dependency JUnit Jupiter `5.11.0` hai, scope `test`. Koi `<properties>` block nahi hai, isliye koi version door se resolve nahi hota. Number seedha likha hai.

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

`junit-jupiter` ek bundle hai jo test likhne ki API aur engine ko saath laata hai. Scope `test` ka matlab hai `src/test/java` ise dekh sakti hai. `src/main/java` ki `App` ise nahi dekhegi, aur final jar mein yeh library nahi jaayegi. Yahi woh bhool hai jo haath ki classpath roz karti thi. Tag ne use likh diya.

Pehli baar `mvn test` chaloge to Maven plugins aur yeh jar download kar sakta hai. Uske liye network chahiye. `pom` ke andar koi aisi property nahi jo khud network se apna text laaye. Download tool karta hai, jab command chalti hai. Cache `~/.m2/repository` mein pad jaati hai. Doosri baar wahi jars wahan se milte hain.

### 2.2 Commands compile test package

Teen commands kaafi hain shuru ke liye. `-q` quiet hai, taaki progress ki lambi diary chhup jaaye. Asli kaam wahi rehta hai. Failure pe Maven phir bhi error dikhata hai. Quiet ka matlab "galti chhupa do" nahi hai.

```bash
mvn -q compile
mvn -q test
mvn -q package
```

`compile` `src/main/java` ko padhta hai aur `target/classes` mein `.class` banata hai. Test compile nahi hota. Dependency jo `test` scope ki hai, woh is step ka main classpath nahi hai. `App` yahan compile ho jaayegi agar woh sahi folder mein ho.

`test` test code ko compile karta hai aur tests chalata hai. JUnit isi step mein kaam aata hai. Abhi `src/test/java` khali ho to Maven aksar yeh kehta hai ki koi test nahi mila, aur command safal ho sakti hai. Safal ka matlab "tests hare the" tab hota hai jab tests maujood hon. Khali folder pe yeh sirf itna hai ki tool ne test phase chala diya.

`package` test ke baad ek jar banata hai, aksar `target/notes-1.0.0.jar`. Naam `artifactId` aur `version` se banta hai. Is jar mein `App` ki class hoti hai. JUnit is jar mein nahi hota, kyunki scope `test` tha. Customer ko yahi jar dena hai, poora `target` folder nahi.

| Command | Kya hota hai |
| --- | --- |
| mvn -q compile | main source se .class |
| mvn -q test | tests compile aur run |
| mvn -q package | jar banta hai |

Teeno ek lifecycle ke hain. `package` andar se compile aur test ko bhi chala leta hai. Aap alag alag isliye dekh rahe ho taaki har naam ka matlab alag rahe. Roz ke kaam mein aksar `mvn test` kaafi hota hai. Release banani ho to `package` ya usse aage `install` aata hai. `install` jar ko local `~/.m2` mein rakh deta hai, taaki doosra project us coordinate ko use kar sake. Woh chaarvi command hai. Is page ki zaroori teen upar hain.

Agar `mvn` terminal mein nahi milta, to Maven install nahi hai ya PATH mein nahi hai. JDK alag se chahiye. Maven compiler nahi hai. Woh `javac` ko bulata hai. `java -version` aur Maven dono machine pe hone chahiye. Is chapter ko padhne ke liye command abhi chalana zaroori nahi. Unka kaam pehchaan lo.

## 3. Gradle

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: gradle se wahi libraries kheenche, syntax alag ho par folders same hon.
en: IRCTC pulls the same libraries with Gradle, with different syntax and the same source folders. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Same idea, other syntax
subtitle: Jaise IRCTC Gradle se bhi library kheenche
nodes: Script | Task | Jar
captions: build.gradle | test | artifact
pill: ok | same folders
step: 1. Coordinate likho | testImplementation wahi teen hisse rakhta hai | focus: 0
step: 2. Task chalao | compileJava, test, aur jar Maven ke naam se milte hain | focus: 1
step: 3. Jar | "Same idea, other syntax" mein Jar aakhri stop hai, Task ke baad. Neeche likha "artifact" batata hai ki is stop pe kya dekhna hai: Jar ka matlab yahan artifact hai. | focus: 2
:::

### 3.1 build file

:::steps
title: build file
subtitle: Jaise build file ko chhote example se trace karo
nodes: build.gradle | pom.xml | plugins | group
captions: shuru | check | result | edge
pill: ok | trace
step: 1. build.gradle | Gradle mein bhi ek build file hoti hai, aksar build.gradle. | focus: 0
step: 2. pom.xml | Woh ki tarah project ka pata aur dependencies rakhti hai. | focus: 1
step: 3. plugins | Yeh ek chhota script hai. | focus: 2
step: 4. group | batata hai ki Java ka support chahiye. | focus: 3
:::

Gradle mein bhi ek build file hoti hai, aksar `build.gradle`. Woh `pom.xml` ki tarah project ka pata aur dependencies rakhti hai. Syntax XML nahi hai. Yeh ek chhota script hai. `plugins` batata hai ki Java ka support chahiye. `group` `com.learn` hai aur `version` `1.0.0` hai. Artifact ka naam is chhoti file mein alag tag ki tarah nahi likha. Gradle aksar project folder ka naam, ya `settings.gradle` ka root name, artifact maan leta hai. Folder `notes` ho to coordinate `com.learn:notes:1.0.0` ban sakta hai, wahi teen hisse jo Maven ke `pom` mein seedha likhe hain.

`repositories` batata hai jar kahan se aayega. `mavenCentral()` woh public jagah hai jahan JUnit rehta hai. `dependencies` mein `testImplementation` test scope jaisa hai. String `org.junit.jupiter:junit-jupiter:5.11.0` wahi teen hissa hai jo Maven tags mein likha tha. Ek hi library, do likhne ke tareeke.

`test` block mein `useJUnitPlatform()` zaroori hai. Bina iske Gradle purane JUnit 4 runner ki taraf dekh sakta hai aur aapke JUnit 5 tests ko chhup kar "koi test nahi" keh sakta hai. Yeh bahut common atkaav hai. Is chapter ka `pom` Surefire ka version nahi likhta. Naye Maven pe JUnit 5 us default se chal jaata hai. Bahut purana Maven ho to plugin ko JUnit 5 ka runner chahiye. Gradle mein baat seedha likhi hai: `useJUnitPlatform()`. Chhoti line, badi shanti.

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

Yeh file bhi is page pe chalti nahi. Yeh dikhane ke liye hai. Isme koi remote property nahi jo version ko door se kheenche. Version string ke andar hai. Pehli build pe Gradle wrapper ya installed Gradle jars download karega. Wrapper `gradlew` script hai jo repo ke saath rehti hai, taaki sabke laptop pe Gradle ka version same ho. Job mein `gradlew test` zyada dikhega, global `gradle` kam.

Folder convention Maven se milti-julti hai: `src/main/java` aur `src/test/java`. Isliye `App.java` dono tools mein same jagah reh sakta hai. Badlaav build file ka hai, source tree ka nahi. Yahi wajah hai ki aap ek baar folders seekh lo, phir tool badle to bhi class ki jagah na bhoolo.

### 3.2 Same idea different syntax

:::steps
title: Same idea different syntax
subtitle: Jaise Same idea different syntax ko chhote example se trace karo
nodes: compile | test | package | compileJava
captions: shuru | check | result | edge
pill: ok | trace
step: 1. compile | Maven lifecycle ke naam fixed hain: compile, test, package. | focus: 0
step: 2. test | Gradle tasks ke naam rakhta hai. | focus: 1
step: 3. package | main code compile karta hai. | focus: 2
step: 4. compileJava | package jaisa jar banata hai. | focus: 3
:::

Maven lifecycle ke naam fixed hain: `compile`, `test`, `package`. Gradle tasks ke naam rakhta hai. `compileJava` main code compile karta hai. `test` tests chalata hai. `jar` package jaisa jar banata hai. Aap `./gradlew test` likhte ho. Andar Gradle dekhta hai ki `jar` se pehle compile hona chahiye, to woh order khud bana leta hai. Aapko teeno ko hamesha haath se chain nahi karna.

| Maven | Gradle | Matlab |
| --- | --- | --- |
| mvn compile | gradlew compileJava | main classes |
| mvn test | gradlew test | tests |
| mvn package | gradlew jar | jar |

Farak syntax ka hai aur thoda model ka. Maven XML aur ek lamba fixed lifecycle maanta hai. Gradle script aur tasks maanta hai. Dono coordinate se jar laate hain. Dono `src/main/java` ko source maante hain. Dono test library ko production jar se bahar rakh sakte hain. Aapko dono ke expert banne ki zaroorat nahi. Ek tool apni repo mein gehra karo. Doosre ko padh kar pehchaan lo.

`SNAPSHOT` Gradle mein bhi wahi shabd hai. Version `1.0.0-SNAPSHOT` changing version hai. Release `1.0.0` frozen hai. Jo baat Maven ke liye thi, woh yahan bhi hai: seekhne ki dependency pe release version rakho, apni adhoori library pe snapshot ka naam tab rakho jab aap sach mein roz badal rahe ho.

> Yaad rakho: build tool classpath banata hai aur ek command se compile, test, package karta hai. Coordinate `group:artifact:version` hai. `1.0.0` release hai. `1.0.0-SNAPSHOT` abhi hil raha hai. Maven XML bolta hai, Gradle script. Dono ka folder `src/main/java` hai.

## Summary

- **1. Why build tools.** Classpath woh list hai jahan se JVM classes dhundhti hai.
- **2. Maven.** Source code `src/main/java` mein hota hai.
- **3. Gradle.** Gradle mein bhi ek build file hoti hai, aksar `build.gradle`.
- build tool classpath banata hai aur ek command se compile, test, package karta hai. Coordinate `group:artifact:version` hai. `1.0.0` release hai. `1.0.0-SNAPSHOT` abhi hil raha hai. Maven XML bolta hai, Gradle script. Dono ka folder `src/main/java` hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Ek nayi library aate hi haath se classpath kyun tootne lagti hai?

:::answer
**Jawab:** Haath se likhi classpath nayi library aate hi tootne lagti hai, kyunki woh list haath se chalti hai. Har script, har saathi, aur har woh jar jo nayi library khud maangti hai, update hona chahiye. Ek jar chhoot jaaye to JVM class load nahi kar paati.

Classpath folders aur jars ki ordered list hai jise JVM class ka naam resolve karte waqt dhoondhti hai. Build tool coordinates padh kar yeh list banata hai. Jo aadmi jars type kare, use un jars ki zaroorat wale jars dikhte nahi.

`path` `notes.jar` se shuru hota hai, pehli line wahi hai. JUnit jodna `:junit.jar` chipkata hai. Doosri line `notes.jar:junit.jar`. Program sirf list badhti dikhata hai. Asli use mein JUnit ko aur jars chahiye. Haath ki list un naam ko tabhi jaanti hai jab koi type kare.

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

**Edges:** Khaali classpath sirf platform classes dekhti hai. Ek jar type karna aasaan hai. `null` entry jar nahi hai. Had woh transitive jar hai jise aap jaante nahi the: nayi library list pe hai, run phir bhi fail, kyunki doosri jar gayab hai.
:::

2. `com.learn:notes:1.0.0` ke teen hisson ke naam kya hain?

:::answer
**Jawab:** `com.learn:notes:1.0.0` ke teen hisse `groupId`, `artifactId`, aur `version` hain. `com.learn` group hai, `notes` artifact hai, `1.0.0` version hai.

`groupId` parivaar ka naam hai, aksar ulta domain. `artifactId` is project ka naam hai. `version` batata hai us project ki kaun si release chahiye. Repository teenon ko mila kar ek jar dhoondhti hai.

Pehli teen lines labels hain: `groupId`, `artifactId`, `version`. `group` `com.learn` hai, `artifact` `notes`, `version` `1.0.0`. Aakhri line unhe colon se jodti hai: `com.learn:notes:1.0.0`. `pom` wahi teen naam alag tags mein rakhta hai. Print wali line compact form hai.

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

**Edges:** Version gayab ho to coordinate poora nahi. Ek artifact ko group chahiye, warna repository mein unique nahi. Khaali artifact naam jar nahi chunega. Had version strings ko decimal samajhna hai: `1.10` aur `1.9` decimal numbers nahi. Poori version string rakho.
:::

3. `1.0.0-SNAPSHOT` aur `1.0.0` mein version ka wada alag kaise hai?

:::answer
**Jawab:** `1.0.0-SNAPSHOT` badalte jar ka wada hai. Baad ki build usi version string ke neeche bytes badal sakti hai. `1.0.0` release ka wada hai. Publish hone ke baad woh bytes frozen rehne chahiye, taaki agle hafte ki build wahi jar resolve kare jise aapne test kiya.

Suffix `SNAPSHOT` version ko abhi hilta hua mark karta hai. Bina us suffix ke version publish ke baad badalna nahi chahiye.

Chaar lines hain: `1.0.0-SNAPSHOT`, word `changing`, `1.0.0`, aur word `frozen`. Kuch download nahi hota. Lines har string ka wada hain. Lesson ki dependency frozen form use kare taaki do runs ke bytes same hon. Snapshot tab rakho jab sach mein apni library ka hilta hua build publish kar rahe ho.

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

**Edges:** Suffix na ho to version ko frozen maano. Ek snapshot coordinate kal alag bytes pe point kar sakta hai. Khaali version na release hai na snapshot. Had woh bug hai jo isliye gayab ho jaaye kyunki snapshot jar neeche se badal gayi.
:::

4. `src/main/java` aur `src/test/java` alag kyun hain?

:::answer
**Jawab:** `src/main/java` aur `src/test/java` isliye alag hain taaki ship hone wala code aur test code mix na hon. Main se jar banta hai. Test code test command compile aur run karti hai, aur customer ko diye jar mein nahi jaata.

Maven yeh folders convention se dhoondhta hai. File list tabhi dete ho jab convention chhod do. Test tree main code ko bula sakta hai. Main code test tree pe depend nahi kar sakta, warna product ko compile ke liye tests chahiye honge.

Pehli line `src/main/java`. Doosri line `src/test/java`. Application jaisi class pehle tree mein rehti hai. Jo check use bulaye, doosre tree mein.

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

**Edges:** Khaali test tree allowed hai. Test command ke paas phir chalane ko kuch nahi. Main mein ek class `compile` ke liye kaafi hai. Package line na ho to default package hai, chhota lesson use kar sakta hai, badi service nahi. Had test ko `src/main/java` mein daal dena hai: woh test ship ho jaayega.
:::

5. `mvn -q compile` program ko chala kar `learn-app` kyun nahi print karta?

:::answer
**Jawab:** `mvn -q compile` `learn-app` isliye nahi print karta kyunki `compile` sirf main sources ko `target/classes` mein `.class` files banata hai. `main` ko kabhi nahi bulata. `-q` progress log chhupata hai. Run ko nahi chhupata, kyunki run hai hi nahi.

`compile` tayyari hai. Run JVM ko class pe start karna hai, ya alag exec plugin. Is chapter ke teen naam compile, test, aur package hain. Kisi ka matlab "main bulao" nahi.

Jab yeh class launch ho, `main` `learn-app` likhta hai aur `add(2, 3)`, jo `5` hai. Woh do lines run ki shakal hain. `mvn -q compile` tab rukta hai jab `javac` class file likh chuka. Maven ki console mein `learn-app` nahi aata. Yeh lines tab dikhti hain jab koi class ko sach mein start kare.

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

**Edges:** Sources na hon to compile kuch nahi likhta aur program phir bhi nahi chalata. Ek class bhi sirf compile hoti hai. `compile` `null` main bhi nahi dhoondhta. Had yeh ummeed hai ki `package` run hai: `package` jar banata hai, `main` phir bhi nahi bulata.
:::

6. JUnit ki dependency pe `test` scope lagane se final jar mein kya nahi jaata?

:::answer
**Jawab:** `test` scope pe JUnit ki dependency final jar mein nahi jaati. `src/main/java` ke compile classpath pe bhi nahi. Test sources use dekh sakti hain. Jo jar ship hota hai, woh nahi dekh sakta.

Scope dependency ki boundary hai. `test` ka matlab tests compile aur run karne ke liye chahiye, application compile ya run karne ke liye nahi. Haath ki classpath aksar har step ke liye ek list rakhti hai, test library product mein wahin se ghus jaati hai.

Lines artifact `junit-jupiter`, scope `scope:test`, aur shipping result `in-final-jar:no` batati hain. Main code JUnit import nahi karta, isliye main compile ko woh jar nahi chahiye. `package` wale jar mein application classes hain, JUnit nahi.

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

**Edges:** Koi dependency na ho to jar mein sirf aapki classes. `compile` scope ki ek library app ke saath jaati hai. Khaali test tree test jar ko package mein nahi kheenchta. Had JUnit ko galti se main classpath pe chhod dena hai. `test` scope wahi boundary hai jo use bahar rakhti hai.
:::

7. Gradle mein `useJUnitPlatform()` bhoolne se JUnit 5 test chhup kyun sakta hai?

:::answer
**Jawab:** Gradle mein `useJUnitPlatform()` bhoolne se JUnit 5 test chhup sakta hai, kyunki `test` task purane JUnit 4 runner ko dhoondh sakta hai. Jupiter tests us runner ko nahi milte, isliye build keh sakta hai tests hain hi nahi, chahe methods disk pe hon.

JUnit 5 JUnit Platform pe chalta hai. `test` block ke andar `useJUnitPlatform()` Gradle ko woh engine use karne ko kehta hai. Source folders sahi hon, phir bhi is line ke bina tests andekhe reh sakte hain.

Lines `useJUnitPlatform` aur `junit5-visible` hain. Yeh do words jodne hain: `test` block ka method hi Jupiter methods ko dikhata hai. Yeh file Gradle nahi chalati. Switch record karti hai. Line ho to `test` `@Test` method dekh sakta hai. Bina line ke Jupiter-only project khaali dikhta hai.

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

**Edges:** Zero tests sach mein khaali result hai, platform line test gadhati nahi. Ek JUnit 4 test purane runner pe chal sakta hai. `null` test class woh failure nahi jo yeh sawal kehta hai. Had JUnit 5 class hai jiske saath platform line gayab ho: task green hai aur assertion chali hi nahi.
:::

## Assignment

Ek notebook page pe, ya ek khali folder mein, `notes` project ka tree likho. Root pe `pom.xml` ka woh chhota shape likho jo is chapter mein hai: `modelVersion` `4.0.0`, `groupId` `com.learn`, `artifactId` `notes`, `version` `1.0.0`. Dependency mat badlo. JUnit Jupiter `5.11.0` test scope pe hi rehne do.

`src/main/java/App.java` mein ek public class `App` likho jiska `main` `learn-app` print kare aur `2 + 3` ka result print kare. Test class is assignment mein zaroori nahi.

Rules:

- Java file ko is chapter ke andar doosri running file ki tarah mat samajhna. Yeh aapke folder ka kaam hai.
- `pom` mein version ko `<properties>` se mat kheenchna. Number seedha tag mein likho.
- Version `1.0.0` rakho. `SNAPSHOT` tab likhna jab aap jaan boojh kar moving build dikhana chahte ho. Is assignment mein release version hai.
- Agar machine pe Maven hai aur network hai, to `mvn -q compile` chala sakte ho. Nahi hai to tree aur files ka sahi hona kaafi hai.
- `App` ka output do line ho: `learn-app` phir `5`.

Bonus: bagal mein paanch line ka `build.gradle` likho jisme `group`, `version`, aur wahi JUnit `testImplementation` ho. `useJUnitPlatform()` mat bhoolna. Gradle install na ho to file likhna kaafi hai.

## Q&A

:::qa
Build tool kyun chahiye jab javac maujood hai?
---
`javac` ek file ko class bana deta hai. Library ka jar, uske jar, test ka alag classpath, aur final package, yeh sab aap har baar command mein likhoge to ek path galat hoga. Doosre laptop pe wahi path hoga bhi nahi. Build tool coordinate padh kar jars laata hai aur classpath khud banata hai.

Woh compile, test, aur package ko ek order mein chalata hai. Aapko yaad rehta hai command ka naam, har jar ka path nahi. Is site ke chhote examples bina tool ke isliye chalte hain kyunki unhe koi teesri library nahi chahiye. Asli repo mein tool default hai.
:::

:::qa
Maven coordinate ke teen hisson ka matlab kya hai?
---
`groupId` parivaar hai, jaise `com.learn`. `artifactId` us parivaar ki ek cheez hai, jaise `notes`. `version` us cheez ka number hai, jaise `1.0.0`. Teeno milkar ek build chunte hain. Log ise `com.learn:notes:1.0.0` likh kar bolte hain.

`Coordinates.java` yahi string print karta hai. `pom` wahi teen baatein tags mein rakhta hai. `modelVersion` `4.0.0` alag cheez hai. Woh Maven ke XML model ka number hai, aapki app ka version nahi. Dono `4.0.0` aur `1.0.0` ko ek mat padh lena.
:::

:::qa
SNAPSHOT version kyun alag maana jaata hai?
---
`1.0.0-SNAPSHOT` abhi ban raha version hai. Aaj ka jar aur kal ka jar alag ho sakte hain, chahe coordinate ki string same dikhe. Tool snapshot ke liye nayi copy dhundh sakta hai. `1.0.0` release frozen hai. Jo download ho chuka, wohi rehta hai.

Seekhne ki dependency pe release rakho, jaise JUnit `5.11.0`. Apni library roz badal rahe ho to snapshot us baat ko sach bolta hai. Production mein doosre ka snapshot lagana repeatable build todta hai. Kal wahi tests doosre code pe chalenge.
:::

:::qa
mvn compile, test, aur package alag kya karte hain?
---
`compile` sirf main source ko `.class` banata hai. Program run nahi hota, isliye `learn-app` is command pe print nahi hota. `test` test sources compile karta hai aur unhe chalata hai. JUnit yahin kaam aata hai. Khali test folder pe phase chal sakta hai bina kisi assertion ke.

`package` ek jar banata hai, jaise `notes-1.0.0.jar`. Test scope ki library us jar mein nahi jaati. `package` andar se compile aur test ko bhi chala leta hai. Roz `mvn test` kaafi hota hai. Release ka jar chahiye to `package` use karo. `-q` sirf progress chhupata hai, galti nahi.
:::

:::qa
src/main/java convention kyun hai?
---
Maven aur Gradle dono isi folder ko default source maante hain. Test `src/test/java` mein rehta hai. Aap har file ka path `pom` mein nahi likhte. Tool jagah jaanta hai. `App.java` is page pe akela hai, kyunki chapter use seedha compile karta hai. Project mein use `src/main/java/App.java` pe rakho.

Package lagoge to folder bhi usi hisaab se gehra hoga. `package com.learn` ka matlab folder `src/main/java/com/learn` hai. Default package is chapter ki chhoti misaal hai. Badi service mein package rakho, taaki naam takraayein nahi.
:::

:::qa
Gradle Maven se alag hokar bhi same kaam kaise karta hai?
---
Dono coordinate se jar laate hain, `src/main/java` padhte hain, aur test library ko alag rakhte hain. Maven yeh baat XML aur fixed lifecycle mein karta hai: `compile`, `test`, `package`. Gradle yeh baat `build.gradle` aur tasks mein karta hai: `compileJava`, `test`, `jar`.

JUnit 5 ke liye Gradle mein `useJUnitPlatform()` likhna mat bhoolna. Bina uske tests chhup sakte hain. Job mein aksar `./gradlew test` dikhega, taaki Gradle ka version repo wala ho. Ek tool gehra seekho. Doosre ki file ko padh kar coordinate pehchaan lo.
:::
