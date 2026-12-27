---
title: Spring kya hai
slug: what-spring-is
section: spring
description: "Spring ek framework hai jo aapke objects banata hai aur har class ko woh helper de deta hai jo use chahiye."
tags: [spring, spring-boot, ioc]
template: concept
code: java
---

## Why it matters

Agar `Gate` ke andar `new Fee()` likha ho, to asli price us class tak pahunchti hi nahi. Test ke liye doosri price chahiye ho to aapko `Gate` kholni padti hai, aur har naya rule usi file mein aata jaata hai. Interviewer yahi problem poochta hai, kyunki Spring isi jhanjhat ko class se bahar nikalne ke liye bana hai. Asli job mein ek hi desk class 40 bhi charge kar sakti hai aur 0 bhi, kyunki price us class ke bahar se aati hai.

## Definition

Ek restaurant kitchen socho jahan chef sirf khana banata hai aur prep station use kati hui sabziyan hand-over karta hai, na ki chef khud order ke beech khet mein jaakar sabzi ugaaye. Spring ek framework hai—matlab ek aisi library jo aapke program ka ek fixed kaam khud sambhalti hai, aur yahan woh kaam objects banana hai. Aap class likhte ho, aur Spring uska object banakar use woh helper de deta hai jo use chahiye. Is tarah helper bahar se dene ko dependency injection kehte hain: class apna helper bahar se paati hai, khud `new` se nahi banati.

Spring Boot us framework ko start karne wala launcher hai jo pehle se kuch sensible choices lekar aata hai. Web starter maango to Boot saath mein server bhi start kar deta hai—server woh program hai jo request ka intezaar karta hai aur jawab bhejta hai.

Chhota example: `new Gate(new Fee(40))` 40 print karta hai kyunki `Gate` ne 40 nahi chuna, balki `main` ne `Fee` banayi aur gate ko de di.

## How it works

### `new` jo ganth baandhta hai

Java Core mein aap `new` se object banana aur constructor mein doosra object pass karna seekh chuke ho. Yahi dependency injection hai, aur yeh naam Spring se bhi purana hai. Injection ka matlab bas itna hai ki helper bahar se aata hai, isliye `Gate` yeh decide nahi karti ki kaun si `Fee` maujood hai.

Problem tab shuru hoti hai jab class apna helper khud bana leti hai. `int charge() { return new Fee().price(); }` `Fee` ko class ke andar chhupa deta hai, jisse na test 40 pass kar sakta hai aur na doosri desk wahi fee share kar sakti hai. Price badalne ka matlab `Fee` edit karna padta hai, aur phir jo bhi gate `new Fee()` karti hai woh nayi price utha leti hai, chahe use chahiye ya nahi.

`HiddenNew` 50 print karta hai kyunki gate khud `Fee` banati hai aur uski `price()` method 50 return karti hai. `main` ke paas 40 dene ka koi rasta nahi hai; program compile to hota hai, par output phir bhi galat hai kyunki asli price method tak pahunchi hi nahi.

`HandWire` wahi desk hai, bas helper bahar se diya gaya hai. `main` ek `Fee(40)` banati hai aur `new Gate(fee)` se us object ko gate ke constructor mein deti hai, jisse `charge()` usi fee se `price()` poochkar 40 print karta hai. Price 45 karni ho to aap sirf `main` ki call badalte ho aur `Gate` ki file waisi hi rehti hai. Do gates ek hi `Fee` object hold kar sakti hain—yahi sharing hai: ek jagah decide hota hai ki kitni fees banengi, aur baaki sab classes wahi object reuse karti hain.

### Container kya jodta hai

Haath se wiring karna tab tak aasaan rehta hai jab tak classes kam hon. Jab library program mein desk, fee, store, clock, aur web adapter sab jud jaate hain, tab `main` `new` ki lambi line ban jaati hai jahan order maayne rakhta hai—desk se pehle fee banani padti hai, kyunki desk ke constructor ko fee chahiye. Container constructors padhkar pehle fee banata hai, phir desk banata hai, aur objects ko sambhal kar rakhta hai taaki agli call unhe dobara use kar sake.

Is ulte control ko inversion of control kehte hain: aap objects khud construct nahi karte, balki framework unhe banakar aapko de deta hai. Classes aap hi likhte ho, bas har `main` mein haath se wiring ki list likhna band kar dete ho.

Spring wahi container hai, aur Spring Boot uske upar ek launcher hai (Boot koi alag language nahi hai). Boot application ki ek `main` method container start karti hai, ek `pom.xml` build file starters ki list rakhti hai, aur aapki classes aur settings apne-apne folders mein rehti hain. Starter jars ka ek curated bundle hai—web starter embedded Tomcat server le aata hai taaki aapko server socket khud na likhna pade. Andar se `@SpringBootApplication` teen annotations ko jodta hai: `@SpringBootConfiguration`, `@EnableAutoConfiguration`, aur `@ComponentScan`, aur jab default aapke kaam ka na ho to aap use badal sakte ho.

### Version baseline: Spring Boot 4.2.0 vs Spring Boot 3.x

Is course ka `spring-library` project **Spring Boot 4.2.0** (Java 21) par chalta hai, jabki zyada tar job interviews mein **Spring Boot 3.x** ko baseline maana jaata hai. Dono `jakarta.*` package namespace use karte hain, isliye aapke core Spring concepts seedhe apply hote hain. Boot 3.x aur Boot 4.2.0 ke beech teen main farak yaad rakho:

- **Web starter:** Boot 3.x mein `spring-boot-starter-web` hota hai, jabki Boot 4.2.0 mein `spring-boot-starter-webmvc` hai.
- **MVC test annotation:** `@WebMvcTest` Boot 3.x mein `org.springframework.boot.test.autoconfigure.web.servlet` mein tha, aur Boot 4.2.0 mein `org.springframework.boot.webmvc.test.autoconfigure` mein hai.
- **Actuator health body:** `/actuator/health` details enable karne par (`management.endpoint.health.show-details`) `status` aur `components` dikhata hai.

Yeh chapter `@Component` aur `@SpringBootApplication` nahi dikhata, kyunki woh agle chapters mein project folders ke baad aate hain. Yahan ke programs plain Java hain—wahi Java jo aapne Java Core mein padhi—kyunki annotations baad mein isi wiring ka naam hongi, aur unka matlab tabhi samajh aata hai jab aap haath ki wiring dekh chuke hon.

| | class ke andar `new` | constructor injection | container, baad mein |
| --- | --- | --- | --- |
| Kya hai | Class khud helper banati hai | Caller helper deta hai | Ek jagah graph banati hai |
| Syntax | `return new Fee().price()` | `new Gate(new Fee(40))` | Yeh aap chapter 4 mein seekhoge |
| Kab use karo | Collaborator ke liye lagbhag kabhi nahi | Default jo aap pehle se jaante ho | Jab kai classes helpers share karein |
| Speed ya memory | Har call pe naya helper | Ek helper, wahi object pass karo to reuse | Ek shared helper jab tak aap zyada na maango |
| Common pitfall | Hardcoded keemat jo caller badal nahi sakta | Helper pass karna bhoolna, compile nahi hota | Classes ka naam diye bina container ki ummeed |

Kaun sa chunoon? Helper us class ko bahar se do jo use karti hai, aur business methods ke andar collaborator ke liye `new` mat likho. Jab classes badhen, container wahi wiring sambhal lega jo aaj `main` kar rahi hai—bas woh faisla ek jagah rakha hoga.

Spring ki history bhi isi problem se nikli hai. Purane Java web apps objects ko servlet ke andar banate the—servlet woh class hai jo request aane par chalti hai—isliye ek chhote test ke liye bhi server chahiye hota tha. Spring 2004 mein aaya aur wiring ko class se bahar le aaya, phir Boot 2014 mein aaya taaki aapko pehli request se pehle har jar aur har server setting khud na likhni pade. Annotation se pehle yeh idea samajhna zaroori hai, kyunki idea ke bina annotation chhipe hue `new` par bas ek label reh jaata hai.

## Example

Ek gate jo `new` chhupati hai, phir wahi gate jise fee di jaati hai. Lines guess karo.

```java HiddenNew.java run
public class HiddenNew {
    public static void main(String[] args) {
        // the gate builds its own fee, so the mess price never arrives
        Gate gate = new Gate();
        System.out.println(gate.charge());
    }
}

class Gate {
    int charge() {
        return new Fee().price();
    }
}

class Fee {
    int price() {
        return 50;
    }
}
```

**Expected output**

```output
50
```

```java HandWire.java run
public class HandWire {
    public static void main(String[] args) {
        // main builds the fee and hands it to the gate
        Fee fee = new Fee(40);
        Gate gate = new Gate(fee);
        System.out.println(gate.charge());
    }
}

class Fee {
    private final int price;

    Fee(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

class Gate {
    private final Fee fee;

    Gate(Fee fee) {
        this.fee = fee;
    }

    int charge() {
        return fee.price();
    }
}
```

**Expected output**

```output
40
```

`HiddenNew` compile hota hai aur chalta hai. Yahi dhoka hai. Gate us `Fee` se poochti hai jo usne khud banayi. Woh `Fee` 50 kehti hai. `main` mein koi line 40 pass nahi kar sakti, kyunki `Gate` ka constructor koi argument nahi leta. `HandWire` tab compile nahi hota jab aap fee bhool jao. Yahi maqsad hai. Gayab helper chup ke galat number nahi deta. Compiler file rok deta hai. `charge` sirf woh fee padhta hai jo use mili. 40 isliye print hota hai kyunki `main` ne `new Fee(40)` chuna.

Khud try karo. `HandWire` mein fee 40 se banti hai. `charge()` kya print karta hai, aur 40 kisne chuna?

:::answer
40. main ne new Fee(40) se chuna aur woh object gate ko diya. Gate new call nahi karti. HiddenNew 50 print karta hai kyunki uski fee gate ke andar banti hai aur 50 hardcoded hai. Fix constructor hai. Har method mein alag number daalna fix nahi hai.
:::

## Common mistakes

- Spring ko language maan lena. Woh library hai, aur Boot us library ko start karta hai.
- Fee chahiye us class ke andar `new Fee()` rakhna, phir yeh dekhna ki test price kyun nahi badal sakta.
- Compile hone wale program ko sahi maan lena. `HiddenNew` compile hota hai aur 50 print karta hai.
- Annotation ka intezaar karna jab constructor mein helper dena Java Core mein pehle se hai.
- Ek fee share karne ke liye number 40 ko do classes mein copy karna. Wahi object pass karo.
- Boot ka saal yaad karke wiring ki problem chhod dena. Interview wiring ke baare mein hai.

## Summary

- **Andar ka new.** Gate ke andar `new` fee ko chhupata hai. Print 50 hai, aur 40 andar aa nahi sakti.
- **Injection.** `main` `Fee(40)` banati hai aur use deti hai. Print 40 hai.
- **Control.** Baad mein container woh graph banata hai, taaki `main` lambi na hoti rahe.
- **Boot.** Boot container ko defaults (`@SpringBootApplication`) ke saath start karta hai. Web starter pe server bhi aata hai.
- **Versions.** Yeh course Spring Boot `4.2.0` (`spring-boot-starter-webmvc`, `jakarta.*`) par chalta hai, jabki interviews aksar `3.x` (`spring-boot-starter-web`) ko baseline maante hain.

Aage Boot project ke folders ka fixed set hota hai, aur ek file jo starters ki list rakhti hai. Woh file Maven ki build file hai.

## Practice

1. Maan lo aap `HandWire` badalte ho taaki `main` `new Fee(75)` banakar `new Gate(fee)` ko de. `gate.charge()` kya print karega, aur bina argument ke `new Gate()` call karne par kya hoga?

:::answer
75 print hoga, kyunki Gate constructor mein mili Fee(75) ko padhti hai. Bina argument ke new Gate() call karna compile fail karega—javac use reject kar dega kyunki Gate ke paas sirf Gate(Fee) constructor hai. Yahi compile-time check missing dependency ko rokta hai.
:::

2. Aapke teammate ka interview project Spring Boot 3.x par `spring-boot-starter-web` use karta hai, jabki is course ki `pom.xml` Boot 4.2.0 par `spring-boot-starter-webmvc` use karti hai. Dono servlet aur validation APIs ke liye kaun sa package namespace use karte hain?

:::answer
Spring Boot 3.x aur Spring Boot 4.2.0 dono jakarta.* namespace use karte hain. Boot 4.2.0 mein web starter ka naam spring-boot-starter-web se spring-boot-starter-webmvc hua hai, aur @WebMvcTest org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest mein move hua hai.
:::

## Interview Q&A

:::qa
Spring kaun si problem hal karta hai?
---
Jo class khud apna helper banati hai, woh helper ko chhupa deti hai. HiddenNew 50 print karta hai kyunki gate aisi fee banati hai jo 50 return karti hai, aur main 40 pass nahi kar sakta. Spring woh framework hai jo objects banata hai aur har class ko woh helper deta hai jo usne constructor mein manga. Aapki classes plain Java rehti hain. Wiring ek jagah chali jaati hai. Spring Boot us container ko defaults ke saath start karta hai, isliye pehli request se pehle aap server aur jars khud nahi jodte.
:::

:::qa
Spring aur Spring Boot mein farak kya hai?
---
Spring container hai, aur uske ird-gird ka programming model. Spring Boot launcher hai. Uske paas ek main method hoti hai, starters jo jars laate hain, aur defaults jaise ek server jo process ke andar chalta hai. Boot aapki Gate class ki jagah nahi leta. Gate phir bhi gate hai. Boot yeh hai ki process kaise start hoti hai aur classpath pe kaun si libraries hain. Yeh chapter Boot start nahi karta. Yeh woh wiring dikhata hai jise Boot baad mein sambhalega.
:::

:::qa
Kya dependency injection Spring ki feature hai?
---
Nahi. Constructor mein helper dena Java hai. HandWire yeh bina Spring jar ke karta hai, aur print 40 hai. Spring ka hissa bade graph ke liye woh wiring karna hai, lambi main se nahi, class ki declaration se. Agar aap HandWire samjha nahi sakte, baad ke chapters ki annotations sirf labels lagenge. Pehle yeh seekho ki helper bahar se aata hai.
:::

:::qa
Jo program compile ho woh yahan phir bhi galat kyun hai?
---
HiddenNew compile hota hai, chalta hai, aur 50 print karta hai. Bug type ki galti nahi hai. Bug yeh hai ki helper galat jagah banta hai, isliye asli price di nahi ja sakti. Interviewer yeh isliye poochte hain kyunki production mein aisi galti compiler se guzar jaati hai. Fix constructor parameter hai. Us change ke baad fee bhoolna compile error hai. Wahi error aap chahte ho, chup chaap galat number nahi.
:::

:::qa
Container woh kya karega jo main aaj karti hai?
---
main decide karti hai ki ek Fee 40 ki hai aur ek Gate hai jise woh milti hai. Container wahi faisla classes se padhta hai. Pehle fee banata hai, kyunki gate ke constructor ko fee chahiye. Phir objects agli caller ke liye rok kar rakhta hai. Woh start aap application context wale chapter mein dekhenge, jab project ke paas folder layout aur build file ho. Tab tak helpers haath se pass karte raho.
:::

### Interview me ye bolo:

- "Dependency injection ka matlab hai class apne collaborators khud `new` karne ke bajay bahar se leti hai, jisse testing aur ek instance share karna aasaan hota hai."
- "Spring IoC container hai jo beans banata aur wire karta hai, aur Spring Boot launcher hai jo `@SpringBootApplication` ke zariye starters aur auto-configuration laata hai."
- "Yeh course Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `jakarta.*`) par chalta hai, aur concepts Spring Boot 3.x (`spring-boot-starter-web`) ke saath bilkul match karte hain."
