---
title: What Spring is
slug: what-spring-is
section: spring
description: "Spring is a framework that creates your objects and hands each class the helper it needs."
tags: [spring, spring-boot, ioc]
template: concept
code: java
---

## Why it matters

Think of a hostel mess. The cook does not grow the vegetables. A manager brings them every morning, so the cook only cooks. Spring is that manager for objects: it brings each class the helper it needs.

**Version baseline.** This course runs Spring Boot 4.2.0. Interviews still ask mostly Boot 3.x, so Boot 3.x is your interview baseline. Where the two differ, the chapter gives both names. The `jakarta.*` packages stay the same in both.

When a `Gate` calls `new Fee()` inside itself, the real price never reaches that class. Testing with a different price forces you to open `Gate` and edit it, so every new rule ends up in the same file. Interviewers ask about this problem because Spring was built to move object creation outside your business classes. Where you'll see this in a real job: one desk class can charge 40 or 0 depending on the caller, because the price arrives from outside the class.

## Definition

Spring is a framework—a library that takes over a fixed job for your program, which here is creating and wiring objects. You write the class, and Spring creates the object and hands it the helpers it needs. This hand-over is called dependency injection: the class receives its helper from outside instead of calling `new` for it.

Spring Boot is the launcher that starts the Spring framework with sensible defaults already chosen. When you ask for the web starter, Boot also starts an embedded server—a program that waits for incoming requests and sends back replies.

Tiny example: `new Gate(new Fee(40))` prints 40 because `main` built the `Fee` and passed it in, rather than letting `Gate` choose 40 on its own.

## How it works

### The knot `new` ties

In Java Core, you already learned how to build an object with `new` and pass another object into a constructor. That passing is dependency injection, and the name is older than Spring itself. Injection simply means the helper arrives from outside, so `Gate` does not decide which `Fee` exists.

The problem starts when a class builds its own helper: `int charge() { return new Fee().price(); }` hides `Fee` inside `Gate`. With that design, a test cannot pass 40, a second desk cannot share the same fee, and changing the price means editing `Fee` directly—which forces every gate calling `new Fee()` to pick up the new price whether it should or not.

`HiddenNew` prints 50 because the gate builds its own `Fee`, and that `Fee` returns 50 from `price()`. Nothing in `main` can hand in 40; the program compiles cleanly, yet the output is wrong because the real price never reached the method.

`HandWire` is the same desk, except the helper is passed in from outside. Here `main` builds one `Fee(40)` and passes it into `new Gate(fee)`, so `charge()` asks that fee for `price()` and prints 40. When the price needs to be 45, you change the call in `main` while leaving the `Gate` file untouched. Two gates can also hold the same `Fee` object, which is how sharing works: one place decides how many fees exist, and every other class simply receives them.

### What the container adds

Wiring objects by hand stays clear while you only have a few classes. Once a library program grows to include a desk, a fee, a store, a clock, and a web adapter, `main` turns into a long chain of `new` calls where order matters—you must build the fee before the desk, because the desk constructor needs the fee. A container reads those constructors, builds the fee first, builds the desk next, and keeps the objects around so the next caller reuses them.

That reversal is called inversion of control: you stop constructing objects yourself, and the framework creates them and hands them over. You still write the classes, but you stop writing the manual wiring list in every `main` method.

Spring is that container, and Spring Boot is the launcher on top of it. A Boot application has a `main` method that starts the container, a build file that lists starters, and dedicated folders for your classes and settings. A starter is a bundle of jars—for example, the web starter brings the server so you never write a server socket yourself. Boot's choices act as defaults, and whenever a default does not fit, you override it.

The runnable programs here are plain Java, so you see the wiring first. The annotation that starts Boot is below, and chapter 4 runs it.

### Auto-configuration: Boot sets the table

Think of a hotel room. The bed, towel, and kettle are already there. You only bring your bag. Auto-configuration is that room: Boot looks at your classpath and sets up sensible beans for you.

`@SpringBootApplication` is three annotations in one. `@SpringBootConfiguration` marks the main config class. `@EnableAutoConfiguration` turns on auto-configuration. `@ComponentScan` scans this package and its subpackages for your beans (chapter 4).

```java
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// @SpringBootApplication = @SpringBootConfiguration
//     + @EnableAutoConfiguration + @ComponentScan
@SpringBootApplication
class LibraryApplication {
    public static void main(String[] args) {
        SpringApplication.run(LibraryApplication.class, args);
    }
}
```

A starter is how you ask for a room type. Add the web starter (chapter 2) and Boot sees web classes on the classpath. It then creates a server and web beans. No starter, no server.

Auto-configuration beans are conditional. `@ConditionalOnClass` means: create this bean only if that class is on the classpath. `@ConditionalOnMissingBean` means: create it only if you did not define your own. That promise is reliable only in auto-configuration, because Boot processes auto-configuration after your own config—by then your bean is visible, so Boot backs off. In your own `@Configuration` class the same annotation is order-dependent: if the condition is checked before your other bean is registered, you can end up with duplicate beans. Treat `@ConditionalOnMissingBean` as an auto-configuration tool, not a user-config one.

```java
package dev.learn.library;

import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.context.annotation.Bean;

@AutoConfiguration // Boot processes this after your own config
class FeeAutoConfiguration {
    @Bean
    @ConditionalOnMissingBean
    Fee fee() {
        return new Fee(40); // used only if you define no Fee bean yourself
    }
}
```

Writing `@AutoConfiguration` alone does not register the class. Boot finds auto-configuration classes from a registration file on the classpath: list the class's fully qualified name, one per line, in `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`. That file is how a starter jar tells Boot "consider this class" — `@EnableAutoConfiguration` reads it, then the conditions above decide whether its beans are created. The same file is used in Boot 3.x, so this is also the interview answer. Forget the entry and Boot never processes the class as auto-configuration after your config — in a starter jar, where nothing component-scans it, it is simply never found.

```text
# src/main/resources/META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
dev.learn.library.FeeAutoConfiguration
```

Not sure why a bean exists? Start the app with `--debug`. Boot prints a conditions report: positive matches (beans it created, and why) and negative matches (beans it skipped, and why). Read that report before you guess.

| | `new` inside the class | constructor injection | container, later |
| --- | --- | --- | --- |
| What it is | The class builds its own helper | The caller passes the helper | One place builds the graph |
| Syntax | `return new Fee().price()` | `new Gate(new Fee(40))` | You will learn this in chapter 4 |
| When to use | Almost never for a collaborator | The default you already know | When many classes share helpers |
| Performance or memory | A new helper on every call | One helper, reused if you pass the same object | One shared helper unless you ask for more |
| Common pitfall | A hardcoded price no caller can change | Forgetting to pass the helper, so the code does not compile | Expecting the container before you have named the classes |

Which one should you pick? Pass the helper into the class that uses it, and keep `new` for collaborators out of your business methods. As your classes grow, a container takes over the exact same wiring decision that `main` makes today, keeping it in one place.

Spring's history grew out of this exact problem. Early Java web apps built objects inside a servlet—a class that runs when a request arrives—so even a simple test needed a running server. Spring arrived in 2004 and moved that wiring out of the class, and Boot arrived in 2014 so you no longer have to list every jar and server setting before handling your first request. You want to grasp the idea before the annotation, because an annotation on top of a hidden `new` is just a label.

## Example

A gate that hides `new`, then the same gate with the fee passed in. Guess the lines.

```java HiddenNew.java run
public class HiddenNew {
    public static void main(String[] args) {
        // the gate builds its own fee, so the mess price never arrives
        Gate gate = new Gate();
        System.out.println(gate.charge());
    }
}

class Gate {
    int charge() {
        return new Fee().price();
    }
}

class Fee {
    int price() {
        return 50;
    }
}
```

**Expected output**

```output
50
```

```java HandWire.java run
public class HandWire {
    public static void main(String[] args) {
        // main builds the fee and hands it to the gate
        Fee fee = new Fee(40);
        Gate gate = new Gate(fee);
        System.out.println(gate.charge());
    }
}

class Fee {
    private final int price;

    Fee(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

class Gate {
    private final Fee fee;

    Gate(Fee fee) {
        this.fee = fee;
    }

    int charge() {
        return fee.price();
    }
}
```

**Expected output**

```output
40
```

`HiddenNew` compiles and runs. That is the trap. The gate asks the `Fee` it built, and that `Fee` answers 50. No line in `main` can pass 40, because the `Gate` constructor takes no argument. `HandWire` does not compile when you forget the fee. That is the point. A missing helper becomes a compile error. It does not become a quiet wrong number. `charge` reads only the fee it was given. 40 is printed because `main` chose `new Fee(40)`.

Try it yourself. A parking desk is built with `new Desk(new Fee(75))`, and `charge()` returns that fee's price. What is printed, and who chose 75? What would change if `new Fee()` were inside the desk?

:::answer
75 is printed. main chose it with new Fee(75) and passed that object into the desk; the desk does not call new itself. If new Fee() were inside the desk, main could not pass 75 at all—the desk would print its own hardcoded price, like the 50 in HiddenNew.
:::

## Common mistakes

- Calling Spring a language. It is a library, and Boot starts that library.
- Putting `new Fee()` inside the class that needs the fee, then wondering why a test cannot change the price; or sharing one fee by copying the number 40 into two classes. Pass the same object.
- Treating a program that compiles as a correct one. `HiddenNew` compiles and prints 50.
- Waiting for an annotation before you pass a helper. Constructor injection is already in Java Core. And putting `@ConditionalOnMissingBean` in your own `@Configuration` and expecting it to always back off: that promise holds only in auto-configuration; in user config the order matters and duplicate beans can appear.
- Writing `@AutoConfiguration` but forgetting to list the class in `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`. Without that entry Boot does not process it as auto-configuration; in a starter jar its beans silently never appear.
- Mixing versions: writing Boot 3 starter names in this Boot 4.2.0 course, or the reverse in a Boot 3.x interview answer.

## Summary

- **Hidden new.** `new` inside the gate hides the fee. The print is 50, and 40 cannot get in.
- **Injection.** `main` builds `Fee(40)` and passes it. The print is 40.
- **Auto-configuration.** `@SpringBootApplication` is config plus auto-configuration plus component scan. An `@AutoConfiguration` class is registered by listing its fully qualified name in `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`; the annotation alone does not register it. `@ConditionalOnMissingBean` backs off in auto-configuration because it is processed after your config; in your own `@Configuration` it is order-dependent. `--debug` shows the conditions report.
- **Starters.** A starter puts jars on the classpath. Boot then creates matching beans, like a server for the web starter.
- **Versions.** This course is Boot 4.2.0. Your interview baseline is Boot 3.x, with equivalents given where they differ.

Next, a Boot project has a fixed set of folders and a file that lists the starters. That file is the Maven build (chapter 2).

## Practice

1. A canteen counter hides its helper: `charge()` returns `new Meal().price()`, and `Meal.price()` returns 80. The real price today is 65. What is printed, and what one change lets `main` pass 65?

:::answer
80 is printed, because the counter builds its own Meal. Give the counter a constructor that takes a Meal, and let main pass new Meal(65). Then charge() prints 65, and the counter class does not change when the price changes.
:::

2. You define your own `Fee` bean with price 55. Boot's auto-configuration also has a `Fee` bean marked `@ConditionalOnMissingBean` with price 40. Which price is used, and how do you check why?

:::answer
55 is used. Boot processes auto-configuration after your config, so @ConditionalOnMissingBean sees your Fee bean and Boot does not create its own. Do not rely on that in your own @Configuration class—if the condition is checked first there, duplicate beans can appear. Start with --debug and read the conditions report: your bean is the positive match, and Boot's bean is a negative match.
:::

## Interview Q&A

:::qa
What problem does Spring solve?
---
Say: "A class that builds its own helper hides it, so tests and callers cannot change it. Spring creates the objects and hands each class the helper it asked for."
:::

:::qa
What is the difference between Spring and Spring Boot?
---
Say: "Spring is the container that creates and wires beans. Spring Boot starts it with starters, defaults, and auto-configuration, so I write less setup."
:::

:::qa
What does @SpringBootApplication contain?
---
Say: "It is three annotations in one: @SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan. The scan covers the main class package and its subpackages."
:::

:::qa
How does auto-configuration decide what to create?
---
Say: "Boot reads candidate classes from META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports, then checks conditions, like @ConditionalOnClass on the classpath and @ConditionalOnMissingBean. Auto-configuration is processed after my config, so if I define my own bean, Boot backs off; in my own @Configuration, @ConditionalOnMissingBean is order-dependent. --debug prints the conditions report."
:::

:::qa
Which Spring Boot version do you use?
---
Say: "This course runs Boot 4.2.0, and my interview baseline is Boot 3.x. Where names differ, like the web starter, I can give both."
:::
