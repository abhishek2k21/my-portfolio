---
title: Interfaces
slug: interfaces
section: java-core
description: An interface defines a method contract that classes implement. A class can implement multiple interfaces and inherit default methods.
tags: [interface, implements, default]
template: concept
---

## Why it matters

A bus ticket has a `fare()` because you pay for it, and a `label()` because you print it on a screen. A gift card or an invoice might also be `Payable` without sharing any ticket fields, while a gate or a user profile might be `Named` without having a fare. Because Java only lets a class `extends` **one** parent class, you cannot inherit from both a `Payable` abstract class and a `Named` abstract class at the same time.

An **interface** solves this by separating *what a class can do* from *who its parent class is*. One class can implement as many interfaces as it needs, and callers can work with `Payable` or `Named` without caring about the concrete class behind them.

## Definition

An **`interface`** is a pure contract of method signatures that a class agrees to fulfill using `implements`.

Unlike classes, a single class can `extends` one parent class and `implements` many interfaces at once. Abstract, `default`, and `static` methods in an interface are `public` by default (only `private` helper methods, allowed since Java 9, are not), any field declared in it is implicitly a `public static final` constant (never per-object state), and `default` methods let an interface provide a concrete body that implementing classes inherit automatically.

## How it works

### `implements` and why `public` is mandatory

When `BusTicket implements Payable, Named`, it promises to provide bodies for both `fare()` and `label()`. Notice that inside the interface, you just write `int fare();` without `public`—because abstract interface methods are `public` by default.

When you implement that method inside `BusTicket`, though, omitting `public` gives the method package-private visibility. Java never allows an overriding or implementing method to narrow visibility, so `javac` rejects it unless you write `public int fare()` explicitly:

```java
class BusTicket implements Payable, Named {
    public int fare() { return 25; }     // must be public
    public String label() { return "bus"; }
}
```

Just like with parent classes, `Payable card = new BusTicket();` uses polymorphism. The variable type `Payable` controls what compiles, so `card` can call `fare()` and `slip()`, but it cannot call `label()` because `label()` belongs to `Named`, not `Payable`.

### `default`, `static`, `private` methods, and the diamond problem

Originally, interfaces could only hold abstract method signatures. Modern Java adds:
- **`default` methods** (Java 8) so an interface can ship reusable behavior like `default String slip() { return "fare " + fare(); }` without breaking existing classes.
- **`static` methods** (Java 8) for helper utilities called as `InterfaceName.helper()`.
- **`private` methods** (Java 9) to share helper logic between multiple `default` methods inside the same interface.

What if a class implements **two interfaces** that define the exact same `default` method (**diamond problem**)? `javac` refuses to guess—the class must override the method and explicitly pick or combine them using `InterfaceName.super.method()`:

```java DiamondFix.java run
public class DiamondFix {
    public static void main(String[] args) {
        // explicit override resolves conflicting default methods
        Receipt r = new Receipt();
        System.out.println(r.tag());
        System.out.println(Printable.kind());
    }
}

interface Printable {
    default String tag() { return "print"; }
    static String kind() { return "doc"; }
}

interface Exportable {
    default String tag() { return "export"; }
}

class Receipt implements Printable, Exportable {
    @Override
    public String tag() {
        return Printable.super.tag() + "+" + Exportable.super.tag();
    }
}
```

**Expected output**

```output
print+export
doc
```

Interfaces have no constructors and cannot store per-object instance fields. If you write `int BUS = 25;` inside `interface Fare`, Java treats it as `public static final int BUS = 25;`—a single shared constant accessed as `Fare.BUS`, and trying to reassign `Fare.BUS = 30;` fails to compile.

| | `abstract class` | `interface` |
| --- | --- | --- |
| What it is | Base class with fields, constructors, and methods | Pure capability contract (no instance fields) |
| Multiple inheritance | Only 1 `extends` allowed | Many `implements` allowed |
| Fields | Instance fields allowed | Only `public static final` constants |
| Common pitfall | Trying to `extends` two classes | Omitting `public` on implemented methods |

Reach for an `abstract class` when subclasses share common instance fields and constructor setup (`super(...)`); reach for an `interface` when you want to declare a capability that unrelated classes can all implement.

## Example

First, `BusTicket` implements two interfaces (`Payable` and `Named`) and inherits `Payable`'s `default` `slip()` method.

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

- `BusTicket` never writes `slip()`. It inherits `Payable`'s `default` `slip()`, which calls `fare()` dynamically on the `BusTicket` object and gets `25`.

Next, see how a `Payable` variable exposes `fare()` and `slip()` polymorphically.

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

- `card` is typed as `Payable`, so `javac` allows `fare()` and `slip()`. At runtime, the JVM dispatches `fare()` to `BusTicket`.

Finally, see how `Fare.BUS` behaves as an implicit `public static final` constant, and how a `private` interface method (Java 9+) shares formatting logic between `default` methods.

```java FareBoard.java run
public class FareBoard {
    public static void main(String[] args) {
        // BUS is a public static final constant; private helpers serve default methods
        System.out.println(Fare.BUS);
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
        System.out.println(bus.summary());
        System.out.println(bus.receipt());
    }
}

interface Fare {
    int BUS = 25;

    int fare();

    default String summary() {
        return format("Fare", fare());
    }

    default String receipt() {
        return format("Paid", fare());
    }

    private String format(String prefix, int amount) {
        return prefix + ": " + amount;
    }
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
Fare: 25
Paid: 25
```

- `Fare.BUS` lives on the `Fare` interface itself, not inside each `BusTicket` object. Any per-object state belongs in the implementing class.

### Try it yourself

Given `Payable card = new BusTicket();` (where `BusTicket` does not implement `Named`), does `card.slip()` compile, and does `card.label()` compile?

:::answer
`card.slip()` compiles and prints `fare 25` because `slip()` is a `default` method on `Payable`. `card.label()` does not compile because `label()` is not declared on `Payable`.
:::

## Common mistakes

- Omitting `public` on implemented interface methods—because abstract interface methods are implicitly `public`, leaving it off makes the class method package-private and fails to compile.
- Trying to instantiate `new Payable()` directly; interfaces cannot be constructed with `new`, so instantiate an implementing class instead.
- Treating a field like `int BUS = 25;` inside an interface as per-object state when it is actually a `public static final` constant.
- Calling a method from another interface (`Named.label()`) on a `Payable` variable; the compiler only sees methods declared on `Payable`.
- Implementing two interfaces with the same `default` method (diamond problem) without overriding it and resolving via `InterfaceName.super.method()`.
- Calling an interface's `static` method on an implementing class or instance instead of `InterfaceName.method()`, or trying to call an interface's `private` helper from outside the interface.

## Summary

- An `interface` defines a method contract; classes fulfill it using `implements` with `public` methods.
- A class can `extends` only one class but `implements` multiple interfaces.
- The reference type (`Payable`) controls which methods compile; the runtime object decides which body runs.
- Interfaces support `default` methods (with `private` helpers in Java 9+ to share internal logic) and `static` utility methods; if two interfaces define the same `default` method (diamond problem), override it and resolve via `InterfaceName.super.method()`.
- Any field inside an interface is implicitly `public static final` (a shared constant).

## Practice

1. `BusTicket` implements `Payable` and `Named`, with `fare()` returning `25`, `label()` returning `"bus"`, and `slip()` inherited from `Payable`. What do `bus.fare()`, `bus.label()`, and `bus.slip()` print?

:::answer
`25`, `bus`, and `fare 25`. `fare()` and `label()` run `BusTicket`'s `public` methods; `slip()` runs `Payable`'s `default` method calling `fare()`.
:::

2. `interface Fare` declares `int BUS = 25;`. What does `Fare.BUS` print, and what happens if code runs `Fare.BUS = 30;`?

:::answer
`Fare.BUS` prints `25`, and `Fare.BUS = 30;` fails to compile because interface fields are implicitly `public static final`.
:::

## Interview Q&A

:::qa
When should you use an `interface` vs an `abstract class`?
---
Use an `interface` to define a capability shared across unrelated classes (especially when classes need multiple capabilities). Use an `abstract class` when subclasses share common instance fields, state, and constructors (`super(...)`).
:::

:::qa
Why must implemented interface methods be marked `public`?
---
Abstract interface methods are implicitly `public` (only Java 9+ `private` helper methods are not). Omitting `public` in the implementing class gives package-private visibility, which narrows access and causes a compile error.
:::

:::qa
What is a `default` method in an interface?
---
A `default` method provides a concrete method body inside an interface so implementing classes inherit it automatically (and can optionally override it), enabling safe interface evolution.
:::

:::qa
What modifiers does a field declared inside an interface have?
---
Every field in an interface is implicitly `public static final`—a shared constant, never a per-object instance field.
:::

### Say this in the interview:

- "An interface defines a capability contract, and a Java class can `implements` multiple interfaces even though it can `extends` only one class."
- "Modern interfaces support `default` methods for backward-compatible evolution, `static` helpers, and `private` helper methods."
- "If two implemented interfaces provide conflicting `default` methods (the diamond problem), the class must override the method and resolve it explicitly via `InterfaceName.super.method()`."
