---
title: "Builder"
slug: builder
section: java-core
description: "The Builder pattern uses named fluent setters returning this and a final build() call to construct objects clearly without positional argument bugs."
tags: ["builder", "constructor", "chain"]
code: java
template: concept
---

## Why it matters

When a constructor takes multiple `String` arguments (`new Label("medium", "cheese")`), swapping two arguments still compiles and silently produces `"cheese medium"`. A builder replaces positional parameters with named methods so every value's role is explicit at the call site.

Where you'll see this in a real job: constructing HTTP request configs, DTOs, or `HttpClient`/`UriComponentsBuilder` objects with many optional fields without telescoping constructors.

## Definition

The **Builder** pattern constructs an object step by step through named setter methods before returning the final result from `build()`.
- Each setter (`size(...)`, `cheese(...)`) stores a field and returns `this` so calls chain fluently.
- Until `build()` is called, you hold the builder—not the finished result.
- Call order of setters does not dictate the final output order; `build()` controls assembly and validation.

## How it works

### 1. Fluent Chaining & `build()`

```text
String line = new LabelBuilder()
    .size("medium")   // returns LabelBuilder (this)
    .cheese("cheese") // returns LabelBuilder (this)
    .build();         // assembles and returns final String
```

- **Compile-time safety:** Passing an unfinished `LabelBuilder` where a `String` is expected fails to compile.
- **Order independence:** Calling `.cheese("cheese").size("medium")` produces the exact same `"medium cheese"` because `build()` formats `size + " " + cheese`.
- **Validation:** If a required setter is skipped, that field stays `null` (`"null cheese"`) unless `build()` validates it.

### 2. Builder vs Positional Constructor

| | Builder | Positional constructor |
| --- | --- | --- |
| What it is | Named fluent setters + `build()` | All arguments in one positional call |
| Syntax | `.size("medium").cheese("cheese").build()` | `new Label("medium", "cheese")` |
| When to use | Multiple fields of the same type or optional fields | Few arguments with distinct types |
| Common pitfall | Forgetting `build()`, or skipping required fields | Swapping two `String` arguments silently |

Which one should you pick? Use a **builder** when you have multiple same-type or optional parameters; use a plain **constructor** when there are only 2–3 arguments with distinct types.

## Example

First, chain `size("medium")` and `cheese("cheese")` and finalize with `build()`.

```java DeskLabel.java run
public class DeskLabel {
    public static void main(String[] args) {
        // builder stores size and cheese, then joins the two words
        String line = new LabelBuilder().size("medium").cheese("cheese").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

- Each setter returns `this`, and `build()` returns `"medium cheese"`.

Next, call `cheese("cheese")` before `size("medium")`—`build()` still formats `size` first.

```java CheeseFirst.java run
public class CheeseFirst {
    public static void main(String[] args) {
        // cheese is set first; build still joins size, a space, then cheese
        String line = new LabelBuilder().cheese("cheese").size("medium").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

- Setter call order doesn't matter because `build()` always joins `size + " " + cheese`.

### Try it yourself

If you forget `build()`, what type do you hold, and what does `build()` return if `size` was never set?

:::answer
Without `build()`, the expression has type `LabelBuilder` instead of `String` (compile error if passed as a `String`). If `size` was never set, it stays `null` and `build()` returns `"null cheese"`.
:::

## Common mistakes

- **Forgetting `build()`:** Leaves you holding a `LabelBuilder` instead of the finished result.
- **Assuming setter order controls output:** `build()` dictates assembly order (`size` then `cheese`).
- **Overusing builders for 1–2 fields:** Adds boilerplate where a simple constructor is cleaner.
- **Skipping validation in `build()`:** Unset fields stay `null` unless checked in `build()`.

## Summary

- The Builder pattern uses named fluent setters returning `this` so call sites are self-documenting.
- Calling `build()` produces the final `String` (`"medium cheese"`); without `build()`, you hold `LabelBuilder`.
- Setter order does not affect output order: `.cheese(...).size(...)` still produces `"medium cheese"`.
- Builders prevent silent positional argument swaps when multiple fields share the same type (e.g., `String`).
- Use a plain constructor when arguments are few and have distinct types.

Next, `Factory` shows how to centralize `new` calls behind a factory method so callers depend only on interfaces.

## Practice

1. After calling `size("medium")` and `cheese("cheese")`, what does `build()` print?

:::answer
`medium cheese`. The setters store both fields on `LabelBuilder`, and `build()` joins them with a space.
:::

2. Why does `new Label("cheese", "medium")` compile when both parameters are `String`, and how does a builder prevent it?

:::answer
Both parameters have type `String`, so swapping them is still type-valid. A builder uses named methods (`size`, `cheese`) so each argument's meaning is explicit at the call site.
:::

## Interview Q&A

:::qa
What problem does the Builder pattern solve over constructors?
---
It prevents positional argument swaps (especially with multiple `String` or optional fields) and avoids telescoping constructor overloads by providing named fluent setters returning `this` plus a final `build()` method.
:::

:::qa
If cheese is set before size, what does build() return?
---
`"medium cheese"`. Each setter stores its field independently, and `build()` controls the final formatting (`size + " " + cheese`).
:::

:::qa
What happens if you forget build(), or skip a setter?
---
Forgetting `build()` leaves you with a `LabelBuilder` instead of `String`. Skipping a setter leaves that field `null` (producing `"null cheese"`) unless `build()` validates required fields.
:::

:::qa
When is a plain constructor better than a builder?
---
When a class has only 2–3 required arguments with distinct types, a plain constructor is simpler and avoids extra boilerplate.
:::
