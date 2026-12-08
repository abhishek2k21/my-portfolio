---
title: Operators
slug: operators
section: java-core
description: An operator is a symbol that computes a new value from values you already have, such as a cart total or a remainder.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

`int` division of 100 rupees by 3 pays 33 and drops the rest, so a bill is short and no exception is thrown. A discount line in an order service does the same when `*` runs before `+` and you did not ask for that. Interviewers expect integer division, `%`, the difference between `=` and `==`, compound assignment, and the ternary. The crash is easy. The quiet rupee is the bug.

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

| | && | & |
| --- | --- | --- |
| What it is | Logical and that can skip the right side | Logical and that always evaluates both sides |
| Syntax | `paid && photo` | `paid & photo` |
| When to use | Almost every boolean test | Bit masks, or a rare case where both sides must run |
| Performance or memory | Skips work, and skips a null call | Always pays for the right side |
| Common pitfall | Thinking both sides always run | A null on the right still throws |

Which one should I pick? Write `&&` for conditions. `&` on booleans is the one that does not short-circuit. On integers, `&` is a bit operation, a different meaning again.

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

`&&` does not touch `hits` when the left side is false. `&` does.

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

Both results are false. The difference is whether `hits` moved. That is why a null check belongs on the left of `&&`: the right side never runs when the left is false.

`+` on two strings joins them. It does not add character codes. You will use this when a program greets a name.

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

`+=` stores the result and, for a `byte`, casts that result back to `byte`. `byte cups = cups + 1` does not compile, because `cups + 1` is an `int`. `cups += 1` does compile. `%=` keeps the remainder in the same slot.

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

The ternary `? :` picks one of two values. It is an expression, not a branch that holds many lines. The conditionals chapter uses it next to `if`.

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

`>=` is the comparison from this chapter. The words `pass` and `fail` are text joined into a `String` slot. 30 is below 40, so the value after the colon is chosen.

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
