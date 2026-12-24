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

If you can name the method and stop, use `::`. If you would write more than the call, use a lambda.

## Example

Length, then each name. Guess three lines.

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

`apply("Meera")` is `"Meera".length()`. The result is 5. `forEach` calls `println` once per element. The order is the order of `add`. Aman first, then Meera. The consumer is bound to `System.out`. A lambda `text -> System.out.println(text)` prints the same lines. The reference is that lambda with the parameter removed.

The static form passes both numbers in as arguments. `Integer::sum` is not a longer body.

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

`Add` has one method that takes two ints and returns an int. `Integer.sum` has that shape. That is why the reference compiles. 40 + 10 is 50. There is no list here. There is no stream. It is only the method's name. The lambda `(left, right) -> Integer.sum(left, right)` returns the same number. It takes more typing.

Try it yourself. `String::length` is applied to `"Aman"`. What is the integer?

:::answer
4. Aman has four characters. The reference does not include the argument. apply passes Aman in, and length runs on that string. Meera was 5 in the program because Meera has five characters.
:::

## Common mistakes

- `String::length` where you also need a null check. Write the lambda.
- `System.out::println` on a `HashSet` and expecting a fixed order.
- A constructor reference whose parameters do not match `new`.
- Writing `length` as a string and hoping the compiler finds it.
- Using a reference for a two-step body. The second step belongs in a lambda.
- Forgetting `forEach` wants a consumer. `String::length` does not fit it.

## Summary

- **One call.** A method reference is a lambda that only calls an existing method.
- **Unbound.** `String::length` uses the argument as the receiver.
- **Bound.** `System.out::println` already knows the object.
- **Static and new.** `Integer::sum` and `Card::new` are the other two forms.
- **Order.** `ArrayList.forEach` follows add order. A hash set would not.

Next, a stream filters, maps, and reduces without a hand-written loop. Method references are how that pipeline names `length` and `sum`.

## Practice

1. `Function<String, Integer> len = String::length` and `apply("Meera")`. What is printed?

:::answer
5. The reference is String.length. apply passes Meera as the receiver. The result is the character count. A lambda text -> text.length() is the same function with a named parameter.
:::

2. An `ArrayList` adds Aman then Meera, and `forEach(System.out::println)` runs. What are the two lines?

:::answer
Aman then Meera. forEach walks the list in add order. println is bound to System.out. A HashSet would not promise this order. The list does.
:::

## Interview Q&A

:::qa
What is a method reference?
---
It is a lambda whose body is one existing method. String::length means take the argument and call length on it. System.out::println means call println on System.out with the argument. The compiler checks the method and the functional interface. A typo does not compile. Use it when a lambda would only forward the call. If you add a check or a second call, write the lambda.
:::

:::qa
What are the four forms?
---
Static, as in Integer::sum. Bound instance, as in System.out::println, where the object is fixed. Unbound instance, as in String::length, where the argument becomes the receiver. Constructor, as in Card::new, where the method is new. This chapter's program uses the unbound form for length and the bound form for println. The target type decides which form fits.
:::

:::qa
Why is forEach order stable here?
---
The names sit in an ArrayList. forEach walks index 0, then 1. Aman was added first, so Aman prints first. A HashSet forEach does not promise order, which the sets chapter already said. Do not switch the list for a set and keep the same expected lines. The reference does not sort. The collection's walk does.
:::

:::qa
When is a lambda clearer?
---
When the body is not a pure call. name -> name == null ? 0 : name.length() is a lambda. String::length does not express the null check. extra -> fee + extra captures a local and adds. There is no single method that is that whole expression. The reference is for the boring forward. The lambda is for the extra word.
:::

:::qa
Does a method reference allocate a new kind of object?
---
It is compiled like a lambda. The compiler still produces a class that implements the functional interface. You do not see that class. There is no string lookup at run time. String::length is checked against String when the file compiles. That is why a missing method is a compile error, not a surprise when the line runs.
:::
