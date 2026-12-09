---
title: Component, Service, and Repository
slug: stereotypes
section: spring
description: "A stereotype is an annotation that tells the framework the role of a class, and all three still build a bean."
tags: [component, service, repository]
template: concept
code: java
---

## Why it matters

`@Component` on every class hides which one is the rule, which one talks to students, and which one remembers cards. A desk that still calls `new` for the fee walks past the context you just started. An interviewer wants the three names, and constructor injection from the container. Where you'll see this in a real job: a desk service charges through the fee bean, and a store returns the student name Meera. Neither class calls `new`.

## Definition

An annotation is a marker on a class or a method. The framework reads it. A stereotype is an annotation that tells the framework what role a class has. `@Component`, `@Service`, and `@Repository` are the same request: build this class and keep it. A bean is one object the framework manages. The name is for the reader. `@Service` is the rule. `@Repository` is the store. `@Component` is the leftover when neither word fits. The context fills constructor parameters with other beans.

Tiny example: a `@Service` whose constructor takes a fee bean prints 40. `main` does not pass the fee. The context does.

## How it works

### Three stickers, one scan

The scan from `@SpringBootApplication` looks for all three annotations. A `@Service` is a `@Component` with a clearer name. A `@Repository` is too. Spring adds a little behavior to a repository later, for translating some data errors. Translating means turning one exception type into another. This chapter has no database. The reason to pick the word now is the layer. A layer is a part of the program: the rule, the store, or a helper. A reader who sees `@Service` on `DeskService` sees that the fee rule lives there. A reader who sees `@Repository` on `CardStore` sees that the name Meera comes from there. The store is still a method that returns a string. The real table comes with JPA. The name is already honest, because the class returns a stored value.

`LayerBoot` asks only for `DeskService`. It never calls `getBean` on the fee. `DeskService` declares `FeeBean` in its constructor and saves it in a `final` field. `final` means the field is set once. During `run`, the context sees that constructor. It builds `FeeBean` first, because of `@Component`. It then builds `DeskService` and passes the fee. That is `TwoDesks`, with `new` inside the container. `charge()` returns `fee.price()`, which is 40.

If you construct the fee inside `DeskService` with `new FeeBean()`, the context's fee is left unused. That is `HiddenNew` again, with an annotation on the class. The fix is the constructor you see in the program. Removing the parameter leaves the class compiling only when some other constructor exists. This class has one constructor. The context must supply the fee, or the start fails. Failure at start is a clear signal. The wiring is broken before the first caller sees a wrong price.

### The store is the same kind of bean

`StoreBoot` loads `CardStore`. The class is marked `@Repository`. `find()` prints Meera. Nothing injects the store into a service in this program. `main` still uses `getBean` because it is the edge, the same place as the last chapter. The store does not call `new`. It has no helpers yet. When a service needs the store, you add `CardStore` to the service constructor. You do not call `getBean` inside the service. That rule is the point of the three names. Each layer receives the next layer through a constructor.

Leave a fourth sticker unwritten for a single class. `@Component` covers a helper that is neither rule nor store, such as the fee. The fee is a number, and a number does not decide. Calling that number a `@Service` sends the reader to the wrong layer.

| | @Component | @Service | @Repository |
| --- | --- | --- | --- |
| What it is | A bean with no layer claim | The rule, the desk | The store, the cards |
| Syntax | `@Component class FeeBean` | `@Service class DeskService` | `@Repository class CardStore` |
| When to use | A helper like a fee | A charge, a decision | A lookup, later a database |
| Performance or memory | One instance by default | One instance by default | One instance by default |
| Common pitfall | Using it for every layer | Calling `new` for the fee inside it | Calling `getBean` inside it |

Which one should you pick? Name the layer. Pass the next layer through the constructor. Leave `getBean` in `main`. The context already showed it can build a fee and hand it over. Use that path.

## Example

The desk charges 40. The store returns Meera. Guess the lines.

```java LayerBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@SpringBootApplication
public class LayerBoot {
    public static void main(String[] args) {
        // the context passes the fee into the desk
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(LayerBoot.class, args)) {
            System.out.println(ctx.getBean(DeskService.class).charge());
        }
    }
}

@Service
class DeskService {
    private final FeeBean fee;

    DeskService(FeeBean fee) {
        this.fee = fee;
    }

    int charge() {
        return fee.price();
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

```java StoreBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Repository;

@SpringBootApplication
public class StoreBoot {
    public static void main(String[] args) {
        // a repository is still a bean the scan builds
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(StoreBoot.class, args)) {
            System.out.println(ctx.getBean(CardStore.class).find());
        }
    }
}

@Repository
class CardStore {
    String find() {
        return "Meera";
    }
}
```

**Expected output**

```output
Meera
```

`LayerBoot` never mentions `FeeBean` in `main`. The constructor of `DeskService` is the request. The print is 40 because that is the fee the context built and passed. `StoreBoot` finds `CardStore` by type and prints Meera. `@Repository` left the lookup as it was. It changed the name a reader sees. Both contexts close after the print. Logs stay off so the line is only the answer.

Try it yourself. In `LayerBoot`, who passes the fee into `DeskService`?

:::answer
The context does, during run, by calling the constructor. main only asks for DeskService and prints charge(). There is no new FeeBean() and no getBean(FeeBean.class) in main. Removing the constructor parameter and constructing the fee inside charge() would leave the context unused and bring the hidden new back.
:::

## Common mistakes

- Calling `new FeeBean()` inside the service after marking the fee `@Component`.
- Using `@Component` on the desk, the store, and the fee, so the layers look the same.
- Calling `getBean` inside `DeskService` in place of a constructor parameter.
- Expecting `@Repository` to open a database. This chapter has no database.
- Two services of one type, so the `getBean` in `main` cannot choose.
- A component outside `dev.learn.library`, where this scan does not look.

## Summary

- **Service.** `DeskService` takes `FeeBean` in its constructor. The print is 40.
- **Context.** `main` does not build the fee. `run` does, then fills the constructor.
- **Repository.** `CardStore.find()` prints Meera. The name is still a bean.
- **Component.** The fee stays `@Component` because it is neither rule nor store.
- **Edge.** `getBean` stays in `main`. Classes below that take constructors.

Next, a singleton is built once, and a prototype is built every time you ask.

## Practice

1. `LayerBoot` prints the desk's charge. What is the number, and which line in `main` mentions the fee?

:::answer
40. No line in main mentions the fee. getBean asks for DeskService only. The fee is a constructor parameter, and the context supplies the FeeBean it built from @Component. charge reads that fee.
:::

2. What does `StoreBoot` print, and why is `@Repository` the same kind of lookup?

:::answer
Meera. getBean(CardStore.class) is the same lookup as getBean(DeskService.class). @Repository asks for a bean and names the layer. It leaves getBean unchanged. A database behind the store is a later chapter. This store returns a fixed name.
:::

## Interview Q&A

:::qa
Do @Service and @Repository differ from @Component?
---
They are all picked up by the same component scan, and they all become one bean by default. A stereotype is an annotation that tells the framework what role a class has. DeskService is a @Service because it decides the charge. CardStore is a @Repository because it returns a stored name. FeeBean stays a @Component because a number is neither a decision nor a store. Later, a repository also gets translation of some persistence exceptions. This chapter has no database, so the name is the lesson.
:::

:::qa
Why is the fee a constructor argument?
---
So DeskService cannot be built without it, and so the fee is the one the context created. new FeeBean() inside charge() would leave that bean unused and build a second fee. That is the HiddenNew bug with an annotation on the class. The program prints 40 because price() on the injected bean returns 40. main does not pass it. The container reads the constructor and calls it.
:::

:::qa
Where should getBean appear?
---
At the edge, in main, for these short programs. DeskService does not call getBean. It names FeeBean in the constructor. If the service called the context, every class would know about the box, and tests would need a context just to pass a fee. Constructor injection lets a test call new DeskService(new FeeBean()) with no Boot at all. You will write that test later. The shape is already the one TwoDesks used.
:::

:::qa
What does the scan actually find?
---
Classes in dev.learn.library, the package of the @SpringBootApplication class, that carry one of the three annotations. FeeBean, DeskService, and CardStore qualify. A class in another package does not, unless you extend the scan, which this chapter does not. The two programs are separate processes, so the store is outside LayerBoot and the desk is outside StoreBoot.
:::

:::qa
Why not one annotation for everything?
---
The container would still run. The reader would miss the layer. A library of fifty @Component classes hides the desk and the store. The three names are a map. Pick the plain accurate one. Leave a custom annotation unwritten for a single fee. @Component is already that leftover name, and FeeBean uses it.
:::
