---
title: Component, Service, Repository
slug: stereotypes
section: spring
description: "Stereotype woh annotation hai jo framework ko class ka role batati hai, aur teeno bean banwate hain."
tags: [component, service, repository]
template: concept
code: java
---

## Why it matters

Har class pe `@Component` yeh chhupa deta hai ki rule kahan hai, kaun students se baat karta hai, aur cards kaun yaad rakhta hai. Jo desk ab bhi fee ke liye `new` karti hai woh us context ko chhod deti hai jo aapne abhi start kiya. Interviewer teen naam chahta hai, aur container se constructor injection. Asli job mein ek desk service fee bean se charge karti hai, aur ek store student ka naam Meera return karta hai. Dono classes `new` nahi karti.

## Definition

Annotation class ya method pe ek marker hai. Framework use padhta hai. Stereotype woh annotation hai jo framework ko batati hai ki class ka role kya hai. `@Component`, `@Service`, aur `@Repository` ek hi request hain: is class ko banao aur rakho. Bean wohi ek object hai jise framework sambhalta hai. Naam padhne wale ke liye hai. `@Service` rule hai. `@Repository` store hai. `@Component` bacha hua hai jab dono shabd fit na hon. Context constructor parameters ko doosre beans se bharta hai.

Chhota example: ek `@Service` jiska constructor fee bean leta hai, 40 print karti hai. `main` fee pass nahi karti. Context karta hai.

## How it works

### Teen stickers, ek scan

`@SpringBootApplication` ki scan teeno annotations ko dekhti hai. `@Service` ek `@Component` hai jiska naam saaf hai. `@Repository` bhi. Spring repository pe thoda behavior baad mein jodta hai. Kuch data errors ka anuvad, matlab exception ko doosre type mein badalna. Is chapter mein database nahi hai. Shabd ab chunne ki wajah layer hai. Layer ka matlab program ka hissa: rule, store, ya helper. Jo padhne wala `DeskService` pe `@Service` dekhe woh samajh jaata hai fee ka rule wahan hai. Jo `CardStore` pe `@Repository` dekhe woh samajh jaata hai naam Meera wahan se aata hai. Store abhi ek method hai jo string return karti hai. Asli table JPA ke saath aayegi. Naam abhi bhi sahi hai, kyunki class stored value deti hai.

`LayerBoot` sirf `DeskService` maangta hai. Woh fee pe `getBean` nahi karta. `DeskService` constructor mein `FeeBean` declare karti hai aur use `final` field mein rakhti hai. `final` ka matlab field ek baar set hoti hai. `run` ke dauran context woh constructor dekhta hai. Pehle `FeeBean` banata hai, uske `@Component` ki wajah se. Phir `DeskService` banata hai aur fee pass karta hai. Yahi `TwoDesks` hai, `new` container ke andar. `charge()` `fee.price()` return karta hai, jo 40 hai.

Agar aap fee ko `DeskService` ke andar `new FeeBean()` se banao, context ki fee chhoot jaati hai. Woh `HiddenNew` hai, class pe annotation ke saath. Fix woh constructor hai jo program mein dikhta hai. Parameter hatao to class tabhi compile hoti hai jab koi aur constructor ho. Is class ka ek constructor hai. Context ko fee deni hi hai, warna start fail. Start pe fail pehle caller pe galat price se saaf hai. Aapko pata chal jaata hai ki wiring tooti hai.

### Store bhi usi tarah ka bean hai

`StoreBoot` `CardStore` load karta hai. Class `@Repository` se marked hai. `find()` Meera print karta hai. Is program mein koi service store ko inject nahi karti. `main` phir bhi `getBean` use karta hai kyunki woh kinaara hai, pichhle chapter jaisa. Store `new` nahi karta. Uske abhi helpers nahi. Jab service ko store chahiye, aap `CardStore` service ke constructor mein jodte ho. Aap service ke andar `getBean` nahi karte. Teen naam ka yahi point hai. Har layer agli layer ko constructor se paati hai.

Ek class ke liye chautha sticker mat ghado. `@Component` us helper ko cover karta hai jo na rule hai na store, jaise fee. Fee service nahi hai. Woh faisla nahi karti. Woh number deti hai. Number ko `@Service` kehna padhne wale ko gumrah karta hai.

| | @Component | @Service | @Repository |
| --- | --- | --- | --- |
| Kya hai | Bean bina layer claim ke | Rule, desk | Store, cards |
| Syntax | `@Component class FeeBean` | `@Service class DeskService` | `@Repository class CardStore` |
| Kab use karo | Fee jaisa helper | Charge, faisla | Lookup, baad mein database |
| Speed ya memory | Default ek instance | Default ek instance | Default ek instance |
| Common pitfall | Har layer pe use karna | Andar fee ke liye `new` | Andar `getBean` |

Kaun sa chunoon? Layer ka naam do. Agli layer constructor se do. `getBean` `main` mein chhod do. Context pehle se dikha chuka hai ki woh fee bana kar de sakta hai. Wahi rasta use karo.

## Example

Desk 40 charge karti hai. Store Meera return karta hai. Lines guess karo.

```java LayerBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@SpringBootApplication
public class LayerBoot {
    public static void main(String[] args) {
        // the context passes the fee into the desk
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(LayerBoot.class, args)) {
            System.out.println(ctx.getBean(DeskService.class).charge());
        }
    }
}

@Service
class DeskService {
    private final FeeBean fee;

    DeskService(FeeBean fee) {
        this.fee = fee;
    }

    int charge() {
        return fee.price();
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

```java StoreBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Repository;

@SpringBootApplication
public class StoreBoot {
    public static void main(String[] args) {
        // a repository is still a bean the scan builds
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(StoreBoot.class, args)) {
            System.out.println(ctx.getBean(CardStore.class).find());
        }
    }
}

@Repository
class CardStore {
    String find() {
        return "Meera";
    }
}
```

**Expected output**

```output
Meera
```

`LayerBoot` `main` mein `FeeBean` ka zikr nahi karta. `DeskService` ka constructor request hai. Print 40 hai kyunki wahi fee hai jo context ne banayi aur pass ki. `StoreBoot` `CardStore` ko type se dhoondhta hai aur Meera print karta hai. `@Repository` ne lookup nahi badli. Usne woh naam badla jo padhne wala dekhta hai. Dono contexts print ke baad band hote hain. Logs band hain taaki line sirf jawab ho.

Khud try karo. `LayerBoot` mein fee `DeskService` ko kaun deta hai?

:::answer
Context deta hai, run ke dauran, constructor call karke. main sirf DeskService maangti hai aur charge() print karti hai. new FeeBean() nahi hai aur main mein getBean(FeeBean.class) nahi hai. Constructor parameter hata kar fee ko charge() ke andar banana context ko chhod deta hai aur chhupa new wapas laata hai.
:::

## Common mistakes

- Fee ko `@Component` mark karne ke baad service ke andar `new FeeBean()` call karna.
- Desk, store, aur fee teeno pe `@Component`, isliye layers ek jaisi dikhein.
- Constructor ki jagah `DeskService` ke andar `getBean` call karna.
- Yeh ummeed ki `@Repository` database khol de. Is chapter mein database nahi hai.
- Ek type ki do services, isliye `main` ka `getBean` chun nahi pata.
- `dev.learn.library` ke bahar component, jahan yeh scan nahi dekhti.

## Summary

- **Service.** `DeskService` constructor mein `FeeBean` leti hai. Print 40 hai.
- **Context.** `main` fee nahi banati. `run` banata hai, phir constructor bharta hai.
- **Repository.** `CardStore.find()` Meera print karta hai. Naam phir bhi bean hai.
- **Component.** Fee `@Component` rehti hai kyunki woh na rule hai na store.
- **Kinaara.** `getBean` `main` mein rehta hai. Neeche ki classes constructors leti hain.

Aage singleton ek baar banta hai, aur prototype har baar naya hota hai jab aap poochte ho.

## Practice

1. `LayerBoot` desk ka charge print karta hai. Number kya hai, aur `main` ki kaun si line fee ka zikr karti hai?

:::answer
40. main ki koi line fee ka zikr nahi karti. getBean sirf DeskService maangta hai. Fee constructor parameter hai, aur context woh FeeBean deta hai jo usne @Component se banayi. charge us fee ko padhta hai.
:::

2. `StoreBoot` kya print karta hai, aur `@Repository` alag lookup kyun nahi hai?

:::answer
Meera. getBean(CardStore.class) wahi lookup hai jo getBean(DeskService.class) hai. @Repository bean maangta hai aur layer ka naam deta hai. Woh getBean nahi badalta. Store ke peeche database baad ka chapter hai. Yeh store fixed naam return karta hai.
:::

## Interview Q&A

:::qa
@Service aur @Repository @Component se alag kaise hain?
---
Teeno usi component scan se uthte hain, aur teeno default mein ek bean bante hain. Stereotype woh annotation hai jo framework ko class ka role batati hai. DeskService @Service hai kyunki woh charge decide karti hai. CardStore @Repository hai kyunki woh stored naam return karta hai. FeeBean @Component rehti hai kyunki number na decision hai na store. Baad mein repository kuch persistence exceptions ka anuvad bhi karti hai. Is chapter mein database nahi hai, isliye naam hi lesson hai.
:::

:::qa
Fee constructor argument kyun hai?
---
Taaki DeskService uske bina na bane, aur fee wahi ho jo context ne banayi. charge() ke andar new FeeBean() us bean ko chhod deta hai aur doosri fee bana deta hai. Woh HiddenNew hai, class pe annotation ke saath. Program 40 isliye print karta hai kyunki injected bean ki price() 40 return karti hai. main pass nahi karti. Container constructor padhta hai aur call karta hai.
:::

:::qa
getBean kahan aana chahiye?
---
Kinaare pe, main mein, in chhote programs ke liye. DeskService getBean nahi karti. Woh constructor mein FeeBean ka naam leti hai. Agar service context call kare, har class box ko jaanti, aur tests ko fee dene ke liye context chahiye hota. Constructor injection test ko new DeskService(new FeeBean()) karne deta hai, bina Boot ke. Woh test aap baad mein likhoge. Shape wahi hai jo TwoDesks ne use ki.
:::

:::qa
Scan sach mein kya dhoondhti hai?
---
dev.learn.library ki classes, jo @SpringBootApplication class ka package hai, jinpe teen annotations mein se ek ho. FeeBean, DeskService, aur CardStore qualify karte hain. Doosre package ki class nahi, jab tak aap scan badal na do, jo yeh chapter nahi karta. Do programs alag processes hain, isliye store LayerBoot ke andar nahi hai aur desk StoreBoot ke andar nahi.
:::

:::qa
Sab ke liye ek annotation kyun nahi?
---
Container phir bhi chalta. Padhne wala layer nahi dekh pata. Pachaas @Component classes desk aur store ko chhupa deti hain. Teen naam nakshe hain. Sabse seedha sahi naam lo. Ek fee ke liye custom annotation mat banao. @Component pehle se woh bacha hua naam hai, aur FeeBean use karti hai.
:::
