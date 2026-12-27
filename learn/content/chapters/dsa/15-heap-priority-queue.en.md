---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue min-heap and max-heap, array heapify, and top K largest.
tags: [heap, priority-queue, top-k]
---

## Why it matters

In a BST, a smaller key goes left and a larger key goes right, whereas a heap keeps the smallest number at the root without sorting left and right children against each other, so you never write a left-right search.

Two operations matter: `add` inserts a number, and `poll` removes the smallest. Java's `PriorityQueue` is a min-heap for integers unless you pass a comparator to reverse the order.

The first program adds `5`, `1`, and `3`, then polls twice: `1` comes out first, then `3`, while `5` stays inside. The second finds the top 2 largest from `4, 1, 7, 3` by capping the heap at size `2` (whenever `add` transiently pushes size to `3`, `poll()` drops the smallest back down to `2`), so the final polls print `4` and `7`.

## Definition

A min-heap is a **complete binary tree** (every level is filled left to right with no gaps) where every parent is smaller than or equal to its children, guaranteeing the root is the minimum.

Because a complete binary tree of `n` nodes always has height `O(log n)`, both `offer` (sift-up) and `poll` (sift-down) walk at most one root-to-leaf path in `O(log n)` time, while `peek` is `O(1)`. A max-heap flips this rule using a comparator. To find the top K of n values, maintain a min-heap of size K.

:::diagram
title: Min-heap: a parent is never larger
caption: A parent is never larger than its child. The root is 1. The array order of this shape is 1, 3, 4, 5. 5 sits under 3 and is larger than 3.
node: 1 | 1
node: 3 | 3 | 1
node: 4 | 4 | 1
node: 5 | 5 | 3
:::

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

Brute sorts the whole array in O(n log n) time. The better and optimal min-heap, once built, polls the smallest element in O(log n). Building it with n offers also takes O(n log n), just like a sort, so the heap wins when you only need a few polls or a running top K. The optimal top K approach caps the heap at size K, so each new value takes O(log K) time and uses O(K) extra space instead of O(n).

### 1. Min-heap basics

#### 1.1 Smallest comes out first

`PriorityQueue<Integer>` with no comparator uses natural order, which for integers means smaller-first, making it a min-heap. A max-heap requires a custom comparator such as `Collections.reverseOrder()`, which we pass in `HeapArrayDemo` later in this chapter (while `MinHeapDemo` and `TopK` use the default min-heap).

`5` starts as the only root, then `1` arrives and replaces it as the root because `1` is smaller, while `3` stays as a child. The first poll removes the root `1` rather than following arrival order. After `1` leaves, `5` and `3` remain, and `3` becomes the new root because `3 < 5`. The second poll returns `3`, leaving `5` inside since the program stops after two polls.

Calling `poll` on an empty heap returns `null`, and `println` prints `null` rather than zero. This program adds three numbers and polls twice, so `null` never appears.

#### 1.2 add and poll

```java MinHeapDemo.java run
import java.util.PriorityQueue;
public class MinHeapDemo {
    public static void main(String[] args) {
        // lesson sample
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        System.out.println(heap.poll());
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
1
3
```

The first line is the first poll, and the second line is the second poll. If the output were `1` then `5`, `poll` would not be reading a min-heap, since `5` is larger than `3` and `3` should leave first. Compile with `javac MinHeapDemo.java` and run `java MinHeapDemo`.

### 2. Top K largest

#### 2.1 Keep only K

Sometimes you do not need the whole sorted list, only the K largest elements. Here K is `2` and the array is `4, 1, 7, 3`. After each `add` transiently brings the heap to size `K + 1`, `poll` immediately drops the smallest value so the heap settles back at size `K`, leaving the top 2 at the end. (If `n < K`, guard `a.length < K` or poll `while (!heap.isEmpty())` so unboxing `null` does not throw `NullPointerException`.)

#### 2.2 Throw away the current smallest

First, `4` arrives (size `1`, no poll), then `1` arrives (size `2`, still no poll since the size has not exceeded `2`), leaving `1` and `4` in the heap.

When `7` arrives, size becomes `3`, so `poll` removes `1` and leaves `4` and `7`. Finally, `3` arrives (size `3` again), and `poll` removes `3` in the same iteration, leaving `4` and `7`.

After the loop, two polls print `4` then `7`—in poll order (smallest first) rather than largest to smallest, even though the top 2 largest are `7` and `4`.

```java TopK.java run
import java.util.PriorityQueue;
public class TopK {
    public static void main(String[] args) {
        // lesson sample (guard n < k if array can be shorter than k)
        int[] a = {4, 1, 7, 3};
        int k = 2;
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > k) heap.poll();
        }
        if (heap.size() < k) {
            while (!heap.isEmpty()) System.out.println(heap.poll());
            return;
        }
        int smaller = heap.poll();
        int larger = heap.poll();
        System.out.println(smaller);
        System.out.println(larger);
    }
}
```

**Expected output**

```output
4
7
```

### 3. Array layout, index math, and max-heap

#### 3.1 The heap is not a sorted print

Calling `toString` on a `PriorityQueue` reveals its internal array layout, which after adding `5, 1, 3` is `[1, 5, 3]`. The root `1` is in the right place, but `5` and `3` are not in sorted order because only the top of the heap is guaranteed to be the minimum.

#### 3.2 Index math, heapify, and max-heap comparator

Think of the complete binary tree packed into a `0`-indexed array without pointers: for any node at index `i`, its `parent` is `(i - 1) / 2`, its `left` child is `2 * i + 1`, and its `right` child is `2 * i + 2`.

- **Heapify (`O(n)`):** Sifting down from the last non-leaf `(n / 2) - 1` back to `0` builds a heap in `O(n)` time because most nodes sit near the bottom and move at most a step or two.
- **Max-heap:** Pass `Collections.reverseOrder()` (or `(a, b) -> Integer.compare(b, a)`) to `PriorityQueue` so `poll` removes the largest element first.

```java HeapArrayDemo.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class HeapArrayDemo {
    static void siftDown(int[] a, int n, int i) {
        while (true) {
            int best = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && a[l] < a[best]) best = l;
            if (r < n && a[r] < a[best]) best = r;
            if (best == i) break;
            int t = a[i]; a[i] = a[best]; a[best] = t;
            i = best;
        }
    }
    public static void main(String[] args) {
        // bottom-up heapify in O(n), plus max-heap comparator
        int[] a = {9, 4, 7, 1, 3};
        for (int i = a.length / 2 - 1; i >= 0; i--) siftDown(a, a.length, i);
        System.out.println(a[0] + " " + a[2 * 0 + 1] + " " + a[2 * 0 + 2]);
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        for (int v : new int[]{3, 8, 2}) maxHeap.add(v);
        System.out.println(maxHeap.poll());
    }
}
```

**Expected output**

```output
1 3 7
8
```

> Remember this: `PriorityQueue` is a min-heap for integers. `poll` removes the smallest. For the top K largest, keep size K and throw away the current smallest when an extra value arrives. A direct print of the heap is not a sorted line.

## Dry run

The min-heap offers `5`, `1`, and `3`. The first printed line is `1`, the smallest. The second line is `3`, which is the root now. `5` stays inside.

Top K prints `4`, then `7`. `4` is the smaller boundary of the size-K heap. `1` fell when `7` arrived. `3` fell when `3` itself arrived. An empty `poll` returns `null`, not zero (so `TopK` guards `heap.size() < k` before unboxing).

`HeapArrayDemo` runs bottom-up `siftDown` on `{9, 4, 7, 1, 3}` from index `1` down to `0`, placing `1` at root `0` with children `3` and `7`, printing `1 3 7`; then `maxHeap` (`Collections.reverseOrder()`) adds `{3, 8, 2}` and `poll()` returns `8`.

## Common mistakes

- Assuming `PriorityQueue` polls the largest. The default polls the smallest.
- Letting the top-K heap grow to n. When it is bigger than K, poll the end value you do not want.
- Looking for a sorted array inside the heap. Only the top is ordered. The rest is not a sorted list.
- Using a heap when every value is needed once, in order. That is a sort. A heap is for a repeated min or a running top K.

## Summary

- **Complete binary tree.** Every level fills left to right, keeping height `O(log n)` so `offer` and `poll` take `O(log n)` time.
- **Index math and heapify.** In a `0`-indexed array, `parent = (i - 1) / 2`, `left = 2 * i + 1`, `right = 2 * i + 2`, and bottom-up heapify takes `O(n)`.
- **Max-heap.** `PriorityQueue` defaults to min-heap; pass `Collections.reverseOrder()` for a max-heap.
- **Top K.** Keep size K. When an extra value arrives, throw away the current smallest. `4, 1, 7, 3` gives `4` then `7`.
- **Layout.** A direct print is not a sorted line. The layout of `5, 1, 3` is `[1, 5, 3]`.

The next chapter is the graph. Nodes join by edges, and a cycle is allowed.

## Practice

1. On a new input `{3, 8, 2, 10}`, what do the first two `poll()` calls return from a max-heap (`Collections.reverseOrder()`)?

:::answer
**Answer:** They return `10` then `8`, because the comparator flips `PriorityQueue` to keep the largest value at the root.

```java Dsa15Q1.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class Dsa15Q1 {
    public static void main(String[] args) {
        // max-heap polls largest first: 10 then 8
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        for (int v : new int[]{3, 8, 2, 10}) maxHeap.add(v);
        System.out.println(maxHeap.poll());
        System.out.println(maxHeap.poll());
    }
}
```

**Expected output**

```output
10
8
```
:::

2. On a new min-heap `{9, 2, 6}`, why is the second `poll()` `6` and not `9`?

:::answer
**Answer:** The second `poll()` is `6`, not `9`. `6 < 9`, so `6` leaves before `9`. After `2` leaves, `9` and `6` remain, making `6` the new root while `9` stays at `peek()`.

```java Dsa15Q2.java run
import java.util.PriorityQueue;
public class Dsa15Q2 {
    public static void main(String[] args) {
        // after 2 leaves, 6 is smaller than 9
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(9);
        heap.add(2);
        heap.add(6);
        heap.poll();
        System.out.println(heap.poll());
        System.out.println(heap.peek());
    }
}
```

**Expected output**

```output
6
9
```
:::

3. In a `0`-indexed heap array `[1, 3, 7, 9, 4]`, what are the left and right child indexes of index `1` (`3`)?

:::answer
**Answer:** Left child is `2 * 1 + 1 = 3` (`9`) and right child is `2 * 1 + 2 = 4` (`4`).

```java Dsa15Q3.java run
public class Dsa15Q3 {
    public static void main(String[] args) {
        // left and right children of index 1
        int[] h = {1, 3, 7, 9, 4};
        System.out.println(h[2 * 1 + 1] + " " + h[2 * 1 + 2]);
    }
}
```

**Expected output**

```output
9 4
```
:::

## Interview Q&A

:::qa
Why does a min-heap remove the smallest first?
---
Every parent is smaller than or equal to its children, so the root is always the minimum and `poll` removes the root.
:::

:::qa
Why keep a min-heap of size 2 for the top 2 largest?
---
To keep the 2 largest, you drop the smallest candidate whenever size exceeds `2`, and a min-heap exposes that smallest candidate at its root.
:::

:::qa
Why do 1 and 3 not appear in the TopK output?
---
`1` is polled when `7` pushes size to `3`, and `3` is polled immediately when `3` pushes size to `3`, leaving `4` and `7`.
:::

:::qa
Why is a direct print of the heap not a sorted line?
---
`toString` prints the internal array (`[1, 5, 3]`), which satisfies the parent-child heap rule rather than full sorted order.
:::

:::qa
What is the difference between an ordinary queue and a priority queue?
---
An ordinary queue is a line. The value that was added first is removed first. Level order on a tree used that rule. The number's value did not decide. In a priority queue, arrival time does not decide. The smaller value leaves first, even when it arrived later.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) — Easy
2. [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/) — Easy
3. [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) — Medium
4. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium
5. [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) — Hard
6. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium
