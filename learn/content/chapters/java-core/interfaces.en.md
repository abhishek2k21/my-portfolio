---
title: Interfaces
slug: interfaces
section: java-core
description: An interface defines a method contract that classes implement. A class can implement multiple interfaces and inherit default methods.
tags: [interface, implements, default]
template: concept
---

## Why it matters

A bus ticket has both a `fare()` and a `label()`. Because Java only allows a class to `extends` **one** parent class, modeling both as abstract classes forces an impossible multiple-inheritance hierarchy.

With **interfaces**, a single class can implement `Payable` and `Named` at once—so a payment service can process any `Payable` (bus ticket, gift card, invoice) without coupling to a shared base class.

Where you'll see this in a real job: service contracts (`PaymentGateway`, `NotificationSender`, `Repository`) that decouple business logic from concrete implementations.

## Definition

An **`interface`** is a contract of method signatures that classes fulfill with `implements`.
- **Multiple implementation:** A class can `extends` one class and `implements` many interfaces.
- **Implicitly `public`:** All interface methods are `public` by default, so implementing methods must be marked `public`.
- **`default` methods:** Can carry a concrete body so implementing classes inherit it without rewriting.
- **Constants only:** Any field in an interface is implicitly `public static final` (never per-object state).

## How it works

### 1. `implements` and Mandatory `public`

Every method in an interface is implicitly `public`. Omitting `public` in the implementing class narrows visibility to package-private and fails to compile:

```text
class BusTicket implements Payable, Named {
    public int fare() { return 25; }     // must be public
    public String label() { return "bus"; }
}
```

Like parent classes, `Payable card = new BusTicket();` uses polymorphism—`card` can call `fare()` and `slip()`, but not `label()` (which belongs to `Named`).

### 2. `default` Methods & Interface Constants

- **`default` methods:** `default String slip() { return "fare " + fare(); }` gives implementing classes a reusable body they can inherit or override.
- **Constants (`public static final`):** Declaring `int BUS = 25;` inside an interface creates a shared constant (`Fare.BUS`), not an instance field. Reassigning `Fare.BUS = 30;` fails to compile.

### 3. `abstract class` vs `interface`

| | `abstract class` | `interface` |
| --- | --- | --- |
| What it is | Base class with fields, constructors, and methods | Pure capability contract (no instance fields) |
| Multiple inheritance | Only 1 `extends` allowed | Many `implements` allowed |
| Fields | Instance fields allowed | Only `public static final` constants |
| Common pitfall | Trying to `extends` two classes | Omitting `public` on implemented methods |

Which one should you pick? Use an `abstract class` for shared state and constructors (`super(...)`); use an `interface` for capabilities shared across unrelated classes.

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

- `slip()` is inherited from `Payable` and calls `fare()` dynamically on `BusTicket`.

Next, a `Payable` variable exposes `fare()` and `slip()` polymorphically.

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

- `card` is typed as `Payable`, so it can only call methods declared on `Payable`.

Finally, `Fare.BUS` is implicitly `public static final`.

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

- `Fare.BUS` is a single shared constant on the interface; per-object values belong in implementing classes.

### Try it yourself

Given `Payable card = new BusTicket();` (where `BusTicket` does not implement `Named`), does `card.slip()` compile, and does `card.label()` compile?

:::answer
`card.slip()` compiles and prints `fare 25` because `slip()` is a `default` method on `Payable`. `card.label()` does not compile because `label()` is not declared on `Payable`.
:::

## Common mistakes

- **Omitting `public` on implemented methods:** Interface methods are implicitly `public`, so package-private implementations fail to compile.
- **Calling `new Payable()`:** Interfaces cannot be instantiated directly; instantiate an implementing class instead.
- **Treating interface fields as instance state:** `int BUS = 25;` is `public static final`, not a per-object field.
- **Calling methods from another interface:** A `Payable` reference cannot call `Named.label()`.

## Summary

- An `interface` defines a method contract; classes fulfill it using `implements` with `public` methods.
- A class can `extends` only one class but `implements` multiple interfaces.
- The reference type (`Payable`) controls which methods compile; the runtime object decides which body runs.
- `default` methods let interfaces provide reusable concrete behavior without breaking existing implementations.
- Any field inside an interface is implicitly `public static final` (a shared constant).

Next, `Packages and Access` explains how packages and visibility modifiers (`public`, `protected`, package-private, `private`) control access across folders.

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
Interface methods are implicitly `public`. Omitting `public` in the implementing class gives package-private visibility, which narrows access and causes a compile error.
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
