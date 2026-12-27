---
title: Sorting
slug: sorting
section: dsa
description: Bubble sort swaps neighbours, merge sort splits and joins, and Arrays.sort is the everyday sort.
tags: [sorting, bubble, merge]
---

## Why it matters

Sorting puts values into increasing order. Here we cover bubble sort (with `swapped` for `O(n)` best case), merge sort (`O(n log n)`), quick sort partition, selection/insertion sort, and `Arrays.sort` with `Comparator`.

On a short list they all look fast; on large `n`, `O(n²)` vs `O(n log n)` decides whether your code finishes in time.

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

#### 1.2 The sorted tail and early exit

Adding a `swapped` flag lets the loop stop as soon as a full pass makes no swaps—so bubble sort has an **`O(n)` best case** on an already-sorted array, while its average and worst cases stay `O(n²)`.

```java BubbleSort.java run
public class BubbleSort {
    public static void main(String[] args) {
        // lesson sample with early-exit swapped flag
        int[] a = {4, 1, 3, 2};
        for (int i = 0; i < a.length; i++) {
            boolean swapped = false;
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                    swapped = true;
                }
            }
            if (!swapped) break;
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
        int m = l + (r - l) / 2;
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

#### 3.2 Custom order with Comparator

`Arrays.sort(int[])` sorts primitives in ascending order. When you need a custom order—such as sorting `Integer[]` in reverse or sorting `int[][]` pairs by their first column—pass a `Comparator`: `Arrays.sort(pairs, (x, y) -> Integer.compare(x[0], y[0]))`. Use `Integer.compare` instead of `x[0] - y[0]` so large values cannot overflow.

#### 3.3 When to write your own

Do not call bubble sort "wrong"—think of it as the sort for learning, merge sort as the fast sort for understanding, and `Arrays.sort` as the sort for the job. Each has a different aim, so do not pile all three into one question.

> Remember: bubble swaps neighbors and exits early in `O(n)` on sorted input via `swapped`, merge joins two sorted halves using `tmp`, and on a working `int` array you should call `Arrays.sort`.

Close your trace of four numbers only when the hidden middle slots are also in order—short output lines should never hide half a sort.

### 4. Quick sort

#### 4.1 How partition works

Quick sort picks one element as a **pivot** (here the last element `a[r]`), like a height line. Keep a boundary `i` marking where elements `<= pivot` end. Walk `j` from `l` to `r - 1`: whenever `a[j] <= pivot`, swap it with `a[i]` and advance `i`. Finally, swap the pivot `a[r]` into `a[i]`—now everything left of `i` is `<= pivot`, everything right is `> pivot`, and the pivot sits in its final sorted slot.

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

### 5. Selection and Insertion sort

#### 5.1 Selection vs Insertion

- **Selection sort**: repeatedly finds the minimum in the unsorted suffix and swaps it to the front. It always takes `O(n²)` comparisons (even in the best case), though it makes only `O(n)` swaps.
- **Insertion sort**: like sorting playing cards in your hand—pick the next element and slide it left into the already-sorted prefix. Its best case on nearly sorted data is `O(n)` and it is stable, while its worst case is `O(n²)`.

```java SelectionInsertionDemo.java run
import java.util.Arrays;
public class SelectionInsertionDemo {
    static void selectionSort(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] < a[minIdx]) minIdx = j;
            }
            int t = a[i];
            a[i] = a[minIdx];
            a[minIdx] = t;
        }
    }
    static void insertionSort(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int key = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > key) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = key;
        }
    }
    public static void main(String[] args) {
        // selection and insertion sort on {4, 1, 3, 2}
        int[] s = {4, 1, 3, 2};
        selectionSort(s);
        System.out.println(Arrays.toString(s));
        int[] ins = {4, 1, 3, 2};
        insertionSort(ins);
        System.out.println(Arrays.toString(ins));
    }
}
```

**Expected output**

```output
[1, 2, 3, 4]
[1, 2, 3, 4]
```

## Dry run

Bubble sort turns `{4, 1, 3, 2}` into `{1, 2, 3, 4}` (printing `1, 2, 4`); merge sort prints `1` and `5` for `{5, 1, 4, 2}`; `Arrays.sort` prints `2` and `9` for `{9, 2, 7}`; quick sort prints `1 4 8` followed by comparison counts `6` and `4`; and `SelectionInsertionDemo` sorts `{4, 1, 3, 2}` into `[1, 2, 3, 4]` with both algorithms.

## Common mistakes

- Forgetting the inner bound length - 1 - i, so bubble sort rereads values that are already in place.
- Merging without the temporary buffer, so one half overwrites the other.
- Using a strict < in a merge when equal keys must keep their order. This merge uses <= so the left equal wins.
- Assuming quick sort is always O(n log n). The pivot choice is part of the cost.

## Summary

- **1. Bubble sort.** With `swapped`, best case on sorted input is `O(n)`; otherwise `O(n²)`.
- **2. Merge sort.** Splits in half and merges via `tmp` in `O(n log n)`.
- **3. Library & Comparator.** Use `Arrays.sort` for `int[]`, and a `Comparator` (`Integer.compare`) for custom order.
- **4. Quick sort.** Partitions around a pivot: average `O(n log n)`, worst `O(n²)`, stack space `O(log n)` / `O(n)`.
- **5. Selection & Insertion.** Selection always takes `O(n²)` comparisons (`O(n)` swaps); Insertion has an `O(n)` best case on nearly sorted data.

## Practice

1. What is the array after the first pass of `6, 2, 5, 3`? Why does `6` reach the last slot?

:::answer
**Answer:** After the first pass the line is `2, 5, 3, 6`. `6` reaches the last slot by neighbour swaps: `6 > 2` swaps (`2, 6, 5, 3`), `6 > 5` swaps (`2, 5, 6, 3`), and `6 > 3` swaps (`2, 5, 3, 6`).

```java Dsa05Q1.java run
public class Dsa05Q1 {
    public static void main(String[] args) {
        // one neighbour pass pushes 6 to the end
        int[] a = {6, 2, 5, 3};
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
2
5
3
6
```
:::

2. On `{7, 3, 9, 4}`, why does the inner loop go to `a.length - 1 - i`? If you remove `- i`, does the sort become wrong, or only slow?

:::answer
**Answer:** Removing `- i` does not make the sort wrong. It only makes it slower. The bounded run does `6` checks and the unbounded run does `12`. Both end at `3 ... 9`. `length - 1` exists because the body reads `j` and `j + 1`.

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
        int[] withBound = {7, 3, 9, 4};
        int[] noBound = {7, 3, 9, 4};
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
3
9
3
9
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
`sort` calls itself on two smaller halves until `l >= r`, then merges those two sorted halves into the answer.
:::

:::qa
Why can bubble and merge look different on equal elements?
---
Bubble swaps on `>` (not `>=`) and merge picks the left half on `<=`, so both keep equal elements in their original relative order (stable).
:::

:::qa
Why does Arrays.sort not give a new array?
---
`Arrays.sort` is `void` and sorts the array in place, so `a = Arrays.sort(a)` will not compile.
:::

:::qa
How should a bubble trace be shown in an interview?
---
Show the array after each pass (`4, 1, 3, 2` -> `1, 3, 2, 4` -> `1, 2, 3, 4`) and mark the growing sorted tail to justify the inner bound.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Sort an Array](https://leetcode.com/problems/sort-an-array/) — Medium
2. [Sort Colors](https://leetcode.com/problems/sort-colors/) — Medium (later, after ch07)
3. [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) — Easy
4. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium (later, after ch15)
5. [Largest Number](https://leetcode.com/problems/largest-number/) — Medium (custom Comparator, §3.2)
6. [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/) — Easy (custom Comparator, §3.2)
