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

Suppose you want to print Meera's student card from stored variables rather than one hardcoded string. Guess the output before reading on: name, roll number, and marks.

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

Each variable is declared, assigned a value, and printed. `marks` keeps its decimal `.5` because its type is `double`. If you reassign `roll = 18;` before printing, `18` replaces `17` inside the same slot.

A second program stores a population, a paid flag, and a section letter. Guess the three lines of output.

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

The `L` suffix tells Java that `1400000000L` is a `long`, `paid` prints as `true`, and `'B'` prints as `B` (note that `"B"` in double quotes would be a one-character `String`, a completely different type).

### Try it yourself

Suppose you wrote `int marks = 86.5;`. What does the compiler do, and which type fixes it?

:::answer
The compiler rejects that line because `86.5` is a fractional `double` literal and `int` only holds whole numbers. Use `double marks = 86.5;` if you need the decimal, or write `int marks = 86;` if you want a whole number—Java will not silently drop `.5`.
:::

Next, guess what happens when you add `1` to `Integer.MAX_VALUE` and cast `128` to a `byte`.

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

`2147483647 + 1` does not throw an error—in two's complement, adding `1` wraps around to the minimum `int` (`-2147483648`). Similarly, a `byte` cannot hold `+128`, so `(byte) 128` wraps to `-128`.

Widening happens automatically without a cast, whereas narrowing drops the decimal part and requires an explicit cast.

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

`100` widens cleanly to `100.0`, while `(int) 86.9` becomes `86` because casting truncates toward zero instead of rounding up to `87`.

Casting to a smaller type keeps only what fits: `(int) 86.5` truncates to `86`, `(int) 'A'` gives `65` (the UTF-16 code unit for `'A'`), and `(byte) 200` wraps to `-56` because `200` exceeds `127`.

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

Finally, a `final` variable can only be assigned once. Constants are conventionally named in `UPPER_SNAKE_CASE` so readers immediately know they won't change.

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

Trying to reassign `PASS_MARK = 41;` fails to compile—the compiler enforces `final` before the program ever runs.

## Common mistakes

- Reading `=` as "is equal to": `=` assigns a value into a variable, while `==` is the comparison operator.
- Forgetting the `L` suffix on a `long` literal larger than `int`: the compiler rejects it before the program runs.
- Writing `'Meera'` in single quotes: single quotes are only for a single `char`, whereas text needs double quotes (`"Meera"`) and the `String` type.
- Reading a local variable before assigning it a value: always initialise a local variable before printing or using it.

## Summary

- **Slot:** A variable is a named memory slot whose declared type controls what values it can hold.
- **Assign:** `=` stores a value in the slot and replaces whatever was there before.
- **Whole numbers:** `int` is the default for ordinary whole numbers, and `long` (with an `L` suffix on large literals) handles values past two billion.
- **Other primitives:** `double` stores decimals, `boolean` stores `true` or `false`, and `char` stores one character in single quotes.
- **Text:** `String` (in double quotes) is an object reference type for text, not a primitive.

Next, you will use **operators** to compute new values from variables—like adding prices into a cart total.

## Practice

1. A city's population is `1400000000`, and someone writes `long population = 3000000000;` without `L`. What breaks, and how do you fix it?

:::answer
Without `L`, the compiler treats `3000000000` as an `int` literal, which overflows `Integer.MAX_VALUE` and fails to compile. Adding the `L` suffix (`long population = 3000000000L;`) tells Java it is a `long` literal.
:::

2. You need to store whether a fee is paid, a single-letter section, and a student's name. Which types do you choose?

:::answer
Use `boolean paid` for the fee status, `char section` for a single letter like `'B'`, and `String name` for the student's name. An `int` cannot hold `true`/`false`, and a `char` cannot hold a full name.
:::

## Interview Q&A

:::qa
What is a variable?
---
A variable is a named memory slot with a declared type that holds one value. You access it by name, the type restricts what can be stored there, and `=` updates the value inside that slot rather than testing equality.
:::

:::qa
Why does int marks = 86.5 fail to compile?
---
`86.5` is a `double` literal, and Java will not silently drop the `.5` to fit it into an `int`. Either declare `double marks = 86.5;` to keep the fraction, or explicitly cast/write `86` if you want a whole number.
:::

:::qa
When do you choose long instead of int?
---
Choose `long` when values can exceed `int`'s ~2.14 billion limit—such as large database IDs, timestamps, or populations—and append `L` to large integer literals. Keep `int` for ordinary counts, marks, and loop indexes.
:::

:::qa
How is String different from a primitive?
---
Primitives (`int`, `double`, `boolean`, `char`) store their value directly in the slot and can never be `null`. `String` is an object type for text written in double quotes, so the variable holds a reference to that object (and can be `null`), whereas a single character in single quotes is a `char`.
:::

:::qa
What are the rules for a legal variable name?
---
A variable name must start with a letter, `_`, or `$`, followed by letters, digits, `_`, or `$`. It cannot start with a digit or match a Java keyword (like `class` or `int`), and names are case-sensitive (`roll` and `Roll` are distinct).
:::
