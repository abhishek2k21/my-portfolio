---
title: Variables and Types
slug: variables
section: java-core
description: A variable is a named slot that holds one value of a declared type. The type decides what may sit in that slot.
tags: [variables, types, int, string]
template: concept
---

## Why it matters

If you try to store a country's population in an `int`, the code won't even compile—and if a counter adds 1 past `Integer.MAX_VALUE`, it silently wraps around to a negative number without throwing any exception.

An order ID growing past two billion causes that exact overflow bug, and storing a fee in an integer type drops the fractional paise.

In interviews, you are expected to know the bit width and range of each primitive, why the signed range is `-2^(n-1)` to `2^(n-1)-1`, what the `L` and `f` suffixes do, and how narrowing casts truncate. (Boxed `Integer` equality comes later in Wrapper Classes.)

## Definition

A **variable** is a named slot in memory that holds one value of a declared type. You declare the type first, give it a name, and optionally assign a starting value with `=`.

The type strictly controls what can sit in that slot; reassigning it later replaces the value inside the same slot rather than creating a new one. Think of it like a labelled box: `roll` is the label, `int` is the shape that only accepts whole numbers, and you can swap `17` for `18`—but you cannot put `"Meera"` inside an `int` box.

Tiny example: `int roll = 17;` creates an `int` slot named `roll` holding `17`.

## How it works

### Declaration and initialisation

`int roll = 17;` declares and initialises a variable in one step, while `int roll;` declares the slot without a value yet. Java will not let you read or print a local variable that hasn't been assigned a value first.

Notice that `=` means **assignment**, not algebraic equality: `roll = 18;` puts `18` into the slot. Variable names start with a letter, `_`, or `$` (followed by letters, digits, `_`, or `$`), cannot be Java keywords, and are case-sensitive (`Roll` and `roll` are two different variables). Prefer clear names like `rollNumber` over `r`.

### Why the ranges look uneven

One bit holds `0` or `1`, so an 8-bit `byte` has `2^8 = 256` possible patterns. Signed integers use **two's complement**, where the highest bit represents the sign. Because `0` takes one of the non-negative patterns, 8 bits cover `-128` to `127` (`-2^(n-1)` through `2^(n-1)-1`)—one extra negative value and no `+128`.

The same rule scales to a 32-bit `int` (`-2,147,483,648` to `2,147,483,647`). Adding `1` past the maximum silently wraps around to the minimum with no exception—which is how counters turn negative in production.

| type | bits | range |
| --- | --- | --- |
| byte | 8 | -128 to 127 |
| short | 16 | -32768 to 32767 |
| int | 32 | -2147483648 to 2147483647 |
| long | 64 | -2^63 to 2^63-1 |
| char | 16 | 0 to 65535, unsigned |
| float | 32 | about ±3.4×10^38, not every integer |
| double | 64 | about ±1.8×10^308 |
| boolean | not fixed by the language | true or false |

`char` is unsigned because it stores a UTF-16 character code, not a negative count. `boolean` only represents `true` or `false`—its exact bit width is not fixed by the Java spec, so don't claim *"boolean is 1 bit"*.

An integer literal like `1400000000` defaults to `int`, so a larger number like `3000000000L` needs the `L` suffix (otherwise the compiler rejects it). Similarly, `1.5` defaults to `double`, so a `float` requires `1.5f`. Widening (e.g., `int` to `double`) happens automatically without a cast; narrowing (e.g., `86.9` to `int`) drops the decimal toward zero and requires an explicit cast so you don't lose data accidentally.

### int, long, double, and float

| | int | long | double | float |
| --- | --- | --- | --- | --- |
| What it is | 32-bit whole number | 64-bit whole number | 64-bit fractional | 32-bit fractional |
| Syntax | `int n = 17;` | `long n = 3000000000L;` | `double fee = 18.5;` | `float fee = 18.5f;` |
| When to use | Counts, indexes, marks | Ids and totals past two billion | A real fraction, such as an average | Almost never in this course |
| Performance or memory | The usual CPU width | Two words; still exact for integers | Not every integer is exact past 2^53 | Even fewer exact integers |
| Common pitfall | Overflow wraps with no error | Forgetting `L` on a huge literal | `==` on two money amounts | `float fee = 18.5;` does not compile |

Which one should I pick? `int` for ordinary counts. `long` when the number can pass about two billion. `double` when a fraction is real. Skip `float` unless a library demands it. Keep money in whole paise as `int` or `long`.

### Primitive and reference

A reference points at an object. `null` means there is no object. The table uses the word heap for the place that object lives. You will learn that layout in a later chapter.

| | primitive | reference (String and other objects) |
| --- | --- | --- |
| What it is | The value sits in the slot | The slot holds a reference to an object |
| Syntax | `int roll = 17;` | `String name = "Meera";` |
| When to use | Numbers, `boolean`, one `char` | Text, and later every object |
| Performance or memory | No object header | An object on the heap; can be `null` |
| Common pitfall | Expecting `null` in an `int` | Using `==` and comparing identity, not text |

Which one should I pick? A name is a `String`. A count is a primitive. Boxed `Integer` equality is a different question. You will meet it in the Wrapper Classes chapter.

### String is not a primitive

`String` holds text, in double quotes: `String name = "Meera";`. A `String` is an object type. The variable refers to that text.

It can later be given `null`, which means no text at all. A primitive `int` can never be `null`. You do not need `null` today. You do need to see that `"Meera"` and `'M'` are different.

Building and changing text is the strings chapter. Here you only store it and print it.

### When the type is the wrong box

Use `int` for counts you will add exactly. Use `double` when a fraction is real, such as a mark average. Do not put `10.5` in an `int`. The compiler rejects it rather than quietly dropping the fraction.

Use `long` when the number can exceed about two billion. Use `boolean` for a yes-or-no fact such as "fee paid." Use `String` for names.

Where you'll see this in a real job: an order id that outgrows `int` becomes a `long`, and a fee stored in the wrong type shows up as a one-rupee argument in production.

:::diagram
title: One named slot
caption: The slot is called roll, its type is int, and the value inside is 17. The type is the shape of the box, not a second value.
lane: roll | int | 17
:::

## Example

A volunteer wants Meera's card printed from stored facts, not from one glued sentence. Guess the output. Name, then roll, then marks.

```java StudentCard.java run
public class StudentCard {
    public static void main(String[] args) {
        // One named slot for each fact on the card
        String name = "Meera";
        int roll = 17;
        double marks = 86.5;
        System.out.println(name);
        System.out.println(roll);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
Meera
17
86.5
```

Each variable is created, filled, and printed. `marks` keeps the fraction because the type is `double`. If you set `roll = 18` before the print, the screen shows 18. The old 17 is gone. The slot is still one slot.

A second program stores a population, a paid flag, and a section letter. Guess the three lines.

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

The `L` keeps the population in a `long`. The word `true` prints as true. `'B'` prints as B. `"B"` would be a one-character `String`, a different type, even though it looks similar.

### Try it yourself

You wrote `int marks = 86.5;`. What does the compiler do, and which type fixes it?

:::answer
The compiler rejects the line. `86.5` has a fraction, and an `int` holds only whole numbers. If you need the fraction, write `double marks = 86.5;`. If you truly want a whole number, write `int marks = 86;` yourself. Do not expect Java to drop the `.5` quietly.
:::

Guess the wrap. The top `int` plus one, then a `byte` cast of 128.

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

`2147483647 + 1` is not an error. The bits wrap to the smallest `int`. `(byte) 128` cannot hold +128, so the same wrap gives -128.

Widening needs no cast. Narrowing drops the fraction and demands a cast.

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

`100` becomes `100.0` because every `int` in this range fits in a `double`. `86.9` becomes `86` because the cast throws the fraction toward zero. It does not round to 87.

A cast copies into a smaller slot and drops what does not fit. `(int) 86.5` is 86, not 87. That is truncate. It is not round. `'A'` as an `int` is 65, the code unit. `(byte) 200` cannot hold 200, so the bits wrap to -56.

```java CastMore.java run
public class CastMore {
    public static void main(String[] args) {
        // A cast toward a smaller type drops what does not fit
        System.out.println((int) 86.5);
        System.out.println((int) 'A');
        System.out.println((byte) 200);
    }
}
```

**Expected output**

```output
86
65
-56
```

A `final` slot is set once. A constant's name is `UPPER_SNAKE_CASE`, so a reader can see it is not a counter.

```java PassMark.java run
public class PassMark {
    public static void main(String[] args) {
        // final means this slot is set once
        final int PASS_MARK = 40;
        System.out.println(PASS_MARK);
    }
}
```

**Expected output**

```output
40
```

`PASS_MARK = 41` does not compile. The compiler stops the second assignment. The JVM does not. That is what `final` means.

## Common mistakes

- Reading `=` in your head as "is equal to." It stores a value. Comparison is a later operator.
- Forgetting `L` on a `long` literal that is bigger than `int`. The line fails before the program runs.
- Writing `'Meera'` for a name. Single quotes are one `char`. A name needs `"Meera"` and the type `String`.
- Reading a local variable before it has a value. Declare it, put a value in, then print.

## Summary

- **Slot.** A variable is a named place for one value, and the type says what may sit there.
- **Assign.** `=` puts a value in the slot and removes what was there before.
- **Whole numbers.** `int` is the ordinary whole number. `long` with `L` holds the big numbers.
- **Other facts.** `double` holds a fraction, `boolean` is true or false, and `char` is one character in single quotes.
- **Text.** A `String` in double quotes is an object type for text, not a primitive.

Next, operators will make a new value from the values in these slots, such as a cart total. The slots stay. The arithmetic is new.

## Practice

1. A city's population is `1400000000` and you stored it in an `int`. What breaks, and what do you write?

:::answer
That number does not fit in a 32-bit `int`. Write `long population = 1400000000L;`. The `L` makes the literal a `long`. Without it the compiler treats the digits as an `int` and rejects the overflow.
:::

2. You need a fee-paid fact and a section letter along with a name. Which types do you choose?

:::answer
`boolean paid` for the fee, `char section` for one letter such as `'B'`, and `String name` for the name. An `int` does not hold true or false. A `char` does not hold a whole name. Each fact gets its own box.
:::

## Interview Q&A

:::qa
What is a variable?
---
A variable is a named slot with a declared type that holds one value. You reach it by the name. The type says what can be stored. Assignment with `=` changes the value. It does not mean mathematical equality.
:::

:::qa
Why does int marks = 86.5 fail to compile?
---
`86.5` is a `double` literal because of the fraction. An `int` holds only whole numbers. Java refuses the assignment. It does not drop the `.5`. Store it in a `double`, or write 86 if you truly want a whole number.
:::

:::qa
When do you choose long, and when int?
---
Choose `long` when the value can pass the `int` limit, about two billion, such as a large count or a population. Put `L` on the literal. Keep `int` for ordinary counts, rolls, and loop indexes so the code stays on the usual width.
:::

:::qa
How is String different from a primitive?
---
Primitives such as `int`, `double`, `boolean`, and `char` hold the value directly and cannot be `null`. `String` is an object type for text, written in double quotes. The variable refers to that object. One character in single quotes is a `char`, not a `String`.
:::

:::qa
What are the rules for a legal variable name?
---
Start with a letter, `_`, or `$`. Then use letters, digits, `_`, or `$`. Do not start with a digit. Do not use a keyword such as `class` or `int`. `roll` and `Roll` are different. Prefer a readable name such as `rollNumber`.
:::
