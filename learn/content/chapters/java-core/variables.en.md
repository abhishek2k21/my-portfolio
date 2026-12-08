---
title: Variables and Types
slug: variables
section: java-core
description: A variable is a named slot that holds one value of a declared type. The type decides what may sit in the slot.
tags: [variables, types, int, string]
template: concept
---

## Why it matters

The attendance volunteer writes "Meera, roll 17, 86.5 marks" in the margin and then asks the program to say it back. If every fact lives only inside a quoted sentence, you cannot add two marks or check a fee later. You need a name for each fact. That name is a variable. A wrong type here becomes a wrong bill in the next chapter, so learn the slot before the arithmetic.

## Definition

A variable is a named slot that holds one value of a declared type. You choose the type, then the name, then you may put a value in with `=`. The type decides what is allowed in the slot. A later assignment replaces the value. It does not create a second slot.

Picture a labelled box in a hostel cupboard. The label is the name, `roll`. The shape of the box is the type, `int`, so only a whole number fits. The thing inside today is `17`. You can take 17 out and put 18 in. You cannot put the name "Meera" in the number box.

Tiny example: `int roll = 17;` creates a slot named `roll`, type `int`, holding 17.

## How it works

### Declaration and initialisation

`int roll = 17;` declares and initialises in one line. `int roll;` declares a slot and leaves it unset. Java will not let you print a local variable that has never been given a value. Initialise before you read. `=` is assignment, not the equals of algebra. `roll = 18;` means "put 18 in the slot."

Names start with a letter, `_`, or `$`. After that, letters, digits, `_`, and `$` are allowed. `roll2` is fine. `2roll` is not. Java keywords cannot be names. Prefer `rollNumber` over `r`. Capitals matter: `Roll` and `roll` are two slots.

### The primitives you will use first

`int` holds a 32-bit whole number, such as marks or a count of cups. `long` holds a bigger whole number and needs an `L` on the literal, as in `1400000000L`, because a bare number is an `int` and that population does not fit in an `int`. `double` holds a number with a fractional part, such as `86.5`. `boolean` holds `true` or `false`, not the words yes and no. `char` holds one character in single quotes, such as `'B'`. Double quotes are not a `char`.

`byte` and `short` exist for smaller whole numbers. You can ignore them until a library forces them. `float` is a smaller fractional type that needs an `F`. Money and marks in this course use `int` or `double` on purpose. Do not start with `float`.

### String is not a primitive

`String` holds text, in double quotes: `String name = "Meera";`. A `String` is an object type. The variable refers to that text. It can be given no text at all later, with `null`, which a primitive `int` can never be. You do not need `null` today. You do need to see that `"Meera"` and `'M'` are different. Building and changing text is the strings chapter. Here you only store it and print it.

### When the type is the wrong box

Use `int` for counts you will add exactly. Use `double` when a fraction is real, such as a mark average. Do not put `10.5` in an `int`. The compiler rejects it rather than quietly dropping the fraction. Use `long` when the number can exceed about two billion. Use `boolean` for a yes-or-no fact such as "fee paid." Use `String` for names. Where you'll see this in a real job: an order id that outgrows `int` becomes a `long`, and a fee stored in the wrong type shows up as a one-rupee argument in production.

:::diagram
title: One named slot
caption: The slot is called roll, its type is int, and the value inside is 17. The type is the shape of the box, not a second value.
lane: roll | int | 17
:::

## Example

The volunteer wants Meera's card reprinted from stored facts, not from one frozen sentence. Guess the output. Name, then roll, then marks.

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

Each variable is created, filled, and printed. `marks` keeps the fraction because its type is `double`. Change `roll = 18` before the print and the screen shows 18. The old 17 is gone. There is still one slot.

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

The `L` keeps the population in a `long`. `true` prints as the word true. `'B'` prints as B. `"B"` would have been a `String` of one character, which is a different type even though it looks similar.

### Try it yourself

You wrote `int marks = 86.5;`. What does the compiler do, and which type fixes it?

:::answer
The compiler rejects the line. `86.5` has a fraction, and `int` only holds whole numbers. Declare `double marks = 86.5;` if the fraction matters. If you truly want a whole number, write `int marks = 86;` yourself. Do not expect Java to drop the `.5` in silence.
:::

## Common mistakes

- Using `=` as "is equal to" in your head. It stores a value. Comparison is a later operator.
- Forgetting `L` on a `long` literal that is bigger than an `int`. The line fails before the program runs.
- Writing `'Meera'` for a name. Single quotes are one `char`. A name needs `"Meera"` and the type `String`.
- Reading a local variable before it has a value. Declare it, put a value in, then print.

## Summary

- **Slot.** A variable is a named place for one value, and the type limits what may sit there.
- **Assign.** `=` puts a value in the slot and replaces whatever was there.
- **Whole numbers.** `int` is the usual whole number. `long` with an `L` holds larger ones.
- **Other facts.** `double` keeps a fraction, `boolean` is true or false, and `char` is one character in single quotes.
- **Text.** `String` in double quotes is an object type for text, not a primitive.

Next, operators take the values in these slots and compute a new value, such as a cart total. The slots stay. The arithmetic is new.

## Practice

1. A city population is `1400000000` and you stored it in an `int`. What breaks, and what do you write instead?

:::answer
That number does not fit in a 32-bit `int`. Use `long population = 1400000000L;`. The `L` marks the literal as a `long`. Without it, the compiler treats the digits as an `int` and rejects the overflow.
:::

2. You need a fee-paid fact and a section letter on the same card as the name. Which types do you pick?

:::answer
`boolean paid` for the fee, `char section` for one letter such as `'B'`, and `String name` for the name. An `int` cannot hold true or false. A `char` cannot hold the whole name. Each fact gets the box that matches it.
:::

## Interview Q&A

:::qa
What is a variable?
---
A variable is a named slot with a declared type that holds one value. The name is how you refer to it. The type is what may be stored. Assignment with `=` replaces the value. It does not mean mathematical equality.
:::

:::qa
Why will int marks = 86.5 not compile?
---
`86.5` is a `double` literal because of the fraction. `int` stores only whole numbers. Java refuses the assignment instead of dropping `.5`. Store it in a `double`, or write a whole number if you truly mean 86.
:::

:::qa
When do you choose long instead of int?
---
Choose `long` when the value may exceed the `int` range, roughly past two billion, such as a large count or a population. Mark the literal with `L`. Stay with `int` for ordinary counts, rolls, and loop indexes so the code stays the usual width.
:::

:::qa
How is a String different from a primitive?
---
Primitives such as `int`, `double`, `boolean`, and `char` hold the value directly and cannot be `null`. `String` is an object type for text in double quotes. The variable refers to that object. A single character in single quotes is a `char`, not a `String`.
:::

:::qa
What are the rules for a legal variable name?
---
Start with a letter, `_`, or `$`. Then use letters, digits, `_`, or `$`. Do not start with a digit. Do not use a keyword such as `class` or `int`. `roll` and `Roll` are different. Prefer a readable name like `rollNumber`.
:::
