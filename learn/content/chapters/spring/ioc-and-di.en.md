---
title: Inversion of control and dependency injection
slug: ioc-and-di
section: spring
description: "Dependency injection hands a class the object it needs, and inversion of control means the framework creates that object and passes it in."
tags: [ioc, di, constructor]
template: concept
code: java
---

## Why it matters

Think of a manager who keeps one price list. Every desk asks the manager, so every desk charges the same. Nobody makes a private copy of the list.

Passing a fee into a gate is dependency injection, and you can already do that by hand. The missing piece is who holds onto the fee: when every desk calls `new`, you end up with two separate objects, whereas when one box stores the fee and hands out the same object, both desks charge 40. Interviewers expect you to keep those two terms—injection and inversion—separate. Where you'll see this in a real job: two desks share a single fee rule, so changing the price to 40 happens in one place.

## Definition

Dependency injection means a class receives the object it needs instead of building it itself. Inversion of control means that instead of you constructing objects, the framework creates them, stores them in a box, and hands them over—and your class does not decide when it runs, because something outside calls it with the helpers it was given.

Tiny example: one `Fee(40)` placed into a box and read back prints 40, and a second read returns the exact same object so `==` is true.

## How it works

### Injection is the parameter

`Gate` in the first chapter took a `Fee` in its constructor, which is injection. The dependency is `Fee`—the object the gate needs in order to work—and the injection point is the constructor, where that object enters. While a setter can also inject a helper, a setter can easily be forgotten, allowing someone to call `charge()` before `setFee()` when the gate has nothing to read. A constructor cannot be skipped because the object does not exist until the fee exists, so put required helpers in the constructor and save setters for helpers that genuinely change later (a fee for one term does not change mid-request).

`TwoDesks` builds one fee and passes it to two gates, so both print 40. There is only one `new Fee` call and no second copy. That is the sharing you want: copying the number 40 into two separate classes creates a second copy, and the next edit will miss one of them and leave the two desks showing different prices.

### The box is the inversion

`TinyBox` uses a few lines to store objects by name: `put` saves the fee under `"fee"`, and `get` returns it without the gate ever calling `new`. Because the box does not know what a fee is and holds `Object`, the caller has to cast—telling the compiler that the returned object is a `Fee`. That cast is the clumsy part that Spring removes, and this chapter keeps it visible so you can see the box without a framework.

`SameBean` fetches the fee twice, and `first == second` evaluates to `true` because the box did not copy the object; both variables point to the same fee that `main` stored. A container's default works the same way—one instance shared across many callers—which a later chapter will name the singleton scope (alongside the scope where each request builds a new object). Leave identity hashes out of your output since they change every run, whereas `==` on two references gives a stable `true` or `false`.

Inversion describes the direction of the call: your code does not reach out and build the world, because something outside starts, stores, and hands over the pieces. In a web app, that outside caller is the incoming request—you do not call your controller, the server calls it, and the controller already holds the desk it was given. `TinyBox` is the storage half of that idea, kept small enough to read on one screen.

| | constructor injection | setter injection | a storage box |
| --- | --- | --- | --- |
| What it is | The helper is a constructor argument | The helper arrives through a method | A name maps to one object |
| Syntax | `new Gate(fee)` | `gate.setFee(fee)` then `charge()` | `box.put("fee", fee)` then `box.get("fee")` |
| When to use | The helper is required | The helper can change, which is rare | Many callers need the same helper |
| Performance or memory | One field, set once | A window where the field is still empty | One object, many `get` calls |
| Common pitfall | A long parameter list you should split | Calling the work before the setter | Casting `Object` and getting the name wrong |

Which one should you pick? Required helpers go in the constructor, and a box (and later the container) is how those constructors get called from one central place. A setter is the wrong place to hide a required fee, because the first call crashes on an empty field when the fee has not arrived yet.

Spring's container is this box combined with the ability to read and call constructors itself. While `TinyBox` still needs `main` to `put` the fee, the next chapter's context builds the fee automatically because a marker on the class asks it to. That marker belongs to the next chapter; here, focus on the direction of control.

### Field, constructor, and @Autowired

Think of a waiter. Constructor injection is the order slip: everything the kitchen needs is written before cooking starts. Field injection is a note stuck on the fridge later: easy to miss, and the cook may start without it.

```java
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
class DeskService {
    private final Fee fee; // final: set once, never null after construction

    DeskService(Fee fee) { // one constructor: Spring injects, no @Autowired needed
        this.fee = fee;
    }
}

@Service
class LazyDesk {
    @Autowired
    private Fee fee; // field injection: not final, hidden, hard to test by hand
}
```

Use constructor injection. The field can be `final`, a missing helper fails at startup, and a test can call `new DeskService(new Fee(40))` with no Spring. Field injection hides the dependency and needs reflection or a context in tests. `@Autowired` marks the injection point Spring must fill; with one constructor, Spring already knows, so you can leave it off. With many constructors, put `@Autowired` on the one Spring should use.

### Two beans of one type: @Primary and @Qualifier

If two `Fee` beans exist, Spring cannot guess. `@Primary` marks the default winner. `@Qualifier` names the exact bean at one injection point, and it beats `@Primary`.

```java
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

@Configuration
class FeeConfig {
    @Bean
    @Primary
    Fee messFee() { return new Fee(40); }

    @Bean
    Fee labFee() { return new Fee(50); }
}

@Service
class LabDesk {
    private final Fee fee;

    LabDesk(@Qualifier("labFee") Fee fee) { this.fee = fee; } // gets 50, not 40
}
```

A desk with no qualifier gets the `@Primary` mess fee, 40. `LabDesk` asks by name, so it gets 50.

### Circular dependencies

If `A` needs `B` in its constructor and `B` needs `A`, neither can be built first. In Spring Boot, a setter or field injection circle also fails at startup: since Boot 2.6 the default is `spring.main.allow-circular-references=false`, so you get a `BeanCurrentlyInCreationException`. That failure is good: it shows a design problem early. The real fix is redesign: move the shared work into a third class that both can use, or let one side call the other through an event. If you must break the circle, one side can take an `ObjectProvider<B>` and call `getObject()` only when the work is really needed—the other bean is not asked for at creation time. `@Lazy` on one injection point can defer creation with a proxy, but it hides the design and the real failure can surface on the first call, so it is the second option, not the first. `spring.main.allow-circular-references=true` is a legacy escape hatch, not recommended: do not switch it on to hide a circle.

```java
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.stereotype.Service;

@Service
class A {
    private final ObjectProvider<B> bProvider;

    A(ObjectProvider<B> bProvider) { this.bProvider = bProvider; }

    void work() {
        B b = bProvider.getObject(); // B is fetched when needed, not at creation
    }
}
```

### Bean lifecycle callbacks

A bean has a life: Spring creates it, injects helpers, then your callback runs. `@PostConstruct` runs after injection, so it is the place for startup checks. `@PreDestroy` runs before the context closes, for cleanup. `InitializingBean.afterPropertiesSet()` is the older interface form of the same idea; prefer the annotation. A `BeanPostProcessor` is a hook that can wrap every bean before use, and that wrapping is how proxies are added.

```java
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Service;

@Service
class DeskService2 {
    @PostConstruct
    void ready() { System.out.println("desk ready"); }

    @PreDestroy
    void close() { System.out.println("desk closed"); }
}
```

### AOP and proxies: the self-invocation trap

Think of a security guard at a door. Every visitor passes the guard, who can check a card before the room. A proxy is that guard: Spring wraps your bean, and calls go through the wrapper first. This is AOP: extra work, like a transaction or a cache check, runs around your method (transactions come later, after chapter 21).

If the bean implements an interface, Spring can use a JDK dynamic proxy, which implements the same interface. If there is no interface, Spring uses CGLIB, which makes a subclass of your class. Boot uses CGLIB by default.

The trap is self-invocation: a method calling another method of the same class with `this.` skips the guard, because the call never leaves the object. So `@Transactional` or `@Cacheable` on the inner method does not run. Fix it by moving that method to another bean, or by calling through an injected reference to your own bean.

```java
import org.springframework.stereotype.Service;

@Service
class ReportService {
    void outer() {
        this.inner(); // self-call: proxy is skipped, no transaction starts
    }

    // @Transactional  // later, after chapter 21
    void inner() { }
}
```

## Example

Two desks, one fee. Then two reads of the box. Guess the lines.

```java TwoDesks.java run
public class TwoDesks {
    public static void main(String[] args) {
        // one fee object, two desks
        Fee fee = new Fee(40);
        Gate mess = new Gate(fee);
        Gate lab = new Gate(fee);
        System.out.println(mess.charge());
        System.out.println(lab.charge());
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
40
```

```java SameBean.java run
public class SameBean {
    public static void main(String[] args) {
        // the box returns the same object on the second get
        Box box = new Box();
        box.put("fee", new Fee(40));
        Fee first = (Fee) box.get("fee");
        Fee second = (Fee) box.get("fee");
        System.out.println(first.price());
        System.out.println(first == second);
    }
}

class Box {
    private final java.util.HashMap<String, Object> beans = new java.util.HashMap<String, Object>();

    void put(String name, Object bean) {
        beans.put(name, bean);
    }

    Object get(String name) {
        return beans.get(name);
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
```

**Expected output**

```output
40
true
```

`TwoDesks` calls `new Fee` once. Both gates hold that reference, so both charges are 40. A reference means the variable points at that object. `SameBean` stores that idea under a name. The cast is the caller's job because the box stores `Object`. `true` means the second get did not construct a fee. A `put` of a new fee between the gets would make `==` false. This program puts once.

Try it yourself. A box first does `put("fee", new Fee(60))` and one `get`, then `put("fee", new Fee(70))` and a second `get`. What are the two prices, and what does `==` give for the two objects?

:::answer
60, then 70, and == is false. The first get returns the 60 fee. The second put stores a new 70 fee under the same name, so the second get returns that new fee. They are two different objects, so == is false.
:::

## Common mistakes

- Using the words IoC and DI as one sentence. Injection is the parameter. Inversion is who holds the object and who calls.
- A setter that leaves the fee empty until someone calls `setFee`. Treating setter or field injection as a fix for a circular dependency is also wrong: under Boot's default that circle fails at startup too.
- Copying the number 40 into two classes and calling that one rule.
- Printing an identity hash to prove sharing. Compare the references with `==`.
- Field injection with `@Autowired` on a private field. Use a constructor, so the field is `final` and tests need no Spring.
- Calling `this.inner()` and expecting `@Transactional` to run. The proxy is skipped; move the method to another bean.

## Summary

- **Injection.** `TwoDesks` passes one fee into two gates. Both lines are 40.
- **Constructor first.** Constructor injection keeps the field `final` and fails fast. Field injection hides the helper; one constructor needs no `@Autowired`.
- **Choosing a bean.** `@Primary` is the default winner. `@Qualifier("labFee")` names the exact bean and wins over `@Primary`.
- **Circles and life.** Constructor, setter, and field circles all fail at startup under Boot's default (`allow-circular-references=false`); redesign is best, then `ObjectProvider`, and `@Lazy` with caveats. `@PostConstruct` runs after injection, `@PreDestroy` before close.
- **Proxies.** JDK proxies need an interface, CGLIB makes a subclass, and `this.` self-calls skip the proxy.

Next, `ApplicationContext` is that box, and Boot starts it from a main method (chapter 4).

## Practice

1. Two `Payment` beans exist: `upiPayment` marked `@Primary`, and `cardPayment`. `Checkout` takes `Payment` with no qualifier. `RefundDesk` takes `@Qualifier("cardPayment") Payment`. Which bean does each get?

:::answer
Checkout gets upiPayment, because @Primary is the default winner. RefundDesk gets cardPayment, because @Qualifier names the exact bean and beats @Primary.
:::

2. `OrderService` needs `BillingService` in its constructor, and `BillingService` needs `OrderService` in its constructor. The team suggests moving both to setter injection. What happens at startup, and what is the clean fix?

:::answer
Startup still fails. Since Boot 2.6 the default is spring.main.allow-circular-references=false, so a setter (or field) circle also throws BeanCurrentlyInCreationException. Move the shared work into a third class both can use, or let one side call the other through an event. If you must break the circle, fetch the other bean at work time with ObjectProvider; @Lazy defers creation with a proxy but hides the design. allow-circular-references=true is a legacy escape hatch, not recommended.
:::

## Interview Q&A

:::qa
What is the difference between dependency injection and inversion of control?
---
Say: "Dependency injection means a class receives its helper, usually in the constructor. Inversion of control means the framework creates the objects and hands them over, instead of me calling new."
:::

:::qa
Constructor injection or field injection?
---
Say: "Constructor injection. The field stays final, a missing bean fails at startup, and tests can pass a fake by hand. Field injection hides the dependency."
:::

:::qa
@Primary or @Qualifier?
---
Say: "@Primary marks the default bean when two of one type exist. @Qualifier names the exact bean at one injection point, and it wins over @Primary."
:::

:::qa
What happens with a circular dependency?
---
Say: "Under Boot's default, constructor, setter, and field circles all fail at startup, because allow-circular-references is false. I fix the design by moving shared work into a third class; if needed I use ObjectProvider, and I keep @Lazy as a caveated option."
:::

:::qa
Why does @Transactional not work on a self-call?
---
Say: "Spring wraps the bean in a proxy, and the transaction starts in that proxy. A this. call stays inside the object and skips the proxy, so I move the method to another bean."
:::
