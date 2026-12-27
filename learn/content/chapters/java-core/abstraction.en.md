---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction exposes what an object can do while hiding how it does it internally. Encapsulation protects data; abstraction hides implementation steps.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

When you walk up to an ATM and tap "Withdraw 200", the screen does not ask you to pick a cash tray, divide `200 / 100`, or decrement a note counter. If the ATM exposed those internal steps to every caller, the moment the bank switched from 100-rupee notes to 50-rupee notes or upgraded the hardware tray, every single screen and caller in the codebase would break.

Abstraction draws a clean boundary between what a caller asks for and how the object actually pulls it off.

## Definition

**Abstraction** is the design principle of exposing *what* action an object can perform while hiding *how* that action is carried out internally.

At the boundary, callers invoke meaningful domain actions like `withdraw(200)`, `press()`, or `turn("left")`. Everything underneath—counting notes, checking stock, routing to hardware—stays hidden inside the class so it can change without breaking callers. When you pair this with general parent types like `Machine`, callers depend on a capability rather than a concrete class.

## How it works

### Actions over internal steps

Think about how you design a class's public API. A poorly abstracted `Atm` exposes `getNotes()` and `setNotes()`, forcing `main` to do `int needed = rupees / 100;` and `atm.setNotes(atm.getNotes() - needed)`. Now the note denomination is leaked everywhere.

Instead, keep `notes` `private` and expose `withdraw(int rupees)`. The caller simply states the intent ("give me 200 rupees"), and `Atm` validates the request (rejecting `rupees <= 0` or non-multiples of `100` with `IllegalArgumentException` so `withdraw(-100)`, `withdraw(50)`, and `withdraw(150)` can never corrupt stock, and refusing requests that exceed available notes) before handling the division and deduction internally. Tomorrow you can swap in 50-rupee notes or a multi-denomination algorithm inside `withdraw`, and not a single line of caller code needs to change. (Exceptions are covered in detail in ch27; for now just remember the name.)

### Abstraction vs encapsulation

People often mix up encapsulation and abstraction because both hide things, yet they hide completely different things for different reasons.

| | Encapsulation | Abstraction |
| --- | --- | --- |
| What it hides | **Data** and state invariants | **Implementation steps** and complexity |
| Key question | Who can write this field, and what values are valid? | What high-level action should the caller see? |
| Typical tools | `private` fields + validation methods | Clean public actions, parent types, `abstract` / `interface` |
| Common pitfall | Blind setters (`setMarks(140)`) | Exposing `getNotes()`/`setNotes()` instead of `withdraw()` |

Encapsulation is the lock on the vault (`private int notes` so nobody can set `notes = -5`). Abstraction is the ATM keypad (`withdraw(200)` so nobody has to know how the vault counts cash). You need both, and having one does not automatically give you the other.

### Depending on general types

Look at `use(Machine machine)` calling `machine.press()`. Notice that `use` never mentions `Atm` or `Counter` by name. Polymorphism is the runtime mechanism that dispatches `press()` to the right subclass, while **abstraction** is the design decision to make `use` depend only on the general `Machine` contract. Java later formalizes this exact idea with `abstract` classes and `interface`s.

## Example

First, see how `Atm` hides the note-counting math inside `withdraw(int rupees)`.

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
        if (notes < 0) {
            throw new IllegalArgumentException("Notes cannot be negative");
        }
        this.notes = notes;
    }

    String withdraw(int rupees) {
        if (rupees <= 0 || rupees % 100 != 0) {
            throw new IllegalArgumentException("Amount must be a positive multiple of 100");
        }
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

- `withdraw(200)` calculates `needed = 2`, checks `2 <= 5`, and leaves `3` notes in `notes`. When `withdraw(900)` asks for `9` notes, `9 > 3` triggers `"no"`—all without `main` ever touching `notes`.

Next, verify that `withdraw(-100)`, `withdraw(50)`, and `withdraw(150)` are rejected immediately with `IllegalArgumentException` instead of adding notes or dispensing cash without deducting the remainder.

```java InvalidWithdraw.java run
public class InvalidWithdraw {
    public static void main(String[] args) {
        // reject negative amounts and non-multiples of 100
        Atm atm = new Atm(5);
        for (int bad : new int[] { -100, 50, 150 }) {
            try {
                atm.withdraw(bad);
            } catch (IllegalArgumentException e) {
                System.out.println("Rejected: " + e.getMessage());
            }
        }
        System.out.println(atm.withdraw(900));
    }
}

class Atm {
    private int notes;

    Atm(int notes) {
        if (notes < 0) {
            throw new IllegalArgumentException("Notes cannot be negative");
        }
        this.notes = notes;
    }

    String withdraw(int rupees) {
        if (rupees <= 0 || rupees % 100 != 0) {
            throw new IllegalArgumentException("Amount must be a positive multiple of 100");
        }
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
Rejected: Amount must be a positive multiple of 100
Rejected: Amount must be a positive multiple of 100
Rejected: Amount must be a positive multiple of 100
no
```

- Guarding `rupees <= 0 || rupees % 100 != 0` stops `withdraw(-100)`, `withdraw(50)`, and `withdraw(150)` at the door, and `withdraw(900)` still returns `"no"` because only `5` notes exist.

Next, `use(Machine)` depends only on `Machine.press()`, so any subtype plugs right in.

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

- If you add a `Kiosk` subclass tomorrow, `use(Machine)` works on it immediately with zero edits.

Finally, `Car` exposes a simple `turn(String side)` action instead of steering-rack angles or wheel linkages. A good action also guards its input: only `"left"` and `"right"` are allowed, so `turn("banana")` and `turn(null)` are both rejected with `IllegalArgumentException`.

```java SteerOnly.java run
public class SteerOnly {
    public static void main(String[] args) {
        // turn hides the wheels and rejects unknown or null directions
        Car car = new Car();
        System.out.println(car.turn("left"));
        System.out.println(car.turn("right"));
        for (String bad : new String[] { "banana", null }) {
            try {
                car.turn(bad);
            } catch (IllegalArgumentException e) {
                System.out.println("Rejected: " + e.getMessage());
            }
        }
    }
}

class Car {
    String turn(String side) {
        if (!"left".equals(side) && !"right".equals(side)) {
            throw new IllegalArgumentException("Unknown direction: " + side);
        }
        return "turned " + side;
    }
}
```

**Expected output**

```output
turned left
turned right
Rejected: Unknown direction: banana
Rejected: Unknown direction: null
```

- The driver says *what* direction to turn; *how* the wheels angle and rotate stays inside `Car`, and invalid directions never reach the wheels.

### Try it yourself

An `Atm` starts with `5` notes and you call `withdraw(100)` once. What prints, and does the caller know how many notes remain?

:::answer
It prints `cash 100`. The caller does not know how many notes remain because `notes` is `private` and `withdraw` only returns the action outcome.
:::

## Common mistakes

- Mixing up encapsulation and abstraction—encapsulation guards data with `private` and validation, while abstraction hides multi-step workflows behind clean actions.
- Leaking internal mechanics through `getNotes()` and `setNotes()`, which forces callers to do the ATM's math themselves.
- Writing `if (machine instanceof Atm)` inside `use(Machine)`, which breaks the abstraction and fails every time a new subtype is added.
- Hardcoding internal rules like `rupees / 100` in `main`, coupling callers to note denominations.
- Accepting any input in a public action—`withdraw(150)` or `turn("banana")` must be rejected with `IllegalArgumentException`, not silently processed.

## Summary

- Abstraction exposes **what** an object can do (`withdraw`, `press`, `turn`) and hides **how** it works inside.
- Keep internal details (like note denominations) private so they can change without breaking callers.
- Encapsulation protects data integrity; abstraction simplifies the caller's mental model and API boundary.
- Accept general parent types (`Machine`) so callers stay decoupled from concrete implementations.
- Java's `abstract` classes and `interface`s build directly on this principle.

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
Can a class have weak encapsulation and weak abstraction at the same time?
---
Yes. An `Atm` with `private int notes` and blind `getNotes()`/`setNotes(int)` (for example letting callers call `setNotes(-5)`) has **weak encapsulation**—it fails to enforce invariants—and **weak abstraction**, because it forces callers to count and subtract notes manually instead of calling `withdraw(int rupees)`.
:::

:::qa
Why accept a `Machine` parameter instead of `Atm` in `use(Machine)`?
---
Because `use` only needs `press()`. Depending on the general `Machine` type decouples `use` from concrete implementations so new machine types can be added without modifying `use`.
:::

### Say this in the interview:

- "Abstraction hides internal implementation details behind a clean contract so callers depend on *what* an operation promises, not *how* it works."
- "Every public operation on an abstraction must defend its invariants: `withdraw` rejects amounts that are zero, negative, or not a multiple of 100, and refuses more than the available notes."
- "Abstraction is the design boundary, while encapsulation is the access-control mechanism that keeps the internals hidden."
