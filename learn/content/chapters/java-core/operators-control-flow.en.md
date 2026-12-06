---
title: Operators & Control Flow
slug: operators-control-flow
section: java-core
description: Arithmetic, integer division, if, switch, and loops.
tags: [operators, if, switch, loops]
---

## Introduction

In the previous chapter you created a variable and stored a value in it. Now the program has to do work with that value. An operator is the sign that does the work: add, subtract, compare. Control flow is the path the program walks. A straight line is rarely enough. Sometimes the program should move ahead, sometimes it should stop, and sometimes it should repeat the same work.

This chapter answers three questions. How does an arithmetic operator change a number, and where does integer division drop the fraction? How do `if` and `switch` send the program down a branch? How do a `for` loop and a `while` loop repeat one job, without copy and paste?

The examples stay on a small bill, a gate, and a count. Each program is a complete file with a `main` method, so you can compile it with `javac` and run it. The output sits underneath. Trace the numbers yourself, then match them.

Backend code meets these lines every day. A discount calculation, an age check, and a retry count are all ideas from this chapter. Treat `5 / 2` as `2.5` and the money comes out wrong later. An operator is a small sign with a large effect.

## 1. Arithmetic operators

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: bill price aur quantity se total nikal hai, phir discount kaat hai.
en: Google Maps multiplies price and quantity into a total, then cut a discount. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Bill then discount
subtitle: Like Google Maps cutting a discount on an order
nodes: Price times qty | Total | Payable
captions: 120 x 3 | divide by 10 | minus discount
pill: ok | 324 payable
step: 1. Build the total | Three items multiply to 360 | focus: 0
step: 2. Drop the fraction | Integer division leaves the payable amount | focus: 1
step: 3. Payable | In "Bill then discount", Payable is the last stop, after Total. The note "minus discount" is what you check on this stop: Payable means minus discount at this moment. | focus: 2
:::

The operators that work on numbers start here. On an `int`, their result stays an `int` as well, until you yourself build a `double`.

### 1.1 Plus, minus, and multiply

:::steps
title: Plus, minus, and multiply
subtitle: Like a worked trace of Plus, minus, and multiply
nodes: + | - | * | String
captions: start | check | result | edge
pill: ok | trace
step: 1. + | Both sides should be numbers. | focus: 0
step: 2. - | When one side is a String, + joins text instead of adding numbers. | focus: 1
step: 3. * | That string form of belongs to the next chapter. | focus: 2
step: 4. String | For now keep an on both sides, so the operator does maths. | focus: 3
:::

`+` adds. `-` subtracts. `*` multiplies. Both sides should be numbers. When one side is a `String`, `+` joins text instead of adding numbers. That string form of `+` belongs to the next chapter. For now keep an `int` on both sides, so the operator does maths.

`=` is still assignment. It puts a value into a name. `total = price * qty` means: multiply first, then put that result into `total`. `price` and `qty` stay where they are. A new variable is a new box.

`*` and `/` run before `+` and `-`. `2 + 3 * 4` gives `14`, and the `20` you might expect from left to right is the wrong reading, because multiplication happens first. When you want the order to be obvious, add parentheses. `(2 + 3) * 4` gives `20`. On a bill, the habit of parentheses saves an expensive mistake.

There are also short operators that will show up in the loops later. `sum += i` means `sum = sum + i`. `i++` means `i = i + 1`. `n--` means `n = n - 1`. These are the same add and subtract, written in a shorter form. They are tools, and they follow the same rules as the long form.

### 1.2 Integer division

`/` divides as well, and `int / int` is integer division. When both sides are `int`, the result is an `int` too. An `int` cannot store a fraction. The decimal part never arrives in the result.

Look at `5 / 2` slowly. Two fits into five two whole times, because `2 * 2 = 4`. One is left over. That one cannot become part of an `int` result. Java does not round it up to `3`. The leftover part is dropped. The result is `2`. That drop is called truncation, toward zero. On a positive number it looks like "the whole number below". On a negative number it still moves toward zero: `-5 / 2` gives `-2`, and the more negative `-3` is the wrong reading. The bills in this chapter are positive. Keep this rule: the fraction falls away, and rounding stays out of it.

When you want `2.5`, at least one side has to be a `double`.

```text
double exact = 5.0 / 2;
```

`5.0` is a `double` literal. The division becomes a `double` division. The result is `2.5`. `(double) 5 / 2` does the same thing, because 5 becomes a `double` first and the division happens after that. `(double) (5 / 2)` puts the cast in the wrong place: `5 / 2` has already happened, the result is already `2`, and the cast only shows `2.0`. The place of the cast changes the meaning.

`%` is the remainder operator. It gives the part that is left after division. `17 % 5` gives `2`, because `5 * 3 = 15` and `17 - 15 = 2`. An even check stands on the same operator. When `n % 2` is `0`, the number is even. That check is outside the runnable programs here, so the snippet is plain text.

```text
int leftover = 17 % 5;
int evenCheck = 8 % 2;
```

In the discount program there are three items, each priced at `120`. The total is `360`. Ten percent means dividing the total by `10`. `360 / 10` is an exact `36`, so truncation is invisible on this bill. The rule is still the same rule. If the total were `365`, then `365 / 10` would give `36`, and `36.5` would be the value you do not get. Integer division would swallow one rupee. When you keep money in an `int`, accept that loss on purpose, or choose `double`. Do not quietly expect Java to save the paise after the point.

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

Swiggy builds an order total from price and quantity, then take ten percent off with integer division. The picture is the same three boxes: the product, the discount, and the payable amount. The company box is only that picture. It is a way to see the operators.

> Remember this: divide an `int` by an `int` and the fraction stays out of the result. `5 / 2` gives `2`.

## 2. Decisions

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: order age aur din ke hisaab se alag raasta chun hai.
en: Zomato chooses a different path from the customer's age and the day of the order. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Choose a path
subtitle: Like Zomato branching on age and the day
nodes: Age check | Day cases | Message
captions: if else | switch | printed line
pill: ok | path chosen
step: 1. If and else | Age 17 takes the not-allowed path | focus: 0
step: 2. Switch | Day 3 lands on the name Wednesday | focus: 1
step: 3. Message | In "Choose a path", Message is the last stop, after Day cases. The note "printed line" is what you check on this stop: Message means printed line at this moment. | focus: 2
:::

Arithmetic builds a new number. A decision sends the program to a different line. The condition has to be a `boolean`: `true` or `false`.

### 2.1 if and else

:::steps
title: if and else
subtitle: Like a worked trace of if and else
nodes: if | else | age | 17
captions: start | check | result | edge
pill: ok | trace
step: 1. if | When the condition is true, its block runs. | focus: 0
step: 2. else | When the condition is false, the block runs, if an is written. | focus: 1
step: 3. age | The two blocks do not run together. | focus: 2
step: 4. 17 | In the gate program, age is 17. | focus: 3
:::

`if` checks a condition. When the condition is true, its block runs. When the condition is false, the `else` block runs, if an `else` is written. The two blocks do not run together. In the gate program, `age` is `17`. `17 >= 18` is false, so `else` runs and `not allowed` is printed.

The comparison operators are `==`, `!=`, `<`, `>`, `<=`, and `>=`. `==` compares two values. `=` assigns. `if (age = 18)` fails to compile, because the result of assignment is an `int` and `if` needs a `boolean`. That error is a good error. It keeps you away from a wrong bill.

`&&` and `||` join two conditions. `&&` is true when both sides are true. `||` is true when at least one side is true. Both of them short-circuit. In `&&`, a false left side means the right side never runs. In `||`, a true left side means the right side never runs. That is why `count != 0 && total / count > 10` is safe: when count is zero, the division side never runs.

```text
boolean weekend = day == 6 || day == 7;
boolean canEnter = age >= 18 && hasTicket;
boolean safe = count != 0 && total / count > 10;
```

`&` and `|` are different operators. On numbers they do bitwise work. In a condition, write `&&` and `||`. The single-sign form will confuse you here.

Keep braces after `if`, even when the inside is a single line. Without braces, only the next statement is tied to the `if`. The second line always runs. That bug looks small while you read and large when you run.

### 2.2 A switch expression

`if` is a good fit when the condition is a range, such as an age under `18`. When one number has several exact cases, `switch` goes straight to those cases. Since Java 14, a switch expression can produce a value. The arrow `->` states the result of that case. You do not write `break`. An arrow case does not fall into the next case.

When `day` is `3`, `case 3` is chosen. `"Wednesday"` goes into `name`. `case 1` and `case 2` stay idle at that moment. An `int` has a huge number of possible values, so the expression needs `default`. `default` gives every remaining number the value `"other"`. Without `default` this switch fails to compile, because the compiler asks: what is the result for the cases you never wrote?

The older `switch` used a colon, and forgetting `break` let the next case run as well. That is fall-through. The arrow form refuses to let you make that mistake. When you read old code, look for `break`. When you write new code, use the arrow, as the file below does.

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

Swiggy checks an age before letting an order through, then pick a day name from a small set of exact cases. The `if` handles the range. The switch handles the exact day. Both paths print a message, and only one branch of each decision runs.

## 3. Loops

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: orders ki line pe loop chala kar sum ya bache hue orders ka count nikal hai.
en: Swiggy loops over orders to add a sum or count how many are still left. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Repeat across orders
subtitle: Like Swiggy looping over orders
nodes: First order | Later orders | Total
captions: add | keep going | stop
pill: ok | sum ready
step: 1. For a known range | Orders 1 through 5 add into the sum | focus: 0
step: 2. While some remain | The count grows until no orders are left | focus: 1
step: 3. Total | In "Repeat across orders", Total is the last stop, after Later orders. The note "stop" is what you check on this stop: Total means stop at this moment. | focus: 2
:::

A loop repeats the same work while a condition is true. Skip the fifteen copied lines. Write one loop, and let the condition be the boss.

### 3.1 for

:::steps
title: for
subtitle: Like a worked trace of for
nodes: for | i | 1 | i <= 5
captions: start | check | result | edge
pill: ok | trace
step: 1. for | for is clear when you know the start, the stop, and the step of each pass. | focus: 0
step: 2. i | There are three parts, separated by semicolons. | focus: 1
step: 3. 1 | The first part runs once: i starts at 1. | focus: 2
step: 4. i <= 5 | The second part is checked before every pass: i <= 5. | focus: 3
:::

`for` is clear when you know the start, the stop, and the step of each pass. There are three parts, separated by semicolons.

```text
for (int i = 1; i <= 5; i++) {
    sum += i;
}
```

The first part runs once: `i` starts at `1`. The second part is checked before every pass: `i <= 5`. The third part runs after the body: `i++`. Inside the body, `sum` adds that `i` into itself.

The trace looks like this. `i = 1`, sum is `1`. `i = 2`, sum is `3`. `i = 3`, sum is `6`. `i = 4`, sum is `10`. `i = 5`, sum is `15`. Then `i` becomes `6`, `6 <= 5` is false, and the loop stops. The print is `15`. `i` is invisible outside the loop, because it was declared inside the `for`. Its life ends with the loop.

`i <= 5` and `i < 5` differ by one pass. Starting at `1`, `i < 5` runs only four times. Off-by-one errors begin right there. Read the condition out loud: "while i is less than or equal to five".

When does `i` start at `0`? In arrays, in the next chapter. There the first index is `0`. In this sum the first number is `1`, so `i` starts at `1` as well. Match the start of the loop to the start of the data.

### 3.2 while

:::steps
title: while
subtitle: Like a worked trace of while
nodes: while | n | n > 0 | count
captions: start | check | result | edge
pill: ok | trace
step: 1. while | While the condition is true, the body runs. | focus: 0
step: 2. n | You write the step yourself, inside the body. | focus: 1
step: 3. n > 0 | While n > 0, count grows by one and n shrinks by one. | focus: 2
step: 4. count | Trace: n = 3, count is 1, and n is now 2. | focus: 3
:::

`while` keeps only a condition. While the condition is true, the body runs. You write the step yourself, inside the body. Here `n` starts at three. While `n > 0`, `count` grows by one and `n` shrinks by one.

Trace: `n = 3`, count is `1`, and `n` is now `2`. Then count is `2`, and `n` is now `1`. Then count is `3`, and `n` is now `0`. `0 > 0` is false, so the loop stops. The print is `3`. Three passes, because there are three steps from three down to zero.

Forget `n--` inside the body and `n` stays `3` forever, and `3 > 0` stays true forever. The loop never stops. The program looks stuck. On every `while`, ask this question: which line moves the condition toward false?

`while` also checks before it starts. If `n` is already `0`, the body never runs even once, and count stays `0`. `for` checks its condition first as well. Both can run "zero times". `do-while` runs the body first. It is absent from the programs in this chapter. Learn the name, so a later meeting with it is calm.

`for` and `while` can do the same work. `for` reads straight when the range of an index is known. `while` reads straight when the reason to stop is one condition, such as a countdown, or "while an item remains". Choose the name that matches that reason.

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

The first line belongs to `for`. The second line belongs to `while`. `sum` and `count` are separate boxes. After the loop ends, those boxes are still alive, because both were declared in `main`, and neither was declared in the loop header.

Swiggy walks a line of orders with `for` when the count is known, and count remaining orders with `while` until none are left. The loop stops because the condition becomes false. A missing update is how a delivery counter would spin forever.

## Summary

- **1. Arithmetic operators.** The operators that work on numbers start here.
- **2. Decisions.** A decision sends the program to a different line.
- **3. Loops.** A loop repeats the same work while a condition is true.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does `5 / 2` give `2`? Why does it refuse to round up to `3`?

:::answer
**Answer:** `5 / 2` is `2` because both numbers are `int` values. The leftover `1` never enters the result, and Java does not round it up to `3`.

1. `5 / 2` asks how many whole times `2` fits into five. `2 * 2 = 4`, so the answer is two times.
2. `5 - 4 = 1` is left over. Truncation means that leftover is dropped from an `int` result. Rounding would move toward a nearby whole number. This division does not round.
3. `3` would appear only if `2.5` were moved to the next whole number. `int` division never builds `2.5`. It produces `2` directly.
4. A fraction needs a `double` on at least one side, as in `5.0 / 2`. That result is `2.5`.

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

**Edges:** `0 / 2` is `0`. `2 / 5` is also `0`, because `5` does not fit into two even once. `-5 / 2` is `-2`, toward zero, not `-3`. `5 / 0` throws `ArithmeticException`.
:::

2. Treat `365 / 10` as a discount. How many rupees are truncated, and why?

:::answer
**Answer:** `365 / 10` keeps a discount of `36` rupees. The extra half rupee inside `36.5` is cut off, because `int` division does not keep a fraction.

1. Ten percent means dividing the bill by `10`. For `365 / 10`, `10 * 36 = 360`.
2. `365 - 360 = 5` remains. A remainder is the whole part left after division. Here the remainder is `5`.
3. That `5` is half of ten, so it is `0.5` rupee. An `int` result cannot store `0.5`, so the discount stays `36`, not `37`.
4. Java does not round that half rupee upward. Truncation cuts toward zero.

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

**Edges:** `360 / 10` is exactly `36`, with remainder `0`, so nothing is lost. `10 / 10` is a discount of `1`. `9 / 10` is a discount of `0`, so the whole fraction disappears. A bill of `0` gives a discount of `0`. Division by zero throws `ArithmeticException`.
:::

3. What does `17 % 5` give? How does `%` help you catch an even number?

:::answer
**Answer:** `17 % 5` gives `2`. `%` returns the remainder, and a number is even when `% 2` gives `0`.

1. Look at the whole division first. `5 * 3 = 15`, and `17 - 15 = 2`. That `2` is the remainder.
2. `%` returns the leftover number. `/` returns the whole count `3`. They answer different questions.
3. Even check: divide by `2`. Nothing left means even. `8 % 2` is `0`. `7 % 2` is `1`, so `7` is odd.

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

**Edges:** `0 % 5` is `0`. `5 % 5` is also `0`, because nothing is left. `4 % 5` is `4` when the dividend is smaller than the divisor. A zero on the right of `%` throws `ArithmeticException`. Two different multiples, such as `5 % 5` and `10 % 5`, can both leave remainder `0`.
:::

4. Why can you not put `age = 18` in the condition of an `if`? What does `==` do there?

:::answer
**Answer:** `if (age = 18)` does not compile, because `=` stores a number and `if` needs a `boolean`. `==` asks whether two numbers match, and it does not store a new value.

1. `age = 18` is an assignment. An assignment puts a new number into a box. The result of that expression is the `int` `18`.
2. The condition of an `if` accepts only `true` or `false`. A `boolean` is a yes-or-no value. An `int` does not fit there, so the compiler stops.
3. `age == 18` is a comparison. `age` is `17` now, so `17 == 18` is false. The box `age` stays `17`.
4. `age >= 18` is also false. The gate stays shut.

```java OpsAgeAnswer.java run
public class OpsAgeAnswer {
    public static void main(String[] args) {
        // == asks whether two numbers match; it does not store a new age
        int age = 17;
        System.out.println(age == 18);
        System.out.println(age >= 18);
    }
}
```

**Expected output**

```output
false
false
```

**Edges:** If `age` is already `18`, then `age == 18` is true, and the box still holds `18`. If `age` is `0`, both checks are false. `null` does not apply, because `age` is an `int`. Comparing one value with itself, `18 == 18`, is true.
:::

5. When does `&&` short-circuit and skip the right side? Give one example in your own words.

:::answer
**Answer:** `&&` skips the right side when the left side is already false. Both sides must be true, so a false left side makes the whole result false and the right side is not needed.

1. Short-circuit means the second part never runs once the result is already settled.
2. Example: `count` is `0` and `total` is `40`. The left check `count != 0` is false.
3. The right check `total / count > 10` would be `40 / 0`, which throws `ArithmeticException`. That line does not run.
4. The whole `&&` is false. The program prints and finishes.

```java OpsAndAnswer.java run
public class OpsAndAnswer {
    public static void main(String[] args) {
        // left side is false, so the division on the right never runs
        int count = 0;
        int total = 40;
        boolean safe = count != 0 && total / count > 10;
        System.out.println(safe);
    }
}
```

**Expected output**

```output
false
```

**Edges:** With `count` at `1` and `total` at `40`, the left side is true, the right side runs, `40 / 1 > 10` is true, and the whole result is true. With `count` at `1` and `total` at `5`, the right side runs and the result is false, because `5 > 10` is false. `count` cannot be `null`, because it is an `int`. If both sides would be false, only the left side runs.
:::

6. In a `for` that starts `i` at `1`, why do `i <= 5` and `i < 5` run a different number of passes?

:::answer
**Answer:** When `i` starts at `1`, `i <= 5` runs five passes and `i < 5` runs four. `<=` includes five, and `<` stops before five.

1. A `for` has three parts. The first, `i = 1`, runs once. The second, the condition, is checked before every pass. The third, `i++`, runs after the body.
2. Under `i <= 5` the values are `1, 2, 3, 4, 5`. That is five body runs. Then `i` becomes `6` and the condition is false.
3. Under `i < 5` the values are `1, 2, 3, 4`. `5 < 5` is false, so there is no fifth pass.
4. Off-by-one means one pass too few or one pass too many. That is the whole difference in the sign.

```java OpsForAnswer.java run
public class OpsForAnswer {
    public static void main(String[] args) {
        // i starts at 1; <= 5 includes 5, and < 5 stops before 5
        int closed = 0;
        for (int i = 1; i <= 5; i++) {
            closed = closed + 1;
        }
        int open = 0;
        for (int i = 1; i < 5; i++) {
            open = open + 1;
        }
        System.out.println(closed);
        System.out.println(open);
    }
}
```

**Expected output**

```output
5
4
```

**Time and space:** If the bound is `n`, each loop takes `O(n)` time and `O(1)` extra space, because only one counter changes. Here `n` is `5`.

**Edges:** If `i` starts at `1` and the condition is `i < 1`, the body runs zero times. `i <= 1` runs once. A negative start, such as `i = -1` with `i <= 5`, runs extra passes. `i` does not repeat, because `i++` produces a new number each time.
:::

7. Remove `n--` from inside `while (n > 0)`. Why does the loop refuse to stop?

:::answer
**Answer:** Remove `n--` and `n` stays `3`. `3 > 0` is always true, so the `while` never stops.

1. A `while` checks its condition before every pass. The body runs only while the condition is true.
2. `n--` means subtract one from `n`. That is the line that walks `n` toward `0`.
3. Without that line, `n` stays stuck at `3`. The condition `n > 0` keeps coming back true. An infinite loop is a loop that never reaches a false condition by itself.
4. In the program below, `peeks < 4` exists only so the demo can finish. A real `while (n > 0)` with no `n--` never reaches a later print. After four peeks, `n` is still `3`.

```java OpsStuckAnswer.java run
public class OpsStuckAnswer {
    public static void main(String[] args) {
        // n never changes, so n > 0 stays true; the peeks cap only lets this demo finish
        int n = 3;
        int peeks = 0;
        while (n > 0 && peeks < 4) {
            peeks = peeks + 1;
        }
        System.out.println(n);
        System.out.println(peeks);
    }
}
```

**Expected output**

```output
3
4
```

**Time and space:** A countdown that includes `n--` is `O(n)` time and `O(1)` space. Without `n--` the loop does not finish, so the time is not finite.

**Edges:** If `n` is already `0` and `n--` is present, the body runs zero times. If `n` is `1`, there is one pass, then `n` becomes `0` and the loop stops. If `n` is negative, `n > 0` is false from the start. The same `n` stays true on every check when the update is missing.
:::

## Assignment

Write `Canteen.java`. In `main`, keep two `int` values: `plates = 4` and `rate = 80`. The total is `plates * rate`. Take a five percent discount with integer division. Five percent means dividing the total by `20`, because `5/100` is the same ratio as `1/20`. Payable is total minus discount.

Then write an `if`. When payable is under `300`, print `small`. Otherwise print `regular`. Put braces on both branches.

After that, count the plates down to zero with a `while`. Start `count` at `0`. While plates are greater than `0`, increase count and decrease plates by one. Print count at the end.

On these numbers the output should have this shape. Your program should match it:

```text
320
16
304
regular
4
```

Rules:

- Keep the file name and the public class name as `Canteen`.
- Leave `double` out of the discount. You are learning integer division.
- The rule from `5 / 2` still applies here. `320 / 20` is exact, and you should still write the operator on purpose.
- The program should stop by itself. The `while` condition has to become false. Leave that update in the body.

Bonus: set `plates` to `5`, run again, and trace the discount on the new total yourself. The output will change. Write the trace in a notebook and match it with the compiler.

## Q&A

:::qa
Why does 5/2 give 2 in integer division?
---
Both sides are `int`, so the `/` operator gives an `int`. An `int` has no room for `2.5`. Two fits into five two whole times, and one is left over. That leftover part stays out of the result. Java also refuses to turn it into `3`. This is truncation toward zero, and it is a different operation from rounding.

When you want `2.5`, give one side a `double`, as in `5.0 / 2`. Put the cast before the division. Once the division has already happened, `2` is already built, and a later cast only shows `2.0`. When money is an `int`, choose this loss on purpose.
:::

:::qa
What does the % operator do?
---
`%` gives the remainder, the part left after division. `17 % 5` is `2` because `5 * 3 = 15` and `17 - 15 = 2`. That is a second result. `/` gives the whole part, and `%` gives the leftover part. Together they tell the whole story.

An even check stands on the same operator. When `n % 2` is `0`, `n` is even. When it is `1`, `n` is odd. In a loop, `i % 3 == 0` also picks every third item. On positive numbers this is straightforward. In Java the sign of a negative remainder follows the dividend. Practice on positive numbers first.
:::

:::qa
What does short-circuit mean for && and ||?
---
`&&` moves on only when the left side is true. A false left side means the right side never runs, because the result is false either way. `||` moves on only when the left side is false. A true left side means the result is already true, and the right side is unnecessary. That skip is what short-circuit means.

This is safety as well as speed. In `count != 0 && total / count > 10`, a zero count means the division never happens. The order of the condition matters for that reason. Write the check that blocks the danger first, then the arithmetic that would meet the danger.
:::

:::qa
What is the difference between if and a switch expression?
---
`if` can take any `boolean` condition: a range, `&&`, `||`, or the result of a method. There are two branches, or more when you add `else if`. `switch` goes to the exact cases of one value. An arrow switch expression returns a value of its own, such as the name of a day.

A switch expression on an `int` needs `default`, because you cannot write a case for every integer. The arrow form does not fall into the next case, so you leave `break` out. In the older colon form, a forgotten `break` is fall-through. When you write new code, keep the arrow.
:::

:::qa
When do you choose a for loop, and when a while loop?
---
`for` reads straight when the start, the stop, and the step are all known. An index from `1` to `5` belongs in the `for` header, where the range is visible. `while` reads straight when the reason to stop is one condition and the step lives in the body, such as shrinking `n` down to zero.

Both check the condition first. When the condition is false from the start, the body never runs even once. Forget the update in a `while` and the condition can stay true forever. Before you write the header, ask which line will end this loop.
:::

:::qa
What is the difference between = and ==?
---
`=` is the assignment operator. It puts the value on the right into the variable on the left. `==` is the comparison operator. It looks at two values and gives `true` or `false`. `if` needs that `boolean`, so the condition uses `==`.

`if (age = 18)` fails to compile because the result of assignment is a number. The compiler stops you. On a `String`, `==` asks a different question, the reference question. That question belongs to later chapters. On an `int`, `==` compares the numbers directly, and that is the form you will use now.
:::
