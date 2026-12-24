---
title: Methods
slug: methods
section: java-core
description: A method is a named block with parameters and a return. Java sends a copy of the value.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

Copying a fee formula into three different places inevitably causes drift—one copy gets updated with a bus fee and the other two are forgotten, so the receipt stops matching the counter. Putting that logic inside a single named **method** means you fix it once and reuse it everywhere.

In interviews, you are expected to explain what `void` means, how method overloading is resolved at compile time, and why Java is **strictly pass-by-value** (so reassigning a parameter inside a method never changes the caller's variable).

Where you'll see this in a real job: a single pricing or validation method called by multiple screens instead of three copy-pasted formulas.

## Definition

A **method** is a named, reusable block of code that can accept **parameters** (inputs) and optionally **return** a result back to the caller. A `void` method performs an action (like printing) and returns nothing.

Tiny example: `share(200, 3)` computes and returns `66` to the caller, which can then print or store it.

## How it works

### The signature

A method's **signature** consists of its name plus its parameter types in order: `share(int, int)` is a different signature from `share(int)`. The return type is **not** part of the signature, so two methods differing only by return type won't compile (the compiler wouldn't know which one you meant).

Every helper method in this chapter is marked `static`—the same keyword `main` uses—so you can call it directly by name from `main` without creating objects yet (we'll unpack `static` fully later).

When you call `share(200, 3)`, Java copies `200` into `rupees` and `3` into `people`. Those parameter variables exist only while the method runs. `return` sends a value back and exits the method immediately. If a method is `void`, it returns nothing and cannot be assigned (`int x = announce(66);` won't compile).

### Overloading

**Method overloading** means defining two or more methods with the same name but **different parameter lists** (like `fee(int)` and `fee(int, int)`). The compiler picks the matching overload at **compile time** based on the arguments you pass.

Prefer two clean overloaded methods over passing a confusing boolean flag like `fee(tuition, true)`. Also note: changing only the return type is *not* overloading, and replacing a parent class's method with the *same* signature in a child class is **overriding** (covered in Polymorphism), not overloading.

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | Same name, different parameter lists | Child method replacing parent's same signature |
| Syntax | `fee(int)` and `fee(int, int)` | Covered in the Polymorphism chapter |
| When to use | Different ways to call one logical operation | Child class needs custom behavior for a parent method |
| Performance or memory | Resolved at compile time from arguments | Resolved at runtime from the actual object |
| Common pitfall | Changing only return type fails to compile | Changing parameter types creates an overload, not an override |

Which one should you pick? Until you learn inheritance, you only use **overloading**—create separate signatures when the inputs genuinely differ.

### Pass by value

Java is **always pass-by-value**—it always passes a copy to the method.
- **For primitives (`int`):** The copy is the number itself. Modifying `marks = marks + 5;` inside `bump(marks)` only changes the method's local copy; the caller's `marks` stays `40`.
- **For objects/arrays (`int[]`, `StringBuilder`):** The copy is a **copy of the reference**, pointing to the same object in memory. Mutating the object (`scores[0] += 5;` or `name.append("ra")`) is visible to the caller, whereas reassigning the parameter (`name = new StringBuilder("Rahul")`) only repoints the local copy and leaves the caller's variable untouched.
- **For `String`:** Same reference copy, and since `String` is immutable, `text = text.trim()` only repoints the local parameter unless you `return` the new `String`.

| | int parameter | array or StringBuilder parameter |
| --- | --- | --- |
| What it is | A copy of the primitive value | A copy of the object reference |
| Syntax | `bump(marks)` | `bumpSlot(scores)` or `grow(name)` |
| When to use | Caller's value must remain unchanged | Method is meant to mutate the shared object |
| Performance or memory | Copies just the primitive bits | Copies only the reference, not the whole array/object |
| Common pitfall | Expecting `marks` in caller to become 45 | Reassigning `name = new StringBuilder(...)` and expecting caller to change |

Which one should you pick? Return a new `int` or `String` when the caller needs the updated value, and mutate an array or `StringBuilder` only when sharing that object is intentional.

## Example

This program splits 200 rupees across 3 people: `share` and `leftOver` return values, while `announce` is `void` and only prints.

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

`share` receives copies of `200` and `3`, performs integer division, and returns `66` into `each`. `leftOver` returns `200 % 3` (`2`), and `announce` prints both values without returning anything. Keeping the formula in `share` ensures every caller gets the exact same calculation.

Next, a fee desk supports both tuition-only and tuition-plus-bus using overloaded `fee` methods. Guess which overload runs for each call.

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

Passing one argument matches `fee(int)`, while passing two matches `fee(int, int)`—the compiler selects the right overload at compile time without needing a boolean flag.

Now watch how pass-by-value behaves across an `int`, an array, and a `StringBuilder`. Guess all four lines before looking.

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

`bump` modifies only its local copy of `marks`, so `main` still prints `40`. `bumpSlot` and `grow` mutate the shared array and `StringBuilder` through the copied reference, so `main` sees `45` and `"Meera"`. Meanwhile, `retitle` reassigns only its local parameter to a new `StringBuilder("Rahul")`, leaving `main`'s `name` pointing at `"Meera"`.

### Try it yourself

What do `share(100, 4)` and `leftOver(100, 4)` return?

:::answer
`share(100, 4)` returns `25` and `leftOver(100, 4)` returns `0` because `100` divides evenly by `4`. Neither method prints anything on its own—the caller decides whether to store or print the returned value.
:::

## Common mistakes

- Writing two methods that differ only by return type: they have the same signature and fail to compile.
- Trying to store the result of a `void` method in a variable.
- Expecting `marks = marks + 5;` inside a method to update the caller's `int` variable.
- Expecting `name = new StringBuilder("Rahul");` inside a method to change the caller's variable.
- Packing two separate behaviours into one method with a boolean flag instead of using clean method overloading.
- Forgetting that `text = text.trim();` inside a method only reassigns the local copy of the `String` reference.

## Summary

- **Named block:** A method groups reusable code with a name, parameters, and a return type (`return` sends a value back).
- **`void`:** A `void` method performs an action (such as printing or mutating a shared object) and returns no value.
- **Overloading:** Same method name with different parameter lists; the compiler picks the match at compile time.
- **Primitive copy:** Reassigning a primitive parameter never changes the caller's variable.
- **Reference copy:** Mutating a passed array or `StringBuilder` is visible to the caller, whereas reassigning the parameter variable is not.

Next, you will learn **Classes and objects**, where you define blueprints with fields and instance methods instead of keeping everything `static`.

## Practice

1. Both `fee(40000)` and `fee(40000, 2000)` exist in `FeeDesk`. What does each call return, and how does Java choose between them?

:::answer
`fee(40000)` returns `40000` (matching `fee(int)`) and `fee(40000, 2000)` returns `42000` (matching `fee(int, int)`). The compiler picks the matching method at compile time based on the argument list.
:::

2. `int marks = 40;` and `bump(marks)` sets its parameter to `marks + 5`. What does the caller print for `marks`, and how do you fix it if you want `45`?

:::answer
The caller prints `40`, because `bump` only modifies its local copy of `marks`. To update `marks` in the caller, have `bump` return `marks + 5` and assign it back in `main` (`marks = bump(marks);`).
:::

## Interview Q&A

:::qa
What is in a method signature, and why isn't the return type part of overloading?
---
A method's signature is its name plus its parameter types in order. Overloading requires different parameter lists so the compiler can distinguish calls from their arguments; two methods differing only by return type fail to compile because the call site looks identical.
:::

:::qa
Why does bump leave the caller's int at 40?
---
Java is strictly pass-by-value, so `bump` receives a copy of `40` in its own local parameter slot. Assigning `marks = marks + 5` updates only that local slot and leaves the caller's variable at `40`—to update the caller, return the new `int` and assign it back.
:::

:::qa
Why does append on a StringBuilder parameter show up in the caller if Java is pass-by-value?
---
Because the value being copied is the **object reference**, so both the caller and the method point to the same `StringBuilder` in memory. Calling `append()` mutates that shared object, whereas reassigning `name = new StringBuilder("Rahul")` only repoints the method's local copy.
:::

:::qa
What is the difference between overloading and overriding?
---
**Overloading** is having multiple methods with the same name and different parameter lists in the same class, resolved at compile time. **Overriding** is when a subclass redefines a parent method with the *exact same* signature, resolved at runtime based on the actual object.
:::

:::qa
When should a method return a value instead of printing?
---
Return a value whenever the caller needs to use, store, or combine the result (like `share` returning an `int`). Make a method `void` and print inside it only when printing itself is the method's sole job (like `announce`).
:::
