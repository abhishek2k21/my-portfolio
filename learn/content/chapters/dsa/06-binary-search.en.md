---
title: Binary Search
slug: binary-search
section: dsa
description: Search a sorted list from the middle, and find the first index whose value is not smaller than the target.
tags: [binary-search, lower-bound]
---

## Why it matters

Finding a number in a sorted array can also touch every slot. That is `O(n)`. Binary search asks the middle and throws away half. The same question remains on the part that is left. A long list therefore takes very few checks.

This chapter asks three questions. Why is throwing away half true only on a sorted array? How do `lo`, `mid`, and `hi` shrink the window? When the exact value is found, why return the index, and why `-1` when it is missing? Why is a lower bound different from an exact match, and why does its `hi` start at the length?

There are two programs. The array is `1, 3, 5, 7, 9`. The target `7` is at index `3`. The target `4` is missing, so the answer is `-1`. The second array is `1, 2, 2, 4`. The first index whose value is not smaller than `2` is `1`. The first index whose value is not smaller than `3` is `3`, which holds `4`. Do not treat both as an exact search. The second one looks for the first fit.

## Definition

Binary search finds a target in a sorted row. The list must be in order. You jump to the middle, then drop half.

The exact-search window is closed, from `lo` to `hi`, with both ends included. The middle is `lo + (hi - lo) / 2`, which avoids a `lo + hi` overflow. If the middle is too small, `lo` becomes `mid + 1`. If it is too large, `hi` becomes `mid - 1`. The search fails when `lo` passes `hi`, and this program returns `-1`.

A lower bound is the first index whose value is not smaller than the target. Its window is half-open: `lo` included, `hi` excluded. A tiny example: in `{1, 3, 5, 7, 9}`, `7` is at index `3`. `4` is nowhere, so the answer is `-1`.

:::diagram
title: low, mid, and high
caption: The sorted row is 1, 3, 4, 7, 9 and the target is 7. mid is 4, which is smaller than 7, so the left half including mid is dropped and low moves to 7.
lane: low 1 | 3 | mid 4 | 7 | high 9
lane: low 7 | high 9
:::

## Example

Brute means the first slow way. Here brute scans the sorted row from the left until it hits the target, which is `O(n)`. Better means you count the steps. Each check throws away half the window. Optimal means you name the tight family, such as `O(log n)` comparisons and `O(1)` extra space. The lower-bound loop is that same optimal family with a different stop. It returns the insertion index, not only an exact hit.

### 1. Half the array

Each step cuts the window about in half. The window is the indexes where the answer can still live. The indexes outside cannot, because the order has already forbidden them.

#### 1.1 Sorted only

`lo`, `mid`, and `hi` are the window. You drop the half that cannot hold the target. That drop is legal only because the list is in order.

#### 1.2 lo mid hi

```text
mid = lo + (hi - lo) / 2
```

### 2. Find the value

The job of an exact search is: at which index is this value? If it is nowhere, give a number that cannot be an index.

#### 2.1 Equal

The row is `1, 3, 5, 7, 9`. Walk it from the middle and return the index of an exact hit. On this sample, `7` is a hit at index `3`.

#### 2.2 Missing

```java BinarySearchDemo.java run
public class BinarySearchDemo {
    static int search(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 7));
        System.out.println(search(a, 4));
    }
}
```

**Expected output**

```output
3
-1
```

The first line is the index of target `7`. In the array `1, 3, 5, 7, 9`, `7` is the fourth slot, and counting starts at index `0`, so `3`. The second line is target `4`. It is not present, so `-1`.

### 3. Lower bound

A lower bound does not ask for any index of the exact value. It asks for the first index whose value is not smaller than the target. Not smaller means `>=`. Equal is fine. Larger is also fine, if equal is nowhere.

#### 3.1 First fit

This is also the index of "insert here." If you put a new value at this place in a sorted line, the order will not break. In this chapter we do not insert. We only say the index. The idea is the same.

#### 3.2 hi starts at length

Target `3`: `mid = 2`, value `2`, `2 < 3`, `lo = 3`. Then `mid = 3`, value `4`, `4` is not smaller, `hi = 3`. `lo` and `hi` meet. Return `3`. That is the slot of `4`.

```java LowerBound.java run
public class LowerBound {
    static int lower(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 2, 4};
        System.out.println(lower(a, 2));
        System.out.println(lower(a, 3));
    }
}
```

**Expected output**

```output
1
3
```

> Remember: binary search tells the truth only on a sorted array. An exact miss is `-1`. In a lower bound, `hi` starts at the length, because the fit can also sit after the end.
## Dry run

The row is {1, 3, 5, 7, 9} and the target is 7. The first mid is index 2, value 5, which is too small, so lo becomes 3. The next mid is index 3, value 7, and the method returns 3. A missing target walks until lo passes hi and returns -1. Lower bound on {1, 2, 2, 4} for target 2 returns 1, the first 2. Target 3 falls between 2 and 4, so the method returns 3, the index of 4.

## Common mistakes

- Searching an unsorted row. Half of an unsorted window is not a safe discard.
- Using (lo + hi) / 2 when lo and hi are large. The sum can overflow before the division.
- Setting hi = mid in the exact-match loop, which can spin on the same mid.
- Mixing the two windows. Exact match uses lo <= hi. Lower bound uses lo < hi and returns lo.

## Summary

- **1. Half the array.** The window is the indexes where the answer can still live.
- **2. Find the value.** The job of an exact search is: at which index is this value?
- **3. Lower bound.** A lower bound does not ask for any index of the exact value.
- binary search tells the truth only on a sorted array. An exact miss is `-1`. In a lower bound, `hi` starts at the length, because the fit can also sit after the end.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. If the array is unsorted, why can throwing away the left from the middle be wrong? Give one small counterexample.

:::answer
**Answer:** Yes, it can be wrong. Counterexample: in `7, 1, 9, 3, 5` the middle is `9`, and target `1` sits on its left. Index `2` holds `9`. Throw away the left and indexes `0` and `1` go with it, including the `1`.

```java Dsa06Q1.java run
public class Dsa06Q1 {
    public static void main(String[] args) {
        // middle is 9, and 1 sits on its left
        int[] a = {7, 1, 9, 3, 5};
        int mid = a.length / 2;
        System.out.println(a[mid]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
9
1
```
:::

2. Why is `lo + (hi - lo) / 2` kept different from `(lo + hi) / 2`, when they are the same on a short list?

:::answer
**Answer:** On a short list both forms give `2`. On large indexes `lo + hi` becomes `-794967296`, while the safe form stays `1750000000`. With `lo = 0` and `hi = 4` the sum is small, and half of it is `2`.

```java Dsa06Q2.java run
public class Dsa06Q2 {
    public static void main(String[] args) {
        // short indexes agree; large indexes overflow the sum
        int slo = 0;
        int shi = 4;
        System.out.println((slo + shi) / 2);
        System.out.println(slo + (shi - slo) / 2);
        int lo = 1500000000;
        int hi = 2000000000;
        System.out.println(lo + hi);
        System.out.println(lo + (hi - lo) / 2);
    }
}
```

**Expected output**

```output
2
2
-794967296
1750000000
```
:::

3. On target `7`, why does the first `mid` see `5`, and why is `lo` equal to `3` after that?

:::answer
**Answer:** The first `mid` is index `2`, value `5`. `5 < 7`, so `lo` becomes `mid + 1`, which is `3`. The row is `1, 3, 5, 7, 9`. `lo = 0` and `hi = 4`. `mid = 0 + (4 - 0) / 2 = 2`.

```java Dsa06Q3.java run
public class Dsa06Q3 {
    public static void main(String[] args) {
        // first mid is index 2, value 5, so lo jumps to 3
        int[] a = {1, 3, 5, 7, 9};
        int lo = 0;
        int hi = 4;
        int mid = lo + (hi - lo) / 2;
        System.out.println(a[mid]);
        System.out.println(mid);
        lo = mid + 1;
        System.out.println(lo);
    }
}
```

**Expected output**

```output
5
2
3
```
:::

## Interview Q&A

:::qa
When is binary search faster than a linear scan, and when is it not?
---
On a sorted array, and on a large `n`, it is faster, because each check removes half. On a million items the checks are around twenty. A linear scan looks at every slot. That is the win.
:::

:::qa
Why does leaving mid inside the window create an infinite loop?
---
The next `mid` comes from the same `lo` and `hi`. If neither pointer changed, `mid` stays the same. The condition is the same again. The loop never makes `lo <= hi` false. The program sticks. That is why, on a failure, the exact search uses `lo = mid + 1` or `hi = mid - 1`.
:::

:::qa
What is the difference between returning an index and returning a value?
---
An index says where the value is. The value is what you searched for. `7` is at index `3`. The method gives `3`. Giving `7` hands the caller their own thing back, and that number can also look like a broken index. On a miss there is no value. The index signal is `-1`.
:::

:::qa
When does a lower bound give a better answer than an exact search on duplicates?
---
When you need the start of a run. In `2, 2`, the first `2` is at index `1` on this array `1, 2, 2, 4`. An exact search can also give index `2`, depending on `mid`. Both indexes hold the value `2`. The question "where did it appear first" accepts only one index.
:::

:::qa
Why should the place hi = a.length not be read?
---
That index is outside the array. `a[a.length]` crashes. `hi` is an edge there, not a slot. The loop is `lo < hi` so that `mid` does not reach that edge while the window is emptying. When `lo == hi == length`, you return. You do not read.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Binary Search](https://leetcode.com/problems/binary-search/) — Easy
2. [Search Insert Position](https://leetcode.com/problems/search-insert-position/) — Easy
3. [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) — Medium
4. [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) — Medium
5. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — Medium
6. [Sqrt(x)](https://leetcode.com/problems/sqrtx/) — Easy
