---
title: Nested Classes
slug: nested-classes
section: java-core
description: A class inside another class can be a static nested class, a non-static inner class, a local class inside a method/block, or an anonymous class.
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

Suppose you have a `Desk` class and two small helpers: a `Counter` that needs to read `Desk`'s `private int cups`, and a `Slip` that belongs under `Desk`'s namespace without needing a `Desk` object at all. Scattering tiny helper classes across the package clutters your codebase, and putting `Counter` outside `Desk` cuts off its access to `private` fields.

Nesting puts tightly coupled helpers right inside the class that owns them—as long as you pick the right kind of nested class so you don't accidentally pin outer objects in memory.

## Definition

A **nested class** is any class declared inside another class.

Java gives you **four** forms depending on how tightly the helper is tied to an outer scope: a non-static **inner class** holds a hidden link to one outer instance and can read its `private` fields; a **`static` nested class** has no outer link and is constructed as `new Outer.Nested(...)`; a **local class** is a named class declared inside a method or block; and an **anonymous class** is an unnamed one-off implementation created inline at a `new` expression.

## How it works

### How an inner class sees `private` fields (and why it can leak memory)

When you declare a non-static `class Counter` inside `Desk`, `javac` quietly injects a hidden reference to the enclosing `Desk` instance inside every `Counter` object. Because both classes live in the same `Desk` declaration scope, `Counter` can read `Desk`'s `private int cups` directly, and you must have a `Desk` instance to create one (`desk.counter()` or `desk.new Counter()`).

Here is the catch: that hidden outer reference keeps `desk` alive for as long as `Counter` is alive. If you store inner class objects in a long-lived cache, listener list, or background thread, the outer `Desk` objects cannot be garbage-collected—a classic Java memory leak.

### Why `static` nested classes are the safer default

Adding `static` (`static class Slip`) breaks that hidden link. `Desk.Slip` behaves like a normal top-level class that just happens to live under `Desk`'s name: you create it with `new Desk.Slip("Meera")` with no `Desk` object at all, and it has no implicit outer `this`, so it cannot read `Desk`'s instance fields on its own. It *can* still access `Desk`'s `private` members (even `private` instance fields) through an explicit reference, such as `desk.cups` on a `Desk` passed into it, because it lives inside `Desk`'s declaration scope.

That is why builders (`Order.Builder`) and helper data carriers are almost always `static` nested classes—they group cleanly under the outer class without retaining an outer `this` reference.

### Anonymous classes, local classes, and the effectively final rule

A **local class** is a named class declared right inside a method or block—handy when a small helper is only needed inside one method. An **anonymous class** drops even the name for a single `new Greeting() { public String hello(String name) { ... } }` expression. The compiler generates synthetic class files (like `AnonGreet$1.class`) for both. Like lambdas (covered in detail in ch40—just recognize the name for now), local and anonymous classes can only read local variables from the enclosing method if those variables are **effectively final** (never reassigned).

```java LocalClassDemo.java run
public class LocalClassDemo {
    public static void main(String[] args) {
        // local class captures effectively-final variable prefix
        String prefix = "ID-";
        class Formatter {
            String format(int num) {
                return prefix + num;
            }
        }
        Formatter fmt = new Formatter();
        System.out.println(fmt.format(42));
    }
}
```

**Expected output**

```output
ID-42
```

| | Inner class | `static` nested class | Local class | Anonymous class |
| --- | --- | --- | --- | --- |
| What it is | Tied to one outer instance | Grouped under outer class name | Named class inside a method/block | Unnamed inline one-off object |
| Syntax | `class Counter` | `static class Slip` | `class Formatter { ... }` inside a method | `new Greeting() { ... }` |
| Outer instance needed | Yes | No (`new Desk.Slip(...)`) | Only if declared in a non-static method | Only if inside a non-static method |
| Sees outer `private` members | Yes, directly | Yes, but instance ones only via an explicit outer reference (no implicit outer `this`) | Yes (instance ones in non-static context) | Yes (instance ones in non-static context) |
| Common pitfall | Memory leak holding outer `this` | Expecting it to read outer instance fields without a reference | Reassigning a captured local variable | Writing long bodies instead of a named class |

Default to `static` nested unless the helper genuinely needs an outer instance, and reach for a named class (or a lambda for single-method interfaces) instead of a sprawling anonymous class.

## Example

First, inner class `Counter` reads `Desk`'s `private int cups` directly.

```java OuterRead.java run
public class OuterRead {
    public static void main(String[] args) {
        // the inner object sees the outer field
        Desk desk = new Desk(3);
        System.out.println(desk.counter().value());
    }
}

class Desk {
    private int cups;

    Desk(int cups) {
        this.cups = cups;
    }

    Counter counter() {
        return new Counter();
    }

    class Counter {
        int value() {
            return cups;
        }
    }
}
```

**Expected output**

```output
3
```

`Counter` holds a hidden reference to `desk`, so `value()` reads `private` `cups` without needing a getter.

Next, `static` nested class `Slip` is constructed without any `Desk` instance.

```java StaticNest.java run
public class StaticNest {
    public static void main(String[] args) {
        // a static nested class does not need an outer object
        Desk.Slip slip = new Desk.Slip("Meera");
        System.out.println(slip.name());
    }
}

class Desk {
    static class Slip {
        private final String name;

        Slip(String name) {
            this.name = name;
        }

        String name() {
            return name;
        }
    }
}
```

**Expected output**

```output
Meera
```

`new Desk.Slip("Meera")` needs no `Desk` object and cannot touch `Desk`'s instance fields without an outer `Desk` reference.

Finally, an anonymous class implements `Greeting` inline without a class name.

```java AnonGreet.java run
public class AnonGreet {
    public static void main(String[] args) {
        // one object, no class name
        Greeting greet = new Greeting() {
            public String hello(String name) {
                return "Hello, " + name;
            }
        };
        System.out.println(greet.hello("Meera"));
    }
}

interface Greeting {
    String hello(String name);
}
```

**Expected output**

```output
Hello, Meera
```

The `{ ... }` block defines an unnamed implementation of `Greeting` and creates a single instance on the spot.

### Try it yourself

A `Desk` is created with `3` cups, and `desk.counter().value()` is printed. What does it output, and whose field is `cups`?

:::answer
It prints `3`. `cups` is a `private` instance field on `Desk`, which `Counter` can read because `Counter` is a non-static inner class linked to that `Desk` instance.
:::

## Common mistakes

- Trying `new Desk.Counter()` for a non-static inner class—it fails to compile without an outer `Desk` instance.
- Expecting a `static` nested class to read outer instance fields when it has no outer `this` reference.
- Making every nested class non-static by habit, which silently pins outer instances in memory if the inner object outlives the outer one.
- Mutating a local variable captured by an anonymous class—captured locals must be effectively final.

## Summary

- A non-static inner class holds a hidden reference to its outer instance and can read its `private` fields directly.
- A `static` nested class has no outer reference, constructs as `new Outer.Nested()`, and cannot access outer instance fields without an outer object reference.
- Prefer `static` nested classes (such as builders) unless you specifically need an outer instance, so outer objects don't stay pinned in memory.
- Java has four nested forms: `static` nested, inner, local (a named class inside a method or block), and anonymous (`new Interface() { ... }`).
- Local and anonymous classes can capture only effectively final locals; for a single-method interface, a lambda can usually replace an anonymous class.

## Practice

1. `new Desk(3).counter().value()` uses the non-static inner class `Counter`. What does it print, and why can `value()` access `cups`?

:::answer
`3`. `Counter` is a non-static inner class of `Desk`, so it holds a hidden reference to that `Desk` instance and can read its `private` members.
:::

2. `new Desk.Slip("Meera")` uses a `static` nested class. What does `slip.name()` return, and can `Slip` read an instance field of `Desk`?

:::answer
`Meera`. Because `Slip` is `static`, it has no implicit `Desk` reference, so it cannot read `Desk`'s instance fields on its own. If a `Desk` object is passed in, `Slip` can read even its `private` fields through that reference.
:::

## Interview Q&A

:::qa
What is the difference between an inner class and a `static` nested class?
---
A non-static inner class holds an implicit reference to an outer object, can access its `private` instance fields, and requires an outer instance to construct. A `static` nested class has no outer reference, can be instantiated independently (`new Outer.Nested()`), and can reach outer instance fields (even `private` ones) only through an explicit outer object reference.
:::

:::qa
Why can an inner class access `private` fields of the outer class?
---
Because nested classes are part of the outer class's own declaration scope, `private` does not block access between the outer class and its nested classes.
:::

:::qa
When can a non-static inner class cause a memory leak?
---
Since every inner class instance retains a hidden reference to its outer instance, storing inner objects in a long-lived cache or collection prevents the outer objects from being garbage-collected.
:::

:::qa
What does an anonymous class compile to?
---
The compiler generates a real `.class` file with a synthetic name (like `AnonGreet$1.class`). Because it has no source-level name, you cannot instantiate that exact class elsewhere.
:::

:::qa
What are the four kinds of nested classes, and what is a local class?
---
The four kinds are `static` nested, inner (non-static), local, and anonymous. A local class is a named class declared inside a method or block (like `class Formatter` inside `main`); it is visible only in that block and can capture only effectively final local variables.
:::

### Say this in the interview:

- "Java has four nested forms: `static` nested classes, non-static inner classes, local classes inside a block/method, and anonymous classes."
- "Prefer a `static` nested class whenever the helper does not need access to an outer object, because a non-static inner class holds a hidden outer reference that can keep the outer object alive."
- "Local and anonymous classes can capture outer local variables only if those variables are `final` or effectively final."
