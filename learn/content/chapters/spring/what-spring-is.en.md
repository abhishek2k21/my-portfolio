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

When a `Gate` calls `new Fee()` inside itself, the real price never reaches that class. Testing with a different price forces you to open `Gate` and edit it, so every new rule ends up in the same file. Interviewers ask about this problem because Spring was built to move object creation outside your business classes. Where you'll see this in a real job: one desk class can charge 40 or 0 depending on the caller, because the price arrives from outside the class.

## Definition

Think of a restaurant kitchen where the chef focuses on cooking while a prep station hands over pre-chopped ingredients, rather than the chef running out to the farm mid-order. Spring is a framework—a library that takes over a fixed job for your program, which here is creating and wiring objects. You write the class, and Spring creates the object and hands it the helpers it needs. This hand-over is called dependency injection: the class receives its helper from outside instead of calling `new` for it.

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

Spring is that container, and Spring Boot is the launcher on top of it. A Boot application has a `main` method that starts the container, a `pom.xml` build file that lists starters, and dedicated folders for your classes and settings. A starter is a curated bundle of jars—for example, the web starter brings the embedded Tomcat server so you never write a server socket yourself. Under the hood, `@SpringBootApplication` combines `@SpringBootConfiguration`, `@EnableAutoConfiguration`, and `@ComponentScan` to wire your classes and apply Boot's defaults, which you can override whenever needed.

### Version baseline: Spring Boot 4.2.0 vs Spring Boot 3.x

This course's `spring-library` project runs on **Spring Boot 4.2.0** (Java 21), while most job interviews still use **Spring Boot 3.x** as their baseline. Both use the `jakarta.*` package namespace, so your core Spring concepts transfer directly. The main differences to know between Boot 3.x and Boot 4.2.0 are:

- **Web starter:** `spring-boot-starter-web` in Boot 3.x is `spring-boot-starter-webmvc` in Boot 4.2.0.
- **MVC test annotation:** `@WebMvcTest` lives in `org.springframework.boot.test.autoconfigure.web.servlet` in Boot 3.x, and in `org.springframework.boot.webmvc.test.autoconfigure` in Boot 4.2.0.
- **Actuator health body:** `/actuator/health` reports `status` and `components` consistently when details are enabled (`management.endpoint.health.show-details`).

This chapter does not show `@Component` or `@SpringBootApplication`, which arrive in later chapters after the project folders. The programs here are plain Java—the same Java you finished in Java Core—because annotations only label this wiring, and they make real sense only after you have seen how manual wiring works.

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

Try it yourself. In `HandWire`, the fee is built with 40. What does `charge()` print, and who chose 40?

:::answer
40. main chose it by calling new Fee(40) and passing that object into the gate. The gate does not call new. HiddenNew prints 50 because its fee is built inside the gate and returns 50. The fix is the constructor. A different number pasted into every method is not the fix.
:::

## Common mistakes

- Calling Spring a language. It is a library, and Boot starts that library.
- Putting `new Fee()` inside the class that needs the fee, then wondering why a test cannot change the price.
- Treating a program that compiles as a correct one. `HiddenNew` compiles and prints 50.
- Waiting for an annotation before you pass a helper. Constructor injection is already in Java Core.
- Sharing one fee by copying the number 40 into two classes. Pass the same object.
- Memorising Boot's year and skipping the wiring problem the interview is about.

## Summary

- **Hidden new.** `new` inside the gate hides the fee. The print is 50, and 40 cannot get in.
- **Injection.** `main` builds `Fee(40)` and passes it. The print is 40.
- **Control.** A container builds that graph later so `main` does not keep growing.
- **Boot.** Boot starts the container with defaults (`@SpringBootApplication`), and a server arrives with the web starter.
- **Versions.** This course runs Spring Boot `4.2.0` (`spring-boot-starter-webmvc`, `jakarta.*`), while interviews often baseline on `3.x` (`spring-boot-starter-web`).

Next, a Boot project has a fixed set of folders and a file that lists the starters. That file is the Maven build.

## Practice

1. Suppose you change `HandWire` so `main` builds `new Fee(75)` and passes it to `new Gate(fee)`. What does `gate.charge()` print, and what happens if you instead call `new Gate()` with no argument?

:::answer
75 is printed, because Gate reads the Fee(75) passed into its constructor. Calling new Gate() with no argument fails to compile—javac rejects it because Gate only has a Gate(Fee) constructor. That compile-time check is why constructor injection prevents missing dependencies.
:::

2. Your teammate says their interview project uses `spring-boot-starter-web` on Spring Boot 3.x, while this course's `pom.xml` uses `spring-boot-starter-webmvc` on Boot 4.2.0. Which package namespace do both use for servlet/validation APIs?

:::answer
Both Spring Boot 3.x and Spring Boot 4.2.0 use the jakarta.* namespace. In Boot 4.2.0, the web starter was renamed from spring-boot-starter-web to spring-boot-starter-webmvc, and @WebMvcTest moved to org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest.
:::

## Interview Q&A

:::qa
What problem does Spring solve?
---
A class that builds its own helper hides that helper. HiddenNew prints 50 because the gate builds a fee that returns 50, and main cannot pass 40. Spring is the framework that creates the objects and hands each class the helper it asked for in its constructor. Your classes stay plain Java. The wiring moves to one place. Spring Boot starts that container with defaults, so you do not assemble the server and the jars by hand before the first request.
:::

:::qa
What is the difference between Spring and Spring Boot?
---
Spring is the container and the programming model around it. Spring Boot is the launcher. It has a main method, starters that bring jars, and defaults such as a server that runs inside the process. Boot does not replace your Gate class. A gate is still a gate. Boot is how the process starts and which libraries sit on the classpath. This chapter does not start Boot. It shows the wiring Boot will take over.
:::

:::qa
Is dependency injection a Spring feature?
---
No. Passing a helper into a constructor is Java. HandWire does it with no Spring jar, and the print is 40. Spring's part is doing that wiring for a large graph, from the class declaration, rather than from a long main. If you cannot explain HandWire, the annotations in later chapters will look like labels with no meaning. Learn the pass-in first.
:::

:::qa
Why is a program that compiles still wrong here?
---
HiddenNew compiles, runs, and prints 50. The bug is not a type error. The bug is that the helper is created in the wrong place, so the real price cannot be supplied. Interviewers ask this because production bugs of this shape pass the compiler. The fix is a constructor parameter. After that change, forgetting the fee is a compile error. That error is what you want, in place of a quiet wrong number.
:::

:::qa
What will the container do that main does today?
---
main decides there is one Fee of 40 and one Gate that receives it. A container reads the same decision from the classes. It builds the fee first, because the gate constructor needs the fee, and it holds the objects for the next caller. You will see that start in the application context chapter, after the project has a folder layout and a build file. Until then, keep passing helpers in by hand.
:::

### Say this in the interview:

- "Dependency injection is passing a class its collaborators from outside instead of calling `new` inside business methods, which makes testing and sharing one instance trivial."
- "Spring is the IoC container that builds and wires those beans, while Spring Boot is the opinionated launcher that bundles starters and auto-configuration via `@SpringBootApplication`."
- "Our course builds on Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `jakarta.*`), and the core concepts match Spring Boot 3.x (`spring-boot-starter-web`)."
