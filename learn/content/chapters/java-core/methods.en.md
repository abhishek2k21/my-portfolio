---
title: Methods
slug: methods
section: java-core
description: A method is a named reusable block with parameters and an optional return value, and Java is strictly pass-by-value.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

Copy-pasting a fee or discount formula into three places guarantees drift—one copy gets updated and the other two silently bill the wrong amount. Extracting that logic into one **method** fixes it once for every caller.

Where you'll see this in a real job: pricing/validation helpers, clean overloaded APIs, and explaining Java's **pass-by-value** behavior in interviews.

## Definition

A **method** is a named, reusable block of code that accepts **parameters** and optionally returns a value via `return`.
- A `void` method performs an action and returns nothing.
- A method's **signature** is its name plus parameter types in order (excluding return type).

## How it works

### 1. Signature & Method Overloading

Two methods with the same name and **different parameter lists** (e.g., `fee(int)` and `fee(int, int)`) are **overloaded**—the compiler picks the right one at compile time. Differing only by return type fails to compile because the call site looks identical.

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | Same name, different parameter lists | Subclass replaces parent method with same signature |
| When resolved | Compile time | Runtime (via object type) |
| Common pitfall | Changing only return type fails to compile | Changing parameter types creates an overload instead |

### 2. Pass-by-Value (Primitives vs References)

Java is **always pass-by-value**—it always passes a copy:

| | Primitive (`int`) parameter | Reference (`int[]`, `StringBuilder`) parameter |
| --- | --- | --- |
| What is copied | The primitive value itself | A copy of the object reference |
| Mutating inside method | Leaves caller's variable unchanged | Mutates the shared object (`scores[0] += 5`) |
| Reassigning parameter | Leaves caller's variable unchanged | Only repoints local parameter (`name = new ...`) |

Which one should you pick? Return a new `int` or `String` when the caller needs an updated value; mutate a passed array or `StringBuilder` only when sharing that object is intentional.

## Example

First, split a bill with value-returning methods (`share`, `leftOver`) and a `void` printer (`announce`).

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

- `share` returns `66`, `leftOver` returns `2`, and `announce` prints without returning a value.

Next, overload `fee` for tuition-only vs tuition-plus-bus.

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

- Argument count selects `fee(int)` or `fee(int, int)` at compile time.

Finally, observe pass-by-value on an `int`, an array, and a `StringBuilder`.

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

- `bump` only changed its local `marks` copy; `bumpSlot` and `grow` mutated the shared objects; `retitle` only repointed its local reference.

### Try it yourself

What do `share(100, 4)` and `leftOver(100, 4)` return?

:::answer
`share(100, 4)` returns `25` and `leftOver(100, 4)` returns `0`. Neither prints on its own—the caller decides what to do with the returned value.
:::

## Common mistakes

- **Differing only by return type:** Fails to compile because the method signature is identical.
- **Assigning a `void` call:** `int x = announce(66);` fails to compile.
- **Expecting primitive mutation to escape:** `marks = marks + 5` inside a method never updates the caller's `int`.
- **Expecting parameter reassignment to escape:** `name = new StringBuilder(...)` leaves the caller's reference untouched.

## Summary

- A method packages reusable logic with a name, parameters, and a return type (or `void`).
- A method's signature is its name plus parameter types—return type is excluded.
- **Overloading** defines multiple methods with the same name and different parameter lists, resolved at compile time.
- Java is strictly **pass-by-value**: primitives copy the value, and objects copy the reference.
- Mutating a passed object (`arr[0]`, `sb.append`) affects the caller, whereas reassigning the parameter variable never does.

Next, you will learn **Classes and Objects** to bundle fields and instance methods into reusable blueprints.

## Practice

1. `int marks = 40;` and `bump(marks)` adds `5` to its parameter. What does `main` print for `marks`, and how do you return the updated value?

:::answer
`main` prints `40`, because `bump` only modified its local copy. Return `marks + 5` from `bump` and assign it in `main`: `marks = bump(marks);`.
:::

## Interview Q&A

:::qa
What makes up a method signature in Java?
---
The method name and its parameter types in order. The return type is not part of the signature, so two methods differing only by return type cannot be overloaded.
:::

:::qa
Is Java pass-by-value or pass-by-reference?
---
Strictly **pass-by-value**. For primitives, the value is copied; for objects, the **reference** is copied—so mutating the object's fields/elements is visible to the caller, while reassigning the parameter variable is not.
:::

:::qa
What is the difference between overloading and overriding?
---
Overloading uses the same name with different parameter lists in the same class (resolved at compile time). Overriding redefines an inherited method with the exact same signature in a subclass (resolved at runtime).
:::

:::qa
When should a method return a value vs be void?
---
Return a value whenever the caller needs to store, test, or combine the result. Use `void` when the method performs a side effect (printing or mutating an object) and produces no result.
:::
