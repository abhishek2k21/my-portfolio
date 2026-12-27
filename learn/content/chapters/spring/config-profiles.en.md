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

A fee hardcoded as 40 breaks the day the lab starts charging 50, and recompiling just to change a number is how a small library ships the wrong price. Interviewers ask about profiles, `@ConfigurationProperties`, and Boot's config precedence—expecting you to know that command-line arguments, system properties, and OS environment variables override config files. Where you'll see this in a real job: the exact same desk class charges 40 under the `mess` profile and 50 under the `lab` profile, with one compiled jar.

## Definition

Think of a profile like a phone's sound mode: the hardware stays identical, but switching from "silent" to "outdoor" swaps out which ringtone and volume settings are active. In Spring Boot, a profile is a named set of beans or settings that `spring.profiles.active` turns on, so `@Profile("mess")` marks a bean that exists only when `mess` is active. External configuration follows a strict precedence order—`command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`—so later-layer values stay fixed while higher-priority settings override them.

Tiny example: with `mess` active, the price bean answers 40; with `lab` active, it answers 50.

## How it works

### One class, two beans

`Price` is a plain class with a `final` rupee field and no `@Component` annotation. Adding `@Component` would ask the component scan to build a `Price` on its own while the profile methods also build one, leaving `getBean(Price.class)` with more than one match and failing startup; besides, `Price`'s constructor requires an `int`, so a no-argument component could not be built anyway. Instead, `PriceConfig` is marked `@Configuration`—a class where you declare beans using `@Bean` methods whose return values the context stores. `mess()` is marked `@Profile("mess")` and returns `new Price(40)`, while `lab()` is marked `@Profile("lab")` and returns `new Price(50)`. Only the method matching the active profile runs and the other is skipped, so only one `Price` exists.

`MessFee` sets `spring.profiles.active` to `mess` before `run`, so the context builds the mess bean and `getBean(Price.class).rupees()` prints 40; `LabFee` sets it to `lab` and prints 50. The quiet properties match the context chapter so the banner stays off the number, and `web-application-type` stays `none` because this chapter does not listen on a port.

Because a profile is just a configuration setting, you can also put `spring.profiles.active=mess` in `application.properties`. Spring Boot resolves config using a strict precedence chain from highest to lowest priority:

`command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`

That means an OS environment variable (`SPRING_PROFILES_ACTIVE=lab`) overrides `application-lab.properties` and `application.properties`, a Java system property (`-Dspring.profiles.active=lab` or `System.setProperty`) overrides OS environment variables, and a command-line argument (`--spring.profiles.active=lab`) wins over all of them. That precedence order is the whole point of external config: the jar stays identical while the runtime decides `mess` or `lab`. Keep real secrets like database passwords in environment variables or a secret manager rather than committing them to files (the sample prices here are just teaching numbers).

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

### Typed config: `@ConfigurationProperties`, `@ConditionalOnProperty`, and relaxed binding

For real services, instead of scattering `@Value("${...}")` everywhere, bind a whole prefix into a type-safe Java `record` with `@ConfigurationProperties` and validate it at startup using `@Validated`:

```java
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "my.app")
public record AppProps(@Min(1024) int port, @NotBlank String name) {}
```

You can also toggle a bean with `@ConditionalOnProperty` without creating a separate profile:

```java
@Bean
@ConditionalOnProperty(name = "my.app.feature-enabled", havingValue = "true")
Price auditPrice() {
    return new Price(60);
}
```

Spring Boot's **relaxed binding** automatically maps OS environment variable names to property keys: `MY_APP_PORT=9090` in the OS environment binds to `my.app.port` in `AppProps`, overriding `my.app.port=8080` in `application.properties`, and `MY_APP_FEATURE_ENABLED=true` binds to `my.app.feature-enabled`.

For web and validation starters in `pom.xml`, Spring Boot `4.2.0` uses `spring-boot-starter-webmvc` (whereas Boot 3 used `spring-boot-starter-web`):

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
- Assuming `application.properties` overrides an OS environment variable or command-line argument.
- A YAML tab. YAML wants spaces.
- Expecting the inactive bean or a disabled `@ConditionalOnProperty` bean to exist. It was not created.

## Summary

- **Profile.** `spring.profiles.active` activates `@Profile("mess")` (`Price(40)`) or `@Profile("lab")` (`Price(50)`).
- **Precedence.** `command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`.
- **Typed binding.** `@ConfigurationProperties(prefix = "my.app")` binds a validated `record` at startup, and `@ConditionalOnProperty` toggles beans on a property value.
- **Relaxed binding.** OS env var `MY_APP_PORT` automatically maps to `my.app.port` and overrides file settings.
- **Files and secrets.** Properties and YAML are the same map; keep secrets out of committed files.

Next, a controller method answers an HTTP GET with the text Meera.

## Practice

1. `application.properties` sets `my.app.port=8080`, the OS environment has `MY_APP_PORT=9090`, and the app starts with `--my.app.port=7070`. What value does `AppProps.port()` receive?

:::answer
7070. Command-line arguments have the highest precedence, overriding both the OS environment variable MY_APP_PORT (relaxed-bound to my.app.port) and application.properties.
:::

2. What happens when `@ConditionalOnProperty(name = "my.app.feature-enabled", havingValue = "true")` is on a `@Bean` method and `my.app.feature-enabled` is absent?

:::answer
That bean is not created. Because matchIfMissing defaults to false, Boot skips the method when the property is missing or set to anything other than "true".
:::

## Interview Q&A

:::qa
What is a Spring profile?
---
A named set of beans or settings that exist only when that name is active. MessFee sets spring.profiles.active to mess and prints 40. LabFee sets lab and prints 50. @Profile on the bean method includes or skips it. The Price class stays the same. Profiles are how one jar runs in both places with one codebase.
:::

:::qa
What is Spring Boot's external configuration precedence order?
---
From highest to lowest: command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults. For example, --spring.profiles.active=lab beats System.setProperty, which beats SPRING_PROFILES_ACTIVE, which beats application-lab.properties and application.properties.
:::

:::qa
How do @ConfigurationProperties and relaxed binding work together?
---
@ConfigurationProperties(prefix = "my.app") binds a group of properties into a typed class or Java record, and adding @Validated enforces constraints like @Min or @NotBlank at startup. Relaxed binding maps OS environment variables like MY_APP_PORT to my.app.port automatically, so uppercase env vars bind cleanly to camelCase or dotted properties.
:::

:::qa
When do you use @ConditionalOnProperty instead of @Profile?
---
Use @Profile for coarse environment switches like dev, mess, or prod. Use @ConditionalOnProperty(name = "my.app.feature-enabled", havingValue = "true") when you want a feature flag or single property to enable or disable a bean without creating a new profile.
:::

:::qa
Why keep Price free of @Component when bean methods also exist?
---
@Component would ask the scan to build a Price, and the @Bean methods would build more. getBean(Price.class) then sees more than one and fails. A no-argument component cannot be built either, because Price has only a constructor that needs an int. Keep Price as a plain class and let PriceConfig construct it.
:::

### Say this in the interview:

- "Spring Boot config precedence is `command-line args > system properties > OS environment variables > profile-specific config > application.properties/yml > @PropertySource > defaults`."
- "With `@ConfigurationProperties` on a `@Validated` Java `record`, Boot binds and validates grouped settings at startup, and relaxed binding maps `MY_APP_PORT` directly to `my.app.port`."
- "Use `@Profile` for environment-wide bean sets and `@ConditionalOnProperty` to toggle individual beans with a single property."
