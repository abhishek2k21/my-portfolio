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

If every screen writes its own `new`, a new meal type forces an edit on every screen. A factory is the one place that picks the class from a name. A builder is for an object with many optional parts, so you do not pass a long list of nulls into one constructor. An interviewer asks who calls `new`, the caller or one class. Where you'll see this in a real job: a new plate type is added on one desk, not in every button handler.

## Definition

A creational pattern keeps `new` in one class, not in every caller. The English term is creational pattern. A factory takes a name and builds the class for that name. A builder sets the parts with separate calls, then hands back the object once. The caller does not write the class name inside itself.

Tiny example: the name `veg` returns `veg thali`. The name `soup` returns `refused soup`. A burger with no sauce prints `sesame bean none`.

## How it works

### The class comes from the name, not from the caller

The `MealPlate` interface asks for `plate()`. `VegPlate` returns `veg thali`. `EggPlate` returns `egg thali`. `MealMaker.make` looks at the string. `"egg"` does `new EggPlate()`. `"veg"` does `new VegPlate()`. Any other name returns `null`. `main` calls `plate()` for veg and egg. For soup it checks `null` first. When the value is `null`, the print is `refused soup`, and `plate()` does not run.

That split is visible on purpose. The factory does not build an object for an unknown name. It returns `null`. The words `refused soup` are written by `main`, not by the factory. This one `main` remembers the check. A second caller that writes `make("soup").plate()` calls a method on `null` and crashes. Putting the refusal in the factory return is the cleaner shape, and this file shows `null` so you can see that risk. The print is still `refused soup`, because this `main` does not forget the check.

The caller does not write the name `VegPlate`. The caller writes `"veg"`. A new plate, such as `FishPlate`, is one branch inside `make` and one new class. The `new` on each screen does not change. That is why the factory exists. When `new` is scattered, every caller must know the class name, and every caller must write the refusal for an unknown name.

The compare uses `equals`, not `==`. `"egg".equals(kind)` stays safe when `kind` is null, and the call is on the literal, not on `kind`. A null kind is false, and the method returns `null`. The sample does not pass a null kind.

### An optional part is its own call

`BurgerStack` starts with three fields: `bun` is `plain`, `patty` is `missing`, and `sauce` is `none`. `BurgerMaker` holds one stack. `bun`, `patty`, and `sauce` set a field and return `this`, so the calls can chain. `build` returns that same stack. It does not make a copy.

The full order is `bun("sesame").patty("bean").sauce("mint").build()`. `describe` is `sesame bean mint`. The second order skips the sauce call. The field stays at the default `none`. The print is `sesame bean none`. A missing sauce does not throw. The design called sauce optional, so the default is visible. A required part, such as the patty, keeps the default `missing` so a skip is visible. The sample sets the patty on both burgers, so `missing` is not printed.

After `build`, that same object is outside. If someone sets `sauce` again after `build`, the burger already returned changes too, because the reference is one object. The sample does not do that. The two orders are two `new BurgerMaker()` calls, so there are two stacks. Calling `build` twice on one maker returns the same object again.

A builder earns its place when there are many parts and some are optional. When there is one required field and no option, a constructor is the clear form. A builder in that case only lengthens the call line and hides a default. A factory earns its place when the class itself changes with the name. A builder does not change the class. It fills the fields of one class.

### Null and none are different answers

A `null` for soup means no class was built. A `none` for sauce means the object was built, and that part is still the default. Do not give both the same word. `plate()` on `null` is a crash. `none` is an ordinary string that `describe` can print. In an interview, say this: an unknown type is refused, and a missing optional part is named.

The factory mapping lives in one place. The builder default lives in one place. The caller does not write `new VegPlate` or `burger.sauce = "none"` directly. The first goes through `make`. The second goes through a setter. A rule change then opens one file.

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
