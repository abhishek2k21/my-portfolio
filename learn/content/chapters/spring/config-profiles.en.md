---
title: Config and profiles
slug: config-profiles
section: spring
description: A profile picks which fee bean exists. mess is 40 and lab is 50. The active profile is a setting, not a code change.
tags: [profile, properties, config]
template: concept
code: java
---

## Why it matters

A fee hardcoded as 40 is wrong the day the lab charges 50. Recompiling to change a number is how a small library ships the mess price to the lab. Interviewers want profiles, and they want the environment to override a file. Where you'll see this in a real job: the same desk class charges 40 under the mess profile and 50 under the lab profile, with no second copy of the class.

## Definition

A profile is a named set of beans or settings. `spring.profiles.active` chooses the set. `@Profile("mess")` marks a bean that exists only when mess is active. A properties file holds values Boot reads at startup. An environment value can override the file.

Think of two price boards at the same counter. You flip a card that says mess or lab. The desk does not change. The board does. The card is the profile.

Tiny example: with mess active, the price bean answers 40. With lab active, it answers 50.

## How it works

### One class, two beans

`Price` is a plain class with a final rupee field. It is not a `@Component`. If it were, the context would build one and also try to build the profile beans, and `getBean(Price.class)` would see more than one. `PriceConfig` is a `@Configuration`. It declares two `@Bean` methods. `mess()` is `@Profile("mess")` and returns `new Price(40)`. `lab()` is `@Profile("lab")` and returns `new Price(50)`. Only the method whose profile is active runs. The other method is skipped. One `Price` exists.

`MessFee` sets `spring.profiles.active` to `mess` before `run`. The context builds the mess bean. `getBean(Price.class).rupees()` prints 40. `LabFee` sets the profile to `lab` and prints 50. The quiet properties are the same ones from the context chapter, so the banner does not join the number. `web-application-type` is `none` because this chapter does not listen on a port.

The profile is a setting. You can also put `spring.profiles.active=mess` in `application.properties`. A system property, which is how these programs set it, overrides the file. An environment variable of the same name overrides both. That order is the point of config: the jar stays the same, and the machine decides mess or lab. Do not put a password in the file you commit. The sample prices are not secrets. A database password belongs in the environment.

### Properties and YAML

`application.properties` is lines of `key=value`. `application.yml` is the same map with indentation instead of dots. `fee.rupees=40` in properties is `fee:` then `rupees: 40` in YAML. Boot binds either file. This course's project file only turns the banner and the logs off. The prices in the programs are in `@Bean` methods so the profile difference is visible in Java, not hidden in a file you might not open. A later service can move 40 into `application-mess.properties` as `fee.rupees=40` and read it with `@Value("${fee.rupees}")`. That annotation is the same idea as the constructor: the number arrives from outside. This chapter shows the profile switch, which is the part that changes which bean exists.

`@Profile` on a `@Configuration` class turns the whole class off when the profile does not match. `@Profile` on one `@Bean` method is narrower. The programs use the method form so both prices sit in one class and you can see the pair.

| | application.properties | application.yml | profile |
| --- | --- | --- | --- |
| What it is | `key=value` lines | The same map, indented | A named set of beans or files |
| Syntax | `fee.rupees=40` | `fee:` then `rupees: 40` | `@Profile("mess")` |
| When to use | Short settings | Nested settings you find easier to read | Mess versus lab, or dev versus prod |
| Performance or memory | Read once at startup | Read once at startup | Beans that do not match are not created |
| Common pitfall | A secret committed in the file | A tab where a space was required | Two beans of one type both active |

Which one should you pick? Keep the shape of the setting in properties or YAML, whichever the team already reads. Use a profile when a whole bean should exist or not. Let the environment override the file for anything you would not print in a lesson. Do not compile a different class for the lab.

## Example

Mess, then lab. Guess the numbers.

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

The two programs are the same classes with one setting different. Mess builds `Price(40)`. Lab builds `Price(50)`. The other `@Bean` method does not run. `getBean(Price.class)` finds one bean, so it does not have to choose. If you activated both profiles, both beans would exist and the lookup would fail. These programs activate one.

Try it yourself. `LabFee` sets the profile to lab. What is printed?

:::answer
50. The lab bean method returns new Price(50). The mess method is skipped because its profile does not match. The class Price is unchanged. Only the active profile changed.
:::

## Common mistakes

- Marking `Price` itself `@Component` and also declaring `@Bean` methods of that type.
- Activating mess and lab together, then calling `getBean(Price.class)`.
- Committing a database password in `application.properties`.
- Editing the class to change 40 into 50 instead of switching the profile.
- A YAML tab. YAML wants spaces.
- Expecting the inactive bean to exist and return a default. It was not created.

## Summary

- **Profile.** `spring.profiles.active` is mess or lab. One is on.
- **Bean.** `@Profile("mess")` builds `Price(40)`. Lab builds `Price(50)`.
- **One type.** `getBean(Price.class)` works because the other bean was not created.
- **File.** Properties and YAML are the same map. The environment overrides the file.
- **Secret.** Prices in the sample are not secrets. A password stays out of the committed file.

Next, a controller method answers an HTTP GET with the text Meera.

## Practice

1. `MessFee` sets `spring.profiles.active` to mess. What is printed?

:::answer
40. PriceConfig.mess is the bean method whose profile matches. It returns Price(40). The lab method does not run. getBean finds that one Price.
:::

2. What changes between `MessFee` and `LabFee`, and what stays the same?

:::answer
The active profile changes from mess to lab, and the printed number changes from 40 to 50. The Price class and the two bean methods are the same text. No second copy of the desk is required. Activating both profiles at once would make getBean fail, because two Price beans would exist.
:::

## Interview Q&A

:::qa
What is a Spring profile?
---
A named set of beans or settings that exist only when that name is active. MessFee sets spring.profiles.active to mess and prints 40. LabFee sets lab and prints 50. @Profile on the bean method is what includes or skips it. The Price class does not change. Profiles are how one jar runs in the mess and in the lab without a second codebase.
:::

:::qa
Why not mark Price as a component and also declare bean methods?
---
@Component would ask the scan to build a Price, and the @Bean methods would build more. getBean(Price.class) then sees more than one and fails, or the no-arg component cannot even be built because Price has only a constructor that needs an int. The programs keep Price as a plain class and let PriceConfig construct it. One active profile, one bean.
:::

:::qa
What overrides application.properties?
---
A system property overrides the file. An environment variable overrides the system property and the file. That is why these programs set spring.profiles.active with System.setProperty and do not rely on a committed file for the choice. A password belongs in the environment, not in the file you commit. The sample prices are teaching numbers, so they live next to the profile annotation where you can see them.
:::

:::qa
How do properties and YAML differ?
---
They are two spellings of one map. fee.rupees=40 in a properties file is fee, then rupees, 40 in YAML. Boot reads both. YAML is picky about spaces. A tab is a parse error. Choose the spelling the team already uses. This chapter's runnable difference is the profile, not the file format. The project's application.properties only quiets the banner and the logs.
:::

:::qa
What happens if no profile matches?
---
Neither bean method runs. getBean(Price.class) throws because there is no Price. The programs always set mess or lab before run, so one method runs. Forgetting the property in a real service is a startup failure, which is better than silently charging 0. Give every deployment a profile, or give one bean no profile so it exists as the default.
:::
