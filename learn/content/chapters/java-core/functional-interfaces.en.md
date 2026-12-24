---
title: Functional Interfaces
slug: functional-interfaces
section: java-core
description: Predicate, Function, Consumer, and Supplier are the library's one-method interfaces, and a lambda targets one of them.
tags: [predicate, function, consumer, supplier]
template: concept
---

## Why it matters

So far, every lambda needed its own custom interface written in the file, even though the standard library already provides the four common shapes you keep reinventing: a test, a conversion, an action, and a value supplier. Using those standard types lets a method accept `Predicate<Integer>`, so any caller can pass `marks -> marks >= 40`. Interviewers expect you to know these four interfaces and the rule that a functional interface has only one abstract method rather than a large list of methods. Where you'll see this in a real job: writing a filter predicate today that can be passed directly into a stream tomorrow.

## Definition

A functional interface is an interface with exactly one abstract method. `Predicate<T>` tests a value and returns a `boolean`, `Function<T, R>` converts a `T` into an `R`, `Consumer<T>` accepts a value and returns nothing, and `Supplier<T>` takes no input and returns a value. Tiny example: `marks -> marks >= 40` tested with `86` returns `true`, and with `30` returns `false`.

## How it works

### The four

`Predicate<Integer> pass = marks -> marks >= 40` matches `boolean test(T)`, where `pass.test(86)` is `true` and `pass.test(30)` is `false`. The single type argument is the input type, because the return type is always `boolean`.

`Function<String, Integer> len = text -> text.length()` matches `R apply(T)`, where the first type argument is the input and the second is the result, so `len.apply("Meera")` returns `5`. Even if a function returns the same type it takes, it is still a `Function`—you do not need a separate name for that case.

`Consumer<String> say = text -> System.out.println(text)` matches `void accept(T)` and represents an action with no return value. In our sample, it simply prints the guest name; if it also needed to return a fee, it would be a `Function`, not a `Consumer`.

`Supplier<String> guest = () -> "guest"` matches `T get()` and takes no input. In the `Optional` chapter, `orElseGet` will take a `Supplier` so a fallback value is not built unless the value is missing; here, `guest.get()` just returns `"guest"`.

All four interfaces live in `java.util.function`, so you only write the lambdas, not the interfaces. A `default` method on an interface—such as `Predicate.and`—does not count as a second abstract method, so the single abstract method (`test`) still makes the lambda legal.

If your lambda needs a shape that does not fit these four—such as taking two numbers and returning a third—define your own interface instead of forcing it under `Function`.

### Do not invent a fifth for a one-off

Use these four whenever the shape is simply test, convert, accept, or supply. When a domain-specific name makes the code clearer, keep your own interface—`Greeting.hello` from the lambda chapter communicates intent at a call site much better than `Function<String, String>`. Library types are great for passing generic behavior, while your own interfaces express your program's nouns.

| | Predicate | Function | Consumer | Supplier |
| --- | --- | --- | --- | --- |
| What it is | A test | A conversion | An action | A source |
| Syntax | `marks -> marks >= 40` | `text -> text.length()` | `text -> System.out.println(text)` | `() -> "guest"` |
| When to use | Keep or drop a value | Turn one type into another | Print or save, no result | A value computed when asked |
| Performance or memory | One call to `test` | One call to `apply` | One call to `accept` | One call to `get` |
| Common pitfall | Returning the value instead of a boolean | Using it when you need no result | Using it when you need a result | Building an expensive value before you know you need it |

Match the shape. A boolean is a predicate. A transformed value is a function. A side effect is a consumer. A delayed value is a supplier.

## Example

Here are all four standard functional interfaces in one program. Guess the four output lines.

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

`pass.test(86)` returns `true` and `pass.test(30)` returns `false` against the `40` threshold. Next, `len.apply("Meera")` returns `5` for the string's length. Finally, `guest.get()` produces `"guest"` on demand, and `say.accept(...)` prints it directly without returning a value (which is why we do not wrap `say.accept` in `System.out.println`).

Notice how `Predicate.and` is a `default` method that combines two predicates and returns `true` only when both pass.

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

`86` passes both checks (`>= 40` and `< 100`), whereas `30` fails the first check so `and` returns `false`. Because `and` is a `default` method rather than a second abstract method, `Predicate` remains a valid functional interface for lambdas.

Try it yourself: `pass.test(40)` runs `marks -> marks >= 40`. What boolean does it return?

:::answer
`true`. `40` is greater than or equal to `40`, so the boundary score itself passes (`30` returned `false` in the program). Remember that the method on `Predicate` is `test`, not `apply`.
:::

## Common mistakes

- Using `Consumer` when you need a return value like a computed fee—that is a `Function`.
- Expecting `Predicate` to return a number instead of a `boolean`.
- Calling `apply` on a `Predicate` instead of `test`.
- Giving a `Supplier` lambda a parameter—`get()` takes no arguments, so the lambda starts with `()`.
- Writing your own `Predicate` interface and shadowing `java.util.function.Predicate`.
- Adding a second abstract method to a functional interface and still expecting a lambda to compile.

## Summary

- **Single abstract method:** A functional interface has exactly one abstract method; `default` methods do not count against that limit.
- **Predicate:** `test(T)` returns `boolean` to keep or reject values.
- **Function:** `apply(T)` converts an input type `T` into a result type `R`.
- **Consumer:** `accept(T)` performs an action and returns `void`.
- **Supplier:** `get()` takes no input and produces a value when called.

Next, method references let you write `String::length` instead of `text -> text.length()` when a lambda simply calls an existing method.

## Practice

1. With `Predicate<Integer> pass = marks -> marks >= 40;`, what do `pass.test(86)` and `pass.test(30)` print?

:::answer
`true` and `false`. `86` is at least `40`, while `30` is below `40`. A `Predicate` always returns a `boolean` from `test`, unlike a `Function` that returns a transformed value.
:::

2. Given `Function<String, Integer> len = text -> text.length();`, what does `len.apply("Meera")` return?

:::answer
`5`. `apply` accepts the `String` `"Meera"` and returns its `Integer` character count (`5`). The type arguments list input first and result second; a `Predicate` could not hold this lambda because `length()` is not a `boolean`.
:::

## Interview Q&A

:::qa
What makes an interface a functional interface?
---
It must have exactly one abstract method—like `Predicate.test`, `Function.apply`, `Consumer.accept`, or `Supplier.get`. Default methods (such as `Predicate.and`) and `static` methods do not count as extra abstract methods, so lambdas still compile. Adding a second abstract method disqualifies the interface from being used with a lambda.
:::

:::qa
When do you choose Predicate over Function?
---
Choose `Predicate` when the result is a `boolean` test (like `marks >= 40` to filter students), and choose `Function` when you transform an input into another value (like converting a name to its `Integer` length). Use `Consumer` when you only perform an action with no return value, and `Supplier` when you produce a value with no input.
:::

:::qa
Why does Supplier matter for fallback values?
---
Because `guest.get()` defers building the value until it is actually requested. If you eagerly construct `String fallback = expensiveDefault()`, you pay that cost even when the real value is present. Methods like `Optional.orElseGet` accept a `Supplier` so the fallback runs only when the `Optional` is empty.
:::

:::qa
Should every lambda use java.util.function interfaces?
---
No. Use `java.util.function` types when passing generic behaviors like tests or conversions into utility methods or streams. Keep your own domain interfaces (like `Greeting.hello`) when a domain-specific method name makes call sites clearer. Both are valid functional interfaces for lambdas.
:::

:::qa
What are the four abstract method names to remember?
---
`Predicate.test`, `Function.apply`, `Consumer.accept`, and `Supplier.get`. Mixing them up is a compile error—for example, `say.accept(...)` returns `void` (so you cannot pass it to `println`), whereas `len.apply(...)`, `pass.test(...)`, and `guest.get()` return values.
:::
