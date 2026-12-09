---
title: Method References
slug: method-references
section: java-core
description: A method reference points at a method you already have. String::length is the function. System.out::println is the consumer. It is not a new behaviour.
tags: [method-reference, lambda]
template: concept
---

## Why it matters

`text -> text.length()` names a parameter only to call a method that already exists. `String::length` says the same thing. The reader sees which method runs, not a tiny lambda wrapped around it. Interviewers want the four forms: static, bound instance, unbound instance, and constructor. Where you'll see this in a real job: `names.forEach(System.out::println)` instead of a lambda that only prints its argument.

## Definition

A method reference is a lambda that calls one existing method and does nothing else. `::` separates the owner from the method. The target type is still a functional interface.

Think of pointing at a tool on the wall instead of describing how you would hold it. `String::length` points at `length`. You do not write the hand.

Tiny example: `Function<String, Integer> len = String::length` then `apply("Meera")` is 5.

## How it works

### The four forms

An unbound instance reference is `String::length`. The string arrives as the argument. `len.apply("Meera")` calls `"Meera".length()`. A bound instance reference is `System.out::println`. The object is already chosen. `names.forEach(System.out::println)` calls `println` on `System.out` for each name. A static reference would be `Integer::compare` or `Integer::sum`. A constructor reference is `Card::new`, matching a functional interface whose method returns a `Card`. This chapter's program uses the unbound and the bound forms. The constructor form is the same `::` with `new`.

The reference must match the single abstract method. `forEach` wants a `Consumer`. `System.out::println` accepts a string and returns nothing, so it fits. `String::length` returns an int, so it fits a `Function`, not a `Consumer`.

Use a reference when the lambda would only call one method. If you add a word, a null check, or a second call, write the lambda. `name -> name.length() + 1` is not `String::length`.

### Not a string of code

`String::length` is not the text `"length"` you look up later. The compiler checks that `length` exists and that the types match. A typo does not compile. That is safer than a name passed as a string.

The list is not copied. `forEach` walks the names you added, in list order. Aman then Meera is the order of `add`, which is why the print is stable. A `HashSet` forEach would not promise that order. This program uses an `ArrayList`.

The mess counter shows the same split. The name on the slip is already a `String`, and you only want its length, so `String::length` names that method and nothing else. If you must append the word "letters", or turn a blank name into guest, write the lambda, because a reference has no place to hold the extra word. `Integer::sum` is the static reference the streams chapter will use to add two lengths. Do not sneak that pipeline in here. These two forms, unbound and bound, are the ones the output shows. The compiler checks that the method exists, so a typo such as `String::lenght` fails at compile time. That is a different failure from a method name stored in a string and looked up later.

| | method reference | lambda |
| --- | --- | --- |
| What it is | A pointer at one existing method | A small body you write |
| Syntax | `String::length` | `text -> text.length()` |
| When to use | The body would only be that call | You add a check, a word, or a second step |
| Performance or memory | Same class generation as a lambda | The same |
| Common pitfall | Using it when the body is not a pure call | A lambda that only forwards to one method |

Which one should you pick? If you can name the method and stop, use `::`. If you would write more than the call, use a lambda.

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

`apply("Meera")` is ` "Meera".length()`, which is 5. `forEach` calls `println` once per element, in add order. The consumer is bound to `System.out`. A lambda `text -> System.out.println(text)` would print the same lines. The reference is that lambda with the parameter removed.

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

`Add` has one method that takes two ints and returns an int. `Integer.sum` has that shape, so the reference compiles. 40 + 10 is 50. There is no list here and no stream. It is only the method's name. The lambda `(left, right) -> Integer.sum(left, right)` returns the same number with more typing.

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
