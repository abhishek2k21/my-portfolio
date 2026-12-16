---
title: "Maven aur Gradle"
slug: maven-gradle
section: java-core
description: "Build tool committed file padhta hai, libraries lata hai, compile karta hai, aur tests chala sakta hai."
tags: ["maven", "gradle", "build"]
code: java
template: concept
---

## Why it matters

Ek file pe `javac` kaafi hai. Doosri library aate hi jar kahan hai, kaun sa version hai, aur test kaise chale, yeh har machine pe haath se likhna padta hai. Build tool woh file padhta hai jo aap commit karte ho, libraries download karta hai, compile karta hai, aur tests chala sakta hai. Aap jars haath se paste nahi karte. Asli job mein naya laptop purani jar folder ke bina aata hai, aur committed `pom.xml` ya `build.gradle` usi coordinate se wahi library laata hai.

## Definition

Build tool ek aisi file padhta hai jo aap commit karte ho. English mein is tool ko build tool kehte hain. Woh file batati hai kaun si library chahiye. Tool us library ko download karta hai, code compile karta hai, aur test chala sakta hai. Aap jar ko project ke folder mein haath se copy nahi karte, kyunki agli machine ke paas woh file nahi hoti.

Chhota example: coordinate ke teen hisson ka naam `com.example`, `desk`, aur `1.0` hai. Pehla program wahi teen lines print karta hai. Yeh Maven chalana nahi hai. Yeh un teen naam ko alag dikhana hai.

## How it works

### Coordinate teen naam hai

Library ka pata teen hisson mein hota hai. `groupId` owner ka naam hai, jaise `com.example`. `artifactId` library ka naam hai, jaise `desk`. `version` kaun si edition hai, jaise `1.0`. Log inhe ek line mein `com.example:desk:1.0` bhi likhte hain. Program teen lines isliye print karta hai taaki har hissa alag dikhe. Version file mein isliye hota hai kyunki agli run ko pata ho kaun si edition thi. Version chat mein reh gaya aur file mein nahi, to doosri machine doosri edition le aa sakti hai.

Jar haath se paste karne pe commit mein version nahi hota. Folder mein ek file hoti hai jiska naam galat ho sakta hai. Doosra laptop woh file ke bina aata hai. Download isliye tool kare, kyunki coordinate committed file mein rehta hai aur jar machine ki cache mein aata hai. Cache ka matlab hai ek baar download, agli run usi copy ko use kare jab tak version na badle.

### Maven lifecycle fixed naam hai

Maven ki file `pom.xml` hai. Convention over configuration ka matlab hai normal project ko folder khud nahi sochna padta. Code `src/main/java` mein hota hai. Test `src/test/java` mein hota hai. `mvn test` har aise project pe wahi step hai. Wajah yeh hai ki naya aadmi lambi script padhe bina compile aur test chala sake.

Lifecycle phases ka order hai. `compile` main code compile karta hai. `test` test compile karta hai aur unhe chalata hai. `package` uske baad jar banata hai. Order ki wajah yeh hai ki test compiled class ke bina nahi chal sakta, aur fail test ke baad bana jar ship karne layak nahi maanna chahiye. `mvn test` lifecycle ko test tak chala kar rukta hai. Woh `package` nahi karta. `mvn package` test ko bhi chalata hai, kyunki package test ke baad aata hai.

Neeche ki teen lines example file hain. Yeh is page ka build nahi hai. Page inhe `mvn` se nahi chalata.

```text
<groupId>com.example</groupId>
<artifactId>desk</artifactId>
<version>1.0</version>
```

Doosra program `compile`, `test`, aur `ok` print karta hai. `ok` Maven ka phase naam nahi hai. Woh is page ka shabd hai ki order khatam hua. Asal phase `test` ke baad `package` hai. Program Maven ko call nahi karta, isliye log ki lambi line yahan nahi aati.

### Gradle task graph hai

Gradle ki file `build.gradle` hai. Plugin tasks laata hai. Java plugin compile aur test ke tasks jodta hai. Task ek tukda kaam hai. Task graph tasks aur un edges ka set hai jo batati hain kaun sa task pehle chale. `gradle test` test task chalata hai, aur woh tasks bhi jo test se pehle hone chahiye. Jis task tak koi edge nahi pahunchti, woh nahi chalta. Wajah yeh hai ki sirf task likh dena use graph mein nahi jodta. Aap edge likho, ya plugin edge likhe.

Gradle bhi Java plugin ke saath `src/main/java` use kar sakta hai. Folder ka idea share ho sakta hai. Farak file aur chunav ka hai. Maven fixed phase names chalata hai. Gradle us graph ko chalata hai jo aapne ya plugin ne joda. Gradle woh task skip kar sakta hai jiske inputs na badle hon. Yeh speed ka farak hai, alag result ka wada nahi. Maven jis phase ka naam aap do, woh phase chalta hai.

Dono tools mein aap build file commit karte ho, har jar nahi. Tool jar ek store se lata hai. Store versioned files ki jagah hai. Maven Central aisi public store hai. Is page pe na Maven chalta hai na Gradle. Dono programs plain Java hain, taaki JDK 21 akela unhe compile kar sake.

| | Maven | Gradle |
| --- | --- | --- |
| Kya hai | `pom.xml` aur fixed lifecycle | `build.gradle` aur task graph |
| Syntax | `groupId`, `artifactId`, `version`, `mvn test` | `plugins`, `tasks`, `gradle test` |
| Kab use karo | `compile`, `test`, `package` pehle se naam wale hon | Tasks aur edges khud likhne hon |
| Speed ya memory | Jar ek baar cache mein aata hai | Wahi cache, aur unchanged inputs pe task skip ho sakta hai |
| Common pitfall | `mvn test` ko jar bana lena. Woh test pe rukta hai | Task likhna aur graph se na jodna |

Kaun sa chunoon? Pehli library ke liye Maven chuno, kyunki convention over configuration mein `compile`, `test`, aur `package` ke naam pehle se hain. Gradle tab chuno jab task graph khud likhna ho.

## Example

Coordinate ke teen hisson ko alag lines chahiye. Output se pehle guess karo: doosri line kya hogi?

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

Pehli line `groupId` hai, `com.example`. Doosri line `artifactId` hai, `desk`. Teesri line `version` hai, `1.0`. Ek saath yahi `com.example:desk:1.0` hai. Program colon isliye nahi lagata kyunki har hissa alag line pe dikhna tha. Yeh download nahi hai. Koi jar is run mein nahi aayi.

Doosra program lifecycle ka order dikhata hai. Output se pehle guess karo: teesri line `package` hogi ya `ok`?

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

Pehli line `compile` hai. Doosri `test` hai. Teesri `ok` hai. `ok` phase ka naam nahi hai. Iska matlab yeh order khatam hua. Maven mein `test` ke baad wala phase `package` hai. `mvn test` us phase tak nahi jaata. Yeh program `mvn` call nahi karta, isliye Maven ka lamba log yahan nahi hai.

Khud try karo. Version `2.0` ho to teesri line kya hogi, aur `test` ke baad lifecycle ka asal phase kaun sa hai?

:::answer
Teesri line `2.0` hogi, kyunki version coordinate ka teesra hissa hai. `test` ke baad asal phase `package` hai. Program `ok` print karta hai, `package` nahi, kyunki yeh page Maven chalata nahi. `mvn test` package se pehle rukta hai. `mvn package` test ko bhi chalata hai, phir jar banata hai.
:::

## Common mistakes

- Jar haath se folder mein chipkana, phir agli machine pe woh file na hona.
- Version chat mein rakhna aur committed `pom.xml` mein na likhna.
- `mvn test` ko jar bana lena. Woh lifecycle test pe rok deta hai.
- Gradle mein task likh dena aur use graph se na jodna, isliye woh chalta hi nahi.
- Is page ke `pom` snippet ko aisa build samajhna jo yahan chal gaya. Woh example file hai.

## Summary

- **Build file.** Tool committed file padhta hai, library download karta hai, compile karta hai, aur test chala sakta hai.
- **Coordinate.** `groupId`, `artifactId`, aur `version` teen lines hain: `com.example`, `desk`, `1.0`.
- **Maven.** `pom.xml` convention follow karta hai, aur lifecycle `compile`, phir `test`, phir `package` hai.
- **Gradle.** `build.gradle` plugins se tasks lata hai, aur `gradle test` task graph chalata hai.
- **Yahan mvn nahi.** Dono programs plain Java hain, aur `pom` snippet example file hai, chala hua build nahi.

Agla chapter JUnit aur Mockito hai, jahan ek chhota check galat result pe fail kehta hai.

## Practice

1. `com.example`, `desk`, aur `1.0` mein kaun si line `artifactId` hai, aur teenon ko ek line mein kaise likhte hain?

:::answer
Doosri line `desk` artifactId hai. Pehli `groupId` hai aur teesri `version` hai. Ek line mein yahi `com.example:desk:1.0` likhte hain. Program teen lines isliye deta hai taaki har hissa alag dikhe. Yeh teen naam `pom.xml` mein bhi wahi hain, aur woh snippet is page pe chalta nahi.
:::

2. `mvn test` `package` kyun nahi karta, aur program ki teesri line `package` ki jagah `ok` kyun hai?

:::answer
`mvn test` lifecycle ko test phase tak le jaata hai aur rukta hai. `package` uske baad aata hai, isliye jar us command se nahi banta. Program `ok` print karta hai kyunki yeh page Maven nahi chalata. `ok` ka matlab order khatam hua. Asal agla phase `package` hai, aur `mvn package` test ke baad jar banata hai.
:::

## Interview Q&A

:::qa
Build tool woh kaam kya karta hai jo ek file ka javac nahi karta?
---
Ek file ka javac usi file ko compile karta hai. Build tool committed file padhta hai, usme likhi library download karta hai, compile karta hai, aur tests chala sakta hai. Aap jar haath se paste nahi karte, kyunki agli machine ke paas woh file nahi hoti. Version coordinate ke saath file mein rehta hai, isliye doosri run wahi edition le sakti hai.
:::

:::qa
Maven coordinate ke teen hisse kya hain?
---
groupId owner ka naam hai, jaise com.example. artifactId library ka naam hai, jaise desk. version edition hai, jaise 1.0. Ek line mein yeh com.example:desk:1.0 hai. Program inhe teen lines pe print karta hai taaki har hissa dikhe. Yeh teen naam pom.xml mein likhe jaate hain, aur woh file commit hoti hai.
:::

:::qa
Maven lifecycle mein compile test se pehle kyun hai?
---
Test compiled class ke bina nahi chal sakta, isliye compile pehle hai. test uske baad test code chalata hai. package test ke baad jar banata hai, taaki fail test wala jar ship na ho. mvn test test pe rukta hai aur package nahi karta. mvn package test ko bhi chalata hai, kyunki package us phase ke baad aata hai.
:::

:::qa
Gradle ka task graph Maven ke lifecycle se alag kaise hai?
---
Maven fixed phase names chalata hai: compile, phir test, phir package. Gradle tasks aur edges ka graph chalata hai. gradle test test task chalata hai aur woh tasks bhi jo usse pehle chahiye. Jis task tak edge nahi pahunchti, woh nahi chalta. Plugin aksar woh edges likh deta hai. Sirf task likh dena use graph mein nahi jodta.
:::
