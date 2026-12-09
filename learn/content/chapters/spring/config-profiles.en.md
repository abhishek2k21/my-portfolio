---
title: Config and profiles
slug: config-profiles
section: spring
description: "A profile chooses which fee bean is built, so mess is 40 and lab is 50 with the same class."
tags: [profile, properties, config]
template: concept
code: java
---

## Why it matters

A fee hardcoded as 40 is wrong the day the lab price is 50. Recompiling to change a number is how a small library ships the wrong price. An interviewer wants profiles, and wants the environment to override a file. Where you'll see this in a real job: the same desk class charges 40 under the profile named mess and 50 under the profile named lab, with one class.

## Definition

A profile is a named set of beans or settings. `spring.profiles.active` chooses the set. `@Profile("mess")` marks a bean that exists only when mess is active. A bean is one object the framework manages. A properties file holds values Boot reads at startup. An environment value can override the file. Override means the later value replaces the earlier one.

Tiny example: with mess active, the price bean answers 40. With lab active, it answers 50.

## How it works

### One class, two beans

`Price` is a plain class with a final rupee field. It carries no `@Component`. A component marker would ask the scan to build a `Price`, and the profile methods would build more. `getBean(Price.class)` would see more than one, and the call would fail. The `Price` constructor needs an `int`, so a no-argument component could not be built either. `PriceConfig` is a `@Configuration`. A configuration class is a class where you declare beans from methods. It holds two `@Bean` methods. `@Bean` means the method returns an object and the context stores it. `mess()` is `@Profile("mess")` and returns `new Price(40)`. `lab()` is `@Profile("lab")` and returns `new Price(50)`. Only the method whose profile is active runs. The other method is skipped. One `Price` exists.

`MessFee` sets `spring.profiles.active` to `mess` before `run`. The context builds the mess bean. `getBean(Price.class).rupees()` prints 40. `LabFee` sets the profile to `lab` and prints 50. The quiet properties are the same ones from the context chapter, so the banner stays off the number. `web-application-type` is `none` because this chapter does not listen on a port.

The profile is a setting. You can also put `spring.profiles.active=mess` in `application.properties`. A system property, which is how these programs set it with `System.setProperty`, overrides the file. An environment variable of the same name overrides both. An environment variable is a setting outside the process, on the machine. That order is the point of config. The jar stays the same. The machine decides mess or lab. Leave a password out of the file you commit. The sample prices are teaching numbers. A database password belongs in the environment.

### Properties and YAML

`application.properties` is lines of `key=value`. `application.yml` is the same map. A map is a name paired with a value. Properties use dots. YAML uses indentation, the spaces at the start of a line. `fee.rupees=40` in properties is `fee:` then `rupees: 40` in YAML. Boot binds either file. Bind means it connects a value in the file to a setting in the program. This course's project file only turns the banner and the logs off. The prices in the programs live in `@Bean` methods so the profile difference is visible in Java. A number hidden in a file is easy to skip. A later service can move 40 into `application-mess.properties` as `fee.rupees=40` and read it with `@Value("${fee.rupees}")`. That annotation is the same idea as the constructor. The number arrives from outside. This chapter shows the profile switch. That is the part that decides which bean exists.

`@Profile` on a `@Configuration` class turns the whole class off when the profile does not match. `@Profile` on one `@Bean` method is narrower. Only that method is skipped. The programs use the method form so both prices sit in one class and you can see the pair. Activating both profiles creates both beans. `getBean(Price.class)` then has two matches, and the lookup fails. These programs activate one.

| | application.properties | application.yml | profile |
| --- | --- | --- | --- |
| What it is | `key=value` lines | The same map, indented | A named set of beans or files |
| Syntax | `fee.rupees=40` | `fee:` then `rupees: 40` | `@Profile("mess")` |
| When to use | Short settings | Nested settings you find easier to read | Mess versus lab, or dev versus prod |
| Performance or memory | Read once at startup | Read once at startup | Beans that do not match are not created |
| Common pitfall | A secret committed in the file | A tab where a space was required | Two beans of one type both active |

Which one should you pick? Keep the shape of the setting in properties or YAML, whichever the team already reads. Use a profile when a whole bean should exist or not. Put anything you would leave out of a lesson print into the environment, above the file. Keep one `Price` class for the lab. Change the active profile.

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

The two programs are the same classes with one setting different. Mess builds `Price(40)`. Lab builds `Price(50)`. The other `@Bean` method does not run. `getBean(Price.class)` finds one bean, so it does not have to choose. Activating both profiles would create both beans and the lookup would fail. These programs activate one.

Try it yourself. `LabFee` sets the profile to lab. What is printed?

:::answer
50. The lab bean method returns new Price(50). The mess method is skipped because its profile does not match. The class Price is unchanged. Only the active profile changed.
:::

## Common mistakes

- Marking `Price` itself `@Component` and also declaring `@Bean` methods of that type.
- Activating mess and lab together, then calling `getBean(Price.class)`.
- Committing a database password in `application.properties`.
- Editing the class to change 40 into 50, in place of switching the profile.
- A YAML tab. YAML wants spaces.
- Expecting the inactive bean to exist and return a default. It was not created.

## Summary

- **Profile.** `spring.profiles.active` is mess or lab. One is on.
- **Bean.** `@Profile("mess")` builds `Price(40)`. Lab builds `Price(50)`.
- **One type.** `getBean(Price.class)` works because the other bean was not created.
- **File.** Properties and YAML are the same map. The environment overrides the file.
- **Secret.** Prices in the sample are teaching numbers. A password stays out of the committed file.

Next, a controller method answers an HTTP GET with the text Meera.

## Practice

1. `MessFee` sets `spring.profiles.active` to mess. What is printed?

:::answer
40. PriceConfig.mess is the bean method whose profile matches. It returns Price(40). The lab method does not run. getBean finds that one Price.
:::

2. What changes between `MessFee` and `LabFee`, and what stays the same?

:::answer
The active profile changes from mess to lab, and the printed number changes from 40 to 50. The Price class and the two bean methods are the same text. One class is enough. Activating both profiles at once would make getBean fail, because two Price beans would exist.
:::

## Interview Q&A

:::qa
What is a Spring profile?
---
A named set of beans or settings that exist only when that name is active. MessFee sets spring.profiles.active to mess and prints 40. LabFee sets lab and prints 50. @Profile on the bean method includes or skips it. The Price class stays the same. Profiles are how one jar runs in both places with one codebase.
:::

:::qa
Why keep Price free of @Component when bean methods also exist?
---
@Component would ask the scan to build a Price, and the @Bean methods would build more. getBean(Price.class) then sees more than one and fails. A no-argument component cannot be built either, because Price has only a constructor that needs an int. The programs keep Price as a plain class and let PriceConfig construct it. One active profile, one bean.
:::

:::qa
What overrides application.properties?
---
A system property overrides the file. An environment variable overrides the system property and the file. That is why these programs set spring.profiles.active with System.setProperty and do not rely on a committed file for the choice. A password belongs in the environment, outside the file you commit. The sample prices are teaching numbers, so they live next to the profile annotation where you can see them.
:::

:::qa
How do properties and YAML differ?
---
They are two spellings of one map. fee.rupees=40 in a properties file is fee, then rupees, 40 in YAML. Boot reads both. YAML is strict about spaces. A tab is a parse error. Choose the spelling the team already uses. This chapter's runnable difference is the profile, separate from the file format. The project's application.properties only quiets the banner and the logs.
:::

:::qa
What happens if no profile matches?
---
Neither bean method runs. getBean(Price.class) throws because there is no Price. The programs always set mess or lab before run, so one method runs. Forgetting the property in a real service is a startup failure. A quiet charge of 0 would ship the wrong price. Give every deployment a profile, or give one bean no profile so it exists as the default.
:::
