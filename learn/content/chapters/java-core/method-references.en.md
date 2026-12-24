---
title: Method References
slug: method-references
section: java-core
description: A method reference points at a method you already have, such as String::length, and it does not write new behaviour.
tags: [method-reference, lambda]
template: concept
---

## Why it matters

Writing `text -> text.length()` names a parameter only to immediately call a method that already exists. `String::length` expresses the exact same thing, making it clear at a glance which method runs without wrapping it in a tiny lambda. Interviewers commonly ask for all four forms: static, bound instance, unbound instance, and constructor references. Where you'll see this in a real job: writing `names.forEach(System.out::println)` instead of a lambda that just forwards its argument to `println`.

## Definition

A method reference is shorthand for a lambda that does nothing except call one existing method. The `::` operator separates the owner (a class or object) from the method name, and the target type is still a functional interface. Tiny example: `Function<String, Integer> len = String::length`, followed by `len.apply("Meera")`, returns `5`.

## How it works

### The four forms

An unbound instance reference like `String::length` receives the target object as an argument when called, so `len.apply("Meera")` runs `"Meera".length()`. A bound instance reference like `System.out::println` already has the object chosen (`System.out`), so `names.forEach(System.out::println)` calls `println` on `System.out` for each name. A static reference points to a static method such as `Integer::compare` or `Integer::sum`, and a constructor reference like `Card::new` matches a functional interface that returns a `Card`. This chapter's examples demonstrate the unbound, bound, and static forms.

The referenced method's signature must match the functional interface's single abstract method. `forEach` expects a `Consumer`, and `System.out::println` fits because it takes a string and returns `void`. `String::length` returns an `int`, so it fits `Function<String, Integer>`, not `Consumer`.

Use a method reference only when the lambda would do nothing but call that single method. If you need to add a null check, append a word, or make a second call—like `name -> name.length() + 1`—write a lambda instead.

### Not a string of code

`String::length` is not a string `"length"` looked up at runtime. The compiler verifies at compile time that `length` exists on `String` and that its types match, so a typo like `String::lenght` fails immediately during compilation.

Calling `forEach` does not copy the list; it simply walks the elements in order. Because our example uses an `ArrayList`, adding `"Aman"` then `"Meera"` guarantees `"Aman"` prints first and `"Meera"` second, whereas a `HashSet` would not guarantee that order.

When you only want a string's length, `String::length` says it cleanly; if you needed to append `"letters"` or replace a blank name with `"guest"`, a lambda gives you room for that logic. Later in the streams chapter, `Integer::sum` will be used to add numbers in a pipeline, without needing to bring streams in here.

| | method reference | lambda |
| --- | --- | --- |
| What it is | A pointer at one existing method | A small body you write |
| Syntax | `String::length` | `text -> text.length()` |
| When to use | The body would only be that call | You add a check, a word, or a second step |
| Performance or memory | Same class generation as a lambda | The same |
| Common pitfall | Using it when the body is not a pure call | A lambda that only forwards to one method |

If you can name the method and stop, use `::`. If you would write more than the call, use a lambda. In interviews, it also helps to know the four kinds of method references: static (`Integer::parseInt`), bound instance (`System.out::println`), unbound instance (`String::length`, where the target object comes in as the first parameter), and constructor (`ArrayList::new`), which creates a new object cleanly without boilerplate.

## Example

First, get a string's length and print each name in a list using method references. Guess the three output lines.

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

`len.apply("Meera")` runs `"Meera".length()` and returns `5`. Then `names.forEach(System.out::println)` calls `println` on `System.out` for each element in insertion order (`"Aman"` then `"Meera"`). Both `String::length` and `System.out::println` behave identically to the lambdas `text -> text.length()` and `text -> System.out.println(text)`, just without naming the forwarded parameter.

Next, a static method reference passes both arguments straight into `Integer.sum`.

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

`Add.apply` takes two `int` values and returns an `int`, which matches `Integer.sum(int, int)` directly, so `add.apply(40, 10)` returns `50`. It is equivalent to `(left, right) -> Integer.sum(left, right)` with less boilerplate.

Try it yourself: `String::length` is applied to `"Aman"`. What integer does `apply("Aman")` return?

:::answer
`4`. `"Aman"` has four characters; `apply("Aman")` passes `"Aman"` as the receiver to `String.length()`, just as `"Meera"` returned `5`.
:::

## Common mistakes

- Trying to use `String::length` when you also need a null check—write a lambda instead.
- Calling `forEach(System.out::println)` on a `HashSet` and expecting a fixed print order.
- Writing a constructor reference like `Card::new` when no constructor matches the functional interface's parameter list.
- Treating `length` as a string name looked up at runtime rather than a compile-time checked method.
- Using a method reference when the body needs two steps—extra steps belong in a lambda.
- Passing `String::length` to `forEach`, which expects a `Consumer` (`void` return) rather than a `Function`.

## Summary

- **Single call:** A method reference is shorthand for a lambda that only invokes one existing method.
- **Unbound instance:** `String::length` uses the incoming argument as the receiver object.
- **Bound instance:** `System.out::println` already fixes the target object (`System.out`).
- **Static and constructor:** `Integer::sum` and `Card::new` complete the four forms.
- **Order depends on the collection:** `ArrayList.forEach` preserves insertion order, whereas `HashSet` does not.

Next, streams let you filter, map, and reduce collections without manual loops, using method references like `String::length` and `Integer::sum` inside the pipeline.

## Practice

1. With `Function<String, Integer> len = String::length;`, what does `len.apply("Meera")` print?

:::answer
`5`. `apply` passes `"Meera"` as the receiver to `String.length()` and returns its character count, equivalent to `text -> text.length()`.
:::

2. An `ArrayList` adds `"Aman"` then `"Meera"`, and calls `forEach(System.out::println)`. What are the two output lines?

:::answer
`Aman` followed by `Meera`. `forEach` visits the `ArrayList` in insertion order and calls `println` on `System.out` (a `HashSet` would not guarantee that order).
:::

## Interview Q&A

:::qa
What is a method reference?
---
A method reference is shorthand for a lambda whose body only calls one existing method—such as `String::length` for `text -> text.length()` or `System.out::println` for `text -> System.out.println(text)`. The compiler verifies at compile time that the method exists and matches the target functional interface. Use a lambda instead whenever you need a null check or extra logic.
:::

:::qa
What are the four forms of method references?
---
1. Static method (`Integer::sum`), where all parameters become method arguments.
2. Bound instance (`System.out::println`), where the receiver object (`System.out`) is already fixed.
3. Unbound instance (`String::length`), where the first argument becomes the receiver object.
4. Constructor (`Card::new`), which matches a constructor with the functional interface's parameters.
The target functional interface determines which form fits.
:::

:::qa
Why is the forEach output order stable in RefUse?
---
Because `names` is an `ArrayList`, so `forEach` visits index `0` (`"Aman"`) and then index `1` (`"Meera"`). Method references do not sort or reorder elements; if you swapped the `ArrayList` for a `HashSet`, `forEach` would no longer guarantee insertion order.
:::

:::qa
When is a lambda clearer than a method reference?
---
Whenever the body does more than forward a single call—for example, `name -> name == null ? 0 : name.length()` adds a null check, and `extra -> fee + extra` captures a local variable and adds it. Neither can be expressed as a single method reference.
:::

:::qa
Does a method reference work via runtime reflection?
---
No. It compiles into a functional interface implementation just like a lambda, with no string-based runtime lookup. `String::length` is type-checked against `String` at compile time, so a typo like `String::lenght` fails immediately during compilation.
:::
