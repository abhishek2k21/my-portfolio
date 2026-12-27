---
title: Lambdas
slug: lambdas
section: java-core
description: A lambda is a concise anonymous function implementing a single-abstract-method interface.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

In the previous chapter, implementing a one-line `Greeting` with an anonymous class took five lines of `new Greeting() { public String hello(String name) { ... } }` just to return `"Hello, " + name`. When you only want to pass a small piece of behavior—a comparator, a pass/fail check, or a fee rule—all that class ceremony hides the actual logic.

A lambda strips away the boilerplate and lets you pass that single-method behavior inline, while keeping Java's full compile-time type safety.

## Definition

A **lambda** is a concise, unnamed function that implements a **functional interface** (an interface with **one abstract method**).

Its parameters sit before the arrow `->`, and the expression or `{ ... }` block sits after `->`. You rarely need to write parameter types because the compiler infers them from the target interface, and any local variable the lambda reads from the surrounding method must be **effectively final** (never reassigned). Any single-abstract-method interface works as a lambda target; the `@FunctionalInterface` annotation is optional and only asks the compiler to check that rule.

## How it works

### How target typing and the single-abstract-method rule work

Look at what `javac` does when it sees `Greeting greet = name -> "Hello, " + name;`:

1. **Check the target type:** The compiler looks at `Greeting` on the left-hand side and verifies it is an interface with **exactly one** abstract method (`String hello(String name)`). If `Greeting` had two abstract methods, `javac` wouldn't know which one you were implementing and would refuse to compile.
2. **Infer types:** Because `hello` takes a `String` and returns a `String`, `javac` infers `name` is a `String` and checks that `"Hello, " + name` produces a `String`.
3. **Expression vs block body:** For a single expression, omit `{}` and `return` (`name -> "Hello, " + name`). If you use a block body `{ ... }`, you must write an explicit `return` whenever the method is not `void`:

```java
Greeting greet = name -> "Hello, " + name;   // expression body (no braces or return)
Charge charge  = (extra) -> {                // block body (braces + explicit return)
    return fee + extra;
};
```

Keep lambdas short. Once a lambda grows beyond a few lines, extract a named method so it is easier to read and unit-test.

### Why captured local variables must be effectively final

Suppose `int fee = 40;` is declared in `main`, and `Charge charge = extra -> fee + extra;` uses `fee`. If you try adding `fee = 0;` before or after creating `charge`, the code will not compile.

Why? Because local variables live on `main`'s stack frame, which disappears when `main` returns, whereas `charge` is an object that can outlive `main`. To make that work, the lambda captures a **copy** of `fee`'s value. If Java allowed `fee` to be reassigned, the lambda's copy and `main`'s variable would silently diverge—so the compiler requires captured locals to be assigned once and never modified. (Instance and `static` fields live on the heap and don't have this compiler rule, though mutating shared state across threads is still unsafe.)

| | Lambda | Anonymous class | Named method |
| --- | --- | --- | --- |
| What it is | Single-method inline behavior | Full class body instance | Reusable method on a class |
| Syntax | `name -> "Hello, " + name` | `new Greeting() { ... }` | `String hello(String name)` |
| Best used for | Short callbacks, filters, comparators | Multiple methods or instance fields | Core domain logic you unit-test |
| Common pitfall | Reassigning a captured local | Noisy boilerplate for 1 method | Writing 30-line lambdas |

Use a lambda for short inline behavior, a named method for reusable or complex domain logic, and an anonymous class only when you need fields or multiple abstract methods.

### `@FunctionalInterface`, `this`, and passing a lambda as an argument

- **`@FunctionalInterface` is optional.** `Greeting` and `Charge` above have no annotation, yet lambdas target them fine because each has exactly one abstract method. Adding `@FunctionalInterface` just makes `javac` fail fast if someone later adds a second abstract method.
- **`this` means the enclosing object.** A lambda does not create a new object scope, so `this` inside it refers to the instance of the class that contains the lambda—and using `this` inside a lambda written in a `static` method or `static` context is illegal, just like any `this` in a `static` method. Inside an anonymous class, `this` refers to the anonymous object itself.
- **Lambdas are passed as arguments.** The most common use is handing behavior to a method whose parameter is a functional interface, such as `format("Meera", s -> this.prefix + s)`. The parameter type gives the lambda its target type.

The `LambdaThisDemo` program in the Example section shows all three together.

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

`fee` stays `40` and is never reassigned, so `extra -> fee + extra` captures it legally and returns `50` when called with `10`.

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

Unlike an anonymous class (where `this` points to the anonymous instance), `this` inside a lambda refers to the **enclosing class instance**. Adding `@FunctionalInterface` is optional, yet it asks `javac` to fail fast if someone adds a second abstract method.

```java LambdaThisDemo.java run
@FunctionalInterface
interface Formatter {
    String apply(String text);
}

public class LambdaThisDemo {
    private final String prefix = "HI ";

    String run() {
        // lambda "this" refers to LambdaThisDemo; passed directly as an argument
        return format("Meera", s -> this.prefix + s);
    }

    static String format(String input, Formatter fn) {
        return fn.apply(input);
    }

    public static void main(String[] args) {
        System.out.println(new LambdaThisDemo().run());
    }
}
```

**Expected output**

```output
HI Meera
```

## Common mistakes

- Targeting an interface with two or more abstract methods—lambdas only compile for single-abstract-method interfaces.
- Reassigning a local variable used inside a lambda, which breaks the effectively final rule.
- Thinking a lambda only works with interfaces marked `@FunctionalInterface`—any interface with exactly one abstract method is a valid target.
- Cramming multi-line business logic into a lambda instead of extracting a named method.
- Writing a block body `{ ... }` for a non-`void` method and forgetting the explicit `return` statement.

## Summary

- A lambda implements the single abstract method of a functional interface without anonymous-class boilerplate.
- Use `param -> expr` for a single expression, and `(params) -> { return ...; }` when you need a multi-statement block.
- Captured local variables must be effectively final (assigned once and never reassigned).
- Any single-abstract-method interface can be a lambda target (`@FunctionalInterface` is optional), `this` inside a lambda is the enclosing instance, and lambdas are often passed directly as method arguments.
- Keep lambdas short for inline behavior and move complex logic into named methods.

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
An anonymous class can define fields and implement multiple abstract methods, whereas a lambda implements only one abstract method with minimal syntax. Inside an anonymous class `this` is the anonymous object; inside a lambda `this` is the enclosing class instance (and in a `static` context, `this` inside a lambda is illegal, just like in any `static` method). Both can capture effectively final local variables.
:::

:::qa
When should you avoid writing a lambda?
---
When the target interface has more than one abstract method, when you need mutable instance state, or when the logic is complex enough that a named method is clearer to read, debug, and unit-test.
:::

### Say this in the interview:

- "A lambda implements any functional interface (one with a single abstract method; `@FunctionalInterface` is optional but recommended) and can be passed directly as a method argument."
- "Unlike an anonymous class, `this` inside a lambda refers to the enclosing class instance rather than the lambda itself."
- "A lambda can capture local variables only if they are effectively final, preventing unsafe mutation across threads or deferred callbacks."
