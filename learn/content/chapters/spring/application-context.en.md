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

Think of a library register at the front desk. Every book is entered in the register when it arrives. When you ask for a book, the desk does not make a new one. It finds the entry and hands you that book. The context is that register for beans.

`TinyBox` stored a fee only because `main` called `put`, and a real app cannot remember every `put` by hand. The context builds the objects that carry a marker and then hands them out by type. Interviewers ask about `ApplicationContext`, `getBean`, and the `main` method that starts Boot. Where you'll see this in a real job: the library process starts, the context holds one fee of 40, and a desk reads that fee.

## Definition

An `ApplicationContext` is the container's box, and a bean is any object the framework manages—creating it, storing it, and returning it when asked. `@SpringBootApplication` marks the starting class whose package and subpackages get scanned, meaning the framework reads the classes there and builds the ones carrying a marker. `SpringApplication.run` builds the context, and `getBean` returns the stored object.

Tiny example: the context builds a `FeeBean` and `price()` prints 40—`main` never calls `new FeeBean()`, because the context does.

## How it works

### The start

`GateBoot` is a `public` class with `main` in the package `dev.learn.library`, matching the folder rule from the Maven chapter. `@SpringBootApplication` on the class does three jobs together: it is config plus auto-configuration plus component scan (chapter 1), and the scan covers this package and every subpackage under it, like `dev.learn.library.fees`. The scan finds `FeeBean` because that class sits in the same file and package and carries `@Component`, which tells the container to build one object of that class by calling its constructor without you writing `new`.

The four `System.setProperty` lines keep the sample's output down to the price alone. Otherwise, the banner, startup line, and logs would sit next to `40`, and that extra output can change between Boot versions. A real service you run for students should log, whereas a lesson checking exact output turns the noise off. `spring.main.web-application-type` is set to `none` because this program does not listen on a port—the web starter is already on the classpath from the pom, so without this property Boot would start a server you are not using yet.

`SpringApplication.run` returns the context, which is closed with try-with-resources (the same form you used for files in Java Core) so the process stops cleanly. Inside the block, `getBean(FeeBean.class)` asks by type; since one component of that type exists, the call returns it, and `price()` prints 40 because the method body returns 40 rather than `main` passing it.

### One bean, one type

`DeskBoot` uses the same startup with a different component: `DeskBean.name()` returns `mess`, so that word is printed. The context scan finds it the same way without you calling `new`. If two components shared the same type, `getBean` would have no way to choose. When does it fail? If another bean needs that type in its constructor, the injection point is filled during startup, so startup fails. If only `main` calls `getBean` by type, startup succeeds and that lookup call fails. Choosing depends on the place: at a constructor or field injection point, `@Qualifier` can name the exact bean (chapter 3), but a type-only `getBean(Fee.class)` has nowhere to put a qualifier. There, only `@Primary` makes a default winner, or a named lookup like `getBean("messFee", Fee.class)` returns the exact bean.

```java
Fee fee = ctx.getBean("messFee", Fee.class); // exact bean, by name
// ctx.getBean(Fee.class); // two Fee beans + no @Primary = fails; no @Qualifier fits here
```

`getBean` is the typed version of `get` from `TinyBox`: the cast is gone because you passed the class, while the storage idea is the same—the context holds the instance, so a second `getBean` in the same run returns that same instance. The scope chapter will show the case where each request builds a new object. Leave the object's identity out of the print and print the price or name instead, since those values stay stable across runs.

The context also builds objects you did not write, such as Boot's own internal pieces brought in by the parent pom and web starter. Your job is writing the fee and desk in the scanned package or a subpackage of it; a class in a parent or sibling package, like `dev.learn.other`, stays invisible to this scan until you widen it.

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

Try it yourself. Suppose `FeeBean.price()` returns 65 instead of 40, and `main` still calls `getBean(FeeBean.class)`. What is printed, and who calls `new FeeBean()`?

:::answer
65 is printed, because the price comes from the method body, not from main. Nobody in the source writes new FeeBean(): the context sees @Component and creates the object during SpringApplication.run, and getBean only looks it up and returns it.
:::

## Common mistakes

- Calling `new FeeBean()` and also marking it `@Component`, then wondering which object you are holding.
- Two `@Component` classes of one type with no `@Primary`, so a type-only `getBean` cannot choose. `@Qualifier` will not help there—it only goes on an injection point; give the lookup a name, like `getBean("messFee", Fee.class)`.
- A component outside the application's package tree. Subpackages are scanned; a sibling package is not.
- Forgetting to close the context in a short program, so the process sits there.
- Leaving the banner on in a sample whose expected output is a single number.
- Treating `getBean` as the style for every class. It belongs in `main` for this lesson. Constructors take over next.

## Summary

- **Context.** `SpringApplication.run` builds the box and returns it. A bean is an object the framework manages.
- **Scan.** `@SpringBootApplication` scans `dev.learn.library` and its subpackages. A sibling package is not scanned.
- **Lookup.** `getBean(FeeBean.class)` returns the fee. The print is 40. `DeskBean.name()` prints `mess`.
- **Ambiguity timing.** Two beans of one type fail at startup if an injection point needs them, or at the `getBean` call if only `main` looks them up. A type-only lookup needs `@Primary` or a named `getBean`; `@Qualifier` is only for injection points.
- **Quiet.** The four properties keep logs out of the sample output.

Next, `@Service`, `@Repository`, and `@Controller` are names for the same kind of bean, chosen so a reader can see the layer (chapter 5).

## Practice

1. The application class is in `dev.learn.library`. A `@Component` class `ClockBean` is in `dev.learn.library.time`, and another `@Component` is in `dev.learn.other`. Which one does the scan build?

:::answer
ClockBean is built, because dev.learn.library.time is a subpackage of the scanned package. The class in dev.learn.other is in a sibling package, so the scan does not see it.
:::

2. Two `Notice` beans exist, `gateNotice` and `labNotice`, with no `@Primary`. No other bean injects `Notice`. Only `main` calls `getBean(Notice.class)`. Does startup fail or the lookup, and how do you fix the lookup?

:::answer
The lookup fails. Startup succeeds because no injection point needs a Notice during startup, but getBean(Notice.class) cannot choose between two beans, so that call throws. Fix: put @Primary on one bean, or ask by name—getBean("labNotice", Notice.class). @Qualifier cannot go here, because a type-only lookup has nowhere to put a qualifier; it belongs on a constructor or field injection point (chapter 3).
:::

## Interview Q&A

:::qa
What is an ApplicationContext?
---
Say: "It is the container that creates, stores, and hands out beans. SpringApplication.run builds it, and getBean returns a bean by type."
:::

:::qa
What does @SpringBootApplication do?
---
Say: "It combines @SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan. The scan covers the main package and its subpackages."
:::

:::qa
When do two beans of one type fail?
---
Say: "If a constructor needs that type, startup fails while filling the injection point. If only main calls getBean by type, that lookup call fails. There, @Primary or a named getBean works; @Qualifier only goes on an injection point, not on a type-only lookup."
:::

:::qa
Why call getBean in main and not in every class?
---
Say: "main is the edge, so one lookup there is fine. Inside classes, constructor injection keeps dependencies visible and easy to test."
:::

:::qa
A component is not being created. What do you check?
---
Say: "I check the annotation is present and the class is in the main package or a subpackage. A sibling package is outside the scan."
:::
