---
title: Functional Interfaces
slug: functional-interfaces
section: java-core
description: Predicate, Function, Consumer, and Supplier are Java's standard single-abstract-method interfaces in java.util.function.
tags: [predicate, function, consumer, supplier]
template: concept
---

## Why it matters

Creating a custom interface for every lambda clutters your codebase when almost every callback fits one of four shapes: test a condition, transform a value, perform an action, or supply a value. `java.util.function` provides standard interfaces that streams, `Optional`, and collection APIs already expect.

Where you'll see this in a real job: passing `Predicate` filters to query builders, `Function` mappers to DTO converters, or `Supplier` lazy fallbacks to caches and `Optional.orElseGet`.

## Definition

A **functional interface** has exactly **one abstract method** (any number of `default` or `static` methods is allowed).
- **`Predicate<T>`** — `boolean test(T t)` (checks a condition).
- **`Function<T, R>`** — `R apply(T t)` (transforms `T` into `R`).
- **`Consumer<T>`** — `void accept(T t)` (performs a side effect, returns nothing).
- **`Supplier<T>`** — `T get()` (takes no input, produces a `T` lazily).

## How it works

### 1. The Big Four in `java.util.function`

Because each interface has a single abstract method, a lambda binds directly to it. Even if an interface adds `default` helpers like `Predicate.and(...)` or `Function.andThen(...)`, it remains a valid functional interface.

```text
Predicate<Integer> pass = marks -> marks >= 40;
boolean ok = pass.and(m -> m < 100).test(86); // true
```

### 2. Choosing the Right Shape

| | Predicate | Function | Consumer | Supplier |
| --- | --- | --- | --- | --- |
| Signature | `boolean test(T)` | `R apply(T)` | `void accept(T)` | `T get()` |
| Syntax | `m -> m >= 40` | `s -> s.length()` | `s -> log(s)` | `() -> "guest"` |
| When to use | Filtering / validation | Mapping / conversion | Logging / saving | Lazy defaults / factories |
| Common pitfall | Calling `apply` instead of `test` | Returning `void` | Expecting a return value | Eagerly computing fallback |

Which one should you pick? Match the data flow: boolean check -> `Predicate`, input-to-output -> `Function`, side effect only -> `Consumer`, deferred creation -> `Supplier`. Keep custom domain interfaces (like `Greeting`) only when a domain method name clarifies call sites.

## Example

First, use all four standard functional interfaces together in one program.

```java PredUse.java run
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class PredUse {
    public static void main(String[] args) {
        // four shapes, four library interfaces
        Predicate<Integer> pass = marks -> marks >= 40;
        Function<String, Integer> len = text -> text.length();
        Consumer<String> say = text -> System.out.println(text);
        Supplier<String> guest = () -> "guest";
        System.out.println(pass.test(86));
        System.out.println(pass.test(30));
        System.out.println(len.apply("Meera"));
        say.accept(guest.get());
    }
}
```

**Expected output**

```output
true
false
5
guest
```

Next, compose two `Predicate`s using the `default` method `and`.

```java PassAnd.java run
import java.util.function.Predicate;

public class PassAnd {
    public static void main(String[] args) {
        // and is default; test is still the one abstract method
        Predicate<Integer> pass = marks -> marks >= 40;
        Predicate<Integer> room = marks -> marks < 100;
        System.out.println(pass.and(room).test(86));
        System.out.println(pass.and(room).test(30));
    }
}
```

**Expected output**

```output
true
false
```

### Try it yourself

`pass.test(40)` runs `marks -> marks >= 40`. What boolean does it return?

:::answer
`true`. `40 >= 40` is `true`, and `Predicate` invokes `test(...)`.
:::

## Common mistakes

- **Mixing up method names:** `Predicate` uses `test`, `Function` uses `apply`, `Consumer` uses `accept`, and `Supplier` uses `get`.
- **Giving `Supplier` a parameter:** `get()` takes zero arguments, so its lambda must start with `()`.
- **Using `Consumer` when you need a result:** `accept` returns `void`; use `Function` if you need a transformed value.
- **Adding a second abstract method:** Breaks lambda compatibility (`@FunctionalInterface` catches this at compile time).

## Summary

- A functional interface has exactly one abstract method (`default` and `static` methods don't break it).
- `Predicate<T>.test(T)` returns `boolean` for filtering and validation.
- `Function<T, R>.apply(T)` converts an input `T` to an output `R`.
- `Consumer<T>.accept(T)` performs a side effect and returns `void`.
- `Supplier<T>.get()` takes no arguments and lazily produces a value on demand.

Next, `Method References` shows how to shorten lambdas like `text -> text.length()` to `String::length`.

## Practice

1. With `Predicate<Integer> pass = marks -> marks >= 40;`, what do `pass.test(86)` and `pass.test(30)` print?

:::answer
`true` and `false`.
:::

2. Given `Function<String, Integer> len = text -> text.length();`, what does `len.apply("Meera")` return?

:::answer
`5`.
:::

## Interview Q&A

:::qa
What makes an interface a functional interface?
---
It must declare exactly one abstract method. Any number of `default` or `static` methods is allowed (for example, `Predicate.and`), and annotating with `@FunctionalInterface` asks the compiler to enforce this rule.
:::

:::qa
When do you choose Predicate over Function?
---
Use `Predicate<T>` when you only need a `boolean` decision (`test`), and `Function<T, R>` when you transform an input into another value (`apply`).
:::

:::qa
Why does Supplier matter for fallback values?
---
`Supplier<T>` defers computation until `get()` is actually called. APIs like `Optional.orElseGet(supplier)` avoid constructing expensive fallback objects when the primary value is already present.
:::

:::qa
What are the four abstract method names in java.util.function?
---
The four core abstract methods are `Predicate.test(T)` (returns `boolean`), `Function.apply(T)` (returns `R`), `Consumer.accept(T)` (returns `void`), and `Supplier.get()` (returns `T`).
:::