---
title: Config aur profiles
slug: config-profiles
section: spring
description: "Profile yeh chunti hai kaun si fee bean bane, isliye mess 40 hai aur lab 50, class edit kiye bina."
tags: [profile, properties, config]
template: concept
code: java
---

## Why it matters

40 hardcoded fee us din galat hai jis din lab 50 leta hai. Number badalne ke liye dubara compile karna chhoti library ko galat price ship karwa deta hai. Interviewer profiles chahta hai, aur yeh ki environment file ko override kare. Asli job mein wahi desk class profile `mess` pe 40 leti hai aur profile `lab` pe 50. Class ki doosri copy nahi chahiye.

## Definition

Profile beans ya settings ka naam wala set hai. `spring.profiles.active` set chunta hai. `@Profile("mess")` us bean pe nishaan hai jo sirf tab banti hai jab `mess` active ho. Bean woh ek object hai jise framework sambhalta hai. Properties file woh values rakhti hai jo Boot startup pe padhta hai. Environment value file ko override kar sakti hai. Override ka matlab baad wali value pehli ko hata deti hai.

Chhota example: `mess` active ho to price bean 40 kehti hai. `lab` active ho to 50.

## How it works

### Ek class, do beans

`Price` plain class hai jisme final rupee field hai. Woh `@Component` nahi hai. Hota to context scan se ek `Price` banata, aur profile methods aur banati. `getBean(Price.class)` ek se zyada dekhta, aur call fail hoti. `Price` ka constructor `int` maangta hai, isliye bina-argument component ban bhi nahi sakta. `PriceConfig` `@Configuration` hai. Configuration class woh class hai jisme aap methods se beans declare karte ho. Woh do `@Bean` methods rakhti hai. `@Bean` ka matlab method jo object return kare, context use store karta hai. `mess()` `@Profile("mess")` hai aur `new Price(40)` return karti hai. `lab()` `@Profile("lab")` hai aur `new Price(50)` return karti hai. Sirf woh method chalti hai jiski profile active ho. Doosri method skip hoti hai. Ek `Price` maujood hoti hai.

`MessFee` `run` se pehle `spring.profiles.active` ko `mess` set karta hai. Context mess bean banata hai. `getBean(Price.class).rupees()` 40 print karta hai. `LabFee` profile `lab` set karta hai aur 50 print karta hai. Khamosh properties context chapter wahi hain, isliye banner number ke saath nahi milta. `web-application-type` `none` hai kyunki yeh chapter port pe nahi sunta.

Profile setting hai. Aap `spring.profiles.active=mess` `application.properties` mein bhi rakh sakte ho. System property, jaise yeh programs `System.setProperty` se set karti hain, file ko override karti hai. Usi naam ka environment variable dono ko override karta hai. Environment variable process ke bahar ki setting hai, machine pe. Config ka yahi point hai. Jar wahi rehta hai. Machine `mess` ya `lab` decide karti hai. Jo file aap commit karte ho usme password mat rakho. Sample prices secrets nahi hain. Database password environment mein hona chahiye.

### Properties aur YAML

`application.properties` `key=value` ki lines hain. `application.yml` wahi map hai. Map ka matlab naam se value. Properties dots use karti hain. YAML indentation use karti hai, matlab line ki shuruaat ke spaces. Properties mein `fee.rupees=40` YAML mein `fee:` phir `rupees: 40` hai. Boot dono files bind karta hai. Bind ka matlab file ki value ko program ki setting se jodna. Is course ki project file sirf banner aur logs band karti hai. Programs ki prices `@Bean` methods mein hain taaki profile ka farak Java mein dikhe. File mein chhupa number aap shayad na kholo. Baad ki service 40 ko `application-mess.properties` mein `fee.rupees=40` le ja sakti hai aur `@Value("${fee.rupees}")` se padh sakti hai. Woh annotation wahi idea hai jo constructor ka hai. Number bahar se aata hai. Yeh chapter profile switch dikhata hai. Wahi hissa decide karta hai kaun si bean hai.

`@Configuration` class pe `@Profile` poori class ko band kar deta hai jab profile na mile. Ek `@Bean` method pe `@Profile` patla hai. Sirf woh method skip hoti hai. Programs method form use karti hain taaki dono prices ek class mein hon aur aap jodi dekh sako. Dono profiles ek saath active karo to dono beans banti hain. `getBean(Price.class)` phir chun nahi pata, aur lookup fail hoti hai. Yeh programs ek profile activate karti hain.

| | application.properties | application.yml | profile |
| --- | --- | --- | --- |
| Kya hai | `key=value` lines | Wahi map, indented | Beans ya files ka naam wala set |
| Syntax | `fee.rupees=40` | `fee:` phir `rupees: 40` | `@Profile("mess")` |
| Kab use karo | Chhoti settings | Nested settings jo padhna aasaan ho | Mess versus lab, ya dev versus prod |
| Speed ya memory | Startup pe ek baar padhi | Startup pe ek baar padhi | Jo beans na milen woh banti nahi |
| Common pitfall | File mein commit kiya secret | Jahan space chahiye wahan tab | Ek type ke do beans dono active |

Kaun sa chunoon? Setting ki shape properties ya YAML mein rakho, jo team pehle se padhti ho. Profile tab use karo jab poori bean honi chahiye ya nahi. Jo cheez aap lesson mein print na karo, use environment mein rakho, file ke upar. Lab ke liye alag class compile mat karo. Wahi `Price` class, alag active profile.

## Example

Mess, phir lab. Numbers guess karo.

```java MessFee.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@SpringBootApplication
public class MessFee {
    public static void main(String[] args) {
        // mess profile selects the 40 bean
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.profiles.active", "mess");
        try (var ctx = SpringApplication.run(MessFee.class, args)) {
            System.out.println(ctx.getBean(Price.class).rupees());
        }
    }
}

class Price {
    private final int rupees;

    Price(int rupees) {
        this.rupees = rupees;
    }

    int rupees() {
        return rupees;
    }
}

@Configuration
class PriceConfig {
    @Bean
    @Profile("mess")
    Price mess() {
        return new Price(40);
    }

    @Bean
    @Profile("lab")
    Price lab() {
        return new Price(50);
    }
}
```

**Expected output**

```output
40
```

```java LabFee.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@SpringBootApplication
public class LabFee {
    public static void main(String[] args) {
        // lab profile selects the 50 bean
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.profiles.active", "lab");
        try (var ctx = SpringApplication.run(LabFee.class, args)) {
            System.out.println(ctx.getBean(Price.class).rupees());
        }
    }
}

class Price {
    private final int rupees;

    Price(int rupees) {
        this.rupees = rupees;
    }

    int rupees() {
        return rupees;
    }
}

@Configuration
class PriceConfig {
    @Bean
    @Profile("mess")
    Price mess() {
        return new Price(40);
    }

    @Bean
    @Profile("lab")
    Price lab() {
        return new Price(50);
    }
}
```

**Expected output**

```output
50
```

Do programs wahi classes hain, ek setting alag. Mess `Price(40)` banata hai. Lab `Price(50)` banata hai. Doosri `@Bean` method nahi chalti. `getBean(Price.class)` ek bean dhoondhta hai, isliye use chunna nahi padta. Dono profiles active karo to dono beans hongi aur lookup fail hogi. Yeh programs ek activate karti hain.

Khud try karo. `LabFee` profile lab set karti hai. Kya print hota hai?

:::answer
50. Lab bean method new Price(50) return karti hai. Mess method skip hoti hai kyunki uski profile nahi milti. Class Price wahi rehti hai. Sirf active profile badli.
:::

## Common mistakes

- `Price` ko khud `@Component` mark karna aur us type ki `@Bean` methods bhi declare karna.
- Mess aur lab dono ek saath activate karke `getBean(Price.class)` call karna.
- `application.properties` mein database password commit karna.
- 40 ko 50 karne ke liye class edit karna, profile switch karne ki jagah.
- YAML mein tab. YAML spaces chahti hai.
- Yeh ummeed ki inactive bean maujood hai aur default degi. Woh bani hi nahi.

## Summary

- **Profile.** `spring.profiles.active` mess ya lab hai. Ek on hai.
- **Bean.** `@Profile("mess")` `Price(40)` banati hai. Lab `Price(50)` banati hai.
- **Ek type.** `getBean(Price.class)` isliye chalta hai kyunki doosri bean bani nahi.
- **File.** Properties aur YAML ek hi map hain. Environment file ko override karti hai.
- **Secret.** Sample ki prices secrets nahi. Password committed file se bahar rehta hai.

Aage controller method HTTP GET ka jawab text Meera se deti hai.

## Practice

1. `MessFee` `spring.profiles.active` mess set karti hai. Kya print hota hai?

:::answer
40. PriceConfig.mess woh bean method hai jiski profile milti hai. Woh Price(40) return karti hai. Lab method nahi chalti. getBean usi ek Price ko dhoondhta hai.
:::

2. `MessFee` aur `LabFee` ke beech kya badalta hai, aur kya wahi rehta hai?

:::answer
Active profile mess se lab ho jati hai, aur printed number 40 se 50. Price class aur do bean methods wahi text hain. Class ki doosri copy nahi chahiye. Dono profiles ek saath activate karna getBean ko fail karta, kyunki do Price beans hoti.
:::

## Interview Q&A

:::qa
Spring profile kya hai?
---
Beans ya settings ka naam wala set jo sirf tab hai jab woh naam active ho. MessFee spring.profiles.active ko mess set karti hai aur 40 print karti hai. LabFee lab set karti hai aur 50. Bean method pe @Profile use include ya skip karta hai. Price class wahi rehti hai. Profiles isliye hain taaki ek jar dono jagah chale, doosre codebase ke bina.
:::

:::qa
Price ko component kyun na mark karo jab bean methods bhi hon?
---
@Component scan se Price banwata, aur @Bean methods aur banati. getBean(Price.class) phir ek se zyada dekhta hai aur fail hota hai. Bina-arg component ban bhi nahi sakta, kyunki Price ka constructor int maangta hai. Programs Price ko plain class rakhte hain aur PriceConfig use banati hai. Ek active profile, ek bean.
:::

:::qa
application.properties ko kya override karta hai?
---
System property file ko override karti hai. Environment variable system property aur file dono ko override karti hai. Isliye yeh programs spring.profiles.active System.setProperty se set karti hain aur chunav ke liye committed file pe nahi tikti. Password environment mein hona chahiye, us file mein nahi jo aap commit karte ho. Sample prices padhane ke numbers hain, isliye woh profile annotation ke paas hain jahan aap unhe dekh sako.
:::

:::qa
Properties aur YAML mein farak kya hai?
---
Woh ek map ki do likhawat hain. Properties file mein fee.rupees=40 YAML mein fee, phir rupees, 40 hai. Boot dono padhta hai. YAML spaces pe sakht hai. Tab parse error hai. Jo spelling team pehle se use karti hai woh lo. Is chapter ka chalne wala farak profile hai, file format nahi. Project ki application.properties sirf banner aur logs ko khamosh karti hai.
:::

:::qa
Agar koi profile na mile to kya hota hai?
---
Koi bean method nahi chalti. getBean(Price.class) throw karta hai kyunki Price hai hi nahi. Programs run se pehle hamesha mess ya lab set karti hain, isliye ek method chalti hai. Asli service mein property bhoolna startup failure hai. Chup chaap 0 lena us se ganda hai, kyunki galat price nikal jaati hai. Har deployment ko profile do, ya ek bean ko bina profile ke rakho taaki woh default ke roop mein ho.
:::
