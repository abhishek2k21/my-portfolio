---
title: What Spring is
slug: what-spring-is
section: spring
description: Spring is a container that builds your objects and hands each one the helpers it needs. Spring Boot starts that container with a server already chosen.
tags: [spring, spring-boot, ioc]
template: concept
code: java
---

## Why it matters

A gate class that calls `new Fee()` inside itself ignores the price the mess actually charges. Every new rule means opening that class again. You cannot swap the real fee for a test fee without editing the gate. Interviewers want the problem Spring was built to solve: your code asks for a helper, and something outside your class builds it. Where you'll see this in a real job: a library desk that charges 40 rupees in the mess and 0 at the gate, without a second copy of the desk class.

## Definition

Spring is a container. You name the objects your program needs. The container builds them and passes each object the helpers it declared. Spring Boot is the starter that launches that container with sensible choices already made, including a web server when you ask for one.

Think of the mess counter. You do not grow the rice, cook it, and also take the money. The kitchen hands you a plate. You only serve it. `new` inside your own class is you cooking and serving. A constructor parameter is the plate arriving from outside.

Tiny example: `new Gate(new Fee(40))` prints 40. The gate did not choose 40. The caller did.

## How it works

### The knot `new` ties

Java Core taught you to build objects with `new` and to pass helpers through a constructor. That is already dependency injection. The name is older than Spring. Injection means the helper arrives from outside. The gate does not decide which fee exists.

The knot appears when the class builds the helper itself. `int charge() { return new Fee().price(); }` makes `Fee` a secret. A test cannot pass a fee of 40. A second desk cannot share one fee. Changing the price means editing `Fee`, and every gate that called `new Fee()` picks up that change whether it should or not. The program `HiddenNew` prints 50 because the gate builds a fee that hardcodes 50. The mess price never gets a chance to speak.

`HandWire` is the same desk with the knot cut. `main` builds one `Fee(40)` and passes it to `Gate`. `charge()` asks that fee. The print is 40. If the mess price becomes 45, you change the call in `main`, not the gate. Two gates can share one fee object. That sharing is the reason a container exists: one place decides how many fees exist, and everyone else receives them.

### What the container adds

Doing this by hand scales until the graph is a few classes. A library app has a desk, a fee, a store, a clock, and a web adapter. `main` becomes a long chain of `new`. The order matters, because you cannot build the desk before the fee. A container reads the constructors, builds the fee first, then the desk, and keeps the objects so the next request reuses them. That inversion — the container calls you, you do not call `new` for your collaborators — is inversion of control. You still write the classes. You stop writing the wiring.

Spring is that container. Spring Boot is not a different language. It is Spring plus a launcher. A Boot application has a main method that starts the container, a file that lists starters, and folders for your classes and your settings. The starters are bundles of jars. The web starter brings the server. You do not download Tomcat yourself and you do not write the server socket. Boot's opinion is the default. You override a default when the mess price is not the default.

This chapter does not show `@Component` or `@SpringBootApplication`. Those are the next chapters, after the project layout. The programs here are plain Java, the same Java you finished in Java Core. They exist so the later annotations have a meaning: they describe the wiring you can already do by hand.

| | `new` inside the class | constructor injection | container, later |
| --- | --- | --- | --- |
| What it is | The class builds its own helper | The caller passes the helper | One place builds the graph |
| Syntax | `return new Fee().price()` | `new Gate(new Fee(40))` | You will learn this in chapter 4 |
| When to use | Almost never for a collaborator | The default you already know | When many classes share helpers |
| Performance or memory | A new helper on every call | One helper, reused if you pass the same object | One shared helper unless you ask for more |
| Common pitfall | A hardcoded price no caller can change | Forgetting to pass the helper, so the code does not compile | Expecting the container before you have named the classes |

Which one should you pick? Pass helpers in. Do not construct them inside the class that uses them. Let a container take over that `main` wiring when the graph grows. The container is not magic. It is the `main` method you are about to stop writing by hand.

Spring's history is that knot. Early Java web apps built objects inside servlets, and tests needed a server. Spring (2004) pulled the wiring out. Boot (2014) stopped making you list every jar and every server setting before the first request. You need the idea before the annotation. The annotation without the idea is a sticker on the same knot.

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

`HiddenNew` compiles and runs. That is the trap. The gate asks a fee it constructed, and that fee answers 50. Nothing in `main` can pass 40. `HandWire` does not compile if you forget the fee, which is the point: the missing helper is a compile error instead of a silent wrong price. `charge` only reads the fee it was given. 40 is the mess price because `main` chose it.

Try it yourself. In `HandWire`, the fee is built with 40. What does `charge()` print, and who chose 40?

:::answer
40. main chose it by calling new Fee(40) and passing that object into the gate. The gate does not call new. HiddenNew prints 50 because its fee is built inside the gate and hardcodes 50. The fix is the constructor, not a change sprinkled through every method.
:::

## Common mistakes

- Calling Spring a language. It is a library, and Boot is a launcher for that library.
- Putting `new Fee()` inside the class that needs the fee, then wondering why tests cannot change the price.
- Treating a compiling program as a correct one. `HiddenNew` compiles and prints the wrong price.
- Waiting for an annotation before you can pass a helper. Constructor injection is already in Java Core.
- Sharing one fee by copying the number into two classes. Pass the same object.
- Memorising Boot's release year and skipping the wiring problem the interview is actually about.

## Summary

- **Knot.** `new` inside the gate hides the fee. The print is 50, and the mess price cannot get in.
- **Injection.** `main` builds `Fee(40)` and passes it. The print is 40.
- **Control.** A container builds that graph later so `main` does not grow without limit.
- **Boot.** Boot starts the container with defaults, including a server when you ask for the web starter.
- **Not yet.** Annotations that name beans come after the project layout. This chapter is plain Java.

Next, a Boot project has a fixed set of folders and a file that lists the starters. That file is the Maven build.

## Practice

1. `HiddenNew` builds the fee inside the gate. The fee's `price` method returns 50. What is printed, and why can `main` not pass 40?

:::answer
50 is printed. The gate calls new Fee() itself, and that Fee hardcodes 50. main never receives a chance to pass a different fee, because the constructor of Gate takes no arguments. The program compiles. The price is still wrong for a mess that charges 40.
:::

2. `HandWire` builds `new Fee(40)` and passes it to `new Gate(fee)`. What does `charge()` print, and what fails to compile if you delete the fee argument?

:::answer
charge() prints 40, because the gate reads the fee it was given. If you delete the fee argument, new Gate(fee) no longer matches a constructor, and javac rejects the file. That compile error is the fix working: a gate without a fee is not a program you can run.
:::

## Interview Q&A

:::qa
What problem does Spring solve?
---
Classes that construct their own helpers hide those helpers. HiddenNew prints 50 because the gate builds a fee that hardcodes 50, and main cannot pass the mess price. Spring is a container that builds the objects and passes each one the helpers it declared in its constructor. Your classes stay plain Java. The wiring moves to one place. Spring Boot starts that container with defaults so you do not assemble the server and the jars by hand before the first request.
:::

:::qa
What is the difference between Spring and Spring Boot?
---
Spring is the container and the programming model around it. Spring Boot is the opinionated launcher: a main method, starters that pull in jars, and defaults such as an embedded server. Boot does not replace your classes. A gate is still a gate. Boot is how the process starts and which libraries are on the classpath. This chapter does not start Boot yet. It shows the wiring Boot will take over.
:::

:::qa
Is dependency injection a Spring feature?
---
No. Passing a helper into a constructor is Java. HandWire does it with no Spring jar, and the print is 40. Spring's contribution is doing that wiring for a large graph, and doing it from declarations instead of a long main. If you cannot explain HandWire, the annotations in later chapters will look like spells. Learn the pass-in first.
:::

:::qa
Why is a program that compiles still wrong here?
---
HiddenNew compiles, runs, and prints 50. The bug is not a type error. The bug is that the collaborator is created in the wrong place, so the real price cannot be supplied. Interviewers ask this because production bugs of this shape pass the compiler. The fix is a constructor parameter. After that change, forgetting the fee is a compile error, which is what you want.
:::

:::qa
What will the container do that main does today?
---
main decides there is one Fee of 40 and one Gate that receives it. A container reads the same decision from the classes, builds the fee first because the gate's constructor needs it, and holds the objects for the next caller. You will see that start in the application context chapter, after the project has a folder layout and a build file. Until then, keep passing helpers in by hand.
:::
