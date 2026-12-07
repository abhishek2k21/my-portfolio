---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: What Big O means, one loop versus a nested loop, and extra space versus in-place work.
tags: [big-o, time, space]
---

## Why it matters

Abhishek, you have already run loops, and you have already built arrays. The first question in data structures and algorithms is not whether the code runs. The question is how much work the code does when the input grows. A program that feels pleasant on a short list can stall on a hundred thousand numbers.

This chapter asks three questions. How many steps does one loop take, and why does a nested loop become so much larger? How does Big O name those steps, and why do the smaller terms disappear? What is the difference in memory between an extra array and an in-place reverse?

We will not look at the clock. A fast laptop and a slow laptop keep the same shape of steps. We treat `n` as the size of the input and we count. When `n` changes, the way the count changes is the complexity.

There are two programs. The first prints the count of one loop and the count of a nested loop. The second builds a copy, then reverses the same array. Count the numbers by hand first. Then match them with the output. Put the name on afterwards. The work should be visible before the label.

## Definition

Time complexity is how the work grows when the input grows. Space complexity is the extra memory you allocate, not the input itself. Big O keeps the term that dominates. One loop over n items is O(n). A loop inside a loop over the same n is O(n²). A constant number of variables is O(1) extra space.

## Example

Brute force here is a feeling: the sample looked fast, so the idea must be fine. The better step counts the work, the way OpCount does, one loop against a square of loops. The optimal description drops constants and lower terms and names the family: O(1), O(log n), O(n), O(n log n), or O(n²). You pick a tool only after that name is honest.

### 1. Counting the work

Complexity is not a feeling. It is a count. You may think "this loop is small," but the computer does not see your feeling. It sees how many times the body ran.

#### 1.1 One loop

A loop is straight when each element is visited once. If there are `n` items, the body runs `n` times. Double the size of the array, and this work roughly doubles. That is a straight relationship. That is why we call it linear.

```text
for (int i = 0; i < n; i++) single++;
```

Think of one IRCTC coach. A clerk walks the coach once and marks each passenger once. The coach got longer, so the walk got longer by the same amount. That is the single loop. It is not a search of every train.

#### 1.2 Nested loops

```text
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) nested++;
}
```

Both counts below use the same `n`. The first line is the single loop. The second line is the nested loop. They sit in different variables so that one does not overwrite the other.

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

A count can be exact. The name belongs to the family. Big O is that family. We ask: when `n` is very large, which term wins?

#### 2.1 O(1) O(n) O(n^2)

`O(n)` is a line that grows with the input. The single loop above is this family. Double `n`, and the steps double. Reading an array once, copying it once, or summing it once all sit in this family when each element does a constant amount of work.

#### 2.2 Drop constants and smaller terms

> Remember: Big O is not an exact step count. It is the name of the growth. One loop is `O(n)`. A full nested loop is `O(n^2)`. Fixed variables are `O(1)`.

### 3. Space

Time is a count of steps. Space is a count of extra memory. The caller has already given the input array. We often do not call that extra. Extra is what your code asks for on top of the input.

#### 3.1 An extra array

Printing `copy.length` shows that the new tray exists. The value is `3` because `a` held three numbers. `length` is a field, not a method. Do not write `copy.length()`. That will not compile. The same Java rule from the core notes is still the rule here.

IRCTC keeps a second copy of a waiting list so the original order stays available for another desk. The second list has one slot per passenger. Longer list, longer copy. That is the extra array. It is not a statement about IRCTC storage.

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

Set n to 4. The single loop adds one, four times, so the first printed line is 4. The nested loops run four times four, so the second line is 16. SpaceDemo then copies {1, 2, 3} into a new array and prints that length, 3. The in-place reverse swaps the ends, so the array becomes {3, 2, 1}. The program prints the new ends, 3 and then 1. The hidden middle is still 2.

## Common mistakes

- Calling a nested loop O(n) because each inner step looks small.
- Counting the input array as extra space. Extra space is the copy, the recursion stack, or the map.
- Dropping the loop bound. n = 4 gives 16 inner steps, and n = 10 gives 100.
- Reversing past the middle. Once left meets right, another swap undoes the reverse.

## Summary

- **1. Counting the work.** You may think "this loop is small," but the computer does not see your feeling.
- **2. Big O names.** We ask: when `n` is very large, which term wins?
- **3. Space.** The caller has already given the input array.
- Big O is not an exact step count. It is the name of the growth. One loop is `O(n)`. A full nested loop is `O(n^2)`. Fixed variables are `O(1)`.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. On `n = 4`, why does the single loop give `4`, and why does the nested loop not give `8`?

:::answer
**Answer:** The single loop prints `4`. The nested loop prints `16`. `8` is only `4 + 4`. Set `n` to `4`. The single counter moves with `i` through `0`, `1`, `2`, and `3`. One increment each time. The total is `4`. The nested counter is a grid.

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
An exact count says how many times the body ran at this `n`. In `OpCount` those numbers are `4` and `16`. Big O is the family name of that count when `n` is large. The single loop is `O(n)`. The nested one is `O(n^2)`.
:::

:::qa
Why is a nested loop not always O(n^2)?
---
It is `O(n^2)` when both loops go up to the size of the input. If the inner loop always runs three times, no matter what `n` is, that inner loop is a constant. The outer one is `n`. Together the work is still `O(n)`. The three inner lines are constant.
:::

:::qa
How do you separate O(1) space from O(n) space with the reverse example?
---
The copy part does `new int[a.length]`. The number of slots matches the input. Double the input and the extra slots double too. That is `O(n)` extra space. The `copy.length` line of `3` is showing that tray. The reverse keeps `left`, `right`, and `t`. Those three names do not grow with `n`.
:::

:::qa
When does dropping a constant become a bad decision?
---
When two algorithms sit in the same family. If both are `O(n)`, the gap between `n` and `10n` will show on a real machine. Bring the constant back then. Big O hid it because we were comparing families. When one algorithm is `O(n)` and the other is `O(n^2)`, do not let a constant change the decision.
:::

:::qa
When is it fine to spend more space in order to spend less time?
---
When you are doing the same work again and again and you can keep the result. Prefix sums will do that in the next chapter. Build one extra array, and then each range comes out with one subtraction. Extra `O(n)` space, and the later questions get faster.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
2. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
3. [Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Easy
4. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Medium
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
6. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) — Easy
