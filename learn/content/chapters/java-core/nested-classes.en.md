---
title: Nested Classes
slug: nested-classes
section: java-core
description: A class inside another class can be an inner class (tied to an outer instance), a static nested class (standalone), or an anonymous class (inline one-off).
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

A helper like `Counter` only makes sense in the context of a `Desk`, while a `Slip` might only belong under `Desk`'s namespace without needing a `Desk` instance. Nesting keeps tightly coupled helpers inside the owning class instead of polluting the package.

Where you'll see this in a real job: builder classes (`Order.Builder` as a `static` nested class), custom iterators (inner classes), and one-off callbacks or comparators (anonymous classes before lambdas).

## Definition

A **nested class** is declared inside another class.
- **Inner class (non-static):** Holds a hidden reference to an outer object, so it can access the outer object's `private` fields.
- **`static` nested class:** Has no outer reference; instantiated as `new Outer.Nested(...)` without an outer instance.
- **Anonymous class:** An unnamed inline class created at a `new` expression (`new Greeting() { ... }`).

## How it works

### 1. Inner vs `static` Nested Classes

- **Inner (`class Counter`):** Tied to one `Desk` instance (`desk.counter()` or `desk.new Counter()`). It reads `Desk`'s `private int cups` directly, **but** keeping a `Counter` alive also keeps its outer `Desk` in memory.
- **`static` nested (`static class Slip`):** Behaves like a normal top-level class grouped under `Desk`. Call `new Desk.Slip("Meera")` with no `Desk` object—and it cannot access `Desk`'s instance fields unless passed a `Desk`.

### 2. Anonymous Classes

`new Greeting() { public String hello(String name) { ... } }` defines an unnamed class and creates one instance inline. Like lambdas, anonymous classes can only capture local variables that are **effectively final** (never reassigned).

### 3. Choosing the Right Nested Form

| | Inner class | `static` nested class | Anonymous class |
| --- | --- | --- | --- |
| What it is | Tied to one outer instance | Grouped under outer class name | Unnamed inline one-off object |
| Syntax | `class Counter` | `static class Slip` | `new Greeting() { ... }` |
| Outer instance needed | Yes | No (`new Desk.Slip(...)`) | Only if inside non-static method |
| Sees outer `private` fields | Yes | No (only `static` outer members) | Yes (if non-static context) |
| Common pitfall | Memory leak holding outer `this` | Expecting it to read outer instance fields | Writing long bodies instead of a named class |

Which one should you pick? Default to `static` nested unless the helper truly needs an outer instance; use a named class instead of a long anonymous class.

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

- `Counter` holds a hidden reference to `desk`, giving `value()` direct access to `private` `cups`.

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

- `new Desk.Slip("Meera")` requires no `Desk` object and cannot access `Desk`'s instance fields.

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

- The `{ ... }` block defines an unnamed implementation of `Greeting` and creates a single instance.

### Try it yourself

A `Desk` is created with `3` cups, and `desk.counter().value()` is printed. What does it output, and whose field is `cups`?

:::answer
It prints `3`. `cups` is a `private` instance field on `Desk`, which `Counter` can read because `Counter` is a non-static inner class linked to that `Desk` instance.
:::

## Common mistakes

- **Instantiating an inner class without an outer object:** `new Desk.Counter()` fails to compile for a non-static inner class.
- **Expecting a `static` nested class to read outer instance fields:** It has no outer `this` reference.
- **Defaulting to non-static inner classes:** Every inner instance holds a hidden outer reference, which can retain outer objects in memory unnecessarily.
- **Mutating captured local variables:** Anonymous classes can only read local variables that are effectively final.

## Summary

- A non-static **inner class** holds a hidden reference to its outer instance and can read its `private` fields.
- A **`static` nested class** has no outer reference, is instantiated as `new Outer.Nested()`, and cannot access outer instance fields directly.
- Default to `static` nested classes (like builders) to avoid accidental memory retention of the outer object.
- An **anonymous class** creates an unnamed one-off implementation inline (`new Interface() { ... }`).
- Anonymous classes for single-method interfaces can be shortened into lambda expressions.

Next, `Enums` introduces type-safe fixed sets of named constants that can carry their own fields and methods.

## Practice

1. `new Desk(3).counter().value()` uses the non-static inner class `Counter`. What does it print, and why can `value()` access `cups`?

:::answer
`3`. `Counter` is a non-static inner class of `Desk`, so it holds a hidden reference to that `Desk` instance and can read its `private` members.
:::

2. `new Desk.Slip("Meera")` uses a `static` nested class. What does `slip.name()` return, and can `Slip` read an instance field of `Desk`?

:::answer
`Meera`. Because `Slip` is `static`, it has no `Desk` reference and cannot read `Desk`'s instance fields unless a `Desk` object is passed in.
:::

## Interview Q&A

:::qa
What is the difference between an inner class and a `static` nested class?
---
A non-static inner class holds an implicit reference to an outer object, can access its `private` instance fields, and requires an outer instance to construct. A `static` nested class has no outer reference, can be instantiated independently (`new Outer.Nested()`), and cannot access outer instance fields directly.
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
