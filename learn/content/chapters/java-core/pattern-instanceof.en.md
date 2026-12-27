---
title: "Pattern instanceof"
slug: pattern-instanceof
section: java-core
description: "instanceof String name tests the type and binds name in one step, eliminating unsafe manual casts."
tags: ["instanceof", "pattern", "java-16"]
code: java
template: concept
---

## Why it matters

Have you ever written an `instanceof` check and immediately thought, "Why am I repeating the exact same type name on the very next line just to cast it?" In older Java, you had to ask the runtime `if (value instanceof String)` and then manually write `String name = (String) value;`. That looks harmless in a two-line snippet, until someone changes the `if` condition during a refactor and forgets to update the cast—at which point the code still compiles cleanly and then blows up at runtime with a `ClassCastException`.

Pattern matching for `instanceof` fixes this annoyance at the language level so the compiler guarantees the check and the variable type can never drift apart.

## Definition

**Pattern matching for `instanceof`** (finalized in **Java 16** and part of **Java 17 LTS**) lets you test an object's type and declare a typed local variable in a single expression.

When you write `if (value instanceof String name)`, two things happen together: Java checks whether `value` is actually a `String` (and not `null`), and if that check succeeds, it binds `name` as a `String` right inside the matching branch. If the check fails, `name` is never bound and the `if` body is skipped.

## How it works

### Checking and binding in one step

Think of `instanceof String name` as telling the compiler: "If `value` is a `String`, hand it to me as `name`." You don't write `(String) value` anywhere:

```java
Object payload = "Meera";
if (payload instanceof String name) {
    System.out.println(name.toUpperCase()); // name is already a String
}
```

Because `name` is already bound by the time Java evaluates the right side of `&&`, you can even chain a condition onto the same `if` line:

```java
if (payload instanceof String name && !name.isBlank()) {
    System.out.println(name);
}
```

Notice why `&&` works here: the right-hand side only runs if `payload instanceof String name` was `true`, so `name` is guaranteed to exist. The rule for `||` is the mirror image: its right side runs only when the left side is `false`. So `payload instanceof String name || name.isBlank()` does not compile (`cannot find symbol`), because a `false` left side means the match failed. But `!(payload instanceof String name) || name.isBlank()` *is* legal, because there a `false` left side means the match succeeded. The binding is in scope wherever the compiler can prove the pattern matched—`||` is not banned, it just needs the negated form.

### Flow scoping and why `else` rejects `name`

Here's the catch that trips people up at first: `name` does not follow normal block scoping—it uses **flow scoping**. That means `name` is only in scope in places where the compiler can *prove* the pattern matched.

Inside the `if` body, the match succeeded, so `name` is alive. Inside the `else` body, the match failed, so trying to print `name` there is a compile error. Flip that around with an early return—`if (!(obj instanceof String s)) return;`—and `s` stays in scope for the entire rest of the method, because the only way execution reaches the next line is if `obj` *was* a `String`.

And what about `null`? Just like classic `instanceof`, `null instanceof String name` safely evaluates to `false` without throwing `NullPointerException`, and binds nothing. Under the hood, the JVM runs the exact same type check as before—so don't expect a speed boost; the real win is compile-time safety and cleaner `equals()` or event-handler code.

| | Pattern `instanceof` | `instanceof` + manual cast |
| --- | --- | --- |
| What it is | Type test and variable binding in one step | Type test on one line, cast on the next |
| Syntax | `instanceof String name` | `instanceof String` then `(String) value` |
| Scope | `name` exists only where the check succeeds | Cast variable can be misused or mismatched |
| Runtime cost | Same type test, no explicit source cast (compiler/JVM still checks and binds) | Same type test, redundant source cast |
| Common pitfall | Referencing `name` inside `else` | Checking `Integer` but casting to `String` |

In any Java 16+ codebase, reach for pattern `instanceof` by default so the compiler enforces that the check and the variable type always agree.

## Example

First, bind a `String` from an `Object` reference in one step.

```java NameBind.java run
public class NameBind {
    public static void main(String[] args) {
        // instanceof binds the name when the value is a String
        Object value = "Meera";
        if (value instanceof String name) {
            System.out.println(name);
        }
    }
}
```

**Expected output**

```output
Meera
```

Because `value` holds `"Meera"`, the pattern matches, binds `name` as a `String`, and prints it without any manual `(String)` cast.

Next, trace what happens when `value` holds an `Integer` instead.

```java OtherBind.java run
public class OtherBind {
    public static void main(String[] args) {
        // an Integer is not a String, so the else prints other
        Object value = Integer.valueOf(4);
        if (value instanceof String name) {
            System.out.println(name);
        } else {
            System.out.println("other");
        }
    }
}
```

**Expected output**

```output
other
```

`Integer.valueOf(4)` fails the `String` check, so Java skips the `if` body, enters `else`, and prints `other` (`name` does not exist in that `else` block).

### Try it yourself

If `value` is `null`, does `value instanceof String name` throw `NullPointerException`, and why can't you use `name` inside the `else` branch?

:::answer
It evaluates to `false` without throwing `NullPointerException`, and binds nothing. Inside `else`, `name` is out of scope because the compiler cannot guarantee `value` is a `String` there.
:::

## Common mistakes

- Claiming in an interview that pattern `instanceof` was introduced in Java 17—it was finalized in **Java 16** (March 2021) and carried into Java 17 LTS.
- Trying to read `name` inside the `else` block, where flow scoping keeps it out of scope because the pattern failed.
- Leaving a redundant `(String) value` cast inside the `if` body after already binding `name`.
- Expecting `null instanceof String name` to throw `NullPointerException`—it safely evaluates to `false`.
- Assuming pattern `instanceof` runs faster than classic `instanceof`; the bytecode type test is the same, and the benefit is safety.

## Summary

- `instanceof String name` tests the type and binds `name` in a single step.
- When `value` is `"Meera"`, `name` is bound as `String` inside the `if` branch.
- When `value` is an `Integer` or `null`, the pattern returns `false` and enters `else`.
- Flow scoping keeps `name` out of `else`, preventing uninitialized or unsafe access.
- Finalized in Java 16 (March 2021) and standard across Java 17+ backend codebases.

## Practice

1. What does `NameBind` print, and why is there no separate cast?

:::answer
It prints `Meera`. The pattern `value instanceof String name` checks the type and binds `name` as a `String` in one step, removing the redundant `(String)` cast.
:::

2. Why does `OtherBind` print `other`, and why won't `name` compile inside `else`?

:::answer
`Integer.valueOf(4)` is not a `String`, so the pattern fails and the `else` block prints `other`. `name` is out of scope in `else` because the check did not prove `value` is a `String`.
:::

## Interview Q&A

:::qa
What does pattern instanceof do that the old cast approach does not?
---
It combines the type check and variable binding into one step (`instanceof String name`). You avoid repeating the type name, eliminate mismatched-cast `ClassCastException` bugs, and restrict `name` strictly to scopes where the check succeeded.
:::

:::qa
Why is name not available in the else branch?
---
Java uses flow scoping for pattern variables: `name` is only in scope where the compiler can prove the pattern matched. In `else`, the match failed, so `name` is undefined.
:::

:::qa
Is pattern matching for instanceof a Java 16 or Java 17 feature?
---
It was finalized in Java 16 (March 2021) and included in Java 17 LTS (September 2021). Java 17 teams expect you to use it, and it's good to state clearly in interviews that it originated in Java 16.
:::

:::qa
How does pattern instanceof handle null, and is it faster than classic instanceof?
---
`null instanceof String name` evaluates to `false` without throwing `NullPointerException` and binds nothing. Runtime speed is identical to classic `instanceof`; the benefit is compile-time safety and cleaner code.
:::

### Say this in the interview:

- "Pattern matching for `instanceof` (`if (obj instanceof String s)`) tests the type, casts, and binds `s` in one step without a manual `(String)` cast."
- "Flow scoping makes the pattern variable usable in `&&` guards (`obj instanceof String s && !s.isBlank()`) and even after an early-return `if (!(obj instanceof String s)) return;`."
- "For `null`, `instanceof` always evaluates to `false` without throwing `NullPointerException`."
