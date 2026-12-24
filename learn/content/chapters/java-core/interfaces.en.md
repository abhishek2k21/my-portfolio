---
title: Interfaces
slug: interfaces
section: java-core
description: An interface is a contract of methods. A class can implement several. A default method can carry a small body.
tags: [interface, implements, default]
template: concept
---

## Why it matters

A bus ticket has a `fare()`, and it also has a `label()`. Those are two separate capabilities—not one big parent class full of fields. Because a Java class can only `extends` **one** parent class, making both abstract classes makes it impossible to inherit both.

With **interfaces**, one class can implement `Payable` and `Named` at the same time—allowing a payment service to accept any `Payable` (whether it's a bus ticket or an unrelated gift card) without caring what else it is.

In interviews, you are expected to explain `abstract class` vs `interface`, `default` methods, and what a field declared on an interface actually is (`public static final`).

Where you'll see this in a real job: a payment module that only cares about `Payable.fare()`, shared across completely unrelated domain classes.

## Definition

An **interface** is a pure contract of method signatures. A class signs that contract with `implements` and provides the method bodies. You cannot instantiate an interface with `new`, and an interface variable can point to any object whose class implements it.

Tiny example: `bus.fare()` returns `25`, `bus.label()` returns `"bus"`, and `bus.slip()` returns `"fare 25"` from a `default` method.

## How it works

### implements, and public

Every method in an interface is implicitly `public`, so when a class implements it, the implementing method **must** be marked `public`—writing `int fare()` without `public` narrows visibility and fails to compile.

A class can `extends` at most **one** class, but it can `implements` **many** interfaces (`class BusTicket implements Payable, Named`). Use an abstract class when you need shared instance fields and a constructor (`super(...)`); use an interface when you want to define a capability that unrelated classes can share.

Just like with parent classes, `Payable card = new BusTicket();` uses polymorphism: `card.fare()` and `card.slip()` compile because they belong to `Payable`, while `card.label()` does not compile on `card` because `label()` belongs to `Named`.

### default and the constant

A `default` method lets an interface provide a small method body (like `default String slip() { return "fare " + fare(); }`) so implementing classes inherit it automatically unless they choose to override it.

Any field declared inside an interface—even if you just write `int BUS = 25;`—is automatically **`public static final`** (a shared constant, not a per-object instance field). You read it as `Fare.BUS`, and trying to reassign `Fare.BUS = 30;` fails to compile. Per-object values belong in instance fields on the implementing class or as return values of methods like `fare()`.

| | abstract class | interface |
| --- | --- | --- |
| What it is | A parent with fields, constructors, and methods (some abstract) | A contract of capabilities, with no instance fields |
| Syntax | `abstract class Ticket` and `class BusTicket extends Ticket` | `interface Payable` and `class BusTicket implements Payable, Named` |
| When to use | Shared state, `super(...)`, and a single "is-a" hierarchy | Capabilities shared across unrelated classes |
| Performance or memory | Instance fields live on the parent | No per-object fields from the interface itself |
| Common pitfall | Trying to extend two classes (illegal in Java) | Mistaking `int BUS = 25` for a per-object instance field |

Which one should you pick? Use an `abstract class` for a single parent owning shared state and constructors; use an `interface` for capabilities like `Payable` or `Named`. When you need both, extend the one base class and implement the interfaces.

## Example

One class implements two interfaces and inherits a `default` method. Predict the three lines printed.

```java PaySlip.java run
public class PaySlip {
    public static void main(String[] args) {
        // one class, two interfaces, and a default slip
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
        System.out.println(bus.label());
        System.out.println(bus.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

interface Named {
    String label();
}

class BusTicket implements Payable, Named {
    public int fare() {
        return 25;
    }

    public String label() {
        return "bus";
    }
}
```

**Expected output**

```output
25
bus
fare 25
```

`BusTicket` implements both `Payable` and `Named` without needing a second parent class, marking both `fare()` and `label()` as `public` to match the interface contracts. `slip()` is not written on `BusTicket`; it inherits the `default` method from `Payable`, which calls `fare()` on the current object and returns `"fare 25"`. Omitting `public` on `fare()` or `label()` would fail to compile.

In the next example, the variable's type is the interface `Payable`. Predict the two output lines.

```java PayRef.java run
public class PayRef {
    public static void main(String[] args) {
        // the variable is the interface; fare and slip are on it
        Payable card = new BusTicket();
        System.out.println(card.fare());
        System.out.println(card.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

class BusTicket implements Payable {
    public int fare() {
        return 25;
    }
}
```

**Expected output**

```output
25
fare 25
```

Because `card` has type `Payable`, both `card.fare()` and `card.slip()` compile and run against the `BusTicket` object. However, `card.label()` would not compile here because `label()` is not part of `Payable`—if you need `label()`, use a variable type that includes `Named` rather than casting.

In the third example, `BUS` is a constant on the interface. Predict both numbers printed.

```java FareBoard.java run
public class FareBoard {
    public static void main(String[] args) {
        // BUS is a public static final constant on the interface
        System.out.println(Fare.BUS);
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
    }
}

interface Fare {
    int BUS = 25;

    int fare();
}

class BusTicket implements Fare {
    public int fare() {
        return BUS;
    }
}
```

**Expected output**

```output
25
25
```

`Fare.BUS` is implicitly `public static final`, so both `Fare.BUS` and `bus.fare()` print `25`. Attempting `Fare.BUS = 30;` fails to compile because the constant cannot be reassigned—and even if another ticket class returns `40` from `fare()`, `Fare.BUS` stays `25`. Per-object values belong in instance fields on the implementing class or as method return values.

Try it yourself. Given `Payable card = new BusTicket();` as in `PayRef`, suppose `Named` is a second interface that `BusTicket` does not implement. Does `card.slip()` compile, and does `card.label()` compile?

:::answer
`card.slip()` compiles and prints `fare 25`, because `slip()` is a `default` method on `Payable` and `fare()` returns `25`. `card.label()` does not compile because `label()` is not declared on `Payable` (and `BusTicket` doesn't implement `Named` here). A variable only exposes the methods of its declared type.
:::

## Common mistakes

- Omitting `public` when implementing an interface method—interface methods are implicitly `public`, so package-private implementations fail to compile.
- Trying to `extends` two classes when you actually want two capabilities; implement multiple interfaces instead.
- Calling `new Payable()` on an interface—instantiate a concrete implementing class with `new` instead.
- Treating an interface field like `int BUS = 25;` as a per-object instance field; it is a single `public static final` constant.
- Calling `label()` on a `Payable` variable when `label()` belongs to `Named`.
- Storing per-user or mutable state in a `static` field accessed by a `default` method; keep instance state on the implementing class.

## Summary

- **Pure contracts:** An interface declares method signatures, and implementing classes provide `public` bodies via `implements`.
- **Multiple interfaces:** A class can extend at most one class but implement any number of interfaces.
- **Variable type controls access:** A `Payable` reference can call `fare()` and `slip()`, but not methods from unrelated interfaces like `Named`.
- **`default` methods:** Interfaces can provide small default bodies that classes inherit automatically unless overridden.
- **Constants, not instance fields:** Any field in an interface is implicitly `public static final`.

Next, you will learn how Packages and Access modifiers (`public`, `protected`, package-private, and `private`) control visibility across files and folders.

## Practice

1. `BusTicket` implements `Payable` and `Named`, where `fare()` returns `25`, `label()` returns `"bus"`, and `slip()` is `Payable`'s `default` method. What do `bus.fare()`, `bus.label()`, and `bus.slip()` print?

:::answer
They print `25`, `bus`, and `fare 25`. `fare()` and `label()` run `BusTicket`'s `public` implementations, while `slip()` runs `Payable`'s `default` body, which calls `fare()` on `bus` and prepends `"fare "`.
:::

2. An interface `Fare` declares `int BUS = 25;`. What does `Fare.BUS` print, and what happens if a line tries to execute `Fare.BUS = 30;`?

:::answer
`Fare.BUS` prints `25`, and `Fare.BUS = 30;` fails to compile. Interface fields are implicitly `public static final`, making `BUS` a single unchangeable constant shared across all classes—if a ticket needs a different fare like `40`, its `fare()` method should return `40` rather than modifying `BUS`.
:::

## Interview Q&A

:::qa
When should you choose an interface over an abstract class?
---
Choose an `interface` to define a capability that unrelated classes can share, especially when those classes already extend another parent class (since Java allows only single class inheritance but multiple interfaces). Choose an `abstract class` when subclasses share common instance fields and a constructor (`super(...)`).
:::

:::qa
Why must implementing methods be marked `public`?
---
Every method declared in an interface is implicitly `public`. Leaving off `public` in the implementing class gives the method package-private visibility, which narrows access compared to the interface contract and causes a compile error.
:::

:::qa
What does a `default` method on an interface add?
---
A `default` method lets an interface supply a concrete method body (like `slip()` calling `fare()`) so implementing classes inherit it without rewriting it, while still allowing them to override it if needed. Interfaces still cannot hold instance fields, so per-object state remains on the implementing class.
:::

:::qa
What is a field declared inside an interface?
---
Any field declared on an interface is automatically `public`, `static`, and `final`—a single shared constant accessed as `Fare.BUS`, which cannot be reassigned. It is never a per-object instance field.
:::

:::qa
Why can't a `Payable` variable call `label()`?
---
The compiler checks method calls against the variable's declared type (`Payable`), which only declares `fare()` and `slip()`. Even if the underlying `BusTicket` object also implements `Named`, a `Payable` reference cannot see `label()`—you must declare the variable as `Named` or `BusTicket` to call it cleanly.
:::
