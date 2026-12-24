---
title: Optional
slug: optional
section: java-core
description: An Optional may hold a value or be empty, and you handle the empty case before you use the value.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

Traditionally, a missing name was represented as `null`, and the next line that called a method on it crashed far away from where the value was lost. `Optional` makes that absence explicit as a wrapper you have to unwrap safely. Interviewers frequently ask why calling `get()` directly is a bad habit and why `orElseGet()` delays work until it is actually needed. Where you'll see this in a real job: handling a missing student name by printing `"guest"` instead of crashing with a `NullPointerException`.

## Definition

An `Optional<T>` is a container that either holds a single non-null value or is empty. You must handle the empty case before using the value inside, using methods like `orElse` or `orElseGet`. `Optional.of` rejects `null` immediately, while `Optional.empty` represents a missing value. Tiny example: `Optional.of("Meera").orElse("guest")` returns `"Meera"`, while an empty `Optional` returns `"guest"`.

## How it works

### Present and missing

`Optional.of("Meera")` wraps `"Meera"`, so `orElse("guest")` sees the value and returns `"Meera"`. However, notice that `"guest"` is still evaluated and passed as an argument before `orElse` runs. That is fine for a cheap string literal, but wasteful if the fallback is a database lookup—which is what `orElseGet` solves.

`Optional.empty()` holds nothing, so `orElse("guest")` returns `"guest"`, and `orElseGet(() -> "guest")` invokes the `Supplier` lambda only because the box is empty. When a value is present, `orElseGet` never runs the lambda at all.

Calling `get()` on an empty `Optional` throws `NoSuchElementException`, so our examples avoid it. Even if you check `isPresent()` before `get()`, you are just rewriting a manual null check with extra steps. Prefer `orElse` for a simple constant fallback and `orElseGet` when computing the fallback does real work.

### What Optional is not

`Optional` is designed as a method return type for "this might be missing," not as a class field or a method parameter. If a field or parameter has type `Optional`, someone can still pass or store `null`, giving you two different ways to represent "missing." Return an `Optional` from lookups, rather than storing it in fields or accepting it as an argument unless a library requires it.

`Optional.of(null)` throws `NullPointerException` right away, catching the bug at the source instead of ten lines later. `Optional.ofNullable(null)` safely turns `null` into `Optional.empty()`, which is useful when wrapping legacy code that still returns `null`.

Avoid nesting `Optional<Optional<String>>`—flatten it at the boundary. Stream operations like `findFirst()` also return an `Optional` (covered in the streams chapter), and the same rule applies: handle the empty case instead of calling `get()` blindly.

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| What it is | A fallback value | A fallback you compute | The value, or a throw |
| Syntax | `orElse("guest")` | `orElseGet(() -> "guest")` | `get()` |
| When to use | A cheap constant | A lookup you can skip | Almost never in new code |
| Performance or memory | The argument is built first | The supplier runs only if empty | Throws if empty |
| Common pitfall | Building an expensive fallback always | Using it for a constant you already have | Calling it on empty |

A word you already have is `orElse`. Work you might skip is `orElseGet`. Leave `get` out of the happy path.

`map` on an optional changes the value if it is present. If it is empty, the result stays empty. `filter` can turn a present value into empty. They are the same words as streams, on one element. The sample only needs `orElse` and `orElseGet`.

## Example

Here is a present name alongside an empty `Optional`. Guess the three output lines.

```java MissingName.java run
import java.util.Optional;

public class MissingName {
    public static void main(String[] args) {
        // empty stays empty until orElse
        System.out.println(Optional.of("Meera").orElse("guest"));
        Optional<String> missing = Optional.empty();
        System.out.println(missing.orElse("guest"));
        System.out.println(missing.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
guest
guest
```

The first `Optional` holds `"Meera"`, so `orElse("guest")` ignores the fallback and returns `"Meera"`. The second `Optional` is empty, so `orElse("guest")` returns `"guest"`, and on the third line `orElseGet(() -> "guest")` invokes the supplier because the box is empty. Notice we never call `get()`, which would throw `NoSuchElementException` on an empty `Optional`.

When a value is present, `orElseGet` skips calling the supplier altogether.

```java PresentName.java run
import java.util.Optional;

public class PresentName {
    public static void main(String[] args) {
        // the supplier does not run when a value is present
        Optional<String> name = Optional.of("Meera");
        System.out.println(name.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
```

Because `name` holds `"Meera"`, the supplier lambda is never invoked and `"Meera"` is printed directly.

Try it yourself: compare `Optional.empty().orElse("guest")` and `Optional.of("Meera").orElse("guest")`. Which one prints `"guest"`?

:::answer
`Optional.empty().orElse("guest")` prints `"guest"`, while `Optional.of("Meera").orElse("guest")` prints `"Meera"`. `orElse` checks whether a value is present first and uses the fallback only when the `Optional` is empty (whereas `Optional.of(null)` would throw before `orElse` ever runs).
:::

## Common mistakes

- Calling `get()` on an empty `Optional` and letting `NoSuchElementException` crash the flow.
- Passing an expensive lookup to `orElse(...)`, which evaluates it even when a value is already present.
- Using `Optional` as a class field or method parameter, which allows `null` and creates two different "missing" states.
- Calling `Optional.of(null)` instead of `Optional.ofNullable(...)` when wrapping a value that might be `null`.
- Returning `null` from a method whose return type is `Optional` instead of `Optional.empty()`.
- Nesting `Optional<Optional<String>>` instead of keeping a single flat `Optional`.

## Summary

- **Explicit absence:** `Optional` is either present or empty, preventing silent `null` bugs.
- **Optional.of:** Wraps a non-null value and rejects `null` immediately.
- **orElse:** Returns the inner value if present, or a constant fallback like `"guest"` if empty.
- **orElseGet:** Runs the fallback `Supplier` only when the `Optional` is empty.
- **Avoid raw get():** Never call `get()` without handling the empty case; prefer `orElse` or `orElseGet`.

Next, `LocalDate` and `LocalTime` represent dates and times cleanly using `of(...)` without relying on the machine's system clock.

## Practice

1. What do `Optional.of("Meera").orElse("guest")` and `Optional.empty().orElse("guest")` return?

:::answer
`"Meera"` and `"guest"`. The first `Optional` holds a value so the fallback is ignored, while the second is empty so `orElse` returns `"guest"` without throwing (unlike `get()` on an empty box).
:::

2. An `Optional` is empty and you pass `() -> "guest"` to `orElseGet`. Does the supplier run, and what is printed?

:::answer
Yes, the supplier runs and `"guest"` is printed. `orElseGet` skips the supplier only when a value is already present; if the `Optional` held `"Meera"`, the lambda would not execute and `"Meera"` would be returned.
:::

## Interview Q&A

:::qa
Why return Optional instead of null for a missing name?
---
Returning `null` makes it easy for callers to forget a null check and crash with `NullPointerException` far from the lookup. `Optional` encodes "might be missing" directly in the return type, forcing the caller to handle the empty case via `orElse` or `orElseGet`. Meanwhile, `Optional.of(null)` fails fast at the source if an unexpected `null` slips in.
:::

:::qa
What is the difference between orElse and orElseGet?
---
`orElse(value)` takes an already-evaluated fallback, so any expression passed to it runs even when the `Optional` holds `"Meera"`. `orElseGet(supplier)` takes a `Supplier` lambda that executes only when the `Optional` is empty. Use `orElse` for cheap constants like `"guest"`, and `orElseGet` for database lookups, file reads, or object construction.
:::

:::qa
Why does calling get() on an empty Optional throw?
---
`get()` asserts "I am certain a value is here," so on `Optional.empty()` it throws `NoSuchElementException`. Pairing `isPresent()` with `get()` simply recreates a manual null check, whereas `orElse`, `orElseGet`, or `map` handle both cases cleanly.
:::

:::qa
Should a class field or method parameter have type Optional?
---
Generally no. `Optional` is intended as a method return type; a field or parameter of type `Optional` can itself be `null`, creating two ways to represent absence. Store plain values (or wrap legacy `null` values with `Optional.ofNullable` at method boundaries) and return `Optional` from lookup methods.
:::

:::qa
When should you use Optional.ofNullable?
---
Use `Optional.ofNullable` at boundaries with older code that still returns `null` for missing values—`ofNullable(null)` produces `Optional.empty()`, while `ofNullable("Meera")` wraps `"Meera"`. Use `Optional.of` when a `null` would indicate a bug rather than a valid missing result.
:::
