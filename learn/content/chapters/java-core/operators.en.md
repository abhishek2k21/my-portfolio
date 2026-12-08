---
title: Operators
slug: operators
section: java-core
description: An operator is a symbol that computes a new value from values you already have, such as a cart total or a remainder.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

Two samosas and one chai should not be added in your head at the counter if the program is standing there. You already know how to store 20 and 15. You do not yet have a symbol that multiplies and adds them into a new number. That symbol is an operator. Get the order of the symbols wrong and the bill is quietly wrong, which is worse than a crash. The crash you notice. The extra ten rupees you might not.

## Definition

An operator is a symbol that computes a new value from values you already have. The values sit in variables or are written as numbers. The operator does not rename those slots. It produces a result you can store or print.

Picture a calculator on the canteen counter. The samosa price stays 20. You press multiply and add. The display shows a new number. The price card on the wall did not change. `*` and `+` are those keys.

Tiny example: `int total = 20 * 2 + 15;` stores 55, because multiply happens before plus.

## How it works

### Arithmetic

`+`, `-`, `*`, and `/` are the arithmetic operators. On `int` values, `/` is whole-number division. `100 / 3` is 33, not 33.333. The fraction is dropped, not rounded. `%` is the remainder. `100 % 3` is 1, the rupee that does not split evenly. Use `/` and `%` together when you share a bill across people and need both the share and the leftover.

`*` and `/` and `%` happen before `+` and `-`. `20 * 2 + 15` is 55, not `20 * (2 + 15)`. Parentheses force a different order when you mean it. Do not rely on a long line without them if a reader could disagree.

### Comparison and logic, still just values

`==` asks whether two values are the same. `!=` asks whether they differ. `<`, `>`, `<=`, and `>=` compare order. Each of these produces a `boolean`, `true` or `false`, which you can store. They do not choose a path. Choosing a path is the conditionals chapter. `&&` is true only when both sides are true. `||` is true when at least one side is true. `!` flips a boolean.

`==` on `int` compares the numbers. Do not use `==` on `double` to decide that two money amounts are identical. Fractions surprise you. Keep money in whole paise as `int` or `long` until you have a decimal type from a library. `String` equality is not today's topic. A name compared with `==` is a later trap.

### What the operator does not do

An operator does not change a variable unless you assign the result back. `cups + 1` computes a new number and leaves `cups` alone. `cups = cups + 1` stores the new number. Where you'll see this in a real job: a discount line that uses `int` division drops paise, and the invoice total is short by a rupee that nobody typed.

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

`samosa * count` is 40. Adding `chai` makes 55. `samosa`, `chai`, and `count` still hold 20, 15, and 2. `total` is a new slot. If the chai should be multiplied too, you need parentheses or a second multiply. The operator will not guess the menu.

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

Each friend is assigned 33 because `int` division drops the fraction. One rupee remains. `33 * 3 + 1` is 100. If you expected `33.333`, the type is wrong for that wish. A `double` divide would keep a fraction, and it is a poor way to split rupees. Stay with `int` and the remainder.

### Try it yourself

What is `2 + 3 * 4`, and what changes if you write `(2 + 3) * 4`?

:::answer
`2 + 3 * 4` is 14, because `3 * 4` happens first. `(2 + 3) * 4` is 20, because the parentheses add first. The numbers did not change. The order of the operators did.
:::

## Common mistakes

- Expecting `100 / 3` to print a fraction. On `int`, the result is 33.
- Writing `cups + 1` and thinking `cups` grew. You must assign the result if you want the slot to change.
- Using `=` where you meant to compare. `=` stores. `==` compares.
- Comparing money with `double` and `==`. Keep currency in whole minor units as integers until you have a reason not to.

## Summary

- **New value.** An operator computes a result from values you already have. It does not rename the old slots.
- **Arithmetic.** `+ - * /` do the usual work, and `*` `/` `%` happen before `+` `-`.
- **int divide.** `int` division drops the fraction. `%` is the remainder.
- **Booleans.** Comparisons and `&&` `||` `!` produce true or false. They do not branch yet.
- **Assign back.** `cups = cups + 1` stores the new number. `cups + 1` alone does not.

Next you read a name or a number from the keyboard into one of these slots. The operators stay. The value will come from a person, not only from the file.

## Practice

1. Three friends split 200 rupees with `int` math. What does each person get, and what is left over?

:::answer
`200 / 3` is 66. `200 % 3` is 2. Each person is assigned 66 rupees, and 2 rupees remain. The fraction is not rounded to 67. If you need the leftover to be visible, print the remainder. Do not switch to `double` just to hide it.
:::

2. You wrote `int bill = price * count + tax` and the tax was also supposed to apply per item. Why is the bill short?

:::answer
`*` happens before `+`, so tax is added once, not once per item. Write `price * count + tax * count`, or ` (price + tax) * count` if both amounts are per item. Parentheses or a second multiply make the menu match the operator.
:::

## Interview Q&A

:::qa
What does integer division do with a fraction?
---
It drops the fraction. `100 / 3` in `int` math is 33, not 33.333 and not 34. The remainder is available with `%`, so `100 % 3` is 1. If you need the fraction, do not pretend `int` will keep it. Choose a type that can represent it, and be careful with money.
:::

:::qa
Why is 20 * 2 + 15 equal to 55 and not 340?
---
`*` binds before `+`. The multiply runs first: 20 times 2 is 40, then 15 is added. Parentheses would change it. This is precedence, not a special canteen rule. The same order applies in every Java method.
:::

:::qa
What is the difference between = and ==?
---
`=` assigns a value into a variable. `==` compares two values and produces a boolean. Using `=` inside a test is a different program from the one you think you wrote. Comparison does not store. Assignment does not ask a question.
:::

:::qa
Does cups + 1 change cups?
---
No. The expression computes a new `int` and leaves `cups` as it was. `cups = cups + 1` computes that number and stores it back. If a log still shows the old count, you printed the expression's result or you forgot the assignment.
:::

:::qa
When is % the right operator?
---
Use `%` when you need what is left after whole-number division: the spare rupee, or whether a number is even (`n % 2 == 0`). It is not a percentage sign. `15 % 100` is 15, not fifteen percent.
:::
