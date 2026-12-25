---
title: Generics
slug: generics
section: java-core
description: Generics add compile-time type safety with type parameters like <T> and bounds like <T extends Comparable<T>>, while type erasure removes <T> at runtime.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

Without generics, a `List` or `Box` stores `Object`, letting an `Integer` slip into a list of names until a cast throws `ClassCastException` at runtime. Generics catch that mismatch at compile time so `Box<String>` rejects `86` before the code even runs.

Where you'll see this in a real job: type-safe collections (`List<Order>`, `Map<String, User>`), generic API response wrappers (`ApiResponse<T>`), and reusable repository or comparator utilities.

## Definition

**Generics** let classes, interfaces, and methods parameterize types with angle brackets (`<T>`).
- **Compile-time safety:** `Box<String>` restricts `value` to `String` and eliminates manual casts on `get()`.
- **Type erasure:** After compile-time checks, Java removes `<T>` from bytecode—both `Box<String>` and `Box<Integer>` become plain `Box` at runtime.
- **Type bounds:** `<T extends Comparable<T>>` constrains `T` so the method can safely call `compareTo()`.

## How it works

### 1. Type Parameters & Avoiding Raw Types

Declaring `class Box<T>` lets `Box<String>` return `String` from `get()` with no cast. Never use a raw `Box` (or raw `ArrayList`) without `<>`—it disables compile-time type checking and falls back to `Object`.

### 2. Type Erasure & Bounds

Because type erasure removes `T` at runtime:
- You **cannot** write `new T()` or `box instanceof Box<String>` (pass instances into constructors instead).
- Two methods differing only by a generic parameter (`process(Box<String>)` vs `process(Box<Integer>)`) fail to compile as overloads because their erased signatures are identical.
- **Bounds (`<T extends Comparable<T>>`):** Restrict `T` to types that implement `Comparable<T>`, letting one generic `smaller(T a, T b)` method work for both `Integer` and `String`.

### 3. Generic vs Raw Type

| | Generic (`Box<String>`) | Raw (`Box`) |
| --- | --- | --- |
| Type check | Compile time | Disabled (`Object` everywhere) |
| Cast on `get()` | Not needed | Manual cast (risks `ClassCastException`) |
| Runtime bytecode | Erased to `Box` | `Box` |
| Common pitfall | Trying `new T()` or `instanceof Box<String>` | Mixing incompatible types silently |

Which one should you pick? Always specify the type argument (`Box<String>`, `List<Order>`); never write raw types.

## Example

First, `Box<String>` holds a `String` safely with no cast on `get()`.

```java NameBox.java run
public class NameBox {
    public static void main(String[] args) {
        // the box holds a String and only a String
        Box<String> box = new Box<String>("Meera");
        System.out.println(box.get());
    }
}

class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}
```

**Expected output**

```output
Meera
```

- Calling `new Box<String>(86)` fails at compile time rather than crashing later at runtime.

Next, a bounded generic method `<T extends Comparable<T>>` finds the smaller of two `Integer`s or two `String`s.

```java SmallerMark.java run
public class SmallerMark {
    public static void main(String[] args) {
        // one method, two types that already compare
        System.out.println(smaller(80, 55));
        System.out.println(smaller("Meera", "Aman"));
    }

    static <T extends Comparable<T>> T smaller(T a, T b) {
        if (a.compareTo(b) <= 0) {
            return a;
        }
        return b;
    }
}
```

**Expected output**

```output
55
Aman
```

- Both `Integer` and `String` implement `Comparable`, while any non-comparable class is rejected at compile time.

### Try it yourself

What does `smaller(10, 10)` return using the same method?

:::answer
It returns `10` (as an `Integer`, no cast needed) because `10.compareTo(10)` is `0` and `<= 0` returns `a`.
:::

## Common mistakes

- **Using raw types (`Box`, `List`):** Turns off compile-time checks and risks `ClassCastException` at runtime.
- **Writing `new T()`:** Fails to compile because type erasure removes `T` at runtime.
- **Writing `instanceof Box<String>`:** Fails to compile because `<String>` does not exist at runtime.
- **Overloading on erased generics:** `foo(Box<String>)` and `foo(Box<Integer>)` have the same erased signature and won't compile.

## Summary

- Generics (`<T>`) catch type mismatches at compile time and eliminate manual casts.
- Never use raw types (`Box`, `ArrayList`)—always supply the type argument.
- Type erasure removes `<T>` in compiled bytecode, so `new T()` and `instanceof Box<String>` are illegal.
- Bounded type parameters (`<T extends Comparable<T>>`) guarantee `T` supports methods like `compareTo`.
- `Comparable<Card>` is itself generic so `compareTo(Card)` avoids casting from `Object`.

Next, you can combine generic collections and `Comparable` to build and sort an order book cleanly.

## Practice

1. A `Box<String>` is constructed with `"Meera"`. What does `box.get()` print, and why is `new Box<String>(86)` illegal?

:::answer
`Meera`. `new Box<String>(86)` fails to compile because `T` is bound to `String`, and `86` (`Integer`) is not a `String`.
:::

2. What do `smaller(80, 55)` and `smaller("Meera", "Aman")` return?

:::answer
`55` and `Aman`. Both `Integer` and `String` satisfy `<T extends Comparable<T>>`, so `compareTo` compares them in one shared method.
:::

## Interview Q&A

:::qa
What problem do generics solve?
---
Generics move type errors from runtime (`ClassCastException`) to compile time and remove the need for manual casts when reading from containers like `Box<T>` or `List<T>`.
:::

:::qa
What is type erasure in Java?
---
After compile-time type checking, the compiler removes generic type arguments (`<T>`) from bytecode so `Box<String>` and `Box<Integer>` share one `Box` class at runtime. That is why `new T()` and `instanceof Box<String>` don't compile.
:::

:::qa
Why should you avoid raw types?
---
Raw types disable compile-time type checking and return `Object`, allowing invalid types to enter a collection and crash later with `ClassCastException`.
:::

:::qa
What does `<T extends Comparable<T>>` mean on a generic method?
---
It places an upper bound on `T`, requiring any type argument to implement `Comparable<T>` so the method can safely call `a.compareTo(b)`.
:::
