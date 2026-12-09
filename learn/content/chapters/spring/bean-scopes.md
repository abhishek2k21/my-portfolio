---
title: Bean scopes
slug: bean-scopes
section: spring
description: "Scope batata hai framework ek bean kitni baar banata hai: singleton ek baar, prototype har getBean pe."
tags: [scope, singleton, prototype]
template: concept
code: java
---

## Why it matters

Fee rule ek object honi chahiye, kyunki do desks wahi price padhein. Jo ticket har pooch pe naya number de, woh har baar naya object hona chahiye. Context ka default ek object hai. Interviewer singleton aur prototype chahta hai, aur aisa saboot jo har run badalne wala address na ho. Asli job mein fee ek baar banti hai, aur ticket 1 phir 2 ginta hai kyunki har pooch doosra object banati hai.

## Definition

Scope yeh hai ki context kitne instances banata hai. Instance ka matlab class ka ek object. Bean woh ek object hai jise framework sambhalta hai. Singleton default hai. Woh ek object banata hai aur use rok kar rakhta hai. Prototype har baar ek naya object banata hai jab aap poochte ho. Jo constructor counter badhaye woh dikhata hai kaun sa hua. Counter woh number hai jo aapne chuna. Woh object ka address nahi hai.

Chhota example: singleton pe do `getBean` calls 1 print karti hain, phir 1. Constructor ek baar chala.

## How it works

### Default ek hai

`Counter` ke paas `static int made` hai. Static ka matlab field class ki hai, har object ki alag copy nahi. Constructor `made += 1` karta hai. `made()` woh number return karta hai. `SingleBoot` bean ko do baar maangta hai aur har baar `made()` print karta hai. Lines 1 aur 1 hain. Doosri pooch ne constructor nahi chalaya. Context ne woh instance diya jo uske paas pehle se tha. Yahi sharing hai jo `SameBean` se thi. Ab container yeh karta hai, bina `put` ke.

Static state yahan padhane wala dial hai. Asli fee ko static counter nahi chahiye. Counter isliye hai taaki print stable ho. `System.identityHashCode` mat print karo. Woh number har run badalta hai, aur site chapter reject karti hai.

`@Component` bina scope annotation singleton hai. Aap `@Scope("singleton")` nahi likhte jab tak shabd class pe dikhana na ho. Program use chhod deta hai taaki default wahi ho jo aap dekho. Default chhupa nahi hai. Woh annotation ki kami hai, aur kami ka matlab singleton hai.

### Prototype phir se banata hai

`Ticket` `@Component` hai aur `@Scope("prototype")`. Wahi counter constructor mein rehta hai. `ProtoBoot` do baar poochta hai. Lines 1 phir 2 hain. Har `getBean` ne constructor chalaya. Context prototype ko us tarah store nahi karta jaise singleton ko. Agli pooch naya object hai, aur static counter badhta hai. Do programs woh field share nahi karte. Har ek apni process hai, isliye counter har run 0 se shuru hota hai.

Singleton mein inject kiya prototype ek jaal hai. Yeh chapter uska naam leta hai aur code nahi karta. Singleton ka constructor ek baar chalta hai, isliye use ek prototype milta hai aur woh use field mein rok kar rakhta hai. Baad mein singleton se poochna naya ticket nahi banata. Fix yeh hai ki ticket us pal maango jab use chahiye. Woh advanced hook hai. Fee ke liye yeh nahi chahiye. Fee singleton hai. Jo ticket har baar naya hona chahiye woh rare case hai. Woh kinaare pe rehta hai jahan `getBean` call hota hai.

Request scope aur session scope web apps ke liye hain. Unka matlab ek bean per HTTP request, ya per browser session. HTTP request woh call hai jo client server ko bhejta hai. Yeh chapter HTTP serve nahi karta, isliye woh scopes sirf naam hain. Request aap controller chapter mein seekhoge. `none` web type wale program mein `@Scope("request")` mat rakho. Request hai hi nahi, aur start fail hota hai.

| | singleton | prototype | request scope |
| --- | --- | --- | --- |
| Kya hai | Process ke liye ek instance | Har pooch pe naya instance | Ek instance per HTTP request |
| Syntax | default, ya `@Scope("singleton")` | `@Scope("prototype")` | Controllers ke saath seekhoge |
| Kab use karo | Fee, desk, store | Ticket jo naya hona chahiye | Value jo ek call ki ho |
| Speed ya memory | Ek object | Har `getBean` pe object | Request se juda, phir chhoot jata hai |
| Common pitfall | Mutable fields jo har caller share kare | Yeh ummeed ki context use rok kar rakhe | Jab request na ho tab use karna |

Kaun sa chunoon? Fee aur desk ko singleton chhod do. Prototype tab lo jab har pooch ko constructor chalana hi ho. Prototype har pooch pe naya object kharch karta hai. Woh speed ki trick nahi hai. Woh sahi hone ka faisla hai, jab sharing galat ho. Production code mein scope ki nakaal ke liye static counter mat rakho. Counter lesson ka naapne wala number hai.

Khamosh properties context chapter jaisi hain. Woh scope nahi hain. Unhe hatao to numbers phir bhi 1 aur 1 hote, banner ke neeche dab kar. Unhe rakho taaki output sirf counter ho.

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
- Prototype ko singleton mein inject karke har method call pe naya ummeed karna. Singleton ka constructor ek baar chala.
- `none` web type wale program pe request scope rakhna.
- Asli fee class mein chhoda hua static counter. Woh lesson ka number tha.
- Ek JVM mein do programs maan lena. Yeh samples alag runs hain, isliye counters har baar 0 se shuru hote hain.

## Summary

- **Default.** `Counter` singleton hai. Do pooch 1 aur 1 print karti hain.
- **Ek baar.** Constructor ek hi baar chala. Context ne instance rakha.
- **Prototype.** `Ticket` 1 phir 2 print karta hai. Har pooch banati hai.
- **Saboot.** Static counter stable hai. Identity hash har run badalta hai.
- **Web scopes.** Request aur session tab tak rukte hain jab tak asli request na ho.

Aage prices class se nikal kar settings mein jaati hain, aur profile yeh chunti hai kaun si bean bane.

## Practice

1. `SingleBoot` `Counter` pe `getBean` do baar call karta hai. Kya print hota hai?

:::answer
1, phir 1. Bina @Scope ke singleton hota hai. Constructor made ko ek baar badhata hai, startup pe. Doosra getBean construct nahi karta. Dono calls wahi static value padhti hain, 1.
:::

2. `ProtoBoot` `Ticket` pe wahi do calls karta hai. Kya print hota hai, aur kaun si annotation ne use badla?

:::answer
1, phir 2. Ticket pe @Scope("prototype") har getBean ko constructor chalaata hai. Static counter badhta hai. Us annotation ke bina lines 1 aur 1 hoti, jaise SingleBoot mein. Khamosh properties count ko nahi chhuati.
:::

## Interview Q&A

:::qa
Default scope kya hai, aur use kaise dekhte ho?
---
Default singleton hai. SingleBoot Counter ko do baar maangta hai aur 1 phir 1 print karta hai. Constructor static counter badhata hai, aur woh ek baar chalta hai. Context doosre getBean pe stored instance deta hai. Uske liye @Scope("singleton") zaroori nahi. Annotation tab chahiye jab shabd class pe chahiye. Ise identity hash se mat saabit karo. Woh value har run badalti hai.
:::

:::qa
Prototype sahi scope kab hai?
---
Jab har pooch naya object honi chahiye. ProtoBoot 1 phir 2 print karta hai kyunki har getBean Ticket banata hai. Fee rule uske liye galat jagah hai. Do desks rule share karna band kar deti. Prototype har pooch pe object kharch bhi karta hai, isliye woh speed ki trick nahi hai. Woh sahi hone ka faisla hai, jab sharing galat ho.
:::

:::qa
Prototype ko singleton mein inject karna jaal kyun hai?
---
Singleton ek baar construct hota hai. Uska constructor us pal ek prototype paata hai aur field rok kar rakhta hai. Baad ki calls usi ek object ko dobara use karti hain. Woh context se phir nahi poochti. Fix yeh hai ki naya ticket us pal maango jab use chahiye, kinaare pe. Yeh chapter woh hook code nahi karta. Woh jaal ka naam leta hai taaki aap shared fee ko prototype bana kar theek na samjho.
:::

:::qa
Request aur session scope ka kya?
---
Request scope ek bean per HTTP request hai. Session scope ek per browser session. Unhe web request chahiye. Yeh programs web application type none set karte hain, isliye request scope startup pe fail hota. Controller chapter wahan hai jahan request maujood hoti hai. Tab tak singleton aur prototype woh do scopes hain jo aap chala kar padh sakte ho.
:::

:::qa
Bean ke field ki jagah static counter kyun?
---
Bean pe field har instance ki hoti hai. Do prototype constructions ke baad dono objects haath mein chahiye do numbers dekhne ko, aur print ulta padhna aasaan hai. Static field process mein constructions ginta hai. SingleBoot use 1 pe atka dikhata hai. ProtoBoot use 2 tak badhta dikhata hai. Woh lesson ka instrument hai. Production fee apna janm static field mein nahi ginti.
:::
