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

40 hardcoded fee us din galat ho jaati hai jis din lab 50 charge karne lagta hai, aur ek number badalne ke liye dubara compile karna chhoti library se galat price ship karwa deta hai. Interview mein profiles aur yeh poocha jaata hai ki environment settings file ko kaise override karti hain. Asli job mein wahi ek desk class `mess` profile par 40 aur `lab` profile par 50 leti hai, bina class ki doosri copy banaye.

## Definition

Profile beans ya settings ka ek naam wala set hai jise `spring.profiles.active` chunta hai, aur `@Profile("mess")` us bean par lagta hai jo sirf tab banti hai jab `mess` active ho. Properties file woh values rakhti hai jo Boot startup par padhta hai, aur environment value use override kar sakti hai—matlab baad wali value pehli ko replace kar deti hai.

Chhota example: `mess` active ho to price bean 40 deti hai, aur `lab` active ho to 50.

## How it works

### Ek class, do beans

`Price` ek plain class hai jisme `final` rupee field hai aur koi `@Component` nahi laga. Agar `@Component` lagate, to component scan ek `Price` banata aur profile methods aur banati—jisse `getBean(Price.class)` ko ek se zyada beans milti aur call fail ho jaati (aur `Price` ka constructor `int` maangta hai, isliye bina-arg component ban bhi nahi sakta). `PriceConfig` ek `@Configuration` class hai, jahan aap `@Bean` methods se beans declare karte ho aur context unke return objects store karta hai. `mess()` par `@Profile("mess")` hai aur woh `new Price(40)` return karti hai, jabki `lab()` par `@Profile("lab")` hai aur woh `new Price(50)` return karti hai—sirf active profile wali method chalti hai aur doosri skip hoti hai, isliye ek hi `Price` banti hai.

`MessFee` `run` se pehle `spring.profiles.active` ko `mess` set karta hai aur `getBean(Price.class).rupees()` 40 print karta hai, jabki `LabFee` profile `lab` set karke 50 print karta hai. Khamosh properties context chapter jaisi hi hain taaki banner number ke saath na mile, aur `web-application-type` `none` hai kyunki yeh chapter port par nahi sunta.

Profile ek setting hai, isliye aap `spring.profiles.active=mess` ko `application.properties` mein bhi rakh sakte ho. System property (jaise yahan `System.setProperty` se set ki gayi) file ko override karti hai, aur usi naam ka environment variable (machine par process ke bahar ki setting) dono ko override karta hai. Config ka yahi point hai: jar wahi rehta hai, aur machine decide karti hai ki `mess` chalega ya `lab`. Asli passwords jaise database password ko committed file se bahar environment mein rakho (yahan ke sample prices sirf padhane ke numbers hain).

### Properties aur YAML

`application.properties` `key=value` lines aur dots use karti hai, jabki `application.yml` wahi map indentation (line ki shuruaat ke spaces) se likhti hai—jaise properties ka `fee.rupees=40` YAML mein `fee:` ke neeche `rupees: 40` hota hai. Boot dono formats ko program ki settings se bind kar deta hai. Is course ki project file sirf banner aur logs band rakhti hai, aur prices `@Bean` methods mein rakhe gaye hain taaki profile ka farak Java mein saaf dikhe. Baad ki service 40 ko `application-mess.properties` mein `fee.rupees=40` rakhkar `@Value("${fee.rupees}")` se padh sakti hai—jo bahar se value aane ka wahi idea hai.

`@Configuration` class par `@Profile` lagane se profile na milne par poori class band ho jaati hai, jabki ek `@Bean` method par `@Profile` sirf usi method ko skip karta hai. Yahan method form use ki gayi hai taaki dono prices ek hi class mein saath dikh sakein. Dono profiles ek saath active karne par dono beans banengi aur `getBean(Price.class)` fail ho jaayega, isliye yeh programs ek hi profile active karti hain.

| | application.properties | application.yml | profile |
| --- | --- | --- | --- |
| Kya hai | `key=value` lines | Wahi map, indented | Beans ya files ka naam wala set |
| Syntax | `fee.rupees=40` | `fee:` phir `rupees: 40` | `@Profile("mess")` |
| Kab use karo | Chhoti settings | Nested settings jo padhna aasaan ho | Mess versus lab, ya dev versus prod |
| Speed ya memory | Startup pe ek baar padhi | Startup pe ek baar padhi | Jo beans na milen woh banti nahi |
| Common pitfall | File mein commit kiya secret | Jahan space chahiye wahan tab | Ek type ke do beans dono active |

Kaun sa chunoon? Settings ko properties ya YAML mein rakho (jo bhi team pehle se padhti ho), aur `@Profile` tab use karo jab poori bean sirf kisi ek environment mein honi chahiye. Secrets ko file ke upar environment mein rakho, aur alag class compile karne ki jagah ek hi `Price` class ke saath active profile badlo.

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
