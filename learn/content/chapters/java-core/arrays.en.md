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
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: cart fixed slots mein items rakhta hai, aur pehla slot index 0 hota hai.
en: Swiggy keeps cart items in fixed slots, with the first slot at index 0. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Cart slots
subtitle: Like Swiggy filling cart slots from index 0
nodes: Slot 0 | Slot 1 | Last slot
captions: first item | next item | length - 1
pill: ok | size fixed
step: 1. Size is fixed | The number of slots is chosen when the cart is created | focus: 0
step: 2. Index 0 | The first item sits at offset zero | focus: 1
step: 3. Last slot | In "Cart slots", Last slot is the last stop, after Slot 1. The note "length - 1" is what you check on this stop: Last slot means length - 1 at this moment. | focus: 2
:::

An array is an object. The variable holds a reference to that object. Inside, the slots sit in a line, and their count is decided when the array is created.

### 1.1 Fixed size

:::steps
title: Fixed size
subtitle: Like a worked trace of Fixed size
nodes: 7 | new int[7] | int | 0
captions: start | check | result | edge
pill: ok | trace
step: 1. 7 | When you write int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};, Java builds an array of seven slots and fills in the values. | focus: 0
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

Flipkart gives a cart a fixed row of slots and refuse to grow that row in place. A new cart, plus a copy, is how an extra item would get a home. The picture is slots in a line, with the count decided at the start.

### 1.2 The index starts at zero

An index is the slot's offset. It is the distance from the start. An offset of `0` means zero steps from the start. That is the first day. An offset of `1` is one step away, the second day. The last day sits at offset `length - 1`. In seven slots the indexes are `0, 1, 2, 3, 4, 5, 6`. `6` is the last valid index. `7` asks for an eighth slot, and that slot was never built.

`steps[0]` is `3000` in this week. `steps[6]` is `7000`. People count from `1`, so the first day feels like `steps[1]`. That is the second slot. This off-by-one is the cheapest mistake in arrays. Whenever you say "first", write `0` in the code. Whenever you say "last", write `length - 1`.

`steps[7]` crashes on an array whose length is `7`. Java checks the index at runtime. When the slot is missing, an `ArrayIndexOutOfBoundsException` arrives and the program stops. It refuses to quietly hand you a wrong number. It stops, so you do not read the steps of a day that does not exist. That line stays out of every runnable file here, because an example should finish and give its output. You can think about it. Leave the run until you have read the exception chapter.

> Remember this: when the length is `7`, the last valid index is `6`. `steps[7]` is no slot. That line crashes the program.

When you write a loop, keep the condition `i < steps.length`. `i <= steps.length` touches that same bad index on the last pass. Start `i` at zero. This `for` is the same `for` as the previous chapter. Only the range now comes from the array's length.

## 2. Reading and looping

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: cart ek slot bracket se padh hai, ya har item par loop chalata hai.
en: Netflix reads one cart slot with brackets, or walk every item in a loop. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Read the cart
subtitle: Like Netflix reading one slot or the whole cart
nodes: Cart | One slot | Running total
captions: items | brackets | for-each
pill: ok | total ready
step: 2. One slot | Brackets pull out the first item | focus: 1
step: 2. Whole cart | for-each adds every value into the total | focus: 1
step: 1. Cart | In "Read the cart", Cart is the first stop, before One slot. The note "items" is what you check on this stop: Cart means items at this moment. | focus: 0
step: 3. Running total | In "Read the cart", Running total is the last stop, after One slot. The note "for-each" is what you check on this stop: Running total means for-each at this moment. | focus: 2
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
step: 3. i + 1 | Any int expression can sit inside the brackets: a number, a variable, or i + 1. | focus: 2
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

Flipkart reads the first cart slot with brackets and add every item with for-each. Brackets answer "what is in this slot". The loop answers "what is the whole cart worth". Use the tool that matches the question.

## 3. Two dimensions

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: stock table rows aur columns mein numbers rakhta hai.
en: IRCTC stores stock in rows and columns, where each row is its own line of cells. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Row then cell
subtitle: Like IRCTC choosing a cell inside a row
nodes: Row list | Chosen row | Cell
captions: outer length | row length | value
pill: ok | cell found
step: 1. Outer length | How many rows exist, which is separate from the cell count | focus: 0
step: 2. Inner index | Choose the row, then choose the column inside that row | focus: 1
step: 3. Cell | In "Row then cell", Cell is the last stop, after Chosen row. The note "value" is what you check on this stop: Cell means value at this moment. | focus: 2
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
step: 4. marks[1] | marks[1][0] means: first take row 1, then take index 0 of that row. | focus: 3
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
step: 3. length | Both are length, both are fields, and neither is a method call. | focus: 2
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

Flipkart stores stock as rows of cells, ask the outer list how many rows exist, and ask one row how many cells it holds. The two lengths answer two questions. A cell such as `marks[1][0]` is one number at the crossing of a row and a column.

## Summary

- **1. What an array is.** The variable holds a reference to that object.
- **2. Reading and looping.**
- **3. Two dimensions.** A table makes people think of two indexes: a row and a column.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why can an array's size not change later? What do you have to do when a new day must be added?

:::answer
**Answer:** An array's length is fixed on the object, so a later slot cannot be opened. A new day needs a new array, with the old seven numbers copied across.

1. `steps` holds seven values: `3000, 5200, 4100, 8000, 2500, 6000, 7000`. The length `7` is stored on that object.
2. The eighth day `4500` cannot be placed in that same object. Index `7` does not exist there.
3. Build a new array of size `length + 1`, which is `8`. Copy the old slots from `0` through `6`. Then set `next[7] = 4500`.
4. The old `steps` still reports length `7`. The new array reports length `8`, and its last slot is `4500`.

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

**Time and space:** Copying seven slots is `O(n)` time, and the new array takes `O(n)` extra space. Here `n` is `7`.

**Edges:** Copying a length `0` array leaves only the new day, with nothing to copy. A length `1` array copies one number. Two equal steps, such as two days of `3000`, are both copied. Calling `.length` on a `null` array throws `NullPointerException`.
:::

2. `steps` has length `7`. Which indexes are valid, and what does `steps[7]` do?

:::answer
**Answer:** With length `7`, the valid indexes are `0, 1, 2, 3, 4, 5, 6`. `steps[7]` asks for an eighth slot that was never built, so the program stops with `ArrayIndexOutOfBoundsException`.

1. An index is an offset. An offset means how many slots away from the start. `0` is the first day, value `3000`.
2. The last valid offset is `length - 1`, which is `6`. `steps[6]` holds `7000`.
3. `7` equals the length. That would be the next slot, but there are only seven slots, counted from zero.
4. Java checks the index at run time. A missing slot does not come back as a quiet wrong number. Java throws and stops. The program below does not read `7`, so it can finish and print.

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

**Edges:** Length `0` has no valid index, so `steps[0]` also crashes. Length `1` has only index `0`. Two slots may hold the same value, such as `3000` twice, and the indexes stay different. A negative index such as `-1` is also `ArrayIndexOutOfBoundsException`.
:::

3. Why is `steps.length` written without parentheses? Why does a `String` use `length()`?

:::answer
**Answer:** `steps.length` has no parentheses because `length` on an array is a field. On a `String`, `length()` is a method, so the parentheses are required.

1. A field is a number stored on the object, which you read directly. `steps.length` reads the day count `7`.
2. A method is a call that does work and returns a result. `"Abhishek".length()` counts characters and returns `8`.
3. `steps.length()` does not compile, because the array has no method by that name. `"Abhishek".length` does not compile either, because a String has the method, not a field.
4. Both report a length. The way you ask is different.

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

**Edges:** An empty array's field is `0`, still with no parentheses. A one-item array's field is `1`. A `null` array crashes on `.length`. `"".length()` returns `0`. `length()` on a `null` String throws `NullPointerException`. Duplicate numbers do not change the length.
:::

4. In a for-each, why does `day = 0` leave the array unchanged?

:::answer
**Answer:** `day = 0` does not zero the array, because `day` is not the slot. It is a copy of the `int`.

1. `for (int day : steps)` places each value into `day`. Read the colon as "in": each value from `steps`, one at a time.
2. `int` is a primitive. A primitive stores the value directly in the box, not a reference. On the first day, `day` holds a copy of `3000`.
3. `day = 0` changes only that copy. Slot `steps[0]` stays `3000`, and `steps[6]` stays `7000`.
4. To change a slot, use an index loop and assign `steps[i] = 0`. A for-each does not give you the index.

```java ArrEachAnswer.java run
public class ArrEachAnswer {
    public static void main(String[] args) {
        // day is a copy of the int, so writing 0 does not touch the slot
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        for (int day : steps) {
            day = 0;
        }
        System.out.println(steps[0]);
        System.out.println(steps[6]);
    }
}
```

**Expected output**

```output
3000
7000
```

**Time and space:** Walking seven values is `O(n)` time and `O(1)` extra space, because `day` is one box reused on every pass.

**Edges:** On an empty array the for-each body runs zero times and does not crash. On one item, setting the copy to zero still leaves that single slot unchanged. Duplicate values, two days of `3000`, become two separate zero copies, and the slots stay as they were. A `null` array makes the for-each throw `NullPointerException`.
:::

5. Why is `marks.length` something other than `4`, when the table holds four numbers?

:::answer
**Answer:** `marks.length` is `2`, not `4`, because it is the length of the outer array. It counts rows, not the four numbers in the table.

1. The table has two rows: `{70, 80}` and `{90, 85}`. The cells are `70, 80, 90, 85`, four numbers.
2. `marks` itself is the array of those rows. `marks.length` asks how many rows exist. The answer is `2`.
3. Each row is its own array. The first row has length `2`, and the second row has length `2`. Added together, the cells are `4`.
4. Do not expect one `length` to count all four cells. A full total walks inside each row.

```java ArrMarksAnswer.java run
public class ArrMarksAnswer {
    public static void main(String[] args) {
        // outer length counts rows, not every cell in the table
        int[][] marks = {
            {70, 80},
            {90, 85}
        };
        System.out.println(marks.length);
        System.out.println(marks[0].length + marks[1].length);
    }
}
```

**Expected output**

```output
2
4
```

**Edges:** With one row, `marks.length` is `1`, even if that row holds four numbers. With zero rows the outer length is `0`, and `marks[0]` crashes. Two rows may have different lengths, such as `2` numbers in one row and `1` in the other. A `null` row crashes on `.length`.
:::

6. `marks[0].length` and `marks.length` are fields of which arrays?

:::answer
**Answer:** `marks.length` is a field of the outer array, the one that counts rows. `marks[0].length` is a field of the inner array that is the first row.

1. `marks` is an array of two rows, so `marks.length` is `2`.
2. `marks[0]` is the first row, `{70, 80}`. That row is itself an `int[]`, so it has its own `length` field. The field is `2`.
3. `marks[1].length` would be the field of the second row `{90, 85}`. That is not `marks.length`.
4. Both are fields, not method calls. Leave the parentheses off.

```java ArrRowAnswer.java run
public class ArrRowAnswer {
    public static void main(String[] args) {
        // marks.length is the outer array; marks[0].length is the first row
        int[][] marks = {
            {70, 80},
            {90, 85}
        };
        System.out.println(marks.length);
        System.out.println(marks[0].length);
    }
}
```

**Expected output**

```output
2
2
```

**Edges:** If the outer length is `1`, only `marks[0]` exists, and `marks[1]` crashes. An empty row makes `marks[0].length` equal `0`, even when the outer length is `2`. If `marks[0]` is `null`, `.length` throws `NullPointerException`. Two rows can share the same length, both `2` here, and they are still two separate fields.
:::

7. Why should the index that prints the last day be something other than `steps.length`?

:::answer
**Answer:** The index of the last day should not be `steps.length`. The length is `7`, and `7` is not a valid slot. The last index is `length - 1`, which is `6`, and the value there is `7000`.

1. Length says how many slots exist. An index says which slot. Those two numbers are not the same number.
2. Slots begin at `0`, so the last slot is at `7 - 1 = 6`.
3. `steps[steps.length]` is the same read as `steps[7]`. It stops with `ArrayIndexOutOfBoundsException`.
4. Before printing, store `int last = steps.length - 1`, then read `steps[last]`.

```java ArrLastAnswer.java run
public class ArrLastAnswer {
    public static void main(String[] args) {
        // last valid index is length - 1, which is 6 when length is 7
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        int last = steps.length - 1;
        System.out.println(last);
        System.out.println(steps[last]);
    }
}
```

**Expected output**

```output
6
7000
```

**Edges:** With length `1`, the last index is `0`, so the first and last slots are the same slot. With length `0`, `length - 1` becomes `-1`, and `steps[-1]` crashes. A duplicated last value, two days of `7000`, still sits at index `6` for the true last day. A `null` array crashes on `.length` before any index is used.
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
