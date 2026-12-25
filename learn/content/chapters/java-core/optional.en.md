---
title: Optional
slug: optional
section: java-core
description: Optional explicitly models a value that may be present or empty, replacing silent null returns with safe unwrapping.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

Returning `null` for a missing record lets callers forget a null check and crash with a `NullPointerException` far downstream. `Optional` forces callers to handle the missing case explicitly at the call site.

Where you'll see this in a real job: repository `findById(...)` methods, config lookups, or stream terminal calls like `findFirst()`.

## Definition

An **`Optional<T>`** is a container holding either a single non-null value or nothing (`Optional.empty()`).
- `Optional.of(val)` wraps a non-null value and throws `NullPointerException` immediately if `val` is `null`.
- `Optional.ofNullable(val)` wraps `val`, or returns `Optional.empty()` if `val` is `null`.
- Unwrap safely with `orElse(...)`, `orElseGet(...)`, or `orElseThrow(...)`.

## How it works

### 1. `orElse` vs. `orElseGet`

`orElse(defaultVal)` evaluates `defaultVal` **eagerly**—even when the `Optional` already holds a value. That is fine for a constant like `"guest"`, but wasteful for a database call or object allocation.

`orElseGet(supplier)` is **lazy**—the `Supplier` lambda runs only when the `Optional` is empty:

```text
String name = opt.orElse("guest");                // fine for cheap constants
String user = opt.orElseGet(() -> loadDefault()); // lazy: skips loadDefault() if present
```

Never call `.get()` blindly on an `Optional`—it throws `NoSuchElementException` when empty.

### 2. Design Rules

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| What it does | Returns value or eager default | Returns value or lazy supplier | Returns value or throws |
| Syntax | `opt.orElse("guest")` | `opt.orElseGet(() -> "guest")` | `opt.get()` |
| When to use | Cheap constants | DB/API calls, object creation | Avoid in new code |
| Common pitfall | Passing expensive calls to `orElse` | Wrapping constants unnecessarily | Throwing `NoSuchElementException` |

Use `Optional` strictly as a **method return type**, never as a class field or method parameter (a `null` `Optional` defeats the purpose).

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

- **Calling `get()` without checking:** Throws `NoSuchElementException` on an empty `Optional`; prefer `orElse`, `orElseGet`, or `orElseThrow`.
- **Passing expensive work to `orElse(...)`:** The argument is evaluated even when a value is present; use `orElseGet(...)`.
- **Using `Optional` in fields or parameters:** Allows a `null` `Optional` reference and adds unnecessary wrapper overhead.
- **Calling `Optional.of(null)`:** Throws `NullPointerException` immediately; use `Optional.ofNullable(...)` for legacy nullable values.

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