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

Fee rule ek hi shared object honi chahiye taaki dono desks ek hi price padhein, jabki har baar naya number dene wala ticket har maang par naya object hona chahiye. Context ka default ek object per bean hai. Interview mein aapse singleton aur prototype ka farak poocha jaata hai, aur uska saboot ek stable number se dikhana hota hai (har run badalne wale address se nahi). Asli job mein fee ek baar banti hai, jabki ticket 1 aur phir 2 ginta hai kyunki har request par naya object banta hai.

## Definition

Scope batata hai ki context kisi bean ke kitne instances (matlab class ke objects) banata hai. Singleton default hai—yeh ek object banata hai aur usi ko sambhal kar baar-baar deta hai—jabki prototype har baar maangne par ek naya object banata hai. Constructor ke andar ek counter badhakar aap dekh sakte ho ki kaun sa scope chala, bina object ke unstable address par depend kiye.

Chhota example: singleton par do `getBean` calls 1 aur phir 1 print karti hain, kyunki constructor sirf ek baar chala.

## How it works

### Default ek hai

`Counter` mein `static int made` field hai, matlab yeh poori class aur process ki ek hi copy hai, aur iska constructor `made += 1` karta hai. Jab `SingleBoot` bean ko do baar maangkar `made()` print karta hai, to output 1 aur 1 aata hai kyunki doosri `getBean` call ne constructor nahi chalaya—context ne wahi instance wapas de diya jo uske paas pehle se tha. Yahi sharing `SameBean` mein thi, bas ab container ise bina `put` ke karta hai.

Yahan static state sirf padhane ka ek tareeqa hai taaki output har run mein ek jaisa rahe (asli fee ko static counter ki zaroorat nahi hoti). Print mein `System.identityHashCode` mat daalo, kyunki woh number har run mein badalta hai aur exact-output check fail kar dega.

Bina kisi scope annotation wala `@Component` apne-aap singleton hota hai. Aap `@Scope("singleton")` tabhi likhte ho jab shabd ko class par saaf dikhana ho; ise na likhne se hi default behavior dikhta hai.

### Prototype phir se banata hai

`Ticket` par `@Component` aur `@Scope("prototype")` dono lage hain, aur constructor mein wahi counter hai. Jab `ProtoBoot` do baar maangta hai, to 1 aur phir 2 print hota hai kyunki har `getBean` call constructor chalati hai—context prototype ko singleton ki tarah store karke nahi rakhta. Dono programs yeh static field share nahi karte kyunki har program apni alag JVM process mein chalta hai jahan counter 0 se shuru hota hai.

Singleton ke andar prototype inject karna ek aam jaal hai (jiska zikr yahan hai, code nahi). Singleton ka constructor ek hi baar chalta hai, isliye use startup par ek prototype milta hai aur woh usi ko pakad kar baith jaata hai—baad ki calls naya ticket nahi banati. Iska fix yeh hai ki jab zaroorat ho tabhi naya ticket maango, jo ek advanced hook hai jiski fee ko zaroorat nahi—fee singleton hoti hai, aur har baar naya banne wala ticket kinaare par rehta hai jahan `getBean` call hota hai.

Web apps ke liye request scope (har HTTP request par ek bean) aur session scope (har browser session par ek) bhi hote hain. Yeh chapter `web-application-type` ko `none` rakhkar HTTP serve nahi karta, isliye controller chapter tak yeh sirf naam hain—yahan `@Scope("request")` lagane par app start hote hi fail ho jaayegi kyunki koi request maujood nahi hai.

| | singleton | prototype | request scope |
| --- | --- | --- | --- |
| Kya hai | Process ke liye ek instance | Har pooch pe naya instance | Ek instance per HTTP request |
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
