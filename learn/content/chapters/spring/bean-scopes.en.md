---
title: Bean scopes
slug: bean-scopes
section: spring
description: "Scope is how many times the framework builds a bean: a singleton once, a prototype on every getBean."
tags: [scope, singleton, prototype]
template: concept
code: java
---

## Why it matters

A fee rule should be a single shared object so two desks read the same price, whereas a ticket that hands out a new number on every ask needs a fresh object each time. By default, the Spring context creates one object per bean. Interviewers expect you to compare singleton versus prototype and prove the difference using a stable number. Where you'll see this in a real job: the fee is built once, while a ticket counter prints 1 then 2 because each request creates another instance.

## Definition

Scope controls how many instances—objects of a class—the context creates for a bean. Singleton is the default: the context builds one object and keeps returning it. Prototype builds a brand-new object every time you ask for it. Incrementing a counter inside the constructor shows which one happened, using a number you chose rather than an unstable object address.

Tiny example: two `getBean` calls on a singleton print 1 and then 1, because the constructor ran only once.

## How it works

### The default is one

`Counter` has a `static int made` field, meaning it belongs to the class with one copy shared across the process, and its constructor runs `made += 1`. When `SingleBoot` asks for the bean twice and prints `made()`, the output is 1 and 1 because the second `getBean` did not run the constructor—the context returned the instance it already held. That is the same sharing you saw in `SameBean`, now handled by the container without `put`.

Here, the static counter is just a teaching dial so the output stays deterministic across runs (a real fee does not need one). Leave `System.identityHashCode` out of your prints, because that number changes on every run and would break exact-output checks.

Any `@Component` without a scope annotation defaults to singleton. You only write `@Scope("singleton")` when you want the word visible on the class; leaving it off makes the default behavior obvious.

### Prototype builds again

`Ticket` is marked `@Component` and `@Scope("prototype")`, with the same counter in its constructor. When `ProtoBoot` asks twice, it prints 1 and then 2 because each `getBean` call runs the constructor—the context does not cache a prototype the way it caches a singleton. Note that the two sample programs do not share that static field because each runs in its own JVM process, starting `made` at 0.

Injecting a prototype into a singleton is a common trap (named here, not coded): the singleton's constructor runs once, receives one prototype at startup, and holds onto it forever, so later calls on the singleton never create a new ticket. The fix is to request a fresh ticket at the moment you need it, which is an advanced hook a fee does not need—fees belong in singletons, while tickets that must be new every time stay at the edge where `getBean` is called.

Web apps also have request scope (one bean per HTTP request) and session scope (one per browser session). Because this chapter sets `web-application-type` to `none` and does not serve HTTP, those scopes are names only until the controller chapter—putting `@Scope("request")` on a bean here would fail at startup since no request exists.

| | singleton | prototype | request scope |
| --- | --- | --- | --- |
| What it is | One instance for the process | A new instance per ask | One instance per HTTP request |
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
- Injecting a prototype into a singleton and expecting a new one on every method call. The constructor of the singleton ran once.
- Putting request scope on a program that set the web type to `none`.
- A static counter left in a real fee class. It was the lesson's number.
- Treating the two programs as one JVM. These samples are separate runs, so the counters start at 0 each time.

## Summary

- **Default.** `Counter` is a singleton. Two asks print 1 and 1.
- **Once.** The constructor ran a single time. The context kept the instance.
- **Prototype.** `Ticket` prints 1 then 2. Each ask builds.
- **Proof.** A static counter is stable. An identity hash changes every run.
- **Web scopes.** Request and session wait until a real request exists.

Next, prices move out of the class and into settings, and a profile picks which bean is built.

## Practice

1. `SingleBoot` calls `getBean` twice on `Counter`. What is printed?

:::answer
1, then 1. No @Scope means singleton. The constructor increments made once, during startup. The second getBean does not construct. Both calls read the same static value, 1.
:::

2. `ProtoBoot` does the same two calls on `Ticket`. What is printed, and what annotation changed it?

:::answer
1, then 2. @Scope("prototype") on Ticket makes each getBean run the constructor. The static counter moves. Without that annotation the lines would be 1 and 1, as in SingleBoot. The quiet properties do not affect the count.
:::

## Interview Q&A

:::qa
What is the default scope, and how do you see it?
---
The default is singleton. SingleBoot asks for Counter twice and prints 1 then 1. The constructor increments a static counter, and it runs once. The context returns the stored instance on the second getBean. You do not need @Scope("singleton") to get that. You need the annotation only when you want the word on the class. Leave the identity hash out of the proof. That value changes every run.
:::

:::qa
When is prototype the right scope?
---
When each ask must be a new object. ProtoBoot prints 1 then 2 because each getBean constructs a Ticket. A fee rule is the wrong place for it. Two desks would stop sharing the rule. Prototype also spends an object per ask, so it is a correctness choice for the case where sharing would be wrong.
:::

:::qa
Why is injecting a prototype into a singleton a trap?
---
The singleton is constructed once. Its constructor receives one prototype at that moment and keeps the field. Later calls on the singleton reuse that one object. They do not ask the context again. The fix is to ask for a new ticket at the moment you need it, at the edge. This chapter does not code that hook. It names the trap so you keep a shared fee as a singleton.
:::

:::qa
What about request and session scope?
---
Request scope is one bean per HTTP request. Session scope is one per browser session. They need a web request. These programs set the web application type to none, so a request scope would fail at startup. The controller chapter is where a request exists. Until then, singleton and prototype are the two scopes you can run and read.
:::

:::qa
Why a static counter instead of a field on the bean?
---
A field on the bean is per instance. After two prototype constructions you would need both objects in hand to see two numbers, and the print would be easy to read backwards. The static field counts constructions in the process. SingleBoot shows it stuck at 1. ProtoBoot shows it move to 2. It is a lesson instrument. A production fee does not count its own birth in a static field.
:::
