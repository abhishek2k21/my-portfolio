---
title: Abstract Classes
slug: abstract-classes
section: java-core
description: An abstract class cannot be instantiated directly with new. It holds shared state and logic while forcing concrete subclasses to implement abstract methods.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

If a base `Ticket` class could be instantiated directly or returned `0` from a dummy `fare()` method, a forgotten override in `BusTicket` would silently charge `0`. Marking `Ticket` and `fare()` `abstract` turns that oversight into a compile-time error while still sharing `line()` on the parent.

Where you'll see this in a real job: template-method base classes (shared audit/receipt formatting or retry loops) where each concrete subclass supplies the domain-specific step.

## Definition

An **`abstract` class** is a parent class that cannot be instantiated directly with `new`.
- **Shared code:** Can hold fields, constructors (called via `super(...)`), and concrete methods.
- **`abstract` methods:** Declared without a body (`abstract int fare();`), forcing every concrete subclass to implement them.
- **Partial hierarchy:** A subclass that leaves any `abstract` method unimplemented must also be marked `abstract`.

## How it works

### 1. No `new` on Abstract Types, Yes to Parent Variables

You cannot call `new Ticket("Meera")`, but you *can* declare `Ticket bus = new BusTicket("Meera");`. Callers loop over `Ticket` references and call `line()` without knowing the concrete subtype.

Even a class with **zero abstract methods** (like `abstract class Gate`) can be marked `abstract` to prevent direct instantiation of an incomplete category.

### 2. Constructors + Template Methods (`line()` -> `fare()`)

An `abstract` class can define constructors (`Ticket(String name)`) that subclasses invoke with `super(name)`. Concrete parent methods like `line()` can call `abstract` methods like `fare()`—at runtime, dynamic dispatch invokes the child's `fare()`:

```text
abstract class Ticket {
    String name;
    Ticket(String name) { this.name = name; }
    abstract int fare();
    String line() { return name + " " + fare(); } // dispatches fare() to child
}
```

### 3. Abstract Class vs Concrete Class

| | `abstract` class | Concrete class |
| --- | --- | --- |
| What it is | Base class with shared code + optional abstract holes | Complete class you can instantiate |
| Direct `new` | Compile error | Allowed |
| Syntax | `abstract class Ticket`, `abstract int fare();` | `class BusTicket extends Ticket` |
| Common pitfall | Returning dummy `0` instead of `abstract` | Forgetting to implement an inherited `abstract` method |

Which one should you pick? Put shared fields, constructors, and template logic in the `abstract` parent, and mark only the varying step `abstract`.

## Example

First, `Ticket` shares `name` and `line()`, while `BusTicket` and `MetroTicket` supply `fare()`.

```java BusFare.java run
public class BusFare {
    public static void main(String[] args) {
        // line is shared; fare is filled in by each child
        Ticket bus = new BusTicket("Meera");
        Ticket metro = new MetroTicket("Rahul");
        System.out.println(bus.line());
        System.out.println(metro.line());
    }
}

abstract class Ticket {
    String name;

    Ticket(String name) {
        this.name = name;
    }

    abstract int fare();

    String line() {
        return name + " " + fare();
    }
}

class BusTicket extends Ticket {
    BusTicket(String name) {
        super(name);
    }

    int fare() {
        return 25;
    }
}

class MetroTicket extends Ticket {
    MetroTicket(String name) {
        super(name);
    }

    int fare() {
        return 40;
    }
}
```

**Expected output**

```output
Meera 25
Rahul 40
```

- `bus.line()` calls `Ticket.line()`, which dispatches `fare()` to `BusTicket` (`25`) or `MetroTicket` (`40`).

Next, an `abstract` class with zero abstract methods (`Gate`) still blocks `new Gate(...)`.

```java NorthOnly.java run
public class NorthOnly {
    public static void main(String[] args) {
        // the abstract class has no abstract method and still cannot be new
        NorthGate gate = new NorthGate("north");
        System.out.println(gate.label());
    }
}

abstract class Gate {
    String name;

    Gate(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class NorthGate extends Gate {
    NorthGate(String name) {
        super(name);
    }
}
```

**Expected output**

```output
north
```

- `Gate` has only concrete methods, yet `new Gate("north")` won't compile—you must instantiate `NorthGate`.

### Try it yourself

If you add `class WalkTicket extends Ticket` without implementing `fare()`, what does the compiler do, and what is the smallest fix if a walk ticket's fare is intentionally `0`?

:::answer
The compiler rejects `WalkTicket` because a concrete subclass must implement every inherited `abstract` method. Add a constructor calling `super(name)` and implement `int fare() { return 0; }` (or mark `WalkTicket` `abstract` if it shouldn't be instantiated).
:::

## Common mistakes

- **Calling `new` on an `abstract` class:** Fails to compile; instantiate a concrete subclass instead.
- **Dummy `return 0;` in the parent:** Compiles, but silently charges `0` if a subclass forgets to override it; use `abstract` instead.
- **Missing `super(...)`:** Subclasses must still call the abstract parent's constructor when no zero-argument constructor exists.
- **Forgetting `abstract` methods in subclasses:** Every concrete subclass must implement all inherited `abstract` methods.

## Summary

- You cannot instantiate an `abstract` class with `new`, though variables can have the abstract type.
- `abstract` methods declare a contract with no body (`;`) that every concrete subclass must implement.
- Concrete parent methods (`line()`) can call `abstract` methods (`fare()`), dispatching to the child at runtime.
- `abstract` classes can still have constructors invoked via `super(...)` to initialize shared fields.
- A class with zero `abstract` methods can still be marked `abstract` purely to prevent direct instantiation.

Next, `Interfaces` separates method contracts from class inheritance altogether—allowing a class to implement multiple interfaces.

## Practice

1. Given `Ticket bus = new BusTicket("Meera");` and `Ticket metro = new MetroTicket("Rahul");`, what does each `line()` print, and why isn't `fare` hardcoded in `line()`?

:::answer
`Meera 25` and `Rahul 40`. `line()` calls `fare()`, which dispatches to each subclass's pricing rule; marking `fare()` `abstract` guarantees every concrete ticket supplies one.
:::

2. `Gate` is `abstract` with a constructor and a concrete `label()` method, and no `abstract` methods. What does `new NorthGate("north").label()` print, and why is `new Gate("north")` invalid?

:::answer
`north`. `new Gate("north")` fails to compile because an `abstract` class can never be instantiated directly, even if all its methods have bodies.
:::

## Interview Q&A

:::qa
Why mark `fare()` `abstract` instead of returning `0` in a concrete parent method?
---
A concrete `return 0;` silently charges `0` if a subclass forgets to override it. Marking `fare()` `abstract` turns a forgotten override into a compile-time error.
:::

:::qa
Can an `abstract` class have a constructor if you can't call `new` on it?
---
Yes. Subclasses invoke that constructor via `super(...)` to initialize shared fields declared on the abstract parent.
:::

:::qa
Can a class be `abstract` without having any `abstract` methods?
---
Yes. Marking a class `abstract` with only concrete methods prevents callers from instantiating the general base class directly, forcing them to use concrete subclasses.
:::

:::qa
What happens if a subclass doesn't implement all inherited `abstract` methods?
---
The subclass itself must also be declared `abstract` (and cannot be instantiated with `new`), or the compiler will reject it.
:::
