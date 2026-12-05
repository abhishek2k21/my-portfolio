---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue as a min-heap, and top 2 largest with a heap of size 2.
tags: [heap, priority-queue, top-k]
---

## Introduction

In a binary search tree a smaller key went left and a larger key went right. The promise of a heap is different. In a min-heap the smallest number stays at the root. Left and right do not have to be sorted against each other. You do not write a left-right search. You do two jobs: `add` a new number, and take the smallest number out with `poll`. Java's `PriorityQueue` is this min-heap for integers.

The first program in this chapter inserts `5`, `1`, and `3`, and it polls twice. First `1` comes out, then `3`. The second program takes the top 2 largest values from the list `4, 1, 7, 3`. It does not let a min-heap grow past size 2. At the end poll gives `4`, then `7`. The small values `1` and `3` have already been taken out in the middle.

This chapter asks three questions. Why does the smallest value come out of a min-heap first, and what does `poll` give after `add`? Why does top K keep only K seats, and why is the current smallest thrown away? When is this different from sorting the whole list, and why is printing the heap directly not a sorted line?

Both files use `java.util.PriorityQueue`. You are not writing the code that shifts nodes up and down yourself. Inside, Java keeps the nodes so that the smallest stays at the root. You want the behaviour: who comes out, and why the size trick for the top 2 works. Calling the smallest token first at a hospital counter is not an ordinary queue. In an ordinary queue, whoever arrived first leaves first. Here the priority is the number, not the arrival time.

A system like Ola's could treat the nearest driver as the smallest distance and take that driver first. Uber could use the same public idea. This chapter uses that picture for a min-heap. It is not a private Ola number, and it is not a private Uber number.

## 1. Min-heap

:::company
name: Ola
hi: Ek system jaise Ola nearest driver ko sabse chhoti distance maan kar pehle nikal sakta hai. Uber bhi yahi public idea use kar sakta hai. Yeh Ola ka private number nahi.
en: A system like Ola's could treat the nearest driver as the smallest distance and take that driver out first. Uber could use the same public idea. This is not a private Ola number.
:::

:::steps
title: Nearest driver
subtitle: Like Ola, the smallest distance comes out first
nodes: Drivers | Smallest | Next
captions: add | root | poll
pill: ok | nearest
step: 1. Add | A new distance goes into the heap | focus: 0
step: 2. Poll | The smallest distance comes out first | focus: 1
step: 3. Next | This node is Next. Its role in the picture is poll. | focus: 2
:::

### 1.1 Smallest comes out first

:::steps
title: Smallest comes out first
subtitle: Like a worked trace of Smallest comes out first
nodes: PriorityQueue<Integer> | add | Smallest | comes
captions: start | check | result | edge
pill: ok | trace
step: 1. PriorityQueue<Integer> | A min-heap is a tree in which a parent is smaller than or equal to its children. | focus: 0
step: 2. add | That is why the root is the smallest. | focus: 1
step: 3. Smallest | The left child can be larger than the right child. | focus: 2
step: 4. comes | Both children stay larger than or equal to the parent. | focus: 3
:::

A min-heap is a tree in which a parent is smaller than or equal to its children. That is why the root is the smallest. The left child can be larger than the right child. Both children stay larger than or equal to the parent. This is not the binary-search-tree rule. A binary search tree treats the whole left part as smaller. A heap keeps only the relationship between a parent and a child.

`PriorityQueue<Integer>` with no extra comparator uses natural order. The natural order of an integer is smaller first. That is why this is a min-heap. If you want a max-heap, you have to write a different comparator. Neither file in this chapter gives a comparator. Both are smaller-first.

Picture a counter where the smallest token number is called first. 5 can arrive first. 1 can arrive later. When the next number is taken out, the counter calls 1, because 1 is smaller. 5 can wait a long time. An ordinary queue does not do this. The queue from level order takes out whoever arrived first. The names look alike. The job is different. In a priority queue the priority is the number.

The result of this behavior is direct. If you poll again and again, the numbers come out from small to large. A new `add` can happen in the middle. The next poll gives the smallest value at that moment, not according to the old list. A heap does not sit there as a fully sorted copy. It only promises that the next value to come out is the smallest.

A system like Ola's could keep driver distances in this shape. The nearest driver is the smallest distance, so that distance would sit at the root and come out first. Uber could use the same public idea. A later, nearer driver can pass an earlier, farther one. Arrival time is not the priority. This is not a claim about a private dispatch number.

### 1.2 add and poll

`add` puts a number into the heap and does not break that promise. `poll` takes out the root, which means the current smallest, and brings the remaining numbers back onto the same promise. Both jobs happen inside `PriorityQueue`. Your file does not show a loop that shifts nodes up and down.

`MinHeapDemo` does three `add` calls: first 5, then 1, then 3. After that it polls twice. The first poll gives 1, because 1 is the smallest of the three. After that, 5 and 3 remain inside. The second poll gives 3, because 3 is smaller than 5. 5 is still inside. `main` does not poll a third time, so 5 never appears in the output. The output is two lines, not the whole story of three numbers.

If you `println` the heap object immediately after `add`, Java's `toString` shows the layout inside. After `5, 1, 3` that layout is `[1, 5, 3]`. That is not a sorted line. A sorted line would be `1, 3, 5`. `5` is in the middle because this is the heap's array, not the print order. The program in this chapter does not print that `toString`. It calls `poll`. The poll order is `1` then `3`.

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

The first line is the first poll. The second line is the second poll. 5 stays inside until the program ends. If the output is `1` then `5`, poll is not reading a min-heap. 5 is larger than 3, so 3 should come out first. Compile with `javac MinHeapDemo.java` and run with `java MinHeapDemo`.

## 2. Top K

:::company
name: Ola
hi: Ek system jaise Ola har driver ki lambi list ki jagah kuch hi seats rakh sakta hai. Nearest driver phir bhi sabse chhoti distance hai. Uber bhi yahi public idea use kar sakta hai. Yeh Ola ka private number nahi.
en: A system like Ola's could keep a short list of drivers instead of sorting every driver. The nearest driver is still the smallest distance. Uber could use the same public idea. This is not a private Ola number.
:::

:::steps
title: Only K seats
subtitle: Like Ola, a short list replaces a long list of drivers
nodes: Add | Size | Drop
captions: new number | limit K | current smallest
pill: ok | short list
step: 1. Add the number | The new number goes into the heap | focus: 0
step: 2. Past K | When the size grows past K, poll removes the current smallest | focus: 1
step: 3. Drop | This node is Drop. Its role in the picture is current smallest. | focus: 2
:::

### 2.1 Keep only K

:::steps
title: Keep only K
subtitle: Like a worked trace of Keep only K
nodes: 2 | 4, 1, 7, 3 | poll | heap.add(v)
captions: start | check | result | edge
pill: ok | trace
step: 1. 2 | Sometimes you do not want the whole sorted list. | focus: 0
step: 2. 4, 1, 7, 3 | You want only the K largest values. | focus: 1
step: 3. poll | In this file K is , and the list is . | focus: 2
step: 4. heap.add(v) | The idea is that the heap should not hold more than K numbers. | focus: 3
:::

Sometimes you do not want the whole sorted list. You want only the K largest values. In this file K is `2`, and the list is `4, 1, 7, 3`. The idea is that the heap should not hold more than K numbers. The numbers that remain in the seats at the end are the top 2.

The min-heap is here because we need to know the weakest member of the group. Weakest means the smallest of these seats. When a new number arrives, we remove the smallest of the three. The min-heap gives that smallest at once through `poll`. A max-heap would give the largest, and the weakest seat would stay hidden. A small heap for the top largest values looks backwards the first time. After the trace it looks straight.

The loop does two jobs on every value. First `heap.add(v)`. Then, if `heap.size() > 2`, it calls `heap.poll()`. The return value of poll is not used in this loop. That number was thrown away. The size check is `> 2`, not `>= 2`. Size 2 is allowed. A poll happens only after a third number arrives.

Picture a coach who has only two chairs, for the best times. When a third runner arrives, the weakest time among the three gives up the chair. The coach does not sort the whole city's list every time. The coach has two chairs and one question: who is the weakest among them?

A system like Ola's could keep a short list of drivers instead of sorting every driver in the city. The nearest driver is still the smallest distance, which is the min-heap from the previous section. This section's program uses the same kind of size limit for a different question: it keeps the largest numbers by dropping the current smallest. Uber could use the same public idea of a short list. The size `2` in the file is the chapter's sample, not a private fleet number.

### 2.2 Throw away the current smallest

Write the trace with the numbers. At the start the heap is empty.

4 arrives. The size is 1. There is no poll. The heap holds 4.

1 arrives. The size is 2. There is no poll. The heap holds 1 and 4. The smallest is 1.

7 arrives. The size becomes 3, which is larger than 2. Poll takes out 1, because 1 is the smallest of these three. What remains is 4 and 7.

3 arrives. The heap holds 3, 4, and 7. The size is 3. Poll takes out 3, because 3 is now the smallest. 3 arrived and left in the same iteration. What remains is 4 and 7.

The loop ends. Now there are two polls for the output. On a min-heap the first gives 4, then 7. The variable names `smaller` and `larger` say this order. The top 2 largest values are `7` and `4`. The print does not list them from large to small. The print is the poll order, smaller first.

1 went out because, when 7 arrived, it was the smallest of the three, and there were more values than two seats. 3 went out because 4 and 7 were larger than it. What remained at the end is the two largest. If the list later had 9, then when 9 arrived poll would remove 4, and the seats would hold 7 and 9. The rule is the same: when an extra number arrives, remove the current smallest.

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

The first line is the smaller of the top 2. The second line is the larger one. `1` and `3` do not appear in this output, because they were polled and thrown away in the middle. If the first line is `7`, you are reading with the hope of a max-heap. This file is a min-heap. The smaller winner comes out first.

## 3. Heap versus full sort

:::company
name: Ola
hi: Ek system jaise Ola agla nearest driver poori city ko sort kiye bina nikal sakta hai, kyunki nearest sabse chhoti distance hai. Uber bhi yahi public idea use kar sakta hai. Yeh Ola ka private number nahi.
en: A system like Ola's could take the next nearest driver without sorting every driver in the city, because the nearest driver is the smallest distance. Uber could use the same public idea. This is not a private Ola number.
:::

:::steps
title: Next nearest, not a full sort
subtitle: Like Ola, the nearest driver comes out without sorting the whole city
nodes: Ask | Heap | Answer
captions: next driver | smallest distance | poll
pill: ok | few
step: 1. Need one driver | The smallest distance is enough | focus: 0
step: 2. Skip the full sort | A fully sorted line is for the moment when you need every number in order | focus: 1
step: 3. Answer | This node is Answer. Its role in the picture is poll. | focus: 2
:::

### 3.1 You need a few values

:::steps
title: You need a few values
subtitle: Like a worked trace of You need a few values
nodes: 4, 1, 7, 3 | 1, 3, 4, 7 | MinHeapDemo | 2
captions: start | check | result | edge
pill: ok | trace
step: 1. 4, 1, 7, 3 | If you sort all of , you get . | focus: 0
step: 2. 1, 3, 4, 7 | The last two numbers are the top 2, except their order looks reversed when the sort runs from small to large. | focus: 1
step: 3. MinHeapDemo | On four numbers the difference is small. | focus: 2
step: 4. 2 | The difference shows when the list has a huge number of values and you want the 2 largest, or the 10 largest. | focus: 3
:::

If you sort all of `4, 1, 7, 3`, you get `1, 3, 4, 7`. The last two numbers are the top 2, except their order looks reversed when the sort runs from small to large. On four numbers the difference is small. The difference shows when the list has a huge number of values and you want the 2 largest, or the 10 largest. The heap then holds only K seats. It does not build a new sorted copy of the whole list.

The second difference is that numbers keep arriving in the middle. On a min-heap you can poll at any time and take "the smallest so far," then add a new number. `MinHeapDemo` shows that, without a top-K limit. A full sort is the straight tool when you want the final order of every number at once, and the list is not changing. A heap is the straight tool when you want the next smallest, or only the K largest.

The top-K file hard-codes K as `2`. `size() > 2` is that place. If K has to change, this `2` changes, and at the end you poll as many times as there are seats left. In this sample there are two seats, so there are two output polls. The poll inside the loop is not output. It is cleanup.

Remember this line in an interview. "I want the K largest, the heap is a min-heap, the size is K, because poll removes the weakest." If you say it backwards, the code goes backwards too. A max-heap of size K is the tool for taking the K smallest, because poll there removes the largest. The question in this chapter is the largest, so the heap is a min-heap.

A system like Ola's could ask for the next nearest driver without sorting every driver in the city. The nearest driver is the smallest distance, so one poll on a min-heap is enough for that question. If the question is a short list of the largest scores instead, the size limit from the previous section keeps those seats and drops the current smallest. Uber could use the same public idea. Neither picture is a private fleet size.

### 3.2 The heap is not a sorted print

:::steps
title: The heap is not a sorted print
subtitle: Like a worked trace of The heap is not a sorted print
nodes: poll | 5, 1, 3 | [1, 5, 3] | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. poll | The promise of a heap is only about the root: the next will give the smallest. | focus: 0
step: 2. 5, 1, 3 | It does not promise that printing the object will show the whole line sorted. | focus: 1
step: 3. [1, 5, 3] | is in the right place, at the root. | focus: 2
step: 4. 1 | and are children, and they are not sorted against each other. | focus: 3
:::

The promise of a heap is only about the root: the next `poll` will give the smallest. It does not promise that printing the object will show the whole line sorted. After `5, 1, 3` the layout is `[1, 5, 3]`. `1` is in the right place, at the root. `5` and `3` are children, and they are not sorted against each other. `5` is on the left, `3` is on the right, and `3` is smaller. A binary search tree would break its rule with this shape. For a heap it is fine, because both children are larger than the parent `1`.

So do not walk the inside of the heap with a `for` loop and say "I pulled out a sorted line." The iterator also walks the layout, not the poll order. If you want a sorted result, poll until the heap is empty, or until you have as many numbers as you need. Every poll gives the next smallest. `MinHeapDemo` polls twice and stops, so you see `1` and `3`, not `5`.

The same fact holds at the end of top K. The seats hold `4` and `7`. The first poll is `4`, and the second is `7`. That is the top 2 printed from small to large. If you want "the largest first," you have to read these two numbers the other way. The file does not reverse them. Do not call the output wrong because `7` is not on the first line.

> Remember: `PriorityQueue` on integers is a min-heap. `poll` takes out the smallest. For the top K largest values, keep the heap size at K and, when an extra value arrives, throw away that same smallest. Printing the heap directly is not a sorted line.

Run the two programs separately. The output of `MinHeapDemo` is `1` then `3`. The output of `TopK` is `4` then `7`. The first program takes the smaller values out of three numbers. The second program keeps the larger values and prints the smaller of those larger values first. In both, poll means the same thing. The decision about who stays is different.

## Complexity

Java's `PriorityQueue` is a min-heap. `add` and `poll` walk the height of the heap. With `n` elements the height is `log n`, so the time is `O(log n)`. `peek` only reads the root, `O(1)`. After the sample `5, 1, 3`, poll order is `1` then `3`. The `toString` `[1, 5, 3]` is not a sorted line. Do not turn it into the answer.

Top `2` largest on `4, 1, 7, 3` keeps a min-heap of size `2`. Each element is one `add`, and when the size passes `2` you `poll`. Time is `O(n log k)` where `k = 2`. A full sort is `O(n log n)`. When `k` is small the heap is cheaper. When `k = n` the heap is near `O(n log n)` as well. `poll` on an empty heap returns null, and unboxing that into `int` crashes. On one element the heap keeps that element. A separate build-heap bill is `O(n)`. Building by one `add` at a time is `O(n log n)`. This file adds one at a time.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| add | `O(log n)` | `O(n)` | Up the height. The new element bubbles up from the end. |
| poll | `O(log n)` | `O(1)` | The root leaves, and the last element sifts down. |
| peek | `O(1)` | `O(1)` | Only the root. Null when empty. |
| Top k with a heap of size k | `O(n log k)` | `O(k)` | A small `k` is cheap. `k = n` is near a full sort. |
| Heapify from an array | `O(n)` | `O(1) extra` | Sift from the bottom. This file does not show that path. The bill is worth knowing. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/). A min-heap of size `k` is `O(n log k)`. `k` is 1-based. Duplicates are allowed.
2. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). Counts first in `O(n)`, then a heap in `O(n log k)`.
3. [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/). Two heaps. Each add is `O(log n)`. The median is `O(1)`. An even count takes the average.
4. [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/). A max-heap of size `k` is `O(n log k)`. The square of the distance is enough. A square root is not required.
5. [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/). A max-heap, each smash `O(log n)`. At the end `0` or `1` stone remains.
6. [Task Scheduler](https://leetcode.com/problems/task-scheduler/). The max of the frequencies. A heap simulation or a formula. Forgetting the idle count is wrong.
7. [Merge K Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/). A heap of size `k`, time `O(n log k)`. When `k` is 0 the answer is null.
## Summary

- **1. Min-heap.** A min-heap is a tree in which a parent is smaller than or equal to its children.
- **2. Top K.** Sometimes you do not want the whole sorted list.
- **3. Heap versus full sort.** If you sort all of `4, 1, 7, 3`, you get `1, 3, 4, 7`.
- `PriorityQueue` on integers is a min-heap. `poll` takes out the smallest. For the top K largest values, keep the heap size at K and, when an extra value arrives, throw away that same smallest. Printing the heap directly is not a sorted line.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. In `5, 1, 3`, why is the first poll 1, when 5 was added first?

:::answer
Start from `5, 1, 3`. Why does the smallest value come out of a min-heap first, and what does `poll` give after `add`? Why does top K keep only K seats, and why is the current smallest thrown away? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is the second poll not 5?

:::answer
Start from the sample in the question. The first program in this chapter inserts `5`, `1`, and `3`, and it polls twice. The second program takes the top 2 largest values from the list `4, 1, 7, 3`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. In the top-K trace, when is 1 polled, and when is 3 polled?

:::answer
Start from the sample in the question. The min-heap is here because we need to know the weakest member of the group. Weakest means the smallest of these seats. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does the end print `4` then `7`, and not `7` then `4`?

:::answer
Start from `4`, `7`, `7`, `4`. If you `println` the heap object immediately after `add`, Java's `toString` shows the layout inside. After `5, 1, 3` that layout is `[1, 5, 3]`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. If you change `heap.size() > 2` to `>= 2`, what happens to the first two values?

:::answer
Start from `heap.size() > 2`, `>= 2`. The first program in this chapter inserts `5`, `1`, and `3`, and it polls twice. The second program takes the top 2 largest values from the list `4, 1, 7, 3`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is the heap `toString` `[1, 5, 3]` not sorted?

:::answer
Start from `toString`, `[1, 5, 3]`. If you `println` the heap object immediately after `add`, Java's `toString` shows the layout inside. After `5, 1, 3` that layout is `[1, 5, 3]`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. In an ordinary queue and in this priority queue, who decides the next number?

:::answer
Start from the sample in the question. Picture a counter where the smallest token number is called first. When the next number is taken out, the counter calls 1, because 1 is smaller. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

On paper, build a min-heap of size 2, with exactly the rule from `TopK`. The numbers will arrive in this order: `9, 2, 8, 1, 5`. After every number, look at the size. If the size grows past 2, remove the smallest. At the end, write two polls, smaller first. Then change the array in `TopK` to this list, run it, and match it with the paper.

The trace runs like this. 9 stays alone. After 2 arrives the size is 2, so nothing is removed yet. After 8 arrives, 2 is removed from the three, and the seats hold 8 and 9. 1 arrives and leaves at once because it is the smallest. 5 arrives and it is also smaller than 8 and 9, so it leaves too. The last two polls should be `8` then `9`. If `9` prints first, you are treating poll as a max. This heap is a min-heap. Do not change `MinHeapDemo` along with it. That file has no size limit. The two files are two different questions.

## Q&A

:::qa
Why does the smallest value come out of a min-heap first?
---
In a min-heap a parent is smaller than or equal to its children. That is why the root is the smallest value in the whole heap. `poll` takes out that root. Java's `PriorityQueue<Integer>` with no comparator keeps this natural order. In `MinHeapDemo`, `1` is smaller than both `5` and `3`, so the first line is `1`.

The order of left against right is not part of this promise. `5` can be on the left and `3` on the right. Both are larger than `1`, and that is enough for a heap. A binary search tree would need `3` on the left side. Here you are not writing a left-right search. You are working with `add` and `poll`.
:::

:::qa
Why do we keep a min-heap of size 2 for the top 2 largest values?
---
We want the two largest values, but the one we have to remove is the weakest member of that group. The weakest is the smallest. A min-heap keeps that small value at the root, so `poll` removes it. When the size grows past 2, that is the removal. The two that remain are the large numbers at that moment. After `4, 1, 7, 3`, `4` and `7` remain.

A max-heap does the opposite job here. It would take out the largest, which means you would throw away your best number. If you want the top smallest, think of a max-heap of size K. The question in this file is the largest, so the heap is a min-heap and the size is `2`.
:::

:::qa
Why do 1 and 3 not appear in the TopK output?
---
1 comes out when 7 arrives. At that moment the heap holds 1, 4, and 7, the size is 3, and poll throws away the smallest, which is 1. 3 comes out when it is added itself. At that moment 4 and 7 are already in the seats. 3 is smaller than them, the size becomes 3, and poll removes 3 at once.

The two output polls are after the loop. They hold only the remaining `4` and `7`. The first poll is `4`, and the second is `7`. The thrown-away numbers were not stored in a variable and printed. The value of `poll()` inside the loop never went into a variable.
:::

:::qa
Why does printing a heap directly not give a sorted line?
---
The `toString` of `PriorityQueue` shows the layout inside. After adding `5, 1, 3` it is `[1, 5, 3]`. The root `1` is correct, because it is the smallest. The other numbers follow the heap's parent-child rule, not one sorted row. `5` and `3` are not in increasing order against each other.

If you want a sorted line, call `poll` again and again. Every poll gives the next smallest: `1`, then `3`, then `5`. `MinHeapDemo` polls only twice, so `5` does not appear. If you walk with an iterator you get the layout, not the poll order. In an interview, do not say "I printed the heap, so it is sorted."
:::

:::qa
What is the difference between an ordinary queue and a priority queue?
---
An ordinary queue is a line. Whoever was `add`ed first is `remove`d first. The level order of a tree used that. The value of the number made no difference. `2` left before `4` because it had joined the queue earlier.

In a priority queue, arrival time does not make the decision. In a min-heap the smaller number leaves first, even if it was added later. `1` arrived near the end of the three numbers, and it was still polled first. Do not mix the two jobs because both are called a queue. One is for level order. The other is for "who is the smallest now."
:::

:::qa
What does the size check `> 2` mean?
---
The heap is allowed to stay at two seats. At size 1 and size 2 there is no poll, because there is no extra value yet. As soon as the size becomes 3, one poll happens, and the size returns to 2. Both `4` and `1` stay inside without a poll. `7` becomes the third and causes `1` to be removed.

If you change the condition to `>= 2`, a poll happens as soon as the second number arrives. After `4`, `1` is added, the size is 2, and poll removes `1`. The rest of the trace changes, and the seats at the end are no longer the top 2. A size equal to K should be allowed. Extra means the size has grown larger than K.
:::
