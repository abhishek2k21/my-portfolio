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

40 hardcoded fee us din galat ho jaati hai jis din lab 50 charge karne lagta hai, aur ek number badalne ke liye dubara compile karna chhoti library se galat price ship karwa deta hai. Interview mein profiles, `@ConfigurationProperties`, aur Boot ki config precedence poochhi jaati hai—aapko pata hona chahiye ki command-line args, system properties, aur OS environment variables config files ko override karte hain. Asli job mein wahi ek desk class `mess` profile par 40 aur `lab` profile par 50 leti hai, bina class ki doosri copy banaye.

## Definition

Profile ko phone ke sound mode ki tarah samjho: hardware wahi rehta hai, par "silent" se "outdoor" par switch karne se ringtone aur volume settings badal jaati hain. Spring Boot mein profile beans ya settings ka ek naam wala set hai jise `spring.profiles.active` chunta hai, aur `@Profile("mess")` us bean par lagta hai jo sirf tab banti hai jab `mess` active ho. External config ek pakka precedence order follow karta hai—`command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`—taaki upar ki layer neeche wali file ko override kar sake.

Chhota example: `mess` active ho to price bean 40 deti hai, aur `lab` active ho to 50.

## How it works

### Ek class, do beans

`Price` ek plain class hai jisme `final` rupee field hai aur koi `@Component` nahi laga. Agar `@Component` lagate, to component scan ek `Price` banata aur profile methods aur banati—jisse `getBean(Price.class)` ko ek se zyada beans milti aur call fail ho jaati (aur `Price` ka constructor `int` maangta hai, isliye bina-arg component ban bhi nahi sakta). `PriceConfig` ek `@Configuration` class hai, jahan aap `@Bean` methods se beans declare karte ho aur context unke return objects store karta hai. `mess()` par `@Profile("mess")` hai aur woh `new Price(40)` return karti hai, jabki `lab()` par `@Profile("lab")` hai aur woh `new Price(50)` return karti hai—sirf active profile wali method chalti hai aur doosri skip hoti hai, isliye ek hi `Price` banti hai.

`MessFee` `run` se pehle `spring.profiles.active` ko `mess` set karta hai aur `getBean(Price.class).rupees()` 40 print karta hai, jabki `LabFee` profile `lab` set karke 50 print karta hai. Khamosh properties context chapter jaisi hi hain taaki banner number ke saath na mile, aur `web-application-type` `none` hai kyunki yeh chapter port par nahi sunta.

Profile ek setting hai, isliye aap `spring.profiles.active=mess` ko `application.properties` mein bhi rakh sakte ho. Spring Boot config ko ek pakke precedence order mein resolve karta hai (sabse upar se sabse neeche):

`command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`

Matlab OS environment variable (`SPRING_PROFILES_ACTIVE=lab`) `application-lab.properties` aur `application.properties` dono ko override karta hai, Java system property (`-Dspring.profiles.active=lab` ya `System.setProperty`) OS environment variable ko override karti hai, aur command-line argument (`--spring.profiles.active=lab`) sab par jeet jaata hai. Config ka yahi point hai: jar wahi rehta hai, aur runtime decide karta hai ki `mess` chalega ya `lab`. Asli passwords jaise database password ko committed file se bahar environment mein rakho (yahan ke sample prices sirf padhane ke numbers hain).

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

### Typed config: `@ConfigurationProperties`, `@ConditionalOnProperty`, aur relaxed binding

Asli services mein har jagah `@Value("${...}")` bikhairne ke bajay, `@ConfigurationProperties` se poore prefix ko ek type-safe Java `record` mein bind karo aur `@Validated` se startup par hi check kar lo:

```java
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "my.app")
public record AppProps(@Min(1024) int port, @NotBlank String name) {}
```

Bina alag profile banaye kisi ek bean ko property se on/off karne ke liye `@ConditionalOnProperty` use hota hai:

```java
@Bean
@ConditionalOnProperty(name = "my.app.feature-enabled", havingValue = "true")
Price auditPrice() {
    return new Price(60);
}
```

Spring Boot ki **relaxed binding** OS environment variables ko apne aap property keys se jod deti hai: OS environment mein `MY_APP_PORT=9090` `AppProps` ke `my.app.port` par bind hota hai (aur `application.properties` ke `my.app.port=8080` ko override karta hai), aur `MY_APP_FEATURE_ENABLED=true` `my.app.feature-enabled` par bind hota hai.

`pom.xml` mein web aur validation starters ke liye Spring Boot `4.2.0` `spring-boot-starter-webmvc` use karta hai (jabki Boot 3 mein `spring-boot-starter-web` tha):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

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
- Yeh maan lena ki `application.properties` OS environment variable ya command-line arg ko override karega.
- YAML mein tab. YAML spaces chahti hai.
- Yeh ummeed ki inactive bean ya band `@ConditionalOnProperty` bean maujood hai. Woh bani hi nahi.

## Summary

- **Profile.** `spring.profiles.active` `@Profile("mess")` (`Price(40)`) ya `@Profile("lab")` (`Price(50)`) chunta hai.
- **Precedence.** `command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`.
- **Typed binding.** `@ConfigurationProperties(prefix = "my.app")` startup par validated `record` bind karta hai, aur `@ConditionalOnProperty` property value se bean toggle karta hai.
- **Relaxed binding.** OS env var `MY_APP_PORT` apne aap `my.app.port` par map hota hai aur file settings ko override karta hai.
- **Files aur secrets.** Properties aur YAML ek hi map hain; passwords committed file se bahar rakho.

Aage controller method HTTP GET ka jawab text Meera se deti hai.

## Practice

1. `application.properties` mein `my.app.port=8080` hai, OS environment mein `MY_APP_PORT=9090` hai, aur app `--my.app.port=7070` ke saath start hota hai. `AppProps.port()` ko kaun si value milegi?

:::answer
7070. Command-line arguments ki precedence sabse zyada hoti hai, isliye woh OS environment variable MY_APP_PORT (jo my.app.port par relaxed-bind hota hai) aur application.properties dono ko override kar deta hai.
:::

2. Agar kisi `@Bean` method par `@ConditionalOnProperty(name = "my.app.feature-enabled", havingValue = "true")` laga ho aur `my.app.feature-enabled` gayab ho to kya hoga?

:::answer
Woh bean nahi banegi. Kyunki matchIfMissing default mein false hota hai, property gayab hone ya "true" ke alawa koi aur value hone par Boot us method ko skip kar deta hai.
:::

## Interview Q&A

:::qa
Spring profile kya hai?
---
Beans ya settings ka naam wala set jo sirf tab hai jab woh naam active ho. MessFee spring.profiles.active ko mess set karti hai aur 40 print karti hai. LabFee lab set karti hai aur 50. Bean method pe @Profile use include ya skip karta hai. Price class wahi rehti hai. Profiles isliye hain taaki ek jar dono jagah chale, doosre codebase ke bina.
:::

:::qa
Spring Boot ka external config precedence order kya hai?
---
Sabse upar se neeche: command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults. Jaise --spring.profiles.active=lab System.setProperty se jeetta hai, jo SPRING_PROFILES_ACTIVE se jeetta hai, jo application-lab.properties aur application.properties se jeetta hai.
:::

:::qa
@ConfigurationProperties aur relaxed binding kaise kaam karte hain?
---
@ConfigurationProperties(prefix = "my.app") properties ke ek group ko typed class ya Java record mein bind karta hai, aur @Validated lagane se startup par hi @Min ya @NotBlank jaise checks chal jaate hain. Relaxed binding MY_APP_PORT jaise OS environment variables ko apne aap my.app.port par map kar deti hai.
:::

:::qa
@Profile ki jagah @ConditionalOnProperty kab use karte hain?
---
Dev, mess, ya prod jaise poore environment switch ke liye @Profile use karo. Jab kisi ek feature flag ya property ke basis par kisi bean ko on ya off karna ho bina naya profile banaye, tab @ConditionalOnProperty(name = "my.app.feature-enabled", havingValue = "true") use karo.
:::

:::qa
Price ko component kyun na mark karo jab bean methods bhi hon?
---
@Component scan se Price banwata, aur @Bean methods aur banati. getBean(Price.class) phir ek se zyada dekhta hai aur fail hota hai. Bina-arg component ban bhi nahi sakta, kyunki Price ka constructor int maangta hai. Price ko plain class rakho aur PriceConfig ko use banane do.
:::

### Interview me ye bolo:

- "Spring Boot config precedence hai: `command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`."
- "`@ConfigurationProperties` ko `@Validated` Java `record` par lagane se startup par typed settings bind aur validate hoti hain, aur relaxed binding `MY_APP_PORT` ko seedhe `my.app.port` par map karti hai."
- "Environment-wide bean sets ke liye `@Profile` aur ek single property se bean toggle karne ke liye `@ConditionalOnProperty` use karo."
