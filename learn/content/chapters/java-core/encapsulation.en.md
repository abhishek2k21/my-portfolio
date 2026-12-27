---
title: Encapsulation
slug: encapsulation
section: java-core
description: Keep fields private and expose controlled methods that enforce validation rules on every write.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

Suppose your `Wallet` class leaves `balance` as a `public` (or package-default) field. Anyone in your codebase can write `card.balance = -10;` and suddenly a prepaid wallet owes negative rupees. Putting an `if (rupees < 0)` check inside `main` does not save you either—the next teammate or API endpoint that touches `Wallet` will forget that check.

You want the `Wallet` object itself to guard its own rules so invalid state can never sneak in, no matter who calls it. That is the job of **encapsulation**.

## Definition

**Encapsulation** is the practice of locking an object's data behind `private` fields and routing every read and write through controlled methods that enforce your rules.

Making a field `private` means only code inside that exact class (and nested classes inside the same top-level class, called nestmates) can touch it directly. (Access modifiers are covered in detail in ch26—just remember the name for now.) Constructors and mutator methods then act as gatekeepers, rejecting or clamping bad values before they ever reach the field.

## How it works

### Why `private` alone is not enough—validation is the real guard

A very common mistake is making `marks` `private` and then writing a blind setter `void setMarks(int marks) { this.marks = marks; }`. Think about it: if your setter accepts `140` or `-5` without checking, what did `private` actually protect? Nothing—it just added extra typing.

Real encapsulation puts the invariant check inside **every** write path, including the constructor:

```java
Wallet(int opening) {
    this.balance = Math.max(0, opening); // clamp negative opening balance
}

void add(int rupees) {
    if (rupees < 0) return;              // reject negative top-up
    balance += rupees;
}
```

Depending on what the caller needs, you can either ignore bad input silently (like `Wallet.add` returning early) or return a `boolean` (like `Subject.setMarks` returning `false`) so the caller knows the update was rejected. Also keep in mind that `private` is **class-scoped** (shared only with nestmates—nested classes inside the same top-level class), not file-scoped: even if `MessAccount` and `Wallet` sit as separate top-level classes in the same `.java` file, `MessAccount` cannot read or write `card.balance` directly.

### Why getters stay safe with `int` and `String`, but not with `List`

If a getter returns `int`, Java copies the number by value—changing the caller's copy cannot touch the object's field. Returning `String` is also safe because `String` is immutable. The trap is returning a mutable internal object like a `List` or `StringBuilder` directly: the caller can run `.add()` or `.clear()` on it and mutate your object's private state behind your back. Always return a copy or an unmodifiable view for mutable collections.

| | Direct field access | `private` field + validated method |
| --- | --- | --- |
| Who can write | Any caller with a reference | Only the class itself via gatekeeper methods |
| Example | `card.marks = 140;` succeeds silently | `paper.setMarks(140)` returns `false` |
| State guarantee | None—any invalid value sticks | Invariants hold on every write |
| Common pitfall | Putting checks only in `main` | Writing a blind setter (`marks = incoming`) |

## Example

First, `Wallet` blocks direct writes with `private` and ignores negative `add()` calls.

```java MessAccount.java run
public class MessAccount {
    public static void main(String[] args) {
        // a negative add is ignored; the field is private
        Wallet card = new Wallet(100);
        card.add(40);
        card.add(-10);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
140
```

`card` starts at `100`, `add(40)` brings it to `140`, and `add(-10)` hits `if (rupees < 0) return;` before `balance` is touched.

Next, `Subject.setMarks` enforces the `0`–`100` range and returns `boolean` feedback.

```java MarksCap.java run
public class MarksCap {
    public static void main(String[] args) {
        // 140 is rejected and the stored marks stay 86
        Subject paper = new Subject("Meera");
        System.out.println(paper.setMarks(86));
        System.out.println(paper.setMarks(140));
        System.out.println(paper.line());
    }
}

class Subject {
    private String name;
    private int marks;

    Subject(String name) {
        this.name = name;
    }

    boolean setMarks(int incoming) {
        if (incoming < 0 || incoming > 100) {
            return false;
        }
        marks = incoming;
        return true;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
true
false
Meera 86
```

`setMarks(86)` passes the range check and returns `true`, while `setMarks(140)` fails `incoming > 100`, returns `false`, and leaves `marks` at `86`. Notice that `Subject(String name)` here accepts `null` (or blank) names because it does not validate `name` yet—in production code, guard string fields too (for example, checking `name == null || name.isBlank()`).

Finally, `Wallet`'s constructor clamps a negative opening balance to `0`.

```java ClosedWallet.java run
public class ClosedWallet {
    public static void main(String[] args) {
        // a negative opening is stored as 0
        Wallet card = new Wallet(-50);
        System.out.println(card.getBalance());
        card.add(20);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
0
20
```

Because both the constructor and `add()` guard `balance`, there is no path left that can push `balance` below `0`.

### Try it yourself

After `setMarks(86)` returns `true`, you call `setMarks(-1)` and then `line()`. What does `setMarks(-1)` return, and what does `line()` print?

:::answer
`setMarks(-1)` returns `false`, and `line()` still prints `Meera 86`. Because `-1 < 0`, the guard returns early without overwriting `marks`.
:::

## Common mistakes

- Making fields `private` and then generating blind getters and setters with zero validation—that gives you boilerplate without protection.
- Putting validation checks only in `main` or a controller instead of inside the class itself, leaving other callers free to write bad data.
- Returning a mutable `List`, array, or `StringBuilder` directly from a getter, allowing callers to mutate internal state without going through your methods.
- Assuming separate top-level classes in the same `.java` file can access each other's `private` fields; `private` is scoped to the declaring class (and its nestmates—nested classes inside the same top-level class).
- Validating numeric fields like `marks` while forgetting to validate `String` parameters, which allows `null` or blank names to slip in.

## Summary

- Keep mutable fields `private` so external code cannot bypass your class's rules.
- Enforce validation in both constructors and mutator methods so invalid state can never be stored.
- `private` without validation is just boilerplate—the invariant check is what actually protects your data.
- Returning primitives (`int`) or immutable types (`String`) from getters is safe; return defensive copies for mutable objects.
- `private` restricts access to the declaring class (and its nestmates—nested classes inside the same top-level class), not separate top-level classes in the same `.java` file.

## Practice

1. A `Wallet` opens with `100`, followed by `add(40)` and `add(-10)`. What does `getBalance()` print, and why isn't it `130`?

:::answer
`140`. `add(40)` raises it to `140`, and `add(-10)` returns early before modifying `balance`.
:::

2. After `setMarks(86)` returns `true`, you call `setMarks(140)`. What does `line()` print?

:::answer
`Meera 86`. `140` is outside `0`–`100`, so `setMarks(140)` returns `false` and leaves `marks` unchanged.
:::

## Interview Q&A

:::qa
Is making fields `private` all there is to encapsulation?
---
No. `private` only hides the field; encapsulation means pairing `private` fields with methods that enforce validation and domain invariants on every read or write.
:::

:::qa
Can `main` access `card.balance` if `MessAccount` and `Wallet` are in the same `.java` file?
---
No. `private` is scoped to the declaring class (and its nestmates—nested classes inside the same top-level class), not separate top-level classes in the same `.java` file. `MessAccount` must use `card.getBalance()`.
:::

:::qa
Why is returning an `int` or `String` from a getter safe, while returning a `List` isn't?
---
`int` is returned as a copy by value and `String` is immutable, so callers cannot alter the object's state. Returning a mutable `List` lets callers call `.add()` or `.clear()` directly on internal state unless you return a defensive copy.
:::

:::qa
Where should validation live—in the controller/`main` or inside the class?
---
Inside the class (in constructors and mutators). Validating only at one call site leaves the object vulnerable whenever another caller constructs or updates it.
:::

### Say this in the interview:

- "Encapsulation keeps fields `private` and exposes domain methods that enforce invariants on every state change, including inside constructors."
- "Blindly generating public setters with no validation breaks encapsulation because invalid state can still enter the object."
- "When an internal field holds a mutable collection or array, return an unmodifiable view or defensive copy from getters."
