---
title: The application context
slug: application-context
section: spring
description: "An ApplicationContext is the box where the framework creates objects, and getBean returns one of them."
tags: [application-context, bean, boot]
template: concept
code: java
---

## Why it matters

`TinyBox` stored a fee only because `main` called `put`, and a real app cannot remember every `put` by hand. The context builds the objects that carry a marker and then hands them out by type. Interviewers ask about `ApplicationContext`, `getBean`, and the `main` method that starts Boot. Where you'll see this in a real job: the library process starts, the context holds one fee of 40, and a desk reads that fee.

## Definition

Think of a school's central supply room where the staff creates, labels, and stores equipment at the start of the day, and hands out the right projector whenever a classroom asks. An `ApplicationContext` is the container's box, and a bean is any object the framework manages—creating it, storing it, and returning it when asked. `@SpringBootApplication` marks the starting class whose package and subpackages get scanned, meaning the framework reads the classes there and builds the ones carrying a marker. `SpringApplication.run` builds the context, and `getBean` returns the stored object.

Tiny example: the context builds a `FeeBean` and `price()` prints 40—`main` never calls `new FeeBean()`, because the context does.

## How it works

### The start

`GateBoot` is a `public` class with `main` in the package `dev.learn.library`, matching the folder rule from the Maven chapter. `@SpringBootApplication` on the class is a shortcut combining three annotations: `@SpringBootConfiguration` (marks this class as a configuration source), `@EnableAutoConfiguration` (reads `AutoConfiguration.imports` from starters and registers default beans), and `@ComponentScan` (scans `dev.learn.library` **and all of its subpackages**, such as `dev.learn.library.fee`, for `@Component` classes). The scan finds `FeeBean` because it sits in `dev.learn.library` and carries `@Component`, telling the container to construct it without you writing `new`.

Auto-configuration uses conditional annotations so Boot only creates defaults when appropriate—for example, `@ConditionalOnClass` checks if a library is on the classpath, and `@ConditionalOnMissingBean` backs off if you defined your own bean. If you ever wonder why a bean was or wasn't created, run with `--debug` to print the Conditions Evaluation Report:

```java
// concept-model
@AutoConfiguration
@ConditionalOnClass(FeeCalculator.class)
class FeeAutoConfiguration {
    @Bean
    @ConditionalOnMissingBean
    FeeCalculator defaultFee() {
        return new FeeCalculator(40);
    }
}
```

The four `System.setProperty` lines keep the sample's output down to the price alone. Otherwise, the banner, startup line, and logs would sit next to `40`, and that extra output can change between Boot versions. A real service you run for students should log, whereas a lesson checking exact output turns the noise off. `spring.main.web-application-type` is set to `none` because this program does not listen on a port—the web starter is already on the classpath from the pom, so without this property Boot would start a server you are not using yet.

`SpringApplication.run` returns the context, which is closed with try-with-resources (the same form you used for files in Java Core) so the process stops cleanly. Inside the block, `getBean(FeeBean.class)` asks by type; since one component of that type exists, the call returns it, and `price()` prints 40 because the method body returns 40 rather than `main` passing it.

### One bean, one type, and lifecycle callbacks

`DeskBoot` uses the same startup with a different component: `DeskBean.name()` returns `mess`, so that word is printed. The context scan finds it the same way without you calling `new`. What if two components share the same type? Both can live in the context under distinct bean names, and Spring throws `NoUniqueBeanDefinitionException` **at the injection point** (during startup, if a bean injects that type without `@Primary` or `@Qualifier`) or **at lookup time** (when `ctx.getBean(FeeBean.class)` is called by type).

Spring also manages bean lifecycle callbacks. After constructing the bean and injecting its dependencies, Spring runs `@PostConstruct` (from `jakarta.annotation.PostConstruct`), then `InitializingBean.afterPropertiesSet()`, and when the context closes, `@PreDestroy` (from `jakarta.annotation.PreDestroy`) and `DisposableBean.destroy()`. (For cross-cutting hooks around *every* bean's initialization, Spring uses `BeanPostProcessor`.)

```java
// concept-model
@Component
class CacheWarmup {
    @PostConstruct
    void init() { System.out.println("warmed"); }

    @PreDestroy
    void cleanup() { System.out.println("closed"); }
}
```

`getBean` is the typed version of `get` from `TinyBox`: the cast is gone because you passed the class, while the storage idea is the same—the context holds the instance, so a second `getBean` in the same run returns that same instance. The scope chapter will show the case where each request builds a new object. Leave the object's identity out of the print and print the price or name instead, since those values stay stable across runs.

The context also builds objects you did not write, such as Boot's own internal pieces brought in by the parent pom and web starter. Your job is writing the fee and desk in `dev.learn.library` or its subpackages; a class in a sibling package like `dev.learn.other` stays invisible to the default scan unless you widen `@ComponentScan`.

| | TinyBox | ApplicationContext | `new` in main |
| --- | --- | --- | --- |
| What it is | A map you fill | The container Boot starts | You build every object |
| Syntax | `box.put` then `box.get` | `getBean(FeeBean.class)` | `new FeeBean()` |
| When to use | To see the idea | The real program | A class with no collaborators |
| Performance or memory | One map, objects you created | One context for the process | An object per call if you write it that way |
| Common pitfall | Forgetting `put` | Two beans of one type | The class still hides its helpers |

Which one should you pick? In application code, rely on the context—it is the box that also calls constructors, whereas `TinyBox` was just a hand-filled picture. While this chapter calls `getBean` once in `main` so you can see the object come back, you will soon stop calling `getBean` in your own classes and instead receive helpers as constructor parameters passed by the context.

## Example

A fee from the context, then a desk name. Guess the lines.

```java GateBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class GateBoot {
    public static void main(String[] args) {
        // quiet start, then the fee the context built
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(GateBoot.class, args)) {
            FeeBean fee = ctx.getBean(FeeBean.class);
            System.out.println(fee.price());
        }
    }
}

@Component
class FeeBean {
    int price() {
        return 40;
    }
}
```

**Expected output**

```output
40
```

```java DeskBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class DeskBoot {
    public static void main(String[] args) {
        // the context builds DeskBean; main does not call new
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(DeskBoot.class, args)) {
            DeskBean desk = ctx.getBean(DeskBean.class);
            System.out.println(desk.name());
        }
    }
}

@Component
class DeskBean {
    String name() {
        return "mess";
    }
}
```

**Expected output**

```output
mess
```

`run` builds the context and returns it. `getBean` finds the one component of that type. `FeeBean.price` is 40 because that is the method body. `main` did not pass the value. `DeskBean.name` is `mess` for the same reason. The properties keep the banner and the logs out of the print. Close the context when the print is done. A missing component makes `getBean` throw, and this site fails the run. Both classes here are present and scanned.

Try it yourself. Who calls `new FeeBean()` in `GateBoot`, and what is printed?

:::answer
Nobody in the source calls new FeeBean(). The context does, because of @Component, during SpringApplication.run. The print is 40. getBean only looks the object up. If the annotation were missing, getBean would throw and there would be no 40.
:::

## Common mistakes

- Calling `new FeeBean()` and also marking it `@Component`, then wondering which object you are holding.
- Two `@Component` classes of one type, so `getBean` cannot choose.
- A component in a package outside the application's package, where this scan does not look.
- Forgetting to close the context in a short program, so the process sits there.
- Leaving the banner on in a sample whose expected output is a single number.
- Treating `getBean` as the style for every class. It belongs in `main` for this lesson. Constructors take over next.

## Summary

- **Context.** `SpringApplication.run` builds the box and returns it.
- **Marker.** `@SpringBootApplication` scans `dev.learn.library`. `@Component` asks to be built.
- **Lookup.** `getBean(FeeBean.class)` returns the fee. The print is 40.
- **Name.** `DeskBean.name()` prints `mess`. `main` did not call `new`.
- **Quiet.** The four properties keep logs out of the sample output.

Next, `@Service` and `@Repository` are names for the same kind of bean, chosen so a reader can see the layer.

## Practice

1. Suppose you move `FeeBean` into `dev.learn.library.billing` (a subpackage of `dev.learn.library`) and add a `@PostConstruct` method that prints `"ready"`. Does `@SpringBootApplication` still find it, and when does `"ready"` print?

:::answer
Yes—@ComponentScan on @SpringBootApplication scans dev.learn.library and all of its subpackages, including dev.learn.library.billing. "ready" prints during SpringApplication.run(), right after FeeBean is constructed and dependencies are injected, before getBean is called. (By contrast, a sibling package like dev.learn.other would be missed.)
:::

2. Suppose two `@Component` classes implement the same `FeeRule` interface, and nothing injects `FeeRule` at startup. When does `NoUniqueBeanDefinitionException` happen?

:::answer
It happens at lookup time when ctx.getBean(FeeRule.class) is called—not before. If another bean instead injects FeeRule in its constructor without @Primary or @Qualifier, then it fails at startup (the injection point).
:::

## Interview Q&A

:::qa
What is an ApplicationContext?
---
It is the box of objects for one running process. A bean is one object the framework manages. SpringApplication.run builds the context from the class you pass, here GateBoot or DeskBoot. getBean returns one bean by type. TinyBox needed you to put the fee in. The context builds FeeBean because of @Component and the package scan started by @SpringBootApplication. Closing the context in try-with-resources ends a short program cleanly.
:::

:::qa
What does @SpringBootApplication do here?
---
It combines @SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan. It marks the starting class, activates starter auto-configurations (guarded by @ConditionalOnClass and @ConditionalOnMissingBean), and scans dev.learn.library plus all of its subpackages. A class in a sibling package like dev.learn.other is missed unless you widen the scan.
:::

:::qa
Why are the logging properties set?
---
Boot prints a banner and startup logs on the standard output. A lesson that expects the single line 40 would fail if those lines were present, and the lines can change between releases. banner-mode off, root logging OFF, web-application-type none, and log-startup-info false leave the print as the price or the name. A real service logs. The silence is for an exact sample. The web type is none because these two programs do not serve HTTP yet.
:::

:::qa
Why call getBean in main and not in every class?
---
main is the edge. It is the place that may ask the box once so you can see the object. If every class calls getBean, the dependencies hide again, which is the problem the first chapter opened with a constructor. The next step, already true in TwoDesks, is a constructor parameter. The context can call that constructor and pass the fee. You will lean on that. getBean stays the lookup you use at the start of a small program and in a few tests.
:::

:::qa
What happens when two beans have the same type?
---
Two beans of the same type can exist in the context under distinct names, and Spring throws NoUniqueBeanDefinitionException at the point of ambiguity: at startup if another bean injects that type without @Primary or @Qualifier, or at lookup time when ctx.getBean(Type.class) is called.
:::

### Say this in the interview:

- "`@SpringBootApplication` combines `@SpringBootConfiguration`, `@EnableAutoConfiguration`, and `@ComponentScan`, scanning the main class's package and all subpackages."
- "Boot auto-configuration uses `@ConditionalOnClass` and `@ConditionalOnMissingBean` so defaults back off when you define your own bean; run with `--debug` to see the Conditions Evaluation Report."
- "Bean lifecycle runs constructor injection, then `@PostConstruct` and `InitializingBean`, and on context shutdown `@PreDestroy` and `DisposableBean`."
