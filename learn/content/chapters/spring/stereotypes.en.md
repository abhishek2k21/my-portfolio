---
title: Component, Service, and Repository
slug: stereotypes
section: spring
description: "A stereotype is an annotation that tells the framework the role of a class: @Component, @Service, @Repository, and @Controller all build a bean."
tags: [component, service, repository]
template: concept
code: java
---

## Why it matters

Think of name badges in a school. The cook, the accountant, and the guard all enter through the same gate, but the badge says who does what. Stereotypes are those badges for classes.

Putting `@Component` on every class hides which class holds the business rule, which one talks to students, and which one stores cards—and a desk that still calls `new` for the fee bypasses the context you just started. Interviewers ask for the four stereotype names and how constructor injection works from the container. Where you'll see this in a real job: a desk service charges through the fee bean, and a store returns the student name Meera, without either class calling `new`.

## Definition

An annotation is a marker on a class or method that the framework reads. A stereotype is an annotation that tells the framework what role a class plays: `@Component`, `@Service`, `@Repository`, and `@Controller` all ask the container to build and manage one bean, while giving the reader a clear layer name—`@Service` for business rules, `@Repository` for data storage, `@Controller` for the web layer, and `@Component` for general helpers. The context then fills constructor parameters with those other beans automatically.

Tiny example: a `@Service` whose constructor takes a fee bean prints 40—`main` does not pass the fee, because the context supplies it.

## How it works

### Four badges, one scan

The component scan started by `@SpringBootApplication` looks in the main package and its subpackages for these annotations, so `@Service` and `@Repository` are `@Component` with clearer names, and `@Repository` also gets exception translation, explained below. Choosing the right word clarifies the layer—the part of the program responsible for a rule, a store, or a helper. A reader who sees `@Service` on `DeskService` knows the fee rule lives there, and someone who sees `@Repository` on `CardStore` knows the name Meera comes from storage, even though the store here is just a method returning a string before JPA tables arrive later.

`LayerBoot` asks the context only for `DeskService` and never calls `getBean` on the fee. `DeskService` declares `FeeBean` in its constructor and saves it in a `final` field (set once). During `run`, the context sees that constructor, builds `FeeBean` first because of `@Component`, and then builds `DeskService` by passing the fee in—just like `TwoDesks`, except the container calls `new`, and `charge()` returns `fee.price()` (40).

If you instead construct the fee inside `DeskService` with `new FeeBean()`, the context's fee bean sits unused, bringing back `HiddenNew` even with an annotation on the class. The fix is the constructor shown in the program: with only that constructor present, the context must supply the fee or startup fails immediately, which is a much clearer signal than silently serving the wrong price to the first caller.

### The store is the same kind of bean

`StoreBoot` loads `CardStore`, marked `@Repository`, where `find()` prints Meera. Nothing injects the store into a service in this short program, so `main` still uses `getBean` at the edge just like the last chapter. The store does not call `new` and has no helpers yet; once a service needs the store, you add `CardStore` to the service constructor rather than calling `getBean` inside the service, which is the whole point of layered constructor injection.

Do not invent a fourth stereotype for a plain helper. `@Component` covers any helper that is neither a business rule nor a store, such as `FeeBean`—a fee just holds a number rather than making a decision, so calling it `@Service` would point the reader to the wrong layer.


### The fourth badge: @Controller

The web layer has its own badge. `@Controller` marks a class that handles web requests in Spring MVC (later, after chapter 9). `@RestController` is `@Controller` plus `@ResponseBody`, for APIs that return data directly (later, after chapter 8). Like the other three, both are picked up by the same scan and become beans.

`@Service` adds no extra behaviour by itself: it does not start a transaction or a cache. It is a clear name for the rule layer. `@Repository` is the one with real extra behaviour: exception translation. When a database error escapes a `@Repository` bean, Spring translates the low-level persistence exception into its own `DataAccessException` family, so your service catches one Spring type instead of Hibernate or JPA types (database work comes later, after chapter 19).

```java
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;

@Repository
class CardStore2 {
    String find() { return "Meera"; } // later: a real database query
}

@Service
class CardService {
    private final CardStore2 store;

    CardService(CardStore2 store) { this.store = store; }

    String name() {
        try {
            return store.find();
        } catch (DataAccessException e) {
            return "store unavailable"; // one Spring exception type to catch
        }
    }
}
```

| | @Component | @Service | @Repository | @Controller |
| --- | --- | --- | --- | --- |
| What it is | A bean with no layer claim | The rule, the desk | The store, the cards | The web layer |
| Syntax | `@Component class FeeBean` | `@Service class DeskService` | `@Repository class CardStore` | `@Controller class DeskPage` |
| When to use | A helper like a fee | A charge, a decision | A lookup, later a database | A web request, later (chapter 9) |
| Performance or memory | One instance by default | One instance by default | One instance by default | One instance by default |
| Common pitfall | Using it for every layer | Calling `new` for the fee inside it | Calling `getBean` inside it | Putting business rules in it |

Which one should you pick? Name the layer honestly, pass the next layer through the constructor, and leave `getBean` in `main`. The context already showed it can build a fee and hand it over, so rely on that path.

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
- Expecting `@Service` to start a transaction by itself, or `@Repository` to open a database. Neither does.
- Two services of one type, so the `getBean` in `main` cannot choose.
- A component outside the `dev.learn.library` package tree. Subpackages are scanned; a sibling package is not.

## Summary

- **Badges.** `@Component` is the general badge. `@Service` is rules, `@Repository` is storage, `@Controller` is the web layer.
- **Same scan.** All four are found in the main package and subpackages, and all become beans, one instance by default.
- **Service.** `DeskService` takes `FeeBean` in its constructor. The print is 40. `@Service` adds no transaction by itself.
- **Repository.** `CardStore.find()` prints Meera. `@Repository` also translates database exceptions into `DataAccessException`.
- **Edge.** `getBean` stays in `main`. Classes below that take constructors.

Next, bean scopes (chapter 6): a singleton is built once per context, and a prototype is built every time you ask.

## Practice

1. Pick a badge for each class: `InvoiceRules` decides a discount, `MemberStore` reads members from a database, `HomePage` handles a web page request, and `ClockHelper` only formats the time.

:::answer
InvoiceRules is @Service, MemberStore is @Repository, HomePage is @Controller, and ClockHelper is @Component. All four are scanned the same way and become beans; the badge names the layer.
:::

2. A database query inside a `@Repository` bean fails with a Hibernate exception. What exception type does the calling service catch, and why?

:::answer
It catches Spring's DataAccessException family. @Repository gives exception translation: Spring converts the low-level persistence exception into its own type, so the service does not depend on Hibernate types.
:::

## Interview Q&A

:::qa
Do @Service and @Repository differ from @Component?
---
Say: "All are found by the same scan and become beans. @Service names the rule layer, @Repository names storage and adds exception translation, and @Component is the general badge."
:::

:::qa
What is @Controller, and how is @RestController different?
---
Say: "@Controller handles web requests in Spring MVC. @RestController is @Controller plus @ResponseBody, so return values go straight into the response body."
:::

:::qa
Does @Service start a transaction?
---
Say: "No. @Service is only a clear name for the rule layer. A transaction needs @Transactional, which we cover later."
:::

:::qa
What does exception translation in @Repository do?
---
Say: "It converts low-level database exceptions into Spring's DataAccessException family. My service then catches one Spring type, not Hibernate or JPA types."
:::

:::qa
What does the component scan find?
---
Say: "Classes with a stereotype annotation in the main package and its subpackages. A class in a sibling package is not scanned."
:::
