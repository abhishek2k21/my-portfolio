---
title: Sealed classes
slug: sealed-classes
section: java-core
description: Sealed classes and interfaces restrict which subtypes may extend or implement them, enabling exhaustive pattern-matching switches.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

With a normal Java interface, any class in any package can implement it tomorrow. Because the compiler can never know the full list of implementations, any `switch` over that interface forces you to write a `default` branch—and that `default` branch can silently swallow a newly added subtype instead of warning you. Java 17's `sealed` classes and interfaces close the hierarchy with `permits`, letting `javac` verify that your `switch` handles every single possible subtype.

## Definition

A **`sealed`** class or interface uses a `permits` clause to declare the exact list of subtypes allowed to extend or implement it.

Every permitted subtype must explicitly choose one of three modifiers: `final` (no further subclassing, which `record` and plain `enum` without constant-specific class bodies get automatically), `sealed` (continues the closed list), or `non-sealed` (reopens that branch). Because the hierarchy is closed and known at compile time, pattern-matching `switch` expressions (`case Student s -> s.name()`, finalized in **Java 21** after previews in 17–20) over a sealed type need **no `default` branch**, and they test and bind the typed variable without manual casts.

## How it works

### Closing the hierarchy with `permits`

```java
sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {} // implicitly final
record Staff(String desk) implements Pass {}   // implicitly final
```

If some unrelated class `Guest` tries to write `implements Pass`, `javac` rejects it immediately because `Guest` isn't in the `permits` list. Notice also why permitted classes must declare `final`, `sealed`, or `non-sealed`: without that rule, someone could subclass a permitted class and sneak a new unpermitted type into the hierarchy through the back door. Records and plain `enum`s are already `final` by definition, so they satisfy the rule automatically. Note that `sealed` types were finalized in **Java 17**, while exhaustive pattern-matching `switch` over sealed hierarchies was finalized in **Java 21** (preview in 17–20).

### How `javac` checks exhaustive pattern switches

Because the compiler knows `Student` and `Staff` are the only two types that can ever implement `Pass`, a `switch (pass)` covering both needs no `default` branch. Even better, if you add `permits Student, Staff, Visitor` six months later, every exhaustive `switch (pass)` without a `default` branch across your codebase immediately fails to compile until you handle `Visitor`.

| | Sealed interface | Open interface | Pattern arm |
| --- | --- | --- | --- |
| What it is | Closed subtype list (`permits`) | Anyone can implement | Type test + variable bind |
| Syntax | `sealed interface Pass permits A, B` | `interface Pass` | `case Student s -> s.name()` |
| Exhaustive switch | Yes, no `default` needed | Requires `default` | Scoped to its own arm |
| Common pitfall | Adding `default` and hiding gaps | Unnoticed new implementations | Manual casting after match |

In each arm, `case Student student -> student.name()` does two things in one step: it checks `pass instanceof Student` at runtime and binds `student` with type `Student` inside that arm. Seal domain models that have a fixed set of variants (like payment states or pass types), and leave open interfaces for plugins or callbacks.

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

- Forgetting `final`, `sealed`, or `non-sealed` on a regular permitted class—only `record` types and plain `enum`s (without constant-specific class bodies) are implicitly `final`.
- Adding a `default` branch to a `switch` over a sealed type, which hides missing cases if you add a new permitted subtype later.
- Trying to implement a `sealed` interface from an unlisted class that is not named in `permits`.
- Writing manual casts inside a pattern arm when `case Student s` has already bound `s` as a `Student`.

## Summary

- `sealed` + `permits` restricts inheritance to an explicit list of subtypes.
- Permitted subtypes must be `final`, `sealed`, or `non-sealed` (records and plain enums are implicitly `final`).
- Exhaustive `switch` expressions over sealed types require no `default` branch.
- Pattern arms (`case Student s -> ...`) test the type, bind the variable, and prevent fall-through.
- Adding a new permitted subtype produces compile errors in every exhaustive switch without a `default` branch until handled.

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
`final` (no further subclasses; implicit for `record` and plain `enum`), `sealed` (with its own `permits` list), or `non-sealed` (reopens that branch for arbitrary subclassing).
:::

:::qa
What does case Student student -> ... do?
---
It matches when the runtime object is a `Student` and binds the typed variable `student` within that arm's scope, eliminating manual casts and fall-through.
:::

### Say this in the interview:

- "A `sealed` class or interface (Java 17) restricts inheritance using `permits`, and every permitted subtype must be `final`, `sealed`, or `non-sealed` (records and enums are implicitly final)."
- "Exhaustive pattern matching over `sealed` hierarchies in `switch` expressions without a `default` branch became final in Java 21."
- "Adding a new permitted subtype breaks compile-time exhaustive switches (those without `default`), forcing you to handle the new case explicitly."
