---
title: Encapsulation
slug: encapsulation
section: java-core
description: Keep fields private and expose controlled methods that enforce validation rules on every write.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

A public `balance` field lets any caller write `card.balance = -10`, corrupting state before any check can stop it. Making fields `private` closes direct writes so methods like `add()` or `setMarks()` act as gatekeepers that reject invalid inputs.

Where you'll see this in a real job: enforcing domain invariants in entities and services—like preventing negative account balances, capping retry counts, or validating `0`–`100` score ranges.

## Definition

**Encapsulation** bundles data (`private` fields) with the methods that control access to it, enforcing invariants on every write.
- **`private` fields:** Only code inside the declaring class can read or modify them directly.
- **Validation in methods/constructors:** Every entry point that writes state checks rules first (ignoring or rejecting invalid values).
- **Safe getters:** Returning primitives or immutable types (`int`, `String`) prevents callers from mutating internal state.

## How it works

### 1. `private` Is the Lock, Validation Is the Rule

Making a field `private` and writing a setter that blindly assigns `this.marks = marks` still lets `140` slip through. Real encapsulation puts the guard inside every write path:

```text
Wallet(int opening) {
    this.balance = Math.max(0, opening); // clamp negative opening balance
}

void add(int rupees) {
    if (rupees < 0) return;              // reject negative top-up
    balance += rupees;
}
```

- **Two valid styles:** `Wallet.add` silently returns on invalid input; `Subject.setMarks` returns `false` so the caller knows the update failed.
- **Same-file classes are still outside:** Even if `MessAccount` and `Wallet` live in the same `.java` file, `MessAccount` cannot touch `card.balance` directly.

### 2. Safe Getters & Immutability

Returning an `int` passes a copy by value, and returning a `String` is safe because `String` is immutable. Never return a mutable internal object (like a `StringBuilder` or raw `List`) directly from a getter—return a copy or unmodifiable view instead.

### 3. Public Field vs Private Field + Validated Method

| | Public field | `private` field + validated method |
| --- | --- | --- |
| What it is | Any class can write directly | Only the class writes via gatekeeper methods |
| Syntax | `card.marks = 140;` | `paper.setMarks(140)` returns `false` |
| When to use | Never for guarded domain state | Balances, scores, statuses with invariants |
| Common pitfall | Invalid values stored silently | Writing a blind setter (`marks = incoming`) |

Which one should you pick? Always make mutable state `private` and enforce rules in constructors and mutator methods.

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

- `add(40)` updates `balance` to `140`, while `add(-10)` returns early before touching `balance`.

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

- `140` fails the range check, returns `false`, and leaves `marks` at `86`.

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

- Both the constructor and `add()` enforce the non-negative invariant so `balance` can never go below `0`.

### Try it yourself

After `setMarks(86)` returns `true`, you call `setMarks(-1)` and then `line()`. What does `setMarks(-1)` return, and what does `line()` print?

:::answer
`setMarks(-1)` returns `false`, and `line()` still prints `Meera 86`. Because `-1 < 0`, the guard returns early without overwriting `marks`.
:::

## Common mistakes

- **Blind setters:** Making a field `private` but writing `this.marks = marks;` with no validation.
- **Validating only in `main`:** Callers in other classes or endpoints can bypass it; put checks inside the entity/class itself.
- **Exposing mutable internals:** Returning a mutable `List` or `StringBuilder` from a getter lets callers mutate internal state.
- **Expecting same-file access:** `private` is class-scoped, not file-scoped; `main` in another class in the same file cannot read `private` fields.

## Summary

- Keep mutable fields `private` so external code cannot bypass your rules.
- Route all updates through constructors and methods that validate inputs before writing.
- `private` without validation is just extra boilerplate—the invariant check is what protects state.
- Return primitives or immutable objects (`String`) from getters; copy mutable collections before returning.
- `private` restricts access to the declaring class, even for other classes in the same file.

Next, `Inheritance` introduces `extends` for reusing parent behavior—while keeping a parent's `private` fields hidden from child classes.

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
No. `private` is scoped to the declaring class, not the `.java` file. `MessAccount` must use `card.getBalance()`.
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
