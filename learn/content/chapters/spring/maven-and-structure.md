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

Sirf `.java` files ka folder dekhkar teammate ko yeh pata nahi chalta ki kaun se jars chahiye ya kaun si class process start karti hai, isliye Boot app ka pehla din isi dhoondh mein nikal jaata hai. Interview mein aapse `pom.xml`, teenon source folders, aur starter ka matlab poocha jaata hai. Asli job mein library program ki build file web starter maangti hai, isliye server compile ke saath hi aa jaata hai.

## Definition

`pom.xml` ko ek restaurant ki supply list samjho aur teenon source folders ko labeled shelves—ek mein code, ek mein settings, aur ek mein tests—taaki naya developer turant sab dhoondh sake. Maven ek build tool hai jo aapka code compile karta hai aur zaroori libraries download karta hai; iski `pom.xml` file project ka naam aur libraries ki list rakhti hai. Starter ek curated dependency hai—dependency matlab woh library jo aapka project maangta hai—aur ek starter apne saath jars ka poora set aur auto-configuration hooks le aata hai. Project layout ek fixed folder convention hai: production code `src/main/java` mein, settings `src/main/resources` mein, aur tests `src/test/java` mein rehte hain.

Chhota example: is course ki entry class `library ready` print karti hai, aur aap use Boot ke start se pehle chala sakte ho kyunki uske paas seedhi `main` method hai.

## How it works

### Pom

Project `learn/projects/spring-library` woh build hai jiske against yeh course compile hota hai, aur iska parent `spring-boot-starter-parent` version `4.2.0` hai. Parent plugin versions aur Java release ki settings chunta hai, jabki child `java.version` 21 set karta hai—yahi JDK yeh site chalati hai. Group `dev.learn` aur artifact `spring-library` hai; version ke saath yeh dono naam coordinates kehlate hain, matlab woh pata jisse doosra project is library ko maang sake, isliye ek project ka ek hi group aur ek hi artifact rakha jaata hai.

Is pom mein do starters declare hain. `spring-boot-starter-webmvc` embedded server laata hai—embedded ka matlab server aapki process ke andar chalta hai, alag se install nahi karna padta—aur saath hi woh annotations bhi laata hai jo URL path ko method se jodti hain. `spring-boot-starter-validation` woh checks laata hai jo aap request body (caller ke bheje hue text) par lagayenge. Teesri dependency `spring-boot-starter-webmvc-test` ki scope `test` hai: scope batati hai ki jar kab classpath par rahegi, isliye yeh jar sirf test run ke time rehti hai aur chalti hui service mein nahi jaati, kyunki production mein test jar bhejna faltu ka wazan aur kabhi-kabhi ek extra security risk hai.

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

Version baseline saaf rakho: yeh `pom.xml` **Spring Boot 4.2.0** par chalta hai (`spring-boot-starter-webmvc`, `@WebMvcTest` `org.springframework.boot.webmvc.test.autoconfigure` mein), jabki **Spring Boot 3.x** interviews mein `spring-boot-starter-web` (`@WebMvcTest` `org.springframework.boot.test.autoconfigure.web.servlet` mein) hota hai. Dono `jakarta.*` use karte hain. Starters mein `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` bhi hoti hai, jisse Boot `@ConditionalOnClass` auto-configurations khud chalu karta hai—aur `--debug` ke saath app chalakar aap Conditions Evaluation Report dekh sakte ho.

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
- start.spring.io ko alag framework maan lena. Woh yahi layout likhti hai.

## Summary

- **Pom.** Parent Boot `4.2.0` hai, Java 21 hai, artifact `spring-library` hai.
- **Starters.** `webmvc` aur `validation` compile dependencies hain. Test starter test mein rehta hai.
- **Code.** `src/main/java` aur package `dev.learn.library` milne chahiye.
- **Settings.** `src/main/resources` `application.properties` rakhta hai.
- **Check.** `src/test/java` wahan hai jahan `mvn test` dekhta hai. Entry print `library ready` hai.

Aage inversion of control hai: ek chhota box jo fee store kare, taaki aapki gate `new` call karna band kare.

## Practice

1. Maan lo aap `pom.xml` mein `spring-boot-starter-actuator` jodte ho aur app ko `--debug` ke saath chalate ho. Maven starter ke saath kya karega, aur `--debug` kya print karega?

:::answer
Maven spring-boot-starter-actuator aur uske transitive jars Central se download karega (versions parent pom Boot 4.2.0 ke hisaab se align karega). --debug ke saath chalane par Conditions Evaluation Report print hoti hai, jo dikhati hai ki kaun si auto-configurations match huin (Positive matches) aur kaun si nahi (Negative matches).
:::

2. Agar aap `package dev.learn.billing;` wali class banakar use `src/main/java/dev/learn/library/` mein save kar dein, to Maven aur Boot mein kya tootega?

:::answer
Folder package declaration se match nahi karta. IDE tooling aur dev.learn.library par chalne wali Boot ki component scan dev.learn.billing ko subpackage nahi maanegi, isliye wahan ke beans miss ho jaayenge. Hamesha src/main/java/<package-path> ko package naam se milao.
:::

## Interview Q&A

:::qa
Boot project pe Maven kya karta hai?
---
Woh pom.xml padhta hai, starters aur unke jars download karta hai, src/main/java compile karta hai, src/main/resources copy karta hai, aur src/test/java se tests chalata hai. Parent spring-boot-starter-parent 4.2.0 jar versions chunta hai. Yeh course Java 21 set karta hai. Aap sirf pom commit karte ho, jars ko repo mein nahi daalte. Wrapper Maven Central ka Google mirror use karta hai, taaki download ek overloaded host pe na tike.
:::

:::qa
Starter kya hai?
---
Starter ek dependency hai jo jars ka set laati hai. spring-boot-starter-webmvc embedded server aur web annotations laata hai. Embedded ka matlab server aapki process ke andar chalta hai. spring-boot-starter-validation request body ke checks laata hai. Aap har transitive jar nahi likhte. Transitive jar woh hai jo starter khud maangta hai. Parent unke versions milata hai. Test scope wala starter, jaise spring-boot-starter-webmvc-test, sirf test run ke liye hai.
:::

:::qa
Folder package se kyun milna chahiye?
---
Compiler aur container dono class ko package aur naam se dhoondhte hain. package dev.learn.library src/main/java/dev/learn/library mein rehti hai. Folders alag hon to javac ek file ko zabardasti compile kar sakta hai, par Maven ka layout class ko wahan nahi rakhega jahan Boot ki scan use expect karti hai. Pehli class se milao. Is project ki LibraryApplication us rule pe chalti hai.
:::

:::qa
Settings kahan jaati hain, aur tests kahan?
---
Settings src/main/resources mein jaati hain, is project ke liye application.properties mein. Boot woh file startup pe padhta hai. Tests src/test/java mein jaate hain. mvn test unhe compile aur run karta hai. Woh service ke andar usi tarah package nahi hote jaise production code. Is project ka test check karta hai ki fee bean 40 kehti hai. Woh test likhna aap baad mein seekhoge. Aaj folder hi point hai.
:::

:::qa
start.spring.io kya hai?
---
Woh form hai jo yeh layout banati hai: Boot version, Java version, group, artifact, aur starters jo aap tick karte ho. Jo zip aap download karte ho woh pom aur teen folders hain. Is course ne spring-library check in kiya hai taaki lessons jaani hui Boot 4.2.0 build ke against compile hon. Website baad mein use karna wahi result hai. Woh doosra framework nahi hai.
:::

### Interview me ye bolo:

- "Spring Boot starter ek curated dependency bundle hai jiske transitive versions `spring-boot-starter-parent` align karta hai, aur yeh `AutoConfiguration.imports` ke zariye auto-configuration laata hai."
- "Maven standard layout follow karta hai: code `src/main/java` mein, `application.properties` `src/main/resources` mein, aur `test`-scope jars `src/test/java` mein."
- "Hamara project Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `jakarta.*`) par hai, jabki Spring Boot 3.x mein `spring-boot-starter-web` hota hai; `--debug` se Conditions Evaluation Report dikhti hai."
