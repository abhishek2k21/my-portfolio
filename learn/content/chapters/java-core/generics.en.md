---
title: Generics
slug: generics
section: java-core
description: Generics add compile-time type safety with type parameters like <T> and bounds like <T extends Comparable<T>>, while type erasure removes <T> at runtime.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

Before Java 5, a `List` or `Box` could only hold `Object`. That meant nothing stopped an `Integer` like `86` from sneaking into a list of student names—the code compiled cleanly, shipped, and then blew up at runtime with a `ClassCastException` the moment you tried to cast that element back to `String`.

Generics flip that bug from runtime to compile time. When you write `Box<String>`, the compiler checks every value going in and coming out, rejecting `86` before your program even runs.

## Definition

**Generics** let you parameterize classes, interfaces, and methods with type parameters inside angle brackets (`<T>`).

Instead of duplicating `StringBox`, `IntegerBox`, and `OrderBox`, you write `Box<T>` once and supply the real type when you use it. The compiler verifies types at compile time, inserts casts for you on `get()`, and then removes `<T>` from the bytecode at runtime through **type erasure**. You can also constrain `T` with bounds like `<T extends Comparable<T>>` so generic methods can call `compareTo()`.

## How it works

### Why raw types are dangerous and how `<T>` fixes them

Suppose you write `class Box<T>` with a field `private final T value;`. When a caller creates `Box<String> box = new Box<String>("Meera");`, the compiler binds `T` to `String` for that variable. Calling `box.get()` returns a `String` directly—no manual `(String)` cast needed.

Now compare that with writing raw `Box` (or raw `ArrayList`) without `<>`. Java only allows raw types so legacy pre-Java 5 code still compiles, and doing so turns off compile-time type checking completely. Everything silently becomes `Object` again, bringing back the exact `ClassCastException` trap generics were built to eliminate.

### Tracing type erasure step by step

Here is the part that catches most people off guard: generics are a **compile-time** illusion. Let's trace what `javac` actually does when it compiles `Box<String>` and `Box<Integer>`:

1. **Type check:** `javac` verifies that `new Box<String>("Meera")` receives a `String` and rejects `new Box<String>(86)`.
2. **Insert casts:** Wherever your code calls `box.get()`, `javac` quietly inserts a `(String)` cast in the bytecode.
3. **Erase `<T>`:** `javac` strips `<T>` out. In the compiled `.class` file, both `Box<String>` and `Box<Integer>` share the exact same runtime `Box` class, where `T` becomes `Object` (or its upper bound).

Because `<T>` no longer exists at runtime, three things fail to compile:
- You cannot write `new T()` inside `Box<T>`—the JVM wouldn't know which class constructor to call. Pass the object in from outside instead.
- You cannot write `box instanceof Box<String>`—at runtime, the object is just a `Box`.
- You cannot overload `process(Box<String>)` and `process(Box<Integer>)` in the same class—after erasure, both have the exact same signature `process(Box)`.

### Bounds (`<T extends Comparable<T>>`) and why `Object` isn't enough

If you write `static <T> T smaller(T a, T b)`, `javac` treats `T` as `Object` inside the method body. That means you cannot call `a.compareTo(b)` because `Object` has no `compareTo` method.

Adding an upper bound—`<T extends Comparable<T>>`—tells the compiler, "Only accept types that promise to implement `Comparable<T>`." Now `smaller(80, 55)` and `smaller("Meera", "Aman")` both work through one method, while passing a non-comparable class fails at compile time. (When you move on to generic collections with wildcards, the same bound thinking gives you PECS: **P**roducer `extends` to read safely, **C**onsumer `super` to write safely.)

| | Generic (`Box<String>`) | Raw (`Box`) |
| --- | --- | --- |
| Type check | Compile time | Disabled (`Object` everywhere) |
| Cast on `get()` | Inserted by compiler | Manual cast (risks `ClassCastException`) |
| Runtime bytecode | Erased to `Box` | `Box` |
| Common pitfall | Trying `new T()` or `instanceof Box<String>` | Mixing incompatible types silently |

Always supply the type argument (`Box<String>`, `List<Order>`) and leave raw types in the past.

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

Notice what happens if someone tries `new Box<String>(86)`: `javac` refuses to compile it right away instead of letting `86` slip through to runtime.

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

Both `Integer` and `String` implement `Comparable`, so one `smaller` method handles both without duplicating logic, while any non-comparable class is rejected at compile time.

### Try it yourself

What does `smaller(10, 10)` return using the same method?

:::answer
It returns `10` (as an `Integer`, no cast needed) because `10.compareTo(10)` is `0` and `<= 0` returns `a`.
:::

## Common mistakes

- Reaching for raw types (`Box`, `List`) turns off compile-time checks and lets `ClassCastException` hide until runtime.
- Writing `new T()` inside a generic class fails to compile because type erasure removes `T` before runtime.
- Writing `instanceof Box<String>` fails to compile because `<String>` does not exist in bytecode at runtime.
- Overloading `foo(Box<String>)` and `foo(Box<Integer>)` in the same class fails because both erase to `foo(Box)`.

## Summary

- Generics (`<T>`) catch type mismatches at compile time and let the compiler handle casts for you.
- Never use raw types like `Box` or `ArrayList`—always pass a concrete type argument.
- Type erasure strips `<T>` from compiled bytecode, which is why `new T()` and `instanceof Box<String>` are illegal.
- Bounded type parameters like `<T extends Comparable<T>>` guarantee `T` supports methods such as `compareTo`.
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
