---
title: Functional Interfaces
slug: functional-interfaces
section: java-core
description: Predicate, Function, Consumer, and Supplier are Java's standard single-abstract-method interfaces in java.util.function.
tags: [predicate, function, consumer, supplier]
template: concept
---

## Why it matters

Before Java 8, if you wanted to pass a small piece of behaviour—like "check if marks are at least 40" or "print a user's name"—you had to invent your own interface (`Checker`, `Transformer`, `Printer`) every single time. Across a real codebase, you would end up with dozens of identical one-method interfaces that cannot talk to each other.

Instead of letting every developer reinvent the wheel, Java ships four core shapes in `java.util.function` (plus specialized variants like `BiFunction`, `UnaryOperator`, and primitive types) that cover almost every callback you will ever write, and APIs like Streams (ch43) and `Optional` (ch44) are built directly on top of them.

## Definition

A **functional interface** is an interface with **exactly one abstract method**. It can have as many `default` or `static` helper methods as it wants—and abstract methods matching public methods of `java.lang.Object` (such as `equals`, `hashCode`, or `toString`) do not count toward the limit either—as long as there is only one abstract method for a lambda to implement.

In `java.util.function`, the four workhorses are:
- `Predicate<T>` checks a condition and returns a `boolean` through `test(T t)`.
- `Function<T, R>` takes a `T` and transforms it into an `R` through `apply(T t)`.
- `Consumer<T>` takes a `T`, performs a side effect like printing or saving, and returns nothing (`void`) through `accept(T t)`.
- `Supplier<T>` takes zero arguments and produces a `T` on demand through `get()`.

## How it works

### Tracing the four shapes on the whiteboard

Whenever you write a lambda, pause and ask one question: *what goes in, and what comes out?* That single question tells you which of the four interfaces the lambda binds to.

- Nothing in, value out (`() -> "guest"`) maps to `Supplier<T>`.
- Value in, nothing out (`text -> System.out.println(text)`) maps to `Consumer<T>`.
- Value in, `boolean` out (`marks -> marks >= 40`) maps to `Predicate<T>`.
- Value in, transformed value out (`text -> text.length()`) maps to `Function<T, R>`.

Because each interface has just one abstract method, the compiler knows which method your lambda is implementing. Even when `Predicate` includes `default` methods like `and(...)`, `or(...)`, or `negate()`, those already have bodies—so `test(T t)` remains the single abstract method, and lambdas still bind cleanly:

```java
Predicate<Integer> pass = marks -> marks >= 40;
boolean ok = pass.and(m -> m < 100).test(86); // true
```

### Comparing the four core interfaces

| | Predicate | Function | Consumer | Supplier |
| --- | --- | --- | --- | --- |
| Signature | `boolean test(T)` | `R apply(T)` | `void accept(T)` | `T get()` |
| Syntax | `m -> m >= 40` | `s -> s.length()` | `s -> log(s)` | `() -> "guest"` |
| When to use | Filtering / validation | Mapping / conversion | Logging / saving | Lazy defaults / factories |
| Common pitfall | Calling `apply` instead of `test` | Returning `void` | Expecting a return value | Eagerly computing fallback |

Keep custom `@FunctionalInterface` types (like a domain-specific `DiscountRule`) only when a domain-specific method name makes the call site genuinely clearer to read. For everything else, stick to the built-in `java.util.function` interfaces so your code plugs straight into Streams (ch43) and `Optional` (ch44).

### Composing `Function`s and avoiding autoboxing with primitive variants

`Function<T, R>` includes two `default` composition methods:
- **`f.andThen(g)`** runs `f` first, then passes its result to `g` (`g(f(x))`).
- **`f.compose(g)`** runs `g` first, then passes its result to `f` (`f(g(x))`).

Beyond the four core shapes, `java.util.function` also provides two-argument and same-type variants (`BiFunction<T, U, R>`, `UnaryOperator<T>`) and **primitive specializations** such as `IntPredicate`, `IntFunction<R>`, and `ToIntFunction<T>`. Primitive variants take or return raw `int`, `long`, or `double` directly so tight loops and streams don't waste allocations boxing primitives into `Integer`.

## Example

First, use all four core functional interfaces together in one program.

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

Finally, compose two `Function`s with `andThen` and `compose`, and check an `int` without boxing using `IntPredicate` and `IntFunction`.

```java FuncCompose.java run
import java.util.function.Function;
import java.util.function.IntFunction;
import java.util.function.IntPredicate;

public class FuncCompose {
    public static void main(String[] args) {
        // andThen runs left-to-right; compose runs right-to-left
        Function<Integer, Integer> addTwo = x -> x + 2;
        Function<Integer, Integer> timesThree = x -> x * 3;
        System.out.println(addTwo.andThen(timesThree).apply(4));
        System.out.println(addTwo.compose(timesThree).apply(4));

        // primitive variants avoid Integer boxing
        IntPredicate isEven = n -> n % 2 == 0;
        IntFunction<String> label = n -> "num=" + n;
        System.out.println(isEven.test(4));
        System.out.println(label.apply(4));
    }
}
```

**Expected output**

```output
18
14
true
num=4
```

### Try it yourself

`pass.test(40)` runs `marks -> marks >= 40`. What boolean does it return?

:::answer
`true`. `40 >= 40` is `true`, and `Predicate` invokes `test(...)`.
:::

## Common mistakes

- Calling `apply` on a `Predicate` or `test` on a `Function`—remember `Predicate` uses `test`, `Function` uses `apply`, `Consumer` uses `accept`, and `Supplier` uses `get`.
- Giving a `Supplier` lambda a parameter; `get()` takes zero arguments, so the lambda must start with `()`.
- Reaching for `Consumer` when you actually need a transformed value back—`accept` returns `void`, so use `Function` whenever the caller expects a result.
- Adding a second abstract method to an interface that lambdas already target; `@FunctionalInterface` asks the compiler to catch that mistake immediately.

## Summary

- A functional interface has exactly one abstract method (`default` and `static` methods do not break it).
- `Predicate<T>.test(T)` returns a `boolean` for filtering and validation.
- `Function<T, R>.apply(T)` converts an input `T` to an output `R`.
- `Consumer<T>.accept(T)` performs a side effect and returns `void`.
- `Supplier<T>.get()` takes no arguments and lazily produces a value on demand; compose `Function`s with `andThen`/`compose` and use primitive variants (`IntPredicate`, `IntFunction`) to avoid autoboxing.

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
It must declare exactly one abstract method. Any number of `default` or `static` methods—plus abstract methods matching `java.lang.Object` (`equals`, `hashCode`, `toString`)—are allowed (for example, `Predicate.and`), and annotating with `@FunctionalInterface` asks the compiler to enforce this rule.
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

### Say this in the interview:

- "The four core `java.util.function` shapes are `Predicate<T>` (`T -> boolean`), `Function<T, R>` (`T -> R`), `Consumer<T>` (`T -> void`), and `Supplier<T>` (`() -> T`)."
- "`default` and `static` methods on an interface—plus methods matching `java.lang.Object`—do not count against the single-abstract-method rule."
- "Use primitive specializations like `IntPredicate` or `ToIntFunction` on hot paths to avoid autoboxing overhead."
