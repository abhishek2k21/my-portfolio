---
title: "Factory"
slug: factory
section: java-core
description: "A Simple Factory centralizes object creation behind a shared interface so callers never couple to concrete classes with new."
tags: ["factory", "thali", "object"]
code: java
template: concept
---

## Why it matters

Suppose you scatter `new VegThali()` across twenty different files in your app. Next month, the kitchen adds `EggThali`, or maybe `PaneerThali`, and suddenly you are hunting through twenty files to update `if-else` blocks and `new` calls.

Why should the order desk even know how a `VegThali` is constructed? All the desk cares about is: "Give me a `Thali` for this order name." When you pull all the `new` calls into one dedicated method and return the shared `Thali` interface, the rest of your codebase never has to name a concrete class again.

## Definition

A **Simple Factory** centralizes `new` calls inside a dedicated factory class (such as `ThaliFactory.make(name)`) and returns an object typed as a shared interface.

Instead of calling `new VegThali()` or `new EggThali()` directly, a caller passes a key like `"egg"` to `ThaliFactory.make(name)` and gets back a `Thali`. The caller never sees the concrete class and never casts the result. When a new `Thali` type arrives later, you update `make()` in one place and every caller stays untouched.

## How it works

### Centralizing `new` behind a shared interface

Trace what happens when a caller asks the factory for a plate:

```java
Thali plate = ThaliFactory.make("egg"); // returns EggThali typed as Thali
String kind = plate.kind();             // "egg" — caller never names EggThali
```

Inside `ThaliFactory.make`, the method checks `"egg".equals(name)` and returns `new EggThali()`; otherwise it returns `new VegThali()`. Notice the return type of `make` is `Thali`, not `EggThali` or `VegThali`. That single choice is what decouples `serve(String name)` from concrete classes—`serve` just calls `ThaliFactory.make(name).kind()`.

One practical detail to watch: in our small learning example, any input other than `"egg"` falls through to `new VegThali()`. In production code, silent fallbacks hide typos like `"vegg"`, so you should throw `IllegalArgumentException` for unknown keys to fail fast.

Keep these three related terms distinct:
- **Simple Factory** (`ThaliFactory.make(...)`): a dedicated factory class whose static method switches on input and returns a shared interface (`Thali`).
- **Static factory method** (`List.of(...)`, `LocalDate.of(...)`, `Optional.of(...)`): a static method *on the type itself* that returns an instance of that type instead of calling a constructor directly.
- **GoF Factory Method**: defines an abstract creator method (such as `abstract Thali createThali()`) and defers instantiation to subclasses rather than branching inside one static helper.

### Simple Factory vs Static Factory Method vs GoF Factory Method

| | Simple Factory (`ThaliFactory.make`) | Static Factory Method (`List.of`, `LocalDate.of`) | GoF Factory Method |
| --- | --- | --- | --- |
| Where it lives | Separate factory class | On the returned type itself | Abstract creator + subclasses |
| How it picks | Switches on input (`"egg"`) | Named constructor alternative | Subclass overrides `create...()` |
| Direct `new` comparison | Hides `new VegThali()` from callers | Names/caches creation on the class | Extends creation without editing base |
| Common pitfall | Silent fallback hiding typos (`"vegg"`) | Confusing it with GoF Factory Method | Over-engineering when one `make()` suffices |

Use a **factory** when multiple implementations exist or you expect new ones over time—like picking a payment gateway or notification sender from a config string. If there is only one simple class with no variants, just call `new` directly.

## Example

First, `ThaliOrder` asks `ThaliFactory.make` for `"veg"` and `"egg"` plates without ever calling `new VegThali()`.

```java ThaliOrder.java run
public class ThaliOrder {
    public static void main(String[] args) {
        // the factory picks the class; main never calls new VegThali
        Thali veg = ThaliFactory.make("veg");
        Thali egg = ThaliFactory.make("egg");
        System.out.println(veg.kind());
        System.out.println(egg.kind());
    }
}

interface Thali {
    String kind();
}

class VegThali implements Thali {
    public String kind() {
        return "veg";
    }
}

class EggThali implements Thali {
    public String kind() {
        return "egg";
    }
}

class ThaliFactory {
    static Thali make(String name) {
        if ("egg".equals(name)) {
            return new EggThali();
        }
        return new VegThali();
    }
}
```

**Expected output**

```output
veg
egg
```

`ThaliFactory.make` wraps both `new VegThali()` and `new EggThali()`, so `main` only touches `Thali`.

Next, see how `serve` delegates creation to `ThaliFactory` without naming any concrete class at all.

```java EggPlate.java run
public class EggPlate {
    public static void main(String[] args) {
        // serve asks the factory; this method does not name VegThali
        System.out.println(serve("egg"));
        System.out.println(serve("veg"));
    }

    static String serve(String name) {
        return ThaliFactory.make(name).kind();
    }
}

interface Thali {
    String kind();
}

class VegThali implements Thali {
    public String kind() {
        return "veg";
    }
}

class EggThali implements Thali {
    public String kind() {
        return "egg";
    }
}

class ThaliFactory {
    static Thali make(String name) {
        if ("egg".equals(name)) {
            return new EggThali();
        }
        return new VegThali();
    }
}
```

**Expected output**

```output
egg
veg
```

`serve` works purely through `ThaliFactory.make(name)` and `Thali.kind()`.

### Try it yourself

Which class does `ThaliFactory.make("vegg")` instantiate, and what does `kind()` return?

:::answer
`"vegg"` does not equal `"egg"`, so `make` falls through to `new VegThali()` and `kind()` returns `"veg"`. In production, throw `IllegalArgumentException` on unknown keys.
:::

## Common mistakes

- Calling `new VegThali()` in a caller anyway, which couples the caller to concrete classes and defeats the factory.
- Taking the returned `Thali` and casting it back to `(EggThali)`, which re-couples the caller to concrete types.
- Keeping a silent default branch when an unknown key comes in—if someone passes `"vegg"` in production, throw `IllegalArgumentException` instead of serving the wrong meal.
- Confusing Factory with Strategy: Factory *creates* an object for you, whereas Strategy *swaps* a behavior rule on a call, and neither is faster than calling `new` directly.

## Summary

- A **Simple Factory** (`ThaliFactory.make(...)`) centralizes `new` calls in one factory class behind a shared interface (`Thali`); a **static factory method** (`List.of(...)`, `LocalDate.of(...)`) lives on the type itself; and **GoF Factory Method** defers creation to subclasses via an abstract creator method.
- `ThaliOrder` prints `veg` then `egg` without ever writing `new VegThali()`.
- `serve(name)` never names concrete classes, so adding a new `Thali` type only updates `make()`.
- In this simple factory, any input other than `"egg"` defaults to `VegThali` (throw on unknown keys in strict production code).
- Factories trade one extra method call for decoupling—they are not faster or cheaper than `new`.

## Practice

1. What does `ThaliOrder` print, and where is `new VegThali()` located?

:::answer
It prints `veg` then `egg`. `new VegThali()` is isolated inside `ThaliFactory.make`, not `main`.
:::

2. Why is `VegThali` never named inside `serve`, and what does `make("vegg")` return?

:::answer
`serve` delegates instantiation to `ThaliFactory.make(name)` and calls `kind()` on the `Thali` interface. `make("vegg")` returns `"veg"` because `"vegg"` does not match `"egg"` and falls through to `new VegThali()`.
:::

## Interview Q&A

:::qa
How do Simple Factory, static factory method, and GoF Factory Method differ?
---
A **Simple Factory** (`ThaliFactory.make(...)`) is a separate factory class switching on input to return a shared interface (`Thali`). A **static factory method** (`List.of(...)`, `LocalDate.of(...)`) is a static method on the type itself that returns an instance instead of a constructor. The **GoF Factory Method** pattern defines an abstract creator method and lets subclasses decide which concrete product to instantiate.
:::

:::qa
How does ThaliFactory.make choose between EggThali and VegThali?
---
It checks `"egg".equals(name)` to return `new EggThali()`, and defaults other inputs to `new VegThali()`. Keeping this branch inside `make` means callers never need editing when new types are added.
:::

:::qa
How is Factory different from Strategy?
---
Factory centralizes *object creation* (given a key/config, return a new instance), while Strategy encapsulates *interchangeable behavior* behind an interface so a caller can swap rules.
:::

:::qa
Is a factory faster than calling new directly?
---
No—it allocates the exact same object plus one extra method call. Its benefit is decoupling callers from concrete implementations.
:::

### Say this in the interview:

- "`ThaliFactory.make(type)` is a Simple Factory (one factory class switching on input behind an interface); a static factory method (`List.of(...)`, `LocalDate.of(...)`) lives on the type itself; and GoF Factory Method uses an abstract creator method overridden by subclasses."
- "Returning the interface type rather than concrete classes decouples callers from implementation classes."
- "Standard JDK examples of static factory methods include `List.of(...)`, `Optional.of(...)`, and `Integer.valueOf(...)`."
