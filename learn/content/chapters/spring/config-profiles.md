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

Notice board pe chipki parchiyan socho. Board pe ek price likhi hai. Upar chipki parchi pe doosri hai. Aap pehle upar wali parchi padhte ho. Config precedence bhi waisi hai: upar wala source jeet-ta hai.

40 hardcoded fee us din galat ho jaati hai jis din lab 50 charge karne lagta hai, aur ek number badalne ke liye dubara compile karna chhoti library se galat price ship karwa deta hai. Interview mein profiles aur woh exact order poochha jaata hai jisme config sources ek doosre ko override karte hain. Asli job mein wahi ek desk class `mess` profile par 40 aur `lab` profile par 50 leti hai, bina class ki doosri copy banaye.

## Definition

Profile beans ya settings ka ek naam wala set hai jise `spring.profiles.active` chunta hai, aur `@Profile("mess")` us bean par lagta hai jo sirf tab banti hai jab `mess` active ho. Properties file woh values rakhti hai jo Boot startup par padhta hai. Wahi key kai jagah set ho to upar wala source jeet-ta hai: pehle command-line arguments, phir system properties, phir environment variables, phir files.

Chhota example: `mess` active ho to price bean 40 deti hai, aur `lab` active ho to 50.

## How it works

### Ek class, do beans

`Price` ek plain class hai jisme `final` rupee field hai aur koi `@Component` nahi laga. Agar `@Component` lagate, to component scan ek `Price` banata aur profile methods aur banati—jisse `getBean(Price.class)` ko ek se zyada beans milti aur call fail ho jaati (aur `Price` ka constructor `int` maangta hai, isliye bina-arg component ban bhi nahi sakta). `PriceConfig` ek `@Configuration` class hai, jahan aap `@Bean` methods se beans declare karte ho aur context unke return objects store karta hai. `mess()` par `@Profile("mess")` hai aur woh `new Price(40)` return karti hai, jabki `lab()` par `@Profile("lab")` hai aur woh `new Price(50)` return karti hai—sirf active profile wali method chalti hai aur doosri skip hoti hai, isliye ek hi `Price` banti hai.

`MessFee` `run` se pehle `spring.profiles.active` ko `mess` set karta hai aur `getBean(Price.class).rupees()` 40 print karta hai, jabki `LabFee` profile `lab` set karke 50 print karta hai. Khamosh properties context chapter jaisi hi hain taaki banner number ke saath na mile, aur `web-application-type` `none` hai kyunki yeh chapter port par nahi sunta.

Profile ek setting hai, isliye aap `spring.profiles.active=mess` ko `application.properties` mein bhi rakh sakte ho. Wahi key kai jagah set ho to precedence decide karti hai: upar wala source jeet-ta hai. Yeh order yaad karo, sabse upar pehle:

1. Command-line arguments, jaise `--fee.rupees=60`
2. System properties, jaise `-Dfee.rupees=55` ya `System.setProperty`
3. OS environment variables, jaise `FEE_RUPEES=50`
4. Profile-specific config, jaise `application-mess.properties`
5. `application.properties` ya `application.yml`
6. `@PropertySource` files
7. Code mein default values

Isliye command-line argument system property ko harata hai, aur system property environment variable ko harati hai. Jar wahi rehta hai, aur machine decide karti hai ki `mess` chalega ya `lab`. Asli passwords jaise database password ko committed file se bahar environment mein rakho (yahan ke sample prices sirf padhane ke numbers hain).

Relaxed binding ka matlab wahi key ka environment-friendly naam bhi chalta hai: dots underscore ban jaate hain, dashes gayab ho jaate hain, aur letters capital ho jaate hain. `fee.rupees` `FEE_RUPEES` banta hai, `my-app.max-pool-size` `MYAPP_MAXPOOLSIZE` banta hai, aur `spring.profiles.active` `SPRING_PROFILES_ACTIVE` banta hai.

### Properties aur YAML

`application.properties` `key=value` lines aur dots use karti hai, jabki `application.yml` wahi map indentation (line ki shuruaat ke spaces) se likhti hai—jaise properties ka `fee.rupees=40` YAML mein `fee:` ke neeche `rupees: 40` hota hai. Boot dono formats ko program ki settings se bind kar deta hai. Is course ki project file sirf banner aur logs band rakhti hai, aur prices `@Bean` methods mein rakhe gaye hain taaki profile ka farak Java mein saaf dikhe. Baad ki service 40 ko `application-mess.properties` mein `fee.rupees=40` rakhkar `@Value("${fee.rupees}")` se padh sakti hai—jo bahar se value aane ka wahi idea hai.

`@Configuration` class par `@Profile` lagane se profile na milne par poori class band ho jaati hai, jabki ek `@Bean` method par `@Profile` sirf usi method ko skip karta hai. Yahan method form use ki gayi hai taaki dono prices ek hi class mein saath dikh sakein. Dono profiles ek saath active karne par dono beans banengi aur `getBean(Price.class)` fail ho jaayega, isliye yeh programs ek hi profile active karti hain.


### Config ko object ki tarah padhna: @ConfigurationProperties

`@Value` ek baar mein ek key padhta hai. Keys ke group ke liye unhe `@ConfigurationProperties` se ek record mein bind karo. `@Validated` aur validation starter (chapter 2) ke saath galat values startup pe fail hoti hain, baad mein galat price charge karne ki jagah.

```java
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;

@ConfigurationProperties(prefix = "fee")
@Validated
record FeeProperties(@Positive int rupees, @NotBlank String desk) { }

@Configuration
@EnableConfigurationProperties(FeeProperties.class)
class FeePropsConfig { }
```

Properties mein `fee.rupees=40` aur `fee.desk=mess` hon to Spring `FeeProperties(40, "mess")` banata hai. `fee.rupees=-5` ho to `@Positive` ki wajah se validation startup pe fail hoti hai.

Bean property ki value pe bhi nirbhar ho sakti hai. `@ConditionalOnProperty` bean tabhi banata hai jab property match kare:

```java
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class DiscountConfig {
    @Bean
    @ConditionalOnProperty(name = "fee.discount.enabled", havingValue = "true")
    Discount discount() {
        return new Discount(10); // sirf tab, jab fee.discount.enabled=true ho
    }
}

record Discount(int percent) { }
```

| | application.properties | application.yml | profile |
| --- | --- | --- | --- |
| Kya hai | `key=value` lines | Wahi map, indented | Beans ya files ka naam wala set |
| Syntax | `fee.rupees=40` | `fee:` phir `rupees: 40` | `@Profile("mess")` |
| Kab use karo | Chhoti settings | Nested settings jo padhna aasaan ho | Mess versus lab, ya dev versus prod |
| Speed ya memory | Startup pe ek baar padhi | Startup pe ek baar padhi | Jo beans na milen woh banti nahi |
| Common pitfall | File mein commit kiya secret | Jahan space chahiye wahan tab | Ek type ke do beans dono active |

Kaun sa chunoon? Settings ko properties ya YAML mein rakho (jo bhi team pehle se padhti ho), aur `@Profile` tab use karo jab poori bean sirf kisi ek environment mein honi chahiye. Secrets environment mein rakho, yaad rakho command-line aur system properties unke upar hain, aur alag class compile karne ki jagah ek hi `Price` class ke saath active profile badlo.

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

Khud try karo. Maan lo config mein ek teesri method bhi hai: `@Profile("hostel") Price hostel() { return new Price(35); }`, aur active profile `hostel` hai. Kya print hoga, aur mess/lab methods ka kya hoga?

:::answer
35 print hoga. Sirf hostel method chalegi kyunki uski profile active hai. Mess aur lab methods skip hongi—unki profiles match nahi kartin—isliye ek hi Price bean banti hai aur getBean(Price.class) use de deta hai.
:::

## Common mistakes

- `Price` ko khud `@Component` mark karna aur us type ki `@Bean` methods bhi declare karna.
- Mess aur lab dono ek saath activate karke `getBean(Price.class)` call karna.
- `application.properties` mein database password commit karna.
- 40 ko 50 karne ke liye class edit karna, profile switch karne ki jagah.
- Yeh sochna ki environment variable system property ko harata hai. Nahi harata: command-line, phir system properties, phir environment. Dash wali key yaad rakho: `my-app.max-pool-size` ka env naam `MYAPP_MAXPOOLSIZE` hai, dash gayab ho jaata hai.
- Yeh ummeed ki inactive bean maujood hai aur default degi. Woh bani hi nahi.

## Summary

- **Profile.** `spring.profiles.active` mess ya lab hai. Ek on hai. `@Profile("mess")` `Price(40)` banati hai; lab `Price(50)` banati hai.
- **Precedence.** Command-line arguments, phir system properties, phir OS environment variables, phir profile config, phir `application.properties`, phir `@PropertySource`, phir defaults.
- **Relaxed binding.** `fee.rupees` environment variable mein `FEE_RUPEES` hai. Dots underscore bante hain, dashes gayab ho jaate hain: `my-app.max-pool-size` `MYAPP_MAXPOOLSIZE` banta hai.
- **Typed config.** `@ConfigurationProperties` keys ke group ko record mein bind karta hai; `@Validated` galat values pe startup fail karta hai.
- **Conditional bean.** `@ConditionalOnProperty` bean tabhi banata hai jab property match kare. Secrets committed files se bahar rehte hain.

Aage REST controllers hain (chapter 8): ek controller method HTTP GET ka jawab Meera text se deti hai.

## Practice

1. `fee.rupees` paanch jagah set hai: `application.properties` 30 kehti hai, `application-mess.properties` 35, environment variable `FEE_RUPEES` 38, system property 42, aur command line `--fee.rupees=45` kehti hai. Kaun si value jeetegi?

:::answer
45 jeetegi. Command-line arguments ki precedence sabse upar hai, system properties, environment variables, profile config, aur application.properties ke upar.
:::

2. Wahi setup, par aap command-line argument aur system property hata dete ho. Ab kaun si value jeetegi? Saath mein batao: `my-app.max-pool-size` ka environment variable naam kya hai?

:::answer
38 jeetegi, FEE_RUPEES se. Environment variable profile config (35) aur application.properties (30) ko harata hai. Relaxed binding mein dots underscore bante hain aur dashes gayab ho jaate hain, isliye my-app.max-pool-size MYAPP_MAXPOOLSIZE banta hai.
:::

## Interview Q&A

:::qa
Spring profile kya hai?
---
Bolo: "Profile beans aur settings ka naam wala set hai jo sirf active hone par hota hai. Wahi jar mess pe 40 aur lab pe 50 charge karta hai."
:::

:::qa
Config precedence ka order kya hai?
---
Bolo: "Pehle command-line arguments, phir system properties, phir OS environment variables, phir profile-specific config, phir application.properties, phir @PropertySource, phir defaults."
:::

:::qa
Relaxed binding environment variable ka naam kaise banati hai?
---
Bolo: "Dots underscore ban jaate hain, dashes gayab ho jaate hain, aur letters capital ho jaate hain. fee.rupees FEE_RUPEES banta hai, aur my-app.max-pool-size MYAPP_MAXPOOLSIZE banta hai."
:::

:::qa
@Value ya @ConfigurationProperties?
---
Bolo: "@Value ek key padhta hai. @ConfigurationProperties keys ke group ko typed record mein bind karta hai, aur @Validated ke saath galat values startup pe fail hoti hain."
:::

:::qa
@ConditionalOnProperty kya karta hai?
---
Bolo: "Woh bean tabhi banata hai jab property ki value expected ho. Jaise discount bean sirf tab hota hai jab fee.discount.enabled true ho."
:::
