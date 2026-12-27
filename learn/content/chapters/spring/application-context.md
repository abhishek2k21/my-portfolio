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

`TinyBox` mein fee tabhi store hoti thi jab `main` `put` call karti, par ek asli app har object ke liye `put` yaad nahi rakh sakti. Context un objects ko khud banata hai jin par marker laga hota hai, aur phir maangne par unhe type ke hisaab se de deta hai. Interview mein `ApplicationContext`, `getBean`, aur Boot start karne wale `main` ke baare mein poocha jaata hai. Asli job mein library process start hoti hai, context 40 ki ek fee sambhal kar rakhta hai, aur desk wahi fee padhti hai.

## Definition

Ek school ke central supply room ko socho jahan staff subah hi projectors banakar label ke saath store kar leta hai, aur jab koi classroom maange to sahi projector de deta hai. `ApplicationContext` container ka box hai, aur bean woh object hai jise framework manage karta hai—use banata hai, store karta hai, aur maangne par wapas deta hai. `@SpringBootApplication` us starting class par lagta hai jiska package aur uske subpackages scan hote hain, matlab framework wahan ki classes padhkar unhe banata hai jin par marker laga ho. `SpringApplication.run` context banata hai, aur `getBean` stored object return karta hai.

Chhota example: context ek `FeeBean` banata hai aur `price()` 40 print karta hai—`main` `new FeeBean()` call nahi karti, balki context khud banata hai.

## How it works

### Start

`GateBoot` ek `public` class hai jisme `main` hai, aur yeh `dev.learn.library` package mein rehti hai (Maven chapter ke folder rule ke hisaab se). Class par laga `@SpringBootApplication` teen annotations ka shortcut hai: `@SpringBootConfiguration` (configuration source mark karta hai), `@EnableAutoConfiguration` (starters ki `AutoConfiguration.imports` padhkar default beans banata hai), aur `@ComponentScan` (`dev.learn.library` **aur uske saare subpackages**, jaise `dev.learn.library.fee`, ko `@Component` ke liye scan karta hai). Scan ko `FeeBean` mil jaata hai kyunki woh `dev.learn.library` mein hai aur us par `@Component` laga hai—context khud constructor call karta hai aur aapko `new` nahi likhna padta.

Auto-configuration conditional annotations use karti hai taaki Boot sirf zaroorat par defaults banaye—jaise `@ConditionalOnClass` check karta hai ki library classpath par hai ya nahi, aur `@ConditionalOnMissingBean` peeche hat jaata hai agar aapne apna bean define kar diya ho. Agar kabhi check karna ho ki koi bean kyun bana ya nahi bana, to `--debug` ke saath app chalakar Conditions Evaluation Report dekh sakte ho:

```java
// concept-model
@AutoConfiguration
@ConditionalOnClass(FeeCalculator.class)
class FeeAutoConfiguration {
    @Bean
    @ConditionalOnMissingBean
    FeeCalculator defaultFee() {
        return new FeeCalculator(40);
    }
}
```

Chaar `System.setProperty` lines isliye hain taaki sample ka output sirf price tak seemit rahe. Warna banner, startup line, aur logs `40` ke saath aa jaate, aur Boot versions ke beech woh output badal sakta hai. Asli service ko log karna chahiye, par exact output check karne wala lesson shor band rakhta hai. `spring.main.web-application-type` ko `none` isliye rakha gaya hai kyunki yeh program port par listen nahi karta—pom se web starter classpath par hai, isliye is property ke bina Boot aisa server start kar deta jise aap abhi use nahi kar rahe.

`SpringApplication.run` context return karta hai, jise try-with-resources se band kiya jaata hai (wahi pattern jo Java Core mein files ke liye use kiya tha) taaki process saaf tarah se ruke. Block ke andar `getBean(FeeBean.class)` type se bean maangta hai; us type ka ek hi component hai isliye call use return karti hai, aur `price()` 40 print karta hai kyunki method body 40 return karti hai (yeh number `main` ne pass nahi kiya).

### Ek bean, ek type, aur lifecycle callbacks

`DeskBoot` mein wahi startup ek alag component ke saath hai: `DeskBean.name()` `mess` return karta hai aur wahi print hota hai. Context scan use usi tarah dhoondh leta hai, aur aapko `new` nahi likhna padta. Agar ek hi type ke do components hon to kya hoga? Dono alag bean names se context mein reh sakte hain, aur Spring `NoUniqueBeanDefinitionException` **injection point par** (startup ke dauran, agar koi bean bina `@Primary` ya `@Qualifier` ke us type ko inject kare) ya **lookup time par** (jab `ctx.getBean(FeeBean.class)` type se call ho) throw karta hai.

Spring bean ke lifecycle callbacks bhi chalata hai. Bean construct hone aur dependencies inject hone ke baad Spring `@PostConstruct` (`jakarta.annotation.PostConstruct`), phir `InitializingBean.afterPropertiesSet()`, aur context band hone par `@PreDestroy` (`jakarta.annotation.PreDestroy`) aur `DisposableBean.destroy()` chalata hai. (Har bean ki initialization ke aas-paas cross-cutting hooks ke liye Spring `BeanPostProcessor` use karta hai.)

```java
// concept-model
@Component
class CacheWarmup {
    @PostConstruct
    void init() { System.out.println("warmed"); }

    @PreDestroy
    void cleanup() { System.out.println("closed"); }
}
```

`getBean` `TinyBox` ke `get` ka typed roop hai: class pass karne ki wajah se cast ki zaroorat nahi padti, jabki storage ka idea wahi hai—context instance ko sambhal kar rakhta hai, isliye usi run mein doosri `getBean` call bhi wahi instance deti hai. Scope chapter woh case dikhayega jahan har request par naya object banta hai. Print mein object ki identity mat daalo, balki price ya naam print karo kyunki woh values har run mein stable rehti hain.

Context woh objects bhi banata hai jo aapne nahi likhe, jaise Boot ke apne internal hisse jo parent pom aur web starter laate hain. Aapka kaam `dev.learn.library` ya uske subpackages mein fee aur desk likhna hai; sibling package jaise `dev.learn.other` ki class default scan ko dikhai nahi deti jab tak aap `@ComponentScan` widen na karo.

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
- Ek type ki do `@Component` classes, isliye `getBean` chun nahi pata.
- Application ke package ke bahar component, jahan yeh scan nahi dekhti.
- Chhote program mein context band karna bhoolna, isliye process baithi rehti hai.
- Sample mein banner chhod dena jiska expected output ek number hai.
- `getBean` ko har class ka style maan lena. Is lesson mein woh `main` ka hai. Aage constructors lete hain.

## Summary

- **Context.** `SpringApplication.run` box banata hai aur use return karta hai.
- **Nishaan.** `@SpringBootApplication` `dev.learn.library` scan karti hai. `@Component` banne ko kehta hai.
- **Lookup.** `getBean(FeeBean.class)` fee return karta hai. Print 40 hai.
- **Naam.** `DeskBean.name()` `mess` print karta hai. `main` ne `new` nahi kiya.
- **Khamoshi.** Chaar properties sample output se logs bahar rakhti hain.

Aage `@Service` aur `@Repository` usi tarah ke bean ke naam hain, taaki padhne wala layer dekh sake.

## Practice

1. Maan lo aap `FeeBean` ko `dev.learn.library.billing` (jo `dev.learn.library` ka subpackage hai) mein move karte ho aur ek `@PostConstruct` method jodte ho jo `"ready"` print karti hai. Kya `@SpringBootApplication` use phir bhi dhoondhega, aur `"ready"` kab print hoga?

:::answer
Haan—@SpringBootApplication par laga @ComponentScan dev.learn.library aur uske saare subpackages (jaise dev.learn.library.billing) ko scan karta hai. "ready" SpringApplication.run() ke dauran print hoga, FeeBean banne aur dependencies inject hone ke turant baad, getBean se pehle. (Iske ulat, dev.learn.other jaisa sibling package miss ho jaayega.)
:::

2. Maan lo do `@Component` classes ek hi `FeeRule` interface implement karti hain, aur startup par koi bhi `FeeRule` ko inject nahi karta. `NoUniqueBeanDefinitionException` kab aayega?

:::answer
Yeh lookup time par aayega jab ctx.getBean(FeeRule.class) call hoga—uske pehle nahi. Agar koi doosra bean constructor mein bina @Primary ya @Qualifier ke FeeRule inject kare, to startup (injection point) par hi fail ho jaayega.
:::

## Interview Q&A

:::qa
ApplicationContext kya hai?
---
Woh ek chalti hui process ka objects ka box hai. Bean ek object hai jise framework sambhalta hai. SpringApplication.run use us class se banata hai jo aap pass karte ho, yahan GateBoot ya DeskBoot. getBean type se ek bean return karta hai. TinyBox ko fee put karni padti thi. Context FeeBean isliye banata hai kyunki @Component hai aur package scan @SpringBootApplication se chali. Try-with-resources mein context band karna chhote program ko saaf khatam karta hai.
:::

:::qa
Yahan @SpringBootApplication kya karti hai?
---
Yeh @SpringBootConfiguration, @EnableAutoConfiguration, aur @ComponentScan ko jodti hai. Yeh starting class mark karti hai, starter auto-configurations (@ConditionalOnClass aur @ConditionalOnMissingBean ke saath) chalu karti hai, aur dev.learn.library ke saath uske saare subpackages scan karti hai. Sibling package jaise dev.learn.other ki class miss ho jaati hai jab tak scan widen na ho.
:::

:::qa
Logging properties kyun set hain?
---
Boot standard output pe banner aur startup logs print karta hai. Jo lesson akeli line 40 expect kare woh fail hota agar woh lines hoti, aur lines releases ke beech badal sakti hain. banner-mode off, root logging OFF, web-application-type none, aur log-startup-info false print ko price ya naam chhod dete hain. Asli service log karti hai. Khamoshi exact sample ke liye hai. Web type none hai kyunki yeh do programs HTTP serve nahi karte.
:::

:::qa
getBean main mein kyun, har class mein kyun nahi?
---
main kinaara hai. Use ek baar box se poochne ki jagah hai taaki aap object dekh sako. Agar har class getBean call kare, dependencies phir chhup jaati hain, wahi problem jo pehle chapter ne constructor se kholi. Agla step, jo TwoDesks mein pehle se sach hai, constructor parameter hai. Context woh constructor call kar sakta hai aur fee pass kar sakta hai. Aap usi pe jhukoge. getBean woh lookup hai jo aap chhote program ki shuruaat pe aur kuch tests mein use karte ho.
:::

:::qa
Jab do beans ka type ek ho to kya hota hai?
---
Ek hi type ke do beans alag naamon se context mein reh sakte hain, aur Spring NoUniqueBeanDefinitionException ambiguity ke point par throw karta hai: startup par agar koi bean bina @Primary ya @Qualifier ke inject kare, ya lookup time par jab ctx.getBean(Type.class) call ho.
:::

### Interview me ye bolo:

- "`@SpringBootApplication` teen cheezein jodta hai: `@SpringBootConfiguration`, `@EnableAutoConfiguration`, aur `@ComponentScan`, jo main package aur uske saare subpackages scan karta hai."
- "Boot auto-configuration `@ConditionalOnClass` aur `@ConditionalOnMissingBean` use karti hai taaki aapka custom bean default ko replace kar sake; `--debug` se Conditions Evaluation Report dikhti hai."
- "Bean lifecycle mein constructor injection ke baad `@PostConstruct` aur `InitializingBean` chalte hain, aur context close par `@PreDestroy` aur `DisposableBean`."
