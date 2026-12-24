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

The size is `medium` and the cheese is `cheese`. Before you look at the output, guess which two words `build` joins.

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

`size` stores the word `medium` and returns the builder. `cheese` stores the word `cheese`. `build` joins them with one space. The print is `medium cheese`. The builder itself did not print. `line` is the `String` that `build` returned.

The second program fills cheese first. Before you look at the output, guess whether the print is `cheese medium` or `medium cheese`.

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

`cheese` is called first and `size` is called later. Both fields are stored. `build` always writes size first, then a space, then cheese. Call order is not join order. The print is `medium cheese` again.

Try it yourself. If you forget `build`, what do you hold, and what does `build` join when `size` was never set?

:::answer
Without `build` you hold a `LabelBuilder`, not a finished `String`. A method that wants a `String` does not compile. If `size` was never set, the field stays `null` and `build` joins `null cheese`. Both programs on this page set both fields, so both print `medium cheese`.
:::

## Common mistakes

- Forgetting `build` and treating the builder as the finished label.
- Treating call order as join order. Cheese can come first and `build` still writes size first.
- Swapping positions in a constructor of two `String` arguments, because the compiler does not catch it.
- Writing a builder for a single field, where a direct argument was enough.
- Skipping a setter and reading `null` as a real word.

## Summary

- **Name at the call.** A builder gives each field a method, so `size("medium")` says which field is being set.
- **build.** `build` joins size, a space, and cheese, and until it runs you hold the builder.
- **Order.** Chain order is not join order. Cheese can come first and the print is still `medium cheese`.
- **Constructor.** A long constructor shows position, and two `String` arguments compile even when they are swapped.
- **Extra object.** The builder is a small object that can be dropped after `build`. The reason is the name, not a faster join.

The next chapter is Factory, where the caller does not write `new VegThali` and the factory returns veg or egg.

## Practice

1. After `size("medium")` comes `cheese("cheese")`. What does `build` print, and why does the builder itself not print?

:::answer
The print is `medium cheese`. `size` and `cheese` store the fields. `build` joins them with one space and returns a `String`. The builder's type is `LabelBuilder`, so it is not the finished label. The print is the `String` that `build` returned.
:::

2. Why does `new Label("cheese", "medium")` compile when both arguments are `String`, and how does the builder stop that mistake?

:::answer
Both parameters are `String`, so the swapped position is legal for the type and the compiler does not stop. The print can become `cheese medium`. The builder keeps `size` and `cheese` as separate methods, so the name is written at the call. You cannot swap the method name without seeing which word is going where.
:::

## Interview Q&A

:::qa
What does a builder do that a constructor does not?
---
A constructor takes every argument at once, and the call site shows only position. A builder keeps a method per field, returns this, and build returns the finished value. On this page build joins size, a space, and cheese. Two String arguments compile even when the positions are swapped. The named method makes that swap visible at the call.
:::

:::qa
If cheese is set first and size is set later, what does build return?
---
The print stays medium cheese. cheese is stored first and size is stored later, but build always writes size, then a space, then cheese. Call order is not join order. The fields are already stored. If you forget build, you hold the builder, not the string.
:::

:::qa
What happens when you forget build, and where does null come from?
---
Without build the expression's type stays LabelBuilder. A method that wants a String does not compile, because an unfinished result should not leave. If size is never set, the field stays null and build joins null cheese. The build on this page does not check for that. A skipped setter is a separate bug.
:::

:::qa
When is a constructor enough for two fields?
---
A constructor is enough when the arguments are few and their types differ, such as one String and one int. The compiler catches a swapped position. Two String parameters do not have that catch, so the builder's name earns its place at the call. The extra object is small. The reason is not a faster string. The reason is that the field's name is visible.
:::
