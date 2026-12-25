---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction exposes what an object can do while hiding how it does it internally. Encapsulation protects data; abstraction hides implementation steps.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

Pressing "Withdraw" on an ATM does not ask you to count 100-rupee notes or select a cash tray. Exposing those internal steps to callers couples every screen to hardware details that break the moment a tray or denomination changes.

Where you'll see this in a real job: a `PaymentGateway.charge(amount)` API that hides UPI, card tokenization, and retry logic behind one clean method.

## Definition

**Abstraction** shows the caller *what* action an object can perform while hiding *how* it executes internally.
- **Action at the boundary:** Callers invoke high-level methods (`withdraw(200)`, `press()`, `turn("left")`).
- **Hidden mechanism:** Internal steps (counting notes, picking trays, routing) stay inside the class so they can evolve safely.
- **General types:** Accepting a parent type (`Machine`) lets callers depend on a capability rather than a concrete class.

## How it works

### 1. Actions Over Internal Steps

A good class exposes domain actions (`withdraw`), not raw mechanics (`subtractNotes` or `setNotes`). Keeping `notes` `private` and `withdraw` as the public entry point lets you switch from 100-rupee notes to 50-rupee notes without breaking a single caller.

### 2. Abstraction vs Encapsulation

| | Encapsulation | Abstraction |
| --- | --- | --- |
| What it hides | **Data** and state invariants | **Implementation steps** and complexity |
| Key question | Who can write this field, and what values are valid? | What high-level action should the caller see? |
| Typical tools | `private` fields + validation methods | Clean public actions, parent types, `abstract` / `interface` |
| Common pitfall | Blind setters (`setMarks(140)`) | Exposing `getNotes()`/`setNotes()` instead of `withdraw()` |

Which one do you need? Both solve different problems: **encapsulation** locks the data (`private notes`), while **abstraction** hides the workflow behind `withdraw(200)`.

### 3. Depending on General Types

When `use(Machine machine)` calls `machine.press()`, it never names `Atm` or `Counter`. Polymorphism dispatches to the right subclass at runtime, while **abstraction** is the design choice to depend only on `Machine`. Java formalizes this further with `abstract` classes and `interface`s.

## Example

First, `Atm` hides note-counting math inside `withdraw(int rupees)`.

```java CashOut.java run
public class CashOut {
    public static void main(String[] args) {
        // the caller asks for cash; it never counts notes
        Atm atm = new Atm(5);
        System.out.println(atm.withdraw(200));
        System.out.println(atm.withdraw(900));
    }
}

class Atm {
    private int notes;

    Atm(int notes) {
        this.notes = notes;
    }

    String withdraw(int rupees) {
        int needed = rupees / 100;
        if (needed > notes) {
            return "no";
        }
        notes = notes - needed;
        return "cash " + rupees;
    }
}
```

**Expected output**

```output
cash 200
no
```

- `withdraw(200)` deducts 2 notes internally; `withdraw(900)` sees `9 > 3` and returns `"no"` without exposing `notes`.

Next, `use(Machine)` depends only on `Machine.press()`, working with any subtype.

```java PressButton.java run
public class PressButton {
    public static void main(String[] args) {
        // use knows only Machine
        use(new Atm());
        use(new Counter());
    }

    static void use(Machine machine) {
        System.out.println(machine.press());
    }
}

class Machine {
    String press() {
        return "button";
    }
}

class Atm extends Machine {
    String press() {
        return "cash";
    }
}

class Counter extends Machine {
    String press() {
        return "receipt";
    }
}
```

**Expected output**

```output
cash
receipt
```

- Adding a third `Machine` subtype requires zero changes to `use(Machine)`.

Finally, `Car` exposes a high-level `turn(String side)` action instead of mechanical steering details.

```java SteerOnly.java run
public class SteerOnly {
    public static void main(String[] args) {
        // turn hides the wheels
        Car car = new Car();
        System.out.println(car.turn("left"));
        System.out.println(car.turn("right"));
    }
}

class Car {
    String turn(String side) {
        return "turned " + side;
    }
}
```

**Expected output**

```output
turned left
turned right
```

- Callers specify *what* direction to turn, leaving *how* the wheels move inside `Car`.

### Try it yourself

An `Atm` starts with `5` notes and you call `withdraw(100)` once. What prints, and does the caller know how many notes remain?

:::answer
It prints `cash 100`. The caller does not know how many notes remain because `notes` is `private` and `withdraw` only returns the action outcome.
:::

## Common mistakes

- **Confusing encapsulation with abstraction:** Encapsulation guards data (`private` + validation); abstraction hides workflow steps behind clean actions.
- **Leaking mechanics via getters/setters:** Exposing `getNotes()`/`setNotes()` forces callers to do the ATM's internal math.
- **Type-checking concrete classes:** Using `if (machine instanceof Atm)` inside `use(Machine)` breaks whenever a new subtype is added.
- **Hardcoding internal rules in callers:** Computing `rupees / 100` in `main` couples callers to note denominations.

## Summary

- Abstraction exposes **what** an object can do (`withdraw`, `press`, `turn`) and hides **how** it works inside.
- Keep internal details (like note denominations) private so they can change without breaking callers.
- Encapsulation protects data integrity; abstraction simplifies the caller's mental model and API boundary.
- Accept general parent types (`Machine`) so callers stay decoupled from concrete implementations.
- Java's `abstract` classes and `interface`s build directly on this principle.

Next, `Abstract Classes` introduces `abstract` classes and methods to enforce contracts across parent-child hierarchies.

## Practice

1. An `Atm` starts with five 100-rupee notes. The caller runs `withdraw(200)` then `withdraw(900)`. What prints, and why doesn't the second call print `cash 900`?

:::answer
`cash 200` then `no`. `withdraw(200)` uses 2 notes (leaving 3), so `withdraw(900)` (needing 9) is rejected inside `Atm`.
:::

2. `use(Machine machine)` prints `machine.press()`. If you pass an `Atm` then a `Counter`, what prints, and why shouldn't `use` check class names?

:::answer
`cash` then `receipt`. Depending on `Machine` lets new subtypes work automatically without editing `use`.
:::

## Interview Q&A

:::qa
What is abstraction in OOP?
---
Abstraction means exposing a clean high-level action (*what* an operation does) while hiding the internal implementation steps (*how* it does it), so internal changes don't break callers.
:::

:::qa
How is abstraction different from encapsulation?
---
Encapsulation hides data and enforces invariants (`private` fields + validation methods). Abstraction hides internal workflow complexity behind a simple interface or action method.
:::

:::qa
Can a class have strong encapsulation but weak abstraction?
---
Yes. An `Atm` with `private int notes` and `getNotes()`/`setNotes()` encapsulates the field, but forces callers to count and subtract notes manually—weak abstraction compared to `withdraw(int rupees)`.
:::

:::qa
Why accept a `Machine` parameter instead of `Atm` in `use(Machine)`?
---
Because `use` only needs `press()`. Depending on the general `Machine` type decouples `use` from concrete implementations so new machine types can be added without modifying `use`.
:::
