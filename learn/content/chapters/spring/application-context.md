---
title: Application context
slug: application-context
section: spring
description: "ApplicationContext woh box hai jismein framework objects banata hai, aur getBean unmein se ek wapas deta hai."
tags: [application-context, bean, boot]
template: concept
code: java
---

## Why it matters

Front desk pe library register socho. Har book aate hi register mein likhi jaati hai. Aap book maango to desk nayi book nahi banata. Woh entry dhoondhkar wahi book deta hai. Context beans ke liye wahi register hai.

`TinyBox` mein fee tabhi store hoti thi jab `main` `put` call karti, par ek asli app har object ke liye `put` yaad nahi rakh sakti. Context un objects ko khud banata hai jin par marker laga hota hai, aur phir maangne par unhe type ke hisaab se de deta hai. Interview mein `ApplicationContext`, `getBean`, aur Boot start karne wale `main` ke baare mein poocha jaata hai. Asli job mein library process start hoti hai, context 40 ki ek fee sambhal kar rakhta hai, aur desk wahi fee padhti hai.

## Definition

`ApplicationContext` container ka box hai, aur bean woh object hai jise framework manage karta hai—use banata hai, store karta hai, aur maangne par wapas deta hai. `@SpringBootApplication` us starting class par lagta hai jiska package aur subpackages scan hote hain, matlab framework wahan ki classes padhkar unhe banata hai jin par marker laga ho. `SpringApplication.run` context banata hai, aur `getBean` stored object return karta hai.

Chhota example: context ek `FeeBean` banata hai aur `price()` 40 print karta hai—`main` `new FeeBean()` call nahi karti, balki context khud banata hai.

## How it works

### Start

`GateBoot` ek `public` class hai jisme `main` hai, aur yeh `dev.learn.library` package mein rehti hai (Maven chapter ke folder rule ke hisaab se). Class par laga `@SpringBootApplication` matlab config, auto-configuration, aur component scan (chapter 1), aur scan is package aur uske har subpackage ko dekhti hai, jaise `dev.learn.library.fees`. Scan ko `FeeBean` mil jaata hai kyunki woh isi file aur isi package mein hai aur us par `@Component` laga hai—`@Component` ka matlab hai ki is class ka ek object banao, isliye context khud constructor call karta hai aur aapko `new` nahi likhna padta.

Chaar `System.setProperty` lines isliye hain taaki sample ka output sirf price tak seemit rahe. Warna banner, startup line, aur logs `40` ke saath aa jaate, aur Boot versions ke beech woh output badal sakta hai. Asli service ko log karna chahiye, par exact output check karne wala lesson shor band rakhta hai. `spring.main.web-application-type` ko `none` isliye rakha gaya hai kyunki yeh program port par listen nahi karta—pom se web starter classpath par hai, isliye is property ke bina Boot aisa server start kar deta jise aap abhi use nahi kar rahe.

`SpringApplication.run` context return karta hai, jise try-with-resources se band kiya jaata hai (wahi pattern jo Java Core mein files ke liye use kiya tha) taaki process saaf tarah se ruke. Block ke andar `getBean(FeeBean.class)` type se bean maangta hai; us type ka ek hi component hai isliye call use return karti hai, aur `price()` 40 print karta hai kyunki method body 40 return karti hai (yeh number `main` ne pass nahi kiya).

### Ek bean, ek type

`DeskBoot` mein wahi startup ek alag component ke saath hai: `DeskBean.name()` `mess` return karta hai aur wahi print hota hai. Context scan use usi tarah dhoondh leta hai, aur aapko `new` nahi likhna padta. Agar ek hi type ke do components hote, to `getBean` chun nahi paata. Fail kab hota hai? Kisi doosre bean ko constructor mein woh type chahiye to injection point startup pe bharta hai, isliye startup fail hota hai. Sirf `main` type se `getBean` call kare to startup chal jaata hai aur woh lookup call fail hoti hai. Chapter 3 mein chunne ke liye `@Primary` aur `@Qualifier` aaye the.

`getBean` `TinyBox` ke `get` ka typed roop hai: class pass karne ki wajah se cast ki zaroorat nahi padti, jabki storage ka idea wahi hai—context instance ko sambhal kar rakhta hai, isliye usi run mein doosri `getBean` call bhi wahi instance deti hai. Scope chapter woh case dikhayega jahan har request par naya object banta hai. Print mein object ki identity mat daalo, balki price ya naam print karo kyunki woh values har run mein stable rehti hain.

Context woh objects bhi banata hai jo aapne nahi likhe, jaise Boot ke apne internal hisse jo parent pom aur web starter laate hain. Aapka kaam scanned package ya uske subpackage mein fee aur desk likhna hai; parent ya sibling package ki class, jaise `dev.learn.other`, is scan ko dikhai nahi deti jab tak aap scan widen na karo.

| | TinyBox | ApplicationContext | main mein `new` |
| --- | --- | --- | --- |
| Kya hai | Map jo aap bharte ho | Box jo Boot start karta hai | Aap har object banate ho |
| Syntax | `box.put` phir `box.get` | `getBean(FeeBean.class)` | `new FeeBean()` |
| Kab use karo | Idea dekhne ke liye | Asli program | Class jiske collaborators na hon |
| Speed ya memory | Ek map, objects jo aapne banaye | Process ke liye ek context | Har call pe object agar aap aise likho |
| Common pitfall | `put` bhoolna | Ek type ke do beans | Class phir bhi helpers chhupati hai |

Kaun sa chunoon? Application code mein context par bharosa karo—yeh woh box hai jo constructors bhi khud call karta hai, jabki `TinyBox` sirf haath se bhara ek picture tha. Is chapter mein `main` ke andar `getBean` ek baar call kiya gaya hai taaki aap object ko wapas aate dekh sakein, par jaldi hi aap apni classes mein `getBean` call karna band kar denge aur helpers ko constructor parameters ke roop mein paayenge.

## Example

Context se fee, phir desk ka naam. Lines guess karo.

```java GateBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class GateBoot {
    public static void main(String[] args) {
        // quiet start, then the fee the context built
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(GateBoot.class, args)) {
            FeeBean fee = ctx.getBean(FeeBean.class);
            System.out.println(fee.price());
        }
    }
}

@Component
class FeeBean {
    int price() {
        return 40;
    }
}
```

**Expected output**

```output
40
```

```java DeskBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class DeskBoot {
    public static void main(String[] args) {
        // the context builds DeskBean; main does not call new
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(DeskBoot.class, args)) {
            DeskBean desk = ctx.getBean(DeskBean.class);
            System.out.println(desk.name());
        }
    }
}

@Component
class DeskBean {
    String name() {
        return "mess";
    }
}
```

**Expected output**

```output
mess
```

`run` context banata hai aur use return karta hai. `getBean` us type ka ek component dhoondhta hai. `FeeBean.price` 40 hai kyunki woh method body hai. `main` ne yeh value pass nahi ki. `DeskBean.name` `mess` hai isi wajah se. Properties banner aur logs ko print se bahar rakhti hain. Print ho jaane pe context band karo. Gayab component `getBean` ko throw karata hai, aur yeh site run fail karti hai. Yahan dono classes maujood hain aur scan hoti hain.

Khud try karo. `GateBoot` mein `new FeeBean()` kaun call karta hai, aur kya print hota hai?

:::answer
Source mein koi new FeeBean() nahi karta. Context karta hai, @Component ki wajah se, SpringApplication.run ke dauran. Print 40 hai. getBean sirf object dhoondhta hai. Annotation gayab hoti to getBean throw karta aur 40 na hota.
:::

## Common mistakes

- `new FeeBean()` call karna aur use `@Component` bhi maanna, phir yeh sochna ki aap kaun sa object pakde ho.
- Ek type ki do `@Component` classes bina `@Primary` ya `@Qualifier` ke, isliye injection ya `getBean` chun nahi pata.
- Application ke package tree ke bahar component. Subpackages scan hote hain; sibling package nahi hota.
- Chhote program mein context band karna bhoolna, isliye process baithi rehti hai.
- Sample mein banner chhod dena jiska expected output ek number hai.
- `getBean` ko har class ka style maan lena. Is lesson mein woh `main` ka hai. Aage constructors lete hain.

## Summary

- **Context.** `SpringApplication.run` box banata hai aur use return karta hai. Bean woh object hai jise framework sambhalta hai.
- **Scan.** `@SpringBootApplication` `dev.learn.library` aur uske subpackages scan karti hai. Sibling package scan nahi hota.
- **Lookup.** `getBean(FeeBean.class)` fee return karta hai. Print 40 hai. `DeskBean.name()` `mess` print karta hai.
- **Ambiguity ki timing.** Ek type ke do beans startup pe fail karte hain agar injection point ko woh chahiye, ya `getBean` call pe agar sirf `main` dhoondhti hai.
- **Khamoshi.** Chaar properties sample output se logs bahar rakhti hain.

Aage `@Service`, `@Repository`, aur `@Controller` usi tarah ke bean ke naam hain, taaki padhne wala layer dekh sake (chapter 5).

## Practice

1. Application class `dev.learn.library` mein hai. Ek `@Component` class `ClockBean` `dev.learn.library.time` mein hai, aur doosri `@Component` `dev.learn.other` mein hai. Scan kaun si banayegi?

:::answer
ClockBean banegi, kyunki dev.learn.library.time scanned package ka subpackage hai. dev.learn.other wali class sibling package mein hai, isliye scan use nahi dekhti.
:::

2. Do `Fee` beans hain. Koi doosra bean `Fee` inject nahi karta. Sirf `main` `getBean(Fee.class)` call karti hai. Startup fail hoga, ya lookup fail hogi?

:::answer
Lookup fail hogi. Startup chal jaayega kyunki startup pe kisi injection point ko Fee nahi chahiye. main ki getBean call do beans mein chun nahi sakti, isliye woh call throw karti hai. Chunne ke liye @Primary ya @Qualifier lagao (chapter 3).
:::

## Interview Q&A

:::qa
ApplicationContext kya hai?
---
Bolo: "Woh container hai jo beans banata, store karta, aur deta hai. SpringApplication.run use banata hai, aur getBean type se bean return karta hai."
:::

:::qa
@SpringBootApplication kya karti hai?
---
Bolo: "Woh @SpringBootConfiguration, @EnableAutoConfiguration, aur @ComponentScan ko jodti hai. Scan main package aur uske subpackages ko dekhti hai."
:::

:::qa
Ek type ke do beans kab fail karte hain?
---
Bolo: "Constructor ko woh type chahiye to injection point bharte waqt startup fail hota hai. Sirf main getBean call kare to woh lookup call fail hoti hai. @Primary ya @Qualifier chunav fix karta hai."
:::

:::qa
getBean main mein kyun, har class mein kyun nahi?
---
Bolo: "main kinara hai, wahan ek lookup theek hai. Classes ke andar constructor injection dependencies ko dikhata hai aur test aasaan rakhta hai."
:::

:::qa
Ek component ban nahi raha. Kya check karoge?
---
Bolo: "Main check karta hoon annotation hai ya nahi, aur class main package ya subpackage mein hai ya nahi. Sibling package scan ke bahar hota hai."
:::
