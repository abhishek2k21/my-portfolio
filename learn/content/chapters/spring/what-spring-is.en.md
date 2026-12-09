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

A `Gate` that calls `new Fee()` inside itself never receives the real price. A test price means opening that class again. Every new rule lands in the same file. An interviewer wants this problem, because Spring was built to move that work outside your class. Where you'll see this in a real job: one desk class can charge 40 or 0, because the price arrives from outside the class.

## Definition

Spring is a framework. A framework is a library that does a fixed job for your program. Here the job is creating objects. You write the class. Spring creates the object and hands it the other object it needs. That hand-over has a name: dependency injection. The class receives the object it needs. It does no `new` for that helper.

Spring Boot is the launcher that starts this framework. Boot already picked some choices. Ask for the web part, and Boot also starts a server. A server is a program that waits for a request and sends a reply.

Tiny example: `new Gate(new Fee(40))` prints 40. The gate did not choose 40. `main` built the `Fee` and passed it in.

## How it works

### The knot `new` ties

Java Core already taught you to build an object with `new` and to pass another object through a constructor. That passing is dependency injection. The name is older than Spring. Injection means the helper arrives from outside. The `Gate` does not decide which `Fee` exists.

The problem starts when the class builds the helper itself. `int charge() { return new Fee().price(); }` hides `Fee` inside the class. A test cannot pass 40. A second desk cannot share one fee. Changing the price means editing `Fee`. Every gate that calls `new Fee()` picks up the new price, whether that gate should or not.

`HiddenNew` prints 50. The gate builds its own `Fee`, and that `Fee` returns 50 from `price`. Nothing in `main` can hand in 40. The program compiles. The print is still wrong, because the real price never reached the method.

`HandWire` is the same desk with the helper passed in. `main` builds one `Fee(40)`. `new Gate(fee)` gives that object to the gate constructor. `charge()` asks that fee for `price()`. The print is 40. When the price must be 45, you change the call in `main`. The gate file stays as it is. Two gates can hold one `Fee` object. That is sharing. One place decides how many fees exist. Everyone else receives them.

### What the container adds

Doing this by hand stays clear while the classes are few. A library program has a desk, a fee, a store, a clock, and a web adapter. `main` becomes a long line of `new`. Order matters. You build the fee before the desk, because the desk constructor needs the fee. A container reads the constructors. It builds the fee first. It builds the desk next. It keeps the objects so the next call reuses them.

That reversal has a name: inversion of control. You stop constructing the objects. The framework creates them and hands them over. You still write the classes. You stop writing the wiring, the list of who receives whom, by hand in every `main`.

Spring is that container. Spring Boot is the launcher on top of Spring. A Boot application has a `main` method that starts the container. It has a file that lists starters. Your classes and your settings live in their own folders. A starter is a bundle of jars. The web starter brings the server. You do not write the server socket. Boot's choice is the default. When the default is the wrong price, you replace that choice.

This chapter does not show `@Component` or `@SpringBootApplication`. Those come in later chapters, after the project folders. The programs here are plain Java, the same Java you finished in Java Core. The later annotations will name this wiring. You can already do the wiring by hand. The annotation means something once you have seen that.

| | `new` inside the class | constructor injection | container, later |
| --- | --- | --- | --- |
| What it is | The class builds its own helper | The caller passes the helper | One place builds the graph |
| Syntax | `return new Fee().price()` | `new Gate(new Fee(40))` | You will learn this in chapter 4 |
| When to use | Almost never for a collaborator | The default you already know | When many classes share helpers |
| Performance or memory | A new helper on every call | One helper, reused if you pass the same object | One shared helper unless you ask for more |
| Common pitfall | A hardcoded price no caller can change | Forgetting to pass the helper, so the code does not compile | Expecting the container before you have named the classes |

Which one should you pick? Pass the helper into the class that uses it. Leave the helper out of the method that uses it. When the classes grow, a container takes over the wiring that `main` does today. The container is that same decision, kept in one place.

Spring's history is this problem. Early Java web apps built objects inside a servlet. A servlet is a class that runs when a request arrives. A test then needed a server. Spring arrived in 2004 and moved the wiring out of the class. Boot arrived in 2014. Boot stops making you list every jar and every server setting before the first request. You want the idea before the annotation. An annotation on a hidden `new` is only a label.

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
- **Boot.** Boot starts the container with defaults, and a server arrives with the web starter.
- **Plain Java for now.** Annotations that name beans come after the folders. This chapter is wiring by hand.

Next, a Boot project has a fixed set of folders and a file that lists the starters. That file is the Maven build.

## Practice

1. `HiddenNew` builds the fee inside the gate. The fee's `price` method returns 50. What is printed, and why can `main` not pass 40?

:::answer
50 is printed. The gate calls new Fee() itself, and that Fee returns 50. main never gets a chance to pass a different fee, because the Gate constructor takes no arguments. The program compiles. The number is still wrong for a caller that wanted 40.
:::

2. `HandWire` builds `new Fee(40)` and passes it to `new Gate(fee)`. What does `charge()` print, and what fails to compile if you delete the fee argument?

:::answer
charge() prints 40, because the gate reads the fee it was given. If you delete the fee argument, new Gate(fee) no longer matches a constructor, and javac rejects the file. That compile error is the signal that a gate without a fee cannot run.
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
