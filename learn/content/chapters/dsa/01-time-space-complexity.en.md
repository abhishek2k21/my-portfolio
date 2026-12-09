---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: How the work grows when the input grows, and the family name Big O gives that growth. Extra memory is separate from the input.
tags: [big-o, time, space]
---

## Why it matters

You have already run loops and built arrays. The first question here is how much work the code does when the input grows. A short list can feel fine. A hundred thousand numbers can stall the same program.

This chapter asks three questions. How many steps does one loop take, and why is a nested loop so much larger? How does Big O name those steps, and why do smaller terms disappear? What memory sits between an extra array and an in-place reverse?

We will not look at the clock. A fast laptop and a slow laptop keep the same shape of steps. Treat `n` as the input size and count. When `n` changes, the way the count changes is the complexity.

Two programs follow. The first prints one loop and a nested loop. The second builds a copy, then reverses the same array. Count by hand first. Then match the output. Put the name on afterwards.

## Definition

Time complexity is how the work grows when the input grows. Space complexity is extra memory, not the input itself. Big O names the term that grows fastest.

A tiny example: one loop over `n` items is `O(n)`. A loop inside a loop over the same `n` is `O(n²)`. A few fixed variables are `O(1)` extra space.

## Example

Brute means the first slow way. Here that way is a feeling: the small sample ran fast, so the idea must be fine. Better means you count the steps. `OpCount` sets one loop beside a square of loops. Optimal means you name the tight family, such as `O(n)`. Drop constants and smaller terms. The names are `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, and `O(n²)`. Pick a tool only when the name is honest.

### 1. Counting the work

Complexity is a count, not a feeling. The computer does not see that the loop feels small. It sees how many times the body ran.

#### 1.1 One loop

A loop is straight when each element is visited once. If there are `n` items, the body runs `n` times. Double the size of the array, and this work roughly doubles. That straight relationship is why we call it linear. It is one pass over the row, not a check of every pair.

```text
for (int i = 0; i < n; i++) single++;
```

#### 1.2 Nested loops

```text
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) nested++;
}
```

Both counts below use the same `n`. The first line is the single loop. The second line is the nested loop. Separate variables keep one count from overwriting the other.

```java OpCount.java run
public class OpCount {
    public static void main(String[] args) {
        // n steps once, then n*n steps
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
    }
}
```

**Expected output**

```output
4
16
```

### 2. Big O names

A count can be exact. The name is the family. Big O is that family. When `n` is very large, which term wins?

#### 2.1 O(1) O(n) O(n^2)

`O(n)` is a line that grows with the input. The single loop above is this family. Double `n`, and the steps double. Reading an array once, copying it once, or summing it once all sit in this family when each element does a constant amount of work.

`O(log n)` arrives with binary search. Three names are enough for now. Do not mix them. Reading one slot is not a square. Two full loops are not linear. The name comes from the shape of the loops, not from the file name.

#### 2.2 Drop constants and smaller terms

This is a zoom out. `16` and `20` are not the same number. On a large input the shape is still a square. Learn the shape from the small sample. Choose the name from a large `n`.

> Remember: Big O is not an exact step count. It is the name of the growth. One loop is `O(n)`. A full nested loop is `O(n^2)`. Fixed variables are `O(1)`.

### 3. Space

Time is a count of steps. Space is a count of extra memory. The caller has already given the input array. We often do not call that extra. Extra is what your code asks for on top of the input.

#### 3.1 An extra array

Printing `copy.length` shows that a new row exists. The value is `3` because `a` held three numbers. `length` is a field, not a method. Do not write `copy.length()`. That will not compile. The same Java rule from the core notes is still the rule here.

The new slots start at `0`. The loop fills them with `a[i]`. Without the loop the copy shows zeros. `new` gives the size, and you fill the values. A longer input means a longer copy, one slot per item, and filling it also costs time.

#### 3.2 Reverse in place

```text
t = a[left];
a[left] = a[right];
a[right] = t;
```

The first line below is the length of the copy. The second and third lines are the ends after the reverse. The middle `2` is not printed. Do not treat it as missing.

```java SpaceDemo.java run
public class SpaceDemo {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3};
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) copy[i] = a[i];
        System.out.println(copy.length);
        int left = 0;
        int right = a.length - 1;
        while (left < right) {
            int t = a[left];
            a[left] = a[right];
            a[right] = t;
            left++;
            right--;
        }
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
3
3
1
```

## Dry run

Set `n` to `4`. The single loop adds one, four times, so the first printed line is `4`. The nested loops run four times four, so the second line is `16`. `SpaceDemo` then copies `{1, 2, 3}` into a new array and prints that length, `3`. The in-place reverse swaps the ends, so the array becomes `{3, 2, 1}`. The program prints the new ends, `3` and then `1`. The hidden middle is still `2`.

## Common mistakes

- Calling a nested loop `O(n)` because each inner step looks small.
- Counting the input array as extra space. Extra space is the copy, the recursion stack, or the map.
- Dropping the loop bound. `n = 4` gives `16` inner steps, and `n = 10` gives `100`.
- Reversing past the middle. Once `left` meets `right`, another swap undoes the reverse.

## Summary

- **Count.** One loop takes `n` steps. A nested loop takes `n` times `n` steps, such as `4` and `16`.
- **Big O.** This is not an exact count. It is the name of the growth when `n` is large.
- **Space.** Extra memory sits on top of the input. The copy is `O(n)`. `left`, `right`, and `t` are `O(1)`.
- **Constants.** Smaller terms drop when you compare different families. Inside one family the constant still matters.
- **One slot.** Reading index `0` does not grow with `n`. Two full loops are not linear.

## Practice

1. On `n = 4`, why does the single loop give `4`, and why does the nested loop not give `8`?

:::answer
**Answer:** The single loop prints `4`. The nested loop prints `16`. `8` is only `4 + 4`, and that is the wrong total. Set `n` to `4`. The single counter moves with `i` through `0`, `1`, `2`, and `3`. One increment each time. The total is `4`. The nested counter is a grid: four outer steps, and four inner steps on each of them.

```java Dsa01Q1.java run
public class Dsa01Q1 {
    public static void main(String[] args) {
        // one pass over n, then n fresh inner passes
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
        System.out.println(n + n);
    }
}
```

**Expected output**

```output
4
16
8
```
:::

2. If you set `n` to `10`, what is the nested count? Write the multiplication reason, not only the number.

:::answer
**Answer:** The nested count is `100`. `n` is `10`. The outer index takes ten steps, `0` through `9`. Each of those steps starts the inner index back at `0` and lets it run through `9`, which is ten increments. `10 * 10 = 100`.

```java Dsa01Q2.java run
public class Dsa01Q2 {
    public static void main(String[] args) {
        // 10 outer steps, each one restarts j at 0
        int n = 10;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(nested);
    }
}
```

**Expected output**

```output
100
```
:::

3. Why does `O(1)` not mean "only one line"? Give one example that does not grow with `n`.

:::answer
**Answer:** `O(1)` means the work stays flat as `n` grows. It does not mean the source has a single line. Reading index `0` is the example. Take a row of length `3` and a row of length `8`. Both start with `8`.

```java Dsa01Q3.java run
public class Dsa01Q3 {
    public static void main(String[] args) {
        // index 0 is one slot on both lengths
        int[] shortRow = {8, 1, 1};
        int[] longRow = {8, 1, 1, 4, 4, 4, 4, 4};
        System.out.println(shortRow.length);
        System.out.println(shortRow[0]);
        System.out.println(longRow.length);
        System.out.println(longRow[0]);
    }
}
```

**Expected output**

```output
3
8
8
8
```
:::

## Interview Q&A

:::qa
What is the difference between Big O and an exact step count?
---
An exact count says how many times the body ran at this `n`. In `OpCount` those numbers are `4` and `16`. Big O is the family name of that count when `n` is large. The single loop is `O(n)`. The nested one is `O(n^2)`. Check the exact count on a small sample. Choose the name from a large `n`.
:::

:::qa
Why is a nested loop not always O(n^2)?
---
It is `O(n^2)` when both loops go up to the size of the input. If the inner loop always runs three times, no matter what `n` is, that inner loop is a constant. The outer one is `n`. Together the work is still `O(n)`. The three inner lines are constant.
:::

:::qa
How do you separate O(1) space from O(n) space with the reverse example?
---
The copy part does `new int[a.length]`. The number of slots matches the input. Double the input and the extra slots double too. That is `O(n)` extra space. The `copy.length` line of `3` is showing that row. The reverse keeps `left`, `right`, and `t`. Those three names do not grow with `n`.
:::

:::qa
When does dropping a constant become a bad decision?
---
When two algorithms sit in the same family. If both are `O(n)`, the gap between `n` and `10n` will show on a real machine. Bring the constant back then. Big O hid it because we were comparing families. When one algorithm is `O(n)` and the other is `O(n^2)`, do not let a constant change the decision.
:::

:::qa
When is it fine to spend more space in order to spend less time?
---
When you are doing the same work again and again and you can keep the result. Prefix sums will do that in the next chapter. Build one extra array, and then each range comes out with one subtraction. That is extra `O(n)` space, and the later questions get faster. It is also fine when you must not destroy the old data.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
2. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
3. [Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Easy
4. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Medium
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
6. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) — Easy
