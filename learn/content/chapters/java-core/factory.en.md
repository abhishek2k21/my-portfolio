---
title: "Factory"
slug: factory
section: java-core
description: "A factory method hides which class was constructed. The caller does not write new VegThali."
tags: ["factory", "thali", "object"]
code: java
template: concept
---

## Why it matters

If callers write `new VegThali()` directly, adding a new thali type forces you to update every caller in the codebase. When `EggThali` arrives, `new EggThali()` has to be added everywhere, and any missed caller keeps creating the old class. A factory centralizes `new` inside a single method and hands callers a ready-made object based on a word like `"veg"` or `"egg"`. Where you'll see this in a real job: an order screen never names the concrete plate class—it asks one factory method to build the plate.

## Definition

A factory method is a method that hides the `new` call for concrete classes and returns a ready object through a shared interface. The English name is factory method, and it is a design pattern rather than a library. Callers hold the `Thali` interface without naming concrete classes, and call `kind()` on whatever plate they receive. Tiny example: `ThaliFactory.make("veg")` returns a veg plate, and `ThaliFactory.make("egg")` returns an egg plate—`main` never writes `new VegThali()`.

## How it works

### new teaches the caller the class name

Writing `new VegThali()` couples the caller to that exact concrete class. That feels harmless when there is only one class, but as soon as `EggThali` is added, every caller has to be updated with branching logic. A factory keeps that selection logic in one method: adding a new class only updates `make()`, leaving callers like `serve()` untouched.

Here, the `Thali` interface defines `kind()`. `VegThali` returns `"veg"`, `EggThali` returns `"egg"`, and `ThaliFactory.make(String name)` checks the input: if `name` equals `"egg"`, it returns `new EggThali()`, and otherwise it returns `new VegThali()`. The `if` lives inside the factory, not in the caller.

### The caller's type is Thali

The variable in `main` is typed as `Thali`, so it can call `kind()` without knowing or casting to `VegThali` or `EggThali`. Casting back to the concrete class would defeat the whole point of hiding construction. In the second program, `serve(String name)` only calls `ThaliFactory.make(name).kind()` and never mentions `VegThali`, so passing `"egg"` first prints `egg` and passing `"veg"` second prints `veg`.

Unlike Strategy from the previous chapter—where the caller already holds an object and swaps a behavior rule—a factory creates and returns the object itself.

### A typo becomes veg

Because `make` only checks `"egg".equals(name)` and defaults everything else to `new VegThali()`, a typo like `make("vegg")` silently returns a `VegThali`. This keeps our two-case example simple, though in production code a strict factory should throw an exception on unknown names so typos do not hide bugs.

Both approaches allocate one plate object; the factory just adds one extra method call. It is not faster or cheaper than calling `new` directly—its benefit is keeping concrete class names out of callers.

| | Factory method | `new` at the caller |
| --- | --- | --- |
| What it is | `make` picks the class and returns a ready object | The caller writes `new VegThali` itself |
| Syntax | `ThaliFactory.make("veg")` | `new VegThali()` at the call site |
| When you use it | A new class arrives and the callers stay closed | There is one class and nothing to hide |
| Speed or memory | One plate, plus one extra call. Not faster or cheaper than `new` | One plate. No extra method |
| Common pitfall | Every name other than `egg` becomes veg | Pasting a new `new` into every caller |

Which one should you pick? Pick the factory when the class name should stay hidden from callers, because `new` stays in one method. Pick a direct `new` when there is only one class, because the extra call has no job.

## Example

Given `"veg"` and `"egg"`, predict the first printed line and check whether `main` ever calls `new VegThali()`.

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

`ThaliFactory.make("veg")` creates a `VegThali` whose `kind()` returns `veg`, and `make("egg")` creates an `EggThali` whose `kind()` returns `egg`. All `new` calls stay inside `ThaliFactory.make`, so `main` only passes a string and reads `kind()`.

The second program delegates creation through `serve`. Predict whether the first line is `egg` or `veg`.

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

`serve("egg")` prints `egg` and `serve("veg")` prints `veg` without ever mentioning `VegThali` or `EggThali`, because `ThaliFactory.make` handles the selection based on the argument passed in.

Try it yourself: which class does `ThaliFactory.make("vegg")` instantiate, and what does `kind()` return?

:::answer
Because `"vegg"` does not equal `"egg"`, `make` falls through to `new VegThali()` and `kind()` returns `veg`. This simple factory silently defaults unknown names to veg instead of throwing; if invalid names should be rejected, add validation inside `make` while keeping callers free of `new VegThali()`.
:::

## Common mistakes

- Leaving direct `new VegThali()` calls in callers, forcing you to edit every call site when a new thali type is added.
- Casting the returned `Thali` back to a concrete class outside `make`, which exposes the concrete type again.
- Treating a lenient default fallback as validation—here any typo other than `"egg"` silently becomes `VegThali`.
- Confusing Factory with Strategy: Strategy swaps a behavior object the caller holds, whereas Factory creates and returns a new object.
- Claiming a factory is faster or cheaper than `new`; it still allocates one object and adds one method call for decoupling.

## Summary

- **Centralized creation.** `ThaliFactory.make` hides concrete `new` calls in one place and returns a `Thali` interface.
- **Clean callers.** `make("veg")` returns `veg` and `make("egg")` returns `egg`, while `main` never writes `new VegThali()`.
- **Decoupled `serve`.** `serve` only calls `make(name).kind()`, so adding a new concrete class does not require editing `serve`.
- **Lenient fallback.** Any input other than `"egg"` defaults to `VegThali` unless `make` explicitly throws on unknown names.
- **Decoupling over speed.** Both approaches allocate one plate; the factory trades one extra call to keep concrete class names out of callers.

The next chapter is Singleton, where a static field creates one shared object when the class loads.

## Practice

1. What are the two lines printed by `ThaliOrder`, and where is `new VegThali()` written?

:::answer
It prints `veg` followed by `egg`. `make("veg")` returns a `VegThali` and `make("egg")` returns an `EggThali`. The `new VegThali()` call lives inside `ThaliFactory.make` rather than `main`, so `main` only passes the name and prints `kind()`.
:::

2. Why is `VegThali` never mentioned inside `serve`, and what does `make("vegg")` return?

:::answer
`serve` delegates object creation to `ThaliFactory.make(name)` and calls `kind()` on the `Thali` interface, keeping concrete class names isolated inside `make` so new thali types do not affect `serve`. Calling `make("vegg")` returns `veg` because `"vegg"` does not match `"egg"` and falls through to `new VegThali()`—to reject typos, `make` would need to throw an exception.
:::

## Interview Q&A

:::qa
What does a factory method hide, and what does the caller see?
---
A factory method hides the concrete `new` calls (`new VegThali()`, `new EggThali()`) and returns a ready object typed as the shared `Thali` interface. Callers pass `"veg"` or `"egg"` to `ThaliFactory.make` and call `kind()` without ever naming `VegThali`, so adding new concrete classes only updates `make`.
:::

:::qa
How does make choose between EggThali and VegThali?
---
Inside `ThaliFactory.make`, `"egg".equals(name)` returns `new EggThali()`, and all other inputs fall through to `new VegThali()`. Keeping that conditional inside `make` rather than in callers is why `ThaliOrder` prints `veg` then `egg` and `EggPlate` prints `egg` then `veg` based solely on the argument order.
:::

:::qa
How is Factory different from Strategy?
---
In Strategy, the caller holds a behavior object behind an interface and swaps rules (such as swapping `Discount` implementations). In Factory, the caller asks for an object by name or key and receives a newly created instance. Both rely on interfaces, but one swaps behavior while the other centralizes object creation.
:::

:::qa
Why does a typo like "vegg" return veg, and is a factory faster than new?
---
Because `make` only checks `"egg".equals(name)` and defaults everything else to `new VegThali()`, `"vegg"` silently returns `veg` unless you add strict validation that throws. A factory is not faster or cheaper than `new`—it creates the same plate object plus one extra method call, solely to decouple callers from concrete class names.
:::
