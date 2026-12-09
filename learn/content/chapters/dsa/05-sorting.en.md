---
title: Sorting
slug: sorting
section: dsa
description: Bubble sort swaps neighbours, merge sort splits and joins, and Arrays.sort is the everyday sort.
tags: [sorting, bubble, merge]
---

## Why it matters

Sorting means putting numbers into one order. Here the order increases. Small on the left. Large on the right. You know loops and arrays, and you know the base case of recursion. A sort puts all three to work on one job.

This chapter asks three questions. Why does bubble sort leave a sorted tail after swapping neighbours? Why does merge sort cut the list in half, and how does it join two sorted parts? When should you write `Arrays.sort`, and when should you write your own sort?

There are three programs. Bubble turns `{4, 1, 3, 2}` into `{1, 2, 3, 4}` and prints indexes `0`, `1`, and `3`. Those lines are `1`, `2`, and `4`. Merge sorts `{5, 1, 4, 2}` and prints the first `1` and the last `5`. `Arrays.sort` on `{9, 2, 7}` prints the first `2` and the last `9`. The middle numbers are not gone. They are not printed. Write the full line on paper and run it.

On a short list the three sorts feel equally fast. The gap shows on a large `n`. Bubble is nested loops. Merge keeps cutting the list in half. Use the library when the job is to finish.

## Definition

Sorting puts values in order. Bubble sort swaps neighbours until a pass makes no new swap. Merge sort splits the row, sorts the halves, and merges them with an extra buffer. Quick sort picks a pivot and partitions the row around it.

A tiny example: bubble swaps `4` and `1` in `{4, 1}` and leaves `{1, 4}`. `Arrays.sort` is the library sort you use when the problem does not ask you to show a particular method.

## Example

Brute means the first slow way. Here brute is bubble sort: repeated neighbour swaps and `O(n²)` comparisons. Better means you count the steps. Merge sort promises `O(n log n)` time and spends `O(n)` extra space on the buffer. Optimal means you name the tight family, such as `O(n log n)`. In ordinary Java that choice is `Arrays.sort`, unless the interviewer asked for the partition story. Quick sort is that story. The average is `O(n log n)`. A bad pivot on an already sorted row can fall toward `O(n²)`.

### 1. Bubble sort

The rule of bubble is small. Look at two neighbors. If the left one is larger, swap them. This `if` does not worry about the rest of the list. The loops run this rule again and again.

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

Merge sort does not keep pulling neighbors. It breaks the list until one element remains. One element is already sorted. Then it joins two sorted parts.

#### 2.1 Split

One split of `{5, 1, 4, 2}` reaches the sorted halves `1, 5` and `2, 4`. The join writes `1, 2, 4, 5`.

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

After `5, 1, 4, 2` is sorted, it is `1, 2, 4, 5`. The first line is the first slot. The second line is the last slot. `a[1]` is `2`. `a[2]` is `4`. Neither is in the output.

### 3. The library

Your own sort is for understanding. Everyday code calls the library. Java has `Arrays.sort`.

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

After `9, 2, 7` is sorted, it is `2, 7, 9`. The first line is the smallest. The second line is the largest. The value at index `1` is `7`. Keep it in the trace.

#### 3.2 When to write your own

Do not call bubble "wrong." Call it "the sort for learning." Call merge "the fast sort for understanding." Call `Arrays.sort` "the sort for the job." The three have different aims. Do not pile all three onto one question in one file.

> Remember: bubble swaps neighbors and leaves the tail. Merge joins two sorted parts, so it needs `tmp`. On a working `int` array, write `Arrays.sort`.

Close the trace of four numbers only when the hidden middle slots are also correct. The short output lines should not show you half a sort.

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

Bubble sort starts at {4, 1, 3, 2}. Neighbour swaps walk it to {1, 2, 3, 4}. The program prints index 0, index 1, and index 3: 1, then 2, then 4. The hidden index 2 is 3. Arrays.sort on {9, 2, 7} prints the new ends 2 and 9. Quick sort's first line prints three slots of its mixed row, 1 4 8, then the two numbers its run method returns, 6 and 4.

## Common mistakes

- Forgetting the inner bound length - 1 - i, so bubble sort rereads values that are already in place.
- Merging without the temporary buffer, so one half overwrites the other.
- Using a strict < in a merge when equal keys must keep their order. This merge uses <= so the left equal wins.
- Assuming quick sort is always O(n log n). The pivot choice is part of the cost.

## Summary

- **1. Bubble sort.** This `if` does not worry about the rest of the list.
- **2. Merge sort.** Merge sort does not keep pulling neighbors.
- **4. Quick sort.** Quick sort moves one element to its final place and splits the rest into two parts.
- bubble swaps neighbors and leaves the tail. Merge joins two sorted parts, so it needs `tmp`. On a working `int` array, write `Arrays.sort`.
- the average is `O(n log n)` when the pivot cuts in half. The worst is `O(n^2)` when the pivot settles at the edge every time, as with sorted input and a last pivot. The space is the stack depth, average `O(log n)`, worst `O(n)`.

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
