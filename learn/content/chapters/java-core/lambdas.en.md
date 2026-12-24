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

Hello, then a fee. Guess both lines.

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

`greet` is a lambda. `greet.hello("Meera")` runs it. The parameter `name` is `Meera`. The result is the string `"Hello, Meera"`. `fee` is 40. It is not assigned again. That is why `charge` may read it. 40 + 10 is 50. If the next line were `fee = 0`, the lambda would not compile. The fix is to leave `fee` alone. Or pass the fee as a parameter, and do not capture it.

The anonymous form was longer. It printed the same hello. You already saw it. The lambda is that program. The long class lines are gone. The interface `Greeting` did not change.

A second interface checks a pass mark. The body is one comparison. It is not a class.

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

40 is equal to the line. That is why the first line is true. 39 is below the line. That is why the second line is false. `Pass` has one method, `ok`. That is why the lambda is legal. Two abstract methods would make this assignment fail to compile.

Try it yourself. `fee` is 40 and the lambda is `extra -> fee + extra`. `total(10)` has been called. What is printed, and what happens if you assign `fee` again before the lambda is created?

:::answer
50. The lambda reads 40 and adds 10. If fee is assigned again before the lambda, the file does not compile. The local must be effectively final. Passing fee as a parameter avoids the capture.
:::

## Common mistakes

- A lambda for an interface with two abstract methods.
- Assigning a local after the lambda captured it.
- A 40-line lambda. Name the method.
- Replacing `withdraw` with a lambda because lambdas are newer.
- Forgetting the parameter type when the compiler cannot infer it. Then write `(String name) -> ...`.
- Expecting the lambda to have a name you can call from another file. The variable is the name.

## Summary

- **One method.** A lambda implements the single abstract method of the target interface.
- **The arrow.** Parameters, then `->`, then an expression or a block.
- **Effectively final.** A captured local is not assigned again. `final` is optional.
- **Not every method.** Named methods stay for behaviour you test and reuse.
- **Same class, less source.** The compiler still generates a class. You do not write it.

Next, the library names the common one-method interfaces: `Predicate`, `Function`, `Consumer`, and `Supplier`.

## Practice

1. `Greeting greet = name -> "Hello, " + name` and `greet.hello("Meera")`. What is printed?

:::answer
Hello, Meera. The lambda is hello. name is Meera. The expression is the return value. No new Greeting class appears in the source. The interface still has one abstract method, which is why the lambda fits.
:::

2. `int fee = 40` and `extra -> fee + extra`, then `total(10)`. What is the result, and why is `fee = 0` before the lambda illegal?

:::answer
50. The lambda reads the local 40. Assigning fee again means the local is not effectively final, so the capture does not compile. Leave fee alone, or pass it as a parameter. The rule is the same one anonymous classes already had.
:::

## Interview Q&A

:::qa
What is a lambda?
---
A lambda is a small function you pass around. It is the body of the single abstract method of an interface, written without a class. name -> "Hello, " + name implements Greeting.hello. The compiler generates the class. You write the parameter and the result. If the interface has two abstract methods, a lambda does not fit and you write a class. A long body should be a named method even when a lambda would compile.
:::

:::qa
What does effectively final mean?
---
A local variable captured by a lambda must not be assigned after it is given a value. It does not need the final keyword. int fee = 40 may be read by extra -> fee + extra. fee = 0 before or after that line, if it is a second assignment, does not compile. The lambda keeps the value it saw. Fields are different. An instance lambda can use fields. This chapter's samples are static, so the captures are locals.
:::

:::qa
How is a lambda different from the anonymous class?
---
AnonGreet wrote new Greeting() and a hello method to return Hello, Meera. LambdaGreet assigns name -> "Hello, " + name and prints the same line. The interface did not change. The anonymous class can hold fields and several methods. The lambda is one method. Both can capture locals that are not reassigned. Prefer the lambda when that is all you need.
:::

:::qa
When should you not use a lambda?
---
When the behaviour has a name you will test, such as withdraw or compareTo. When the interface has more than one abstract method. When the body is long enough that a stack trace with no name will hurt. A lambda is for behaviour you pass. It is not a new way to write every method in a class. The fee capture is a good lambda. The ATM's withdraw is not.
:::

:::qa
Does the parameter need a type?
---
Not when the compiler can see it from the interface. Greeting.hello takes a String, so name is a String. When the compiler cannot infer, write the type: (String name) -> .... Zero parameters are (). One parameter may omit the parentheses. Several parameters need parentheses. The expression form needs no return. A block needs return if the method returns a value.
:::
