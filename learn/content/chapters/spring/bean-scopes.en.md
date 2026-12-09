---
title: Bean scopes
slug: bean-scopes
section: spring
description: A singleton bean is constructed once. A prototype bean is constructed every time getBean asks. A counter makes that visible without an identity hash.
tags: [scope, singleton, prototype]
template: concept
code: java
---

## Why it matters

A fee rule must be one object. A ticket that numbers each visitor must be a new object every time someone asks. The default in the context is one object. Interviewers want singleton versus prototype, and they want proof that is not an address that changes every run. Where you'll see this in a real job: the mess fee is built once, and a visitor ticket counts 1 then 2 because each ask builds another.

## Definition

Scope is how many instances the context makes. Singleton, the default, builds one. Prototype builds one each time you ask. A constructor that increments a counter shows which happened. The counter is a number you chose. It is not the object's address.

Think of a bell at the desk versus a paper token. There is one bell. Every student who asks hears that bell. A token is torn off the roll each time. The bell is the singleton. The token is the prototype.

Tiny example: two `getBean` calls on a singleton print 1 and then 1. The constructor ran once.

## How it works

### The default is one

`Counter` has a `static int made`. The constructor does `made += 1`. `made()` returns that number. `SingleBoot` asks for the bean twice and prints `made()` each time. The lines are 1 and 1. The second ask did not run the constructor. The context returned the instance it already had. That is the sharing from `SameBean`, now done by the container without a `put`.

Static state is a teaching dial here. A real fee does not need a static counter. The counter exists so the print is stable. Do not print `System.identityHashCode`. That number changes every run, and the site would reject the chapter.

`@Component` without a scope annotation is singleton. You do not write `@Scope("singleton")` unless you want the word visible. The program leaves it off so the default is what you see.

### Prototype builds again

`Ticket` is `@Component` and `@Scope("prototype")`. The same counter lives in the constructor. `ProtoBoot` asks twice. The lines are 1 and then 2. Each `getBean` ran the constructor. The context does not store a prototype the way it stores a singleton. The next ask is a new object, and the static counter moves.

A prototype injected into a singleton is a trap this chapter names and does not code. The singleton's constructor runs once, so it would receive one prototype and keep it. Asking the singleton later would not build a new ticket. The fix is to ask the context at the moment you need a ticket, which is an advanced hook. You will not need it for a fee. A fee is a singleton. A ticket that must be new every time is the rare case, and it stays at the edge where `getBean` is called.

Request scope and session scope exist for web apps. They mean one bean per HTTP request or per browser session. This chapter does not serve HTTP, so those scopes are names only. You will learn the request in the controller chapter. Do not put `@Scope("request")` on a bean in a program whose web type is `none`. There is no request, and the start fails.

| | singleton | prototype | request scope |
| --- | --- | --- | --- |
| What it is | One instance for the process | A new instance per ask | One instance per HTTP request |
| Syntax | the default, or `@Scope("singleton")` | `@Scope("prototype")` | You will learn this with controllers |
| When to use | A fee, a desk, a store | A ticket that must be new | A value that belongs to one call |
| Performance or memory | One object | An object per `getBean` | Tied to the request, then dropped |
| Common pitfall | Mutable fields shared by every caller | Expecting the context to hold it | Using it when no request exists |

Which one should you pick? Leave the fee and the desk as singletons. Reach for prototype only when each ask must run the constructor. Do not use a static counter in production code to imitate scope. The counter is the lesson's measuring tape.

The quiet properties are the same as the context chapter. They are not the scope. Delete them and the numbers would still be 1 and 1, buried under a banner. Keep them so the output is only the counter.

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

`Counter` has no scope annotation, so the context builds it once while starting, and both prints read 1. `Ticket` is prototype, so the first `getBean` builds one and the second builds another. The static field moves from 1 to 2. The two programs do not share that field. Each is its own process. A prototype is not "more correct." It is the scope for an object that must not be shared.

Try it yourself. Two `getBean` calls on `Counter`. What are the lines, and why is the second not 2?

:::answer
1 and 1. The constructor ran once, so made stayed at 1. The second getBean returned the same instance. Prototype is what would print 1 then 2, and Counter is not prototype.
:::

## Common mistakes

- Printing an identity hash to show one object. Use the counter. The hash changes every run.
- Assuming prototype is the default. The default is singleton.
- Injecting a prototype into a singleton and expecting a new one on every method call. The constructor of the singleton ran once.
- Putting request scope on a program that set the web type to `none`.
- A static counter left in a real fee class. It was a measuring tape.
- Two programs in one JVM. These samples are separate runs, so the counters start at 0 each time.

## Summary

- **Default.** `Counter` is a singleton. Two asks print 1 and 1.
- **Once.** The constructor ran a single time. The context kept the instance.
- **Prototype.** `Ticket` prints 1 then 2. Each ask builds.
- **Proof.** A static counter is stable. An identity hash is not.
- **Web scopes.** Request and session wait until a real request exists.

Next, prices move out of the class and into a properties file, and a profile picks which file.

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
The default is singleton. SingleBoot asks for Counter twice and prints 1 then 1. The constructor increments a static counter, and it runs once. The context returns the stored instance on the second getBean. You do not need @Scope("singleton") to get that. You need the annotation only when you want the word on the class. Do not prove it with an identity hash. That value changes every run.
:::

:::qa
When is prototype the right scope?
---
When each ask must be a new object. ProtoBoot prints 1 then 2 because each getBean constructs a Ticket. A fee rule is the wrong place for it. Two desks would stop sharing the rule. A ticket torn off a roll is the right picture. Prototype also costs an object per ask, so it is not a performance trick. It is a correctness choice.
:::

:::qa
Why is injecting a prototype into a singleton a trap?
---
The singleton is constructed once. Its constructor receives one prototype at that moment and keeps the field. Later calls on the singleton reuse that one object. They do not ask the context again. The fix is to ask for a new ticket at the moment you need it, at the edge. This chapter does not code that hook. It names the trap so you do not "fix" a shared fee by making it prototype.
:::

:::qa
What about request and session scope?
---
Request scope is one bean per HTTP request. Session scope is one per browser session. They need a web request. These programs set the web application type to none, so a request scope would fail at startup. The controller chapter is where a request exists. Until then, singleton and prototype are the two scopes you can run and read.
:::

:::qa
Why a static counter instead of a field on the bean?
---
A field on the bean is per instance. After two prototype constructions you would need both objects in hand to see two numbers, and the print would be easy to get backwards. The static field counts constructions in the process. SingleBoot shows it stuck at 1. ProtoBoot shows it move to 2. It is a lesson instrument. A production fee does not count its own birth in a static field.
:::
