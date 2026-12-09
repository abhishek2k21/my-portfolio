---
title: Functional Interfaces
slug: functional-interfaces
section: java-core
description: Predicate, Function, Consumer, and Supplier are the library's one-method interfaces, and a lambda targets one of them.
tags: [predicate, function, consumer, supplier]
template: concept
---

## Why it matters

Every lambda so far needed an interface written in the file. The library already has the four shapes you keep writing again. A test, a conversion, an action, and a supplier of a value. A method can say `Predicate<Integer>`, and any caller can pass `marks -> marks >= 40`. Interviewers want those four. They want one abstract method, not a fat interface. Where you'll see this in a real job: a filter you pass into a later stream, written as a predicate today.

## Definition

A functional interface has exactly one abstract method. `Predicate<T>` tests a value and returns `boolean`. `Function<T, R>` turns a `T` into an `R`. `Consumer<T>` accepts a value and returns nothing. `Supplier<T>` returns a value and takes nothing. These four are called functional interfaces. Tiny example: `marks -> marks >= 40` tested with 86 is true, and with 30 is false.

## How it works

### The four

`Predicate<Integer> pass = marks -> marks >= 40` matches `boolean test(T)`. `pass.test(86)` is true. `pass.test(30)` is false. The type argument is the input. There is no output type argument. The output is always `boolean`.

`Function<String, Integer> len = text -> text.length()` matches `R apply(T)`. The first type argument is the input. The second is the result. `len.apply("Meera")` is 5. A function that returns the same type is still a `Function`. You do not need a special name for that case.

`Consumer<String> say = text -> System.out.println(text)` matches `void accept(T)`. It is an action. The sample uses it to print the guest name. A consumer that only prints is a fair use. A consumer that also returns a fee is the wrong type. That is a `Function`.

`Supplier<String> guest = () -> "guest"` matches `T get()`. There is no input. `orElseGet` on `Optional` will take a supplier in the optional chapter. The fallback is not built when the value is present. Here `guest.get()` just returns the word.

These four live in `java.util.function`. You do not write the interfaces. You write the lambdas. A default method on the interface, such as `Predicate.and`, is not a second abstract method. The single abstract method is what makes the lambda legal. `and` joins both tests. `test` is still the abstract method. The compiler does not count the default method as a second abstract method. The lambda stays legal.

You pass one method. You do not write a whole class. A shape that is not one of these four, such as two numbers becoming a third number, is your own interface. Do not hide it under the name `Function`. The name should show what the call does.

### Do not invent a fifth for a one-off

If the shape is test, convert, accept, or supply, use these four. If the domain name matters, `Greeting` from the lambda chapter is still right. `hello` says more than `Function<String, String>` at a call site that greets people. The library types are for passing behaviour. Your types are for the program's nouns.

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
