---
title: Sealed classes
slug: sealed-classes
section: java-core
description: Sealed classes and interfaces restrict which subtypes may extend or implement them, enabling exhaustive pattern-matching switches.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

An ordinary interface can be implemented anywhere, so a `switch` over it always needs a `default` branch that can silently swallow newly added subtypes. A `sealed` type closes the hierarchy via `permits`, letting the compiler verify that your `switch` covers every possible subtype.

Where you'll see this in a real job: modeling closed domain variants—payment states (`Paid`, `Failed`, `Refunded`), pass types (`Student`, `Staff`), or AST/command nodes.

## Definition

A **`sealed`** class or interface uses `permits` to list the exact subtypes allowed to extend or implement it.
- Every permitted subtype must be `final`, `sealed`, or `non-sealed` (`record` types are implicitly `final`).
- Exhaustive `switch` expressions over a sealed type need **no `default` branch**.
- Pattern arms (`case Student s -> s.name()`) test the runtime type and bind a typed variable without manual casts.

## How it works

### 1. Declaring a Sealed Hierarchy

```text
sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {} // implicitly final
record Staff(String desk) implements Pass {}   // implicitly final
```

Unlisted classes fail to compile if they try to implement `Pass`. Non-record permitted classes must explicitly declare `final`, `sealed`, or `non-sealed` (which reopens that branch).

### 2. Exhaustive Pattern Switches

Because the compiler knows `Student` and `Staff` are the only `Pass` subtypes, a `switch` covering both needs no `default`. Adding a third permitted type later immediately flags every `switch` at compile time until you handle it.

| | Sealed interface | Open interface | Pattern arm |
| --- | --- | --- | --- |
| What it is | Closed subtype list (`permits`) | Anyone can implement | Type test + variable bind |
| Syntax | `sealed interface Pass permits A, B` | `interface Pass` | `case Student s -> s.name()` |
| Exhaustive switch | Yes, no `default` needed | Requires `default` | Scoped to its own arm |
| Common pitfall | Adding `default` and hiding gaps | Unnoticed new implementations | Manual casting after match |

Which one should you pick? Seal types with a fixed, known set of variants; leave plugin/callback interfaces open.

## Example

First, switch exhaustively on `Pass` to extract each subtype's label with pattern matching.

```java SealedPass.java run
public class SealedPass {
    public static void main(String[] args) {
        // every permitted type is named
        Pass pass = new Student("Meera");
        System.out.println(label(pass));
        System.out.println(label(new Staff("gate")));
    }
    static String label(Pass pass) {
        return switch (pass) {
            case Student student -> student.name();
            case Staff staff -> staff.desk();
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
Meera
gate
```

Next, compute fees over the same closed hierarchy without needing `default`.

```java SealedFee.java run
public class SealedFee {
    public static void main(String[] args) {
        // the switch names every permitted type
        System.out.println(fee(new Student("Meera")));
        System.out.println(fee(new Staff("gate")));
    }
    static int fee(Pass pass) {
        return switch (pass) {
            case Student student -> 40;
            case Staff staff -> 0;
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
40
0
```

### Try it yourself

What do `label(new Student("Meera"))` and `label(new Staff("gate"))` print?

:::answer
`Meera`, then `gate`. Each pattern arm binds its typed variable (`student` or `staff`) and returns its field without a cast or `default` branch.
:::

## Common mistakes

- **Omitting `final`/`sealed`/`non-sealed` on permitted classes:** Only `record` is implicitly `final`; regular permitted classes must pick one.
- **Adding a `default` branch on a sealed switch:** It hides missing arms if you add a new permitted subtype later.
- **Implementing without `permits`:** Any unlisted class attempting to implement a `sealed` interface fails to compile.
- **Manual casting in pattern arms:** `case Student s` already binds `s` as a `Student`.

## Summary

- `sealed` + `permits` restricts inheritance to an explicit list of subtypes.
- Permitted subtypes must be `final`, `sealed`, or `non-sealed` (records are implicitly `final`).
- Exhaustive `switch` expressions over sealed types require no `default` branch.
- Pattern arms (`case Student s -> ...`) test the type, bind the variable, and prevent fall-through.
- Adding a new permitted subtype produces compile errors in every switch until handled.

Next, you can combine records, file storage, and thread-safe counters into a complete backend service.

## Practice

1. `label` switches on `new Student("Meera")` and `new Staff("gate")`. What is printed, and why is no `default` branch needed?

:::answer
`Meera`, then `gate`. Because `Pass` is `sealed` and permits only `Student` and `Staff`, the compiler verifies exhaustiveness without `default`.
:::

2. `fee` returns `40` for `Student` and `0` for `Staff`. What are the two output lines?

:::answer
`40`, then `0`.
:::

## Interview Q&A

:::qa
What does a sealed interface change compared to an ordinary interface?
---
An ordinary interface can be implemented by any class anywhere, whereas a `sealed` interface explicitly lists its allowed subtypes via `permits`. Unlisted classes cannot implement it.
:::

:::qa
Why is there no default branch in the switch?
---
Because `Pass` is sealed, the compiler knows `Student` and `Staff` are the only possible subtypes. Covering both is exhaustive, and omitting `default` ensures any future subtype triggers a compile error until handled.
:::

:::qa
What are the three allowed modifiers on a permitted subtype?
---
`final` (no further subclasses; implicit for `record`), `sealed` (with its own `permits` list), or `non-sealed` (reopens that branch for arbitrary subclassing).
:::

:::qa
What does case Student student -> ... do?
---
It matches when the runtime object is a `Student` and binds the typed variable `student` within that arm's scope, eliminating manual casts and fall-through.
:::