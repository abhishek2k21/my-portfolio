---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue as a min-heap, and top 2 largest with a heap of size 2.
tags: [heap, priority-queue, top-k]
---

## Why it matters

In a binary search tree a smaller key went left and a larger key went right. The promise of a heap is different. In a min-heap the smallest number stays at the root. Left and right do not have to be sorted against each other. You do not write a left-right search. You do two jobs: `add` a new number, and take the smallest number out with `poll`. Java's `PriorityQueue` is this min-heap for integers.

The first program in this chapter inserts `5`, `1`, and `3`, and it polls twice. First `1` comes out, then `3`. The second program takes the top 2 largest values from the list `4, 1, 7, 3`. It does not let a min-heap grow past size 2. At the end poll gives `4`, then `7`. The small values `1` and `3` have already been taken out in the middle.

This chapter asks three questions. Why does the smallest value come out of a min-heap first, and what does `poll` give after `add`? Why does top K keep only K seats, and why is the current smallest thrown away? When is this different from sorting the whole list, and why is printing the heap directly not a sorted line?

## Definition

A min-heap keeps the smallest value at the top. Offer and poll are O(log n). Peek is O(1). A max-heap keeps the largest at the top. Top K of n values can keep a heap of size K instead of sorting the whole row. Java's PriorityQueue is a min-heap unless you pass a comparator that flips the order.

:::diagram
title: Min-heap: a parent is never larger
caption: A parent is never larger than its child. The root is 1. The array order of this shape is 1, 3, 4, 5. 5 sits under 3 and is larger than 3.
node: 1 | 1
node: 3 | 3 | 1
node: 4 | 4 | 1
node: 5 | 5 | 3
:::

## Example

Brute force sorts the whole row to find the smallest or the top K, O(n log n). The better and optimal min-heap polls the smallest in O(log n) after the heap exists. Building it from n values is O(n log n) with repeated offers, which matches a sort, so the heap wins when you only need a few polls or a running top K. The optimal top K heap stays size K: each new value costs O(log K), and the extra space is K, not n.

#### 1.1 Smallest comes out first

`PriorityQueue<Integer>` with no extra comparator uses natural order. The natural order of an integer is smaller first. That is why this is a min-heap. If you want a max-heap, you have to write a different comparator. Neither file in this chapter gives a comparator. Both are smaller-first.

#### 1.2 add and poll

`add` puts a number into the heap and does not break that promise. `poll` takes out the root, which means the current smallest, and brings the remaining numbers back onto the same promise. Both jobs happen inside `PriorityQueue`. Your file does not show a loop that shifts nodes up and down.

`poll` on an empty heap returns null, and `println` writes that as `null`. This file has three numbers and two polls, so null does not appear. A third poll would give 5. A fourth poll would touch the empty heap. We stop at two polls here.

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

#### 2.1 Keep only K

Picture a coach who has only two chairs, for the best times. When a third runner arrives, the weakest time among the three gives up the chair. The coach does not sort the whole city's list every time. The coach has two chairs and one question: who is the weakest among them?

#### 2.2 Throw away the current smallest

Write the trace with the numbers. At the start the heap is empty.

4 arrives. The size is 1. There is no poll. The heap holds 4.

1 arrives. The size is 2. There is no poll. The heap holds 1 and 4. The smallest is 1.

7 arrives. The size becomes 3, which is larger than 2. Poll takes out 1, because 1 is the smallest of these three. What remains is 4 and 7.

3 arrives. The heap holds 3, 4, and 7. The size is 3. Poll takes out 3, because 3 is now the smallest. 3 arrived and left in the same iteration. What remains is 4 and 7.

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

> Remember: `PriorityQueue` on integers is a min-heap. `poll` takes out the smallest. For the top K largest values, keep the heap size at K and, when an extra value arrives, throw away that same smallest. Printing the heap directly is not a sorted line.
## Dry run

The min-heap demo offers its sample and polls twice. The first printed line is 1, the smallest. Read the second printed line as the next smallest still in the heap. Top K keeps a bounded heap and prints 4 for the sample in that file. Say whether that 4 is the boundary value still inside the heap of size K, then check the offers above the print. An empty poll is a crash, not a default zero.

## Common mistakes

- Assuming PriorityQueue polls the largest. The default polls the smallest.
- Letting the top-K heap grow to n. If it is bigger than K, poll the end you do not want.
- Looking for a sorted array inside the heap. Only the top is ordered. The rest is not a sorted list.
- Using a heap when you need every value in order once. That is a sort. The heap is for repeated min or max.

## Summary

- **1. Min-heap.** A min-heap is a tree in which a parent is smaller than or equal to its children.
- **2. Top K.** Sometimes you do not want the whole sorted list.
- **3. Heap versus full sort.** If you sort all of `4, 1, 7, 3`, you get `1, 3, 4, 7`.
- `PriorityQueue` on integers is a min-heap. `poll` takes out the smallest. For the top K largest values, keep the heap size at K and, when an extra value arrives, throw away that same smallest. Printing the heap directly is not a sorted line.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. In `5, 1, 3`, why is the first poll 1, when 5 was added first?

:::answer
**Answer:** The first poll is `1`. `5` was added first, but a min-heap keeps the smallest value at the root. `5` is alone at the root. `1` is smaller, so it becomes the root. `3` stays a child. Poll removes the root `1`, not the arrival order.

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

2. Why is the second poll not 5?

:::answer
**Answer:** The second poll is `3`, not `5`. `3 < 5`, so `3` leaves first. `5` stays inside. After `1` leaves, `5` and `3` remain. The new root is `3`. The second poll is `3`. `5` would be the third poll, and this program does not take it.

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

3. In the top-K trace, when is 1 polled, and when is 3 polled?

:::answer
**Answer:** `1` is polled when `7` arrives. `3` is polled when `3` itself arrives. `4` has size `1`. `1` has size `2`, and there is no poll yet, because `> 2` is false. `7` makes size `3`, and the poll is `1`. What remains is `4, 7`.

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
Why does the smallest value come out of a min-heap first?
---
In a min-heap a parent is smaller than or equal to its children. That is why the root is the smallest value in the whole heap. `poll` takes out that root. Java's `PriorityQueue<Integer>` with no comparator keeps this natural order. In `MinHeapDemo`, `1` is smaller than both `5` and `3`, so the first line is `1`.
:::

:::qa
Why do we keep a min-heap of size 2 for the top 2 largest values?
---
We want the two largest values, but the one we have to remove is the weakest member of that group. The weakest is the smallest. A min-heap keeps that small value at the root, so `poll` removes it. When the size grows past 2, that is the removal.
:::

:::qa
Why do 1 and 3 not appear in the TopK output?
---
1 comes out when 7 arrives. At that moment the heap holds 1, 4, and 7, the size is 3, and poll throws away the smallest, which is 1. 3 comes out when it is added itself. At that moment 4 and 7 are already in the seats.
:::

:::qa
Why does printing a heap directly not give a sorted line?
---
The `toString` of `PriorityQueue` shows the layout inside. After adding `5, 1, 3` it is `[1, 5, 3]`. The root `1` is correct, because it is the smallest. The other numbers follow the heap's parent-child rule, not one sorted row. `5` and `3` are not in increasing order against each other.
:::

:::qa
What is the difference between an ordinary queue and a priority queue?
---
An ordinary queue is a line. Whoever was `add`ed first is `remove`d first. The level order of a tree used that. The value of the number made no difference. `2` left before `4` because it had joined the queue earlier. In a priority queue, arrival time does not make the decision.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) — Easy
2. [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/) — Easy
3. [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) — Medium
4. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium
5. [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) — Hard
6. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium
