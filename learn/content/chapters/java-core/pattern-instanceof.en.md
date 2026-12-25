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

With the older `instanceof`, you check the type on one line and write a manual cast on the next. If the check and cast ever drift apart, the code compiles and throws `ClassCastException` at runtime.

Where you'll see this in a real job: handling heterogeneous event payloads, deserialized `Object` fields, or `equals()` implementations without repeating type names.

## Definition

**Pattern matching for `instanceof`** checks an object's type and binds a local variable in one step.
- Finalized in **Java 16** (March 2021) and included in **Java 17 LTS**.
- If `value instanceof String name` succeeds, `name` is already typed as `String` inside the matching branch.
- If the check fails (or `value` is `null`), `name` is not bound and the `if` body is skipped.

## How it works

### 1. Single-Step Check and Bind

Older code repeats the type twice: `if (value instanceof String)` followed by `(String) value`. Pattern matching removes the second cast completely:

```text
Object payload = "Meera";
if (payload instanceof String name) {
    System.out.println(name.toUpperCase()); // name is already String
}
```

You can also combine the binding with an extra condition using `&&`:

```text
if (payload instanceof String name && !name.isBlank()) {
    System.out.println(name);
}
```

### 2. Scoping and `null` Handling

- **Flow scoping:** `name` is only in scope where the compiler can prove the pattern matched. Using `name` inside the `else` block causes a compile error.
- **Early-return scoping:** If you negate the check (`if (!(obj instanceof String s)) return;`), `s` stays in scope for the rest of the method.
- **Safe on `null`:** `null instanceof String name` evaluates to `false` without throwing `NullPointerException`, and binds nothing.
- **Same runtime cost:** Under the hood, it runs the exact same type check as the older `instanceof`—the win is compile-time safety, not speed.

| | Pattern `instanceof` | `instanceof` + manual cast |
| --- | --- | --- |
| What it is | Type test and variable binding in one step | Type test on one line, cast on the next |
| Syntax | `instanceof String name` | `instanceof String` then `(String) value` |
| Scope | `name` exists only where the check succeeds | Cast variable can be misused or mismatched |
| Runtime cost | Same type test, zero extra cast | Same type test, redundant cast |
| Common pitfall | Referencing `name` inside `else` | Checking `Integer` but casting to `String` |

Which one should you pick? Always use pattern `instanceof` in Java 16+ codebases so the compiler enforces that the check and the variable type match.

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

- Because `value` is a `String`, `name` is bound and printed without a manual `(String)` cast.

Next, see what happens when `value` holds an `Integer` instead.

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

- `Integer.valueOf(4)` fails the `String` check, so execution enters `else` and prints `other` (`name` is out of scope there).

### Try it yourself

If `value` is `null`, does `value instanceof String name` throw `NullPointerException`, and why can't you use `name` inside the `else` branch?

:::answer
It evaluates to `false` without throwing `NullPointerException`, and binds nothing. Inside `else`, `name` is out of scope because the compiler cannot guarantee `value` is a `String` there.
:::

## Common mistakes

- **Claiming it launched in Java 17:** It was finalized in Java 16 and carried into Java 17 LTS.
- **Using `name` in `else`:** The binding is out of scope when the pattern fails.
- **Keeping a manual cast:** Writing `(String) value` after `instanceof String name` defeats the purpose.
- **Expecting `NullPointerException` on `null`:** `null instanceof String name` safely returns `false`.
- **Assuming it's faster:** Performance is identical to classic `instanceof`; the benefit is safety and readability.

## Summary

- `instanceof String name` tests the type and binds `name` in a single step.
- When `value` is `"Meera"`, `name` is bound as `String` inside the `if` branch.
- When `value` is an `Integer` or `null`, the pattern returns `false` and enters `else`.
- Flow scoping keeps `name` out of `else`, preventing uninitialized or unsafe access.
- Finalized in Java 16 (March 2021) and standard across Java 17+ backend codebases.

Next, `Virtual threads` shows how `Thread.startVirtualThread` and `join` simplify high-concurrency I/O.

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
