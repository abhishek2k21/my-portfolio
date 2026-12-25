---
title: Lambdas
slug: lambdas
section: java-core
description: A lambda is a concise anonymous function implementing a single-abstract-method interface.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

Writing a full anonymous class just to pass a one-line callback—like a comparator, filter, or fee rule—adds noisy boilerplate. A lambda lets you pass that behavior inline as a value while preserving full static type safety.

Where you'll see this in a real job: passing sort comparators, stream filters, event handlers, or retry callbacks without creating single-use helper classes.

## Definition

A **lambda** is a compact implementation of a functional interface (an interface with **one abstract method**).
- Parameters sit before `->`, and the expression or `{}` block sits after `->`.
- Parameter types are usually inferred from the target interface.
- Captured local variables must be **effectively final** (never reassigned).

## How it works

### 1. Syntax & Single Abstract Method Rule

A lambda only compiles when its target type is an interface with a single abstract method. If an interface has two abstract methods, use a regular or anonymous class instead.

```text
Greeting greet = name -> "Hello, " + name;   // expression body (no braces or return)
Charge charge  = (extra) -> {                // block body (braces + explicit return)
    return fee + extra;
};
```

Keep lambdas short. If a lambda grows beyond a few lines, extract a named method and reference it.

### 2. Effectively Final Capture

A lambda can read local variables from the enclosing scope only if those variables are never reassigned before or after the lambda. Because the lambda captures a copy of the local variable, mutating it would create ambiguity.

- Instance and `static` fields do not have this compiler restriction, though mutating shared state across threads is unsafe.

### 3. Choosing Between Lambda, Anonymous Class, and Named Method

| | Lambda | Anonymous class | Named method |
| --- | --- | --- | --- |
| What it is | Single-method inline behavior | Full class body instance | Reusable method on a class |
| Syntax | `name -> "Hello, " + name` | `new Greeting() { ... }` | `String hello(String name)` |
| When to use | Short callbacks, filters, comparators | Multiple methods or instance state | Core domain logic you unit-test |
| Common pitfall | Reassigning a captured local | Noisy boilerplate for 1 method | Writing 30-line lambdas instead |

Which one should you pick? Use a lambda for short inline behavior, a named method for reusable/testable domain logic, and an anonymous class only when you need fields or multiple methods.

## Example

First, implement two single-method interfaces (`Greeting` and `Charge`) with lambdas, including capturing an effectively final local variable `fee`.

```java LambdaGreet.java run
public class LambdaGreet {
    public static void main(String[] args) {
        // the lambda is the hello method
        Greeting greet = name -> "Hello, " + name;
        System.out.println(greet.hello("Meera"));
        int fee = 40;
        Charge charge = extra -> fee + extra;
        System.out.println(charge.total(10));
    }
}

interface Greeting {
    String hello(String name);
}

interface Charge {
    int total(int extra);
}
```

**Expected output**

```output
Hello, Meera
50
```

- `fee` is `40` and never reassigned, so `extra -> fee + extra` captures it legally and returns `50`.

Next, implement a boolean predicate interface `Pass`.

```java LambdaPass.java run
public class LambdaPass {
    public static void main(String[] args) {
        // a second interface, still one method
        Pass pass = marks -> marks >= 40;
        System.out.println(pass.ok(40));
        System.out.println(pass.ok(39));
    }
}

interface Pass {
    boolean ok(int marks);
}
```

**Expected output**

```output
true
false
```

### Try it yourself

`fee` is `40`, and the lambda is `extra -> fee + extra`. What does `total(10)` print, and what happens if you reassign `fee = 0;` before creating the lambda?

:::answer
It prints `50`. Reassigning `fee = 0;` causes a compile error because captured local variables must be effectively final.
:::

## Common mistakes

- **Targeting a multi-method interface:** Lambdas only work for interfaces with one abstract method.
- **Reassigning captured locals:** Changing a local variable used inside a lambda fails to compile.
- **Writing huge lambdas:** Multi-line business logic belongs in a named method for readability and testing.
- **Using `{}` without `return`:** A block body `{ ... }` requires an explicit `return` when the method isn't `void`.

## Summary

- A lambda implements the single abstract method of a functional interface without class boilerplate.
- Use `param -> expr` for single expressions, and `(params) -> { return ...; }` for multi-statement blocks.
- Captured local variables must be effectively final (assigned once, never modified).
- Parameter types are inferred by the compiler from the target interface.
- Prefer named methods for complex domain logic and lambdas for short inline behaviors.

Next, `Functional Interfaces` introduces Java's built-in `Predicate`, `Function`, `Consumer`, and `Supplier` types so you don't have to define custom interfaces every time.

## Practice

1. With `Greeting greet = name -> "Hello, " + name;`, what does `greet.hello("Meera")` print?

:::answer
`Hello, Meera`.
:::

2. Given `int fee = 40;` and `extra -> fee + extra`, what does `total(10)` return, and why would `fee = 0;` fail to compile?

:::answer
`50`. Adding `fee = 0;` breaks the effectively-final requirement on captured local variables.
:::

## Interview Q&A

:::qa
What is a lambda in Java?
---
A lambda is a concise, anonymous function that implements the single abstract method of a functional interface. The compiler infers parameter types from the target interface and generates the underlying implementation.
:::

:::qa
What does effectively final mean?
---
A local variable captured by a lambda cannot be reassigned anywhere in the enclosing method, even if it is not explicitly marked `final`. This is required because the lambda captures a copy of the variable's value.
:::

:::qa
How does a lambda differ from an anonymous class?
---
An anonymous class can define fields and implement multiple abstract methods, whereas a lambda implements only one abstract method with minimal syntax. Both can capture effectively final local variables.
:::

:::qa
When should you avoid writing a lambda?
---
When the target interface has more than one abstract method, when you need mutable instance state, or when the logic is complex enough that a named method is clearer to read, debug, and unit-test.
:::