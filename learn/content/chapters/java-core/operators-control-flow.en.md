---
title: Operators & Control Flow
slug: operators-control-flow
section: java-core
description: Arithmetic, integer division, if, switch, and loops.
tags: [operators, if, switch, loops]
---

## Why it matters

In the previous chapter you created a variable and stored a value in it. Now the program has to do work with that value. An operator is the sign that does the work: add, subtract, compare. Control flow is the path the program walks. A straight line is rarely enough. Sometimes the program should move ahead, sometimes it should stop, and sometimes it should repeat the same work.

This chapter answers three questions. How does an arithmetic operator change a number, and where does integer division drop the fraction? How do `if` and `switch` send the program down a branch? How do a `for` loop and a `while` loop repeat one job, without copy and paste?

The examples stay on a small bill, a gate, and a count. Each program is a complete file with a `main` method, so you can compile it with `javac` and run it. The output sits underneath. Trace the numbers yourself, then match them.

Backend code meets these lines every day. A discount calculation, an age check, and a retry count are all ideas from this chapter. Treat `5 / 2` as `2.5` and the money comes out wrong later. An operator is a small sign with a large effect.

## Definition

An operator combines values. + adds, == compares, && is true only when both sides are true. if chooses a branch. switch chooses a branch from a set of values. A loop repeats while a condition stays true. Integer division drops the fraction: 7 / 2 is 3, not 3.5.

## Example

Brute force copies the same if for every case and nests it until the path is hard to read. The better step names the condition and keeps one branch per decision. The optimal form for a small set of known values is switch, and the optimal form for a count is a for loop whose bound you can point at. Short-circuit && does not evaluate the right side when the left side is already false.

### 1. Arithmetic operators

The operators that work on numbers start here. On an `int`, their result stays an `int` as well, until you yourself build a `double`.

#### 1.1 Plus, minus, and multiply

`=` is still assignment. It puts a value into a name. `total = price * qty` means: multiply first, then put that result into `total`. `price` and `qty` stay where they are. A new variable is a new box.

#### 1.2 Integer division

`/` divides as well, and `int / int` is integer division. When both sides are `int`, the result is an `int` too. An `int` cannot store a fraction. The decimal part never arrives in the result.

When you want `2.5`, at least one side has to be a `double`.

```text
double exact = 5.0 / 2;
```

```text
int leftover = 17 % 5;
int evenCheck = 8 % 2;
```

```java Bill.java run
public class Bill {
    public static void main(String[] args) {
        // 3 items, 120 each, then 10 percent off using integer division
        int price = 120;
        int qty = 3;
        int total = price * qty;
        int discount = total / 10;
        int payable = total - discount;
        System.out.println(total);
        System.out.println(discount);
        System.out.println(payable);
    }
}
```

**Expected output**

```output
360
36
324
```

The trace is short. `price * qty` gives `360`. `total / 10` gives `36`. `total - discount` gives `324`. Three `println` calls give three lines. `price` and `qty` are still `120` and `3` at the end.

> Remember this: divide an `int` by an `int` and the fraction stays out of the result. `5 / 2` gives `2`.

### 2. Decisions

Arithmetic builds a new number. A decision sends the program to a different line. The condition has to be a `boolean`: `true` or `false`.

#### 2.1 if and else

```text
boolean weekend = day == 6 || day == 7;
boolean canEnter = age >= 18 && hasTicket;
boolean safe = count != 0 && total / count > 10;
```

`&` and `|` are different operators. On numbers they do bitwise work. In a condition, write `&&` and `||`. The single-sign form will confuse you here.

Keep braces after `if`, even when the inside is a single line. Without braces, only the next statement is tied to the `if`. The second line always runs. That bug looks small while you read and large when you run.

#### 2.2 A switch expression

```text
switch (day) {
    case 1:
        name = "Monday";
        break;
    default:
        name = "other";
}
```

The gate program checks the age first, then builds the name of the day. Both decisions live in one file. The first is an `if`. The second is a switch expression.

```java Gate.java run
public class Gate {
    public static void main(String[] args) {
        // 17 is under 18, so the else branch runs
        int age = 17;
        if (age >= 18) {
            System.out.println("allowed");
        } else {
            System.out.println("not allowed");
        }
        int day = 3;
        String name = switch (day) {
            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            default -> "other";
        };
        System.out.println(name);
    }
}
```

**Expected output**

```output
not allowed
Wednesday
```

Set `age` to `18` and run again. The first line becomes `allowed`. Set `day` to `9` and look. The second line becomes `other`. The two changes are separate. One decision leaves the other alone.

### 3. Loops

A loop repeats the same work while a condition is true. Skip the fifteen copied lines. Write one loop, and let the condition be the boss.

#### 3.1 for

`for` is clear when you know the start, the stop, and the step of each pass. There are three parts, separated by semicolons.

```text
for (int i = 1; i <= 5; i++) {
    sum += i;
}
```

The first part runs once: `i` starts at `1`. The second part is checked before every pass: `i <= 5`. The third part runs after the body: `i++`. Inside the body, `sum` adds that `i` into itself.

`i <= 5` and `i < 5` differ by one pass. Starting at `1`, `i < 5` runs only four times. Off-by-one errors begin right there. Read the condition out loud: "while i is less than or equal to five".

#### 3.2 while

`while` keeps only a condition. While the condition is true, the body runs. You write the step yourself, inside the body. Here `n` starts at three. While `n > 0`, `count` grows by one and `n` shrinks by one.

Forget `n--` inside the body and `n` stays `3` forever, and `3 > 0` stays true forever. The loop never stops. The program looks stuck. On every `while`, ask this question: which line moves the condition toward false?

```java LoopSum.java run
public class LoopSum {
    public static void main(String[] args) {
        // for adds 1 through 5; while counts down from 3
        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += i;
        }
        System.out.println(sum);
        int n = 3;
        int count = 0;
        while (n > 0) {
            count++;
            n--;
        }
        System.out.println(count);
    }
}
```

**Expected output**

```output
15
3
```
## Dry run

Bill prints 360. Walk the arithmetic in that file and match 360 to the expression, including any tip or tax the code adds. Gate prints not allowed when the condition fails, so the else branch ran. LoopSum prints 15, the total of the loop. Add the loop values on paper and stop when the condition becomes false.

## Common mistakes

- Using = where you meant ==. One equals assigns. Two equals compare.
- Writing 7 / 2 and expecting 3.5 from two ints.
- A loop bound that never changes, so the loop never ends.
- Forgetting a break in a classic switch, so the next case also runs.

## Summary

- **1. Arithmetic operators.** The operators that work on numbers start here.
- **2. Decisions.** A decision sends the program to a different line.
- **3. Loops.** A loop repeats the same work while a condition is true.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** `0 / 2` is `0`. `2 / 5` is also `0`, because `5` does not fit into two even once. `-5 / 2` is `-2`, toward zero, not `-3`. `5 / 0` throws `ArithmeticException`.

## Practice

1. Why does `5 / 2` give `2`? Why does it refuse to round up to `3`?

:::answer
**Answer:** `5 / 2` is `2` because both numbers are `int` values. The leftover `1` never enters the result, and Java does not round it up to `3`. 1. `5 / 2` asks how many whole times `2` fits into five.

```java OpsHalfAnswer.java run
public class OpsHalfAnswer {
    public static void main(String[] args) {
        // both operands are int, so the leftover 1 is dropped
        System.out.println(5 / 2);
        System.out.println(5.0 / 2);
    }
}
```

**Expected output**

```output
2
2.5
```
:::

2. Treat `365 / 10` as a discount. How many rupees are truncated, and why?

:::answer
**Answer:** `365 / 10` keeps a discount of `36` rupees. The extra half rupee inside `36.5` is cut off, because `int` division does not keep a fraction. 1. Ten percent means dividing the bill by `10`. For `365 / 10`, `10 * 36 = 360`. 2.

```java OpsBillAnswer.java run
public class OpsBillAnswer {
    public static void main(String[] args) {
        // 10 percent of 365 is 36.5, and int division keeps only 36
        int bill = 365;
        System.out.println(bill / 10);
        System.out.println(bill % 10);
    }
}
```

**Expected output**

```output
36
5
```
:::

3. What does `17 % 5` give? How does `%` help you catch an even number?

:::answer
**Answer:** `17 % 5` gives `2`. `%` returns the remainder, and a number is even when `% 2` gives `0`. 1. Look at the whole division first. `5 * 3 = 15`, and `17 - 15 = 2`. That `2` is the remainder. 2.

```java OpsModAnswer.java run
public class OpsModAnswer {
    public static void main(String[] args) {
        // 5*3 is 15, and 17-15 leaves 2; a remainder of 0 means even
        System.out.println(17 % 5);
        System.out.println(8 % 2);
        System.out.println(7 % 2);
    }
}
```

**Expected output**

```output
2
0
1
```
:::

## Interview Q&A

:::qa
Why does 5/2 give 2 in integer division?
---
Both sides are `int`, so the `/` operator gives an `int`. An `int` has no room for `2.5`. Two fits into five two whole times, and one is left over. That leftover part stays out of the result. Java also refuses to turn it into `3`.
:::

:::qa
What does the % operator do?
---
`%` gives the remainder, the part left after division. `17 % 5` is `2` because `5 * 3 = 15` and `17 - 15 = 2`. That is a second result. `/` gives the whole part, and `%` gives the leftover part. Together they tell the whole story. An even check stands on the same operator.
:::

:::qa
What does short-circuit mean for && and ||?
---
`&&` moves on only when the left side is true. A false left side means the right side never runs, because the result is false either way. `||` moves on only when the left side is false. A true left side means the result is already true, and the right side is unnecessary.
:::

:::qa
What is the difference between if and a switch expression?
---
`if` can take any `boolean` condition: a range, `&&`, `||`, or the result of a method. There are two branches, or more when you add `else if`. `switch` goes to the exact cases of one value. An arrow switch expression returns a value of its own, such as the name of a day.
:::

:::qa
When do you choose a for loop, and when a while loop?
---
`for` reads straight when the start, the stop, and the step are all known. An index from `1` to `5` belongs in the `for` header, where the range is visible. `while` reads straight when the reason to stop is one condition and the step lives in the body, such as shrinking `n` down to zero.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Operators](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html)
2. [Control flow](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html)
3. [The switch statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html)
4. [The for statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html)
5. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
6. [Equality](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html)
