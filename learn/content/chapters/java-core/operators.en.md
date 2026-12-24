---
title: Operators
slug: operators
section: java-core
description: An operator is a symbol that makes a new value from values you already have, such as a cart total or a remainder.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

Dividing `100` by `3` with `int` gives `33` and silently drops the remainder—meaning your bill is short by a rupee without any exception being thrown.

The same subtle bug happens in a discount calculation when `*` runs before `+` and you forgot parentheses to enforce your intended order.

In interviews, you are expected to explain integer division, `%` (remainder), the difference between `=` and `==`, short-circuiting (`&&` vs `&`), and `i++` vs `++i`. A crash is easy to spot; a silent wrong rupee in production is the real bug.

## Definition

An **operator** is a symbol that computes a new value from existing values (stored in variables or written directly as literals). Most operators don't modify the original variable—they produce a new result that you can store or print.

The original value stays unchanged until you explicitly assign the result back into that slot.

Tiny example: `int total = 20 * 2 + 15;` stores `55`, because `*` runs before `+`.

## How it works

### Arithmetic

`+`, `-`, `*`, and `/` are the basic arithmetic operators. When both operands are `int`, `/` performs **whole-number division**: `100 / 3` evaluates to `33`, not `33.333`—the fractional part is dropped, not rounded.

`%` is the **remainder (modulo)** operator: `100 % 3` evaluates to `1`, the rupee left over that doesn't split evenly. Using `/` and `%` together lets you compute both the equal share and the leftover amount.

`*`, `/`, and `%` have higher precedence than `+` and `-`, so `20 * 2 + 15` is `55`, not `20 * (2 + 15)`. Always add parentheses when you want a different order or when a long expression could be misread by a teammate.

### Comparison and logic, still just values

`==` checks if two primitive values are equal, `!=` checks if they differ, and `<`, `>`, `<=`, `>=` compare ordering. Every comparison produces a `boolean` (`true` or `false`) that you can store or use later in a conditional.

`&&` (logical AND) is `true` only when **both** sides are `true`, `||` (logical OR) is `true` when **at least one** side is `true`, and `!` flips a `boolean`.

Use `==` on `int` to compare numbers, but **never** use `==` on `double` for money—binary floating-point fractions can surprise you. Store money in whole paise using `int` or `long` until you use a dedicated decimal type. (`String` equality with `==` is a separate trap covered in the Strings chapter.)

### What the operator does not do

An arithmetic operator never mutates a variable on its own unless you assign the result back: `cups + 1` computes a new value and leaves `cups` unchanged, whereas `cups = cups + 1` updates `cups`.

Where you'll see this in a real job: a discount calculation using `int` division silently drops paise, leaving an invoice total short by a rupee that nobody typed.

### = and ==

| | = | == |
| --- | --- | --- |
| What it is | Stores a value in a slot | Asks if two primitive values are the same |
| Syntax | `roll = 18;` | `roll == 18` |
| When to use | After you compute a new number | Inside a later `if`, or stored as a boolean |
| Performance or memory | A write to the slot | A compare; no new object for an `int` |
| Common pitfall | Using it where you meant to ask a question | Using it on `double` money or on `Integer` |

Which one should I pick? Store with `=`. Compare two `int` values with `==`. Object equality, including boxed `Integer`, waits for a later chapter.

### / and %

| | / | % |
| --- | --- | --- |
| What it is | How many whole times the divisor fits | What is left after that |
| Syntax | `100 / 3` is 33 | `100 % 3` is 1 |
| When to use | A share, a page size, an average of ints | The spare rupee, or even versus odd |
| Performance or memory | One integer instruction | One remainder; not a percent |
| Common pitfall | Expecting 33.333 from two ints | Reading `%` as "percent" |

Which one should I pick? Print both when you split a bill. `/` alone hides the leftover. The fraction is dropped because an `int` has no bits for it, not because Java rounds.

### && and &

`null` means there is no object. Objects are a later chapter. The table mentions `null` for this reason: if the right side runs and the object is missing, the program can stop.

| | && | & |
| --- | --- | --- |
| What it is | Logical and that can skip the right side | Logical and that always evaluates both sides |
| Syntax | `paid && photo` | `paid & photo` |
| When to use | Almost every boolean test | Bit masks, or a rare case where both sides must run |
| Performance or memory | Skips work, and skips a null call | Always pays for the right side |
| Common pitfall | Thinking both sides always run | A null on the right still throws |

Which one should I pick? Write `&&` for conditions. On booleans, `&` does not skip the right side. On integers, `&` is a bit operation, a different meaning. A bit mask means choosing some bits inside a number. That arithmetic is not this chapter.

### i++ and ++i

| | i++ | ++i |
| --- | --- | --- |
| What it is | Increment, then hand back the old value | Increment, then hand back the new value |
| Syntax | `int b = a++;` | `int d = ++c;` |
| When to use | A count you will read after the statement | When the expression itself needs the new number |
| Performance or memory | Same increment | Same increment |
| Common pitfall | Using the result and expecting the new value | Hiding the increment inside a larger expression |

Which one should I pick? Prefer `i = i + 1` or `i++` on its own line until the old-versus-new result is the point. In a `for` header, `i++` and `++i` behave the same because the value is discarded.

## Example

The cart is two samosas at 20 and one chai at 15. Guess the total before you read the output.

```java CartTotal.java run
public class CartTotal {
    public static void main(String[] args) {
        // * happens before +
        int samosa = 20;
        int chai = 15;
        int count = 2;
        int total = samosa * count + chai;
        System.out.println(total);
    }
}
```

**Expected output**

```output
55
```

`samosa * count` is 40. Adding `chai` makes 55. `samosa`, `chai`, and `count` are still 20, 15, and 2. `total` is a new slot. If the chai should be multiplied by the count too, you need parentheses or a second multiply. The operator will not guess what you meant.

One hundred rupees across three friends. Guess both lines: the share, then the leftover.

```java SplitBill.java run
public class SplitBill {
    public static void main(String[] args) {
        // int division drops the fraction; % keeps the remainder
        int rupees = 100;
        int people = 3;
        System.out.println(rupees / people);
        System.out.println(rupees % people);
    }
}
```

**Expected output**

```output
33
1
```

Each friend gets 33 because `int` division drops the fraction. One rupee is left. `33 * 3 + 1` is 100. If you wanted `33.333`, the type is wrong for that wish. A `double` divide would keep a fraction, and that is a bad way to split rupees. Stay with `int` and the remainder.

### Try it yourself

What is `2 + 3 * 4`, and what changes with `(2 + 3) * 4`?

:::answer
`2 + 3 * 4` is 14, because `3 * 4` happens first. `(2 + 3) * 4` is 20, because the parentheses add first. The numbers did not change. The order of the operators changed.
:::

Guess four lines. `a++` hands back 5, then `a` is 6. `++c` hands back 6.

```java IncrementDemo.java run
public class IncrementDemo {
    public static void main(String[] args) {
        // a++ returns the old value; ++c returns the new one
        int a = 5;
        int b = a++;
        int c = 5;
        int d = ++c;
        System.out.println(b);
        System.out.println(a);
        System.out.println(d);
        System.out.println(c);
    }
}
```

**Expected output**

```output
5
6
6
6
```

When the left side of `&&` is false, `hits` is not touched. `&` does touch it.

```java AndDemo.java run
public class AndDemo {
    public static void main(String[] args) {
        // && skips the right side; & does not
        int hits = 0;
        boolean lazy = false && (++hits > 0);
        System.out.println(lazy);
        System.out.println(hits);
        boolean eager = false & (++hits > 0);
        System.out.println(eager);
        System.out.println(hits);
    }
}
```

**Expected output**

```output
false
0
false
1
```

Both results are false. The difference is whether `hits` changed. That is why a check for "is there an object" sits on the left of `&&`. If the left side is false, the right side never runs.

`+` on two strings joins them. It does not add character codes. You will use this when you greet a name.

```java JoinName.java run
public class JoinName {
    public static void main(String[] args) {
        // + on text joins the pieces into one String
        String greet = "Hello, " + "Meera";
        System.out.println(greet);
    }
}
```

**Expected output**

```output
Hello, Meera
```

`+=` stores the result, and for a `byte` it casts that result back to `byte`. `byte cups = cups + 1` does not compile, because `cups + 1` is an `int`. `cups += 1` does compile. `%=` keeps the remainder in the same slot.

```java CompoundDemo.java run
public class CompoundDemo {
    public static void main(String[] args) {
        // += casts the sum back to byte; %= keeps the remainder
        byte cups = 1;
        cups += 1;
        int bill = 100;
        bill %= 3;
        System.out.println(cups);
        System.out.println(bill);
    }
}
```

**Expected output**

```output
2
1
```

The ternary `? :` picks one of two values. It is an expression, not a branch of many lines. The conditionals chapter will use it beside `if`.

```java TernaryDemo.java run
public class TernaryDemo {
    public static void main(String[] args) {
        // The test picks one of the two values
        int marks = 30;
        String result = marks >= 40 ? "pass" : "fail";
        System.out.println(result);
    }
}
```

**Expected output**

```output
fail
```

`>=` is the comparison from this chapter. `pass` and `fail` are text that go into a `String` slot. 30 is less than 40, so the value after the colon is chosen.

## Common mistakes

- Expecting a fraction from `100 / 3`. On `int` the result is 33.
- Writing `cups + 1` and thinking `cups` grew. Assign the result if you want the slot to change.
- Using `=` where you meant to compare. `=` stores. `==` compares.
- Comparing money with `double` and `==`. Keep currency in a whole small unit as an integer until you have a reason not to.

## Summary

- **New value.** An operator builds a result from old values. It does not rename the old slots.
- **Arithmetic.** `+ - * /` do the ordinary work, and `*` `/` `%` happen before `+` `-`.
- **int divide.** `int` division drops the fraction. `%` is the remainder.
- **Booleans.** Comparisons and `&&` `||` `!` make true or false. They do not branch yet.
- **Assign back.** `cups = cups + 1` stores the new number. `cups + 1` alone does not.

Next you will read a name or a number from the keyboard into these same slots. The operators stay. The value will come from a person, not from the file.

## Practice

1. Three friends split 200 rupees with `int` math. What does each person get, and what is left?

:::answer
`200 / 3` is 66. `200 % 3` is 2. Each person gets 66 rupees, and 2 rupees are left. The fraction does not round up to 67. Print the remainder if you need to show what is left. Do not switch to `double` to hide it.
:::

2. You wrote `int bill = price * count + tax` and the tax was supposed to apply to each item. Why is the bill short?

:::answer
`*` happens before `+`, so the tax is added once, not once per item. Write `price * count + tax * count`, or `(price + tax) * count` if both amounts belong to each item. Parentheses or a second multiply make the arithmetic match what you meant.
:::

## Interview Q&A

:::qa
What does integer division do with the fraction?
---
It drops the fraction. In `int` math, `100 / 3` is 33, not 33.333 and not 34. The remainder comes from `%`, so `100 % 3` is 1. If you need the fraction, do not expect an `int` to keep it. Choose a type that can keep it, and be careful with money.
:::

:::qa
Why is 20 * 2 + 15 equal to 55, not 340?
---
`*` binds before `+`. The multiply runs first: 20 times 2 is 40, then 15 is added. Parentheses would change it. This is precedence. It is not a special rule for one example. The same order applies in every Java method.
:::

:::qa
What is the difference between = and ==?
---
`=` stores a value in a variable. `==` compares two values and makes a boolean. `=` inside a test is not the program you think you wrote. A comparison does not store. An assignment does not ask a question.
:::

:::qa
Does cups + 1 change cups?
---
No. The expression makes a new `int` and leaves `cups` as it was. `cups = cups + 1` makes that number and stores it back. If the log still shows the old count, you printed the expression, or you forgot the assignment.
:::

:::qa
When is % the right operator?
---
`%` is right when you want what is left after a whole division: a spare rupee, or whether a number is even (`n % 2 == 0`). It is not the percent sign. `15 % 100` is 15, not fifteen percent.
:::
