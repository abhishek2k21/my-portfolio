---
title: Methods
slug: methods
section: java-core
description: A method is a named reusable block with parameters and an optional return value, and Java is strictly pass-by-value.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

Suppose you copy-paste the same fee calculation or discount formula into three different places in your program. Next week, the rule changes—you update one place, forget the other two, and now your app silently bills the wrong amount!

Moving that logic into a single **method** means you fix it once and call it everywhere. At the same time, two method rules trip up almost every Java beginner: why two methods can share the same name if their parameters differ (**overloading**), and why changing an `int` inside a method never changes the caller's variable (**pass-by-value**).

## Definition

A **method** is a named, reusable block of code that takes **parameters** as input and optionally hands back a result using `return`. A method declared with `void` performs an action (like printing or updating an array) and returns no value.

Every method has a **signature**, made up of its name and its parameter types in order. Notice that the return type is *not* part of the signature—keep that in mind when we look at overloading.

## How it works

> Note: Examples in this chapter use `static` (covered in detail in ch18) and mention overriding/inheritance (covered in detail in ch20)—just recognize the names for now.

### Method signatures and compile-time overloading

Java lets you define multiple methods with the exact same name in the same class (or across a superclass and subclass when the subclass adds a method with the same name and a different parameter list), as long as their parameter lists differ in count, type, or order. For example, `fee(int tuition)` and `fee(int tuition, int bus)` are **overloaded**. At compile time, Java looks at the arguments you pass at the call site and binds the call to the matching method.

Why can't you overload two methods that differ *only* by return type, like `int fee(int)` and `double fee(int)`? Because if someone writes `fee(40000);` without saving the result, the compiler has no way to tell which one you meant!

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | Same name, different parameter lists | Subclass replaces parent method with same name and parameter list (return type may be a subtype) |
| When resolved | Compile time | Runtime (via actual object type) |
| Common pitfall | Changing only return type fails to compile | Changing parameter types creates an overload instead |

For overriding, the name and parameter list must match the parent method, but the return type does not have to be identical: Java allows a **covariant return type**, so an overriding method may return a subtype (for example, parent returns `Object`, child returns `String`).

### Tracing pass-by-value on the stack and heap

People often ask: "Is Java pass-by-value or pass-by-reference?" The answer is **Java is strictly pass-by-value**, 100% of the time—no exceptions. Every time you call a method, Java creates a fresh stack frame for that call and copies the argument values into the method's parameters.

Here is why primitives and objects behave differently even though both are pass-by-value:

| | Primitive (`int`) parameter | Reference (`int[]`, `StringBuilder`) parameter |
| --- | --- | --- |
| What gets copied | The actual number (e.g., `40`) | A copy of the memory address (reference) |
| Mutating inside method | Leaves caller's variable untouched | Modifies the shared heap object (`scores[0] += 5`) |
| Reassigning parameter | Leaves caller's variable untouched | Only repoints the local copy (`name = new ...`) |

Trace this carefully: when you pass an `int` like `marks = 40`, the method gets its own copy of `40`. Adding `5` inside the method only updates that local copy, which vanishes when the method returns. When you pass a `StringBuilder`, Java copies the *reference* (the arrow pointing to the heap object). Both `main` and the method now hold arrows to the same object, so `name.append("ra")` mutates that shared object. However, if the method writes `name = new StringBuilder("Rahul")`, it only aims its own local arrow at a new object—`main`'s arrow never moves!

So if a caller needs an updated `int` or `String`, return the new value; only mutate a passed array or `StringBuilder` when sharing that object is intentional.

## Example

First, split a bill using value-returning methods (`share`, `leftOver`) and a `void` helper (`announce`).

```java ShareBill.java run
public class ShareBill {
    public static void main(String[] args) {
        // share returns the int; announce only prints
        int each = share(200, 3);
        announce(each);
        announce(leftOver(200, 3));
    }

    static int share(int rupees, int people) {
        return rupees / people;
    }

    static int leftOver(int rupees, int people) {
        return rupees % people;
    }

    static void announce(int value) {
        System.out.println(value);
    }
}
```

**Expected output**

```output
66
2
```

Notice how `share(200, 3)` computes `66` and hands it back to `main`, which stores it in `each` and passes it to `announce`. Meanwhile, `announce` is `void`—it prints and finishes without returning anything.

Next, overload `fee` for tuition-only versus tuition-plus-bus.

```java FeeDesk.java run
public class FeeDesk {
    public static void main(String[] args) {
        // the argument count picks the method
        System.out.println(fee(40000));
        System.out.println(fee(40000, 2000));
    }

    static int fee(int tuition) {
        return tuition;
    }

    static int fee(int tuition, int bus) {
        return tuition + bus;
    }
}
```

**Expected output**

```output
40000
42000
```

Passing one `int` resolves to `fee(int)`, while passing two `int`s resolves to `fee(int, int)` at compile time.

Finally, watch pass-by-value on an `int`, an `int[]` array, and a `StringBuilder`.

```java PassCopy.java run
public class PassCopy {
    public static void main(String[] args) {
        // int is a copy; the array slot and the builder are shared objects
        int marks = 40;
        bump(marks);
        System.out.println(marks);
        int[] scores = {40, 50};
        bumpSlot(scores);
        System.out.println(scores[0]);
        StringBuilder name = new StringBuilder("Mee");
        grow(name);
        System.out.println(name.toString());
        retitle(name);
        System.out.println(name.toString());
    }

    static void bump(int marks) {
        marks = marks + 5;
    }

    static void bumpSlot(int[] scores) {
        scores[0] = scores[0] + 5;
    }

    static void grow(StringBuilder name) {
        name.append("ra");
    }

    static void retitle(StringBuilder name) {
        name = new StringBuilder("Rahul");
    }
}
```

**Expected output**

```output
40
45
Meera
Meera
```

Walk through each call: `bump(marks)` changed its local copy to `45`, leaving `main`'s `marks` at `40`. `bumpSlot(scores)` followed the copied reference to the shared array and changed `scores[0]` to `45`. `grow(name)` appended `"ra"` to the shared `StringBuilder`, turning it into `"Meera"`. Finally, `retitle(name)` repointed its local `name` parameter to `"Rahul"`, leaving `main`'s `name` pointing at `"Meera"`.

### Try it yourself

What do `share(100, 4)` and `leftOver(100, 4)` return?

:::answer
`share(100, 4)` returns `25` and `leftOver(100, 4)` returns `0`. Neither method prints anything on its own—it is up to the caller to print, store, or combine the returned `int`.
:::

## Common mistakes

- Trying to overload two methods that differ only by return type, which fails to compile because their signatures are identical.
- Trying to assign the result of a `void` method (`int x = announce(66);`), which is a compile-time error.
- Expecting `marks = marks + 5` inside a method to update the caller's primitive `int` variable.
- Expecting `name = new StringBuilder("Rahul")` inside a method to replace the caller's object reference.

## Summary

- A method packages reusable logic under a name with parameters and either a return type or `void`.
- A method's signature consists of its name and parameter types in order, excluding the return type.
- Overloading lets multiple methods share a name with different parameter lists, resolved by the compiler at compile time.
- Java is strictly pass-by-value: primitive arguments copy the value, while object arguments copy the reference.
- Mutating a passed object's contents (`scores[0]`, `name.append`) is visible to the caller, whereas reassigning the parameter variable itself never affects the caller.

## Practice

1. You have `int marks = 40;` in `main`, and `bump(marks)` adds `5` to its parameter. What does `main` print for `marks`, and how would you actually update `marks`?

:::answer
`main` prints `40`, because `bump` only updated its local parameter copy. To update `marks`, change `bump` to return `int` (`return marks + 5;`) and assign the result in `main`: `marks = bump(marks);`.
:::

## Interview Q&A

:::qa
What makes up a method signature in Java?
---
The method's name and its parameter types in order. The return type is not part of the signature, which is why two methods differing only by return type cannot coexist in the same class.
:::

:::qa
Is Java pass-by-value or pass-by-reference?
---
Java is strictly pass-by-value. For primitives, the value itself is copied into the parameter; for objects, a copy of the reference is passed. That is why mutating an object's fields or elements affects the caller, while reassigning the parameter variable does not.
:::

:::qa
What is the difference between overloading and overriding?
---
Overloading means defining multiple methods with the same name and different parameter lists—in the same class or across a subclass and superclass—resolved at compile time. Overriding means a subclass redefines an inherited method with the same name and parameter list (the return type may be the same or a subtype, called a covariant return type), resolved at runtime based on the actual object.
:::

:::qa
When should a method return a value versus be void?
---
Return a value whenever the caller needs to store, test, or pass along a computed result. Use `void` when the method only performs an action (such as printing output or mutating a passed object) and has no result to hand back.
:::

### Say this in the interview:

- "Java is strictly pass-by-value: for primitives it copies the value, and for objects it copies the reference value."
- "Reassigning a parameter inside a method never changes the caller's variable, though mutating the pointed-to object is visible to the caller."
- "Method overloading resolves at compile time from the method name and parameter types—return type alone cannot overload a method."
