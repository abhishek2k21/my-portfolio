---
title: Arrays
slug: arrays
section: java-core
description: Fixed-size arrays, indexes, for-each, and two-dimensional tables.
tags: [arrays, index, loops]
---

## Introduction

Until now, one variable held one value. Put a week of step counts into seven separate variables and you end up with seven names, and the sum has to mention all seven. An array gives many slots under one name. Every slot has the same type. In an `int[]`, every slot is an `int`.

This chapter answers three questions. Why is an array's size fixed, and why does the index start at `0`? How do you read one slot with brackets, and how does a for-each loop walk the values without an index? Why is a two-dimensional table really an array of arrays, and why does a row's length come from that row?

The examples are one walking week and one small marks table. Both are complete files. The output sits below. Count the index on your fingers, then match it with the program. A wrong index crashes the program. That crash stays out of the main file. The rule is clear in the prose, so you can avoid it on purpose.

In backend work, an array shows up when the count is known ahead of time: seven days, 24 hours, the fixed columns of one page. Later, an `ArrayList` can change its size. Learn the fixed array first. A list makes the same idea easier to use. Without this base, `get` on a list is only a guess.

## 1. What an array is

:::company
name: Flipkart
hi: Ek system jaise Flipkart ka cart fixed slots mein items rakh sakta hai, aur pehla slot index 0 hota hai. Yeh Flipkart ka private layout nahi hai.
en: A system like Flipkart's could keep cart items in fixed slots, with the first slot at index 0. This is not a private fact about Flipkart.
:::

:::steps
title: Cart slots
subtitle: Like Flipkart filling cart slots from index 0
nodes: Slot 0 | Slot 1 | Last slot
captions: first item | next item | length - 1
pill: ok | size fixed
step: 1. Size is fixed | The number of slots is chosen when the cart is created | focus: 0
step: 2. Index 0 | The first item sits at offset zero | focus: 1
step: 3. Last slot | This node is Last slot. Its role in the picture is length - 1. | focus: 2
:::

An array is an object. The variable holds a reference to that object. Inside, the slots sit in a line, and their count is decided when the array is created.

### 1.1 Fixed size

:::steps
title: Fixed size
subtitle: Like a worked trace of Fixed size
nodes: 7 | new int[7] | int | 0
captions: start | check | result | edge
pill: ok | trace
step: 1. 7 | When you write , Java builds an array of seven slots and fills in the values. | focus: 0
step: 2. new int[7] | The size is part of that object. | focus: 1
step: 3. int | An eighth day arrives and you still cannot open an eighth slot in the same array. | focus: 2
step: 4. 0 | You have to build a new array and copy the old values. | focus: 3
:::

When you write `int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};`, Java builds an array of seven slots and fills in the values. The size `7` is part of that object. An eighth day arrives and you still cannot open an eighth slot in the same array. You have to build a new array and copy the old values. That limit is the design. Memory arrives as one block, so the length is known ahead of time.

You can also build an empty array. `new int[7]` gives seven slots, and every `int` slot starts at `0`. A `String[]` would start every slot at `null`. The default is there because the slot exists and you have not given a value yet. Use an initializer list and the number you write is the number that lands in the slot. Zero stays out of those slots.

```text
int[] slots = new int[7];
```

The type stays one type. You cannot put a `String` into a slot of an `int[]`. The compiler will stop you. Mixed things need a different design, and that design is outside this chapter. A week of steps fits an `int[]`.

A list that can change its size comes later. For now, remember this: the length is tied to the object. A loop should run only up to that length. An index past the length is simply absent from the object.

A system like Flipkart's could give a cart a fixed row of slots and refuse to grow that row in place. A new cart, plus a copy, is how an extra item would get a home. The picture is slots in a line, with the count decided at the start.

### 1.2 The index starts at zero

An index is the slot's offset. It is the distance from the start. An offset of `0` means zero steps from the start. That is the first day. An offset of `1` is one step away, the second day. The last day sits at offset `length - 1`. In seven slots the indexes are `0, 1, 2, 3, 4, 5, 6`. `6` is the last valid index. `7` asks for an eighth slot, and that slot was never built.

`steps[0]` is `3000` in this week. `steps[6]` is `7000`. People count from `1`, so the first day feels like `steps[1]`. That is the second slot. This off-by-one is the cheapest mistake in arrays. Whenever you say "first", write `0` in the code. Whenever you say "last", write `length - 1`.

`steps[7]` crashes on an array whose length is `7`. Java checks the index at runtime. When the slot is missing, an `ArrayIndexOutOfBoundsException` arrives and the program stops. It refuses to quietly hand you a wrong number. It stops, so you do not read the steps of a day that does not exist. That line stays out of every runnable file here, because an example should finish and give its output. You can think about it. Leave the run until you have read the exception chapter.

> Remember this: when the length is `7`, the last valid index is `6`. `steps[7]` is no slot. That line crashes the program.

When you write a loop, keep the condition `i < steps.length`. `i <= steps.length` touches that same bad index on the last pass. Start `i` at zero. This `for` is the same `for` as the previous chapter. Only the range now comes from the array's length.

## 2. Reading and looping

:::company
name: Flipkart
hi: Ek system jaise Flipkart ka cart ek slot bracket se padh sakta hai, ya har item par loop chala sakta hai. Yeh Flipkart ka private code nahi hai.
en: A system like Flipkart's could read one cart slot with brackets, or walk every item in a loop. This is not a private fact about Flipkart.
:::

:::steps
title: Read the cart
subtitle: Like Flipkart reading one slot or the whole cart
nodes: Cart | One slot | Running total
captions: items | brackets | for-each
pill: ok | total ready
step: 1. One slot | Brackets pull out the first item | focus: 1
step: 2. Whole cart | for-each adds every value into the total | focus: 1
step: 3. Cart | This node is Cart. Its role in the picture is items. | focus: 0
step: 4. Running total | This node is Running total. Its role in the picture is for-each. | focus: 2
:::

Reading a slot uses brackets. Reading every slot uses a loop. They are two different tools. One day needs brackets. A whole week needs a loop.

### 2.1 Bracket access

:::steps
title: Bracket access
subtitle: Like a worked trace of Bracket access
nodes: steps[0] | int | i + 1 | length
captions: start | check | result | edge
pill: ok | trace
step: 1. steps[0] | It gives the value in that slot. | focus: 0
step: 2. int | You can print it, store it in a variable, or add it into a sum. | focus: 1
step: 3. i + 1 | Any expression can sit inside the brackets: a number, a variable, or . | focus: 2
step: 4. length | The result has to be an index that lives inside the array. | focus: 3
:::

`steps[0]` is an expression. It gives the value in that slot. You can print it, store it in a variable, or add it into a sum. Any `int` expression can sit inside the brackets: a number, a variable, or `i + 1`. The result has to be an index that lives inside the array.

`length` is a field on the array, and it is a method on a string. You write `steps.length`, and you leave off `steps.length()`. Parentheses mean a method call. The array has no method by the name length. `steps.length()` will fail to compile. On a `String` the shape is the other way around: there `length()` is a method, so the parentheses are required. Keep the two apart. An array's size is a field, because it sits in the object's header. You read it. You do not call it.

`length` cannot change. It is final. `steps.length = 8` will fail to compile. A new length means a new array.

Changing one slot is allowed. `steps[1] = 1000` changes the second day's value. The array object stays the same object. The reference stays the same reference. The `int` inside changes. This is different from a String. You do not replace one letter of a String this way. You can replace an array slot.

### 2.2 for-each

Write a for-each when you want every value and you do not want the index. Read the colon as "in". `for (int day : steps)` means: every value in `steps`, one by one, into `day`.

```text
for (int day : steps) {
    total += day;
}
```

`day` here is not the array slot. `int` is a primitive, so `day` is a copy of that slot. Write `day = 0` and the copy becomes zero, while the day's slot in the array stays as it was. When you need to change a slot, use the index form of `for` and assign to `steps[i]`.

```text
for (int i = 0; i < steps.length; i++) {
    steps[i] = steps[i] + 100;
}
```

for-each gives you no index. A rule such as "treat the third day differently" needs `i`, so write a classic `for`. When you only need the total, for-each is shorter and safer, because there is no place to write a bad index.

The program below shows three things: the length, the first slot, and the total of every slot. You can trace the sum yourself. `3000 + 5200 = 8200`. Then `4100` makes `12300`. Then `8000` makes `20300`. Then `2500` makes `22800`. Then `6000` makes `28800`. Then `7000` makes `35800`.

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

The first line is the length, the count of slots. The second line is index `0`, the value people would call day number 1. The third line is the sum from the loop. `steps[7]` appears nowhere in this file. The output arrives only when the program runs all the way to the end.

A system like Flipkart's could read the first cart slot with brackets and add every item with for-each. Brackets answer "what is in this slot". The loop answers "what is the whole cart worth". Use the tool that matches the question.

## 3. Two dimensions

:::company
name: Flipkart
hi: Ek system jaise Flipkart ka stock table rows aur columns mein numbers rakh sakta hai. Yeh Flipkart ka private map nahi hai.
en: A system like Flipkart's could store stock in rows and columns, where each row is its own line of cells. This is not a private fact about Flipkart.
:::

:::steps
title: Row then cell
subtitle: Like Flipkart choosing a cell inside a row
nodes: Row list | Chosen row | Cell
captions: outer length | row length | value
pill: ok | cell found
step: 1. Outer length | How many rows exist, which is separate from the cell count | focus: 0
step: 2. Inner index | Choose the row, then choose the column inside that row | focus: 1
step: 3. Cell | This node is Cell. Its role in the picture is value. | focus: 2
:::

A table makes people think of two indexes: a row and a column. In Java a 2D array is an array whose slots are themselves arrays. The outer array holds the rows. The inner array holds the numbers of that row.

### 3.1 Rows and columns

:::steps
title: Rows and columns
subtitle: Like a worked trace of Rows and columns
nodes: {70, 80} | {90, 85} | marks[0] | marks[1]
captions: start | check | result | edge
pill: ok | trace
step: 1. {70, 80} | The marks program has two rows. | focus: 0
step: 2. {90, 85} | is a reference to the first row. | focus: 1
step: 3. marks[0] | is a reference to the second row. | focus: 2
step: 4. marks[1] | means: first take row , then take index of that row. | focus: 3
:::

The marks program has two rows. The first row is `{70, 80}`. The second row is `{90, 85}`. `marks[0]` is a reference to the first row. `marks[1]` is a reference to the second row. `marks[1][0]` means: first take row `1`, then take index `0` of that row. That value is `90`.

Two brackets are two choices. The first bracket chooses the row. The second bracket chooses the column inside that row. Write the order the other way and the number changes. `marks[0][1]` is `80`, and `90` belongs to a different cell. Read the index with a finger on the table.

```text
int[][] marks = {
    {70, 80},
    {90, 85}
};
```

Count every number and there are four. `marks.length` is still `2`. The outer length counts rows. Each row reports its own cell count. When you want the full total, take each row first, then run a loop inside that row. Do not expect one `length` to count all four numbers.

Rows do not have to share a length. In this table both rows have length `2`, so it looks like a rectangle. Java allows a jagged array: two numbers in one row, four in the next. Then "column 3" is a claim you should check on each row. Ask each row for its own length.

### 3.2 The length of a row

:::steps
title: The length of a row
subtitle: Like a worked trace of The length of a row
nodes: marks.length | marks[0].length | length | marks[0]
captions: start | check | result | edge
pill: ok | trace
step: 1. marks.length | is a field of the outer array. | focus: 0
step: 2. marks[0].length | is a field of the inner array. | focus: 1
step: 3. length | Both are , both are fields, and neither is a method call. | focus: 2
step: 4. marks[0] | Leave the parentheses off. | focus: 3
:::

`marks.length` is a field of the outer array. `marks[0].length` is a field of the inner array. Both are `length`, both are fields, and neither is a method call. Leave the parentheses off. `marks[0]` is itself an `int[]`, so it has a `length` field of its own.

In this program the outer length is `2`, because there are two rows. The first row's length is `2`, because each row holds two numbers. `marks[1][0]` is the first subject of the second row, `90`.

The last column is `marks[0].length - 1`, and it is `marks[0].length` that would step past the end. The same crash rule lives here. `marks[0][2]` is invalid on this row. `marks[2][0]` is invalid because a third row was never built. The exception name is still `ArrayIndexOutOfBoundsException`. Both bad indexes raise that same exception.

When you want to print a whole row and you want the numbers, do not hand `marks[i]` straight to `println`. A direct print gives the reference's default text, and you will miss `70 80`. For the numbers, use an inner loop, or one pair of brackets at a time. This chapter's program prints three single values, so the output stays clear.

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

The first `2` is the number of rows. The second `2` is the number of subjects in the first row. `90` is one cell. The three questions are different questions. In an interview, when you hear "the length of a 2D array", ask this: do you want the outer length, or the length of one row?

A system like Flipkart's could store stock as rows of cells, ask the outer list how many rows exist, and ask one row how many cells it holds. The two lengths answer two questions. A cell such as `marks[1][0]` is one number at the crossing of a row and a column.

## Summary

- **1. What an array is.** The variable holds a reference to that object.
- **2. Reading and looping.**
- **3. Two dimensions.** A table makes people think of two indexes: a row and a column.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why can an array's size not change later? What do you have to do when a new day must be added?

:::answer
Start from the sample in the question. In backend work, an array shows up when the count is known ahead of time: seven days, 24 hours, the fixed columns of one page. Later, an `ArrayList` can change its size. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. `steps` has length `7`. Which indexes are valid, and what does `steps[7]` do?

:::answer
Start from `steps`, `7`, `steps[7]`. An offset of `0` means zero steps from the start. An offset of `1` is one step away, the second day. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why is `steps.length` written without parentheses? Why does a `String` use `length()`?

:::answer
Start from `steps.length`, `String`, `length()`. `length` is a field on the array, and it is a method on a string. You write `steps.length`, and you leave off `steps.length()`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. In a for-each, why does `day = 0` leave the array unchanged?

:::answer
Start from `day = 0`. Why is an array's size fixed, and why does the index start at `0`? How do you read one slot with brackets, and how does a for-each loop walk the values without an index? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why is `marks.length` something other than `4`, when the table holds four numbers?

:::answer
Start from `marks.length`, `4`. When you want the full total, take each row first, then run a loop inside that row. Do not expect one `length` to count all four numbers. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. `marks[0].length` and `marks.length` are fields of which arrays?

:::answer
Start from `marks[0].length`, `marks.length`. `marks.length` is a field of the outer array. `marks[0].length` is a field of the inner array. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why should the index that prints the last day be something other than `steps.length`?

:::answer
Start from `steps.length`. An offset of `0` means zero steps from the start. An offset of `1` is one step away, the second day. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `BusFare.java`. Build an array of five `int` values, with an initializer: `12, 8, 20, 30, 40`. These are the fares of five trips.

Print four things, in this order. First the `length`. Then the first fare, from index `0`. Then the last fare, from `length - 1`. Then the sum of every fare, with for-each.

On these numbers the output should be:

```text
5
12
40
110
```

Rules:

- Leave index `5` unread. When the length is `5`, the last index is `4`.
- Use for-each for the sum. Use an index when you want the first slot or the last slot.
- Read `length` as a field. Leave the method-call parentheses off.
- The program should finish without a crash. Leave the crashing line out entirely, including out of a comment, so a stray run cannot hit it.

Bonus: build the array with `new int[5]` and fill the slots with a classic `for`. The output should stay the same. Check for yourself that both ways of building the array print the same lines.

## Q&A

:::qa
Why is an array's length fixed?
---
An array is an object whose memory arrives as one block. The size of that block is decided when the array is created. `length` is written on that object, and it stays as it was written. A new slot means a new array, plus a copy of the old values.

That is why a week, a set of hours, or fixed columns sit well in an array. When a user's list keeps growing, you will use an `ArrayList` later. A list builds a new array inside and copies. This chapter leaves that copy in the open. Here the size is in front of you.
:::

:::qa
Why does the index start at 0?
---
An index is an offset. Zero steps from the start is the first slot, so the first index is `0`. The second slot is one step away, at index `1`. The last slot is `length - 1` steps away. Seven days means indexes from `0` through `6`.

Count from `1` in your head and you will treat `steps[1]` as the first day. That is the second day. The code for "first" is `0`. The code for "last" is `length - 1`. Those two lines stop a large share of array bugs.
:::

:::qa
Why does steps[7] crash when the length is 7?
---
A length of `7` means seven slots, with indexes from `0` through `6`. `7` asks for an eighth slot. That slot is absent from the object. Java checks the index and throws `ArrayIndexOutOfBoundsException`. The program stops. A number from the wrong place is never handed over quietly.

A loop written as `i <= steps.length` does exactly that on its last pass. The condition should be `i < steps.length`, and `i` should start at `0`. Run a crashing line in practice only after you have learned to read a stack trace. Leave it out of the example programs.
:::

:::qa
length is a field and length() is a method. What is the difference?
---
On an array, `length` is a field. `steps.length` reads that number directly. Parentheses stay off. `steps.length()` fails to compile, because the array has no method by that name. The size cannot change, so `length = 8` fails to compile as well.

On a `String`, `length()` is a method, so the parentheses are required there. Both report a length, and the way you ask is different. In a 2D array, `marks.length` is the outer field and `marks[0].length` is that row's field. Both are fields. Leave parentheses off both of them.
:::

:::qa
Why does a for-each loop give no index?
---
for-each brings a copy of each value. The array keeps the slot. An `int` is a primitive, so `day` is a copy of that number. Change `day` and the array stays as it was. When you need the index, write a classic `for` and use `steps[i]`.

When you only need to read, as with a week's total, for-each is safe. There is no place to write a bad index. A rule such as "only the third day" needs the index back. Choose the tool from the job.
:::

:::qa
In a 2D array, why does marks.length count rows and leave the cells out?
---
`int[][]` is an array that holds further arrays. The outer `length` reports how many rows there are. Each row has its own `length`, which counts the cells of that row. This table has two rows, and each row has two cells. There are four numbers, and `marks.length` is still `2`.

`marks[1][0]` first takes the array of the second row, then takes its index `0`. `90` is that cell. A full total needs two loops: rows on the outside, cells on the inside. One length will not stand in for every cell.
:::
