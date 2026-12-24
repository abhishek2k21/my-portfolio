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

A fee hardcoded as 40 breaks the day the lab starts charging 50, and recompiling just to change a number is how a small library ships the wrong price. Interviewers ask about profiles and expect you to know that environment settings override files. Where you'll see this in a real job: the exact same desk class charges 40 under the `mess` profile and 50 under the `lab` profile, with one compiled jar.

## Definition

A profile is a named set of beans or settings that `spring.profiles.active` turns on, so `@Profile("mess")` marks a bean that exists only when `mess` is active. A properties file holds values Boot reads at startup, and an environment value can override it—meaning the later value replaces the earlier one.

Tiny example: with `mess` active, the price bean answers 40; with `lab` active, it answers 50.

## How it works

### One class, two beans

`Price` is a plain class with a `final` rupee field and no `@Component` annotation. Adding `@Component` would ask the component scan to build a `Price` on its own while the profile methods also build one, leaving `getBean(Price.class)` with more than one match and failing startup; besides, `Price`'s constructor requires an `int`, so a no-argument component could not be built anyway. Instead, `PriceConfig` is marked `@Configuration`—a class where you declare beans using `@Bean` methods whose return values the context stores. `mess()` is marked `@Profile("mess")` and returns `new Price(40)`, while `lab()` is marked `@Profile("lab")` and returns `new Price(50)`. Only the method matching the active profile runs and the other is skipped, so only one `Price` exists.

`MessFee` sets `spring.profiles.active` to `mess` before `run`, so the context builds the mess bean and `getBean(Price.class).rupees()` prints 40; `LabFee` sets it to `lab` and prints 50. The quiet properties match the context chapter so the banner stays off the number, and `web-application-type` stays `none` because this chapter does not listen on a port.

Because a profile is just a configuration setting, you can also put `spring.profiles.active=mess` in `application.properties`. A system property (set here with `System.setProperty`) overrides that file, and an environment variable—a setting on the machine outside the process—overrides both. That precedence order is the whole point of external config: the jar stays identical while the machine decides `mess` or `lab`. Keep real secrets like database passwords in the environment rather than committing them to files (the sample prices here are just teaching numbers).

### Properties and YAML

`application.properties` uses lines of `key=value` with dots, whereas `application.yml` writes the same key-value map using indentation (spaces at the start of a line)—so `fee.rupees=40` in properties becomes `fee:` followed by `rupees: 40` in YAML. Boot binds either format by connecting file values to settings in your program. Here, the course's project file only turns off the banner and logs, while the prices live in `@Bean` methods so the profile switch is obvious in Java rather than hidden in a file. Later services can move 40 into `application-mess.properties` as `fee.rupees=40` and read it with `@Value("${fee.rupees}")`, which follows the same idea of passing values in from outside.

Placing `@Profile` on a `@Configuration` class disables the entire class when the profile does not match, whereas placing it on a single `@Bean` method is narrower and skips only that method. These programs use the method form so both prices sit side by side in one class. Activating both profiles at once would create both beans and cause `getBean(Price.class)` to fail with two matches, so each program activates only one.

| | application.properties | application.yml | profile |
| --- | --- | --- | --- |
| What it is | `key=value` lines | The same map, indented | A named set of beans or files |
| Syntax | `fee.rupees=40` | `fee:` then `rupees: 40` | `@Profile("mess")` |
| When to use | Short settings | Nested settings you find easier to read | Mess versus lab, or dev versus prod |
| Performance or memory | Read once at startup | Read once at startup | Beans that do not match are not created |
| Common pitfall | A secret committed in the file | A tab where a space was required | Two beans of one type both active |

Which one should you pick? Keep your settings in properties or YAML—whichever format your team already uses—and use `@Profile` whenever an entire bean should exist only in one environment. Put secrets in environment variables above the file, and keep one `Price` class while switching only the active profile.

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
