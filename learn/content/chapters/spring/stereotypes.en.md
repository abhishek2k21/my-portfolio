---
title: Component, Service, and Repository
slug: stereotypes
section: spring
description: "@Component, @Service, and @Repository all ask the context to build a bean. The name tells you the layer. The desk takes the fee in its constructor."
tags: [component, service, repository]
template: concept
code: java
---

## Why it matters

`@Component` on every class hides which one is the rule, which one talks to students, and which one remembers cards. A desk that still calls `new` for the fee ignores the context you just started. Interviewers want the three names and constructor injection from the container. Where you'll see this in a real job: a desk service that charges the fee bean, and a store that returns the student name Meera, without either class calling `new`.

## Definition

`@Component`, `@Service`, and `@Repository` are the same request: build this class and keep it. The name is for the reader. `@Service` is the rule. `@Repository` is the store. `@Component` is the leftover when neither word fits. The context fills constructor parameters with other beans.

Think of three windows at the library. One window decides the fee. One window holds the cards. One window is a bell that does not fit either sign. The signs are different. The building that staffs them is the same.

Tiny example: a `@Service` whose constructor takes a fee bean prints 40. `main` does not pass the fee. The context does.

## How it works

### Three stickers, one scan

The scan from `@SpringBootApplication` looks for all three. A `@Service` is a `@Component` with a clearer name. A `@Repository` is too. Spring adds a little behavior to a repository later, for translating some data errors, and this chapter does not use a database. The reason to pick the word now is the layer. A reader who sees `@Service` on `DeskService` knows the fee rule lives there. A reader who sees `@Repository` on `CardStore` knows the name Meera is stored there, even though the store is a method that returns a string. The real table comes with JPA. The sticker is already honest.

`LayerBoot` asks only for `DeskService`. It never calls `getBean` on the fee. `DeskService` declares `FeeBean` in its constructor and saves it in a `final` field. During `run`, the context sees that constructor, builds `FeeBean` first because of its `@Component`, then builds `DeskService` and passes the fee. That is `TwoDesks` with the `new` moved into the container. `charge()` returns `fee.price()`, which is 40.

If you construct the fee inside `DeskService` with `new FeeBean()`, the context's fee is ignored. That is `HiddenNew` again, wearing an annotation. The fix is the constructor you see in the program. Forgetting the parameter means the class still compiles only if some other constructor exists. This class has one constructor, so the context must supply the fee or the start fails. Failure at start is better than a wrong price on the first student.

### The store is the same kind of bean

`StoreBoot` loads `CardStore`, marked `@Repository`, and prints `find()`, which is Meera. Nothing injects the store into a service in this program. `main` still uses `getBean` because it is the edge, the same place as the last chapter. The store does not call `new`. It has no helpers yet. When a service needs the store, you add `CardStore` to the service constructor. You do not call `getBean` inside the service. That rule is the whole point of the three names: each layer receives the next one.

Do not invent a fourth sticker for a single class. `@Component` covers a helper that is neither rule nor store, such as the fee. The fee is not a service. It does not decide. It answers a number.

| | @Component | @Service | @Repository |
| --- | --- | --- | --- |
| What it is | A bean with no layer claim | The rule, the desk | The store, the cards |
| Syntax | `@Component class FeeBean` | `@Service class DeskService` | `@Repository class CardStore` |
| When to use | A helper like a fee | A charge, a decision | A lookup, later a database |
| Performance or memory | One instance by default | One instance by default | One instance by default |
| Common pitfall | Using it for every layer | Calling `new` for the fee inside it | Calling `getBean` inside it |

Which one should you pick? Name the layer. Pass the next layer through the constructor. Leave `getBean` in `main`. The context already proved it can build a fee and hand it over. Use that.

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

`LayerBoot` never mentions `FeeBean` in `main`. The constructor of `DeskService` is the request. The print is 40 because that is the fee the context built and passed. `StoreBoot` finds `CardStore` by type and prints Meera. `@Repository` did not change the lookup. It changed the name a reader sees. Both contexts are closed after the print. Logs stay off so the line is only the answer.

Try it yourself. In `LayerBoot`, who passes the fee into `DeskService`?

:::answer
The context does, during run, by calling the constructor. main only asks for DeskService and prints charge(). There is no new FeeBean() and no getBean(FeeBean.class) in main. Removing the constructor parameter and constructing the fee inside charge() would ignore the context and bring back the hidden new.
:::

## Common mistakes

- Calling `new FeeBean()` inside the service after marking the fee `@Component`.
- Using `@Component` on the desk, the store, and the fee, so the layers look the same.
- Calling `getBean` inside `DeskService` instead of taking the fee in the constructor.
- Expecting `@Repository` to open a database. This chapter has no database.
- Two services of one type, so the `getBean` in `main` cannot choose.
- A component outside `dev.learn.library`, where this scan does not look.

## Summary

- **Service.** `DeskService` takes `FeeBean` in its constructor. The print is 40.
- **Context.** `main` does not build the fee. `run` does, then fills the constructor.
- **Repository.** `CardStore.find()` prints Meera. The sticker is still a bean.
- **Component.** The fee stays `@Component` because it is neither rule nor store.
- **Edge.** `getBean` stays in `main`. Classes below that take constructors.

Next, a singleton is built once, and a prototype is built every time you ask.

## Practice

1. `LayerBoot` prints the desk's charge. What is the number, and which line in `main` mentions the fee?

:::answer
40. No line in main mentions the fee. getBean asks for DeskService only. The fee is a constructor parameter, and the context supplies the FeeBean it built from @Component. charge reads that fee.
:::

2. What does `StoreBoot` print, and why is `@Repository` not a different kind of lookup?

:::answer
Meera. getBean(CardStore.class) is the same lookup as getBean(DeskService.class). @Repository asks for a bean and names the layer. It does not change getBean. A database behind the store is a later chapter. This store returns a fixed name.
:::

## Interview Q&A

:::qa
Do @Service and @Repository differ from @Component?
---
They are all picked up by the same component scan, and they all become one bean by default. The difference is the name you give the layer. DeskService is a @Service because it decides the charge. CardStore is a @Repository because it returns a stored name. FeeBean stays a @Component because a number is neither decision nor store. Later, a repository also gets translation of some persistence exceptions. This chapter has no database, so the sticker is the lesson.
:::

:::qa
Why is the fee a constructor argument?
---
So DeskService cannot be built without it, and so the fee is the one the context created. new FeeBean() inside charge() would ignore that bean and hardcode a second fee, which is the HiddenNew bug with an annotation on the class. The program prints 40 only because price() on the injected bean returns 40. main does not pass it. The container reads the constructor and does.
:::

:::qa
Where should getBean appear?
---
At the edge, in main, for these short programs. DeskService does not call getBean. It names FeeBean in the constructor. If the service called the context, every class would know about the box, and tests would need a context just to pass a fee. Constructor injection lets a test call new DeskService(new FeeBean()) with no Boot at all. You will write that test later. The shape is already the one TwoDesks used.
:::

:::qa
What does the scan actually find?
---
Classes in dev.learn.library, the package of the @SpringBootApplication class, that carry one of the three annotations. FeeBean, DeskService, and CardStore qualify. A class in another package does not, unless you extend the scan, which this chapter does not. The two programs are separate processes, so the store is not inside LayerBoot and the desk is not inside StoreBoot.
:::

:::qa
Why not one annotation for everything?
---
The container would still work. The reader would not. A library of fifty @Component classes hides the desk and the store. The three names are a map. Pick the dullest accurate one. Do not create a custom annotation for a single fee. @Component is already that leftover, and FeeBean uses it.
:::
