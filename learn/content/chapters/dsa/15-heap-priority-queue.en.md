---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue as a min-heap, and top 2 largest with a heap of size 2.
tags: [heap, priority-queue, top-k]
---

## Why it matters

In a BST, a smaller key goes left and a larger key goes right, whereas a heap keeps the smallest number at the root without sorting left and right children against each other, so you never write a left-right search.

Two operations matter: `add` inserts a number, and `poll` removes the smallest. Java's `PriorityQueue` is a min-heap for integers unless you pass a comparator to reverse the order.

The first program adds `5`, `1`, and `3`, then polls twice: `1` comes out first, then `3`, while `5` stays inside. The second finds the top 2 largest from `4, 1, 7, 3` without letting the heap exceed size `2`, so the final polls print `4` and `7`.

## Definition

A min-heap keeps the smallest value on top because every parent is smaller than or equal to its children, which guarantees the root is the smallest value in the entire heap.

Both `offer` and `poll` run in O(log n) time, while `peek` is O(1). A max-heap flips this rule and keeps the largest value on top. To find the top K of n values, you can maintain a heap of size K instead of sorting the entire array.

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

#### 1.1 Smallest comes out first

`PriorityQueue<Integer>` with no comparator uses natural order, which for integers means smaller-first, making it a min-heap. A max-heap requires a custom comparator, which neither file in this chapter passes.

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

#### 2.1 Keep only K

Sometimes you do not need the whole sorted list, only the K largest elements. Here K is `2` and the array is `4, 1, 7, 3`. By never keeping more than K numbers in the heap, the ones still left at the end are the top 2. The value to drop each time is the weakest one in that group, and since a min-heap keeps that smallest value at the root, `poll` throws it away in one step.

#### 2.2 Throw away the current smallest

First, `4` arrives (size `1`, no poll), then `1` arrives (size `2`, still no poll since the size has not exceeded `2`), leaving `1` and `4` in the heap.

When `7` arrives, size becomes `3`, so `poll` removes `1` and leaves `4` and `7`. Finally, `3` arrives (size `3` again), and `poll` removes `3` in the same iteration, leaving `4` and `7`.

After the loop, two polls print `4` then `7`—in poll order (smallest first) rather than largest to smallest, even though the top 2 largest are `7` and `4`.

```java TopK.java run
import java.util.PriorityQueue;
public class TopK {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > 2) heap.poll();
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

#### 3.2 The heap is not a sorted print

Calling `toString` on a `PriorityQueue` reveals its internal array layout, which after adding `5, 1, 3` is `[1, 5, 3]`. The root `1` is in the right place, but `5` and `3` are not in sorted order because only the top of the heap is guaranteed to be the minimum.

> Remember this: `PriorityQueue` is a min-heap for integers. `poll` removes the smallest. For the top K largest, keep size K and throw away the current smallest when an extra value arrives. A direct print of the heap is not a sorted line.

## Dry run

The min-heap offers `5`, `1`, and `3`. The first printed line is `1`, the smallest. The second line is `3`, which is the root now. `5` stays inside.

Top K prints `4`, then `7`. `4` is the smaller boundary of the size-K heap. `1` fell when `7` arrived. `3` fell when `3` itself arrived. An empty `poll` returns `null`, not zero.

## Common mistakes

- Assuming `PriorityQueue` polls the largest. The default polls the smallest.
- Letting the top-K heap grow to n. When it is bigger than K, poll the end value you do not want.
- Looking for a sorted array inside the heap. Only the top is ordered. The rest is not a sorted list.
- Using a heap when every value is needed once, in order. That is a sort. A heap is for a repeated min or a running top K.

## Summary

- **Min-heap.** A parent is smaller than or equal to its children. `poll` removes the root, which is the smallest.
- **Sample.** The two polls of `5, 1, 3` are `1` then `3`. `5` stays inside.
- **Top K.** Keep size K. When an extra value arrives, throw away the current smallest. `4, 1, 7, 3` gives `4` then `7`.
- **Layout.** A direct print is not a sorted line. The layout of `5, 1, 3` is `[1, 5, 3]`.
- **When.** A few polls, or a running top K, ask for a heap. A full sorted line is a sort.

The next chapter is the graph. Nodes join by edges, and a cycle is allowed.

## Practice

1. Why is the first poll of `5, 1, 3` equal to `1`, when `5` was added first?

:::answer
**Answer:** The first poll is `1`. `5` was added first, but a min-heap keeps the smallest at the root. `1` becomes the root. `3` stays a child. Poll does not follow arrival order.

```java Dsa15Q1.java run
import java.util.PriorityQueue;
public class Dsa15Q1 {
    public static void main(String[] args) {
        // the smallest value is polled, not the value that arrived first
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
1
```
:::

2. Why is the second poll not `5`?

:::answer
**Answer:** The second poll is `3`, not `5`. `3 < 5`, so `3` leaves first. After `1` leaves, `5` and `3` remain. The new root is `3`. `5` would be third, and the program does not remove it.

```java Dsa15Q2.java run
import java.util.PriorityQueue;
public class Dsa15Q2 {
    public static void main(String[] args) {
        // after 1 leaves, 3 is smaller than 5
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        heap.poll();
        System.out.println(heap.poll());
        System.out.println(heap.peek());
    }
}
```

**Expected output**

```output
3
5
```
:::

3. In the top K trace, when is `1` polled, and when is `3` polled?

:::answer
**Answer:** `1` is polled when `7` arrives. `3` is polled when `3` itself arrives. `4` makes size `1`. `1` makes size `2`, so there is no poll yet. `7` makes size `3` and polls `1`. `3` makes size `3` and polls `3`. What remains is `4` and `7`.

```java Dsa15Q3.java run
import java.util.PriorityQueue;
public class Dsa15Q3 {
    public static void main(String[] args) {
        // 1 leaves when 7 arrives, 3 leaves in the same step it arrives
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        StringBuilder dropped = new StringBuilder();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > 2) {
                int gone = heap.poll();
                if (dropped.length() > 0) dropped.append(' ');
                dropped.append(gone);
            }
        }
        System.out.println(dropped);
    }
}
```

**Expected output**

```output
1 3
```
:::

## Interview Q&A

:::qa
Why does a min-heap remove the smallest first?
---
In a min-heap a parent is smaller than or equal to its children. The root is therefore the smallest value in the heap. `poll` removes that root. `PriorityQueue<Integer>` with no comparator keeps this natural order. `1` is smaller than both `5` and `3`, so the first line is `1`.
:::

:::qa
Why keep a min-heap of size 2 for the top 2 largest?
---
We want the two largest, but the one to remove is the weakest in that group. The weakest is the smallest. A min-heap keeps that small value at the root, so `poll` removes it. When the size grows past `2`, that is the removal. The two that remain are the large numbers at that moment.
:::

:::qa
Why do 1 and 3 not appear in the TopK output?
---
`1` leaves when `7` arrives. The heap then holds `1`, `4`, and `7`, the size is `3`, and poll throws away the smallest, which is `1`. `3` leaves when it is added itself. At that moment `4` and `7` are already seated. The final polls are `4` then `7`.
:::

:::qa
Why is a direct print of the heap not a sorted line?
---
`toString` on a `PriorityQueue` shows the inner layout. After adding `5, 1, 3` it is `[1, 5, 3]`. The root `1` is correct, because it is the smallest. The other numbers follow the parent-child rule, not a sorted row. `5` and `3` are not in increasing order.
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
