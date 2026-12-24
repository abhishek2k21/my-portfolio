---
title: Sorting
slug: sorting
section: dsa
description: Bubble sort swaps neighbours, merge sort splits and joins, and Arrays.sort is the everyday sort.
tags: [sorting, bubble, merge]
---

## Why it matters

Sorting means putting numbers into a single order—here, increasing from small on the left to large on the right. You already know loops, arrays, and the base case of recursion, and a sort puts all three to work on one job.

This chapter asks three questions: why bubble sort leaves a sorted tail after swapping neighbours, why merge sort splits the list in half and how it joins two sorted parts, and when to call `Arrays.sort` versus writing your own sort.

There are three programs: bubble sort turns `{4, 1, 3, 2}` into `{1, 2, 3, 4}` and prints indexes `0`, `1`, and `3` (`1`, `2`, `4`); merge sort sorts `{5, 1, 4, 2}` and prints the first (`1`) and last (`5`); and `Arrays.sort` on `{9, 2, 7}` prints `2` and `9`. The middle numbers are still there—just not printed—so write the full array on paper as you trace.

On a short list all three sorts feel equally fast, whereas the gap shows up on a large `n`: bubble uses nested loops, merge keeps cutting the list in half, and you should use the library sort whenever the job is simply to get it done.

## Definition

Sorting puts values into order. Bubble sort swaps neighbours until a pass makes no new swap, merge sort splits the row, sorts the halves, and merges them using an extra buffer, and quick sort picks a pivot and partitions the row around it.

As a quick example, bubble sort swaps `4` and `1` in `{4, 1}` to leave `{1, 4}`, while `Arrays.sort` is the library sort to use when a problem does not ask you to implement a particular algorithm.

## Example

Brute means the first slow approach—here, bubble sort with repeated neighbour swaps and `O(n²)` comparisons. Better means counting the steps: merge sort guarantees `O(n log n)` time at the cost of `O(n)` extra buffer space. Optimal means naming the tight family, `O(n log n)`, which in everyday Java is `Arrays.sort` unless an interviewer asks for the partition story. Quick sort tells that story: its average is `O(n log n)`, though a bad pivot on an already sorted row can degrade toward `O(n²)`.

### 1. Bubble sort

Bubble sort's rule is simple: look at two neighbors, and if the left one is larger, swap them. This `if` does not worry about the rest of the list—the loops simply repeat this rule until the tail is sorted.

#### 1.1 Swap neighbours

```text
t = a[j]
a[j] = a[j + 1]
a[j + 1] = t
```

#### 1.2 The sorted tail

```java BubbleSort.java run
public class BubbleSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {4, 1, 3, 2};
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
2
4
```

### 2. Merge sort

Merge sort does not keep pulling neighbors; instead, it breaks the list down until one element remains—which is already sorted—and then joins two sorted parts.

#### 2.1 Split

Splitting `{5, 1, 4, 2}` recursively reaches the sorted halves `1, 5` and `2, 4`, and joining them writes `1, 2, 4, 5`.

#### 2.2 Merge two halves

```text
while both halves have items, take the smaller head
copy what is left in the other half
write tmp back into a
```

```java MergeSortDemo.java run
public class MergeSortDemo {
    static void merge(int[] a, int l, int m, int r, int[] tmp) {
        int i = l, j = m + 1, k = l;
        while (i <= m && j <= r) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else tmp[k++] = a[j++];
        }
        while (i <= m) tmp[k++] = a[i++];
        while (j <= r) tmp[k++] = a[j++];
        for (int t = l; t <= r; t++) a[t] = tmp[t];
    }
    static void sort(int[] a, int l, int r, int[] tmp) {
        if (l >= r) return;
        int m = (l + r) / 2;
        sort(a, l, m, tmp);
        sort(a, m + 1, r, tmp);
        merge(a, l, m, r, tmp);
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {5, 1, 4, 2};
        sort(a, 0, a.length - 1, new int[a.length]);
        System.out.println(a[0]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
5
```

After `5, 1, 4, 2` is sorted, the array is `1, 2, 4, 5`: the first line prints the first slot (`1`) and the second prints the last slot (`5`), while `a[1] = 2` and `a[2] = 4` stay hidden.

### 3. The library

Writing your own sort is for understanding, whereas everyday code calls the library—in Java, `Arrays.sort`.

#### 3.1 Arrays.sort

```java BuiltInSort.java run
import java.util.Arrays;
public class BuiltInSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {9, 2, 7};
        Arrays.sort(a);
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
2
9
```

After `9, 2, 7` is sorted, the array becomes `2, 7, 9`, so the first line prints the smallest value (`2`) and the second prints the largest (`9`), while `7` sits at index `1` in your trace.

#### 3.2 When to write your own

Do not call bubble sort "wrong"—think of it as the sort for learning, merge sort as the fast sort for understanding, and `Arrays.sort` as the sort for the job. Each has a different aim, so do not pile all three into one question.

> Remember: bubble swaps neighbors and leaves a sorted tail, merge joins two sorted halves using `tmp`, and on a working `int` array you should call `Arrays.sort`.

Close your trace of four numbers only when the hidden middle slots are also in order—short output lines should never hide half a sort.

#### 4.2 Average and the worst case

```java QuickSortDemo.java run
public class QuickSortDemo {
    static int compares;
    static void sort(int[] a, int l, int r) {
        if (l >= r) return;
        int pivot = a[r];
        int i = l;
        for (int j = l; j < r; j++) {
            compares++;
            if (a[j] <= pivot) {
                int t = a[i];
                a[i] = a[j];
                a[j] = t;
                i++;
            }
        }
        int t = a[i];
        a[i] = a[r];
        a[r] = t;
        sort(a, l, i - 1);
        sort(a, i + 1, r);
    }
    static int run(int[] src) {
        compares = 0;
        int[] a = src.clone();
        sort(a, 0, a.length - 1);
        return compares;
    }
    public static void main(String[] args) {
        // last element is the pivot; count compares on two shapes
        int[] mixed = {5, 1, 4, 2, 8};
        sort(mixed, 0, mixed.length - 1);
        System.out.println(mixed[0] + " " + mixed[2] + " " + mixed[4]);
        System.out.println(run(new int[]{1, 2, 3, 4}));
        System.out.println(run(new int[]{3, 1, 4, 2}));
    }
}
```

**Expected output**

```output
1 4 8
6
4
```

> Keep this: the average is `O(n log n)` when the pivot cuts in half. The worst is `O(n^2)` when the pivot settles at the edge every time, as with sorted input and a last pivot. The space is the stack depth, average `O(log n)`, worst `O(n)`.

## Dry run

Bubble sort starts at `{4, 1, 3, 2}` and swaps neighbours until it reaches `{1, 2, 3, 4}`, printing indexes `0`, `1`, and `3` (`1`, `2`, and `4`) while index `2` holds `3`. `Arrays.sort` on `{9, 2, 7}` prints the ends `2` and `9`, and quick sort prints three slots of its mixed row (`1 4 8`) followed by the comparison counts `6` and `4` returned by `run`.

## Common mistakes

- Forgetting the inner bound length - 1 - i, so bubble sort rereads values that are already in place.
- Merging without the temporary buffer, so one half overwrites the other.
- Using a strict < in a merge when equal keys must keep their order. This merge uses <= so the left equal wins.
- Assuming quick sort is always O(n log n). The pivot choice is part of the cost.

## Summary

- **1. Bubble sort.** This `if` does not worry about the rest of the list.
- **2. Merge sort.** Merge sort does not keep pulling neighbors.
- **4. Quick sort.** Quick sort moves one element to its final place and splits the rest into two parts.
- Bubble swaps neighbors and leaves the tail, merge joins two sorted parts using `tmp`, and on a working `int` array you should write `Arrays.sort`.
- The average is `O(n log n)` when the pivot cuts in half, while the worst case is `O(n^2)` when the pivot settles at the edge every time (as with sorted input and a last-element pivot). The space is the stack depth: average `O(log n)`, worst `O(n)`.

## Practice

1. What is the array after the first pass of `4, 1, 3, 2`? Why does `4` reach the last slot?

:::answer
**Answer:** After the first pass the line is `1, 3, 2, 4`. `4` reaches the last slot by neighbour swaps. At `j = 0`, `4 > 1`, swap, and the line is `1, 4, 3, 2`.

```java Dsa05Q1.java run
public class Dsa05Q1 {
    public static void main(String[] args) {
        // one neighbour pass pushes 4 to the end
        int[] a = {4, 1, 3, 2};
        for (int j = 0; j < a.length - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
3
2
4
```
:::

2. Why does the inner loop go to `a.length - 1 - i`? If you remove `- i`, does the sort become wrong, or only slow?

:::answer
**Answer:** Removing `- i` does not make the sort wrong. It only makes it slower. The bounded run does `6` checks and the unbounded run does `12`. Both end at `1 ... 4`. `length - 1` exists because the body reads `j` and `j + 1`.

```java Dsa05Q2.java run
public class Dsa05Q2 {
    static int checks(int[] a, boolean skipTail) {
        int seen = 0;
        for (int i = 0; i < a.length; i++) {
            int limit = skipTail ? a.length - 1 - i : a.length - 1;
            for (int j = 0; j < limit; j++) {
                seen++;
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        return seen;
    }
    public static void main(String[] args) {
        // both finish sorted; the tail bound only cuts checks
        int[] withBound = {4, 1, 3, 2};
        int[] noBound = {4, 1, 3, 2};
        System.out.println(checks(withBound, true));
        System.out.println(checks(noBound, false));
        System.out.println(withBound[0]);
        System.out.println(withBound[3]);
        System.out.println(noBound[0]);
        System.out.println(noBound[3]);
    }
}
```

**Expected output**

```output
6
12
1
4
1
4
```
:::

3. Why does merge return when `l >= r`? What is left to sort in one element?

:::answer
**Answer:** Merge returns when `l >= r` because one index, or an empty range, is not worth a split. One element has nothing left to sort. `l = 2, r = 2` is a single slot. It is already in order.

```java Dsa05Q3.java run
public class Dsa05Q3 {
    static String decide(int l, int r) {
        if (l >= r) return "stop";
        return "split";
    }
    public static void main(String[] args) {
        // one index has nothing left to split
        System.out.println(decide(2, 2));
        System.out.println(decide(0, 3));
    }
}
```

**Expected output**

```output
stop
split
```
:::

## Interview Q&A

:::qa
Why is bubble sort called O(n^2) when the tail gets smaller on every pass?
---
The saving from the tail drops the constant and the smaller terms. The comparisons are still about `n + (n - 1) + ... + 1`. The large term of that sum is `n^2`. The complexity chapter said the same thing: the term that grows fastest becomes the name. On four elements this looks small.
:::

:::qa
How does merge sort connect to the recursion chapter?
---
`sort` calls itself on two smaller ranges. The base case is `l >= r`, where there is nothing left to break. Each call trusts that the smaller range will come back sorted. Then it merges the two ranges and builds its own answer. This is the same "smaller question, then combine." The difference is the shrink.
:::

:::qa
Why can bubble and merge look different on equal elements?
---
Bubble swaps on `>`, not on `>=`. Equal neighbors stay where they are. Merge takes the left one first on `<=`. Both lean toward stable behaviour in this short code. The mutual order of two equal numbers does not change the value of the result.
:::

:::qa
Why does Arrays.sort not give a new array?
---
This method works like `void` on your array. It changes the values inside. The variable `a` keeps pointing at the same object. You do not receive a new reference. So do not write `a = Arrays.sort(a)`. That will not compile, because no array is being returned for the assignment.
:::

:::qa
How should a bubble trace be shown in an interview?
---
Write the whole array after every swap, not only the final order. From `4, 1, 3, 2` to `1, 4, 3, 2`, then `1, 3, 4, 2`, then `1, 3, 2, 4`. Then the second pass is `1, 2, 3, 4`. Circle the tail separately, so it is visible why the inner loop got smaller.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Sort an Array](https://leetcode.com/problems/sort-an-array/) — Medium
2. [Sort Colors](https://leetcode.com/problems/sort-colors/) — Medium
3. [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) — Easy
4. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium
5. [Largest Number](https://leetcode.com/problems/largest-number/) — Medium
6. [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/) — Easy
