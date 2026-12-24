---
title: Generics
slug: generics
section: java-core
description: A generic type parameter lets the compiler check the element type, and that argument is gone at run time.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

`ArrayList<String>` already rejects a wrong `add` at compile time, and that type check comes from generics. Without generics, a list of names could quietly hide an integer until a cast crashes at runtime. With generics, `Box<String>` cannot hold `86`. Interviewers test whether you understand compile-time type checking, type erasure—where the type argument is removed after compilation—and simple type bounds like `T extends Comparable<T>`. Where you'll see this in a real job: writing one reusable method that returns the smaller of two marks or two names without duplicating the code for every type.

## Definition

A generic type declares a type parameter, written in angle brackets. `Box<T>` means the box holds one value of type `T`, so `Box<String>` holds strings only and the compiler rejects any code that treats it as another type.

Tiny example: after `new Box<String>("Meera")`, calling `get()` prints `Meera`.

## How it works

### The parameter

Declaring `class Box<T>` introduces the type parameter `T`, which is then used for the field `T value` and the return type of `get()`. When you write `Box<String> box = new Box<String>("Meera")`, `T` is fixed to `String` for that variable, so `box.get()` returns a `String` with no cast required. You have already used this exact mechanism with `ArrayList<String>` and `HashMap<String, Integer>`; this chapter simply gives it its name and shows how to write your own.

Using a raw `Box` with no type argument turns the compiler check off, so `get()` falls back to returning `Object` and a wrong value hides until a cast fails. Never write raw types—the lists chapter gave the same rule for an `ArrayList` without angle brackets, and the fix is always to provide the type argument.

`Comparable<Card>` from the previous chapter uses the same idea: `compareTo` takes a `Card` rather than an `Object` you would have to cast, because the interface itself is generic.

### Erasure

At run time, `T` is gone: both `Box<String>` and `Box<Integer>` become plain `Box` in the compiled bytecode (the instructions the compiler builds and the JVM executes). Because the type check already finished at compile time, Java removes the type argument—a process called erasure. As a result, you cannot write `box instanceof Box<String>` because the runtime does not track `<String>`, and you cannot write `new T()` because there is no `T` class object to instantiate. Instead, pass the value into the constructor from outside, just as `NameBox` does.

Erasure also means two methods that differ only by a generic type parameter are not valid overloads, because after erasure they have the exact same signature. Keep a single `get()` and let the compiler catch mismatched calls in the source code before the program ever runs.

### A bound

Writing `static <T extends Comparable<T>> T smaller(T a, T b)` gives the method its own type parameter `T` with a condition—a bound—requiring that `T` implements `Comparable<T>` and therefore has `compareTo`. Both `Integer` and `String` satisfy that bound, so `smaller(80, 55)` returns `55` and `smaller("Meera", "Aman")` returns `Aman` (since `A` comes before `M`), while any class without `compareTo` is rejected by the compiler.

Leave wildcards like `?` for later reading; this chapter focuses on a named `T` and a single bound.

| | generic | raw |
| --- | --- | --- |
| What it is | A type argument the compiler checks | The same class with the check off |
| Syntax | `Box<String>` | `Box` |
| When to use | Every new collection and box | Never |
| Performance or memory | The check is compile time. Run time is one Box | A cast, and a crash if the guess is wrong |
| Common pitfall | `new T()`, which erasure cannot do | An Integer hiding in a list of names |

Which one should you pick? Always write the type argument—a raw box is an outdated mistake, not a shortcut.

## Example

A generic `Box<T>` holds a single `String` safely without casting. Predict the output.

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

For this variable, `T` is `String`, so `box.get()` returns a `String` with no cast required. Passing `86` to `new Box<String>(86)` fails to compile because the compiler checks the type argument before the program ever runs.

In the next example, a single generic method compares both `Integer` marks and `String` names using a type bound. Predict both output lines.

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

Both `Integer` (`80`, `55`) and `String` (`"Meera"`, `"Aman"`) implement `Comparable`, so they satisfy `<T extends Comparable<T>>`. When `a.compareTo(b) <= 0`, `smaller` returns `a`; otherwise it returns `b`—yielding `55` and `"Aman"` from one shared method body, while rejecting any type without `compareTo` at compile time.

Try it yourself. What does `smaller(10, 10)` return using the same method?

:::answer
It returns `10`. Because `10.compareTo(10)` returns `0` and the condition checks `<= 0`, `smaller` returns the first argument `a` (`10`) as an `Integer` without needing any cast.
:::

## Common mistakes

- Using a raw `Box` or `ArrayList` without angle brackets, which turns off compile-time type checking.
- Relying on manual casts on `get()` because a raw type forced it, risking `ClassCastException` at runtime.
- Writing `new T()` inside `Box<T>`, which fails to compile because type erasure removes `T` at runtime.
- Writing `instanceof Box<String>`, which fails to compile because `<String>` is not preserved at runtime.
- Declaring two methods that differ only by a generic type parameter (e.g., `Box<String>` vs `Box<Integer>`), which collide into the same signature after erasure.
- Adding unnecessary bounds like `T extends Comparable<T>` to a class like `Box<T>` that doesn't need to compare elements.

## Summary

- **Type-safe parameters:** `Box<String>` enforces at compile time that the box holds only `String` values.
- **Avoid raw types:** A bare `Box` disables the compiler's type check and falls back to `Object`.
- **Type erasure:** Generic type arguments are checked at compile time and removed from the runtime bytecode.
- **No `new T()`:** Because `T` is erased at runtime, construct values outside and pass them in.
- **Bounded type parameters:** `<T extends Comparable<T>>` lets one generic method work on any comparable type such as `Integer` or `String`.

Next, you can combine generic collections and `Comparable` to build and sort an order book cleanly.

## Practice

1. A `Box<String>` is constructed with `"Meera"`. What does `box.get()` print, and why is `new Box<String>(86)` illegal?

:::answer
`box.get()` prints `Meera` as a `String` with no cast needed. `new Box<String>(86)` fails to compile because `T` is fixed to `String`, and `86` is an `int` (autoboxed to `Integer`), not a `String`—catching the mismatch at compile time rather than failing later at runtime.
:::

2. What do `smaller(80, 55)` and `smaller("Meera", "Aman")` return?

:::answer
They return `55` and `Aman`. Both `Integer` and `String` implement `Comparable`, satisfying `<T extends Comparable<T>>`, so the single generic method compares them via `compareTo` (`55 < 80`, and `"Aman"` comes alphabetically before `"Meera"`).
:::

## Interview Q&A

:::qa
What problem do generics solve?
---
Generics catch type mismatches at compile time instead of letting them crash at runtime. Without generics, a raw `Box` or `ArrayList` accepts any `Object` and forces manual casts that can throw `ClassCastException` at runtime. With `Box<String>` or `ArrayList<String>`, the compiler rejects invalid types like `86` before the code even runs.
:::

:::qa
What is type erasure?
---
Type erasure means Java checks generic type arguments at compile time and then removes them from the compiled bytecode, so `Box<String>` and `Box<Integer>` both become plain `Box` at runtime. Because `T` does not exist as a runtime class, operations like `new T()` and `instanceof Box<String>` are illegal.
:::

:::qa
Why should you avoid raw types?
---
Using a raw type like `Box` or `ArrayList` disables compile-time type checking and causes `get()` to return `Object`, forcing unsafe casts that can fail at runtime. Always specify the type argument (such as `Box<String>` or `List<Order>`) instead of dropping the angle brackets.
:::

:::qa
What does a type bound like `<T extends Comparable<T>>` do?
---
A bound restricts `T` to types that implement `Comparable<T>`, guaranteeing that `compareTo` is available inside the method. That lets `smaller(T a, T b)` compare both `Integer` and `String` values in one method while rejecting non-comparable types at compile time.
:::

:::qa
How does `Comparable<Card>` use generics?
---
`Comparable<T>` is a generic interface, so implementing `Comparable<Card>` specifies that `compareTo(Card other)` accepts a `Card` directly instead of `Object`—eliminating the need to cast inside `compareTo`, just like `Box<String>` eliminates casting on `get()`.
:::
