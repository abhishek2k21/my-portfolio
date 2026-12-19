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

`.java` files ka folder teammate ko yeh nahi batata ki kaun se jars chahiye. Woh yeh bhi nahi batata ki kaun si class process start karti hai. Boot app ka pehla din isi dhoondh mein nikal jaata hai. Interviewer pom chahta hai, teen source folders, aur starter ka matlab. Asli job mein library program ki build file web starter maangti hai, isliye server compile ke saath aata hai.

## Definition

Maven build tool hai. Build tool woh program hai jo aapka code compile karta hai aur libraries laata hai. Uski `pom.xml` project ka naam rakhti hai aur libraries ki list. Starter ek dependency hai. Dependency ka matlab woh library hai jo aapka project maangta hai. Starter apne saath jars ka poora set le aati hai. Layout ek convention hai, matlab folders ka fixed rule. Production code `src/main/java` mein rehta hai. Settings `src/main/resources` mein. Tests `src/test/java` mein.

Chhota example: is course ki entry class `library ready` print karti hai. Aap use Boot ke start se pehle chala sakte ho, kyunki uske paas seedhi `main` method hai.

## How it works

### Pom

Project `learn/projects/spring-library` woh build hai jiske against yeh course compile hota hai. Iska parent `spring-boot-starter-parent` version `4.2.0` hai. Parent plugin versions chunta hai aur Java release ki settings. Child `java.version` 21 set karta hai. Yahi JDK yeh site chalati hai. Group `dev.learn` hai. Artifact `spring-library` hai. Yeh do naam, version ke saath, coordinates hain. Coordinates ka matlab woh pata hai jis se doosra project is library ko maang sake. Aap doosri naming scheme nahi ghadte. Ek project, ek group, ek artifact.

Do starters declare hain. `spring-boot-starter-webmvc` embedded server laata hai. Embedded ka matlab server aapki process ke andar chalta hai, alag install ki tarah nahi. Yahi starter woh annotations laata hai jo path ko method se milati hain. `spring-boot-starter-validation` woh checks laata hai jo aap request body pe rakhenge. Request body woh text hai jo caller bhejta hai. Test starter `spring-boot-starter-webmvc-test` ki scope `test` hai. Scope batati hai ki jar kab classpath pe hai. Yeh jar test ke time hai. Chalti hui service ke andar yeh nahi jaati. Service yahan woh program hai jo start hoke requests leti hai. Production mein ship hua test jar extra wazan hai, aur kabhi kabhi ek extra darwaza.

Maven woh jars Maven Central se download karta hai. Central woh public store hai jahan Java libraries rehti hain. Is project ka wrapper Central ke Google mirror se set hai. Mirror wahi files ki doosri copy hai. Food-order build bhi yahi mirror use karti hai, kyunki Apache wala host classrooms aur CI ko rate-limit karta hai. Aap jars commit nahi karte. Aap pom commit karte ho. Agli machine wrapper chalati hai aur wahi versions paati hai, kyunki parent unhe pin karta hai. Pin ka matlab version file mein likha hai, har machine apna version nahi chunti.

`LibraryMain` Boot application nahi hai. Woh entry point ki shape hai. `public` class, `main` method, ek stable line. Boot ki class aisi hi dikhegi, aur ek annotation jo container chapter jodta hai. Annotation yahan rakhna aisa shabd use karna hai jo aapne abhi seekha nahi. Line `library ready` yeh dikhati hai ki class chalti hai.

### Folders

`src/main/java` packages rakhta hai. Package class ka folder-naam hai, dot se likha. Yeh project `dev.learn.library` use karta hai. Disk ka folder isi naam se milna chahiye: `src/main/java/dev/learn/library`. `LibraryApplication` wahan rehti hai. Boot isi class ko start karega. Aap use agle container chapter mein khologe. `src/main/resources` `application.properties` rakhta hai. Woh file Java nahi hai. Boot use tab padhta hai jab process start hoti hai. Is project ki copy banner band karti hai aur logging band karti hai. Isliye sample programs ek number print kar sakte hain, logs ke beech dab kar nahi. Asli service log karti hai. Yahan ki khamoshi lesson ke liye hai.

`src/test/java` `LibraryApplicationTests` rakhta hai. Woh test container start karta hai aur check karta hai ki fee 40 hai. Aapne `@SpringBootTest` abhi nahi padha. Test isliye pada hai taaki site ki build fail ho agar project boot na ho. Aap tests baad ke chapter mein likhoge. Tab tak folder yaad rakho, aur yeh yaad rakho ki `mvn test` use chalata hai.

`StarterList` is course ke do starter names print karti hai, ek line pe ek. Woh yaaddasht hai, library class nahi. Pom asli list hai. Pom mein starter jodo aur dimaag se bhool jao, to pom jeetegi. Maven wahi file padhta hai.

| | pom.xml | src/main/java | src/main/resources | src/test/java |
| --- | --- | --- | --- | --- |
| Kya hai | Build file | Aapki classes | Settings aur woh files jo Boot padhta hai | Tests jo Maven chalata hai |
| Syntax | Pom ke andar `<dependency>` | `package dev.learn.library;` | `application.properties` | Class jiska naam Tests pe khatam ho |
| Kab use karo | Har library jo chahiye | Har class jo aap ship karo | Ports, log levels, prices | Har check jo build dohraye |
| Speed ya memory | Jars ek baar download hote hain aur cache hote hain | Jar mein compile | Startup pe load | Chalti service ke andar nahi |
| Common pitfall | Pom ki jagah jars commit karna | Folder jo package se na mile | File mein likha hua secret | Test jise aap haath se server chalao |

Kaun sa chunoon? Library chahiye to pom badlo. Class `src/main/java` mein rakho. Setting `src/main/resources` mein rakho. Repo mein jar mat chipkao. Wrapper aur pom hi poori setup hain. start.spring.io woh website hai jo yeh pom aapke liye likhti hai. Is course ne ek pehle se likh di hai, isliye pehle din aap form pe click karne ki jagah file padh sakte ho. Form wahi sawal poochti hai: Boot version, Java version, aur starters.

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

1. `LibraryMain` kya print karti hai, aur woh class abhi Boot application kyun nahi hai?

:::answer
library ready. Uske paas main method hai aur container wala annotation nahi. Boot ki launcher class ki shape wahi main hogi, aur annotation container chapter jodega. Line ab print karna entry point ko pehle se jaana-pehchana rakhta hai.
:::

2. `StarterList` kaun se do starters print karti hai, aur Maven asli list kahan padhta hai?

:::answer
webmvc aur validation. Maven unhe pom.xml se spring-boot-starter-webmvc aur spring-boot-starter-validation ke roop mein padhta hai. Test starter teesri dependency hai, scope test, isliye woh do-line list mein nahi hai aur service ki runtime classpath pe nahi hai.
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
