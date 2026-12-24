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

`ApplicationContext` container ka box hai, aur bean woh object hai jise framework manage karta hai—use banata hai, store karta hai, aur maangne par wapas deta hai. `@SpringBootApplication` us starting class par lagta hai jiska package scan hota hai, matlab framework us package ki classes padhkar unhe banata hai jin par marker laga ho. `SpringApplication.run` context banata hai, aur `getBean` stored object return karta hai.

Chhota example: context ek `FeeBean` banata hai aur `price()` 40 print karta hai—`main` `new FeeBean()` call nahi karti, balki context khud banata hai.

## How it works

### Start

`GateBoot` ek `public` class hai jisme `main` hai, aur yeh `dev.learn.library` package mein rehti hai (Maven chapter ke folder rule ke hisaab se). Class par laga `@SpringBootApplication` teen kaam ek saath karta hai: is class ko entry point maanta hai, is package ki scan chalu karta hai, aur Boot ke defaults on karta hai. Scan ko `FeeBean` mil jaata hai kyunki woh isi file aur isi package mein hai aur us par `@Component` laga hai—`@Component` ka matlab hai ki is class ka ek object banao, isliye context khud constructor call karta hai aur aapko `new` nahi likhna padta.

Chaar `System.setProperty` lines isliye hain taaki sample ka output sirf price tak seemit rahe. Warna banner, startup line, aur logs `40` ke saath aa jaate, aur Boot versions ke beech woh output badal sakta hai. Asli service ko log karna chahiye, par exact output check karne wala lesson shor band rakhta hai. `spring.main.web-application-type` ko `none` isliye rakha gaya hai kyunki yeh program port par listen nahi karta—pom se web starter classpath par hai, isliye is property ke bina Boot aisa server start kar deta jise aap abhi use nahi kar rahe.

`SpringApplication.run` context return karta hai, jise try-with-resources se band kiya jaata hai (wahi pattern jo Java Core mein files ke liye use kiya tha) taaki process saaf tarah se ruke. Block ke andar `getBean(FeeBean.class)` type se bean maangta hai; us type ka ek hi component hai isliye call use return karti hai, aur `price()` 40 print karta hai kyunki method body 40 return karti hai (yeh number `main` ne pass nahi kiya).

### Ek bean, ek type

`DeskBoot` mein wahi startup ek alag component ke saath hai: `DeskBean.name()` `mess` return karta hai aur wahi print hota hai. Context scan use usi tarah dhoondh leta hai, aur aapko `new` nahi likhna padta. Agar ek hi type ke do components hote, to `getBean` chun nahi paata aur startup fail ho jaata, isliye yeh chapter ek type ke liye ek hi class rakhta hai (beans ko naam dena aur unme se chunna baad mein aayega).

`getBean` `TinyBox` ke `get` ka typed roop hai: class pass karne ki wajah se cast ki zaroorat nahi padti, jabki storage ka idea wahi hai—context instance ko sambhal kar rakhta hai, isliye usi run mein doosri `getBean` call bhi wahi instance deti hai. Scope chapter woh case dikhayega jahan har request par naya object banta hai. Print mein object ki identity mat daalo, balki price ya naam print karo kyunki woh values har run mein stable rehti hain.

Context woh objects bhi banata hai jo aapne nahi likhe, jaise Boot ke apne internal hisse jo parent pom aur web starter laate hain. Aapka kaam scanned package mein fee aur desk likhna hai; doosre package ki class is scan ko dikhai nahi deti jab tak aap scan widen na karo, isliye abhi sample classes ko application class ke paas hi rakho.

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
