---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: How the work grows when the input grows, and the family name Big O gives that growth. Extra memory is separate from the input.
tags: [big-o, time, space]
---

## Why it matters

You have already run loops and built arrays. The first question here is how much work the code does when the input grows, because a short list can feel fast while a hundred thousand numbers can stall the same program.

This chapter asks three questions: how many steps one loop takes compared to a nested loop, how Big O names that growth while dropping smaller terms, and how much extra memory separates a copied array from an in-place reverse.

We will not look at the clock, because a fast laptop and a slow laptop still execute the same shape of steps. Treat `n` as the input size and count how the step count changes when `n` changes—that growth is the complexity.

Two programs follow: the first prints counts for one loop and a nested loop, and the second builds a copy before reversing the same array. Count the steps by hand first, match the output, and name the complexity afterwards.

## Definition

Time complexity describes how the work grows as the input grows, while space complexity measures extra memory beyond the input itself. Big O names the term that grows fastest.

As a quick example, one loop over `n` items takes `O(n)` time, a loop nested inside another over `n` items takes `O(n²)`, and a few fixed variables take `O(1)` extra space.

## Example

Brute means the first slow approach—here, assuming an idea is fine just because a small sample ran fast. Better means counting the actual steps, as `OpCount` does by setting one loop beside a nested square of loops. Optimal means naming the tight growth family, such as `O(n)`, after dropping constants and smaller terms. Common families are `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, and `O(n²)`, and you should pick a tool only when that name honestly fits.

### 1. Counting the work

Complexity is a step count, not a feeling. Even if a loop looks small to you, the computer only sees how many times the loop body runs.

#### 1.1 One loop

A loop is linear when each element is visited once, so for `n` items the body runs `n` times. Double the size of the array, and this work roughly doubles—one straight pass over the row rather than checking every pair.

```text
for (int i = 0; i < n; i++) single++;
```

#### 1.2 Nested loops

```text
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) nested++;
}
```

Both counts below use the same `n`: the first line tracks the single loop, and the second tracks the nested loop. Using separate variables keeps one count from overwriting the other.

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

A step count can be exact, while Big O names the growth family—asking which term wins when `n` gets very large.

#### 2.1 O(1) O(n) O(n^2)

`O(n)` grows in a straight line with the input, just like the single loop above: double `n`, and the steps double. Reading an array once, copying it once, or summing it once all sit in this family when each element does a constant amount of work.

`O(log n)` arrives later with binary search, so three names are enough for now—just do not mix them up. Reading one slot is not quadratic, and two full loops are not quadratic either; the name comes from the shape of the loops, not from the file name.

#### 2.2 Drop constants and smaller terms

Think of Big O as zooming out: `16` and `20` are not the same number, yet on a large input both still grow like a square. Learn the exact shape from a small sample, and choose the Big O name from a large `n`.

> Remember: Big O is not an exact step count, but the name of the growth. One loop is `O(n)`, a full nested loop is `O(n^2)`, and fixed variables are `O(1)`.

### 3. Space

Time is a count of steps, whereas space is a count of extra memory. Since the caller has already provided the input array, we do not count that as extra—extra space is only what your code allocates on top of the input.

#### 3.1 An extra array

Printing `copy.length` shows that a new array exists, with a value of `3` because `a` held three numbers. Remember that `length` is a field, not a method, so writing `copy.length()` will not compile—the same Java rule from the core notes applies here.

The new slots start at `0`, and the loop fills them with `a[i]`; without the loop, the copy would stay all zeros. `new` allocates the size while you fill the values, so a longer input needs a longer copy—one slot per item—and filling it costs time as well.

#### 3.2 Reverse in place

```text
t = a[left];
a[left] = a[right];
a[right] = t;
```

The first line below prints the length of the copy, and the next two lines print the ends after the reverse. The middle `2` is not printed, though it is still there.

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

Set `n` to `4`. The single loop adds one four times, so the first printed line is `4`, while the nested loops run four times four, giving `16` on the second line. `SpaceDemo` then copies `{1, 2, 3}` into a new array and prints its length, `3`. Finally, the in-place reverse swaps the ends so the array becomes `{3, 2, 1}`, printing `3` and then `1` while the hidden middle stays `2`.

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
