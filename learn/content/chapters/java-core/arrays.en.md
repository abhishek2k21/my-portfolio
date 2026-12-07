---
title: Arrays
slug: arrays
section: java-core
description: Fixed-size arrays, indexes, for-each, and two-dimensional tables.
tags: [arrays, index, loops]
---

## Why it matters

Until now, one variable held one value. Put a week of step counts into seven separate variables and you end up with seven names, and the sum has to mention all seven. An array gives many slots under one name. Every slot has the same type. In an `int[]`, every slot is an `int`.

This chapter answers three questions. Why is an array's size fixed, and why does the index start at `0`? How do you read one slot with brackets, and how does a for-each loop walk the values without an index? Why is a two-dimensional table really an array of arrays, and why does a row's length come from that row?

The examples are one walking week and one small marks table. Both are complete files. The output sits below. Count the index on your fingers, then match it with the program. A wrong index crashes the program. That crash stays out of the main file. The rule is clear in the prose, so you can avoid it on purpose.

## Definition

An array is a fixed row of slots of one type. Index 0 is the first slot. The last legal index is length minus one. The length is fixed when the array is created. A two-dimensional array is an array of arrays: the outer length is the number of rows, and each row has its own length.

:::diagram
title: One name, five slots
caption: This int array has length 5. Bracket 0 reads the first value and bracket 4 reads the last. The length itself is not a slot.
lane: [0] 4 | [1] 7 | [2] 3 | [3] 8 | [4] 5
:::

## Example

Brute force keeps a separate variable for every value, so a seventh day needs a new name. The better and optimal store is the array: one name, an index, and a loop. Growing it means a new array and a copy. That copy is the cost of a fixed size. A list, later, hides the copy. Here the optimal lesson is the index and the length.

### 1. What an array is

An array is an object. The variable holds a reference to that object. Inside, the slots sit in a line, and their count is decided when the array is created.

#### 1.1 Fixed size

```text
int[] slots = new int[7];
```

The type stays one type. You cannot put a `String` into a slot of an `int[]`. The compiler will stop you. Mixed things need a different design, and that design is outside this chapter. A week of steps fits an `int[]`.

A list that can change its size comes later. For now, remember this: the length is tied to the object. A loop should run only up to that length. An index past the length is simply absent from the object.

. A new cart, plus a copy, is how an extra item would get a home. The picture is slots in a line, with the count decided at the start.

#### 1.2 The index starts at zero

> Remember this: when the length is `7`, the last valid index is `6`. `steps[7]` is no slot. That line crashes the program.

### 2. Reading and looping

Reading a slot uses brackets. Reading every slot uses a loop. They are two different tools. One day needs brackets. A whole week needs a loop.

#### 2.1 Bracket access

`length` cannot change. It is final. `steps.length = 8` will fail to compile. A new length means a new array.

#### 2.2 for-each

Write a for-each when you want every value and you do not want the index. Read the colon as "in". `for (int day : steps)` means: every value in `steps`, one by one, into `day`.

```text
for (int day : steps) {
    total += day;
}
```

```text
for (int i = 0; i < steps.length; i++) {
    steps[i] = steps[i] + 100;
}
```

for-each gives you no index. A rule such as "treat the third day differently" needs `i`, so write a classic `for`. When you only need the total, for-each is shorter and safer, because there is no place to write a bad index.

```java WeeklySteps.java run
public class WeeklySteps {
    public static void main(String[] args) {
        // seven days, index 0 is the first day
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        int total = 0;
        for (int day : steps) {
            total += day;
        }
        System.out.println(steps.length);
        System.out.println(steps[0]);
        System.out.println(total);
    }
}
```

**Expected output**

```output
7
3000
35800
```

. Brackets answer "what is in this slot". The loop answers "what is the whole cart worth". Use the tool that matches the question.

### 3. Two dimensions

A table makes people think of two indexes: a row and a column. In Java a 2D array is an array whose slots are themselves arrays. The outer array holds the rows. The inner array holds the numbers of that row.

#### 3.1 Rows and columns

```text
int[][] marks = {
    {70, 80},
    {90, 85}
};
```

#### 3.2 The length of a row

`marks.length` is a field of the outer array. `marks[0].length` is a field of the inner array. Both are `length`, both are fields, and neither is a method call. Leave the parentheses off. `marks[0]` is itself an `int[]`, so it has a `length` field of its own.

In this program the outer length is `2`, because there are two rows. The first row's length is `2`, because each row holds two numbers. `marks[1][0]` is the first subject of the second row, `90`.

```java MarksTable.java run
public class MarksTable {
    public static void main(String[] args) {
        // two students, two subjects each
        int[][] marks = {
            {70, 80},
            {90, 85}
        };
        System.out.println(marks.length);
        System.out.println(marks[0].length);
        System.out.println(marks[1][0]);
    }
}
```

**Expected output**

```output
2
2
90
```

. The two lengths answer two questions. A cell such as `marks[1][0]` is one number at the crossing of a row and a column.

## Dry run

WeeklySteps prints 7. That is one slot's value, or the length, depending on the print in the file. Open the array literal, count the slots from 0, and match 7 to the expression that is printed. MarksTable prints 2. That 2 is a cell or a row count. Write the row index and the column index before you say which number it is.

## Common mistakes

- Reading a[length]. The last legal index is length - 1.
- Assuming every row of a 2D array has the same length. Each row is its own array.
- Mixing up the value and the index. The index names the slot. The value sits inside it.
- Using for-each when you need the index. for-each gives the value only.

## Summary

- **1. What an array is.** The variable holds a reference to that object.
- **3. Two dimensions.** A table makes people think of two indexes: a row and a column.
- Read the trace again, including the empty input and the one-item case.
- **4. Edge.** Copying a length `0` array leaves only the new day, with nothing to copy. A length `1` array copies one number. Two equal steps, such as two days of `3000`, are both copied. Calling `.length` on a `null` array throws `NullPointerException`.
- **5. Edge.** Length `0` has no valid index, so `steps[0]` also crashes. Length `1` has only index `0`. Two slots may hold the same value, such as `3000` twice, and the indexes stay different. A negative index such as `-1` is also `ArrayIndexOutOfBoundsException`.

## Practice

1. Why can an array's size not change later? What do you have to do when a new day must be added?

:::answer
**Answer:** An array's length is fixed on the object, so a later slot cannot be opened. A new day needs a new array, with the old seven numbers copied across. 1. `steps` holds seven values: `3000, 5200, 4100, 8000, 2500, 6000, 7000`.

```java ArrGrowAnswer.java run
public class ArrGrowAnswer {
    public static void main(String[] args) {
        // the old array stays length 7; the eighth day lives in a new array
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        int[] next = new int[steps.length + 1];
        for (int i = 0; i < steps.length; i++) {
            next[i] = steps[i];
        }
        next[7] = 4500;
        System.out.println(steps.length);
        System.out.println(next.length);
        System.out.println(next[7]);
    }
}
```

**Expected output**

```output
7
8
4500
```
:::

2. `steps` has length `7`. Which indexes are valid, and what does `steps[7]` do?

:::answer
**Answer:** With length `7`, the valid indexes are `0, 1, 2, 3, 4, 5, 6`. `steps[7]` asks for an eighth slot that was never built, so the program stops with `ArrayIndexOutOfBoundsException`. 1. An index is an offset. An offset means how many slots away from the start.

```java ArrIndexAnswer.java run
public class ArrIndexAnswer {
    public static void main(String[] args) {
        // valid indexes run from 0 through length - 1, so 7 is past the end
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        System.out.println(steps.length);
        System.out.println(steps[0]);
        System.out.println(steps[6]);
    }
}
```

**Expected output**

```output
7
3000
7000
```
:::

3. Why is `steps.length` written without parentheses? Why does a `String` use `length()`?

:::answer
**Answer:** `steps.length` has no parentheses because `length` on an array is a field. On a `String`, `length()` is a method, so the parentheses are required. 1. A field is a number stored on the object, which you read directly. `steps.length` reads the day count `7`. 2.

```java ArrLenAnswer.java run
public class ArrLenAnswer {
    public static void main(String[] args) {
        // array length is a field; String length is a method call
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        String name = "Abhishek";
        System.out.println(steps.length);
        System.out.println(name.length());
    }
}
```

**Expected output**

```output
7
8
```
:::

## Interview Q&A

:::qa
Why is an array's length fixed?
---
An array is an object whose memory arrives as one block. The size of that block is decided when the array is created. `length` is written on that object, and it stays as it was written. A new slot means a new array, plus a copy of the old values.
:::

:::qa
Why does the index start at 0?
---
An index is an offset. Zero steps from the start is the first slot, so the first index is `0`. The second slot is one step away, at index `1`. The last slot is `length - 1` steps away. Seven days means indexes from `0` through `6`.
:::

:::qa
Why does steps[7] crash when the length is 7?
---
A length of `7` means seven slots, with indexes from `0` through `6`. `7` asks for an eighth slot. That slot is absent from the object. Java checks the index and throws `ArrayIndexOutOfBoundsException`. The program stops. A number from the wrong place is never handed over quietly.
:::

:::qa
length is a field and length() is a method. What is the difference?
---
On an array, `length` is a field. `steps.length` reads that number directly. Parentheses stay off. `steps.length()` fails to compile, because the array has no method by that name. The size cannot change, so `length = 8` fails to compile as well. On a `String`, `length()` is a method, so the parentheses are required there.
:::

:::qa
Why does a for-each loop give no index?
---
for-each brings a copy of each value. The array keeps the slot. An `int` is a primitive, so `day` is a copy of that number. Change `day` and the array stays as it was. When you need the index, write a classic `for` and use `steps[i]`.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Arrays](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html)
2. [The Arrays class](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html)
3. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
4. [Primitive types](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)
5. [The for statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html)
6. [Variables](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html)
