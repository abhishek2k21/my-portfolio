---
title: Abstract Classes
slug: abstract-classes
section: java-core
description: An abstract class cannot be instantiated directly with new. It holds shared state and logic while forcing concrete subclasses to implement abstract methods.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

Suppose you create a base `Ticket` class with a `fare()` method. Because every ticket type has a different price, you are tempted to write a dummy `int fare() { return 0; }` in `Ticket` just so `line()` can call `fare()` and compile. Now imagine a teammate adds `class FerryTicket extends Ticket` and forgets to override `fare()`—Java compiles it without a warning, and every ferry passenger rides for free.

Marking `Ticket` and `fare()` as `abstract` turns that silent runtime bug into a compile-time error, while still letting every subclass inherit `name` and `line()` (constructors are never inherited—subclasses chain to them via `super(...)`).

## Definition

An **`abstract` class** is an incomplete base class that cannot be instantiated directly with `new`.

Inside an `abstract` class, you can mix shared fields, constructors (invoked by subclasses via `super(...)`), and concrete methods alongside `abstract` methods that have no body (`abstract int fare();`). Every concrete subclass must implement all inherited `abstract` methods, or else mark itself `abstract` as well.

## How it works

### Parent variables without direct `new`

You cannot write `new Ticket("Meera")` because `Ticket` is marked `abstract`—there is no complete `fare()` implementation on it. However, you *can* declare a variable of type `Ticket` and point it to a concrete subclass: `Ticket bus = new BusTicket("Meera");`. Callers work with `Ticket` references without caring which concrete class sits behind them.

Interestingly, a class with **zero abstract methods** (like `abstract class Gate`) can also be marked `abstract`. That is a clean way to stop anyone from creating a generic `new Gate("north")` when only specific subclasses like `NorthGate` make sense.

### Tracing constructors and template methods

Even though you never call `new Ticket(...)` directly, an `abstract` class can still have a constructor. When `new BusTicket("Meera")` runs, `BusTicket`'s constructor calls `super("Meera")` to initialize the `name` field inside the `Ticket` part of the object on the heap.

Better yet, a concrete method on the parent can call an `abstract` method—a classic pattern called a **template method**:

```java
abstract class Ticket {
    String name;
    Ticket(String name) { this.name = name; }
    abstract int fare();
    String line() { return name + " " + fare(); } // dispatches fare() to child
}
```

When `bus.line()` runs, execution enters `Ticket.line()`, reads `this.name`, and then hits `fare()`. Because `this` points to a `BusTicket` object in memory, dynamic dispatch looks up `fare()` on `BusTicket` and returns `25`.

| | `abstract` class | Concrete class |
| --- | --- | --- |
| What it is | Base class with shared code + optional abstract holes | Complete class you can instantiate |
| Direct `new` | Compile error | Allowed |
| Syntax | `abstract class Ticket`, `abstract int fare();` | `class BusTicket extends Ticket` |
| Common pitfall | Returning dummy `0` instead of `abstract` | Forgetting to implement an inherited `abstract` method |

Put shared fields, constructors, and the common skeleton (`line()`) in the `abstract` parent, and mark only the varying step (`fare()`) `abstract`. (Access modifiers like `protected`/`private` are covered in detail in ch26—just recognize the names for now.)

## Example

First, trace how `Ticket` shares `name` and `line()`, while `BusTicket` and `MetroTicket` supply `fare()`.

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

- `bus.line()` runs `Ticket.line()`, which reads `"Meera"` and dispatches `fare()` to `BusTicket` (`25`); `metro.line()` does the same for `MetroTicket` (`40`).

Next, see an `abstract` class with zero abstract methods (`Gate`) that still blocks `new Gate(...)`.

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

- Every method in `Gate` has a body, yet `new Gate("north")` fails to compile because `Gate` is marked `abstract`. You must instantiate `NorthGate`.

Finally, see a **multi-level abstract hierarchy**: an intermediate abstract class implements one step and leaves the final step to its concrete child.

```java MultiLevelAbstract.java run
public class MultiLevelAbstract {
    public static void main(String[] args) {
        // concrete child finishes the remaining abstract step
        ExpressPass pass = new ExpressPass("Aman");
        System.out.println(pass.summary());
    }
}

abstract class BasePass {
    String owner;
    BasePass(String owner) { this.owner = owner; }
    abstract String tier();
    abstract int fee();
    String summary() { return owner + " | " + tier() + " | " + fee(); }
}

abstract class FastPass extends BasePass {
    FastPass(String owner) { super(owner); }
    String tier() { return "fast"; }
}

class ExpressPass extends FastPass {
    ExpressPass(String owner) { super(owner); }
    int fee() { return 60; }
}
```

**Expected output**

```output
Aman | fast | 60
```

### Try it yourself

If you add `class WalkTicket extends Ticket` without implementing `fare()`, what does the compiler do, and what is the smallest fix if a walk ticket's fare is intentionally `0`?

:::answer
The compiler rejects `WalkTicket` because a concrete subclass must implement every inherited `abstract` method. Add a constructor calling `super(name)` and implement `int fare() { return 0; }` (or mark `WalkTicket` `abstract` if it shouldn't be instantiated).
:::

## Common mistakes

- Trying to call `new` directly on an `abstract` class—the compiler blocks it, so instantiate a concrete subclass instead.
- Writing a dummy `return 0;` in the parent instead of `abstract int fare();`, which compiles fine and silently charges `0` whenever a subclass forgets to override it.
- Forgetting `super(name)` in the subclass constructor when the `abstract` parent does not have a zero-argument constructor.
- Leaving an inherited `abstract` method unimplemented in a concrete subclass without marking the subclass `abstract`.

## Summary

- You cannot instantiate an `abstract` class with `new`, though variables can have the abstract type.
- `abstract` methods declare a contract with no body (`;`) that every concrete subclass must implement.
- Concrete parent methods (`line()`) can call `abstract` methods (`fare()`), dispatching to the child at runtime.
- `abstract` classes can still have constructors invoked via `super(...)` to initialize shared fields.
- A class with zero `abstract` methods can still be marked `abstract` purely to prevent direct instantiation.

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

### Say this in the interview:

- "An abstract class cannot be instantiated directly with `new`; it shares common fields and constructors while forcing subclasses to implement `abstract` methods."
- "Constructors in an abstract class are not inherited, though concrete subclasses invoke them through `super(...)` to initialize shared state."
- "Choose an abstract class when closely related subclasses need shared non-static state or protected template steps."
