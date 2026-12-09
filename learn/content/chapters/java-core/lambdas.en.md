---
title: Lambdas
slug: lambdas
section: java-core
description: A lambda is a small function you can pass, when the interface has one abstract method.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

`AnonGreet` spent several lines to say hello. The class existed only to hold `hello`. A lambda is that method, written as a small function you can pass. The interface stays, so the caller still has a type. Interviewers want the single-method rule and effectively final locals. Where you'll see this in a real job: a fee line `extra -> fee + extra` passed into a method, instead of a class named `AddFee` that nobody will reuse.

## Definition

A lambda is a small function you can pass around. It is the body of one abstract method, written without a class. The parameters sit before `->`. The expression or the block after `->` is the method body. This form is called a lambda. Tiny example: `name -> "Hello, " + name`, then `hello("Meera")`, prints `Hello, Meera`.

## How it works

### One method

The target type is an interface with one abstract method. `Greeting` has `hello`. The lambda's parameter list must match. `name -> "Hello, " + name` is `hello`. The compiler writes the class. You do not name it. If the interface has two abstract methods, a lambda does not fit. Write a class. The functional-interfaces chapter will name the library interfaces. They are `Predicate`, `Function`, `Consumer`, and `Supplier`. This chapter uses two interfaces. You can see both in the file.

A block body uses braces and `return`. An expression body has no `return`. It has no braces either. Keep the expression when the body is one value. Do not use a lambda for a long story. A named method is easier to test.

### Effectively final

A lambda may read a local variable only if that variable is never assigned again. `int fee = 40` and `extra -> fee + extra` is legal. `fee = fee + 1` after the lambda is not legal. It is also not legal between the declaration and the lambda. The variable does not have to be marked `final`. It must simply not change. That is effectively final. The reason is the same hidden copy the anonymous class made. If `fee` could change, the lambda would not know which value to keep.

Fields of the surrounding object are different. A lambda in an instance method can read and write fields. The sample methods are `static`. So the captured values are locals. Do not capture a field you then treat as a counter from several threads. Threads come later. Here the rule is about the local.

Lambdas are not a replacement for every method. `withdraw` on an ATM stays a named method. A lambda is the behaviour you pass. If you name it, call it, and test it, write a method.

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
