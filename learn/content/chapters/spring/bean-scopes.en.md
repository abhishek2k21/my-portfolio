---
title: Bean scopes
slug: bean-scopes
section: spring
description: "Scope is how many times the framework builds a bean: a singleton is one instance per bean definition per ApplicationContext, a prototype is new on every ask."
tags: [scope, singleton, prototype]
template: concept
code: java
---

## Why it matters

Think of a notice board and printed slips. One board is shared by everyone who walks past. A slip is printed fresh for each person. Singleton is the board; prototype is the slip.

A fee rule should be a single shared object so two desks read the same price, whereas a ticket that hands out a new number on every ask needs a fresh object each time. By default, a singleton bean is one instance per bean definition per `ApplicationContext`. It is not one per program: two contexts, or two bean definitions of the same class, each get their own instance. Interviewers expect you to compare singleton versus prototype and prove the difference using a stable number. Where you'll see this in a real job: the fee is built once, while a ticket counter prints 1 then 2 because each request creates another instance.

## Definition

Scope controls how many instances—objects of a class—the context creates for a bean. Singleton is the default: one instance per bean definition per `ApplicationContext`, and the context keeps returning that instance. Prototype builds a brand-new object every time you ask for it. Incrementing a counter inside the constructor shows which one happened, using a number you chose rather than an unstable object address.

Tiny example: two `getBean` calls on a singleton print 1 and then 1, because the constructor ran only once.

## How it works

### The default is one

`Counter` has a `static int made` field, meaning it belongs to the class itself, with one copy for the class, and its constructor runs `made += 1`. When `SingleBoot` asks for the bean twice and prints `made()`, the output is 1 and 1 because the second `getBean` did not run the constructor—the context returned the instance it already held. That is the same sharing you saw in `SameBean`, now handled by the container without `put`.

Here, the static counter is just a teaching dial so the output stays deterministic across runs (a real fee does not need one). Leave `System.identityHashCode` out of your prints, because that number changes on every run and would break exact-output checks.

Any `@Component` without a scope annotation defaults to singleton. You only write `@Scope("singleton")` when you want the word visible on the class; leaving it off makes the default behavior obvious.

### Prototype builds again

`Ticket` is marked `@Component` and `@Scope("prototype")`, with the same counter in its constructor. When `ProtoBoot` asks twice, it prints 1 and then 2 because each `getBean` call runs the constructor—the context does not cache a prototype the way it caches a singleton. Note that the two sample programs do not share that static field because each is a separate run, starting `made` at 0.

Injecting a prototype into a singleton is a common trap: the singleton's constructor runs once, receives one prototype at startup, and holds onto it forever, so later calls never create a new ticket. The fix is to ask for a fresh ticket at the moment you need it:
```java
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@Component
@Scope("prototype")
class Ticket2 {
    static int made;
    Ticket2() { made += 1; }
    int made() { return made; }
}

@Service
class TicketDesk {
    private final ObjectProvider<Ticket2> tickets;

    TicketDesk(ObjectProvider<Ticket2> tickets) { this.tickets = tickets; }

    int issue() {
        return tickets.getObject().made(); // fresh ticket on every call: 1, then 2
    }
}
```

`ObjectProvider` is a handle you ask at the moment of need, so each `getObject()` builds a new prototype. `@Lookup` on a method is the other fix: Spring overrides the method to return a fresh bean each call. Prefer `ObjectProvider`; it is plain and easy to test.


Web apps also have request scope (one bean per HTTP request) and session scope (one per browser session), used later with controllers (after chapter 9). A singleton cannot hold a request bean directly, because the singleton lives longer than one request. The fix is a scoped proxy: `@Scope(value = "request", proxyMode = ScopedProxyMode.TARGET_CLASS)` injects a proxy into the singleton, and each call reaches the real bean of the current request. Here `web-application-type` is `none`, so no request exists and those scopes stay names for now.

| | singleton | prototype | request scope |
| --- | --- | --- | --- |
| What it is | One instance per bean definition per ApplicationContext | A new instance per ask | One instance per HTTP request |
| Syntax | the default, or `@Scope("singleton")` | `@Scope("prototype")` | You will learn this with controllers |
| When to use | A fee, a desk, a store | A ticket that must be new | A value that belongs to one call |
| Performance or memory | One object | An object per `getBean` | Tied to the request, then dropped |
| Common pitfall | Mutable fields shared by every caller | Expecting the context to hold it | Using it when no request exists |

Which one should you pick? Keep fees and desks as singletons, and reach for prototype only when each request genuinely needs its own constructor run—it costs a new object per ask, making it a correctness choice for cases where sharing would be wrong. Leave the static counter out of production code, since it is only the lesson's measuring tool.

The four quiet properties are identical to the context chapter and have nothing to do with scope; deleting them would still produce 1 and 1, just buried under a startup banner.

## Example

One construction, then a construction per ask. Guess the lines.

```java SingleBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class SingleBoot {
    public static void main(String[] args) {
        // two asks, one constructor
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(SingleBoot.class, args)) {
            System.out.println(ctx.getBean(Counter.class).made());
            System.out.println(ctx.getBean(Counter.class).made());
        }
    }
}

@Component
class Counter {
    static int made;

    Counter() {
        made += 1;
    }

    int made() {
        return made;
    }
}
```

**Expected output**

```output
1
1
```

```java ProtoBoot.java run
package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@SpringBootApplication
public class ProtoBoot {
    public static void main(String[] args) {
        // each getBean runs the constructor
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(ProtoBoot.class, args)) {
            System.out.println(ctx.getBean(Ticket.class).made());
            System.out.println(ctx.getBean(Ticket.class).made());
        }
    }
}

@Component
@Scope("prototype")
class Ticket {
    static int made;

    Ticket() {
        made += 1;
    }

    int made() {
        return made;
    }
}
```

**Expected output**

```output
1
2
```

`Counter` has no scope annotation, so the context builds it once while starting, and both prints read 1. `Ticket` is prototype, so the first `getBean` builds one and the second builds another. The static field moves from 1 to 2. Prototype is the scope for an object that must stay unshared. Singleton is the scope for a fee, because two desks read one rule.

Try it yourself. Two `getBean` calls on `Counter`. What are the lines, and why is the second 1?

:::answer
1 and 1. The constructor ran once, so made stayed at 1. The second getBean returned the same instance. Prototype is what prints 1 then 2, and Counter is a singleton.
:::

## Common mistakes

- Printing an identity hash to show one object. Use the counter. The hash changes every run.
- Assuming prototype is the default. The default is singleton.
- Injecting a prototype into a singleton and expecting a new one on every call. Use `ObjectProvider` and ask at the moment of need.
- Putting request scope on a program that set the web type to `none`.
- A static counter left in a real fee class. It was the lesson's number.
- Treating the two programs as one JVM. These samples are separate runs, so the counters start at 0 each time.

## Summary

- **Singleton.** One instance per bean definition per `ApplicationContext`. Not one per program. Two asks print 1 and 1.
- **Prototype.** `Ticket` prints 1 then 2. Each ask builds a new object.
- **The trap.** A prototype injected into a singleton is created once. `ObjectProvider.getObject()` asks fresh on every call; `@Lookup` is the other fix.
- **Proof.** A static counter is stable. An identity hash changes every run.
- **Web scopes.** Request and session scope need a real request (later, after chapter 9). A scoped proxy lets a singleton use them.

Next, config and profiles (chapter 7): prices move out of the class and into settings, and a profile picks which bean is built.

## Practice

1. A singleton `SeatCounter` bean exists in two separate `ApplicationContext` instances, started one after the other. Is it the same object in both? Why?

:::answer
No. Singleton means one instance per bean definition per ApplicationContext. Each context builds its own instance, so the two contexts hold two different objects.
:::

2. `TicketDesk` holds an `ObjectProvider<Ticket2>` and `issue()` calls `getObject().made()`. You call `issue()` three times. What numbers print, and what would direct constructor injection of `Ticket2` print instead?

:::answer
1, 2, then 3, because each getObject() builds a fresh prototype. Direct injection would print 1, 1, 1: the singleton desk received one ticket at startup and keeps reusing it.
:::

## Interview Q&A

:::qa
What is the default bean scope?
---
Say: "Singleton is the default: one instance per bean definition per ApplicationContext. It is not one per program; a second context gets its own instance."
:::

:::qa
When is prototype the right scope?
---
Say: "When every ask must be a new object, like a ticket with its own number. Each getBean or injection then runs the constructor again."
:::

:::qa
Why is injecting a prototype into a singleton a trap?
---
Say: "The singleton is built once, so it receives one prototype and keeps it. I inject an ObjectProvider instead and call getObject() when I need a fresh one."
:::

:::qa
What are request and session scope?
---
Say: "Request scope is one bean per HTTP request, and session scope is one per browser session. A singleton uses them through a scoped proxy."
:::

:::qa
How do you prove singleton versus prototype in code?
---
Say: "I count constructor runs with a static counter. Singleton prints 1 and 1; prototype prints 1 then 2. I never print an identity hash, because it changes every run."
:::
