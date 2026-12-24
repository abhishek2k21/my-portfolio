---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction shows the caller the action and hides the mechanism. Encapsulation hides the data. They are different questions.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

When you press Withdraw on an ATM, you do not count the hundred-rupee notes or pick which tray they come from. If the screen forced you to do that work, every bank would expose different buttons and every caller would break whenever a tray changed. Calling `withdraw(200)` lets the ATM change its note size later without breaking any caller code. Interviewers often ask about abstraction alongside encapsulation and expect you to clearly explain the difference between the two. Where you'll see this in a real job: a payment call that simply says "charge this amount," keeping UPI steps and card steps hidden behind separate implementations rather than in the caller's method.

## Definition

Abstraction shows the caller *what* action it can perform while hiding the internal *how* (the mechanism) inside the type. The caller names the action, and the type decides the steps. The English term is abstraction.

For example, `atm.withdraw(200)` returns `"cash 200"`, and the caller never sees how many notes were counted.

## How it works

### The action and the steps

A well-designed type exposes a small set of clear actions—such as `withdraw`, `press`, or `turn`—where each action has a name, parameters, and a result. Inside the method body, the type can count notes, pick a tray, or turn wheels, and that body can change later without affecting the caller. If `withdraw` started returning the internal note count, every caller would become coupled to a detail it never needed; the user only cares whether the cash came out.

This is why a long `main` method that reaches directly into fields is fragile. Abstraction guides which methods a class should expose: methods that name a high-level action (like `withdraw`), rather than internal steps (like `subtractNotes`). Keep the action at the public boundary and keep internal steps private or hidden inside.

You do not need any special keyword to practice abstraction—an ordinary class with a `private` field and one public action method is already abstraction. In our ATM example, `notes` stays hidden and `withdraw` is the only door the caller sees.

### Not encapsulation

Encapsulation and abstraction often appear in the same interview question because both involve "hiding," yet they hide completely different things.

Encapsulation hides data and enforces rules on it: the `Wallet` from the Encapsulation chapter keeps `balance` `private` so `main` cannot store `-10`, and `add` refuses a negative top-up. It answers the question: *who may write this field, and which values are legal?*

Abstraction hides the mechanism and internal steps. It answers the question: *which action does the caller need, and which steps should they never see?* An ATM with `getNotes()` and `setNotes()` has strong encapsulation (the field is locked) but weak abstraction, because the caller is still doing the cashier's job. Conversely, an ATM with `withdraw()` and a `public` `notes` field has the right action name, yet any line can still corrupt the count. You need both: encapsulation is the lock on the field, and abstraction is the choice of action on the outside.

| | Encapsulation | Abstraction |
| --- | --- | --- |
| What it is | Hide the data and keep its rule | Hide the steps and show the action |
| Syntax | `private` field, method that checks | A method the caller can use without the steps, often on a general type |
| When to use | A balance, a mark, an id | Withdraw, charge, turn, print a slip |
| Performance or memory | One field the outside cannot write | The caller does not depend on extra detail |
| Common pitfall | A setter that accepts every value | `getNotes` and `setNotes` as the whole ATM |

Which one should you pick? You use both to solve different problems: use encapsulation to stop invalid values from sticking, and use abstraction to stop callers from performing steps that belong inside the type.

### A general type

The caller sees even less detail when a method parameter uses a parent type. Calling `use(Machine machine)` invokes `machine.press()` without ever naming `Atm` or `Counter`. Polymorphism (from the previous chapter) runs the child's `press()`, while abstraction is the design choice to depend on `Machine` rather than `Atm`. That way, a new machine can be added later without changing `use`, whereas an `if` on the class name would break.

Java also provides two dedicated tools for this pattern—an `abstract` class (a parent you do not instantiate directly, with methods children must implement) and an `interface` (a contract of method names a class promises to write). Those keywords come in later chapters; here, an ordinary parent class is enough to show the core idea.

## Example

The ATM starts with five 100-rupee notes, and the caller never sees `notes` directly. Predict both output lines.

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

`withdraw(200)` requires 2 notes; since 5 are available, it deducts 2 and returns `"cash 200"`. Next, `withdraw(900)` requires 9 notes, which exceeds the 3 remaining notes, so it returns `"no"` without changing `notes`. The division by 100 is an internal detail hidden inside `withdraw`—if the caller subtracted notes directly, changing to 50-rupee notes later would break the caller. Keeping `notes` `private` (encapsulation) ensures `withdraw` is the only entry point.

In the next example, `use` accepts a general `Machine` and only calls `press()`. Predict the two words printed.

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

`use` never mentions `Atm` or `Counter`—it only depends on `Machine` and `press()`. Polymorphism dispatches to `Atm.press()` (`"cash"`) for the first call and `Counter.press()` (`"receipt"`) for the second. Choosing `Machine` as the parameter type is abstraction: `use` only cares about pressing, not which specific machine is installed, so new machine types can be added later without modifying `use`.

In the third example, `Car` exposes only a high-level `turn()` action. Predict the two lines.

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

`turn` names the action the driver wants without exposing how the wheels or steering rack move. If the class instead exposed `pullLeftCable()`, the caller would be coupled to mechanical details; keeping `turn()` as the public boundary lets the internal implementation evolve freely.

Try it yourself. The ATM starts with 5 notes and you call `withdraw(100)` once. What gets printed, and does the caller know how many notes remain?

:::answer
It prints `cash 100` because 1 note is available out of 5. The caller does not know how many notes remain, because `notes` is `private` and `withdraw` only reports the outcome of the action, not the internal stock count.
:::

## Common mistakes

- Treating encapsulation and abstraction as synonyms; encapsulation protects data and rules, while abstraction hides internal steps behind a clean action.
- Exposing `getNotes()` and `setNotes()` as the entire API of an `Atm`—even with a `private` field, the caller is still forced to perform the cashier's steps.
- Writing `if` checks on the concrete class name inside `use(Machine)`, which forces you to edit `use` for every new machine type.
- Hardcoding internal details (like note denominations) in caller code instead of keeping them inside `withdraw()`.
- Thinking you need `abstract` classes or `interface`s to practice abstraction; a regular class or parent type already demonstrates the core principle.
- Hiding so much that the caller cannot trigger the action at all—abstraction removes internal steps, not the public action itself.

## Summary

- **Action over steps:** Expose *what* the caller can do (`withdraw`, `turn`, `press`) and hide *how* it happens inside the class.
- **Keep details internal:** `withdraw()` handles note counting so callers never depend on note sizes.
- **Distinct from encapsulation:** Encapsulation locks data (`private` fields + validation), whereas abstraction chooses the right public actions and hides implementation steps.
- **Depend on general types:** `use(Machine)` depends only on `press()`, allowing new machine subtypes without changing `use`.
- **Language tools ahead:** Java's `abstract` classes and `interface`s build directly on this idea in upcoming chapters.

Next, you will apply these OOP concepts together in a small project before diving into `abstract` classes and `interface`s.

## Practice

1. An `Atm` starts with five 100-rupee notes. The caller runs `withdraw(200)` and then `withdraw(900)`. What are the two output lines, and why doesn't the second print `cash 900`?

:::answer
The output is `cash 200` followed by `no`. `withdraw(200)` deducts 2 of the 5 notes, leaving 3. `withdraw(900)` needs 9 notes, which exceeds the 3 remaining, so `withdraw` refuses and returns `no` while keeping the counting logic inside `Atm`.
:::

2. `use(Machine machine)` prints `machine.press()`. If you pass an `Atm` and then a `Counter`, what gets printed, and why is it worse for `use` to check the class name?

:::answer
It prints `cash` and `receipt`. Because `use` depends only on `Machine` (abstraction) and `press()` is dispatched to each object (polymorphism), `use` never needs to know about `Atm` or `Counter`. Checking class names with `if` inside `use` would require editing `use` every time a new `Machine` subtype is added.
:::

## Interview Q&A

:::qa
What is abstraction?
---
Abstraction means showing the caller a clear action (*what* can be done) while hiding the internal mechanism (*how* it is done). For example, `atm.withdraw(200)` gives the caller cash without exposing note counting or tray selection, and `car.turn("left")` steers without exposing cables or wheels. That way, internal steps can change without breaking caller code.
:::

:::qa
How is abstraction different from encapsulation?
---
Encapsulation hides data and enforces rules on it (such as keeping `balance` `private` and rejecting negative top-ups), answering *who can modify this state and what values are valid*. Abstraction hides implementation steps, answering *what high-level action should the caller see*. You need both: encapsulation locks the data, and abstraction keeps internal steps out of the caller.
:::

:::qa
Why does `use` accept a `Machine` instead of an `Atm`?
---
`use`'s job is simply to press a machine, not to know which specific box is installed. Depending on the general `Machine` type (abstraction) and letting polymorphism dispatch `press()` means `Atm`, `Counter`, and any future `Machine` subclass work without changing `use`.
:::

:::qa
What are Java's dedicated tools for abstraction?
---
Java provides `abstract` classes (parent classes you cannot instantiate directly, which can require subclasses to implement certain methods) and `interface`s (contracts of method signatures that implementing classes must fulfill). Both let callers depend on a general type, while an ordinary parent class already illustrates the core design principle.
:::

:::qa
Can a class have strong encapsulation but poor abstraction?
---
Yes. An `Atm` with a `private` `notes` field plus `getNotes()` and `setNotes()` locks the field (encapsulation), yet still forces the caller to count and subtract notes manually (poor abstraction). Replacing those low-level accessors with `withdraw(int rupees)` keeps the field encapsulated while providing a proper abstraction.
:::
