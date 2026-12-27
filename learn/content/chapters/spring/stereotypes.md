---
title: Component, Service, Repository
slug: stereotypes
section: spring
description: "Stereotype woh annotation hai jo framework ko class ka role batati hai: @Component, @Service, @Repository, aur @Controller sab bean banwate hain."
tags: [component, service, repository]
template: concept
code: java
---

## Why it matters

School ke name badges socho. Cook, accountant, aur guard ek hi gate se andar aate hain, par badge batata hai kaun kya karta hai. Stereotypes classes ke wahi badges hain.

Har class par `@Component` laga dene se yeh chhup jaata hai ki business rule kahan hai, student data kaun laata hai, aur cards kaun store karta hai—aur jo desk abhi bhi fee ke liye `new` call karti hai, woh aapke start kiye hue context ko bypass kar deti hai. Interview mein chaaron stereotypes ke naam aur container se constructor injection ke baare mein poocha jaata hai. Asli job mein ek desk service fee bean se charge karti hai aur ek store student ka naam Meera return karta hai, aur dono mein se koi bhi class `new` nahi karti.

## Definition

Annotation class ya method par laga ek marker hai jise framework padhta hai. Stereotype woh annotation hai jo framework ko batati hai ki class ka role kya hai: `@Component`, `@Service`, `@Repository`, aur `@Controller` chaaron container se ek hi kaam karwate hain—is class ka bean banao aur manage karo—bas padhne wale ko layer saaf dikhti hai (`@Service` rule ke liye, `@Repository` store ke liye, `@Controller` web layer ke liye, aur `@Component` general helper ke liye). Phir context constructor parameters ko doosre beans se khud bhar deta hai.

Chhota example: ek `@Service` jiska constructor fee bean leta hai, 40 print karti hai—`main` fee pass nahi karti, balki context deta hai.

## How it works

### Chaar badges, ek scan

`@SpringBootApplication` ki scan main package aur uske subpackages mein yeh annotations dhoondhti hai, isliye `@Service` aur `@Repository` saaf naam wale `@Component` hain, aur `@Repository` ko exception translation bhi milta hai, jo neeche hai. Sahi shabd chunne se program ki layer saaf hoti hai—rule, store, ya helper. Jo developer `DeskService` par `@Service` dekhta hai, woh turant samajh jaata hai ki fee rule yahan hai, aur `CardStore` par `@Repository` dekhkar pata chalta hai ki Meera naam storage se aa raha hai (abhi store sirf ek string return karta hai, asli table JPA ke saath aayegi).

`LayerBoot` context se sirf `DeskService` maangta hai aur fee par kabhi `getBean` call nahi karta. `DeskService` apne constructor mein `FeeBean` maangti hai aur use `final` field mein rakhti hai (jo ek baar set hota hai). `run` ke dauran context woh constructor dekhkar pehle `@Component` wala `FeeBean` banata hai, phir `DeskService` banakar usme fee pass kar deta hai—bilkul `TwoDesks` ki tarah, bas `new` container ke andar hota hai, aur `charge()` `fee.price()` (40) return karta hai.

Agar aap `DeskService` ke andar `new FeeBean()` likh dein, to context ka banaya fee bean bekaar pada rehta hai aur class par annotation hone ke baad bhi `HiddenNew` wala bug wapas aa jaata hai. Iska fix wahi constructor hai: sirf ek constructor hone par context ko fee deni hi padti hai, warna app start hote hi fail ho jaati hai—jo pehle caller ko galat price dikhane se kahin behtar hai.

### Store bhi usi tarah ka bean hai

`StoreBoot` `CardStore` load karta hai jis par `@Repository` laga hai, aur `find()` Meera print karta hai. Is chhote program mein koi service store ko inject nahi karti, isliye `main` kinaare par pichhle chapter ki tarah `getBean` use karta hai. Store `new` call nahi karta aur uske abhi koi helpers nahi hain; jab kisi service ko store ki zaroorat hogi, tab aap `CardStore` ko service ke constructor mein jodenge, service ke andar `getBean` nahi karenge—teen alag naamon ka yahi matlab hai.

Kisi ek helper ke liye chautha sticker mat banao. `@Component` un helpers ke liye hai jo na rule hain na store, jaise `FeeBean`—fee sirf ek number deti hai, koi faisla nahi leti, isliye use `@Service` kehna padhne wale ko galat layer par bhej dega.


### Chautha badge: @Controller

Web layer ka apna badge hai. `@Controller` us class ko mark karta hai jo Spring MVC mein web requests sambhalti hai (baad mein, chapter 9 ke baad). `@RestController` matlab `@Controller` aur `@ResponseBody`, un APIs ke liye jo data seedha return karti hain (baad mein, chapter 8 ke baad). Baaki teen ki tarah dono usi scan se uthte hain aur beans bante hain.

`@Service` apne aap koi extra behaviour nahi jodta: woh transaction ya cache shuru nahi karta. Woh rule layer ka saaf naam hai. `@Repository` woh hai jisme asli extra behaviour hai: exception translation. Jab database error `@Repository` bean se bahar aata hai, Spring low-level persistence exception ko apni `DataAccessException` family mein badal deta hai, isliye aapki service Hibernate ya JPA types ki jagah ek Spring type catch karti hai (database ka kaam baad mein, chapter 19 ke baad).

```java
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;

@Repository
class CardStore2 {
    String find() { return "Meera"; } // baad mein: asli database query
}

@Service
class CardService {
    private final CardStore2 store;

    CardService(CardStore2 store) { this.store = store; }

    String name() {
        try {
            return store.find();
        } catch (DataAccessException e) {
            return "store unavailable"; // catch karne ke liye ek Spring exception type
        }
    }
}
```

| | @Component | @Service | @Repository | @Controller |
| --- | --- | --- | --- | --- |
| Kya hai | Bean bina layer claim ke | Rule, desk | Store, cards | Web layer |
| Syntax | `@Component class FeeBean` | `@Service class DeskService` | `@Repository class CardStore` | `@Controller class DeskPage` |
| Kab use karo | Fee jaisa helper | Charge, faisla | Lookup, baad mein database | Web request, baad mein (chapter 9) |
| Speed ya memory | Default ek instance | Default ek instance | Default ek instance | Default ek instance |
| Common pitfall | Har layer pe use karna | Andar fee ke liye `new` | Andar `getBean` | Usme business rules rakhna |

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
- Yeh ummeed ki `@Service` apne aap transaction shuru kare, ya `@Repository` database khole. Dono nahi karte.
- Ek type ki do services, isliye `main` ka `getBean` chun nahi pata.
- `dev.learn.library` package tree ke bahar component. Subpackages scan hote hain; sibling package nahi hota.

## Summary

- **Badges.** `@Component` aam badge hai. `@Service` rules hai, `@Repository` storage hai, `@Controller` web layer hai.
- **Wahi scan.** Chaaron main package aur subpackages mein milte hain, aur sab beans bante hain, default mein ek instance.
- **Service.** `DeskService` constructor mein `FeeBean` leti hai. Print 40 hai. `@Service` apne aap transaction nahi jodta.
- **Repository.** `CardStore.find()` Meera print karta hai. `@Repository` database exceptions ko `DataAccessException` mein bhi badalta hai.
- **Kinaara.** `getBean` `main` mein rehta hai. Neeche ki classes constructors leti hain.

Aage bean scopes hain (chapter 6): singleton ek context mein ek baar banta hai, aur prototype har baar naya hota hai jab aap poochte ho.

## Practice

1. Har class ke liye badge chuno: `InvoiceRules` discount decide karti hai, `MemberStore` database se members padhti hai, `HomePage` web page request sambhalti hai, aur `ClockHelper` sirf time format karta hai.

:::answer
InvoiceRules @Service hai, MemberStore @Repository hai, HomePage @Controller hai, aur ClockHelper @Component hai. Chaaron usi scan se uthte hain aur beans bante hain; badge layer ka naam deta hai.
:::

2. `@Repository` bean ke andar database query Hibernate exception ke saath fail hoti hai. Bulane wali service kaun sa exception type catch karegi, aur kyun?

:::answer
Woh Spring ki DataAccessException family catch karegi. @Repository exception translation deta hai: Spring low-level persistence exception ko apne type mein badal deta hai, isliye service Hibernate types pe nirbhar nahi rehti.
:::

## Interview Q&A

:::qa
@Service aur @Repository @Component se alag kaise hain?
---
Bolo: "Sab usi scan se milte hain aur beans bante hain. @Service rule layer ka naam hai, @Repository storage ka naam hai aur exception translation jodta hai, aur @Component aam badge hai."
:::

:::qa
@Controller kya hai, aur @RestController alag kaise hai?
---
Bolo: "@Controller Spring MVC mein web requests sambhalta hai. @RestController matlab @Controller aur @ResponseBody, isliye return value seedha response body mein jaati hai."
:::

:::qa
Kya @Service transaction shuru karta hai?
---
Bolo: "Nahi. @Service sirf rule layer ka saaf naam hai. Transaction ke liye @Transactional chahiye, jo hum baad mein padhenge."
:::

:::qa
@Repository mein exception translation kya karta hai?
---
Bolo: "Woh low-level database exceptions ko Spring ki DataAccessException family mein badalta hai. Phir meri service ek Spring type catch karti hai, Hibernate ya JPA types nahi."
:::

:::qa
Component scan kya dhoondhti hai?
---
Bolo: "Main package aur uske subpackages mein stereotype annotation wali classes. Sibling package ki class scan nahi hoti."
:::
