---
title: Generics
slug: generics
section: java-core
description: A type-safe box, generic methods, and a simple bound.
tags: [generics, type-safety]
---

## Introduction

Generics ask the compiler for a promise about a type. Abhishek, a box that sometimes stores a name and sometimes a score, with no label, falls over later on a bad cast. `Box<String>` says the box holds a `String`. `get` returns that same type. You do not write `(String)` yourself. The compiler stops the wrong type before the program compiles.

This chapter has three parts. First, what happens when a type is lost, and what the compiler checks. Then a generic class, `Box<T>`, and the reason `new T()` is not a simple line. Last, a bound: `T extends Comparable<T>`, so `bigger` can take a number and can also take text. A short note on wildcards sits at the end. That note stays short.

On a backend, a list of orders, a list of payments, and a helper that picks the larger of two amounts all rest on generics. `List<String>` and `List<Integer>` are different promises. A UPI id is text. A card fee is a number. Put both into one raw list and a later cast becomes a meeting you did not want. A generic list stops that meeting at compile time.

There are two programs. The first is a box with two types. The second is a method that can compare. Run both and match the output. Treat the angle brackets as part of the type.

## 1. Why generics

:::company
name: Amazon
hi: Ek system jaise Amazon ka ek box mein kabhi String aur kabhi Integer rakh sakta hai, type ke saath. Yeh Amazon ka internal code nahi hai.
en: A system like Amazon's could keep a typed box of items. This is an analogy, not Amazon's source.
:::

:::steps
title: A typed box
subtitle: Like Amazon locking a box so it only holds books
nodes: Box | Book | Count
captions: T | String | Integer
pill: ok | type safe
step: 1. Box of books | The wrong kind of item stays out | focus: 0
step: 2. Box of counts | An integer lives in a different box | focus: 0
step: 3. Book | This node is Book. Its role in the picture is String. | focus: 1
step: 4. Count | This node is Count. Its role in the picture is Integer. | focus: 2
:::

### 1.1 Raw types lose the type

:::steps
title: Raw types lose the type
subtitle: Like a worked trace of Raw types lose the type
nodes: Object | String | ClassCastException | Box
captions: start | check | result | edge
pill: ok | trace
step: 1. Object | Before generics, collections held . | focus: 0
step: 2. String | You put a in, took an out, and cast it yourself. | focus: 1
step: 3. ClassCastException | A wrong cast throws at runtime. | focus: 2
step: 4. Box | The program had already compiled. | focus: 3
:::

Before generics, collections held `Object`. You put a `String` in, took an `Object` out, and cast it yourself. A correct cast runs. A wrong cast throws `ClassCastException` at runtime. The program had already compiled. It fell over on a customer request.

A raw type is the old spelling, where you write `Box` and leave off `<String>`.

```text
Box name = new Box("Abhishek");
```

On this line the compiler does not know that a `String` sits inside. `get` gives you a loose result in the shape of `Object`. You can also treat that box as if it held a number. The compiler may warn you, and it does not have the full power to stop you. In new code, do not write a raw type. Do not file the warning under "we will look later." Later is when that cast falls over.

The moment you write `Box<String>`, the type of `get` is `String`. The `get` of `Box<Integer>` is `Integer`. Both classes are built from one source, and the compiler keeps two separate promises. On `name.get()` you can think of `String` work such as `.length()`. On `score.get()` you can think of a number. An attempt to put one into the other stops at compile time.

A raw type is still in the compiler because old code must keep running. Your new `Box` should stay off that road. If a library returns a raw type, do not scatter it straight into your own list. Attach a type at the boundary, then use the generic form inside.

### 1.2 The compiler checks

The generic check belongs to compile time. At runtime the JVM often sees `Box<String>` and `Box<Integer>` as the same `Box`. That is called type erasure. The compiler uses the brackets to stop a bad assignment, then removes that extra type from the bytecode. A bad cast never reaches runtime when you write the brackets correctly.

Erasure has a direct cost. You cannot build a new object from `T` at runtime, because the real class name has been erased. The second subsection of the next section opens that cost. For now: the safety belongs to the compiler. The running program does not keep those brackets.

A `Box<String>` cannot be handed over in place of a `Box<Object>`. The relationship does not grow past "a String is an Object." If someone dropped an `Integer` into the parent box, the code that believed it had a `String` box would break. The compiler closes that door. The rule is called invariance. `String` stands in a parent-child relation with `Object`. `Box<String>` does not stand in that relation with `Box<Object>`.

The benefit shows up when a method is long. If the list inside `charge` is `List<Integer>`, you cannot put `"UPI"` into it. Without generics that string would sit in the list, and later the fee sum would fall over on a cast. One line from the compiler is cheaper than that whole debug. Writing the brackets is the price of that cheap line.

Ignore the warning and mix a raw type with a generic, and the compiler says "unchecked." It is saying: after this assignment I no longer take responsibility for the type. Keep that spot small. Outside the boundary, put a raw type into a generic variable on purpose, and keep an eye on that line.

## 2. A generic class

:::company
name: Amazon
hi: Ek system jaise Amazon ka ek box mein kabhi String aur kabhi Integer rakh sakta hai, type ke saath. Yeh Amazon ka internal code nahi hai.
en: A system like Amazon's could keep a typed box of items. This is an analogy, not Amazon's source.
:::

:::steps
title: Store, do not construct
subtitle: Like Amazon receiving the value from the caller instead of building T
nodes: Caller | Box | Field
captions: value | T | final
pill: ok | stored
step: 1. The caller supplies the value | The string and the integer already exist | focus: 0
step: 2. The box keeps a reference | new T() does not compile | focus: 1
step: 3. Field | This node is Field. Its role in the picture is final. | focus: 2
:::

### 2.1 Box of T

:::steps
title: Box of T
subtitle: Like a worked trace of Box of T
nodes: T | <T> | Box | String
captions: start | check | result | edge
pill: ok | trace
step: 1. T | Write after the class name and, inside the class, behaves as a type. | focus: 0
step: 2. <T> | stores it, returns it, and does not know whether is or . | focus: 1
step: 3. Box | Whoever writes will say which one. | focus: 2
step: 4. String | The constructor receives . | focus: 3
:::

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

`value` is private and final. After the constructor it cannot be changed. `get` returns it. There is no separate rule here about making a copy. `String` and `Integer` are both immutable, so outside code cannot change the number inside the box. If your own object is mutable, `get` hands out that same reference. That is a separate responsibility. The value in this program does not change.

`Box<int>` does not compile. A type parameter asks for a reference type. Write `Integer` in place of `int`. The moment you write `10`, it is autoboxed, the way it happened for `score`. Keep a UPI id in a `Box<String>`. Keep a card fee in a `Box<Integer>`. Do not put both into one `Box<Object>` and cast afterwards.

### 2.2 You cannot new T easily

`T item = new T();` does not compile. After erasure the compiler cannot see a real constructor for `T`. `T` might be the name of any class. Some have an empty constructor. Some do not. `Integer` does not have the empty `new` you would want here. The compiler does not guess.

```text
T item = new T();
```

This line is not allowed inside a generic class. `Box` avoids the problem because it never builds a new `T`. The caller builds the value and hands it over. `"Abhishek"` is already a `String`. `10` becomes an `Integer` before the call. The constructor only does `this.value = value`.

If you truly need a new object inside, take a factory from the caller, or take a `Class<T>` token and use its documented methods. That is the next level. The box in this chapter stores. It is not a factory. When an error appears on an attempt to get by with `new T()`, do not break it with "a small cast." Hand the design back to the caller: build the value outside, and let the box hold it inside.

An array also cannot be built with `new T[10]`. Erasure needs the array's runtime component type, and `T` does not have it. For this chapter, one line about that array limit is enough. `Box` holds one value, not an array of `T`.

`private final T value` is fine because `T` here is the type of a field, not a new instance. A field holds a reference. `new` is an attempt to create a reference. Keep those two ideas apart. Storing still works after erasure. `new T()` does not.

## 3. Bounds

:::company
name: Amazon
hi: Ek system jaise Amazon ka ek box mein kabhi String aur kabhi Integer rakh sakta hai, type ke saath. Yeh Amazon ka internal code nahi hai.
en: A system like Amazon's could keep a typed box of items. This is an analogy, not Amazon's source.
:::

:::steps
title: The bigger value
subtitle: Like Amazon choosing the larger of two prices with a bound
nodes: Left | Bound | Right
captions: compare | extends | winner
pill: ok | bounded
step: 1. The bound opens compare | Only a Comparable type can enter | focus: 0
step: 2. The larger result comes back | 8 and jdk are the winners | focus: 1
step: 3. Right | This node is Right. Its role in the picture is winner. | focus: 2
:::

### 3.1 extends Comparable

:::steps
title: extends Comparable
subtitle: Like a worked trace of extends Comparable
nodes: <T extends Comparable<T>> | T | Comparable | extends
captions: start | check | result | edge
pill: ok | trace
step: 1. <T extends Comparable<T>> | A bound puts a limit on the type parameter. | focus: 0
step: 2. T | means: is a type that can be compared with its own kind. | focus: 1
step: 3. Comparable | In a generic bound you still write , and you do not write . | focus: 2
step: 4. extends | returns a negative number when the left side is smaller, zero when the two are equal, and a positive number when the left side is larger. | focus: 3
:::

A bound puts a limit on the type parameter. `<T extends Comparable<T>>` means: `T` is a type that can be compared with its own kind. `Comparable` is an interface. In a generic bound you still write `extends`, and you do not write `implements`. That is a spelling rule. `implements` will not compile here.

`compareTo` returns a negative number when the left side is smaller, zero when the two are equal, and a positive number when the left side is larger. `bigger` returns `a` when `a.compareTo(b) >= 0`. Otherwise it returns `b`. On a tie the left one stays, because the test is `>=`.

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

In `bigger(3, 8)`, `3` and `8` become `Integer`, because `Integer` is `Comparable<Integer>`. `3.compareTo(8)` is negative, so the method returns `8`. The print is `8`. `bigger("java", "jdk")` runs on `String`, because `String` is also `Comparable<String>`. The first character that differs is `a` against `d`. `a` comes first, so `"java"` is smaller and the method returns `"jdk"`.

The method itself is generic, and the class is not. `<T extends Comparable<T>>` is written after `static`, before the return type `T`. That is called a generic method. `Box` gives `T` to the whole class. `bigger` gives `T` only to this method. Both forms exist for the job they do. The type of one box lives on the class. The type of one comparison lives on the call.

Without the bound, `compareTo` is not available on `T`. The compiler only knows that `T` is some reference type. `Object` has no `compareTo`. The bound makes that method call legal. `String` and `Integer` both satisfy the bound, so one method accepts text and also accepts a number. Your own class enters this method only when it implements `Comparable`.

`compareTo` will fall over on `null`. `bigger` does not check for null. Ask the caller for non-null values, or write the check inside the method. Two card fees can be passed to this method as `Integer`. Two UPI ids that are text can take the `String` path. `"java"` and `"jdk"` are a small demo of that text comparison. A different case produces a different order, because `compareTo` looks at character codes.

### 3.2 A one-line note on wildcards

:::steps
title: A one-line note on wildcards
subtitle: Like a worked trace of A one-line note on wildcards
nodes: ? | List<?> | String | ? extends Number
captions: start | check | result | edge
pill: ok | trace
step: 1. ? | The wildcard means "some type, and I am not naming it." is a list whose item type is unknown. | focus: 0
step: 2. List<?> | You can ask for the size. | focus: 1
step: 3. String | You cannot put a in, because the compiler does not know whether is legal in that place. | focus: 2
step: 4. ? extends Number | means the list is of some subtype of , such as or . | focus: 3
:::

The wildcard `?` means "some type, and I am not naming it." `List<?>` is a list whose item type is unknown. You can ask for the size. You cannot put a `String` in, because the compiler does not know whether `String` is legal in that place.

`? extends Number` means the list is of some subtype of `Number`, such as `Integer` or `Double`. You can read, in the shape of `Number`. Writing stays closed, because the subtype is unknown. In this chapter your work is `Box<T>` and `<T extends Comparable<T>>`. Recognizing the wildcard at this level is enough. The long PECS story waits.

> Remember: the compiler checks the promise in Box<T>. new T() cannot be built because of erasure. In a bound you write extends, even when the limit is an interface.

## Summary

- **1. Why generics.** Before generics, collections held `Object`.
- **2. A generic class.** Write `<T>` after the class name and, inside the class, `T` behaves as a type.
- **3. Bounds.** A bound puts a limit on the type parameter.
- the compiler checks the promise in Box<T>. new T() cannot be built because of erasure. In a bound you write extends, even when the limit is an interface.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does the type of `get` disappear with a raw `Box`? What exception does a wrong cast throw at runtime?

:::answer
Start from `get`, `Box`. Generics ask the compiler for a promise about a type. Abhishek, a box that sometimes stores a name and sometimes a score, with no label, falls over later on a bad cast. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why does the compiler stop you from passing a `Box<String>` in place of a `Box<Object>`?

:::answer
Start from `Box<String>`, `Box<Object>`. On this line the compiler does not know that a `String` sits inside. `get` gives you a loose result in the shape of `Object`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. In `BoxDemo`, why does `name.get()` return `Abhishek`, and who turns the `10` in `score` into an `Integer`?

:::answer
Start from `BoxDemo`, `name.get()`, `Abhishek`, `10`. public class BoxDemo { public static void main(String[] args) { // same Box class, two different type arguments Box<String> name = new Box<>("Abhishek"); Box<Integer> score = new Box<>(10); System.out.println(name.get()); System.out.println(score.get()); } } ``` Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. How does the diamond `new Box<>("Abhishek")` read the type on the left? What does a bare `Box` without brackets become?

:::answer
Start from `new Box<>("Abhishek")`, `Box`. In `new Box<>("Abhishek")` the brackets on the right are empty. The compiler reads `String` from the left side. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does `new T()` fail to compile inside a generic class? How does `Box` receive a new value?

:::answer
Start from `new T()`, `Box`. This line is not allowed inside a generic class. `Box` avoids the problem because it never builds a new `T`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is `extends` written when the bound is the `Comparable` interface? Why does `bigger(3, 8)` return `8`?

:::answer
Start from `extends`, `Comparable`, `bigger(3, 8)`, `8`. First, what happens when a type is lost, and what the compiler checks. Then a generic class, `Box<T>`, and the reason `new T()` is not a simple line. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why does `bigger` choose `"jdk"` between `"java"` and `"jdk"`? Where does `compareTo` look at the first character that differs?

:::answer
Start from `bigger`, `"jdk"`, `"java"`, `"jdk"`. In `bigger(3, 8)`, `3` and `8` become `Integer`, because `Integer` is `Comparable<Integer>`. `3.compareTo(8)` is negative, so the method returns `8`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `Pair.java`. A generic class `Pair<T>` keeps two fields, `left` and `right`, both private and final. The constructor takes both values. `getLeft` and `getRight` return them. Do not write `new T()` inside. The caller supplies both values.

In `main`, build a `Pair<String>` whose left is `"UPI"` and whose right is a sample handle, such as `"abhi@upi"`. Build a `Pair<Integer>` whose left is `10` and whose right is `15`, such as two card fees. Print four values, each value on its own line.

As a bonus, copy `bigger` and write a `smaller` with the same bound. When `compareTo` is negative, return the left side, otherwise return the right side. `smaller(3, 8)` should produce `3`. `smaller("java", "jdk")` should produce `"java"`. This assignment does not need a wildcard.

Rules:

- Do not build a raw `Pair`. Write the type inside the brackets.
- Do not write `Pair<int>`. Use `Integer` for a number.
- Keep the fields private and final. Do not change a field directly from outside.
- The full solution is not here. The fields, the methods, and the two pairs are above.
- The program should compile, and the values should arrive in the order of your print calls.

## Q&A

:::qa
How does a type stay safe with generics?
---
`Box<String>` tells the compiler that text sits inside. `get` returns a `String`, and it returns an `Object` only when you asked for a raw box. You do not write the cast yourself. An attempt to put text into a `Box<Integer>` stops at compile time. The `ClassCastException` of a bad cast never reaches that request.

A raw `Box` removes this promise. `get` becomes loose and a warning appears. Old code was written in that style. Write new code with the brackets. A UPI id stays in a `Box<String>`. A card fee stays in a `Box<Integer>`. Keep the two out of one raw box.
:::

:::qa
What effect does type erasure have on Box?
---
The compiler checks with the brackets, then in the bytecode `Box<String>` and `Box<Integer>` often become the same `Box`. At runtime the real type parameter has been erased. The check belongs to compile time, and it is not a separate check on every `get` inside the JVM.

Because of erasure, `new T()` does not work. The compiler does not know which constructor of `T` to call, and every `T` does not even have an empty constructor. `Box` takes a value from outside and stores it. It does not try to build a new `T`. Storing works. `new T()` does not.
:::

:::qa
Why is Box<String> not a Box<Object>?
---
A `String` is an `Object`, and a `Box<String>` is still its own type. If it were a `Box<Object>`, someone could put an `Integer` into that box, and the code that expected a `String` would fall over on a cast. The compiler closes this conversion. The name of the rule is invariance.

You cannot put `name` into `score`. Both are a `Box`, and the type parameter differs. If a method only wants the size of any box, a small tool such as `List<?>` exists. The `Box` in this chapter keeps its `T` by name. Do not force it into the box that holds `Object`.
:::

:::qa
Why can we not write new T()?
---
`T item = new T();` does not compile. Erasure removes the class name of `T`, and the language cannot assume that every type has an empty constructor. `Integer` is not built by that guess. An array `new T[10]` belongs to the same family of limits.

`Box` therefore takes the value in the constructor. The caller builds `"Abhishek"`. `10` arrives from the caller after autoboxing. The box holds a reference. Building a new instance by taking a factory or a `Class<T>` from the caller is the next topic. In this chapter, do not "fix" `new T()` away from the error. Supply the value from outside.
:::

:::qa
Why does a Comparable bound use extends, and not implements?
---
The limit of a type parameter is written with `extends`, whether the limit is a class or an interface. `T extends Comparable<T>` is correct. `T implements Comparable<T>` will not run as a generic bound. `Comparable` is an interface. The keyword in the spelling is still `extends`.

After the bound, a `compareTo` call is legal. `bigger(3, 8)` runs on `Integer` and returns `8`, because 3 is smaller. `bigger("java", "jdk")` returns `"jdk"`, because `"java"` is smaller at the first character that differs. Without the bound, `compareTo` does not compile on `T`.
:::

:::qa
How much of a wildcard belongs in this chapter?
---
`?` means an unknown type. On `List<?>` you can read the size. You cannot add a `String`, because the compiler does not know the item type. `? extends Number` is for reading a list of some subtype of `Number`. Writing stays closed there too.

`Box<T>` and the bound on `bigger` are your real tools. Keep the wildcard as a recognition, and leave the long design for later. When a method only wants the size of a list and the type name is useless, `?` will come back to mind. When you must return the type, keep a named `T`.
:::
