---
title: Config and profiles
slug: config-profiles
section: spring
description: "A profile chooses which fee bean is built, and config precedence decides which value wins when a key is set in many places."
tags: [profile, properties, config]
template: concept
code: java
---

## Why it matters

Think of sticky notes on a notice board. The board says one price. A note stuck on top says another. You read the top note first. Config precedence works the same way: the top source wins.

A fee hardcoded as 40 breaks the day the lab starts charging 50, and recompiling just to change a number is how a small library ships the wrong price. Interviewers ask about profiles and the exact order in which config sources override each other. Where you'll see this in a real job: the exact same desk class charges 40 under the `mess` profile and 50 under the `lab` profile, with one compiled jar.

## Definition

A profile is a named set of beans or settings that `spring.profiles.active` turns on, so `@Profile("mess")` marks a bean that exists only when `mess` is active. A properties file holds values Boot reads at startup. When the same key is set in many places, the higher-precedence source wins: command-line arguments first, then system properties, then environment variables, then files.

Tiny example: with `mess` active, the price bean answers 40; with `lab` active, it answers 50.

## How it works

### One class, two beans

`Price` is a plain class with a `final` rupee field and no `@Component` annotation. Adding `@Component` would ask the component scan to build a `Price` on its own while the profile methods also build one, leaving `getBean(Price.class)` with more than one match and failing startup; besides, `Price`'s constructor requires an `int`, so a no-argument component could not be built anyway. Instead, `PriceConfig` is marked `@Configuration`—a class where you declare beans using `@Bean` methods whose return values the context stores. `mess()` is marked `@Profile("mess")` and returns `new Price(40)`, while `lab()` is marked `@Profile("lab")` and returns `new Price(50)`. Only the method matching the active profile runs and the other is skipped, so only one `Price` exists.

`MessFee` sets `spring.profiles.active` to `mess` before `run`, so the context builds the mess bean and `getBean(Price.class).rupees()` prints 40; `LabFee` sets it to `lab` and prints 50. The quiet properties match the context chapter so the banner stays off the number, and `web-application-type` stays `none` because this chapter does not listen on a port.

Profile is just a setting, so you can also put `spring.profiles.active=mess` in `application.properties`. When the same key is set in many places, precedence decides: the higher source wins. Learn this order, highest first:

1. Command-line arguments, like `--fee.rupees=60`
2. System properties, like `-Dfee.rupees=55` or `System.setProperty`
3. OS environment variables, like `FEE_RUPEES=50`
4. Profile-specific config, like `application-mess.properties`
5. `application.properties` or `application.yml`
6. `@PropertySource` files
7. Default values in code

So a command-line argument beats a system property, and a system property beats an environment variable. The jar stays identical while the machine decides `mess` or `lab`. Keep real secrets like database passwords in the environment rather than committing them to files (the sample prices here are just teaching numbers).

Relaxed binding means the same key has an environment-friendly name: dots become underscores, dashes are removed, and letters become capital. `fee.rupees` becomes `FEE_RUPEES`, `my-app.max-pool-size` becomes `MYAPP_MAXPOOLSIZE`, and `spring.profiles.active` becomes `SPRING_PROFILES_ACTIVE`.

### Properties and YAML

`application.properties` uses lines of `key=value` with dots, whereas `application.yml` writes the same key-value map using indentation (spaces at the start of a line)—so `fee.rupees=40` in properties becomes `fee:` followed by `rupees: 40` in YAML. Boot binds either format by connecting file values to settings in your program. Here, the course's project file only turns off the banner and logs, while the prices live in `@Bean` methods so the profile switch is obvious in Java rather than hidden in a file. Later services can move 40 into `application-mess.properties` as `fee.rupees=40` and read it with `@Value("${fee.rupees}")`, which follows the same idea of passing values in from outside.

Placing `@Profile` on a `@Configuration` class disables the entire class when the profile does not match, whereas placing it on a single `@Bean` method is narrower and skips only that method. These programs use the method form so both prices sit side by side in one class. Activating both profiles at once would create both beans and cause `getBean(Price.class)` to fail with two matches, so each program activates only one.


### Reading config as an object: @ConfigurationProperties

`@Value` reads one key at a time. For a group of keys, bind them to a record with `@ConfigurationProperties`. With `@Validated` and the validation starter (chapter 2), bad values fail at startup instead of charging a wrong price later.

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

With `fee.rupees=40` and `fee.desk=mess` in properties, Spring builds `FeeProperties(40, "mess")`. If `fee.rupees=-5`, validation fails at startup because of `@Positive`.

A bean can also depend on a property value. `@ConditionalOnProperty` creates the bean only when the property matches:

```java
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class DiscountConfig {
    @Bean
    @ConditionalOnProperty(name = "fee.discount.enabled", havingValue = "true")
    Discount discount() {
        return new Discount(10); // exists only if fee.discount.enabled=true
    }
}

record Discount(int percent) { }
```

| | application.properties | application.yml | profile |
| --- | --- | --- | --- |
| What it is | `key=value` lines | The same map, indented | A named set of beans or files |
| Syntax | `fee.rupees=40` | `fee:` then `rupees: 40` | `@Profile("mess")` |
| When to use | Short settings | Nested settings you find easier to read | Mess versus lab, or dev versus prod |
| Performance or memory | Read once at startup | Read once at startup | Beans that do not match are not created |
| Common pitfall | A secret committed in the file | A tab where a space was required | Two beans of one type both active |

Which one should you pick? Keep your settings in properties or YAML—whichever format your team already uses—and use `@Profile` whenever an entire bean should exist only in one environment. Put secrets in environment variables, remember command-line and system properties sit above them, and keep one `Price` class while switching only the active profile.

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

Try it yourself. Suppose the config has a third method: `@Profile("hostel") Price hostel() { return new Price(35); }`, and the active profile is `hostel`. What is printed, and what happens to the mess/lab methods?

:::answer
35 is printed. Only the hostel method runs, because its profile is active. The mess and lab methods are skipped—their profiles do not match—so exactly one Price bean is created and getBean(Price.class) returns it.
:::

## Common mistakes

- Marking `Price` itself `@Component` and also declaring `@Bean` methods of that type.
- Activating mess and lab together, then calling `getBean(Price.class)`.
- Committing a database password in `application.properties`.
- Editing the class to change 40 into 50, in place of switching the profile.
- Thinking an environment variable beats a system property. It does not: command-line, then system properties, then environment. Remember dashed keys: `my-app.max-pool-size` has the env name `MYAPP_MAXPOOLSIZE`, because dashes are removed.
- Expecting the inactive bean to exist and return a default. It was not created.

## Summary

- **Profile.** `spring.profiles.active` is mess or lab. One is on. `@Profile("mess")` builds `Price(40)`; lab builds `Price(50)`.
- **Precedence.** Command-line arguments, then system properties, then OS environment variables, then profile config, then `application.properties`, then `@PropertySource`, then defaults.
- **Relaxed binding.** `fee.rupees` is `FEE_RUPEES` as an environment variable. Dots become underscores and dashes are removed: `my-app.max-pool-size` becomes `MYAPP_MAXPOOLSIZE`.
- **Typed config.** `@ConfigurationProperties` binds a group of keys to a record; `@Validated` fails startup on bad values.
- **Conditional bean.** `@ConditionalOnProperty` creates a bean only when the property matches. Secrets stay out of committed files.

Next, REST controllers (chapter 8): a controller method answers an HTTP GET with the text Meera.

## Practice

1. `fee.rupees` is set in five places: `application.properties` says 30, `application-mess.properties` says 35, environment variable `FEE_RUPEES` says 38, a system property says 42, and the command line says `--fee.rupees=45`. Which value wins?

:::answer
45 wins. Command-line arguments have the highest precedence, above system properties, environment variables, profile config, and application.properties.
:::

2. Same setup, but you remove the command-line argument and the system property. Which value wins now? Also: what is the environment variable name for `my-app.max-pool-size`?

:::answer
38 wins, from FEE_RUPEES. The environment variable beats profile config (35) and application.properties (30). In relaxed binding dots become underscores and dashes are removed, so my-app.max-pool-size becomes MYAPP_MAXPOOLSIZE.
:::

## Interview Q&A

:::qa
What is a Spring profile?
---
Say: "A profile is a named set of beans and settings that exists only when active. The same jar charges 40 under mess and 50 under lab."
:::

:::qa
What is the config precedence order?
---
Say: "Command-line arguments first, then system properties, then OS environment variables, then profile-specific config, then application.properties, then @PropertySource, then defaults."
:::

:::qa
How does relaxed binding name an environment variable?
---
Say: "Dots become underscores, dashes are removed, and letters become capital. fee.rupees becomes FEE_RUPEES, and my-app.max-pool-size becomes MYAPP_MAXPOOLSIZE."
:::

:::qa
@Value or @ConfigurationProperties?
---
Say: "@Value reads one key. @ConfigurationProperties binds a group of keys to a typed record, and with @Validated bad values fail at startup."
:::

:::qa
What does @ConditionalOnProperty do?
---
Say: "It creates the bean only when the property has the expected value. For example, a discount bean exists only if fee.discount.enabled is true."
:::
