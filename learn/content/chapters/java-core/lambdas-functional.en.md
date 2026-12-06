---
title: Lambdas and Functional Interfaces
slug: lambdas-functional
section: java-core
description: Lambdas, method references, Predicate, and Function.
tags: [lambda, functional-interface]
---

## Introduction

Abhishek, picture a small rule in a shop. A price above 100 is costly. A second small job: take 10 off the price. A third: take a name and hand it back with `Hello` attached. A whole new class, a new file, and a new `new` for these jobs feels heavy. A lambda turns that small behaviour into one expression.

This chapter asks three questions. Which class does a lambda stand in for? Where does the compiler find the type for the arrow syntax? When is a method reference the short name of that same lambda?

There are two programs. The first is a `Predicate` and a `Function`: 150 is costly, 80 is not, and taking 10 off 50 leaves 40. The second is your own interface, one lambda and one method reference, and both give a greeting. The output is below. Think yes or no first, then run.

You will see this every day in backend code. The rule of a filter, the change inside a map, the key of a sort. In the previous chapter, `item -> item.name` already appeared. Today that arrow gets a name. In the next chapter a stream will place this lambda in a line. Here you learn the lambda itself, and the stream waits.

## 1. The problem lambdas solve

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek discount rule ko chhoti lambda ki tarah likhe, poori nayi class ke bina.
en: Google Maps writes a discount rule as a lambda, without a whole new class. In public, a person searches a place and the map draws a route.
:::

:::steps
title: A small discount rule
subtitle: Like Google Maps writing a price rule as a lambda
nodes: Price | Lambda | Answer
captions: 150 | rule | true
pill: ok | one method
step: 1. The rule is small | An expression stands in for a whole new class | focus: 0
step: 2. One abstract method | The lambda is the body of that method | focus: 1
step: 3. Answer | In "A small discount rule", Answer is the last stop, after Lambda. The note "true" is what you check on this stop: Answer means true at this moment. | focus: 2
:::

### 1.1 A tiny behaviour

:::steps
title: A tiny behaviour
subtitle: Like a worked trace of A tiny behaviour
nodes: true | false | price -> price > 100 | price -> price - 10
captions: start | check | result | edge
pill: ok | trace
step: 1. true | A behaviour is one question or one change. | focus: 0
step: 2. false | "Is this price large?" That is one question, and the answer is true or false. | focus: 1
step: 3. price -> price > 100 | "Take 10 off this price." That is one change, and the answer is a new number. | focus: 2
step: 4. price -> price - 10 | "Say hello to this name." That is one change, and the answer is new text. | focus: 3
:::

A behaviour is one question or one change. "Is this price large?" That is one question, and the answer is `true` or `false`. "Take 10 off this price." That is one change, and the answer is a new number. "Say hello to this name." That is one change, and the answer is new text. You can write all three in a method. That is enough when you are the one who calls the method.

The story changes when some other method asks you for a rule. Sort asks for a comparator. Later a stream will ask for a filter. Those methods ask you for an object that holds the small behaviour inside. The old way was to write a class, write a method, build an object, and hand that object over. You had to invent a class name for one line of work. The file grew too. While reading, the behaviour hid behind the class name.

A lambda is that same behaviour, without the name of a new type. `price -> price > 100` reads clearly: take the price, see whether it is greater than 100. `price -> price - 10` reads clearly: take the price, subtract 10, and give the result. For work that is about the size of one method call, this form is enough. For work that asks for ten fields and ten methods, a class is still right. A lambda is not a replacement for a class. A lambda is the form of a small behaviour.

A local variable that a lambda uses should not change after that. The name of the rule is effectively final. You write `int limit = 100` and the lambda does `price > limit`, and this runs as long as you do not assign `limit` again. Assign it again and the compiler will stop you. A field can change. A local variable that the lambda captured cannot. The programs in this chapter do not assign again, so this stop does not appear. When it appears, build a new variable, and leave the old one alone.

### 1.2 One abstract method

A lambda sits in a type only when that type has a single abstract method. That type is called a functional interface. An abstract method is one whose body is absent from the interface. The lambda becomes the body of that one method. Two abstract methods make the compiler ask: which one does this lambda fill? It cannot decide. That is why the rule is one.

You already know this interface. `Comparator` is one. It has one job, the job of order. That is why `item -> item.name` sat inside it. `Runnable` also keeps one method, `run`. It will appear again in the chapter on threads. The name is enough here: one abstract method, and a lambda can take its shape.

Default methods and static methods stay out of this count. They keep a body. An interface can have many default methods, and if the abstract method is still one, the lambda will run. The purpose of `@FunctionalInterface` is this check. It opens in the next section, when you write your own interface. The rule is the same without the annotation. The annotation asks the compiler to check the rule.

The old anonymous class wrote that same one method, `test` inside `new Predicate<Integer>() { ... }`. A lambda writes that same `test` in a shorter form. The output can be the same. In reading, the lambda is shorter, so we will use it. Do not treat the anonymous class as something to forget. Old code will meet you there. Write a new small rule as a lambda.

## 2. Lambda syntax

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ek discount rule ko chhoti lambda ki tarah likhe, poori nayi class ke bina.
en: Zomato writes a discount rule as a lambda, without a whole new class. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Test, then take ten off
subtitle: Like Zomato asking whether a price is costly and then taking ten rupees off
nodes: Costly | Arrow | Ten off
captions: test | -> | apply
pill: ok | typed
step: 1. 150 is costly | test returns true | focus: 0
step: 2. Take ten off 50 | apply returns 40 | focus: 1
step: 3. Ten off | In "Test, then take ten off", Ten off is the last stop, after Arrow. The note "apply" is what you check on this stop: Ten off means apply at this moment. | focus: 2
:::

### 2.1 Parameters and arrow

:::steps
title: Parameters and arrow
subtitle: Like a worked trace of Parameters and arrow
nodes: -> | price -> price > 100 | () -> "Hello" | (name) -> "Hello " + name
captions: start | check | result | edge
pill: ok | trace
step: 1. -> | Parameters sit on its left. | focus: 0
step: 2. price -> price > 100 | The work sits on its right. | focus: 1
step: 3. () -> "Hello" | When there is one parameter and the compiler already knows the type, you can drop both the brackets and the type: price -> price > 100. | focus: 2
step: 4. (name) -> "Hello " + name | Two parameters need brackets. | focus: 3
:::

The arrow is `->`. Parameters sit on its left. The work sits on its right. When there is one parameter and the compiler already knows the type, you can drop both the brackets and the type: `price -> price > 100`. Two parameters need brackets. Zero parameters need empty brackets: `() -> "Hello"`. In the sample, the greeting lambda has brackets, `(name) -> "Hello " + name`, and brackets are also correct with one parameter. Both forms run on one parameter.

When the right side is one expression, `return` and curly braces are unnecessary. The value of the expression is the return. `price > 100` is a boolean. `price - 10` is a number. `"Hello " + name` is a String. When the body has two statements, braces appear, and if a value must go back you write `return`. The programs in this chapter get by with one expression. Use braces when a log must be written or when there are two lines.

You can also write the type: `(Integer price) -> price > 100`. When the compiler already knows the type, writing it is extra. Where does that type come from? From the left of the variable. `Predicate<Integer> costly` has already said that the input is `Integer` and the result is boolean. The lambda does not need to write `Integer` again. If you never put the lambda into a variable and the compiler has no target type, the arrow alone will not compile. A lambda needs a functional type.

You choose the parameter name. `price` or `p` or `amount` is the same thing to the compiler. For the reader, `price` is better. A short name is fine when the scope is one line and the meaning is clear. Keep `price` here.

### 2.2 Predicate and Function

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

150 is greater than 100, so the first line is `true`. 80 is smaller, so the second line is `false`. 50 minus 10 equals 40, so the third line is that number. `test` and `apply` are different names because the interfaces are different. Do not drop the two lambdas into each other. The `Predicate` lambda returns a boolean. The `Function` lambda returns a number. The type of the variable checks this.

```bash
javac DiscountRules.java
java DiscountRules
```

`tenOff` does not change a price you kept in a variable. It returns a new number. In this program the result of `apply` is printed directly. No `int price = 50` later becomes 40. The lambda gave a new result. The old 50 was never stored, apart from the argument.

## 3. Method references

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ek discount rule ko chhoti lambda ki tarah likhe, poori nayi class ke bina.
en: Swiggy writes a discount rule as a lambda, without a whole new class. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Greeting by method name
subtitle: Like Swiggy joining a greeting through the name of a method
nodes: Name | Reference | Hello
captions: Riya | ::hello | text
pill: ok | same shape
step: 3. The lambda writes the greeting | Hello and the name are joined | focus: 2
step: 2. The reference is that method | :: fits when the shapes match | focus: 1
step: 1. Name | In "Greeting by method name", Name is the first stop, before Reference. The note "Riya" is what you check on this stop: Name means Riya at this moment. | focus: 0
:::

### 3.1 Class::method

:::steps
title: Class::method
subtitle: Like a worked trace of Class::method
nodes: GreeterDemo::hello | hello | GreeterDemo | (name) -> GreeterDemo.hello(
captions: start | check | result | edge
pill: ok | trace
step: 1. GreeterDemo::hello | Sometimes a lambda only calls an existing method, and it adds nothing else. | focus: 0
step: 2. hello | Then a method reference is shorter. | focus: 1
step: 3. GreeterDemo | GreeterDemo::hello means: use the static method hello of the class GreeterDemo. | focus: 2
step: 4. (name) -> GreeterDemo.hello( | The lambda does the same work. | focus: 3
:::

Sometimes a lambda only calls an existing method, and it adds nothing else. Then a method reference is shorter. `GreeterDemo::hello` means: use the static method `hello` of the class `GreeterDemo`. The lambda `(name) -> GreeterDemo.hello(name)` does the same work. The reference is the direct name of that lambda when the shapes match.

The shapes must match. The method of `Greeter` is `String greet(String name)`. `hello` also takes a `String` and returns a `String`. That is why `GreeterDemo::hello` can become a `Greeter`. If `hello` took an `int`, this reference would not sit in this interface. The compiler matches them. You cannot hide a wrong method behind `::`.

On a static method the class name comes first, then `::`, then the method name. For a method of an object, that object's name can sit on the left of `::`. For a constructor, the form is `ClassName::new`. This program has only the static form, because `hello` is static. Remember all three names, and use only one of them for now.

A method reference reads well when the method name itself tells the behaviour. `hello` is a greeting, so the reference is clear. When the lambda has a little more writing inside, such as turning `"Hello " + name` into upper case, the reference does not get shorter. Keep the lambda. Take the short form when it is clearer, and take it in the places where it earns that clarity.

### 3.2 Your own @FunctionalInterface

:::steps
title: Your own @FunctionalInterface
subtitle: Like a worked trace of Your own @FunctionalInterface
nodes: Greeter | greet | @FunctionalInterface | greet("Abhishek")
captions: start | check | result | edge
pill: ok | trace
step: 1. Greeter | You can write your own interface. | focus: 0
step: 2. greet | tells the compiler: this interface must keep a single abstract method. | focus: 1
step: 3. @FunctionalInterface | Add a second abstract method tomorrow and this file will not compile. | focus: 2
step: 4. greet("Abhishek") | Without the annotation the second method can compile, and then the lambda will stop fitting, and the error sentence will be less clear. | focus: 3
:::

You can write your own interface. `Greeter` has one method, `greet`. `@FunctionalInterface` tells the compiler: this interface must keep a single abstract method. Add a second abstract method tomorrow and this file will not compile. Without the annotation the second method can compile, and then the lambda will stop fitting, and the error sentence will be less clear. The annotation shows that mistake at once.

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

The first line comes from the lambda. `greet("Abhishek")` joins the name on the right of the arrow. The second line comes from the method reference. `shorter.greet("Riya")` actually runs `hello("Riya")`, because the reference points at that method. Both strings join `Hello` with a space. The output has a space. It is `Hello Abhishek`, and it is `HelloAbhishek` only if the space is left out of the source.

`Greeter` is not public. The public type of the file is `GreeterDemo`, so the file name is that name. The interface can live in the same file. `hello` is static so the reference can be built from the class name, without building an object. `main` is also static, and both live in one class.

> Remember: a lambda fits when the interface has a single abstract method. A method reference is that same lambda when it calls one method directly.

If `greet` threw a checked exception and `hello` did not handle it, the reference would not fit. This sample has no checked exception. When a file method later enters a lambda, this rule will still be there. For now the greeting is text, and it is not an exception.

## Summary

- **1. The problem lambdas solve.** A behaviour is one question or one change.
- **2. Lambda syntax.** When there is one parameter and the compiler already knows the type, you can drop both the brackets and the type: `price -> price > 100`.
- **3. Method references.** Sometimes a lambda only calls an existing method, and it adds nothing else.
- a lambda fits when the interface has a single abstract method. A method reference is that same lambda when it calls one method directly.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. When does a lambda stand in for a whole class, and when does a class stay the better choice?

:::answer
**Answer:** A lambda stands in for a whole class when the behaviour is one small question or one small change, such as `price > 100`, and some other method wants that rule as an object. A class stays the better choice when the work needs fields, several methods, or a name that many files share. A lambda is not a replacement for classes. It is the form of a small behaviour.

1. `Predicate<Integer> costly` says: input `Integer`, result boolean.
2. `price -> price > 100` is the body of that one abstract method. There is no new class name to invent.
3. In `test(150)`, `150 > 100` is true. The first line is `true`.
4. In `test(80)`, `80 > 100` is false. The second line is `false`.
5. `test(100)` is false on the boundary, because the operator is `>`, not `>=`. The third line is `false`.

A sort that wants a comparator, or a stream that wants a filter, can take that small rule as a lambda.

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

**Edges:** A null price throws on the unbox, because `price > 100` turns a null `Integer` into an `int`. One price, `150`, stays true. An empty parameter list, `() -> "Hello"`, is the form with zero parameters. A local `limit` captured by the lambda must not be assigned later. It has to stay effectively final.
:::

2. What identifies a functional interface? Does a default method enter that count?

:::answer
**Answer:** A functional interface is identified by having exactly one abstract method. An abstract method is a method with no body in the interface. A default method does not enter that count, because its body is already written. Many default methods can sit beside one abstract method, and a lambda still fits.

1. In `PriceRule`, `test` has no body. That is the one abstract method.
2. `floor` is `default` and returns `100`. It stays outside the count.
3. The lambda `price -> price > 100` fills only `test`.
4. `test(150)` is true. The first line is `true`.
5. `floor()` does not come from the lambda. It is the interface default. The second line is `100`.

With two abstract methods the compiler asks which one the lambda fills. It cannot decide.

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

**Edges:** Remove the annotation and leave a single abstract method, and the output stays the same. Add a second abstract method and the lambda stops at compile time. Zero abstract methods make `@FunctionalInterface` fail too. On one price of `100`, `test` is false, while `floor` still returns `100`. A static method stays out of this count as well.
:::

3. Why is `costly.test(150)` true, and why is `costly.test(80)` false? Where does the name `test` come from?

:::answer
**Answer:** `costly.test(150)` is true because `150 > 100`. `costly.test(80)` is false because `80 > 100` is false. The name `test` comes from the abstract method of `Predicate`. The arrow in the lambda is not itself a method name. The call site uses `test`, and the lambda is that method's body.

1. The contract of `Predicate<Integer>` is `boolean test(T value)`. Here `T` is `Integer`.
2. Read `price -> price > 100` as: take the price, compare it with `100`, return a boolean.
3. `150` is boxed into `test`, then unboxed for the compare. `150 > 100` is true. The first line is `true`.
4. `80` goes through the same body. `80 > 100` is false. The second line is `false`.
5. The variable's type checks that the body returns a boolean. A number return would not compile as this `Predicate`.

The name on `Function` is `apply`. `test` is not that name.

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

**Edges:** At `100`, `test` is false, because the sign is `>`. One call, `test(150)`, stays true. A null argument throws `NullPointerException` during unbox. A predicate that is always false can be written `price -> false`. There is no second abstract method on this interface, so the lambda fits.
:::

4. Why does `tenOff.apply(50)` return 40? Why can `apply` and `test` not take each other's place?

:::answer
**Answer:** `tenOff.apply(50)` returns `40` because the body is `price - 10` and `50 - 10` is `40`. `apply` and `test` cannot take each other's place, because `apply` is the method on `Function` and returns a number, while `test` is the method on `Predicate` and returns a boolean. The target types differ.

1. `Function<Integer, Integer>` takes an `Integer` and returns an `Integer`.
2. `apply(50)` hands `50` to the lambda. `50 - 10` is `40`. The first line is `40`.
3. This does not edit a stored variable. A new number comes back. The `50` was not sitting in a field that then became `40`.
4. `costly.test(50)` asks a question: is `50 > 100`? It is not. The second line is `false`.
5. `apply(0)` is `0 - 10`, which is `-10`. The third line is `-10`.

Put `tenOff` into a `Predicate` variable and the compile stops. A boolean and a number do not swap.

```java TenOffApplyAnswer.java run
import java.util.function.Function;
import java.util.function.Predicate;

public class TenOffApplyAnswer {
    public static void main(String[] args) {
        // apply returns a number; test returns a boolean
        Function<Integer, Integer> tenOff = price -> price - 10;
        Predicate<Integer> costly = price -> price > 100;
        System.out.println(tenOff.apply(50));
        System.out.println(costly.test(50));
        System.out.println(tenOff.apply(0));
    }
}
```

**Expected output**

```output
40
false
-10
```

**Edges:** `apply(10)` returns `0` on that boundary. One call, `apply(50)`, stays `40`. On null, `price - 10` crashes in the unbox. A function that returns its input, `price -> price`, leaves the number unchanged. `test(50)` will not return `40`, even if both get described as a discount.
:::

5. When is `GreeterDemo::hello` shorter than a lambda? What happens when the method parameters do not match?

:::answer
**Answer:** `GreeterDemo::hello` is shorter than a lambda when the lambda would only call that method and add nothing else. `(name) -> HelloRefAnswer.hello(name)` and `HelloRefAnswer::hello` do the same work. When the method parameters do not match, the reference does not fit. `greet` takes a `String` and returns a `String`. `hello` has that same shape. If `hello` took an `int`, the compiler would refuse to treat it as a `Hello`.

1. The lambda `(name) -> "Hello " + name` joins the pieces with a space.
2. `greet("Abhishek")` builds the first line, `Hello Abhishek`.
3. `HelloRefAnswer::hello` is a reference to a static method. No object is required, because `hello` is static.
4. `shorter.greet("Riya")` actually runs `hello("Riya")`. The second line is `Hello Riya`.
5. `greet(null)` turns null into the word `null` during concatenation. `"Hello "` already ends with a space, so the third line is `Hello null`.

If the shapes disagree, `::` cannot hide the wrong method. The compile stops.

```java HelloRefAnswer.java run
@FunctionalInterface
interface Hello {
    String greet(String name);
}

public class HelloRefAnswer {
    static String hello(String name) {
        return "Hello " + name;
    }

    public static void main(String[] args) {
        // the reference is the lambda that only calls hello
        Hello greeter = (name) -> "Hello " + name;
        Hello shorter = HelloRefAnswer::hello;
        System.out.println(greeter.greet("Abhishek"));
        System.out.println(shorter.greet("Riya"));
        System.out.println(shorter.greet(null));
    }
}
```

**Expected output**

```output
Hello Abhishek
Hello Riya
Hello null
```

**Edges:** An empty name `""` becomes `Hello `, length `6`, because the space remains. One character `"A"` becomes `Hello A`. A second abstract method on `Hello` stops the reference too, the same way it stops a lambda. If `hello` throws a checked exception that `greet` does not declare, the reference does not fit.
:::

6. Does removing `@FunctionalInterface` change the greeting output, or does it remove a compile-time check? Why does a lambda stop when there are two abstract methods?

:::answer
**Answer:** Removing `@FunctionalInterface` does not change the greeting output. The annotation does not create the behaviour. It is a compile-time check that the interface keeps a single abstract method. The output comes from the body of `greet`. A lambda stops when there are two abstract methods, because the compiler cannot decide which method the arrow fills.

1. `Welcome` has one abstract method, `greet`. The annotation asks the compiler to keep it that way.
2. The lambda `(name) -> "Hello " + name` is the body of that `greet`.
3. `greet("Abhishek")` prints the first line, `Hello Abhishek`.
4. The second line is the same text from plain concatenation. Both lines are `Hello Abhishek`. The annotation never entered the text.
5. Delete the annotation line and leave `greet` alone. The file compiles, and the print stays.
6. Add a second abstract method. With the annotation the error is direct. Without the annotation the lambda still does not fit. The error sentence is just less clear.

The check and the output are different things.

```java AnnotationCheckAnswer.java run
@FunctionalInterface
interface Welcome {
    String greet(String name);
}

public class AnnotationCheckAnswer {
    public static void main(String[] args) {
        // the annotation is a compile check; the text comes from greet
        Welcome greeter = (name) -> "Hello " + name;
        System.out.println(greeter.greet("Abhishek"));
        System.out.println("Hello " + "Abhishek");
    }
}
```

**Expected output**

```output
Hello Abhishek
Hello Abhishek
```

**Edges:** On an empty name the line is `Hello `, and the annotation does not change it. One method stays functional even with the annotation removed. A second default method does not change the output, because it stays out of the abstract count. A null name becomes `Hello null` whether the annotation is present or not.
:::

## Assignment

Build a `Predicate<Integer>` that returns true when marks are 40 or above. Check 40, 39, and 80 with `test`. Three lines should print: true, false, true, if you send these three numbers in this order. Then build a `Function<Integer, Integer>` that adds 5 to the number. Print `apply(35)`. The result should be 40. Match the file name to the public class.

In a second file, build your own interface, with a single abstract method that takes a `String` and returns a `String`. The name is yours, and copying `Greeter` is optional. Attach `@FunctionalInterface`. Say bye to Riya with a lambda, say bye to Abhishek with a static method, and attach a method reference to that static method. Print both through a call in the shape of `greet`. You choose the text, and both paths should build the same words so the only difference is the name.

Bonus: keep an `int limit` outside the lambda and let the predicate use it. Then assign that variable again and see what the compiler says. Remove the line that does not compile, because the assignment file should run. Leave a checked exception out of this assignment.

## Q&A

:::qa
Which problem does a lambda make smaller?
---
A small behaviour, such as "is the price greater than 100," used to ask for a whole class when some method wanted that rule as an object. A lambda writes that same rule in one expression. `price -> price > 100` shows the work as soon as you read it.

A lambda is not the stand-in for every class. When there are ten fields and ten methods, write a class. When there is one question or one change, and the target type has one abstract method, a lambda is right. The name sort from the previous chapter already used this form.
:::

:::qa
What is a functional interface?
---
An interface with one abstract method. The lambda becomes the body of that method. Two abstract methods leave the compiler unable to choose, so the lambda does not fit. The abstract method of `Predicate` is `test`. The abstract method of `Function` is `apply`. The abstract method of `Greeter` is `greet`.

Default and static methods do not change this count of one, because they have a body. `@FunctionalInterface` asks the compiler to check the rule. One abstract method is enough even without the annotation. The annotation shows an error as soon as you add a second method.
:::

:::qa
What is the difference between Predicate and Function?
---
`Predicate<T>` returns yes or no. The method is `test`. `costly.test(150)` is true because 150 is greater than 100. `costly.test(80)` is false. This is a question in the shape of a filter. The next chapter's stream will use a condition of this kind.

`Function<T, R>` turns one value into another value. The method is `apply`. `tenOff.apply(50)` returns 40. It does not quietly change the old variable. A new result is returned. Keep the two out of one type. A boolean lambda does not sit in the number place of a `Function`.
:::

:::qa
When does a method reference read better than a lambda?
---
When the lambda only calls an existing method and adds nothing before or after. `GreeterDemo::hello` is the same work as `(name) -> GreeterDemo.hello(name)`. The shapes must match: `hello` also takes a `String` and returns a `String`, the way `greet` does.

When the expression has more work, such as joining a string and then cutting it, keep the lambda. The reference is short when the method name is enough. A method with the wrong parameters does not hide behind `::`. The compiler matches them.
:::

:::qa
Why do we attach @FunctionalInterface?
---
So the interface stays at one abstract method. Add a second abstract method and compilation stops. Without the annotation the interface can still be built, and later the lambda will not fit, and the error will be less direct. The annotation is a check, and it is not a new behaviour.

The sample attaches this annotation to `Greeter`. `greet` is the single abstract method. The output is not produced by the annotation. The output is produced by the body of `greet`, whether that body is a lambda or a reference to `hello`.
:::

:::qa
Why can a lambda not change a local variable?
---
A local variable that a lambda uses must be set once. The compiler calls that effectively final. Reading `limit` inside the lambda is fine. Write `limit = 200` after that and the code will not compile. This keeps the copy inside the lambda and the value outside from drifting apart.

A field stays outside this rule. A field can change. A local variable or a parameter that the lambda captured should not be assigned again. If you need a new number, build a new variable. The programs in this chapter do not assign again, so this error does not appear in the sample.
:::
