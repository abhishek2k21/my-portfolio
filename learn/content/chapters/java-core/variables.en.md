---
title: Variables and Types
slug: variables
section: java-core
description: A variable is a named memory slot with a declared type that controls what values it can store and how it behaves.
tags: [variables, types, int, string]
template: concept
---

## Why it matters

If an order ID counter is stored in an `int`, adding `1` past `2,147,483,647` silently wraps around to `-2,147,483,648` with no exception. Similarly, storing a fee in an integer drops paise, while `double` introduces floating-point rounding bugs.

Where you'll see this in a real job: choosing `long` for database IDs, `int`/`long` (in paise) for money, and knowing primitive bit widths, overflow, and casting for interviews.

## Definition

A **variable** is a named memory slot holding one value of a declared type.
- Declare the type and name first (`int roll = 17;`), or assign later before reading.
- `=` assigns a new value into the same slot; the compiler rejects values of the wrong type.

## How it works

### 1. Primitives, Ranges, and Overflow

Signed integers use **two's complement**, giving `n` bits a range of `-2^(n-1)` to `2^(n-1)-1` (because `0` takes one positive slot). Exceeding the max silently wraps around.

| Type | Bits | Range / Notes |
| --- | --- | --- |
| `byte` | 8 | `-128` to `127` |
| `short` | 16 | `-32,768` to `32,767` |
| `int` | 32 | `-2,147,483,648` to `2,147,483,647` |
| `long` | 64 | `-2^63` to `2^63 - 1` (use `L` suffix on large literals) |
| `char` | 16 | `0` to `65,535` (unsigned UTF-16 character, single quotes `'B'`) |
| `float` | 32 | ~`±3.4×10^38` (needs `f` suffix, e.g., `18.5f`) |
| `double` | 64 | ~`±1.8×10^308` (default for decimal literals) |
| `boolean` | JVM-dependent | `true` or `false` (size not fixed by spec) |

- **Literals:** Whole numbers default to `int` (`3000000000L` needs `L`); decimals default to `double` (`18.5f` needs `f`).
- **Casting:** Widening (`int` to `double`) is automatic; narrowing (`(int) 86.9`) truncates toward zero (`86`) and requires an explicit cast.
- **Constants:** `final int PASS_MARK = 40;` prevents reassignment at compile time.

### 2. Primitive vs Reference (`String`)

| | Primitive (`int`, `double`, `boolean`) | Reference (`String`, objects) |
| --- | --- | --- |
| What it stores | The actual value in the slot | A reference pointing to a heap object |
| Syntax | `int roll = 17;` | `String name = "Meera";` |
| Nullability | Never `null` | Can be `null` |
| Common pitfall | Overflow wraps silently | Using `==` instead of `.equals()` |

Which one should you pick? Use `int` for counts, `long` for IDs past 2 billion, `double` for non-money decimals, whole paise (`int`/`long`) for money, and `String` (double quotes) for text.

:::diagram
title: One named slot
caption: The slot is called roll, its type is int, and the value inside is 17. The type is the shape of the box, not a second value.
lane: roll | int | 17
:::

## Example

First, declare and print variables of different types (`long` with `L`, `boolean`, and `char`).

```java TypeDemo.java run
public class TypeDemo {
    public static void main(String[] args) {
        // long needs L; char uses single quotes
        long population = 1400000000L;
        boolean paid = true;
        char section = 'B';
        System.out.println(population);
        System.out.println(paid);
        System.out.println(section);
    }
}
```

**Expected output**

```output
1400000000
true
B
```

- `1400000000L` requires `L` when exceeding `int` range; `'B'` is a `char`, whereas `"B"` is a `String`.

Next, observe silent two's-complement overflow when adding `1` to `Integer.MAX_VALUE` or casting `128` to `byte`.

```java OverflowDemo.java run
public class OverflowDemo {
    public static void main(String[] args) {
        // Two's complement wraps past the top bit
        int top = Integer.MAX_VALUE;
        System.out.println(top);
        System.out.println(top + 1);
        byte low = (byte) 128;
        System.out.println(low);
    }
}
```

**Expected output**

```output
2147483647
-2147483648
-128
```

- `Integer.MAX_VALUE + 1` wraps to `-2147483648` with no runtime exception.

Finally, compare automatic widening (`int` to `double`) with explicit narrowing (`double` to `int`).

```java CastDemo.java run
public class CastDemo {
    public static void main(String[] args) {
        // Widening keeps the value; narrowing drops the fraction
        int rupees = 100;
        double widened = rupees;
        int narrowed = (int) 86.9;
        System.out.println(widened);
        System.out.println(narrowed);
    }
}
```

**Expected output**

```output
100.0
86
```

- `(int) 86.9` truncates toward zero to `86` rather than rounding to `87`.

### Try it yourself

You write `int marks = 86.5;`. What does `javac` do, and how do you fix it?

:::answer
`javac` rejects it with a compile error because `86.5` is a `double` and Java will not silently drop `.5`. Use `double marks = 86.5;` to keep the decimal, or `int marks = 86;` if you only want a whole number.
:::

## Common mistakes

- **Confusing `=` and `==`:** `=` assigns a value into a variable; `==` compares two values.
- **Forgetting `L` on large `long` literals:** `long id = 3000000000;` fails to compile without `L`.
- **Using single quotes for text:** `'Meera'` is invalid; use double quotes `"Meera"` for `String` and single quotes `'M'` only for a single `char`.
- **Reading an uninitialized local variable:** Local variables have no default value—assign before reading.

## Summary

- A variable is a named slot whose declared type restricts what values it can hold.
- `int` (32-bit) handles standard counts; `long` (64-bit, `L` suffix) handles IDs and totals past ~2.14 billion.
- Integer overflow wraps silently in two's complement without throwing an exception.
- Narrowing casts like `(int) 86.9` truncate toward zero; `final` locks a variable against reassignment.
- Primitives store values directly and cannot be `null`; `String` is an object reference type.

Next, you will use **operators** to compute totals, remainders, and boolean checks from variables.

## Practice

1. Someone writes `long id = 3000000000;` without `L`. Why does it fail to compile, and what is the fix?

:::answer
Without `L`, Java treats `3000000000` as an `int` literal, which exceeds `Integer.MAX_VALUE` (`2,147,483,647`). Append `L` (`3000000000L`) so the compiler treats it as a `long`.
:::

## Interview Q&A

:::qa
Why does int range go from -2,147,483,648 to 2,147,483,647?
---
A 32-bit signed `int` uses two's complement (`-2^31` to `2^31 - 1`). Because `0` occupies one of the non-negative patterns, there is one more negative value than positive.
:::

:::qa
What happens when an int overflows?
---
It wraps silently around to the minimum negative value (`Integer.MAX_VALUE + 1` becomes `Integer.MIN_VALUE`) without throwing an exception. Use `long` or `Math.addExact` when overflow must be caught.
:::

:::qa
How is String different from primitive types?
---
Primitives (`int`, `double`, `boolean`, `char`) store values directly and can never be `null`. `String` is a reference type pointing to an object in memory and can be `null`.
:::

:::qa
What is the difference between widening and narrowing casts?
---
Widening (e.g., `int` to `double`) happens automatically without data loss. Narrowing (e.g., `(int) 86.9`) requires an explicit cast and truncates the fractional part toward zero.
:::
