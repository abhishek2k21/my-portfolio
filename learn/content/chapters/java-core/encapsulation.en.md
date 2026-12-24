---
title: Encapsulation
slug: encapsulation
section: java-core
description: Fields stay private. The outside changes them only through methods that keep the rules.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

A card with a public balance lets any line of code write `-10`, turning the wallet negative before any method gets a chance to refuse it. Marking the field `private` closes that direct access so `add` becomes the only door, where a negative top-up can be ignored. Interviewers want to see that validation rule inside the setter, not just the `private` keyword by itself. Where you'll see this in a real job: keeping exam marks between 0 and 100 even when a user or form submits `140`.

## Definition

Encapsulation keeps an object's data hidden inside `private` fields and forces outside code to go through methods that enforce rules before writing. The English term is encapsulation.

For example, if a wallet opens at `100` and runs `add(40)` followed by `add(-10)`, the negative call does nothing and `getBalance()` returns `140`.

## How it works

### private is the lock, not the idea

A `private int balance` field can only be read or written by code inside the `Wallet` class. Even though `main` is in the same file, it is a separate class, so `card.balance = -10` will not compile. We left fields open in the Classes chapter so early examples were easy to see, and now we close that door.

Simply making a field `private` and writing a setter that blindly assigns whatever it receives is just a longer path to the same bug. Real encapsulation is the validation rule inside the method: `add` returns immediately if `rupees < 0` so the field stays untouched, and the constructor handles a negative opening balance by storing `0`. For `Subject`, `setMarks` returns a `boolean` (`false`) and leaves the previous marks unchanged when the input is outside `0` to `100`, letting the caller know the update was rejected. A silent `return` in `Wallet` works fine when no flag is needed, so pick whichever style fits your use case.

When `getBalance()` returns an `int`, the caller receives a copy of that number (following the pass-by-value rule from the Methods chapter), so modifying a local `int` afterward never affects the field. Returning an `int` or a `String` is safe because neither can be mutated by the caller—a `String` cannot have its characters edited. By contrast, a getter that returned a mutable builder object would expose the object's internal state.

### What stays public

The class itself, its constructor (so `new Wallet(100)` works), and the methods meant for outside callers (`add`, `getBalance`, `setMarks`, `line`) remain accessible without `private`. You can also mark helper methods `private` when only the class itself should call them, though this chapter does not need one.

Other classes in the same file count as outside code, so `MessAccount` cannot reference `balance` directly and must call `getBalance()`. In the next chapter (Inheritance), you will see `extends`, and even a child class cannot see a parent's `private` field—we will cover `protected` later in the Packages and Access chapter.

| | public field | private field and a method |
| --- | --- | --- |
| What it is | Any class can write the slot | Only the class writes the slot, through a method |
| Syntax | `card.marks = 140;` | `paper.setMarks(140)` returns false |
| When to use | Almost never, once the rule exists | A balance, a score, a name the object must guard |
| Performance or memory | One write | One call, and the check |
| Common pitfall | `140` is stored and looks like a real score | A setter that assigns anything, so private changed nothing |

Which one should you pick? Whenever invalid values must be blocked, make the field `private` and enforce the rule inside the method. Making a field `private` and then assigning blindly in the setter leaves the exact same hole open with extra typing.

While the counter in the Static Members chapter stayed a shared class slot so it could be read directly, a user's balance belongs to each object and must be guarded. Encapsulation does not replace `static`; it protects each object's own rules from outside code.

## Example

Start with 100, add 40, and try adding a negative amount that should be ignored. Predict the final balance.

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

The constructor stores `100`, `add(40)` passes the check to make the balance `140`, and `add(-10)` returns before modifying the field, leaving `balance` at `140`. Because `balance` is `private`, `main` cannot touch it directly—writing `card.balance = -10` fails to compile. Real protection comes from enforcing the rule inside the method rather than relying on comments or caller discipline.

In the next example, marks must stay between `0` and `100`. Predict the boolean results and the final line.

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

`86` is within the valid range, so `setMarks(86)` stores it and returns `true`, whereas `140` fails the check, returns `false`, and leaves `marks` at `86`. The parameter is named `incoming` so it does not shadow the `marks` field. Without that `if` check, a setter doing `marks = incoming` would happily store `140` even though the field is `private`.

In the third example, a negative opening balance is clamped to zero before a valid top-up runs.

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

The constructor converts `-50` to `0` before assigning `balance`, so the wallet never holds a negative amount, and `add(20)` updates it to `20`. Every entry point that writes to `balance`—both the constructor and `add`—enforces the same rule, and `private` guarantees there is no back door around them.

Try it yourself. After `setMarks(86)` returns `true`, you call `setMarks(-1)` and then `line()`. What does `setMarks(-1)` return, and what does `line()` print?

:::answer
`setMarks(-1)` returns `false`, and `line()` still prints `Meera 86`. Because `-1` is below `0`, the method returns before assigning `marks`, leaving `86` intact—`private` blocks direct writes from `main`, and the `if` guard blocks invalid writes through the setter.
:::

## Common mistakes

- Leaving fields `public` and expecting callers to be careful.
- Making a field `private` but writing a setter that blindly assigns every value, including `140`.
- Putting validation only in `main` instead of inside the class, so future callers can bypass it.
- Returning a mutable object (such as a `StringBuilder`) from a getter, which exposes internal state to outside modification; `int` and `String` are safe.
- Trying to access `card.balance` directly from `main` and being surprised by the compile error—that error is `private` doing its job.
- Using a `static` field for each student's balance; encapsulation protects per-object state, not a single class-wide slot.

## Summary

- **Keep fields `private`:** Other classes, including `main`, cannot read or modify them directly.
- **Use methods as gatekeepers:** Methods like `add` and `setMarks` are the only entry points for updating state.
- **Enforce rules on every write:** Ignore negative top-ups and reject marks outside `0` to `100` so the previous valid value stays intact.
- **`private` alone is not enough:** A setter without validation leaves the same bug open.
- **Safe getters:** Returning an `int` passes a copy by value, and returning a `String` is safe because it is immutable.

The next chapter covers Inheritance, where a child class reuses a parent's methods via `extends`—and even a child class cannot see a parent's `private` fields.

## Practice

1. A `Wallet` opens with `100`, followed by `add(40)` and `add(-10)`. What does `getBalance()` print, and why isn't the balance `130`?

:::answer
It prints `140`. `add(40)` brings the balance from `100` to `140`, and `add(-10)` returns immediately before adding anything. A balance of `130` would only happen if a `public` field or an unguarded method allowed `-10` to be applied directly.
:::

2. After `setMarks(86)` returns `true`, you call `setMarks(140)`. What does `line()` print afterward, and what would happen if the setter had no range check?

:::answer
`line()` prints `Meera 86` because `140` fails the range check, `setMarks(140)` returns `false`, and `marks` stays `86`. Without the `if` guard, the setter would assign `140` and `line()` would print `Meera 140` even if `marks` were `private`.
:::

## Interview Q&A

:::qa
Is making a field `private` the whole of encapsulation?
---
No. `private` is just the lock that blocks direct access from other classes; true encapsulation is enforcing validation rules inside the methods that read or modify that data. A setter that assigns `marks = incoming` without checking allows invalid values like `140` through, whereas `setMarks` validates the `0`–`100` range and returns `false` when it is violated.
:::

:::qa
Why does `add(-10)` leave the balance at `140`?
---
`add` checks `if (rupees < 0)` and returns immediately before executing `balance = balance + rupees;`. Since `add(40)` had already updated the opening `100` to `140`, the balance remains `140` without throwing an exception. The constructor applies the same guard for negative opening balances by clamping them to `0`.
:::

:::qa
Can `main` read `card.balance` if `Wallet` is in the same `.java` file?
---
No. `private` restricts access to the declaring class, not the file. Because `MessAccount` and `Wallet` are separate classes, `MessAccount` cannot access `balance` directly and must call `getBalance()`.
:::

:::qa
Why is returning an `int` from `getBalance()` safe?
---
Java passes primitive values by value, so `getBalance()` returns a copy of the `int`. Modifying that copy in the caller has no effect on the object's `balance` field. Returning a `String` is also safe because `String` objects are immutable, whereas returning a mutable object like `StringBuilder` would let callers mutate the object's internal state.
:::

:::qa
Where should validation checks live?
---
Inside the class itself—specifically in every constructor and setter/mutator method that writes to the field. Putting checks only in `main` protects just one caller, whereas putting them in `Subject` and `Wallet` guarantees every caller respects the object's invariants.
:::
