---
title: Operators
slug: operators
section: java-core
description: Operators compute new values from existing ones—covering integer division, remainder, precedence, short-circuiting, and increments.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

Say you are splitting a 100-rupee bill across 3 people in Java using `int`. Dividing `100` by `3` gives `33`—no warning, no exception, Java just quietly drops the remainder. If that happens inside a billing or settlement job, your ledger ends up short by a rupee with zero clues in the logs. Forgetting parentheses around a discount formula causes the same kind of silent bug because `*` runs before `+`.

Once you understand how Java evaluates operators, you avoid those rounding traps and can write null-safe guard checks like `user != null && user.isActive()` with confidence.

## Definition

An **operator** takes existing variables or literals and computes a new value from them. Importantly, binary arithmetic operators do not change the original variables unless you assign the result back with `=` or a compound assignment operator (`+=`, `-=`, `*=`, `/=`, `%=`).

Java follows standard precedence rules where `*`, `/`, and `%` execute before `+` and `-`. Comparison operators (`==`, `!=`, `<`, `>=`) and logical operators (`&&`, `||`, `!`) always evaluate to a `boolean`.

## How it works

### Dividing whole numbers vs finding leftovers

In Java, dividing two `int` values always produces an `int`. If you want the leftover amount instead of the quotient, use `%` (modulo/remainder).

| | `/` (Division) | `%` (Remainder / Modulo) |
| --- | --- | --- |
| What it does | Whole-number quotient | Leftover after integer division |
| Example | `100 / 3` -> `33` | `100 % 3` -> `1` |
| When to use | Per-person share, page counts | Leftover rupee, even/odd (`n % 2 == 0`) |
| Common pitfall | Expecting `33.333` from two `int`s | Reading `%` as "percent" |

Here's the catch: if you actually need `33.333...`, at least one side of `/` has to be a `double` (for example, `100.0 / 3`). Otherwise Java truncates toward zero. For negative numbers, the sign of `%` follows the **dividend** (left operand): `-7 % 3` is `-1`, whereas `7 % -3` is `1`.

Division by zero also behaves very differently between integers and floating-point numbers:
- **Integer division or remainder by zero** (`10 / 0` or `10 % 0`) immediately throws an `ArithmeticException` at runtime.
- **Floating-point division by zero** follows IEEE 754 rules instead of throwing: `1.0 / 0.0` produces `Infinity` (`-1.0 / 0.0` produces `-Infinity`), and `0.0 / 0.0` produces `NaN` ("Not a Number").

### Assignment, compound operators, and comparison

A single `=` stores a value into a variable (`roll = 18;`), while `==` compares two primitive values (`roll == 18`) or checks whether two object references point to the same object. When updating a variable from its current value, Java provides five arithmetic **compound assignment operators**: `+=`, `-=`, `*=`, `/=`, and `%=`. For example, `balance += 20` adds `20`, `balance -= 10` subtracts `10`, `balance *= 2` doubles it, `balance /= 5` divides in place, and `balance %= 7` keeps the remainder. Unlike `x = x + 2.5;` (which fails to compile if `x` is an `int`), a compound assignment also includes an **implicit cast** back to the left-hand type—so `int x = 10; x += 2.5;` compiles and truncates `x` to `12`. Notice that writing a bare expression like `cups + 1;` on its own line does **not** "compute and discard"—in Java, `cups + 1;` is not a valid standalone statement and fails to compile (`error: not a statement`), unlike `cups++;` or `cups += 1;`.

One rule I always follow on backend projects: never use `==` on `double` when dealing with money. Floating-point numbers have tiny representation drift, so `0.1 + 0.2 == 0.3` can surprise you. Store currency in whole paise using `int` or `long` instead.

### Short-circuiting and increment order

You will see `&&` everywhere in production Java, and there is a good reason people prefer it over `&`. When the left side of `&&` is `false`, Java skips evaluating the right side completely. That is why `user != null && user.isActive()` is safe—if `user` is `null`, `user.isActive()` never runs and you don't get a `NullPointerException`. By contrast, `&` always evaluates both sides.

As for `i++` vs `++i`, `i++` (post-increment) hands back the old value and then adds `1`, whereas `++i` (pre-increment) adds `1` first and hands back the new value. In practice, avoid mixing them into complex expressions—put increments on their own line so nobody reading your code has to trace them mentally.

## Example

First, let's see how `/` and `%` split `100` rupees across `3` people.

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

Each person gets `33` and `1` rupee is left over (`33 * 3 + 1 = 100`).

Next, compare `a++` (returns the old value) with `++c` (returns the new value).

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

Notice how `b` gets `5` before `a` becomes `6`, while `d` gets `6` after `c` is incremented.

Finally, verify `&&` short-circuiting against `&` eager evaluation.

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

`&&` skipped `++hits`, so `hits` stayed `0`; `&` evaluated the right side anyway and bumped `hits` to `1`.

Next, chain all five compound assignments (`+=`, `-=`, `*=`, `/=`, `%=`) and compare floating-point division by zero against caught integer division by zero.

```java CompoundAndZero.java run
public class CompoundAndZero {
    public static void main(String[] args) {
        // Compound assignments update the variable in place
        int balance = 100;
        balance += 20;
        balance -= 10;
        balance *= 2;
        balance /= 5;
        balance %= 7;
        System.out.println(balance);

        // Compound assignment includes an implicit cast to the left-hand type
        int whole = 10;
        whole += 2.5;
        System.out.println(whole);

        // Floating-point vs integer division by zero
        System.out.println(1.0 / 0.0);
        System.out.println(0.0 / 0.0);
        System.out.println(-7 % 3);
        int zero = 0;
        try {
            System.out.println(10 / zero);
        } catch (ArithmeticException e) {
            System.out.println("int / 0 caught");
        }
    }
}
```

**Expected output**

```output
2
12
Infinity
NaN
-1
int / 0 caught
```

`balance` moves through `120 -> 110 -> 220 -> 44 -> 2`, and `whole += 2.5` implicitly casts `12.5` to `int`, printing `12`. Then `1.0 / 0.0` prints `Infinity`, `0.0 / 0.0` prints `NaN`, `-7 % 3` prints `-1` (sign follows the dividend `-7`), and `10 / zero` throws `ArithmeticException`, which `catch` handles cleanly (`try/catch` is covered in detail in chapter 27—for now just recognize that it catches the runtime error).

### Try it yourself

What is `2 + 3 * 4`, and what is `(2 + 3) * 4`?

:::answer
`2 + 3 * 4` is `14` because `*` runs before `+`. Adding parentheses in `(2 + 3) * 4` forces addition first, giving `20`.
:::

## Common mistakes

- Expecting decimals from `int / int`—`100 / 3` truncates to `33`; cast one operand to `double` if you need a fraction.
- Writing `cups + 1;` as a standalone statement—unlike `cups++;`, a bare binary expression does not compile (`error: not a statement`); update the variable with `cups += 1;` or `cups = cups + 1;`.
- Mixing up `=` and `==`—`=` assigns, `==` compares primitives (and checks reference identity on objects).
- Comparing `double` money values with `==`. Floating-point rounding drift causes subtle mismatches, so keep money in whole paise as `int` or `long`.

## Summary

- Binary operators compute new values without mutating operands unless assigned back with `=` or compound assignments (`+=`, `-=`, `*=`, `/=`, `%=`).
- `*`, `/`, and `%` execute before `+` and `-`; use parentheses when clarity or custom order matters.
- Integer division (`/`) truncates toward zero and `%` returns the remainder (sign follows the dividend, so `-7 % 3 == -1`); `int / 0` throws `ArithmeticException`, while `1.0 / 0.0` yields `Infinity` and `0.0 / 0.0` yields `NaN`.
- `&&` and `||` short-circuit when the left operand decides the result, protecting null checks.
- `i++` returns the old value before incrementing; `++i` increments before returning.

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
What happens if you write cups + 1; on its own line?
---
It fails to compile with `error: not a statement` (unlike `cups++;`). Even when `cups + 1` sits inside a valid call like `System.out.println(cups + 1)`, `cups` itself stays unchanged unless you assign back via `cups = cups + 1;` or a compound assignment like `cups += 1;`.
:::

### Say this in the interview:

- "Integer division `7 / 2` truncates toward zero to `3`, and dividing an `int` by `0` throws `ArithmeticException`."
- "Short-circuit `&&` and `||` skip evaluating the right-hand side as soon as the left-hand side decides the result."
- "Compound assignments like `+=`, `-=`, `*=`, `/=`, and `%=` update a variable in place with an implicit cast to the left-hand type."
