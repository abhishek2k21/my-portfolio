---
title: Maven aur project layout
slug: maven-and-structure
section: spring
description: "Maven pom padhta hai, starters download karta hai, aur Boot project ka code teen fixed folders mein rakhta hai."
tags: [maven, starter, layout]
template: concept
code: java
---

## Why it matters

Shopping list socho. Aap kagaz pe "chawal, dal, tel" likhte ho. Doosra aadmi dukaan jaakar wahi cheezein la deta hai. `pom.xml` wahi list hai, aur Maven woh aadmi hai jo jars laata hai.

Sirf `.java` files ka folder dekhkar teammate ko yeh pata nahi chalta ki kaun se jars chahiye ya kaun si class process start karti hai, isliye Boot app ka pehla din isi dhoondh mein nikal jaata hai. Interview mein aapse `pom.xml`, teenon source folders, aur starter ka matlab poocha jaata hai. Asli job mein library program ki build file web starter maangti hai, isliye server compile ke saath hi aa jaata hai.

## Definition

Maven ek build tool hai jo aapka code compile karta hai aur zaroori libraries download karta hai; iski `pom.xml` file project ka naam aur libraries ki list rakhti hai. Starter ek dependency hai—dependency matlab woh library jo aapka project maangta hai—aur ek starter apne saath jars ka poora set le aata hai. Project layout ek fixed folder convention hai: production code `src/main/java` mein, settings `src/main/resources` mein, aur tests `src/test/java` mein rehte hain.

Chhota example: is course ki entry class `library ready` print karti hai, aur aap use Boot ke start se pehle chala sakte ho kyunki uske paas seedhi `main` method hai.

## How it works

### Pom

Project `learn/projects/spring-library` woh build hai jiske against yeh course compile hota hai, aur iska parent `spring-boot-starter-parent` version `4.2.0` hai. Parent plugin versions aur Java release ki settings chunta hai, jabki child `java.version` 21 set karta hai—yahi JDK yeh site chalati hai. Group `dev.learn` aur artifact `spring-library` hai; version ke saath yeh dono naam coordinates kehlate hain, matlab woh pata jisse doosra project is library ko maang sake, isliye ek project ka ek hi group aur ek hi artifact rakha jaata hai.

Is pom mein do starters declare hain. `spring-boot-starter-webmvc` embedded server laata hai—embedded ka matlab server aapki process ke andar chalta hai, alag se install nahi karna padta—aur saath hi woh annotations bhi laata hai jo URL path ko method se jodti hain. `spring-boot-starter-validation` woh checks laata hai jo aap request body (caller ke bheje hue text) par lagayenge. Teesri dependency `spring-boot-starter-webmvc-test` ki scope `test` hai: scope batati hai ki jar kab classpath par rahegi, isliye yeh jar sirf test run ke time rehti hai aur chalti hui service mein nahi jaati, kyunki production mein test jar bhejna faltu ka wazan aur kabhi-kabhi ek extra security risk hai.

Yeh asli pom hai, chhota karke. Kuch magic nahi hai: har jar ek line se shuru hoti hai jo aap padh sakte ho.

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version> <!-- is course ka Boot version -->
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
        <artifactId>spring-boot-starter-webmvc</artifactId> <!-- Boot 4 ka naam -->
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

Boot 3.x mein wahi web starter `spring-boot-starter-web` kehlata hai, aur test starter `spring-boot-starter-test` hai. Kaam wahi, naam purana. Boot 4 ka naam Boot 3 ke pom mein mat daalo; Maven use dhoondh nahi paayega.

Starter transitive jars bhi laata hai: woh jars jo woh khud maangta hai, jaise embedded server. Yeh chhupe nahi hain. `mvn dependency:tree` chalao, Maven poora tree print karta hai. Aap dekh sakte ho kaun sa starter kaun si jar laaya, aur parent ne kaun sa version chuna.

Maven yeh jars Maven Central se download karta hai, jo Java libraries ka public store hai. Is project ka wrapper Central ke Google mirror par set hai (mirror unhi files ki doosri copy hoti hai), aur food-order build bhi yahi mirror use karti hai kyunki Apache host classrooms aur CI ko rate-limit karta hai. Aap jars commit nahi karte, sirf `pom.xml` commit karte ho; agli machine wrapper chalati hai aur wahi versions paati hai kyunki parent unhe file mein pin kar deta hai taaki har machine apna alag version na chune.

`LibraryMain` abhi Boot application nahi hai, balki entry point ki wahi shape hai: ek `public` class jisme `main` method ek stable line print karti hai. Boot ki class bhi aisi hi dikhegi, bas uspar ek annotation lagti hai jo container chapter mein aayegi—abhi woh annotation rakhne ka matlab aisa shabd use karna hota jo aapne seekha nahi hai, jabki `library ready` print hona yeh dikhata hai ki class chalti hai.

### Folders

`src/main/java` packages rakhta hai, jahan package class ka folder-naam hota hai dot ke saath likha hua. Yeh project `dev.learn.library` use karta hai, isliye disk par folder bhi `src/main/java/dev/learn/library` hona chahiye, jahan `LibraryApplication` rehti hai aur jise Boot agle container chapter mein start karega. `src/main/resources` mein `application.properties` rehti hai, jo Java file nahi hai; Boot use startup par padhta hai, aur is project ki copy banner aur logging band rakhti hai taaki sample programs logs ke beech dabe bina ek saaf number print kar sakein (asli service log karti hai, yahan ki khamoshi sirf lesson ke liye hai).

`src/test/java` mein `LibraryApplicationTests` rehti hai, jo container start karke check karti hai ki fee 40 hai. Aapne `@SpringBootTest` abhi nahi padha hai, par yeh test isliye rakha hai taaki project boot na ho to site ki build fail ho jaaye; tests likhna aap baad ke chapter mein seekhoge, tab tak folder aur `mvn test` yaad rakho.

`StarterList` is course ke do starter names har line par print karti hai, jo sirf yaaddasht ke liye hai, koi library class nahi. Asli list `pom.xml` hi hai: agar aap pom mein starter jodo aur dimaag se bhool jao, to pom hi jeetegi kyunki Maven wahi file padhta hai.

| | pom.xml | src/main/java | src/main/resources | src/test/java |
| --- | --- | --- | --- | --- |
| Kya hai | Build file | Aapki classes | Settings aur woh files jo Boot padhta hai | Tests jo Maven chalata hai |
| Syntax | Pom ke andar `<dependency>` | `package dev.learn.library;` | `application.properties` | Class jiska naam Tests pe khatam ho |
| Kab use karo | Har library jo chahiye | Har class jo aap ship karo | Ports, log levels, prices | Har check jo build dohraye |
| Speed ya memory | Jars ek baar download hote hain aur cache hote hain | Jar mein compile | Startup pe load | Chalti service ke andar nahi |
| Common pitfall | Pom ki jagah jars commit karna | Folder jo package se na mile | File mein likha hua secret | Test jise aap haath se server chalao |

Kaun sa chunoon? Library chahiye to pom badlo, classes `src/main/java` mein rakho, settings `src/main/resources` mein rakho, aur repo mein jars mat daalo—wrapper aur pom hi poora setup hai. `start.spring.io` woh website hai jo yeh pom aur folders aapke liye bana deti hai (is course ne pehle se ek likh rakhi hai taaki pehle din aap form click karne ki jagah seedhe file padh sakein), aur wahan form bhi wahi sawal poochta hai: Boot version, Java version, aur starters.

## Example

Entry line, phir starters jo is course ne maange. Dono guess karo.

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

`LibraryMain` ke paas woh method hai jise JVM dhoondhti hai: `public static void main`. JVM woh program hai jo aapki compiled class chalata hai. Print ek line hai taaki baad ki Boot class container jod sake, aur "app start hui" ka matlab aapke dimaag mein wahi rahe. `StarterList` pehle `webmvc` likhti hai, phir `validation`, kyunki pom web starter pehle list karti hai. Test scope wala starter is list mein nahi hai. Woh production mein nahi chalta.

Khud try karo. `LibraryMain` kaun si line print karti hai, aur kaun sa starter us do-line list ka hissa nahi hai?

:::answer
library ready. Webmvc test starter list se bahar hai, kyunki uski scope test hai. webmvc aur validation do compile dependencies hain. Pom, print nahi, woh hai jo Maven download karta hai.
:::

## Common mistakes

- `.m2` cache ya jars ka `lib/` folder commit karna. Pom commit karo.
- `src/main/java` mein class rakhna jiska package folders se na mile.
- `application.properties` ko class ke bagal mein rakhna, `src/main/resources` mein nahi.
- Starter jodna aur scope bhoolna, isliye test library service mein ship ho.
- Har Spring jar ka version haath se edit karna. Parent unhe chunta hai.
- `spring-boot-starter-webmvc` ko Boot 3.x ke pom mein daalna. Boot 3.x mein use `spring-boot-starter-web` kehte hain.

## Summary

- **Pom.** Parent Boot `4.2.0` hai, Java 21 hai, artifact `spring-library` hai. Upar wala pom snippet hi asli list hai.
- **Starters.** `spring-boot-starter-webmvc` aur `spring-boot-starter-validation` compile dependencies hain. Boot 3.x mein web starter `spring-boot-starter-web` hai.
- **Dikhte jars.** Transitive jars magic nahi hain. `mvn dependency:tree` print karta hai kaun sa starter kaun si jar laaya.
- **Folders.** Code `src/main/java` mein, settings `src/main/resources` mein, tests `src/test/java` mein. Package aur folder milne chahiye.
- **Check.** `mvn test` tests chalata hai. Entry print `library ready` hai.

Aage inversion of control hai (chapter 3): ek chhota box jo fee store kare, taaki aapki gate `new` call karna band kare.

## Practice

1. Dost ke Boot 3.x project ke pom mein `spring-boot-starter-web` hai. Aap woh line is course ke Boot 4.2.0 pom mein copy karte ho. Kya badalna chahiye, aur starter kya laata hai?

:::answer
Naam badalkar spring-boot-starter-webmvc karo, yeh Boot 4 ka naam hai. Yeh embedded server aur web annotations laata hai. Boot 3.x ka naam Boot 3.x ke pom ke liye hai; har version wahi kaam ke liye apna starter naam use karta hai.
:::

2. `mvn dependency:tree` `spring-boot-starter-webmvc` ke neeche ek embedded server jar dikhata hai, par aapke pom mein server ki koi line nahi hai. Server direct dependency hai ya transitive, aur uska version kisne chuna?

:::answer
Woh transitive hai: starter ne use maanga, aapke pom ne seedha nahi. spring-boot-starter-parent 4.2.0 ne uska version chuna. Tree yeh dikha deta hai, isliye jar magic nahi hai.
:::

## Interview Q&A

:::qa
Boot project pe Maven kya karta hai?
---
Bolo: "Maven pom.xml padhta hai, starters aur unke jars download karta hai, src/main/java compile karta hai, aur src/test/java se tests chalata hai. Boot parent jar versions chunta hai."
:::

:::qa
Starter kya hota hai?
---
Bolo: "Starter ek dependency hai jo matching jars ka set laati hai. Jaise web starter embedded server aur web annotations laata hai."
:::

:::qa
Boot 3 aur Boot 4 mein web starter ka naam kya hai?
---
Bolo: "Boot 3.x mein woh spring-boot-starter-web hai. Is Boot 4.2.0 course mein woh spring-boot-starter-webmvc hai. Kaam wahi, naam naya."
:::

:::qa
Transitive dependencies kaise dekhte ho?
---
Bolo: "Main mvn dependency:tree chalata hoon. Woh har jar print karta hai, kaun sa starter use laaya, aur parent ne kaun sa version chuna. Kuch chhupa nahi hai."
:::

:::qa
Code, settings, aur tests kahan jaate hain?
---
Bolo: "Code src/main/java mein, settings src/main/resources mein, aur tests src/test/java mein jaate hain. Package ka naam folder path se milna chahiye."
:::
