---
title: Method References
slug: method-references
section: java-core
description: A method reference (::) is shorthand for a lambda that does nothing except call one existing method.
tags: [method-reference, lambda]
template: concept
---

## Why it matters

Writing `text -> text.length()` declares a parameter only to forward it straight into an existing method. `String::length` expresses the exact same intent with less noise and zero ambiguity.

Where you'll see this in a real job: passing `String::length` or `User::getEmail` into stream `map(...)` calls, `Integer::sum` into `reduce(...)`, or `System.out::println` into `forEach(...)`.

## Definition

A **method reference** (`Owner::method`) is shorthand for a lambda that calls one existing method and does nothing else.
- Verified at **compile time** against the target functional interface (no runtime reflection).
- Four forms: **static** (`Integer::sum`), **bound instance** (`System.out::println`), **unbound instance** (`String::length`), and **constructor** (`Card::new`).

## How it works

### 1. The Four Forms

```text
Integer::sum          // static:        (a, b) -> Integer.sum(a, b)
System.out::println   // bound:         x -> System.out.println(x)  (receiver fixed)
String::length        // unbound:       s -> s.length()             (first arg is receiver)
ArrayList::new        // constructor:   () -> new ArrayList<>()
```

The referenced method's parameter list and return type must match the target functional interface's single abstract method. `System.out::println` fits `Consumer<String>` (`void`), whereas `String::length` fits `Function<String, Integer>` (`int`).

### 2. Method Reference vs. Lambda

| | Method reference | Lambda |
| --- | --- | --- |
| What it is | Pointer to one existing method | Inline function body |
| Syntax | `String::length` | `text -> text.length()` |
| When to use | Single direct method call | Null checks, math, or multiple steps |
| Common pitfall | Forcing `::` when extra logic is needed | Writing `x -> System.out.println(x)` |

Which one should you pick? Use `::` when the lambda only forwards arguments to one method. Use a lambda whenever you add a null check, extra arithmetic, or a second step (e.g., `s -> s == null ? 0 : s.length()`).

## Example

First, use `String::length` (unbound instance) and `System.out::println` (bound instance).

```java RefUse.java run
import java.util.ArrayList;
import java.util.function.Function;

public class RefUse {
    public static void main(String[] args) {
        // String::length is the method, not a new class
        Function<String, Integer> len = String::length;
        System.out.println(len.apply("Meera"));
        ArrayList<String> names = new ArrayList<String>();
        names.add("Aman");
        names.add("Meera");
        names.forEach(System.out::println);
    }
}
```

**Expected output**

```output
5
Aman
Meera
```

- `names` is an `ArrayList`, so `forEach(System.out::println)` visits `"Aman"` then `"Meera"` in insertion order.

Next, pass both arguments into a static method reference (`Integer::sum`).

```java SumRef.java run
public class SumRef {
    public static void main(String[] args) {
        // static method, both numbers arrive as arguments
        Add add = Integer::sum;
        System.out.println(add.apply(40, 10));
    }
}

interface Add {
    int apply(int left, int right);
}
```

**Expected output**

```output
50
```

### Try it yourself

`String::length` is applied to `"Aman"`. What integer does `apply("Aman")` return?

:::answer
`4`. `"Aman"` is passed as the receiver to `"Aman".length()`.
:::

## Common mistakes

- **Forcing `::` when extra logic is needed:** Null checks or `+ 1` offsets require a lambda, not a method reference.
- **Signature mismatch:** Passing `String::length` (returns `int`) where a `Consumer` (`void`) is expected fails to compile.
- **Assuming `forEach` sorts:** `forEach(System.out::println)` follows the collection's order (`ArrayList` keeps insertion order; `HashSet` does not).
- **Thinking `::` uses reflection:** Method references are type-checked at compile time just like lambdas.

## Summary

- A method reference (`::`) is shorthand for a lambda that only invokes one existing method.
- Four forms exist: static (`Integer::sum`), bound instance (`System.out::println`), unbound instance (`String::length`), and constructor (`Card::new`).
- The compiler checks method existence and signature match at compile time.
- Fall back to a lambda whenever you need null checks, transformations, or multiple statements.
- `forEach(System.out::println)` preserves the iteration order of the underlying collection.

Next, `Streams` uses method references like `String::length` and `Integer::sum` inside declarative data pipelines.

## Practice

1. With `Function<String, Integer> len = String::length;`, what does `len.apply("Meera")` print?

:::answer
`5`.
:::

2. An `ArrayList` adds `"Aman"` then `"Meera"`, and calls `forEach(System.out::println)`. What are the two output lines?

:::answer
`Aman` followed by `Meera`.
:::

## Interview Q&A

:::qa
What is a method reference?
---
It is a compact syntax (`Owner::method`) for a lambda that does nothing but call one existing method—such as `String::length` instead of `s -> s.length()`.
:::

:::qa
What are the four forms of method references?
---
Static (`Integer::sum`), bound instance (`System.out::println`—receiver already fixed), unbound instance (`String::length`—first argument becomes receiver), and constructor (`Card::new`).
:::

:::qa
When is a lambda better than a method reference?
---
Whenever you need more than a single direct call—such as null checks (`s -> s == null ? 0 : s.length()`), extra math, or logging before returning.
:::

:::qa
Does a method reference use runtime reflection?
---
No. The compiler resolves and type-checks the target method at compile time, generating the same functional interface implementation as a lambda.
:::