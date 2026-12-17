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

A constructor takes `size` and `cheese` together, and with two `String` arguments the call shows only position. A swapped position still compiles, because both types are the same, and the print becomes `cheese medium`. A builder gives each field a method, so the call itself says which word is the size. Where you'll see this in a real job: a label's fields fill one by one, and the unfinished result does not leave until `build` runs.

## Definition

A builder is an object that stores fields in named methods and returns the finished value at the end. The English name for this shape is Builder. It is not a library. Each method returns `this`, so the next call lands on the same object. `build` does not return the result until you call it.

Tiny example: `size("medium")` stores the word `medium`. `cheese("cheese")` stores the word `cheese`. `build` joins them with one space and returns `medium cheese`. Until `build` runs, you hold the builder, not the label.

## How it works

### A long constructor shows positions

`Label(String size, String cheese)` takes both values at once. With two fields, `new Label("medium", "cheese")` is still easy to read. A third and a fourth field leave only position at the call site. You have to remember which argument is the size. Both arguments are `String`, so a swapped pair still compiles. The program builds `cheese medium`, and the type system does not catch it. The name belongs on the call because position is easy to forget and the name is not.

The constructor itself is not wrong. It is direct when the arguments are few and their types differ, such as one `String` and one `int`. With two `String` fields the name starts to earn its place. The builder turns that name into a method.

### The method stores the field and returns this

`size` stores the parameter in the field and returns the builder. `cheese` does the same. The next call lands on the same object, because the return is `this`. `build` joins `size`, one space, and `cheese`. Until `build` runs, the expression's type is `LabelBuilder`, not `String`. An unfinished result does not leave the call site. A method that wants a `String` will not compile if you pass the builder. That stop is useful, because you never asked for a finished label.

`this.size = size` fills the field from the parameter. The `this` chapter already covered that. Here it lets the setter chain. Without `this`, the parameter hides the field and the assignment writes the parameter to itself. When the names match, `this` is required.

### Call order is not join order

If `cheese` comes first and `size` comes later, `build` still writes size first. The fields are already stored. The chain order is the order you fill the values. The join order is written inside `build`. The builder itself does not print. `line` is the `String` that `build` returned.

If `size` is never set, the field stays `null` and `build` joins `null cheese`. That is a weakness. The builder does not remind you which setter was skipped, unless you write a check inside `build`. The `build` on this page joins directly, so both programs print `medium cheese`. A skipped setter is a separate bug, not a hidden string in these runs.

A builder for one field only sticks a name on a value. With two fields the name shows at the call, and that is the reason. A two-field constructor still works when the call stays short. Pick the builder when every field's name should be visible and a swapped `String` would otherwise compile.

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
