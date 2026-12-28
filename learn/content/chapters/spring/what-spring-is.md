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

Hostel mess socho. Cook sabzi khud nahi ugaata. Manager har subah sabzi la deta hai, cook bas khana banata hai. Spring objects ke liye wahi manager hai: har class ko woh helper la deta hai jo use chahiye.

**Version baseline.** Yeh course Spring Boot 4.2.0 pe chalta hai. Interview mein zyada tar Boot 3.x poochha jaata hai, isliye Boot 3.x aapka interview baseline hai. Jahan dono alag hain, chapter dono naam dega. `jakarta.*` packages dono mein wahi rehte hain.

Agar `Gate` ke andar `new Fee()` likha ho, to asli price us class tak pahunchti hi nahi. Test ke liye doosri price chahiye ho to aapko `Gate` kholni padti hai, aur har naya rule usi file mein aata jaata hai. Interviewer yahi problem poochta hai, kyunki Spring isi jhanjhat ko class se bahar nikalne ke liye bana hai. Asli job mein ek hi desk class 40 bhi charge kar sakti hai aur 0 bhi, kyunki price us class ke bahar se aati hai.

## Definition

Spring ek framework hai—matlab ek aisi library jo aapke program ka ek fixed kaam khud sambhalti hai, aur yahan woh kaam objects banana hai. Aap class likhte ho, aur Spring uska object banakar use woh helper de deta hai jo use chahiye. Is tarah helper bahar se dene ko dependency injection kehte hain: class apna helper bahar se paati hai, khud `new` se nahi banati.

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

Spring wahi container hai, aur Spring Boot uske upar ek launcher hai (Boot koi alag language nahi hai). Boot application ki ek `main` method container start karti hai, ek build file starters ki list rakhti hai, aur aapki classes aur settings apne-apne folders mein rehti hain. Starter jars ka ek bundle hai—web starter server le aata hai taaki aapko server socket khud na likhna pade. Boot ki choice default hoti hai, aur jab default aapke kaam ka na ho to aap use badal dete ho.

Yahan ke runnable programs plain Java hain, taaki wiring pehle dikhe. Boot start karne wali annotation neeche hai, aur chapter 4 use chalaayega.

### Auto-configuration: Boot table pehle se laga deta hai

Hotel ka room socho. Bed, towel, aur kettle pehle se rakhe hain. Aap bas apna bag laate ho. Auto-configuration wahi room hai: Boot classpath dekhkar sensible beans pehle se bana deta hai.

`@SpringBootApplication` ek mein teen annotations hain. `@SpringBootConfiguration` main config class ko mark karti hai. `@EnableAutoConfiguration` auto-configuration on karti hai. `@ComponentScan` is package aur uske subpackages mein aapke beans dhoondhti hai (chapter 4).

```java
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// @SpringBootApplication = @SpringBootConfiguration
//     + @EnableAutoConfiguration + @ComponentScan
@SpringBootApplication
class LibraryApplication {
    public static void main(String[] args) {
        SpringApplication.run(LibraryApplication.class, args);
    }
}
```

Starter woh hai jisse aap room ki type maangte ho. Web starter add karo (chapter 2), to Boot ko classpath pe web classes dikhti hain. Phir woh server aur web beans bana deta hai. Starter nahi, to server nahi.

Auto-configuration ke beans conditional hote hain. `@ConditionalOnClass` ka matlab: yeh bean tabhi banao jab woh class classpath pe ho. `@ConditionalOnMissingBean` ka matlab: tabhi banao jab aapne apna bean na banaya ho. Yeh bharosa sirf auto-configuration mein hai, kyunki Boot auto-configuration ko aapki config ke baad process karta hai—tab tak aapka bean dikh chuka hota hai, isliye Boot peeche hat jaata hai. Apni `@Configuration` class mein yahi annotation order par nirbhar hai: condition aapke doosre bean ke register hone se pehle check ho jaaye to duplicate bean ban sakta hai. Isliye `@ConditionalOnMissingBean` ko auto-configuration ka tool samjho, apni config ka nahi.

```java
package dev.learn.library;

import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.context.annotation.Bean;

@AutoConfiguration // Boot ise aapki config ke baad process karta hai
class FeeAutoConfiguration {
    @Bean
    @ConditionalOnMissingBean
    Fee fee() {
        return new Fee(40); // sirf tab, jab aapne apna Fee bean na banaya ho
    }
}
```

Sirf `@AutoConfiguration` likhne se class register nahi hoti. Boot auto-configuration classes ko classpath par rakhi ek registration file se dhoondhta hai: class ka fully qualified name, ek line mein ek, `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` mein likho. Yahi file starter jar ka tareeka hai Boot ko bolne ka "is class ko consider karo" — `@EnableAutoConfiguration` use padhti hai, phir upar wali conditions tay karti hain ki uske beans banein ya nahi. Boot 3.x mein bhi yahi file hai, isliye interview jawab bhi yahi hai. Entry bhool gaye to Boot class ko aapki config ke baad auto-configuration ke roop mein kabhi process nahi karega — starter jar mein, jahan use koi component-scan nahi karta, woh milti hi nahi.

```text
# src/main/resources/META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
dev.learn.library.FeeAutoConfiguration
```

Samajh na aaye ki bean kyun bana? App ko `--debug` ke saath start karo. Boot conditions report print karta hai: positive matches (kaun se beans bane, aur kyun) aur negative matches (kaun se skip hue, aur kyun). Guess karne se pehle woh report padho.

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

Khud try karo. Ek parking desk ko `new Desk(new Fee(75))` se banaya gaya hai, aur `charge()` usi fee ki price return karta hai. Kya print hoga, aur 75 kisne chuna? Desk ke andar `new Fee()` hota to kya badalta?

:::answer
75 print hoga. main ne new Fee(75) se chuna aur woh object desk ko diya; desk khud new nahi karti. Desk ke andar new Fee() hota to main 75 de hi nahi sakti thi—desk apni hardcoded price print karti, jaise HiddenNew mein 50 hua tha.
:::

## Common mistakes

- Spring ko language maan lena. Woh library hai, aur Boot us library ko start karta hai.
- Fee chahiye us class ke andar `new Fee()` rakhna, phir yeh dekhna ki test price kyun nahi badal sakta; ya ek fee share karne ke liye number 40 ko do classes mein copy karna. Wahi object pass karo.
- Compile hone wale program ko sahi maan lena. `HiddenNew` compile hota hai aur 50 print karta hai.
- Annotation ka intezaar karna jab constructor mein helper dena Java Core mein pehle se hai. Aur `@ConditionalOnMissingBean` ko apni `@Configuration` mein lagakar hamesha peeche hatne ki ummeed karna: woh bharosa sirf auto-configuration mein hai, apni config mein order matter karta hai aur duplicate bean ban sakta hai.
- `@AutoConfiguration` likhkar class ko `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` mein list karna bhool jaana. Us entry ke bina Boot use auto-configuration ke roop mein process nahi karta; starter jar mein uske beans chup chaap kabhi aate hi nahi.
- Versions mix karna: is Boot 4.2.0 course mein Boot 3 ke starter naam likhna, ya Boot 3.x interview jawab mein ulta karna.

## Summary

- **Andar ka new.** Gate ke andar `new` fee ko chhupata hai. Print 50 hai, aur 40 andar aa nahi sakti.
- **Injection.** `main` `Fee(40)` banati hai aur use deti hai. Print 40 hai.
- **Auto-configuration.** `@SpringBootApplication` matlab config, auto-configuration, aur component scan. `@AutoConfiguration` class tab register hoti hai jab uska fully qualified name `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` mein likha ho; sirf annotation use register nahi karti. `@ConditionalOnMissingBean` auto-configuration mein peeche hat-ta hai kyunki woh aapki config ke baad process hoti hai; apni `@Configuration` mein woh order-dependent hai. `--debug` conditions report dikhata hai.
- **Starters.** Starter jars ko classpath pe rakhta hai. Phir Boot matching beans banata hai, jaise web starter pe server.
- **Versions.** Yeh course Boot 4.2.0 hai. Interview baseline Boot 3.x hai, aur jahan farak hai wahan dono naam milenge.

Aage Boot project ke folders ka fixed set hota hai, aur ek file jo starters ki list rakhti hai. Woh file Maven ki build file hai (chapter 2).

## Practice

1. Ek canteen counter apna helper chhupata hai: `charge()` `new Meal().price()` return karta hai, aur `Meal.price()` 80 return karti hai. Aaj ki asli price 65 hai. Kya print hoga, aur kaun si ek change `main` ko 65 dene degi?

:::answer
80 print hoga, kyunki counter apna Meal khud banata hai. Counter ko ek constructor do jo Meal le, aur main ko new Meal(65) dene do. Phir charge() 65 print karega, aur price badalne pe counter class nahi badlegi.
:::

2. Aap apna `Fee` bean banate ho, price 55. Boot ki auto-configuration ke paas bhi ek `Fee` bean hai, `@ConditionalOnMissingBean` ke saath, price 40. Kaun si price use hogi, aur kyun, yeh kaise check karoge?

:::answer
55 use hogi. Boot auto-configuration ko aapki config ke baad process karta hai, isliye @ConditionalOnMissingBean ko aapka Fee bean dikh jaata hai aur Boot apna bean nahi banata. Yeh bharosa apni @Configuration class mein mat rakho—wahan condition pehle check ho jaaye to duplicate bean ban sakta hai. --debug ke saath start karo aur conditions report padho: aapka bean positive match hai, Boot ka bean negative match hai.
:::

## Interview Q&A

:::qa
Spring kaun si problem hal karta hai?
---
Bolo: "Jo class apna helper khud banati hai, woh use chhupa leti hai, isliye test aur caller use badal nahi sakte. Spring objects banata hai aur har class ko woh helper deta hai jo usne maanga."
:::

:::qa
Spring aur Spring Boot mein kya farak hai?
---
Bolo: "Spring woh container hai jo beans banata aur wire karta hai. Spring Boot use starters, defaults, aur auto-configuration ke saath start karta hai, isliye setup kam likhna padta hai."
:::

:::qa
@SpringBootApplication mein kya-kya hota hai?
---
Bolo: "Yeh ek mein teen annotations hain: @SpringBootConfiguration, @EnableAutoConfiguration, aur @ComponentScan. Scan main class ke package aur uske subpackages ko dekhti hai."
:::

:::qa
Auto-configuration kaise decide karti hai ki kya banana hai?
---
Bolo: "Boot candidate classes META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports se padhta hai, phir conditions check karta hai, jaise classpath pe @ConditionalOnClass aur @ConditionalOnMissingBean. Auto-configuration meri config ke baad process hoti hai, isliye main apna bean banaoon to Boot peeche hat jaata hai; apni @Configuration mein @ConditionalOnMissingBean order-dependent hai. --debug conditions report print karta hai."
:::

:::qa
Aap kaun sa Spring Boot version use karte ho?
---
Bolo: "Yeh course Boot 4.2.0 pe hai, aur mera interview baseline Boot 3.x hai. Jahan naam alag hain, jaise web starter, main dono bata sakta hoon."
:::
