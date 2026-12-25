---
title: Operators
slug: operators
section: java-core
description: Operators compute new values from existing ones—covering integer division, remainder, precedence, short-circuiting, and increments.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

Dividing `100` by `3` with `int` returns `33` and silently drops the remainder—leaving an invoice short without any error. Similarly, forgetting parentheses when `*` runs before `+` breaks discount calculations silently.

Where you'll see this in a real job: billing splits (`/` and `%`), null-safe guard conditions (`&&` short-circuiting), and avoiding silent rounding bugs on money.

## Definition

An **operator** computes a new value from existing variables or literals without mutating the original variables unless you assign the result back (`=`, `+=`).

- `*`, `/`, and `%` have higher precedence than `+` and `-`.
- Comparisons (`==`, `!=`, `<`, `>=`) and logical operators (`&&`, `||`, `!`) evaluate to `boolean`.

## How it works

### 1. Integer Division (`/`) vs Remainder (`%`)

| | `/` (Division) | `%` (Remainder / Modulo) |
| --- | --- | --- |
| What it does | Whole-number quotient | Leftover after integer division |
| Example | `100 / 3` -> `33` | `100 % 3` -> `1` |
| When to use | Per-person share, page counts | Leftover rupee, even/odd (`n % 2 == 0`) |
| Common pitfall | Expecting `33.333` from two `int`s | Reading `%` as "percent" |

### 2. Assignment (`=`) vs Equality (`==`)

- `=` stores a value into a variable (`roll = 18;`).
- `==` compares two primitive values (`roll == 18`). Never use `==` on `double` for money—keep currency in whole paise (`int` or `long`).

### 3. Short-Circuit (`&&` vs `&`) & Increments (`i++` vs `++i`)

- **`&&` vs `&`:** `&&` skips the right side when the left side is `false` (essential for `user != null && user.isActive()`). `&` always evaluates both sides.
- **`i++` vs `++i`:** `i++` (post-increment) returns the old value, then increments; `++i` (pre-increment) increments first, then returns the new value. Keep increments on their own line for clarity.

## Example

First, see how `*` runs before `+` and how `/` and `%` split `100` rupees across `3` people.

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

- Each person gets `33` and `1` rupee remains (`33 * 3 + 1 = 100`).

Next, compare `a++` (returns old value) with `++c` (returns new value).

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

- `b` receives `5` before `a` becomes `6`; `d` receives `6` after `c` becomes `6`.

Finally, verify `&&` short-circuiting vs `&` eager evaluation.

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

- `&&` skipped `++hits`, keeping `hits` at `0`; `&` ran the right side, incrementing `hits` to `1`.

### Try it yourself

What is `2 + 3 * 4`, and what is `(2 + 3) * 4`?

:::answer
`2 + 3 * 4` is `14` because `*` runs before `+`. Adding parentheses in `(2 + 3) * 4` forces addition first, giving `20`.
:::

## Common mistakes

- **Expecting decimals from `int / int`:** `100 / 3` truncates to `33`; cast one operand to `double` if you need a fraction.
- **Forgetting to assign back:** Writing `cups + 1;` leaves `cups` unchanged; use `cups += 1;` or `cups = cups + 1;`.
- **Using `=` instead of `==`:** `=` is assignment, `==` is primitive comparison.
- **Comparing `double` money with `==`:** Floating-point representation causes rounding drift—store money in whole paise as `int` or `long`.

## Summary

- Operators compute new values without changing original variables unless assigned back (`=`, `+=`).
- `*`, `/`, and `%` execute before `+` and `-`; use parentheses when clarity or custom order matters.
- Integer division (`/`) truncates toward zero, while `%` returns the remainder.
- `&&` and `||` short-circuit when the left operand decides the result, protecting null checks.
- `i++` returns the old value before incrementing; `++i` increments before returning.

Next, you will read live user input from the keyboard into variables using `Scanner`.

## Practice

1. Three friends split 200 rupees using `int` math. What does each person get (`200 / 3`), and how much is left (`200 % 3`)?

:::answer
Each person gets `66` rupees (`200 / 3`), with `2` rupees left over (`200 % 3`).
:::

## Interview Q&A

:::qa
What does integer division do with the fractional part?
---
It truncates toward zero—`100 / 3` evaluates to `33`, not `33.333` or `34`. Use `%` for the remainder, or cast to `double` when a decimal result is needed.
:::

:::qa
What is the difference between && and & on booleans?
---
`&&` short-circuits: if the left side is `false`, the right side is never evaluated. `&` always evaluates both sides (and on integers, `&` is a bitwise AND).
:::

:::qa
What is the difference between i++ and ++i?
---
`i++` (post-increment) evaluates to the current value of `i` and then increments `i`. `++i` (pre-increment) increments `i` first and evaluates to the new value.
:::

:::qa
Does cups + 1 change cups?
---
No. `cups + 1` computes a new value and discards it unless assigned back (`cups = cups + 1;` or `cups += 1;`).
:::
