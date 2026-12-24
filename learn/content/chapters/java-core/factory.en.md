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

There are two words, `veg` and `egg`. Before you look at the output, guess the first line, and whether `main` writes `new VegThali`.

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

`make("veg")` is not `egg`, so a `VegThali` is created and `kind` returns `veg`. `make("egg")` creates an `EggThali` and `kind` returns `egg`. There is no `new VegThali` inside `main`. The `new` is inside `ThaliFactory.make`. The caller only sends a word and prints `kind`.

The second program asks through `serve`. Before you look at the output, guess whether the first line is `egg` or `veg`.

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

`serve("egg")` gets an egg plate from the factory, so the first line is `egg`. `serve("veg")` gets a veg plate, so the second line is `veg`. There is no `new VegThali` inside `serve`. The order is the order of the words the caller sent. `make` decides the class.

Try it yourself. Which class does `make("vegg")` create, and what does `kind` return?

:::answer
`vegg` is not equal to `egg`, so `make` creates a `VegThali` and `kind` returns `veg`. A typo quietly becomes veg. The factory on this page does not throw. If a bad name must be rejected, the check belongs in `make`. The caller still does not write `new VegThali`.
:::

## Common mistakes

- Leaving `new VegThali` in the caller, so every new class opens every call site.
- Casting outside `make` and grabbing the concrete class again.
- Treating every non-egg name as veg, and reading a typo as a separate plate.
- Treating the factory as Strategy. Strategy swaps a rule. A factory creates an object.
- Calling the extra call faster or cheaper than `new`. The reason is hiding the name.

## Summary

- **Hidden new.** A factory method keeps `new` of the concrete class in one place, and the caller receives a ready object.
- **Words.** `make("veg")` returns `veg` and `make("egg")` returns `egg`. `main` does not write `new VegThali`.
- **serve.** `serve` only calls `make` and `kind`, so the class name is not in that method.
- **Typo.** A name that is not `egg` becomes veg, because this factory does not throw.
- **Not speed.** Both paths create one plate. The extra call is not a faster `new`.

The next chapter is Singleton, where a static field creates one shared object when the class loads.

## Practice

1. What are the two lines of `ThaliOrder`, and which method writes `new VegThali`?

:::answer
The lines are `veg` and `egg`. `make("veg")` creates a `VegThali` and `make("egg")` creates an `EggThali`. `new VegThali` is not in `main`. It is inside `ThaliFactory.make`, on the branch that is not `egg`. The caller prints `kind`.
:::

2. Why is `VegThali` not written inside `serve`, and what does `make("vegg")` return?

:::answer
`serve` asks the factory for an object and calls `kind`. The class name stays inside `make`, so a new class does not open `serve`. `vegg` is not `egg`, so the result is `veg`. That branch is loose. If a bad name must stop, the factory has to throw.
:::

## Interview Q&A

:::qa
What does a factory method hide, and what does the caller write?
---
A factory method hides new of the concrete class and returns a ready object. The caller holds a Thali, sends veg or egg to make, and prints kind. main does not write new VegThali. A new class changes make and does not change serve. This is not a library.
:::

:::qa
Where does make decide between egg and veg?
---
The decision is inside ThaliFactory.make. When the name is egg, the method creates an EggThali. For every other name it creates a VegThali. The if is not in the caller. That is why ThaliOrder prints veg and then egg. EggPlate prints egg first, because serve received that word first.
:::

:::qa
How is a factory different from Strategy?
---
Strategy is the shape from the previous chapter. There the caller already holds a rule object and the reference swaps. A factory creates the object. The caller sends a word and receives a plate. Both use an interface, but the job is different. Do not write a factory only because Strategy came earlier.
:::

:::qa
Why does a typo become veg, and why is the call not faster?
---
make returns an EggThali only for egg. vegg is not equal to that word, so the branch falls through to VegThali and kind returns veg. This page does not throw. The factory is one extra call and it creates one plate. It is not faster or cheaper than a direct new. The reason is to take the class name off the caller.
:::
