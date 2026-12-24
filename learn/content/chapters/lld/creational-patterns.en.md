---
title: "Factory and builder"
slug: creational-patterns
section: lld
description: "The desk returns a veg thali or an egg thali, and it refuses soup. A burger with no sauce prints none."
tags: ["factory", "builder", "creational"]
code: java
template: concept
---

## Why it matters

If every screen calls `new` on its own, adding a new meal type forces you to edit every screen. A factory centralizes class selection in one place based on a name, while a builder constructs objects with many optional parts without forcing callers to pass a long list of `null` values into a constructor. Interviewers often ask who should call `new`—the caller or a dedicated creator. In real production code, a new plate type is registered in a single factory rather than scattered across button handlers.

## Definition

Creational patterns keep `new` inside a dedicated class instead of scattering it across callers. A factory takes a name and instantiates the matching class, whereas a builder sets fields step by step through separate calls and returns the finished object once—so the caller never hardcodes concrete class names.

As a quick example, `"veg"` returns `veg thali`, `"soup"` produces `refused soup`, and a burger built without sauce prints `sesame bean none`.

## How it works

### The class comes from the name, not from the caller

The `MealPlate` interface defines `plate()`: `VegPlate` returns `"veg thali"` and `EggPlate` returns `"egg thali"`. Inside `MealMaker.make`, `"egg"` returns `new EggPlate()`, `"veg"` returns `new VegPlate()`, and any other string returns `null`. In `main`, veg and egg call `plate()` directly, while for soup `main` checks for `null` first and prints `refused soup` instead of calling `plate()`.

That split is intentional. The factory returns `null` rather than constructing an object for an unknown name, leaving `main` to print `refused soup`. While this `main` remembers the `null` check, another caller that writes `make("soup").plate()` directly will crash with a `NullPointerException`. Returning a refusal object or throwing a clear error inside the factory is cleaner in production, and this example uses `null` specifically to highlight that risk.

Because callers pass `"veg"` instead of naming `VegPlate`, adding a `FishPlate` only requires a new class and one new branch in `make`—no screen-level `new` calls change. That is the whole point of a factory: when `new` is scattered everywhere, every caller must know every concrete class name and repeat the unknown-name handling.

Notice also that the comparison uses `"egg".equals(kind)` rather than `==` or `kind.equals("egg")`. Calling `.equals` on the string literal stays safe even if `kind` is `null`, returning `false` so the method falls through to `null`.

### An optional part is its own call

`BurgerStack` initializes three fields with defaults: `bun` to `"plain"`, `patty` to `"missing"`, and `sauce` to `"none"`. `BurgerMaker` holds one `BurgerStack` instance, and each setter (`bun`, `patty`, `sauce`) updates its field and returns `this` so calls can be chained, with `build()` returning that stack directly without copying it.

The first order chains `bun("sesame").patty("bean").sauce("mint").build()`, so `describe()` prints `sesame bean mint`. The second order omits `sauce`, leaving the field at its default `none` and printing `sesame bean none`. Skipping sauce does not throw because sauce is optional and its default makes the omission explicit, whereas a required field like `patty` defaults to `"missing"` so forgetting it stands out immediately (both sample burgers set `patty`, so `missing` never appears).

Because `build()` returns the internal `BurgerStack` reference directly, mutating `sauce` on the same maker after `build()` would also change the burger already returned. Here, each order creates a fresh `new BurgerMaker()`, keeping the two stacks separate—though calling `build()` twice on the same maker would return the same object.

A builder earns its keep when an object has many fields and several are optional; when there is only one required field and no options, a plain constructor is cleaner and avoids unnecessary boilerplate. A factory, by contrast, is for choosing between different classes based on a name—a builder never changes the class, it only populates one class's fields.

### Null and none are different answers

Returning `null` for `"soup"` means no object was created, whereas `"none"` for sauce means the burger was created with a default value for that optional part. Keeping those two concepts distinct matters: calling `plate()` on `null` crashes, whereas `"none"` is a normal string that `describe()` prints safely. In an interview, summarize it clearly: an unknown type is refused, while a missing optional part gets an explicit default.

Both the factory mapping and the builder defaults live in one place. Callers never write `new VegPlate()` or `burger.sauce = "none"` directly—they go through `make` and the builder setters—so changing a rule only touches a single file.

| | Factory | Builder |
| --- | --- | --- |
| What it is | Picks a class from a name | Sets one class's parts by calls |
| Syntax | `MealMaker.make("veg")` | `bun(...).patty(...).build()` |
| When to use | The set of types is closed by name | Many parts, some optional |
| Speed or memory | One `new`, one branch | One object, one field per setter |
| Common pitfall | `null` for unknown, a second caller crashes | The same object changes after `build` |

Pick a factory when the name changes the class. Pick a builder when one class has optional parts. Use both together only when the meal type comes from a name and that type also has many optional parts.

## Example

The caller asks for `veg`, `egg`, and `soup`. What are the three lines? Guess them before the output.

```java MealDesk.java run
interface MealPlate {
    String plate();
}

class VegPlate implements MealPlate {
    public String plate() {
        return "veg thali";
    }
}

class EggPlate implements MealPlate {
    public String plate() {
        return "egg thali";
    }
}

class MealMaker {
    static MealPlate make(String kind) {
        if ("egg".equals(kind)) {
            return new EggPlate();
        }
        if ("veg".equals(kind)) {
            return new VegPlate();
        }
        return null;
    }
}

public class MealDesk {
    public static void main(String[] args) {
        // Factory picks the class. An unknown kind is refused.
        System.out.println(MealMaker.make("veg").plate());
        System.out.println(MealMaker.make("egg").plate());
        MealPlate missing = MealMaker.make("soup");
        System.out.println(missing == null ? "refused soup" : missing.plate());
    }
}
```

**Expected output**

```output
veg thali
egg thali
refused soup
```

`"veg"` is a `VegPlate`, and `plate()` is `veg thali`. `"egg"` is an `EggPlate`, and the line is `egg thali`. `"soup"` matches no branch, so the factory returns `null`. `main` sees `null` and prints `refused soup`. `plate()` does not run on that third line.

Now two burgers. One has sauce `mint`. The other has no sauce call. What are the two `describe` lines? Guess them before the output.

```java BurgerOrder.java run
class BurgerStack {
    String bun = "plain";
    String patty = "missing";
    String sauce = "none";

    String describe() {
        return bun + " " + patty + " " + sauce;
    }
}

class BurgerMaker {
    private final BurgerStack burger = new BurgerStack();

    BurgerMaker bun(String bun) {
        burger.bun = bun;
        return this;
    }

    BurgerMaker patty(String patty) {
        burger.patty = patty;
        return this;
    }

    BurgerMaker sauce(String sauce) {
        burger.sauce = sauce;
        return this;
    }

    BurgerStack build() {
        return burger;
    }
}

public class BurgerOrder {
    public static void main(String[] args) {
        // Builder sets parts one call at a time. A skipped sauce stays none.
        BurgerStack full = new BurgerMaker().bun("sesame").patty("bean").sauce("mint").build();
        BurgerStack bare = new BurgerMaker().bun("sesame").patty("bean").build();
        System.out.println(full.describe());
        System.out.println(bare.describe());
    }
}
```

**Expected output**

```output
sesame bean mint
sesame bean none
```

The first maker sets three fields. `describe` joins them with spaces: `sesame bean mint`. The second maker does not touch sauce. The field stays at the value written on the class, `none`. The print is `sesame bean none`. The two lines come from two makers, not from one shared burger.

Try it yourself. What is `new BurgerMaker().patty("bean").build().describe()`?

:::answer
`plain bean none`. There was no `bun` call, so the default `plain` stays. The patty is `bean`. There was no `sauce` call, so `none` stays. `describe` joins the three fields with spaces. There is no throw.
:::

## Common mistakes

- Letting every screen write `new VegPlate` or `new EggPlate`.
- Using a builder when there is one required field and no optional part.
- Throwing on an optional sauce. The sample prints `none`.
- Forgetting the `null` from `make("soup")` and calling `plate()`. This `main` checks null first.
- Changing a field on the same maker after `build`. The returned object is that stack, not a copy.

## Summary

- **Factory.** `make` picks the class from the name. The caller does not `new` a `VegPlate`.
- **Three lines.** `veg thali`, `egg thali`, and `refused soup`. `main` writes the third line, because the factory returns `null`.
- **Builder.** Parts are set by separate calls. A skipped sauce stays `none`.
- **Two burgers.** `sesame bean mint` is complete. `sesame bean none` skipped the sauce call.
- **Different answers.** An unknown type is `null`. A missing optional part is a default string.

The next chapter is Adapter and decorator, where a new call is added without editing the old class.

## Practice

1. What object does `MealMaker.make("soup")` return, and who writes `refused soup`?

:::answer
The factory returns `null`. `"soup"` is neither `"egg"` nor `"veg"`. `MealDesk`'s `main` checks `missing == null` and prints `refused soup`. The factory does not return those words. A second caller that calls `plate()` on `null` will crash. That call is not in this file.
:::

2. Why are there two `BurgerMaker` objects? What happens if one maker sets mint and then you `build` a version with no sauce on that same maker?

:::answer
The sample builds two makers because `build` returns the stack inside that maker. After `sauce("mint")` on one maker, another `build` still shows mint until the sauce field changes. A fresh `new BurgerMaker()` is a new stack whose sauce is still `none`. That is why the second line is `sesame bean none`.
:::

## Interview Q&A

:::qa
How is a factory different from the caller writing new?
---
The caller passes a name, such as `"veg"` or `"egg"`. `MealMaker.make` picks the class and does the `new`. The caller does not write the name `VegPlate`. A new plate is one branch inside `make`, not an edit of every screen. An unknown name is `null`. In this file `main` turns that `null` into the printed words `refused soup`.
:::

:::qa
When is a builder the right tool instead of a factory?
---
When the class is one class and the parts are many, some of them optional. Skipping sauce still builds the object, and the field stays `none`. A factory is for the case where the name changes the class, such as a veg plate and an egg plate. A builder does not turn `BurgerStack` into a second class. It sets fields. One required field is enough for a plain constructor.
:::

:::qa
Why are none and null not the same question?
---
`null` means no object was built. `make("soup")` returns `null`, and `plate()` on it would crash. `none` is the default string on the burger's sauce field. `describe` can print it. `sesame bean none` is an ordinary line. An unknown type is refused. A missing optional part is named. Do not make both the same return.
:::

:::qa
Why does build not return a copy?
---
`BurgerMaker` holds one `BurgerStack`, and the setters write that object. `build` returns the same reference. If you change sauce after `build`, the burger you already hold changes too. The sample does not do that. It builds two separate `new BurgerMaker()` calls, so `sesame bean mint` and `sesame bean none` are two objects. A copy would mean `build` fills a new stack. This file does not make that copy.
:::
