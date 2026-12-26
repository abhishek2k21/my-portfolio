---
title: Optional
slug: optional
section: java-core
description: Optional explicitly models a value that may be present or empty, replacing silent null returns with safe unwrapping.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

When a lookup method returns `null` for a missing record, nothing in the method signature warns the caller. Everything compiles cleanly, and then three methods downstream your app crashes with a `NullPointerException`.

`Optional` puts that possibility right in the return type. Instead of quietly handing back `null`, a method returns an `Optional<T>` box that may hold a value or be empty, forcing the caller to decide what happens in the missing case.

## Definition

An **`Optional<T>`** is an immutable container holding either one non-null value or nothing (`Optional.empty()`).

You create one in two ways depending on whether `null` is possible:
- `Optional.of(val)` wraps a value that must never be `null`—if `val` is `null`, it fails immediately with `NullPointerException`.
- `Optional.ofNullable(val)` wraps `val` if non-null, or returns `Optional.empty()` when `val` is `null`.

Once you have an `Optional`, you unwrap it safely with `orElse(...)`, `orElseGet(...)`, or `orElseThrow(...)`.

## How it works

### Tracing `orElse` vs. `orElseGet`

This is the single most common `Optional` trap in production code. Look at these two lines when `opt` already contains `"Meera"`:

```text
String name = opt.orElse("guest");                // fine for cheap constants
String user = opt.orElseGet(() -> loadDefault()); // lazy: skips loadDefault() if present
```

Because `orElse(...)` is a normal Java method call, its argument is evaluated **before** `orElse` even checks whether the `Optional` is full or empty. If you write `opt.orElse(loadDefault())`, Java calls `loadDefault()` every single time—even when `"Meera"` is right there inside `opt`.

`orElseGet(supplier)` fixes this because it accepts a `Supplier` lambda. Java only invokes `supplier.get()` if `opt` is actually empty; when `"Meera"` is present, `loadDefault()` never runs at all. And never call raw `.get()` without checking first—if the `Optional` is empty, `.get()` throws `NoSuchElementException`, which puts you right back in the same crash-prone world as `null`.

### Unwrapping options and design rules

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| What it does | Returns value or eager default | Returns value or lazy supplier | Returns value or throws |
| Syntax | `opt.orElse("guest")` | `opt.orElseGet(() -> "guest")` | `opt.get()` |
| When to use | Cheap constants | DB/API calls, object creation | Avoid in new code |
| Common pitfall | Passing expensive calls to `orElse` | Wrapping constants unnecessarily | Throwing `NoSuchElementException` |

Keep `Optional` strictly as a **method return type** (such as repository `findById(...)` or `stream.findFirst()`). Do not use it for class fields or method parameters—if a caller can pass `null` for an `Optional` parameter itself, you end up with two ways to represent "missing" plus extra wrapper overhead.

## Example

First, unwrap a present `Optional` and an empty `Optional` with `orElse` and `orElseGet`.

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

Next, see `orElseGet` skip the supplier when a value is present.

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

### Try it yourself

Compare `Optional.empty().orElse("guest")` and `Optional.of("Meera").orElse("guest")`. Which one prints `"guest"`?

:::answer
`Optional.empty().orElse("guest")` prints `"guest"`, while `Optional.of("Meera").orElse("guest")` prints `"Meera"`.
:::

## Common mistakes

- Calling `.get()` blindly on an `Optional`; when it is empty, `.get()` throws `NoSuchElementException`, so use `orElse`, `orElseGet`, or `orElseThrow` instead.
- Passing a database query or object creation into `orElse(...)`, which evaluates eagerly even when a value is already present—switch to `orElseGet(...)` for anything non-trivial.
- Using `Optional` as a class field or method parameter, which invites `null` `Optional` references and unnecessary wrapper allocations.
- Calling `Optional.of(val)` when `val` might be `null`; `of(...)` throws `NullPointerException` immediately, whereas `Optional.ofNullable(val)` converts `null` into `Optional.empty()`.

## Summary

- `Optional<T>` explicitly models a return value that may be present or empty.
- `Optional.of(val)` rejects `null` immediately; `Optional.ofNullable(val)` turns `null` into `Optional.empty()`.
- `orElse(val)` evaluates its fallback eagerly; use it only for cheap constants.
- `orElseGet(supplier)` evaluates its fallback lazily, running only when empty.
- Avoid raw `get()` and avoid using `Optional` as a field or parameter type.

Next, `LocalDate` and `LocalTime` model dates and times cleanly without `java.util.Date` mutability bugs.

## Practice

1. What do `Optional.of("Meera").orElse("guest")` and `Optional.empty().orElse("guest")` return?

:::answer
`"Meera"` and `"guest"`.
:::

2. An `Optional` is empty and you pass `() -> "guest"` to `orElseGet`. Does the supplier run, and what is printed?

:::answer
Yes, the supplier runs and `"guest"` is printed.
:::

## Interview Q&A

:::qa
Why return Optional instead of null?
---
Returning `null` lets callers forget null checks and fail later with `NullPointerException`. `Optional` encodes absence in the return type and forces safe unwrapping via `orElse`, `orElseGet`, or `orElseThrow`.
:::

:::qa
What is the difference between orElse and orElseGet?
---
`orElse(value)` always evaluates `value` even if the `Optional` is non-empty. `orElseGet(supplier)` only invokes the `Supplier` lambda when the `Optional` is empty, avoiding unnecessary work.
:::

:::qa
Why should Optional not be used as a field or method parameter?
---
`Optional` is designed as a return type. Using it for fields or parameters allows callers to pass `null` for the `Optional` itself, creating two representations of absence and adding wrapper overhead.
:::

:::qa
When should you use Optional.of vs Optional.ofNullable?
---
Use `Optional.of(val)` when `val` must never be `null` (it fails fast with `NullPointerException`). Use `Optional.ofNullable(val)` when `val` might legitimately be `null` (e.g., wrapping a legacy API return).
:::
