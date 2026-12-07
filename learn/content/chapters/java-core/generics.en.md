---
title: Generics
slug: generics
section: java-core
description: A type-safe box, generic methods, and a simple bound.
tags: [generics, type-safety]
---

## Why it matters

Generics ask the compiler for a promise about a type. Abhishek, a box that sometimes stores a name and sometimes a score, with no label, falls over later on a bad cast. `Box<String>` says the box holds a `String`. `get` returns that same type. You do not write `(String)` yourself. The compiler stops the wrong type before the program compiles.

This chapter has three parts. First, what happens when a type is lost, and what the compiler checks. Then a generic class, `Box<T>`, and the reason `new T()` is not a simple line. Last, a bound: `T extends Comparable<T>`, so `bigger` can take a number and can also take text. A short note on wildcards sits at the end. That note stays short.

On a backend, a list of orders, a list of payments, and a helper that picks the larger of two amounts all rest on generics. `List<String>` and `List<Integer>` are different promises. A UPI id is text. A card fee is a number. Put both into one raw list and a later cast becomes a meeting you did not want. A generic list stops that meeting at compile time.

## Definition

A generic class or method takes a type parameter, written in angle brackets, such as Box<String>. The compiler checks that you put a String in and take a String out. At run time the parameter is erased: the box holds objects, and the casts the compiler inserted do the check. A bound such as T extends Number says the type must be a Number or a child of Number.

## Example

Brute force uses a raw list of Object and casts on every read. The cast fails at run time if someone stored the wrong type. The better and optimal declaration is List<String> or Box<String>, so the mistake fails at compile time. A bound is optimal when the method needs a Number method such as intValue. An unbounded T cannot call intValue.

#### 1.1 Raw types lose the type

Before generics, collections held `Object`. You put a `String` in, took an `Object` out, and cast it yourself. A correct cast runs. A wrong cast throws `ClassCastException` at runtime. The program had already compiled. It fell over on a customer request.

A raw type is the old spelling, where you write `Box` and leave off `<String>`.

```text
Box name = new Box("Abhishek");
```

#### 1.2 The compiler checks

Erasure has a direct cost. You cannot build a new object from `T` at runtime, because the real class name has been erased. The second subsection of the next section opens that cost. For now: the safety belongs to the compiler. The running program does not keep those brackets.

#### 2.1 Box of T

`T` is a type parameter. Write `<T>` after the class name and, inside the class, `T` behaves as a type. `Box` stores it, returns it, and does not know whether `T` is `String` or `Integer`. Whoever writes `new` will say which one.

```java BoxDemo.java run
class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxDemo {
    public static void main(String[] args) {
        // same Box class, two different type arguments
        Box<String> name = new Box<>("Abhishek");
        Box<Integer> score = new Box<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```

`name` is a `Box<String>`. The constructor receives `"Abhishek"`. `get` returns that same text. `score` is a `Box<Integer>`. `10` is autoboxed into an `Integer` first, then it goes into the box. `println` shows that `Integer` as `10`. Those are the two lines.

In `new Box<>("Abhishek")` the brackets on the right are empty. That is called the diamond. The compiler reads `String` from the left side. You can also write `new Box<String>("Abhishek")`. The diamond removes that repetition. You cannot leave the brackets empty on the left side. `Box name` would be raw.

#### 2.2 You cannot new T easily

```text
T item = new T();
```

This line is not allowed inside a generic class. `Box` avoids the problem because it never builds a new `T`. The caller builds the value and hands it over. `"Abhishek"` is already a `String`. `10` becomes an `Integer` before the call. The constructor only does `this.value = value`.

An array also cannot be built with `new T[10]`. Erasure needs the array's runtime component type, and `T` does not have it. For this chapter, one line about that array limit is enough. `Box` holds one value, not an array of `T`.

`private final T value` is fine because `T` here is the type of a field, not a new instance. A field holds a reference. `new` is an attempt to create a reference. Keep those two ideas apart. Storing still works after erasure. `new T()` does not.

#### 3.1 extends Comparable

```java MaxNumber.java run
public class MaxNumber {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // the bound lets us call compareTo
        System.out.println(bigger(3, 8));
        System.out.println(bigger("java", "jdk"));
    }
}
```

**Expected output**

```output
8
jdk
```

#### 3.2 A one-line note on wildcards

The wildcard `?` means "some type, and I am not naming it." `List<?>` is a list whose item type is unknown. You can ask for the size. You cannot put a `String` in, because the compiler does not know whether `String` is legal in that place.

> Remember: the compiler checks the promise in Box<T>. new T() cannot be built because of erasure. In a bound you write extends, even when the limit is an interface.

## Dry run

BoxDemo prints Abhishek. The box was built for text, the name went in, and the same type came out. If the box were raw, a wrong put would compile and the get would fail later. MaxNumber prints 8. The method compared Numbers and returned the larger one. Walk the two arguments and say which one is 8 before you look at the return.

## Common mistakes

- A raw type to silence the compiler. You postponed the bug to run time.
- new T() or new T[n]. Erasure means the type is not available for construction.
- A bound that is too wide, then a cast inside. The bound should make the cast unnecessary.
- Comparing generic boxes with ==. That compares the box objects, not the values inside.

## Summary

- **1. Why generics.** Before generics, collections held `Object`.
- **2. A generic class.** Write `<T>` after the class name and, inside the class, `T` behaves as a type.
- **3. Bounds.** A bound puts a limit on the type parameter.
- the compiler checks the promise in Box<T>. new T() cannot be built because of erasure. In a bound you write extends, even when the limit is an interface.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why does the type of `get` disappear with a raw `Box`? What exception does a wrong cast throw at runtime?

:::answer
**Answer:** With a raw `Box`, the type of `get` disappears because the code never writes `<String>`. The compiler keeps no promise that the inside is a `String`. After erasure, `get` looks like a loose `Object`.

```java RawCastAnswer.java run
class LooseBox<T> {
    private final T value;

    LooseBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class RawCastAnswer {
    public static void main(String[] args) {
        // a raw box forgets the type, so a wrong cast fails at runtime
        LooseBox raw = new LooseBox("Abhishek");
        System.out.println((String) raw.get());
        try {
            Integer score = (Integer) raw.get();
            System.out.println(score);
        } catch (ClassCastException ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
        LooseBox rawNull = new LooseBox(null);
        System.out.println(String.valueOf((Integer) rawNull.get()));
    }
}
```

**Expected output**

```output
Abhishek
ClassCastException
null
```
:::

2. Why does the compiler stop you from passing a `Box<String>` in place of a `Box<Object>`?

:::answer
**Answer:** The compiler refuses to pass a `Box<String>` where a `Box<Object>` is required, because a generic type is invariant. `String` is a subtype of `Object`. `Box<String>` is not a subtype of `Box<Object>`.

```java BoxInvarianceAnswer.java run
class Slot<T> {
    private final T value;

    Slot(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxInvarianceAnswer {
    public static void main(String[] args) {
        // Box<String> and Box<Object> stay separate types
        Slot<String> name = new Slot<>("Abhishek");
        Slot<Object> slot = new Slot<>(Integer.valueOf(10));
        System.out.println(name.get());
        System.out.println(slot.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```
:::

3. In `BoxDemo`, why does `name.get()` return `Abhishek`, and who turns the `10` in `score` into an `Integer`?

:::answer
**Answer:** `name.get()` returns `Abhishek` because the constructor stored that `String` and `get` returns it. Autoboxing turns the `10` in `score` into an `Integer`. The constructor wants `T`, `T` here is `Integer`, and `int` cannot be the type argument. The compiler inserts `Integer.valueOf(10)`. 1.

```java TypedBoxAnswer.java run
class NameBox<T> {
    private final T value;

    NameBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class TypedBoxAnswer {
    public static void main(String[] args) {
        // 10 is autoboxed to Integer before the box stores it
        NameBox<String> name = new NameBox<>("Abhishek");
        NameBox<Integer> score = new NameBox<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
        System.out.println(score.get().getClass().getSimpleName());
    }
}
```

**Expected output**

```output
Abhishek
10
Integer
```
:::

## Interview Q&A

:::qa
How does a type stay safe with generics?
---
`Box<String>` tells the compiler that text sits inside. `get` returns a `String`, and it returns an `Object` only when you asked for a raw box. You do not write the cast yourself. An attempt to put text into a `Box<Integer>` stops at compile time. The `ClassCastException` of a bad cast never reaches that request.
:::

:::qa
What effect does type erasure have on Box?
---
The compiler checks with the brackets, then in the bytecode `Box<String>` and `Box<Integer>` often become the same `Box`. At runtime the real type parameter has been erased. The check belongs to compile time, and it is not a separate check on every `get` inside the JVM. Because of erasure, `new T()` does not work.
:::

:::qa
Why is Box<String> not a Box<Object>?
---
A `String` is an `Object`, and a `Box<String>` is still its own type. If it were a `Box<Object>`, someone could put an `Integer` into that box, and the code that expected a `String` would fall over on a cast. The compiler closes this conversion. The name of the rule is invariance. You cannot put `name` into `score`.
:::

:::qa
Why can we not write new T()?
---
`T item = new T();` does not compile. Erasure removes the class name of `T`, and the language cannot assume that every type has an empty constructor. `Integer` is not built by that guess. An array `new T[10]` belongs to the same family of limits. `Box` therefore takes the value in the constructor. The caller builds `"Abhishek"`.
:::

:::qa
Why does a Comparable bound use extends, and not implements?
---
The limit of a type parameter is written with `extends`, whether the limit is a class or an interface. `T extends Comparable<T>` is correct. `T implements Comparable<T>` will not run as a generic bound. `Comparable` is an interface. The keyword in the spelling is still `extends`. After the bound, a `compareTo` call is legal.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Generics](https://docs.oracle.com/javase/tutorial/java/generics/index.html)
2. [Generic types](https://docs.oracle.com/javase/tutorial/java/generics/types.html)
3. [Generic methods](https://docs.oracle.com/javase/tutorial/java/generics/methods.html)
4. [Bounded type parameters](https://docs.oracle.com/javase/tutorial/java/generics/bounded.html)
5. [Type erasure](https://docs.oracle.com/javase/tutorial/java/generics/erasure.html)
6. [Wildcards](https://docs.oracle.com/javase/tutorial/java/generics/wildcards.html)
