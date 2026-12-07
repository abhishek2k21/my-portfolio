---
title: Lambdas and Functional Interfaces
slug: lambdas-functional
section: java-core
description: Lambdas, method references, Predicate, and Function.
tags: [lambda, functional-interface]
---

## Why it matters

Abhishek, picture a small rule in a shop. A price above 100 is costly. A second small job: take 10 off the price. A third: take a name and hand it back with `Hello` attached. A whole new class, a new file, and a new `new` for these jobs feels heavy. A lambda turns that small behaviour into one expression.

This chapter asks three questions. Which class does a lambda stand in for? Where does the compiler find the type for the arrow syntax? When is a method reference the short name of that same lambda?

There are two programs. The first is a `Predicate` and a `Function`: 150 is costly, 80 is not, and taking 10 off 50 leaves 40. The second is your own interface, one lambda and one method reference, and both give a greeting. The output is below. Think yes or no first, then run.

## Definition

A functional interface has one abstract method. A lambda is a short implementation of that method. A method reference is a lambda that only calls an existing method. Predicate<T> tests a value and returns boolean. Function<T, R> turns a T into an R. The lambda does not run when you write it. It runs when something calls the method.

## Example

Brute force writes a named class for every tiny test. The better step is a lambda at the call. The optimal form, when the lambda only calls one method, is a method reference such as String::isBlank. The interface is still there. The lambda is only the body. Capturing a changing local variable is illegal. The captured variable must be final or never change.

#### 1.2 One abstract method

You already know this interface. `Comparator` is one. It has one job, the job of order. That is why `item -> item.name` sat inside it. `Runnable` also keeps one method, `run`. It will appear again in the chapter on threads. The name is enough here: one abstract method, and a lambda can take its shape.

#### 2.1 Parameters and arrow

You choose the parameter name. `price` or `p` or `amount` is the same thing to the compiler. For the reader, `price` is better. A short name is fine when the scope is one line and the meaning is clear. Keep `price` here.

#### 2.2 Predicate and Function

`Predicate<T>` has one method: `boolean test(T value)`. This is the yes-or-no behaviour. `costly` is a `Predicate<Integer>`. `costly.test(150)` asks whether 150 is greater than 100. Yes, `true`. `costly.test(80)` is no, `false`. `test` is the abstract method that the lambda filled. You call `test`. The arrow itself is not the name of the method.

`Function<T, R>` has one method: `R apply(T value)`. One input type, and an output type that may be different or the same. `tenOff` takes an `Integer` and returns an `Integer`. `tenOff.apply(50)` takes 10 off 50 and returns 40. `apply` is that method. The lambda `price -> price - 10` is the body of that method.

Both interfaces live in `java.util.function`. That package also has `Consumer`, which takes a value and returns nothing, and `Supplier`, which gives a value with no input. The program in this chapter does not use them. Learn the names so a later file does not startle you. Today `Predicate` and `Function` are enough.

```java DiscountRules.java run
import java.util.function.Function;
import java.util.function.Predicate;

public class DiscountRules {
    public static void main(String[] args) {
        // Price above 100 is costly
        Predicate<Integer> costly = price -> price > 100;
        Function<Integer, Integer> tenOff = price -> price - 10;
        System.out.println(costly.test(150));
        System.out.println(costly.test(80));
        System.out.println(tenOff.apply(50));
    }
}
```

**Expected output**

```output
true
false
40
```

```bash
javac DiscountRules.java
java DiscountRules
```

`tenOff` does not change a price you kept in a variable. It returns a new number. In this program the result of `apply` is printed directly. No `int price = 50` later becomes 40. The lambda gave a new result. The old 50 was never stored, apart from the argument.

#### 3.1 Class::method

Sometimes a lambda only calls an existing method, and it adds nothing else. Then a method reference is shorter. `GreeterDemo::hello` means: use the static method `hello` of the class `GreeterDemo`. The lambda `(name) -> GreeterDemo.hello(name)` does the same work. The reference is the direct name of that lambda when the shapes match.

The shapes must match. The method of `Greeter` is `String greet(String name)`. `hello` also takes a `String` and returns a `String`. That is why `GreeterDemo::hello` can become a `Greeter`. If `hello` took an `int`, this reference would not sit in this interface. The compiler matches them. You cannot hide a wrong method behind `::`.

#### 3.2 Your own @FunctionalInterface

The annotation does not create the behaviour. An interface is already functional if it has one abstract method. The annotation is a check. The sample attaches it to say that `Greeter` is a one-method interface on purpose.

```java GreeterDemo.java run
@FunctionalInterface
interface Greeter {
    String greet(String name);
}

public class GreeterDemo {
    static String hello(String name) {
        return "Hello " + name;
    }

    public static void main(String[] args) {
        // Lambda and a method reference, same greeting shape
        Greeter greeter = (name) -> "Hello " + name;
        System.out.println(greeter.greet("Abhishek"));
        Greeter shorter = GreeterDemo::hello;
        System.out.println(shorter.greet("Riya"));
    }
}
```

**Expected output**

```output
Hello Abhishek
Hello Riya
```

`Greeter` is not public. The public type of the file is `GreeterDemo`, so the file name is that name. The interface can live in the same file. `hello` is static so the reference can be built from the class name, without building an object. `main` is also static, and both live in one class.

> Remember: a lambda fits when the interface has a single abstract method. A method reference is that same lambda when it calls one method directly.

If `greet` threw a checked exception and `hello` did not handle it, the reference would not fit. This sample has no checked exception. When a file method later enters a lambda, this rule will still be there. For now the greeting is text, and it is not an exception.

## Dry run

DiscountRules prints true. The predicate tested a price or a flag and the test passed. Find the lambda and the value it received, and say why true is the result. GreeterDemo prints Hello Abhishek. The function or the method reference built that text from the name. The print is the call. Writing the lambda earlier did not print anything.

## Common mistakes

- Expecting the lambda to run on the line where it is written.
- A lambda that mutates a local counter. The variable must not change.
- Using a full class when the body is one expression. That hides the test.
- Forgetting the type of the functional interface and then wondering which method the lambda fills.

## Summary

- **1. The problem lambdas solve.** A behaviour is one question or one change.
- **2. Lambda syntax.** When there is one parameter and the compiler already knows the type, you can drop both the brackets and the type: `price -> price > 100`.
- **3. Method references.** Sometimes a lambda only calls an existing method, and it adds nothing else.
- a lambda fits when the interface has a single abstract method. A method reference is that same lambda when it calls one method directly.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. When does a lambda stand in for a whole class, and when does a class stay the better choice?

:::answer
**Answer:** A lambda stands in for a whole class when the behaviour is one small question or one small change, such as `price > 100`, and some other method wants that rule as an object.

```java TinyRuleAnswer.java run
import java.util.function.Predicate;

public class TinyRuleAnswer {
    public static void main(String[] args) {
        // one comparison is small enough for a lambda
        Predicate<Integer> costly = price -> price > 100;
        System.out.println(costly.test(150));
        System.out.println(costly.test(80));
        System.out.println(costly.test(100));
    }
}
```

**Expected output**

```output
true
false
false
```
:::

2. What identifies a functional interface? Does a default method enter that count?

:::answer
**Answer:** A functional interface is identified by having exactly one abstract method. An abstract method is a method with no body in the interface. A default method does not enter that count, because its body is already written.

```java DefaultMethodAnswer.java run
@FunctionalInterface
interface PriceRule {
    boolean test(int price);

    default int floor() {
        return 100;
    }
}

public class DefaultMethodAnswer {
    public static void main(String[] args) {
        // the default method stays out of the abstract-method count
        PriceRule costly = price -> price > 100;
        System.out.println(costly.test(150));
        System.out.println(costly.floor());
    }
}
```

**Expected output**

```output
true
100
```
:::

3. Why is `costly.test(150)` true, and why is `costly.test(80)` false? Where does the name `test` come from?

:::answer
**Answer:** `costly.test(150)` is true because `150 > 100`. `costly.test(80)` is false because `80 > 100` is false. The name `test` comes from the abstract method of `Predicate`. The arrow in the lambda is not itself a method name.

```java CostlyTestAnswer.java run
import java.util.function.Predicate;

public class CostlyTestAnswer {
    public static void main(String[] args) {
        // test is Predicate's abstract method; the lambda is only the body
        Predicate<Integer> costly = price -> price > 100;
        System.out.println(costly.test(150));
        System.out.println(costly.test(80));
    }
}
```

**Expected output**

```output
true
false
```
:::

## Interview Q&A

:::qa
Which problem does a lambda make smaller?
---
A small behaviour, such as "is the price greater than 100," used to ask for a whole class when some method wanted that rule as an object. A lambda writes that same rule in one expression. `price -> price > 100` shows the work as soon as you read it.
:::

:::qa
What is a functional interface?
---
An interface with one abstract method. The lambda becomes the body of that method. Two abstract methods leave the compiler unable to choose, so the lambda does not fit. The abstract method of `Predicate` is `test`. The abstract method of `Function` is `apply`. The abstract method of `Greeter` is `greet`.
:::

:::qa
What is the difference between Predicate and Function?
---
`Predicate<T>` returns yes or no. The method is `test`. `costly.test(150)` is true because 150 is greater than 100. `costly.test(80)` is false. This is a question in the shape of a filter. The next chapter's stream will use a condition of this kind. `Function<T, R>` turns one value into another value. The method is `apply`. `tenOff.apply(50)` returns 40.
:::

:::qa
When does a method reference read better than a lambda?
---
When the lambda only calls an existing method and adds nothing before or after. `GreeterDemo::hello` is the same work as `(name) -> GreeterDemo.hello(name)`. The shapes must match: `hello` also takes a `String` and returns a `String`, the way `greet` does.
:::

:::qa
Why do we attach @FunctionalInterface?
---
So the interface stays at one abstract method. Add a second abstract method and compilation stops. Without the annotation the interface can still be built, and later the lambda will not fit, and the error will be less direct. The annotation is a check, and it is not a new behaviour.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Lambda expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
2. [Method references](https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html)
3. [Predicate](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Predicate.html)
4. [Function](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Function.html)
5. [Functional interfaces](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/package-summary.html)
6. [Nested classes](https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html)
