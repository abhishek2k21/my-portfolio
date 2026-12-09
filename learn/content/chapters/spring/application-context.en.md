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

`TinyBox` stored a fee only because `main` called `put`. A real app cannot remember every `put`. The context builds the objects that carry a marker, then hands them out by type. An interviewer wants `ApplicationContext`, `getBean`, and the `main` that starts Boot. Where you'll see this in a real job: the library process starts, the context holds one fee of 40, and a desk reads that fee.

## Definition

An `ApplicationContext` is the container's box. A bean is one object the framework manages. The framework creates it, stores it, and returns it when asked. `@SpringBootApplication` marks the class whose package is scanned. A scan means the framework reads the classes in that package and builds the ones that carry a marker. `SpringApplication.run` builds the context. `getBean` returns the stored object.

Tiny example: the context builds a `FeeBean`, and `price()` prints 40. `main` does not call `new FeeBean()`. The context does.

## How it works

### The start

`GateBoot` is a `public` class with `main`, in the package `dev.learn.library`. That package matches the folder rule from the Maven chapter. `@SpringBootApplication` on the class does three jobs together. It marks this class as the start. It turns on the scan of this package. It turns on Boot's defaults. The scan finds `FeeBean` because that class sits in the same file and the same package, and it carries `@Component`. `@Component` means: build one object of this class. The context calls the constructor. You do not write `new`.

The four `System.setProperty` lines keep the sample's print to the price alone. The banner, the startup line, and the logs would otherwise sit next to `40`. The expected output would change between Boot versions. A service you run for students should log. A lesson that checks exact output turns the noise off. `spring.main.web-application-type` is `none` because this program does not listen on a port. The web starter is on the classpath from the pom. Without this property Boot would start a server you are not using yet.

`SpringApplication.run` returns the context. It is closed with try-with-resources, the same form you used for files in Java Core. Closing it stops the process cleanly. Inside the block, `getBean(FeeBean.class)` asks by type. One component of that type exists, so the call returns it. `price()` is an ordinary method. The print is 40, because the method body returns 40. `main` did not pass that number.

### One bean, one type

`DeskBoot` is the same start with a different component. `DeskBean.name()` returns `mess`. That word is the print. The context scan finds it the same way. You still do not call `new`. If two components had the same type, `getBean` would have no way to choose, and the start would fail. This chapter keeps one type, one class. Naming beans and choosing among them waits.

`getBean` is the typed `get` from `TinyBox`. The cast is gone because you passed the class. The storage is the same idea: the context holds the instance. A second `getBean` in the same run returns that instance. The scope chapter will show the case where each ask builds a new object. Leave the object's identity out of the print. Print the price or the name. You chose those values, and they stay still.

The context also builds objects you did not write, such as the pieces of Boot itself. You do not list them. The parent pom and the web starter did. Your job is the fee and the desk. Their job is to be found in the scanned package. A class in another package stays invisible to this scan until you widen the scan. This chapter leaves the scan as it is. Keep the sample classes next to the application class.

| | TinyBox | ApplicationContext | `new` in main |
| --- | --- | --- | --- |
| What it is | A map you fill | The container Boot starts | You build every object |
| Syntax | `box.put` then `box.get` | `getBean(FeeBean.class)` | `new FeeBean()` |
| When to use | To see the idea | The real program | A class with no collaborators |
| Performance or memory | One map, objects you created | One context for the process | An object per call if you write it that way |
| Common pitfall | Forgetting `put` | Two beans of one type | The class still hides its helpers |

Which one should you pick? In application code, ask the context. The context is the box that also calls the constructors. `TinyBox` was the picture, filled by hand. `getBean` is the real call. You will soon stop calling `getBean` in your own classes. The helper will be a constructor parameter. The context will pass it. This chapter calls `getBean` once, in `main`, so you can see the object come back.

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

1. `GateBoot` asks the context for `FeeBean` and prints `price()`. What is the line, and where is the object constructed?

:::answer
40. The context constructs it while run is starting, because FeeBean is a @Component in the scanned package. main only calls getBean and price. There is no new FeeBean() in the file.
:::

2. What does `DeskBoot` print, and what would break the print?

:::answer
mess. DeskBean.name returns that word. Removing @Component, or moving the class to another package, means the scan does not build it, and getBean throws. The quiet properties do not create the bean. They only stop the banner and the logs from joining the output.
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
It marks the starting class and turns on a scan of its package, dev.learn.library, plus Boot's default setup. FeeBean and DeskBean are found because they share that package and are marked @Component. A class in a different package is missed by this scan. The annotation is separate from the fee's price. The price is the method body. The annotation is why the object exists with no new in main.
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
getBean(FeeBean.class) requires one match. A second component of that type makes the call fail at startup or at the lookup, because the context will not guess. This chapter has one FeeBean and, in the other program, one DeskBean. They are different types, and they are not in the same process. Keep one class per type until you have a reason to name two beans and ask for one by name.
:::
