---
title: "Factory"
slug: factory
section: java-core
description: "A factory method centralizes object creation behind a shared interface so callers never couple to concrete classes with new."
tags: ["factory", "thali", "object"]
code: java
template: concept
---

## Why it matters

Scattering `new VegThali()` across your codebase couples every caller to a concrete class. The moment you add `EggThali`, you have to hunt down and edit every caller. A factory centralizes `new` in one method so callers only work with an interface.

Where you'll see this in a real job: selecting a payment gateway (`Stripe` vs `Razorpay`), notification sender, or parser implementation at runtime from a config string without leaking concrete classes into service layers.

## Definition

A **Factory Method** centralizes `new` calls and returns an instance typed as a shared interface.
- Callers pass a key (e.g. `"veg"`, `"egg"`) to `ThaliFactory.make(name)` and receive a `Thali`.
- Callers never write `new VegThali()` or cast back to concrete classes.
- Adding a new concrete implementation only updates the factory, keeping callers untouched.

## How it works

### 1. Centralizing `new` Behind an Interface

```text
Thali plate = ThaliFactory.make("egg"); // returns EggThali typed as Thali
String kind = plate.kind();             // "egg" — caller never names EggThali
```

- **Decoupling:** `serve(String name)` calls `ThaliFactory.make(name).kind()` with zero knowledge of `VegThali` or `EggThali`.
- **Input validation:** In this simple example, any input other than `"egg"` defaults to `VegThali`. In production, throw `IllegalArgumentException` for unknown keys so typos like `"vegg"` fail fast.

### 2. Factory Method vs Direct `new`

| | Factory method | Direct `new` at caller |
| --- | --- | --- |
| What it is | `make()` selects and instantiates the class | Caller instantiates `new VegThali()` directly |
| Coupling | Caller only knows the `Thali` interface | Caller coupled to every concrete class |
| Adding new types | Edit `make()` in one place | Hunt and edit every caller |
| Common pitfall | Silent fallback hiding typos (`"vegg"`) | Casting back to concrete types outside `make()` |

Which one should you pick? Use a **factory** when multiple implementations exist or may grow; use direct **`new`** when there is only one simple class.

## Example

First, `ThaliOrder` asks `ThaliFactory.make` for `"veg"` and `"egg"` plates without calling `new VegThali()`.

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

- `ThaliFactory.make` encapsulates `new VegThali()` and `new EggThali()`.

Next, `serve` delegates creation to `ThaliFactory` without naming any concrete class.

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

- `serve` works purely through `ThaliFactory.make(name)` and `Thali.kind()`.

### Try it yourself

Which class does `ThaliFactory.make("vegg")` instantiate, and what does `kind()` return?

:::answer
`"vegg"` does not equal `"egg"`, so `make` falls through to `new VegThali()` and `kind()` returns `"veg"`. In production, throw `IllegalArgumentException` on unknown keys.
:::

## Common mistakes

- **Calling `new VegThali()` in callers:** Couples callers to concrete classes and defeats the factory.
- **Casting the result:** Casting `Thali` back to `EggThali` re-couples the caller.
- **Silent fallback in production:** Defaulting unknown keys to `VegThali` hides typos; prefer throwing an exception.
- **Confusing Factory with Strategy:** Factory *creates* an object; Strategy *swaps* a behavior rule on an existing call.

## Summary

- A Factory Method (`ThaliFactory.make`) centralizes concrete `new` calls behind a shared interface (`Thali`).
- `ThaliOrder` prints `veg` then `egg` without ever writing `new VegThali()`.
- `serve(name)` never names concrete classes, so adding a new `Thali` type only updates `make()`.
- In this simple factory, any input other than `"egg"` defaults to `VegThali` (throw on unknown keys in strict production code).
- Factories trade one extra method call for decoupling—they are not faster or cheaper than `new`.

Next, `Singleton` explains eager `static` initialization and why global mutable state hurts unit tests.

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
What does a factory method hide, and what does the caller see?
---
It hides concrete `new` calls (`new VegThali()`, `new EggThali()`) and returns an object typed as the shared `Thali` interface, so callers stay decoupled from concrete classes.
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
