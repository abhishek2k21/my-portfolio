---
title: Bean scopes
slug: bean-scopes
section: spring
description: "Scope batata hai framework ek bean kitni baar banata hai: singleton matlab ek bean definition ke liye ek ApplicationContext mein ek instance, prototype har maang pe naya."
tags: [scope, singleton, prototype]
template: concept
code: java
---

## Why it matters

Notice board aur printed slips socho. Ek board sabke liye shared hai jo wahan se guzre. Slip har aadmi ke liye nayi print hoti hai. Singleton board hai; prototype slip hai.

Fee rule ek hi shared object honi chahiye taaki dono desks ek hi price padhein, jabki har baar naya number dene wala ticket har maang par naya object hona chahiye. Default mein singleton bean matlab ek bean definition ke liye ek `ApplicationContext` mein ek instance. Yeh poore program ke liye ek nahi hai: do contexts, ya ek hi class ki do bean definitions, har ek ko apna instance milta hai. Interview mein aapse singleton aur prototype ka farak poocha jaata hai, aur uska saboot ek stable number se dikhana hota hai (har run badalne wale address se nahi). Asli job mein fee ek baar banti hai, jabki ticket 1 aur phir 2 ginta hai kyunki har request par naya object banta hai.

## Definition

Scope batata hai ki context kisi bean ke kitne instances (matlab class ke objects) banata hai. Singleton default hai—ek bean definition ke liye ek `ApplicationContext` mein ek instance, aur context wahi instance baar-baar deta hai—jabki prototype har baar maangne par ek naya object banata hai. Constructor ke andar ek counter badhakar aap dekh sakte ho ki kaun sa scope chala, bina object ke unstable address par depend kiye.

Chhota example: singleton par do `getBean` calls 1 aur phir 1 print karti hain, kyunki constructor sirf ek baar chala.

## How it works

### Default ek hai

`Counter` mein `static int made` field hai, matlab yeh class ki apni hai, class ke liye ek hi copy, aur iska constructor `made += 1` karta hai. Jab `SingleBoot` bean ko do baar maangkar `made()` print karta hai, to output 1 aur 1 aata hai kyunki doosri `getBean` call ne constructor nahi chalaya—context ne wahi instance wapas de diya jo uske paas pehle se tha. Yahi sharing `SameBean` mein thi, bas ab container ise bina `put` ke karta hai.

Yahan static state sirf padhane ka ek tareeqa hai taaki output har run mein ek jaisa rahe (asli fee ko static counter ki zaroorat nahi hoti). Print mein `System.identityHashCode` mat daalo, kyunki woh number har run mein badalta hai aur exact-output check fail kar dega.

Bina kisi scope annotation wala `@Component` apne-aap singleton hota hai. Aap `@Scope("singleton")` tabhi likhte ho jab shabd ko class par saaf dikhana ho; ise na likhne se hi default behavior dikhta hai.

### Prototype phir se banata hai

`Ticket` par `@Component` aur `@Scope("prototype")` dono lage hain, aur constructor mein wahi counter hai. Jab `ProtoBoot` do baar maangta hai, to 1 aur phir 2 print hota hai kyunki har `getBean` call constructor chalati hai—context prototype ko singleton ki tarah store karke nahi rakhta. Dono programs yeh static field share nahi karte kyunki har program alag run hai jahan counter 0 se shuru hota hai.

Singleton ke andar prototype inject karna ek aam jaal hai. Singleton ka constructor ek hi baar chalta hai, isliye use startup par ek prototype milta hai aur woh usi ko pakad kar baith jaata hai—baad ki calls naya ticket nahi banati. Fix yeh hai ki jab zaroorat ho tabhi naya ticket maango:
```java
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@Component
@Scope("prototype")
class Ticket2 {
    static int made;
    Ticket2() { made += 1; }
    int made() { return made; }
}

@Service
class TicketDesk {
    private final ObjectProvider<Ticket2> tickets;

    TicketDesk(ObjectProvider<Ticket2> tickets) { this.tickets = tickets; }

    int issue() {
        return tickets.getObject().made(); // har call pe naya ticket: 1, phir 2
    }
}
```

`ObjectProvider` ek handle hai jise aap zaroorat ke time poochhte ho, isliye har `getObject()` naya prototype banata hai. Method pe `@Lookup` doosra fix hai: Spring method ko override karke har call pe naya bean deta hai. `ObjectProvider` prefer karo; woh seedha hai aur test aasaan hai.


Web apps ke liye request scope (har HTTP request par ek bean) aur session scope (har browser session par ek) bhi hote hain, controllers ke saath baad mein (chapter 9 ke baad). Singleton request bean ko seedha nahi rakh sakta, kyunki singleton ek request se zyada jeeta hai. Fix scoped proxy hai: `@Scope(value = "request", proxyMode = ScopedProxyMode.TARGET_CLASS)` singleton mein ek proxy inject karta hai, aur har call current request ke asli bean tak jaati hai. Yahan `web-application-type` `none` hai, isliye koi request nahi hai aur yeh scopes abhi naam hi hain.

| | singleton | prototype | request scope |
| --- | --- | --- | --- |
| Kya hai | Ek bean definition, ek ApplicationContext, ek instance | Har pooch pe naya instance | Ek instance per HTTP request |
| Syntax | default, ya `@Scope("singleton")` | `@Scope("prototype")` | Controllers ke saath seekhoge |
| Kab use karo | Fee, desk, store | Ticket jo naya hona chahiye | Value jo ek call ki ho |
| Speed ya memory | Ek object | Har `getBean` pe object | Request se juda, phir chhoot jata hai |
| Common pitfall | Mutable fields jo har caller share kare | Yeh ummeed ki context use rok kar rakhe | Jab request na ho tab use karna |

Kaun sa chunoon? Fee aur desk ko singleton hi rakho, aur prototype tabhi lo jab har request par sach mein constructor chalana zaroori ho—har baar naya object banana correctness ka faisla hai jab sharing galat ho, koi speed trick nahi. Production code mein static counter mat chhodo, kyunki woh sirf is lesson ka naapne wala tool hai.

Chaar khamosh properties context chapter jaisi hi hain aur scope se alag hain; unhe hatane par bhi numbers 1 aur 1 hi aayenge, bas banner ke neeche dabe hue.

## Example

Ek construction, phir har pooch pe construction. Lines guess karo.

```java SingleBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class SingleBoot {
    public static void main(String[] args) {
        // two asks, one constructor
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(SingleBoot.class, args)) {
            System.out.println(ctx.getBean(Counter.class).made());
            System.out.println(ctx.getBean(Counter.class).made());
        }
    }
}

@Component
class Counter {
    static int made;

    Counter() {
        made += 1;
    }

    int made() {
        return made;
    }
}
```

**Expected output**

```output
1
1
```

```java ProtoBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class ProtoBoot {
    public static void main(String[] args) {
        // each getBean runs the constructor
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(ProtoBoot.class, args)) {
            System.out.println(ctx.getBean(Ticket.class).made());
            System.out.println(ctx.getBean(Ticket.class).made());
        }
    }
}

@Component
@Scope("prototype")
class Ticket {
    static int made;

    Ticket() {
        made += 1;
    }

    int made() {
        return made;
    }
}
```

**Expected output**

```output
1
2
```

`Counter` pe scope annotation nahi hai, isliye context use start hote waqt ek baar banata hai, aur dono prints 1 padhti hain. `Ticket` prototype hai, isliye pehla `getBean` ek banata hai aur doosra doosra. Static field 1 se 2 jaata hai. Prototype us object ka scope hai jise share karna galat ho. Fee ke liye singleton sahi scope hai, kyunki do desks ek rule padhti hain.

Khud try karo. `Counter` pe do `getBean` calls. Lines kya hain, aur doosri 2 kyun nahi hai?

:::answer
1 aur 1. Constructor ek baar chala, isliye made 1 pe ruka. Doosra getBean wahi instance lauta. Prototype 1 phir 2 print karta, aur Counter prototype nahi hai.
:::

## Common mistakes

- Ek object dikhane ke liye identity hash print karna. Counter use karo. Hash har run badalta hai.
- Yeh maan lena ki prototype default hai. Default singleton hai.
- Prototype ko singleton mein inject karke har call pe naya ummeed karna. `ObjectProvider` use karo aur zaroorat ke time maango.
- `none` web type wale program pe request scope rakhna.
- Asli fee class mein chhoda hua static counter. Woh lesson ka number tha.
- Ek JVM mein do programs maan lena. Yeh samples alag runs hain, isliye counters har baar 0 se shuru hote hain.

## Summary

- **Singleton.** Ek bean definition ke liye ek `ApplicationContext` mein ek instance. Poore program ke liye ek nahi. Do pooch 1 aur 1 print karti hain.
- **Prototype.** `Ticket` 1 phir 2 print karta hai. Har pooch naya object banati hai.
- **Jaal.** Singleton mein inject prototype ek hi baar banta hai. `ObjectProvider.getObject()` har call pe naya maangta hai; `@Lookup` doosra fix hai.
- **Saboot.** Static counter stable hai. Identity hash har run badalta hai.
- **Web scopes.** Request aur session scope ko asli request chahiye (baad mein, chapter 9 ke baad). Scoped proxy singleton ko unhe use karne deta hai.

Aage config aur profiles hain (chapter 7): prices class se nikal kar settings mein jaati hain, aur profile chunata hai kaun si bean banegi.

## Practice

1. Ek singleton `SeatCounter` bean do alag `ApplicationContext` instances mein hai, ek ke baad ek start hue. Kya dono mein wahi object hai? Kyun?

:::answer
Nahi. Singleton ka matlab hai ek bean definition ke liye ek ApplicationContext mein ek instance. Har context apna instance banata hai, isliye dono contexts ke paas do alag objects hain.
:::

2. `TicketDesk` ke paas `ObjectProvider<Ticket2>` hai aur `issue()` `getObject().made()` call karta hai. Aap `issue()` teen baar call karte ho. Kaun se numbers print honge, aur `Ticket2` ki seedhi constructor injection uski jagah kya print karti?

:::answer
1, 2, phir 3, kyunki har getObject() naya prototype banata hai. Seedhi injection 1, 1, 1 print karti: singleton desk ko startup pe ek ticket mila aur woh usi ko reuse karta rehta hai.
:::

## Interview Q&A

:::qa
Default bean scope kya hai?
---
Bolo: "Singleton default hai: ek bean definition ke liye ek ApplicationContext mein ek instance. Yeh poore program ke liye ek nahi hai; doosre context ko apna instance milta hai."
:::

:::qa
Prototype kab sahi scope hai?
---
Bolo: "Jab har maang pe naya object chahiye, jaise apne number wala ticket. Phir har getBean ya injection constructor dobara chalata hai."
:::

:::qa
Prototype ko singleton mein inject karna jaal kyun hai?
---
Bolo: "Singleton ek baar banta hai, isliye use ek prototype milta hai aur woh use rakhta hai. Main uski jagah ObjectProvider inject karta hoon aur jab naya chahiye tab getObject() call karta hoon."
:::

:::qa
Request aur session scope kya hain?
---
Bolo: "Request scope har HTTP request par ek bean hai, aur session scope har browser session par ek. Singleton unhe scoped proxy se use karta hai."
:::

:::qa
Code mein singleton aur prototype ka saboot kaise doge?
---
Bolo: "Main static counter se constructor runs ginta hoon. Singleton 1 aur 1 print karta hai; prototype 1 phir 2. Identity hash kabhi print nahi karta, kyunki woh har run badalta hai."
:::
