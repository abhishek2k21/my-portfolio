---
title: Binary Search
slug: binary-search
section: dsa
description: Search a sorted list from the middle, and find lower bound, upper bound, and first/last occurrence.
tags: [binary-search, lower-bound]
---

## Why it matters

Linear scan on a sorted array takes `O(n)` time, whereas binary search discards half the range per step to run in `O(log n)`. Here we cover exact search (`lo <= hi`), lower bound (`>= target`), and upper bound (`> target`) for first/last occurrence.

## Definition

Binary search finds a target in a sorted row by jumping to the middle and dropping half on each step—so the list must be in order.

The exact-search window is closed from `lo` to `hi` (both ends included), with `mid = lo + (hi - lo) / 2` to avoid `lo + hi` overflow. If the middle is too small, `lo` becomes `mid + 1`; if it is too large, `hi` becomes `mid - 1`; and if `lo` passes `hi`, the search fails and returns `-1`.

A lower bound is the first index whose value is not smaller than the target, using a half-open window (`lo` included, `hi` excluded). As a quick example, in `{1, 3, 5, 7, 9}`, `7` is at index `3` while `4` is missing, returning `-1`.

:::diagram
title: low, mid, and high
caption: The sorted row is 1, 3, 4, 7, 9 and the target is 7. mid is 4, which is smaller than 7, so the left half including mid is dropped and low moves to 7.
lane: low 1 | 3 | mid 4 | 7 | high 9
lane: low 7 | high 9
:::

## Example

Brute means the first slow approach—scanning the sorted row from the left until hitting the target in `O(n)` time. Better means counting the steps as each check discards half the window. Optimal means naming the tight family: `O(log n)` comparisons and `O(1)` extra space. The lower-bound loop sits in that same optimal family with a different stopping rule, returning the insertion index rather than only an exact hit.

### 1. Half the array

Each step cuts the window roughly in half, keeping only the indexes where the answer can still live—the indexes outside are already ruled out by the sorted order.

#### 1.1 Sorted only

`lo`, `mid`, and `hi` define the active window, and discarding the half that cannot hold the target is legal only because the list is sorted.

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

The first line prints the index of target `7`—in `1, 3, 5, 7, 9`, `7` sits in the fourth slot, which is index `3`—while the second line prints `-1` because `4` is not present.

### 3. Lower bound

A lower bound does not ask for any arbitrary index of the exact value; it asks for the first index whose value is not smaller than the target (`>=`), so equal works and larger also works if equal is absent.

#### 3.1 First fit

This is also the "insert here" index: placing a new value at this spot in a sorted row keeps the order intact. We do not insert in this chapter, only report the index, though the idea is the same.

#### 3.2 hi starts at length

For target `3`, `mid = 2` holds `2 < 3`, so `lo` becomes `3`; next `mid = 3` holds `4`, which is not smaller, so `hi` becomes `3`. When `lo` and `hi` meet, the method returns `3`, the slot of `4`.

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

#### 3.3 Upper bound and first/last occurrence

Picture a sorted shelf with duplicate copies of the same book: `{1, 2, 2, 2, 4}`.
- **Lower bound** (`a[mid] < target`): first index where `a[i] >= target` (for `2`, index `1`).
- **Upper bound** (`a[mid] <= target`): first index where `a[i] > target` (for `2`, index `4`, holding `4`).
- **First & last occurrence**: `first = lower(a, target)` and `last = upper(a, target) - 1` (if `first == a.length` or `a[first] != target`, the target is not present).

```java UpperBoundDemo.java run
public class UpperBoundDemo {
    static int lower(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    static int upper(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // first and last occurrence of 2 in {1, 2, 2, 2, 4}
        int[] a = {1, 2, 2, 2, 4};
        int first = lower(a, 2);
        int up = upper(a, 2);
        int last = up - 1;
        System.out.println(up);
        System.out.println(first);
        System.out.println(last);
    }
}
```

**Expected output**

```output
4
1
3
```

> Remember: binary search tells the truth only on a sorted array. An exact miss is `-1`. In lower and upper bounds, `hi` starts at the length, because the fit can also sit after the end.
## Dry run

On `{1, 3, 5, 7, 9}`, target `7` hits index `3` and `4` returns `-1`. On `{1, 2, 2, 4}`, lower bound gives `1` for `2` and `3` for `3`; on `{1, 2, 2, 2, 4}`, upper bound for `2` is `4`, first is `1`, and last is `3`.

## Common mistakes

- Searching an unsorted row. Half of an unsorted window is not a safe discard.
- Using (lo + hi) / 2 when lo and hi are large. The sum can overflow before the division.
- Setting hi = mid in the exact-match loop, which can spin on the same mid.
- Mixing the two windows. Exact match uses lo <= hi. Lower bound uses lo < hi and returns lo.

## Summary

- **1. Half the array.** The window is the indexes where the answer can still live.
- **2. Find the value.** The job of an exact search is: at which index is this value?
- **3. Lower & upper bound.** Lower bound (`a[mid] < target`) finds the first `>= target`, upper bound (`a[mid] <= target`) finds the first `> target`, and together `first = lower` and `last = upper - 1` give the first and last occurrence.
- Binary search tells the truth only on a sorted array. An exact miss returns `-1`, and in lower/upper bounds `hi` starts at the array length because the fit can sit past the end.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. If the array is unsorted, why can throwing away the right from the middle be wrong? Give one small counterexample.

:::answer
**Answer:** Yes, it can be wrong. Counterexample: in `7, 1, 9, 3, 5` the middle is `9`, and target `5` sits on its right. Because `5 < 9`, binary search throws away the right half (`3, 5`), searches `{7, 1}`, and returns `-1` even though `5` is at index `4`.

```java Dsa06Q1.java run
public class Dsa06Q1 {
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
        // middle is 9, target 5 < 9 so binary search drops the right half and misses 5
        int[] a = {7, 1, 9, 3, 5};
        System.out.println(a[a.length / 2]);
        System.out.println(a[4]);
        System.out.println(search(a, 5));
    }
}
```

**Expected output**

```output
9
5
-1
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

3. On `2, 4, 6, 8, 10` with target `8`, why does the first `mid` see `6`, and why is `lo` equal to `3` after that?

:::answer
**Answer:** The first `mid` is index `2`, value `6`. `6 < 8`, so `lo` becomes `mid + 1`, which is `3`. The row is `2, 4, 6, 8, 10`. `lo = 0` and `hi = 4`. `mid = 0 + (4 - 0) / 2 = 2`.

```java Dsa06Q3.java run
public class Dsa06Q3 {
    public static void main(String[] args) {
        // first mid is index 2, value 6, so lo jumps to 3
        int[] a = {2, 4, 6, 8, 10};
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
6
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
4. [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) — Medium (modified binary search: one half is always sorted, check which half contains target)
5. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — Medium (later, after Binary Search on Answer)
6. [Sqrt(x)](https://leetcode.com/problems/sqrtx/) — Easy
