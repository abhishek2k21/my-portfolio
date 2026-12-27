---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: How the work grows when the input grows, and the family name Big O gives that growth. Extra memory is separate from the input.
tags: [big-o, time, space]
---

## Why it matters

You have already run loops and built arrays. The first question here is how much work the code does when the input grows, because a short list can feel fast while a hundred thousand numbers can stall the same program.

We will not look at the clock, because a fast and slow laptop execute the same shape of steps. Treat `n` as the input size and count how steps and extra memory grow with `n`—count by hand first, match the output, and name the complexity afterwards.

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

`O(log n)` arrives later with binary search, so three names are enough for now—just do not mix them up. Reading one slot is not quadratic, and two sequential `O(n)` loops (`O(n) + O(n) = O(2n)`) still stay linear `O(n)`; the name comes from the shape of the loops, not from the file name.

#### 2.2 Drop constants and smaller terms

Think of Big O as zooming out: `16` and `20` are not the same number, yet on a large input both still grow like a square. Learn the exact shape from a small sample, and choose the Big O name from a large `n`.

#### 2.3 Case (best / average / worst) vs Bound (`O` / `Ω` / `Θ`)

Case and bound are two separate axes—do not mix them up:
- **Case** picks *which input* we analyze: **best** (luckiest input), **average** (typical input), or **worst** (hardest input).
- **Bound** describes *how tightly* we bound the step count: **`O`** (upper bound, at most), **`Ω`** (lower bound, at least), and **`Θ`** (tight bound, when upper and lower match).

Every case can have its own `O`, `Ω`, and `Θ`. Take linear search for a key in `n` boxes:

| Case (which input) | `Ω` (at least) | `O` (at most) | `Θ` (tight) |
| --- | --- | --- | --- |
| Best (first box) | `Ω(1)` | `O(1)` | `Θ(1)` |
| Average (middle) | `Ω(n)` | `O(n)` | `Θ(n)` |
| Worst (last / missing) | `Ω(n)` | `O(n)` | `Θ(n)` |
| Overall (any input) | `Ω(1)` | `O(n)` | — (best ≠ worst) |

> Remember: case (best/average/worst) and bound (`O`/`Ω`/`Θ`) are orthogonal. One loop is `O(n)`, two sequential loops are also `O(n)`, a full nested loop is `O(n^2)`, and fixed variables are `O(1)`.

### 3. Space

Time is a count of steps, whereas space is a count of extra memory. Since the caller has already provided the input array, we do not count that as extra—extra space is only what your code allocates on top of the input.

#### 3.1 An extra array

Printing `copy.length` shows a new `3`-slot array (`length` is a field, not a method). `new` allocates `0`-filled slots and the loop fills them, costing `O(n)` extra memory and `O(n)` time as the input grows.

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

At `n = 4`, the single loop prints `4` and the nested loops print `16`. `SpaceDemo` copies `{1, 2, 3}` (printing length `3`), then reverses in place to `{3, 2, 1}`, printing `3` and `1` while the middle stays `2`.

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
- **One slot & sequential loops.** Reading index `0` does not grow with `n` (`O(1)`). Two sequential `O(n)` loops are still linear `O(n)` because the constant `2` drops; case (best, average, worst) and bound (`O` upper, `Ω` lower, `Θ` tight) are separate axes, and when best and worst share a family (e.g. array sum) you get a single overall `Θ(n)` bound.

## Practice

1. On `n = 6`, why does the single loop give `6`, and why does the nested loop not give `12`?

:::answer
**Answer:** The single loop prints `6`. The nested loop prints `36`. `12` is only `6 + 6`, and that is the wrong total. Set `n` to `6`. The single counter moves with `i` through `0` to `5`, one increment each time, totaling `6`. The nested counter is a grid: six outer steps, and six inner steps on each of them (`6 * 6 = 36`).

```java Dsa01Q1.java run
public class Dsa01Q1 {
    public static void main(String[] args) {
        // one pass over n, then n fresh inner passes
        int n = 6;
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
6
36
12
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
`new int[a.length]` allocates `n` slots, so it is `O(n)` extra space. The in-place reverse only keeps `left`, `right`, and `t`—three fixed variables, which is `O(1)` extra space.
:::

:::qa
When does dropping a constant become a bad decision?
---
When two algorithms sit in the same family: if both are `O(n)`, `n` vs `10n` matters on a real machine. When comparing different families like `O(n)` vs `O(n^2)`, dropping constants is right.
:::

:::qa
When is it fine to spend more space in order to spend less time?
---
When you are repeating the same work and can store the result—like prefix sums in the next chapter, where one `O(n)` array turns every range query into an `O(1)` subtraction, or when you must not overwrite the original data.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy (later, after ch05/ch09)
2. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy (later, after ch07/ch09)
3. [Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Easy (later, after ch3)
4. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Medium (later, after ch2)
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy (later, after ch4/DP)
6. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) — Easy (later, after ch4/DP)
