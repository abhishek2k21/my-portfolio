---
title: Abstract Classes
slug: abstract-classes
section: java-core
description: An abstract class is a half-written parent. You do not call new on it. Each concrete child fills the abstract method.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

In the previous chapter, we saw that callers should depend on *what* an action does rather than *how* it's implemented. An **abstract class** is Java's first tool for enforcing that rule.

Suppose a base `Ticket` class could be instantiated with no fare—both bus and metro passes could accidentally print `0` and charge nothing. Every ticket shares a receipt line (`name + fare`), yet only the specific child (`BusTicket` or `MetroTicket`) knows its real fare. Marking `Ticket` and `fare()` as `abstract` prevents anyone from calling `new Ticket(...)` and forces every concrete child to supply a real `fare()`.

In interviews, you are expected to explain that split: shared state and logic on the parent, and an abstract contract the child must fill.

Where you'll see this in a real job: a single receipt formatter shared across all ticket types, where each concrete type supplies its own pricing rule.

## Definition

An **abstract class** is a parent class that cannot be instantiated directly with `new`. It can hold fields, constructors, and normal concrete methods, along with **abstract methods**—method signatures without a body that every concrete child class is forced to implement.

Tiny example: after `Ticket bus = new BusTicket("Meera");`, calling `bus.line()` prints `Meera 25`, while `new Ticket("Meera")` fails to compile.

## How it works

### No new on the abstract type

You cannot call `new` on `abstract class Ticket`, but you *can* declare a variable of type `Ticket` and point it to a child object: `Ticket bus = new BusTicket("Meera");`. Just as in Polymorphism, your code can loop over `Ticket` references and call `line()` without caring whether each one is a bus or metro ticket.

A class can be declared `abstract` even if every method inside it already has a body (like `abstract class Gate` with a concrete `label()` method)—you do this when the parent represents a general category rather than something you should instantiate directly.

### The hole the child fills

`abstract int fare();` ends with a semicolon and has no `{}` body. Meanwhile, `line()` is concrete and returns `name + " " + fare()`. When `bus.line()` runs, dynamic dispatch calls `BusTicket`'s `fare()` (`25`), whereas `metro.line()` calls `MetroTicket`'s `fare()` (`40`). Leaving `fare()` concrete on `Ticket` returning `0` would compile and silently charge `0` if a child forgot to override it; making it `abstract` turns that oversight into a compile error.

Any child class that doesn't implement all inherited abstract methods must also be marked `abstract`. And yes—an abstract class *can* have a constructor (`Ticket(String name)`), which child classes call via `super(name)` to initialize shared fields, even though you can't call `new Ticket(...)` directly. (We keep `name` package-private here for brevity; in production code, keep fields `private` with encapsulation.)

| | abstract class | concrete class |
| --- | --- | --- |
| What it is | A parent with shared code and optional abstract methods | A complete class you can instantiate |
| Syntax | `abstract class Ticket` and `abstract int fare();` | `class BusTicket extends Ticket` implementing `fare()` |
| When to use | Shared state/logic where only children know a specific step | Something you actually create with `new` |
| Performance or memory | No direct instance of the abstract type itself | One object allocated per `new` |
| Common pitfall | Calling `new Ticket(...)` (won't compile) | Writing a dummy `return 0;` instead of `abstract` |

Which one should you pick? Put shared fields, constructors, and common logic on the `abstract` parent, and mark only the child-specific behavior `abstract`. (Next, we'll cover **interfaces**, which define contracts without constructors or instance fields.)

## Example

Two ticket types share one `line()` method while each supplies its own `fare()`. Notice that `new Ticket(...)` is never called. Predict both output lines.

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

Both `bus` and `metro` have type `Ticket`. When `line()` runs on `Ticket`, it reads `name` (initialized by `super(name)`) and calls `fare()`, which dispatches to `BusTicket.fare()` (`25`) or `MetroTicket.fare()` (`40`). Any concrete subclass that omits `fare()` fails to compile, while calling `new Ticket("Meera")` directly is also rejected by the compiler.

An `abstract` class can also have no abstract methods at all. Predict the output of `NorthOnly`.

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

Even though `Gate` implements `label()` completely, marking the class `abstract` prevents `new Gate("north")` from compiling, so you must instantiate a concrete subclass like `NorthGate`. Use an `abstract` method when every child must supply a missing step (like `fare()`), and use `abstract` on a class with only concrete methods when the parent represents a general category that should never exist on its own.

Try it yourself. Suppose you add `class WalkTicket extends Ticket` without implementing `fare()`. What does the compiler say, and what is the smallest change that makes `new WalkTicket("Aman")` legal if a walk ticket's fare is intentionally `0`?

:::answer
The compiler rejects `WalkTicket` because a concrete subclass must implement every inherited `abstract` method. The smallest fix is adding a constructor that calls `super(name)` and implementing `int fare() { return 0; }` (which is appropriate when a walk ticket is genuinely free; otherwise, mark `WalkTicket` `abstract` as well and do not instantiate it).
:::

## Common mistakes

- Trying to call `new` on an `abstract` class—variables can have the abstract type, but objects must be concrete subclasses.
- Giving `fare()` a dummy `return 0;` body on the parent just to make it compile, which silently charges `0` if a subclass forgets to override it.
- Forgetting to implement an inherited `abstract` method in a concrete subclass.
- Omitting `super(name)` in the subclass constructor when the abstract parent has no zero-argument constructor.
- Marking a class `abstract` and still expecting `new Gate(...)` to work in tests instead of instantiating a concrete subclass like `NorthGate`.
- Putting `fare` in a field on `Ticket` that defaults to `0` instead of requiring each subclass to provide its own `fare()` method.

## Summary

- **No direct instantiation:** You cannot call `new` on an `abstract` class; instantiate a concrete subclass instead.
- **Abstract methods enforce a contract:** Declaring `abstract int fare();` forces every concrete child to provide an implementation.
- **Shared behavior on the parent:** Concrete methods like `line()` can call `abstract` methods like `fare()`, letting the child's value appear in shared logic.
- **Constructors still run:** Subclasses call `super(...)` to initialize fields declared on the abstract parent.
- **Abstract without abstract methods:** A class can be `abstract` solely to prevent creating a bare instance of a general category.

Next, you will separate the method contract from fields and inheritance altogether using an `interface`, which a class can implement alongside other interfaces.

## Practice

1. Given `Ticket bus = new BusTicket("Meera");` and `Ticket metro = new MetroTicket("Rahul");`, what does each `line()` print, and why isn't the fare hardcoded inside `line()`?

:::answer
They print `Meera 25` and `Rahul 40`. `line()` is defined once on `Ticket` and calls `fare()`, which dispatches to `BusTicket.fare()` (`25`) or `MetroTicket.fare()` (`40`). The fare is not hardcoded in `line()` because each ticket type has its own pricing rule, and marking `fare()` `abstract` guarantees every concrete ticket supplies one.
:::

2. `Gate` is `abstract` with a constructor and a concrete `label()` method, and no abstract methods. What does `new NorthGate("north").label()` print, and why is `new Gate("north")` invalid?

:::answer
`label()` prints `north` because `NorthGate` calls `super("north")` and inherits `label()`. `new Gate("north")` fails to compile because `Gate` is `abstract`—even when all methods have bodies, an `abstract` class cannot be instantiated directly.
:::

## Interview Q&A

:::qa
Why mark `fare()` `abstract` instead of returning `0` in a concrete parent method?
---
A concrete `fare()` returning `0` compiles and silently charges nothing if a subclass forgets to override it. Marking `fare()` `abstract` turns that omission into a compile-time error while still allowing `line()` on `Ticket` to call `fare()` polymorphically on `BusTicket` and `MetroTicket`.
:::

:::qa
Can you call `new` on an `abstract` class?
---
No—`new Ticket("Meera")` fails to compile. However, you can declare a variable of type `Ticket` and assign a concrete subclass instance to it (`Ticket bus = new BusTicket("Meera");`). An `abstract` class can still have a constructor, which subclasses invoke with `super(...)`.
:::

:::qa
Can a class be `abstract` without any `abstract` methods?
---
Yes. `Gate` has only a constructor and concrete `label()` method, yet `new Gate("north")` still fails to compile. You do this when a parent represents an incomplete category that should only be instantiated via concrete subclasses like `NorthGate`.
:::

:::qa
What must a concrete subclass of an `abstract` class do?
---
It must implement every inherited `abstract` method and call an available parent constructor via `super(...)`. If a subclass leaves any `abstract` method unimplemented, that subclass must also be declared `abstract` and cannot be instantiated directly.
:::

:::qa
How does `line()` on `Ticket` know each child's fare?
---
`line()` calls `fare()`, and Java dispatches that call at runtime to the actual object's class (`BusTicket` or `MetroTicket`). Adding a third ticket type only requires a new subclass implementing `fare()`, with no changes to `Ticket.line()` or caller loops.
:::
