---
title: Nested Classes
slug: nested-classes
section: java-core
description: A class can live inside another class: an inner class sees the outer fields, a static nested class does not, and an anonymous class is one unnamed object.
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

A counter only makes sense when it belongs to a desk, so it does not need its own separate file. If you wrote it as a top-level class in the same package, someone could construct a counter without a desk and the cup count would be lost. An inner class solves that by tying itself to one outer object, while an anonymous class lets you write one-off behaviour inline—the exact shape you will shorten into a lambda in the next chapter. Interviewers frequently ask for the difference between inner and static nested classes, and why an anonymous class still compiles down to a real class file. Where you'll see this in a real job: a small helper reads a desk's private `cups` field without exposing that helper type to the rest of the codebase.

## Definition

A nested class is any class declared inside another class. A non-static nested class is called an inner class, and each instance holds a hidden reference to one outer object. A `static` nested class has no outer reference. An anonymous class is an unnamed inner class written right at the `new` expression. Together, these three are known as nested classes.

Tiny example: a `Desk` built with 3 cups returns a `Counter` whose `counter().value()` prints `3`.

## How it works

### Inner

Declaring `class Counter` inside `Desk` without `static` makes it an inner class. Its `value` method can return `cups` even though `cups` is `private` on `Desk`, because that direct access is the whole point of nesting it. You can create an inner object from outside using `desk.new Counter()`, or more cleanly from a method on the desk like `counter()`. There is no `Counter` without a `Desk`: the compiler silently inserts the outer reference, which lets the inner object outlive a method call and still read the desk—though it also keeps that `Desk` in memory as long as the counter stays alive.

Use an inner class only when the helper is meaningless on its own. Avoid it for types that other packages should construct independently.

### Static nested

`static class Slip` inside `Desk` carries no hidden outer reference. Calling `new Desk.Slip("Meera")` works with no `Desk` instance at all, which also means `Slip` cannot read `cups` unless you pass a desk in explicitly. Use a static nested class when the nested type only needs its name grouped under `Desk` and does not belong to any single desk object. Aside from its longer name, it follows all the rules of an ordinary top-level class.

### Anonymous

Writing `new Greeting() { public String hello(String name) { ... } }` creates one object along with one unnamed class. The methods inside the braces form the class body, and you cannot construct a second instance of that exact anonymous class elsewhere without duplicating the block. The variable's type is the `Greeting` interface, and in the next chapter a lambda will shorten this syntax. Just like a lambda, an anonymous class can only capture a local variable if that variable is never reassigned—a rule called effectively final—though this example does not capture any locals.

An anonymous class is a convenience tool, not a default habit. A named class is always easier to test, so save anonymous classes for short, one-off behaviour at a single call site.

| | inner | static nested | anonymous |
| --- | --- | --- | --- |
| What it is | A class tied to one outer object | A class grouped by name only | One object, no type name |
| Syntax | `class Counter` inside `Desk` | `static class Slip` | `new Greeting() { ... }` |
| When to use | The helper reads the outer fields | The helper stands alone | One behaviour at one call |
| Performance or memory | Hidden reference to the outer object | No hidden reference | A class the compiler still generates |
| Common pitfall | Constructing it with no desk | Expecting it to see `cups` | A long body that should be a named class |

If the helper needs the desk, choose an inner class. If it only borrows the desk's name for grouping, choose static nested. If it is one short method at one call site, choose an anonymous class—which the next chapter will turn into a lambda.

## Example

The inner `Counter` reads `Desk`'s private `cups` field directly. Predict the output.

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

`new Desk(3)` sets `cups` to `3`, and `desk.counter()` returns a `Counter` linked to that specific `Desk` instance. Even though `cups` is `private` on `Desk`, `Counter.value()` can read it directly because `Counter` is an inner class of `Desk`. Creating a second `Desk` with a different count will not affect this `Counter`, because each inner instance holds a hidden reference to the outer object that created it.

In the next example, a `static` nested class (`Slip`) needs no `Desk` instance at all. Predict the output.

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

`new Desk.Slip("Meera")` creates a `Slip` without constructing a `Desk`, and `slip.name()` prints `Meera`. Unlike `Counter`, `Slip` cannot read `Desk`'s instance fields such as `cups` because it has no hidden outer reference.

In the third example, an anonymous class implements `Greeting` inline with no class name. Predict the output.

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

The block `{ ... }` after `new Greeting()` defines an unnamed class body that implements `hello`, and creates a single instance assigned to `greet`. Because the class has no name, you cannot instantiate it again elsewhere by name. When an interface has only one method like `Greeting`, a lambda expression can replace this entire anonymous class block.

Try it yourself. A `Desk` is created with `3` cups, and `desk.counter().value()` is printed. What does it output, and whose field is `cups`?

:::answer
It prints `3`. `cups` is a `private` instance field on that `Desk` object, and `Counter.value()` can read it because `Counter` is a non-static inner class tied to that `Desk` instance. A `static` nested class would not be able to read `cups` without receiving a `Desk` reference.
:::

## Common mistakes

- Trying to instantiate a non-static inner class directly (`new Desk.Counter()`) without an outer `Desk` instance.
- Expecting a `static` nested class to access the outer class's instance fields without passing an outer object.
- Writing a long, multi-method anonymous class when a named class would be much clearer and easier to test.
- Assuming you can reuse an anonymous class by name in another part of the code.
- Reassigning a local variable that is captured by an anonymous class (captured locals must be effectively final).
- Making every helper an inner class by habit; if it does not need an outer object's state, make it `static` nested instead.

## Summary

- **Inner class (non-static):** Tied to one outer object via a hidden reference and can access its `private` fields.
- **Outer instance required:** You cannot create a `Counter` without a `Desk` instance.
- **Static nested class:** Grouped under the outer class's name (`new Desk.Slip(...)`) with no outer reference and no access to outer instance fields.
- **Anonymous class:** `new Greeting() { ... }` defines an unnamed class and creates one object inline.
- **Bridge to lambdas:** When an anonymous class implements a single-method interface, a lambda can express the same logic more concisely.

Next, you will see how that single-method `Greeting` interface can be written as a lambda (`name -> "Hello, " + name`) without the anonymous class boilerplate.

## Practice

1. `new Desk(3).counter().value()` uses the non-static inner class `Counter`. What does it print, and why can `value()` access `cups`?

:::answer
It prints `3`. `cups` is a `private` instance field on `Desk`, and because `Counter` is an inner class created from that `Desk`, it holds a hidden reference to it and is allowed to read its `private` members.
:::

2. `new Desk.Slip("Meera")` uses a `static` nested class. What does `slip.name()` return, and can `Slip` read an instance field of `Desk`?

:::answer
`slip.name()` returns `Meera`. Because `Slip` is `static`, it does not hold a reference to any `Desk` instance—so you can construct it with `new Desk.Slip("Meera")` directly, and it cannot read `Desk`'s instance fields unless a `Desk` object is passed in.
:::

## Interview Q&A

:::qa
What is the difference between an inner class and a `static` nested class?
---
A non-static inner class holds a hidden reference to an outer object, so it can access the outer object's instance fields (including `private` ones like `cups`) and requires an outer instance to be created. A `static` nested class has no outer reference—you instantiate it as `new Desk.Slip(...)` without a `Desk`, and it cannot access `Desk`'s instance fields directly.
:::

:::qa
Why can an inner class read a `private` field of the outer class?
---
Nested classes are considered part of the outer class's own implementation. `private` blocks access from external classes, not from nested classes declared inside the same outer class.
:::

:::qa
What does an anonymous class compile to?
---
The compiler still generates a real `.class` file for it (with a compiler-assigned name), even though there is no name in your source code. Because it has no source-level name, you cannot instantiate that exact class again elsewhere without duplicating the block.
:::

:::qa
When can an inner class's hidden outer reference cause a problem?
---
Because every inner class instance keeps a reference to its outer object, storing inner objects in a long-lived collection prevents their outer `Desk` objects from being garbage collected. If the helper doesn't need ongoing access to the outer instance, use a `static` nested class instead.
:::

:::qa
How do anonymous classes relate to lambda expressions?
---
When an anonymous class implements an interface with a single abstract method (like `Greeting.hello`), a lambda expression (`name -> "Hello, " + name`) provides the same behavior without the class boilerplate, and shares the same rule that any captured local variable must be effectively final. Use a named or anonymous class when you need fields or multiple methods.
:::
