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

All four, one program. Guess four lines.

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

`test(86)` is true. 86 is not below 40. `test(30)` is false. 30 is below the pass line. `Meera` has five letters. `apply` returns 5. The supplier builds `"guest"` only when `get` runs. The consumer prints it. `say.accept` returns nothing. That is why it is not passed to `println`. The print is inside the consumer.

`and` is a default method. The result is true only when both tests pass.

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

86 clears both tests. It is at least 40, and it is below 100. 30 fails the first test. That is why `and` is false. `and` is not a second abstract method. The lambda still matches `test`.

Try it yourself. `pass.test(40)` uses `marks >= 40`. What is the boolean?

:::answer
true. 40 is not less than 40. The predicate is >=, so the pass mark itself passes. 30 was false in the program. The method is test, not apply.
:::

## Common mistakes

- A `Consumer` that you expected to return the fee. That is a `Function`.
- `Predicate` returning the number. `test` returns boolean.
- Calling `apply` on a predicate. The method name is `test`.
- A supplier with a parameter. `get` takes none. The lambda is `()`.
- Writing your own `Predicate` interface and missing the library one.
- Putting two abstract methods on an interface and still expecting a lambda.

## Summary

- **One method.** A functional interface has a single abstract method. Default methods do not count.
- **Predicate.** `test` returns boolean. Use it to keep or drop.
- **Function.** `apply` converts. Input type, then result type.
- **Consumer.** `accept` does something and returns nothing.
- **Supplier.** `get` takes nothing and returns a value when asked.

Next, `String::length` is the function without writing `text -> text.length()`. That is a method reference.

## Practice

1. `pass` is `marks -> marks >= 40`. What do `test(86)` and `test(30)` print?

:::answer
true and false. 86 is at least 40. 30 is not. The predicate does not return the marks. test returns a boolean. A Function would return a number. This one does not.
:::

2. `len` is `text -> text.length()` as a `Function<String, Integer>`. What does `apply("Meera")` return?

:::answer
5. apply takes the String and returns the Integer length. Meera has five characters. The type arguments are input then result. A Predicate would not compile as this lambda, because length is not a boolean.
:::

## Interview Q&A

:::qa
What makes an interface functional?
---
Exactly one abstract method. Predicate has test, Function has apply, Consumer has accept, Supplier has get. A default method such as and on Predicate is not a second abstract method, so the lambda is still legal. Two abstract methods mean you write a class, not a lambda. The annotation some code uses to mark this is optional. The count of abstract methods is the rule.
:::

:::qa
When do you pick Predicate over Function?
---
When the result is a boolean used as a test. marks >= 40 keeps or drops a student. Function is a conversion: a name to a length, a String to an Integer. If you need the number, use Function. If you need yes or no, use Predicate. Consumer is the case with no result. Supplier is the case with no input. Matching the shape is the whole choice.
:::

:::qa
Why does Supplier matter for a missing value?
---
guest.get() runs the lambda when you ask. If you wrote String fallback = "guest" too early, you built it even when the real name was present. Optional.orElseGet takes a Supplier so the fallback runs only when the optional is empty. This chapter calls get directly so the four methods are visible. The optional chapter will use the supplier as the delayed branch.
:::

:::qa
Should every lambda use java.util.function?
---
No. Greeting.hello says what the program does. Function<String, String> only says a string becomes a string. Use the library types when you pass a test or a conversion into a method that should not know your domain. Use your interface when the name is the point. Both are functional interfaces. The lambda does not care which package declared them.
:::

:::qa
What are the method names to remember?
---
Predicate.test, Function.apply, Consumer.accept, Supplier.get. Mixing them up is a compile error, which is useful. say.accept prints. You do not println the accept call, because accept returns void. len.apply returns the length you can print. pass.test returns the boolean. guest.get returns the string. The names are part of the type.
:::
