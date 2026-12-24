---
title: Lambdas
slug: lambdas
section: java-core
description: A lambda is a small function you can pass, when the interface has one abstract method.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

Earlier, `AnonGreet` needed several lines of boilerplate just to say hello, because the whole anonymous class existed only to hold `hello`. A lambda lets you write that single method as a small function you can pass around, while keeping the interface so the caller still has a clear type. Interviewers commonly ask about the single-abstract-method rule and why captured local variables must be effectively final. Where you'll see this in a real job: passing a short fee rule like `extra -> fee + extra` directly into a method, instead of creating a one-off `AddFee` class that nobody will reuse.

## Definition

A lambda is a small function you can pass around—essentially the body of a single abstract method written without a surrounding class. The parameters sit before `->`, and the expression or block after `->` is the method body. Tiny example: `name -> "Hello, " + name`, when called with `hello("Meera")`, prints `Hello, Meera`.

## How it works

### One method

A lambda's target type must be an interface with exactly one abstract method. Because `Greeting` has only `hello`, the lambda's parameter list matches it and `name -> "Hello, " + name` becomes the implementation of `hello`. The compiler generates the underlying class for you, so you do not have to name it. If an interface has two abstract methods, a lambda will not fit and you must write a class instead. The next chapter on functional interfaces introduces standard library interfaces like `Predicate`, `Function`, `Consumer`, and `Supplier`, while this chapter uses two simple custom interfaces in the examples.

A block body uses curly braces `{}` and an explicit `return` statement, whereas a single-expression body needs neither braces nor `return`. Prefer the expression form when the body is one value, and avoid writing long multi-line stories inside a lambda—a named method is much easier to read and test.

### Effectively final

A lambda can read a local variable only if that variable is never reassigned. Writing `int fee = 40` and `extra -> fee + extra` is legal, but reassigning `fee = fee + 1` either before or after the lambda is not. The variable does not need the `final` keyword; it just must not change, which is what "effectively final" means. This happens for the same reason anonymous classes worked that way: the lambda keeps a hidden copy of the value, so if `fee` could change later, it would be unclear which value to use.

Fields on a surrounding object behave differently, because a lambda inside an instance method can both read and write fields. Since our sample methods are `static`, all captured values here are local variables. Still, avoid capturing a shared field to use as a counter across multiple threads (threads are covered later).

Lambdas are not meant to replace every method in your codebase. Operations like `withdraw` on an ATM belong in a named method, while a lambda is for small behavior you pass into another method. If you need to name it, call it directly, and unit-test it, write a regular method.

| | lambda | anonymous class | named method |
| --- | --- | --- | --- |
| What it is | One method, no class in the source | One object, a class body | A method you can call by name |
| Syntax | `name -> "Hello, " + name` | `new Greeting() { ... }` | `String hello(String name)` |
| When to use | A value you pass once | Fields, or more than one method | Logic you test and reuse |
| Performance or memory | The compiler still makes a class | The same | An ordinary method |
| Common pitfall | Reassigning a captured local | A long body | Using it where you only needed to pass behaviour |

Pass a small behaviour with a lambda. Keep a named method when the name helps. Use an anonymous class when you need state, or a second method.

## Example

First, greet a user and compute a fee using lambdas. Guess both output lines.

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

Here `greet` implements `Greeting.hello` as a lambda, so `greet.hello("Meera")` returns `"Hello, Meera"`. Next, `fee` is `40` and is never reassigned, which makes it effectively final so `charge` can capture it and return `40 + 10 = 50`. If a later line reassigned `fee = 0`, the code would not compile—either leave `fee` unchanged or pass it as a parameter instead of capturing it.

Notice how much shorter this is than the anonymous class version (`AnonGreet`), while keeping the exact same `Greeting` interface.

Now look at a second single-method interface, `Pass`, whose body is a single boolean comparison.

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

`40` meets the threshold so `pass.ok(40)` returns `true`, while `39` is below it so `pass.ok(39)` returns `false`. Because `Pass` has only one abstract method (`ok`), the lambda fits cleanly; adding a second abstract method to `Pass` would cause a compile error.

Try it yourself: `fee` is `40`, and the lambda is `extra -> fee + extra`. What does `total(10)` print, and what happens if you reassign `fee` before creating the lambda?

:::answer
It prints `50` because the lambda reads `40` and adds `10`. If `fee` is reassigned before (or after) the lambda, the file fails to compile because captured local variables must be effectively final. Passing `fee` as a method parameter avoids capturing it.
:::

## Common mistakes

- Trying to assign a lambda to an interface that has two or more abstract methods.
- Reassigning a local variable that a lambda captures.
- Writing a 40-line lambda instead of extracting a clean named method.
- Replacing core domain methods like `withdraw` with lambdas just because lambdas are newer syntax.
- Omitting parameter types when the compiler cannot infer them from context (write `(String name) -> ...` when needed).
- Expecting a lambda to have a global method name you can call from another file—only the variable holding it has a name.

## Summary

- **Single abstract method:** A lambda implements the lone abstract method of its target interface.
- **Arrow syntax:** Parameters go before `->`, followed by an expression or a `{}` block.
- **Effectively final:** Captured local variables cannot be reassigned, though the `final` keyword itself is optional.
- **Right tool for the job:** Keep named methods for reusable, testable domain logic, and use lambdas for small behaviors you pass around.
- **Less boilerplate:** The compiler still generates the underlying class behind the scenes without you writing it.

Next, you will see the standard library's built-in one-method interfaces: `Predicate`, `Function`, `Consumer`, and `Supplier`.

## Practice

1. With `Greeting greet = name -> "Hello, " + name;`, what does `greet.hello("Meera")` print?

:::answer
`Hello, Meera`. The lambda implements `Greeting.hello` directly—`name` receives `"Meera"` and the expression returns `"Hello, Meera"` without writing an explicit `Greeting` implementation class.
:::

2. Given `int fee = 40;` and `extra -> fee + extra`, what does `total(10)` return, and why would `fee = 0;` before the lambda fail to compile?

:::answer
`50`, because the lambda captures `40` and adds `10`. Adding `fee = 0;` means `fee` is no longer effectively final, so the compiler rejects the capture—the same rule that applies to anonymous classes. Leave `fee` unchanged or pass it as a parameter.
:::

## Interview Q&A

:::qa
What is a lambda in Java?
---
A lambda is a compact function you can pass as a value—essentially the body of an interface's single abstract method written without a surrounding class. For example, `name -> "Hello, " + name` implements `Greeting.hello`, and the compiler generates the backing class. If the target interface has more than one abstract method, a lambda cannot be used, and if the body is long, a named method is clearer.
:::

:::qa
What does effectively final mean?
---
A local variable captured by a lambda must never be reassigned after its initial assignment, though it does not need the `final` keyword. In `LambdaGreet`, `int fee = 40` can be captured by `extra -> fee + extra`, whereas reassigning `fee = 0` anywhere in the method causes a compile error because the lambda holds a copy of the value. (Instance fields on `this` do not have this restriction, though our static examples only capture locals.)
:::

:::qa
How is a lambda different from an anonymous class?
---
An anonymous class like `new Greeting() { ... }` writes a full class body and can hold fields or implement multiple methods, whereas a lambda implements only one abstract method with much less boilerplate (as `LambdaGreet` does for `Greeting`). Both can capture effectively final locals; prefer a lambda whenever you only need a single method.
:::

:::qa
When should you avoid using a lambda?
---
Avoid lambdas when the interface has multiple abstract methods, when the logic is core domain behavior you want to name and unit-test directly (like `withdraw` or `compareTo`), or when the body is long enough that an unnamed stack frame makes debugging harder. Use lambdas for short behaviors you pass into other methods.
:::

:::qa
Do lambda parameters need explicit types?
---
Usually no, because the compiler infers parameter types from the target interface (for `Greeting.hello`, `name` is inferred as `String`). Write explicit types like `(String name) -> ...` only when the compiler cannot infer them. Use `()` for zero parameters, omit parentheses for a single inferred parameter, and use `{ return ...; }` only for multi-statement blocks.
:::
