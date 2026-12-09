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

`TinyBox` fee tabhi store karta tha jab `main` `put` call karti. Asli app har `put` yaad nahi rakh sakti. Context un objects ko banata hai jinhe banne ka nishaan diya gaya, phir unhe type se de deta hai. Interviewer `ApplicationContext`, `getBean`, aur woh `main` chahta hai jo Boot start karti hai. Asli job mein library process start hoti hai, context 40 ki ek fee rok kar rakhta hai, aur desk usi fee ko padhti hai.

## Definition

`ApplicationContext` container ka box hai. Bean ek object hai jise framework sambhalta hai. Framework use banata hai, store karta hai, aur maangne pe de deta hai. `@SpringBootApplication` us class pe nishaan hai jiska package scan hota hai. Scan ka matlab framework us package ki classes padhta hai aur jinpe nishaan ho unhe banata hai. `SpringApplication.run` context banata hai. `getBean` stored object return karta hai.

Chhota example: context `FeeBean` banata hai, aur `price()` 40 print karta hai. `main` `new FeeBean()` nahi karti. Context karta hai.

## How it works

### Start

`GateBoot` `public` class hai jisme `main` hai, package `dev.learn.library` mein. Woh package Maven chapter ke folder rule se milta hai. Class pe `@SpringBootApplication` teen kaam ek saath karti hai. Woh is class ko start maanti hai. Is package ki scan chalu karti hai. Boot ke defaults chalu karti hai. Scan `FeeBean` dhoondhti hai kyunki woh class isi file aur isi package mein hai, aur uspe `@Component` hai. `@Component` ka matlab hai: is class ka ek object banao. Context constructor call karta hai. Aap `new` nahi likhte.

Chaar `System.setProperty` lines isliye hain taaki sample ki print sirf price ho. Banner, startup line, aur logs warna `40` ke saath mil jaate. Expected output Boot versions ke beech badal jaata. Jo service students ke liye chale use log karna chahiye. Jo lesson exact output check kare woh shor band karti hai. `spring.main.web-application-type` `none` hai kyunki yeh program port pe nahi sunta. Web starter pom se classpath pe hai. Is property ke bina Boot aisa server start karta jise aap abhi use nahi kar rahe.

`SpringApplication.run` context return karta hai. Woh try-with-resources se band hota hai, wahi form jo aapne Java Core mein files ke liye use kiya. Band karna process ko saaf rokta hai. Block ke andar `getBean(FeeBean.class)` type se poochta hai. Us type ka ek component hai, isliye call use return karti hai. `price()` ordinary method hai. Print 40 hai, kyunki method body 40 return karti hai. `main` ne yeh number pass nahi kiya.

### Ek bean, ek type

`DeskBoot` wahi start hai, alag component ke saath. `DeskBean.name()` `mess` return karta hai. Yahi shabd print hota hai. Context scan use usi tarah dhoondhti hai. Aap phir bhi `new` nahi karte. Agar do components ka type ek hota, `getBean` yeh nahi jaanta kaun sa dena hai, aur start fail hota hai. Yeh chapter ek type, ek class rakhta hai. Beans ka naam dena aur unme se chunna baad ka kaam hai.

`getBean` `TinyBox` ka typed `get` hai. Cast gayab hai kyunki aapne class pass ki. Storage wahi idea hai: context instance rok kar rakhta hai. Usi run mein doosra `getBean` wohi instance deta. Scope chapter woh case dikhayega jahan har pooch naya object banati hai. Object ki identity mat print karo. Price ya naam print karo. Woh values aapne chuni hain aur woh thehri rehti hain.

Context woh objects bhi banata hai jo aapne nahi likhe, jaise Boot ke apne tukde. Aap unhe list nahi karte. Parent pom aur web starter ne kiya. Aapka kaam fee aur desk hai. Unka kaam scanned package mein milna hai. Doosre package ki class is scan ko dikhai nahi deti, jab tak aap scan badal na do. Yeh chapter scan nahi badalta. Sample classes ko application class ke paas rakho.

| | TinyBox | ApplicationContext | main mein `new` |
| --- | --- | --- | --- |
| Kya hai | Map jo aap bharte ho | Box jo Boot start karta hai | Aap har object banate ho |
| Syntax | `box.put` phir `box.get` | `getBean(FeeBean.class)` | `new FeeBean()` |
| Kab use karo | Idea dekhne ke liye | Asli program | Class jiske collaborators na hon |
| Speed ya memory | Ek map, objects jo aapne banaye | Process ke liye ek context | Har call pe object agar aap aise likho |
| Common pitfall | `put` bhoolna | Ek type ke do beans | Class phir bhi helpers chhupati hai |

Kaun sa chunoon? Application code mein context se poocho. Context woh box hai jo constructors bhi call karta hai. `TinyBox` tasveer thi, haath se bhari hui. `getBean` asli call hai. Jaldi aap apni classes mein `getBean` karna band karoge. Helper constructor parameter banega. Context use pass karega. Yeh chapter `getBean` ek baar `main` mein call karta hai, taaki aap object ko wapas aate dekh sako.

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

1. `GateBoot` context se `FeeBean` maangta hai aur `price()` print karta hai. Line kya hai, aur object kahan banta hai?

:::answer
40. Context use run start hote waqt banata hai, kyunki FeeBean scanned package mein @Component hai. main sirf getBean aur price call karti hai. File mein new FeeBean() nahi hai.
:::

2. `DeskBoot` kya print karta hai, aur print kya tod degi?

:::answer
mess. DeskBean.name woh shabd return karta hai. @Component hatana, ya class ko doosre package mein le jaana, ka matlab scan use nahi banati, aur getBean throw karta hai. Khamosh properties bean nahi banati. Woh sirf banner aur logs ko output mein aane se rokati hain.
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
Woh starting class pe nishaan lagati hai aur uske package dev.learn.library ki scan chalu karti hai, Boot ke default setup ke saath. FeeBean aur DeskBean milte hain kyunki woh package share karte hain aur @Component se marked hain. Doosre package ki class is scan se nahi milti. Annotation fee ki price nahi hai. Price method body hai. Annotation isliye hai ki object main mein new ke bina maujood ho.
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
getBean(FeeBean.class) ek match maangta hai. Us type ka doosra component call ko startup pe ya lookup pe fail karta hai, kyunki context andaza nahi lagayega. Is chapter mein ek FeeBean hai aur doosre program mein ek DeskBean. Woh alag types hain, aur woh ek process mein nahi hain. Ek type pe ek class rakho jab tak aapke paas do beans ka naam dene aur ek ko naam se maangne ki wajah na ho.
:::
