---
title: "Builder"
slug: builder
section: java-core
description: "A builder writes each field's name at the call. build joins size and cheese into one string."
tags: ["builder", "constructor", "chain"]
code: java
template: concept
---

## Why it matters

A constructor takes `size` and `cheese` together, so when both arguments are `String`, the call site only shows their positions. Swapping those two arguments still compiles because their types match, silently printing `cheese medium` instead of `medium cheese`. A builder gives each field its own named method so the call itself clearly states which value is which. Where you'll see this in a real job: a configuration or label object is filled field by field, and the unfinished object cannot be used as the final result until `build()` runs.

## Definition

A builder is an object that collects fields through named methods and returns the finished result at the end. The English name is Builder, and it is a design pattern rather than a library. Each setter method returns `this` so the next method call chains onto the same builder object, and `build()` produces the final value only when called.

Tiny example: `size("medium")` stores `"medium"`, `cheese("cheese")` stores `"cheese"`, and `build()` joins them with a space to return `medium cheese`. Until `build()` runs, you hold the builder, not the finished label.

## How it works

### A long constructor shows positions

`Label(String size, String cheese)` accepts both values in one call. With only two fields, `new Label("medium", "cheese")` is still fairly easy to read, but as a third and fourth field are added, the call site becomes a long list of positional arguments. Because both parameters are `String`, accidentally swapping them still compiles and silently produces `cheese medium`. Putting field names on the call site prevents that mistake because names are much harder to mix up than positions.

A regular constructor is not wrong—it works well when there are few arguments and their types differ, such as a `String` and an `int`. Once you have multiple `String` fields, named builder methods start earning their keep.

### The method stores the field and returns this

Calling `size("medium")` stores the parameter in the `size` field and returns `this` (the same `LabelBuilder` instance), and `cheese("cheese")` does the same for `cheese`. Because each method returns `this`, calls can be chained in one expression. Until `build()` is called, the expression's type is `LabelBuilder` rather than `String`, so passing an unfinished builder to a method expecting a `String` fails to compile.

Inside each setter, `this.size = size` assigns the parameter to the instance field; without `this.`, the parameter would shadow the field and assign the parameter to itself.

### Call order is not join order

Even if `cheese("cheese")` is called before `size("medium")`, `build()` still outputs `medium cheese` because the fields are stored independently and `build()` controls the final formatting order. The builder itself is never printed—`line` holds the `String` returned by `build()`.

If a setter such as `size` is never called, that field stays `null` and `build()` would join `"null cheese"` unless you add validation inside `build()`. In our examples both fields are always set, so both programs print `medium cheese`. Using a builder for a single field adds unnecessary boilerplate, whereas for multiple `String` fields it makes the call site self-documenting and prevents positional swaps.

| | Builder | Long constructor |
| --- | --- | --- |
| What it is | Fields fill through named methods, and `build` returns the result | All arguments in one call, by position |
| Syntax | `size`, `cheese`, then `build` | `new Label("medium", "cheese")` |
| When you use it | Each field's name should show at the call | Few arguments, and the types differ |
| Speed or memory | One small extra object, dropped after `build`. The result `String` is the same | Only the result. No extra builder |
| Common pitfall | Forgetting `build`, or joining `null` when a setter was skipped | Two `String` arguments compile even when the positions are swapped |

Which one should you pick? Pick the builder when the call needs names, because a swapped `String` does not stop the compile. Pick the constructor when the arguments are few and the types differ, because the extra object has no job.

## Example

Here `size` is `medium` and `cheese` is `cheese`. Predict what `build()` joins and prints before checking the output.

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

`size("medium")` stores `"medium"` and returns the builder, `cheese("cheese")` stores `"cheese"`, and `build()` joins them with a space to return `medium cheese`. Notice that `line` holds the finished `String` from `build()`, not the builder itself.

The second program sets `cheese` before `size`. Predict whether it prints `cheese medium` or `medium cheese`.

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

Even though `cheese` is called first and `size` second, each setter stores its field independently, and `build()` always formats `size` followed by a space and `cheese`. Call order does not dictate output order, so it still prints `medium cheese`.

Try it yourself: if you forget to call `build()`, what type do you hold, and what does `build()` join if `size` was never set?

:::answer
Without `build()`, the expression evaluates to `LabelBuilder` rather than `String`, so any code expecting a `String` fails to compile. If `size` was never set, the `size` field remains `null` and `build()` joins `"null cheese"`. Both programs on this page set both fields, so both print `medium cheese`.
:::

## Common mistakes

- Forgetting to call `build()` and trying to use the `LabelBuilder` as the finished `String`.
- Assuming setter call order controls the final output order; `build()` always formats `size` before `cheese`.
- Swapping two `String` arguments in a positional constructor, which compiles silently and produces backwards output.
- Writing a builder for a single field where a direct constructor argument is simpler.
- Skipping a setter without validation in `build()`, causing `null` to appear in the joined result.

## Summary

- **Named call site.** A builder provides a named method per field so `size("medium")` clearly documents which field is set.
- **Finalizing with `build()`.** `build()` joins `size`, a space, and `cheese`; until `build()` runs, you hold the builder rather than the finished `String`.
- **Order independence.** Calling `cheese("cheese")` before `size("medium")` still prints `medium cheese` because `build()` controls formatting order.
- **Preventing positional swaps.** Unlike a constructor taking two `String` parameters, named builder methods make swapped arguments obvious at the call site.
- **Small wrapper trade-off.** The builder is a short-lived helper object discarded after `build()`, chosen for clarity rather than string-joining speed.

The next chapter is Factory, where the caller does not write `new VegThali` and the factory returns veg or egg.

## Practice

1. After calling `size("medium")` and `cheese("cheese")`, what does `build()` print, and why isn't the builder itself printed?

:::answer
It prints `medium cheese`. `size` and `cheese` store the two fields on the `LabelBuilder`, and `build()` returns a finished `String` joining them with a space—which is what `line` holds and prints.
:::

2. Why does `new Label("cheese", "medium")` compile when both parameters are `String`, and how does a builder prevent that mistake?

:::answer
Because both constructor parameters have type `String`, swapping their positions is still type-valid and compiles into `"cheese medium"`. A builder replaces positional arguments with named methods (`size` and `cheese`), making it immediately obvious which value goes into each field.
:::

## Interview Q&A

:::qa
What does a builder solve that a constructor does not?
---
A constructor takes all arguments at once by position, so two `String` arguments can be swapped accidentally and still compile. A builder exposes one named method per field returning `this`, followed by `build()` to produce the final value (`size + " " + cheese`), making each field's name explicit at the call site.
:::

:::qa
If cheese is set before size, what does build() return?
---
It still returns `"medium cheese"`. Each setter stores its own field independently, and `build()` always formats `size`, a space, and `cheese` regardless of the order in which the setters were chained.
:::

:::qa
What happens if you forget build(), and where does null come from?
---
Without `build()`, the chained expression has type `LabelBuilder` instead of `String`, so passing it where a `String` is expected fails to compile. If a setter like `size` is skipped and `build()` has no validation, that field stays `null` and `build()` joins `"null cheese"`.
:::

:::qa
When is a plain constructor sufficient instead of a builder?
---
A plain constructor is sufficient when there are only a few arguments and their types differ—such as one `String` and one `int`—because the compiler catches swapped arguments automatically and an extra builder object adds unnecessary boilerplate.
:::
