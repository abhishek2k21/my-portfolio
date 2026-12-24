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

Suppose a cart has two samosas at 20 rupees each and one chai at 15 rupees. Guess the total before looking at the output.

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

`samosa * count` evaluates to `40`, and adding `chai` gives `55`, while `samosa`, `chai`, and `count` stay unchanged at `20`, `15`, and `2`. If you wanted `count` to multiply both items, you would need parentheses—operators follow fixed precedence rules rather than guessing your intent.

Next, split one hundred rupees evenly across three friends. Guess both lines: each friend's share, and the leftover rupee.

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

Each friend gets `33` because `int` division drops the fractional part, and `1` rupee is left over (`33 * 3 + 1 = 100`). Using `double` division would give `33.333...`, which isn't a clean way to split physical rupees—keep money in whole integers and use `/` with `%`.

### Try it yourself

What is `2 + 3 * 4`, and how does `(2 + 3) * 4` change the result?

:::answer
`2 + 3 * 4` evaluates to `14` because `3 * 4` runs before `+`. Adding parentheses in `(2 + 3) * 4` forces the addition to run first, giving `20`.
:::

Now guess these four lines: `a++` returns `5` and then increments `a` to `6`, while `++c` increments `c` first and returns `6`.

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

When the left side of `&&` is `false`, Java skips the right side completely so `hits` stays `0`; with `&`, both sides always run and `hits` becomes `1`.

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

Both boolean results are `false`, and the only difference is whether `hits` was incremented. That short-circuiting behaviour is why null checks always sit on the left of `&&`—if the left side is `false`, the right side never executes.

When `+` is used on `String` values, it joins them into one `String` (concatenation), which is handy for building greetings.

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

Compound assignment operators like `+=` and `%=` compute and store back in one step. Notice that `byte cups = cups + 1;` fails to compile (because `cups + 1` widens to `int`), whereas `cups += 1;` compiles cleanly because `+=` includes an implicit cast back to `byte`.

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

Finally, the ternary operator `? :` picks one of two values in a single expression (we will compare it with `if/else` in the Conditionals chapter).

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

Because `30 >= 40` is `false`, the expression evaluates to `"fail"` (the value after the colon) and stores it in `result`.

## Common mistakes

- Expecting a decimal from `100 / 3`: dividing two `int` values always drops the remainder and produces `33`.
- Writing `cups + 1` and expecting `cups` to update: you must assign the result back (`cups = cups + 1` or `cups += 1`) to change the variable.
- Using `=` where you meant `==`: `=` assigns a value, while `==` compares two values.
- Comparing money with `double` and `==`: keep currency in whole paise as an `int` or `long` to avoid floating-point rounding surprises.

## Summary

- **New value:** An operator computes a new value from existing values without modifying the original variables unless you assign back.
- **Arithmetic:** `+`, `-`, `*`, and `/` handle standard math, with `*`, `/`, and `%` running before `+` and `-`.
- **Integer division:** Dividing two `int` values drops the fractional part, while `%` gives the remainder.
- **Booleans:** Comparisons (`==`, `<`, `>=`) and logical operators (`&&`, `||`, `!`) evaluate to `true` or `false`.
- **Assign back:** `cups = cups + 1` updates `cups`, whereas `cups + 1` alone does not.

Next, you will read names and numbers directly from the keyboard into variables using `Scanner`.

## Practice

1. Three friends split 200 rupees using `int` math. What does each person get, and how much is left?

:::answer
`200 / 3` is `66` and `200 % 3` is `2`, so each person gets 66 rupees with 2 rupees left over. Integer division never rounds up to 67, and printing `%` shows the leftover instead of hiding it in a `double`.
:::

2. You wrote `int bill = price * count + tax;` when the tax was meant to apply to each item. Why is the bill short?

:::answer
Because `*` has higher precedence than `+`, `tax` is added only once instead of once per item. Write `price * count + tax * count` or `(price + tax) * count` so the tax applies to every item.
:::

## Interview Q&A

:::qa
What does integer division do with the fractional part?
---
It truncates the fractional part toward zero—so `100 / 3` evaluates to `33`, not `33.333` or `34`. To get the leftover, use `%` (`100 % 3` is `1`), or cast to `double` if you genuinely need a decimal result.
:::

:::qa
Why is 20 * 2 + 15 equal to 55 instead of 340?
---
Because `*` has higher precedence than `+`, Java evaluates `20 * 2` (`40`) first and then adds `15`. Use parentheses `(2 + 15)` if you want addition to happen first.
:::

:::qa
What is the difference between = and ==?
---
`=` is the assignment operator that stores a value into a variable, while `==` is the equality operator that compares two primitive values and returns a `boolean`. Writing `=` inside an `if` condition fails to compile for `int` values.
:::

:::qa
Does cups + 1 change cups?
---
No. `cups + 1` computes a new `int` value and leaves `cups` unchanged; you need `cups = cups + 1` (or `cups += 1` / `cups++`) to store the updated value back into `cups`.
:::

:::qa
When is % the right operator?
---
Use `%` (modulo) whenever you need the remainder after whole-number division—such as leftover rupees when splitting a bill, wrap-around indexing, or checking if a number is even (`n % 2 == 0`). It is not a percentage operator (`15 % 100` is `15`).
:::
