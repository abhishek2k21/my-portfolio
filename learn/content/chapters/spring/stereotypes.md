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

Har class par `@Component` laga dene se yeh chhup jaata hai ki business rule kahan hai, student data kaun laata hai, aur cards kaun store karta hai—aur jo desk abhi bhi fee ke liye `new` call karti hai, woh aapke start kiye hue context ko bypass kar deti hai. Interview mein teeno stereotypes ke naam aur container se constructor injection ke baare mein poocha jaata hai. Asli job mein ek desk service fee bean se charge karti hai aur ek store student ka naam Meera return karta hai, aur dono mein se koi bhi class `new` nahi karti.

## Definition

Hospital staff ke color-coded badges socho—Doctor, Nurse, Pharmacist—sab ek hi hospital ke liye kaam karte hain, par badge turant bata deta hai ki kiska role kya hai. Annotation class ya method par laga ek marker hai jise framework padhta hai. Stereotype woh annotation hai jo framework ko batati hai ki class ka role kya hai: `@Component`, `@Service`, aur `@Repository` teeno container se ek hi kaam karwate hain—is class ka bean banao aur manage karo—bas padhne wale ko layer saaf dikhti hai (`@Service` rule ke liye, `@Repository` store ke liye, aur `@Component` general helper ke liye jab dono shabd fit na hon). Phir context constructor parameters ko doosre beans se khud bhar deta hai.

Chhota example: ek `@Service` jiska constructor fee bean leta hai, 40 print karti hai—`main` fee pass nahi karti, balki context deta hai.

## How it works

### Teen stickers, ek scan

`@SpringBootApplication` ki scan `dev.learn.library` **aur uske saare subpackages** mein teeno annotations ko dekhti hai, isliye `@Service` aur `@Repository` bas saaf naam wale `@Component` hi hain (Spring baad mein `@Repository` par database errors ko Spring exceptions mein badalne ka behavior jodta hai, par is chapter mein database nahi hai). Sahi shabd chunne se program ki layer saaf hoti hai—rule, store, ya helper. Jo developer `DeskService` par `@Service` dekhta hai, woh turant samajh jaata hai ki fee rule yahan hai, aur `CardStore` par `@Repository` dekhkar pata chalta hai ki Meera naam storage se aa raha hai (abhi store sirf ek string return karta hai, asli table JPA ke saath aayegi).

### `@Primary` aur `@Qualifier` se ambiguity suljhana

Jab koi service `FeeRule` interface inject kare aur do `@Component` classes (`RegularFee` aur `GuestFee`) use implement karein, to Spring injection point par `NoUniqueBeanDefinitionException` deta hai kyunki woh andaza nahi lagata. Isse suljhane ke do tareeqe hain: ek bean par `@Primary` lagakar default banao, ya constructor parameter par `@Qualifier("guestFee")` lagakar naam se chuno (`@Qualifier` hamesha `@Primary` ko override karta hai). Ek hi constructor hone par `@Autowired` optional hai:

```java
// concept-model
interface FeeRule { int price(); }

@Component @Primary
class RegularFee implements FeeRule { public int price() { return 40; } }

@Component("guestFee")
class GuestFee implements FeeRule { public int price() { return 80; } }

@Service
class BillingService {
    private final FeeRule rule;
    BillingService(@Qualifier("guestFee") FeeRule rule) { this.rule = rule; }
}
```

`LayerBoot` context se sirf `DeskService` maangta hai aur fee par kabhi `getBean` call nahi karta. `DeskService` apne constructor mein `FeeBean` maangti hai aur use `final` field mein rakhti hai (jo ek baar set hota hai). `run` ke dauran context woh constructor dekhkar pehle `@Component` wala `FeeBean` banata hai, phir `DeskService` banakar usme fee pass kar deta hai—bilkul `TwoDesks` ki tarah, bas `new` container ke andar hota hai, aur `charge()` `fee.price()` (40) return karta hai.

Agar aap `DeskService` ke andar `new FeeBean()` likh dein, to context ka banaya fee bean bekaar pada rehta hai aur class par annotation hone ke baad bhi `HiddenNew` wala bug wapas aa jaata hai. Iska fix wahi constructor hai: sirf ek constructor hone par context ko fee deni hi padti hai, warna app start hote hi fail ho jaati hai—jo pehle caller ko galat price dikhane se kahin behtar hai.

### Store bhi usi tarah ka bean hai

`StoreBoot` `CardStore` load karta hai jis par `@Repository` laga hai, aur `find()` Meera print karta hai. Is chhote program mein koi service store ko inject nahi karti, isliye `main` kinaare par pichhle chapter ki tarah `getBean` use karta hai. Store `new` call nahi karta aur uske abhi koi helpers nahi hain; jab kisi service ko store ki zaroorat hogi, tab aap `CardStore` ko service ke constructor mein jodenge, service ke andar `getBean` nahi karenge—teen alag naamon ka yahi matlab hai.

Kisi ek helper ke liye chautha sticker mat banao. `@Component` un helpers ke liye hai jo na rule hain na store, jaise `FeeBean`—fee sirf ek number deti hai, koi faisla nahi leti, isliye use `@Service` kehna padhne wale ko galat layer par bhej dega.

| | @Component | @Service | @Repository |
| --- | --- | --- | --- |
| Kya hai | Bean bina layer claim ke | Rule, desk | Store, cards |
| Syntax | `@Component class FeeBean` | `@Service class DeskService` | `@Repository class CardStore` |
| Kab use karo | Fee jaisa helper | Charge, faisla | Lookup, baad mein database |
| Speed ya memory | Default ek instance | Default ek instance | Default ek instance |
| Common pitfall | Har layer pe use karna | Andar fee ke liye `new` | Andar `getBean` |

Kaun sa chunoon? Layer ka sahi naam do, agli layer constructor se pass karo, aur `getBean` ko `main` mein hi chhod do. Context pehle hi dikha chuka hai ki woh fee banakar de sakta hai, isliye wahi rasta use karo.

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

1. Maan lo `RegularFee` (`@Primary`, 40 return karta hai) aur `GuestFee` (`@Component("guestFee")`, 80 return karta hai) dono `FeeRule` implement karte hain. Agar `BillingService` `@Qualifier("guestFee")` ke saath `FeeRule` inject kare to kitna charge hoga, aur `@Primary` aur `@Qualifier` dono hata dein to kya hoga?

:::answer
80 charge hoga kyunki @Qualifier("guestFee") seedhe GuestFee ko chunta hai aur @Primary ko override karta hai. Agar dono @Primary aur @Qualifier hata dein, to Spring startup par NoUniqueBeanDefinitionException throw karega kyunki BillingService ke constructor injection point par do FeeRule beans match karte hain.
:::

2. Maan lo aap `CardStore` (`@Repository`) ko `dev.learn.library.store` (jo `dev.learn.library` ka subpackage hai) mein rakhte ho. Kya `dev.learn.library.StoreBoot` par laga `@SpringBootApplication` use phir bhi dhoondhega?

:::answer
Haan. @ComponentScan main class ke package (dev.learn.library) aur uske saare subpackages, jaise dev.learn.library.store, ko scan karta hai. Sibling package jaise dev.learn.billing miss ho jaayega jab tak scan widen na ho.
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
dev.learn.library aur uske saare subpackages ki classes (jahan @SpringBootApplication class rehti hai) jinpar @Component, @Service, ya @Repository ho. FeeBean, DeskService, aur CardStore qualify karte hain. Sibling package jaise dev.learn.other ki class miss hoti hai jab tak @ComponentScan extend na ho.
:::

:::qa
Sab ke liye ek annotation kyun nahi?
---
Container phir bhi chalta. Padhne wala layer nahi dekh pata. Pachaas @Component classes desk aur store ko chhupa deti hain. Teen naam nakshe hain. Sabse seedha sahi naam lo. Ek fee ke liye custom annotation mat banao. @Component pehle se woh bacha hua naam hai, aur FeeBean use karti hai.
:::

### Interview me ye bolo:

- "`@Component`, `@Service`, aur `@Repository` teeno main package aur uske subpackages mein bean register karte hain, aur `@Repository` database exception translation bhi jodta hai."
- "Ek hi type ke multiple beans hone par Spring lookup ya injection point par `NoUniqueBeanDefinitionException` deta hai; isse `@Primary` (default) ya `@Qualifier` (naam se) se solve karte hain."
- "Field injection ke bajay constructor injection use karo (`@Autowired` ek constructor par optional hai) taaki fields `final` aur testable rahein."
