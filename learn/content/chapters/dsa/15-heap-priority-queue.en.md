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

Ola treats the nearest driver as the smallest distance and take that driver first. Uber could use the same public idea. This chapter uses that picture for a min-heap. It is not a private Ola number, and it is not a private Uber number.

## 1. Min-heap

:::company
name: Google Maps
hi: Google Maps nearest driver ko sabse chhoti distance maan kar pehle nikal hai. Uber bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Google Maps treats the nearest driver as the smallest distance and takes that driver out first. Uber uses the same public idea. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Nearest driver
subtitle: Like Google Maps, the smallest distance comes out first
nodes: Drivers | Smallest | Next
captions: add | root | poll
pill: ok | nearest
step: 1. Add | A new distance goes into the heap | focus: 0
step: 2. Poll | The smallest distance comes out first | focus: 1
step: 3. Next | In "Nearest driver", Next is the last stop, after Smallest. The note "poll" is what you check on this stop: Next means poll at this moment. | focus: 2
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

Ola keeps driver distances in this shape. The nearest driver is the smallest distance, so that distance would sit at the root and come out first. Uber could use the same public idea. A later, nearer driver can pass an earlier, farther one. Arrival time is not the priority. This is not a claim about a private dispatch number.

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
name: Zomato
hi: Zomato har driver ki lambi list ki jagah kuch hi seats rakhta hai. Nearest driver phir bhi sabse chhoti distance hai. Uber bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai.
en: Zomato keeps a short list of drivers instead of sorting every driver. The nearest driver is still the smallest distance. Uber uses the same public idea. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Only K seats
subtitle: Like Zomato, a short list replaces a long list of drivers
nodes: Add | Size | Drop
captions: new number | limit K | current smallest
pill: ok | short list
step: 1. Add the number | The new number goes into the heap | focus: 0
step: 2. Past K | When the size grows past K, poll removes the current smallest | focus: 1
step: 3. Drop | In "Only K seats", Drop is the last stop, after Size. The note "current smallest" is what you check on this stop: Drop means current smallest at this moment. | focus: 2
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
step: 3. poll | In this file K is 2, and the list is 4, 1, 7, 3. | focus: 2
step: 4. heap.add(v) | The idea is that the heap should not hold more than K numbers. | focus: 3
:::

Sometimes you do not want the whole sorted list. You want only the K largest values. In this file K is `2`, and the list is `4, 1, 7, 3`. The idea is that the heap should not hold more than K numbers. The numbers that remain in the seats at the end are the top 2.

The min-heap is here because we need to know the weakest member of the group. Weakest means the smallest of these seats. When a new number arrives, we remove the smallest of the three. The min-heap gives that smallest at once through `poll`. A max-heap would give the largest, and the weakest seat would stay hidden. A small heap for the top largest values looks backwards the first time. After the trace it looks straight.

The loop does two jobs on every value. First `heap.add(v)`. Then, if `heap.size() > 2`, it calls `heap.poll()`. The return value of poll is not used in this loop. That number was thrown away. The size check is `> 2`, not `>= 2`. Size 2 is allowed. A poll happens only after a third number arrives.

Picture a coach who has only two chairs, for the best times. When a third runner arrives, the weakest time among the three gives up the chair. The coach does not sort the whole city's list every time. The coach has two chairs and one question: who is the weakest among them?

Ola keeps a short list of drivers instead of sorting every driver in the city. The nearest driver is still the smallest distance, which is the min-heap from the previous section. This section's program uses the same kind of size limit for a different question: it keeps the largest numbers by dropping the current smallest. Uber could use the same public idea of a short list. The size `2` in the file is the chapter's sample, not a private fleet number.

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
name: Swiggy
hi: Swiggy agla nearest driver poori city ko sort kiye bina nikal hai, kyunki nearest sabse chhoti distance hai. Uber bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Swiggy takes the next nearest driver without sorting every driver in the city, because the nearest driver is the smallest distance. Uber uses the same public idea. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Next nearest, not a full sort
subtitle: Like Swiggy, the nearest driver comes out without sorting the whole city
nodes: Ask | Heap | Answer
captions: next driver | smallest distance | poll
pill: ok | few
step: 1. Need one driver | The smallest distance is enough | focus: 0
step: 2. Skip the full sort | A fully sorted line is for the moment when you need every number in order | focus: 1
step: 3. Answer | In "Next nearest, not a full sort", Answer is the last stop, after Heap. The note "poll" is what you check on this stop: Answer means poll at this moment. | focus: 2
:::

### 3.1 You need a few values

:::steps
title: You need a few values
subtitle: Like a worked trace of You need a few values
nodes: 4, 1, 7, 3 | 1, 3, 4, 7 | MinHeapDemo | 2
captions: start | check | result | edge
pill: ok | trace
step: 1. 4, 1, 7, 3 | If you sort all of 4, 1, 7, 3, you get 1, 3, 4, 7. | focus: 0
step: 2. 1, 3, 4, 7 | The last two numbers are the top 2, except their order looks reversed when the sort runs from small to large. | focus: 1
step: 3. MinHeapDemo | On four numbers the difference is small. | focus: 2
step: 4. 2 | The difference shows when the list has a huge number of values and you want the 2 largest, or the 10 largest. | focus: 3
:::

If you sort all of `4, 1, 7, 3`, you get `1, 3, 4, 7`. The last two numbers are the top 2, except their order looks reversed when the sort runs from small to large. On four numbers the difference is small. The difference shows when the list has a huge number of values and you want the 2 largest, or the 10 largest. The heap then holds only K seats. It does not build a new sorted copy of the whole list.

The second difference is that numbers keep arriving in the middle. On a min-heap you can poll at any time and take "the smallest so far," then add a new number. `MinHeapDemo` shows that, without a top-K limit. A full sort is the straight tool when you want the final order of every number at once, and the list is not changing. A heap is the straight tool when you want the next smallest, or only the K largest.

The top-K file hard-codes K as `2`. `size() > 2` is that place. If K has to change, this `2` changes, and at the end you poll as many times as there are seats left. In this sample there are two seats, so there are two output polls. The poll inside the loop is not output. It is cleanup.

Remember this line in an interview. "I want the K largest, the heap is a min-heap, the size is K, because poll removes the weakest." If you say it backwards, the code goes backwards too. A max-heap of size K is the tool for taking the K smallest, because poll there removes the largest. The question in this chapter is the largest, so the heap is a min-heap.

Ola asks for the next nearest driver without sorting every driver in the city. The nearest driver is the smallest distance, so one poll on a min-heap is enough for that question. If the question is a short list of the largest scores instead, the size limit from the previous section keeps those seats and drops the current smallest. Uber could use the same public idea. Neither picture is a private fleet size.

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

:::answer
**Answer:** `5`. With `k = 2`, that is the second largest.

On `3, 2, 1, 5, 6, 4`, a min-heap stays at size `2`. `3` and `2` remain, `1` is smaller than both and is polled. `5` arrives and `2` leaves. `6` arrives and `3` leaves. `4` arrives and leaves because it is the smaller one. The peek is `5`. `k` is 1-based, so `k = 1` would be the largest. Duplicates are allowed. The cost is `O(n log k)`.

```java Dsa15I1.java run
import java.util.PriorityQueue;
public class Dsa15I1 {
    public static void main(String[] args) {
        // a min-heap of size k keeps the k largest, and the peek is the kth
        int[] a = {3, 2, 1, 5, 6, 4};
        int k = 2;
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > k) heap.poll();
        }
        System.out.println(heap.peek());
    }
}
```

**Expected output**

```output
5
```

**Time and space:** The min-heap is `O(n log k)` time and `O(k)` space.

**Edges:** `k = 1` is the largest. `k = n` is the smallest, the whole array. Peek on an empty array is illegal. Two equal `5`s can both keep a seat.
:::

2. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). Counts first in `O(n)`, then a heap in `O(n log k)`.

:::answer
**Answer:** `1` and `2`.

On `1, 1, 1, 2, 2, 3` the counts are `3`, `2`, and `1`. A min-heap of size `2` is ordered by frequency. `3` is the weakest and leaves. What remains is `1` (three times) and `2` (two times). The counts are `O(n)`, and the heap is `O(n log k)`.

```java Dsa15I2.java run
import java.util.HashMap;
import java.util.Map;
import java.util.PriorityQueue;
public class Dsa15I2 {
    public static void main(String[] args) {
        // keep the k highest frequencies in a min-heap
        int[] a = {1, 1, 1, 2, 2, 3};
        int k = 2;
        Map<Integer, Integer> count = new HashMap<>();
        for (int v : a) count.put(v, count.getOrDefault(v, 0) + 1);
        PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> count.get(x) - count.get(y));
        for (int v : count.keySet()) {
            heap.add(v);
            if (heap.size() > k) heap.poll();
        }
        int[] out = new int[k];
        for (int i = k - 1; i >= 0; i--) out[i] = heap.poll();
        System.out.println(out[0]);
        System.out.println(out[1]);
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** The counts are `O(n)` time, the heap is `O(n log k)` time, and the space is `O(n)`.

**Edges:** `k = 1` is the most frequent value. Equal frequencies do not have one fixed order. An empty array has no number. One number with `k = 1` is that number.
:::

3. [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/). Two heaps. Each add is `O(log n)`. The median is `O(1)`. An even count takes the average.

:::answer
**Answer:** After two numbers the median is `1.5`. After three it is `2.0`.

`1` sits in the lower max-heap. `2` sits in the upper min-heap. The count is even, so the average is `(1+2)/2 = 1.5`. `3` arrives, and after the balance the lower heap holds `2` and the upper heap holds `3`. The count is odd, so the median is the top of the lower heap, `2.0`. Each add is `O(log n)`. The median is `O(1)`.

```java Dsa15I3.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class Dsa15I3 {
    public static void main(String[] args) {
        // lower is a max-heap, upper is a min-heap, sizes stay within one
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();
        int[] data = {1, 2, 3};
        for (int i = 0; i < data.length; i++) {
            low.add(data[i]);
            high.add(low.poll());
            if (high.size() > low.size()) low.add(high.poll());
            if (i == 1 || i == 2) {
                if (low.size() > high.size()) System.out.println((double) low.peek());
                else System.out.println((low.peek() + high.peek()) / 2.0);
            }
        }
    }
}
```

**Expected output**

```output
1.5
2.0
```

**Time and space:** Each add is `O(log n)` time. The median is `O(1)`. The two heaps are `O(n)` space.

**Edges:** One number is its own median. An even count takes the average. Peek on an empty stream is illegal. Negative numbers do not break the order.
:::

4. [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/). A max-heap of size `k` is `O(n log k)`. The square of the distance is enough. A square root is not required.

:::answer
**Answer:** `(-2, 2)`.

The square for `(1, 3)` is `1+9 = 10`. The square for `(-2, 2)` is `4+4 = 8`. `k = 1`. A max-heap keeps the farther point on top. `10` is larger than `8`, so it is polled. What remains is `(-2, 2)`. A square root is not required. The order of the squares is the same. The cost is `O(n log k)`.

```java Dsa15I4.java run
import java.util.PriorityQueue;
public class Dsa15I4 {
    public static void main(String[] args) {
        // max-heap of size k drops the farther point, compare squares
        int[][] pts = {{1, 3}, {-2, 2}};
        int k = 1;
        PriorityQueue<int[]> heap = new PriorityQueue<>(
            (p, q) -> (q[0] * q[0] + q[1] * q[1]) - (p[0] * p[0] + p[1] * p[1]));
        for (int[] p : pts) {
            heap.add(p);
            if (heap.size() > k) heap.poll();
        }
        int[] best = heap.peek();
        System.out.println(best[0] + " " + best[1]);
    }
}
```

**Expected output**

```output
-2 2
```

**Time and space:** The max-heap is `O(n log k)` time and `O(k)` space.

**Edges:** `k = 1` is the nearest point. When `k` equals the number of points, every point stays. The origin `(0, 0)` has distance `0`. Equal distances may keep any of the `k` points.
:::

5. [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/). A max-heap, each smash `O(log n)`. At the end `0` or `1` stone remains.

:::answer
**Answer:** `1`.

On `2, 7, 4, 1, 8, 1`, the max-heap smashes `8` and `7`, and the difference `1` goes back. Then `4` and `2`, difference `2`. Then `2` and `1`, difference `1`. Then `1` and `1`, difference `0`, which does not go back. One stone remains, weight `1`. Each smash is `O(log n)`. The end is `0` or `1` stone.

```java Dsa15I5.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class Dsa15I5 {
    public static void main(String[] args) {
        // smash the two heaviest, put the positive difference back
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : new int[]{2, 7, 4, 1, 8, 1}) heap.add(s);
        while (heap.size() > 1) {
            int a = heap.poll();
            int b = heap.poll();
            if (a != b) heap.add(a - b);
        }
        System.out.println(heap.isEmpty() ? 0 : heap.poll());
    }
}
```

**Expected output**

```output
1
```

**Time and space:** Each smash is `O(log n)`, the total is `O(n log n)` time, and the space is `O(n)`.

**Edges:** One stone is that weight. Two equal stones leave `0`. An empty pile is `0`. A difference of `0` does not go back into the heap.
:::

6. [Task Scheduler](https://leetcode.com/problems/task-scheduler/). The max of the frequencies. A heap simulation or a formula. Forgetting the idle count is wrong.

:::answer
**Answer:** `8`.

On `A A A B B B` with `n = 2`, the max frequency is `3`, and two tasks share it. The formula is `(3-1)*(2+1) + 2 = 8`. The schedule is `A B idle A B idle A B`. Forgetting the idle slots gives `6`, which is wrong. `8` is larger than the task length `6`.

```java Dsa15I6.java run
public class Dsa15I6 {
    public static void main(String[] args) {
        // (maxFreq - 1) gaps of n+1, plus the tasks that share that max
        char[] tasks = {'A', 'A', 'A', 'B', 'B', 'B'};
        int n = 2;
        int[] freq = new int[26];
        for (char c : tasks) freq[c - 'A']++;
        int max = 0;
        int ties = 0;
        for (int f : freq) {
            if (f > max) { max = f; ties = 1; }
            else if (f == max) ties++;
        }
        int formula = (max - 1) * (n + 1) + ties;
        System.out.println(Math.max(formula, tasks.length));
    }
}
```

**Expected output**

```output
8
```

**Time and space:** The frequencies are `O(n)` time and `O(1)` space on `26`. A heap simulation can be `O(n log k)`.

**Edges:** `n = 0` has no idle, so the answer is the number of tasks. One task is `1`. When the max frequency is `1` and there are enough tasks, there is no idle. Forgetting idle makes the answer too small.
:::

7. [Merge K Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/). A heap of size `k`, time `O(n log k)`. When `k` is 0 the answer is null.

:::answer
**Answer:** `1 1 2 3 4 4 5 6`.

The lists are `1→4→5`, `1→3→4`, and `2→6`. The heap holds the three heads. Each step removes the smallest and puts that node's next into the heap. The size stays `k` until the lists run out. The cost is `O(n log k)`. When `k` is `0`, the answer is `null`.

```java Dsa15I7.java run
import java.util.PriorityQueue;
public class Dsa15I7 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // the heap holds one node from each list, always the current head
        Node a = new Node(1); a.next = new Node(4); a.next.next = new Node(5);
        Node b = new Node(1); b.next = new Node(3); b.next.next = new Node(4);
        Node c = new Node(2); c.next = new Node(6);
        PriorityQueue<Node> heap = new PriorityQueue<>((x, y) -> x.value - y.value);
        if (a != null) heap.add(a);
        if (b != null) heap.add(b);
        if (c != null) heap.add(c);
        StringBuilder sb = new StringBuilder();
        while (!heap.isEmpty()) {
            Node n = heap.poll();
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
            if (n.next != null) heap.add(n.next);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 1 2 3 4 4 5 6
```

**Time and space:** The heap has size `k`, the time is `O(n log k)`, and the space is `O(k)`.

**Edges:** `k = 0` returns `null`. One list comes out unchanged. An empty list does not enter the heap. Equal heads may leave in either order. This compare is not stable.
:::
## Summary

- **1. Min-heap.** A min-heap is a tree in which a parent is smaller than or equal to its children.
- **2. Top K.** Sometimes you do not want the whole sorted list.
- **3. Heap versus full sort.** If you sort all of `4, 1, 7, 3`, you get `1, 3, 4, 7`.
- `PriorityQueue` on integers is a min-heap. `poll` takes out the smallest. For the top K largest values, keep the heap size at K and, when an extra value arrives, throw away that same smallest. Printing the heap directly is not a sorted line.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. In `5, 1, 3`, why is the first poll 1, when 5 was added first?

:::answer
**Answer:** The first poll is `1`. `5` was added first, but a min-heap keeps the smallest value at the root.

`5` is alone at the root. `1` is smaller, so it becomes the root. `3` stays a child. Poll removes the root `1`, not the arrival order.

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

**Time and space:** Three adds are `O(log n)` each, and poll is `O(log n)`. The space is `O(n)`.

**Edges:** One number polls as itself, even when it is large. Poll on an empty heap returns `null`. With two equal numbers, either one may leave first.
:::

2. Why is the second poll not 5?

:::answer
**Answer:** The second poll is `3`, not `5`. `3 < 5`, so `3` leaves first. `5` stays inside.

After `1` leaves, `5` and `3` remain. The new root is `3`. The second poll is `3`. `5` would be the third poll, and this program does not take it.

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

**Time and space:** The two polls are `O(log n)`. The space is `O(n)`.

**Edges:** With only `5` and `1`, the second poll is `5`. A second poll on empty is `null`. One element makes the second poll `null`.
:::

3. In the top-K trace, when is 1 polled, and when is 3 polled?

:::answer
**Answer:** `1` is polled when `7` arrives. `3` is polled when `3` itself arrives.

`4` has size `1`. `1` has size `2`, and there is no poll yet, because `> 2` is false. `7` makes size `3`, and the poll is `1`. What remains is `4, 7`. `3` makes size `3`, and the poll is `3`. What remains is `4, 7`.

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

**Time and space:** The loop is `O(n log k)` time and the heap is `O(k)` space.

**Edges:** Two numbers cause no poll. One number is not polled. If `9` arrived later, `4` would leave, and `7` and `9` would remain.
:::

4. Why does the end print `4` then `7`, and not `7` then `4`?

:::answer
**Answer:** `4` then `7`, because that is poll order on a min-heap. It is not a line from large to small.

At the end the seats hold `4` and `7`. The first poll is the smaller one, `4`. The second is `7`. The top 2 largest values are `7` and `4`. The print does not reverse them.

```java Dsa15Q4.java run
import java.util.PriorityQueue;
public class Dsa15Q4 {
    public static void main(String[] args) {
        // poll order is smallest first, so 4 prints before 7
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > 2) heap.poll();
        }
        System.out.println(heap.poll());
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
4
7
```

**Time and space:** The build is `O(n log k)` time, and the two polls are `O(log k)`. The space is `O(k)`.

**Edges:** One survivor makes the second poll `null`. Two equal numbers do not have a fixed order. A max-heap would give `7` first. This file is a min-heap.
:::

5. If you change `heap.size() > 2` to `>= 2`, what happens to the first two values?

:::answer
**Answer:** `1` leaves as soon as the second value arrives. `4` leaves as soon as `7` arrives. The first two values do not stay together.

`4` has size `1`, and `>= 2` is false. `1` has size `2`, so the poll is `1`, and `4` remains. `7` has size `2`, so the poll is `4`, and `7` remains. `3` has size `2`, so the poll is `3`. The first two values, `4` and `1`, never reach the end.

```java Dsa15Q5.java run
import java.util.PriorityQueue;
public class Dsa15Q5 {
    public static void main(String[] args) {
        // size >= 2 polls as soon as the second value arrives
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        StringBuilder dropped = new StringBuilder();
        for (int v : a) {
            heap.add(v);
            if (heap.size() >= 2) {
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
1 4 3
```

**Time and space:** Each add is `O(log n)` time. The heap stays at size `1`, so the space is `O(1)`.

**Edges:** One number never trips `>= 2`, so it stays. An empty heap does not poll. Put `> 2` back and `4` and `1` stay together until the third number.
:::

6. Why is the heap `toString` `[1, 5, 3]` not sorted?

:::answer
**Answer:** `[1, 5, 3]` is the heap array, not a sorted line. The root is `1`, and the children are `5` and `3`.

A parent is smaller than or equal to its children. `5` and `3` are siblings, so their order against each other is not required. A sorted line would be `[1, 3, 5]`. Poll produces sorted output. `toString` does not.

```java Dsa15Q6.java run
import java.util.PriorityQueue;
public class Dsa15Q6 {
    public static void main(String[] args) {
        // toString is the heap array, parent before children, siblings unsorted
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        System.out.println(heap);
    }
}
```

**Expected output**

```output
[1, 5, 3]
```

**Time and space:** Three adds are `O(log n)`. The array is `O(n)` space.

**Edges:** One number is `[5]`, and the sorted line is the same. Empty is `[]`. Two numbers put the smaller one at the root and the other as a child, so that short line can look sorted. The third sibling opens the order.
:::

7. In an ordinary queue and in this priority queue, who decides the next number?

:::answer
**Answer:** An ordinary queue lets arrival decide, so the next number is `5`. This priority queue lets the smallest value decide, so the next number is `1`.

Both store `5`, then `1`, then `3`. `removeFirst` returns `5`, the one that arrived first. `poll` returns the root `1`. The decider is the value, not the time.

```java Dsa15Q7.java run
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.PriorityQueue;
public class Dsa15Q7 {
    public static void main(String[] args) {
        // arrival order picks 5, the min-heap picks 1
        Deque<Integer> queue = new ArrayDeque<>();
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : new int[]{5, 1, 3}) {
            queue.addLast(v);
            heap.add(v);
        }
        System.out.println(queue.removeFirst());
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
5
1
```

**Time and space:** A queue remove is amortized `O(1)`. A heap poll is `O(log n)`. Both are `O(n)` space.

**Edges:** One number makes both rules return that number. Remove on an empty queue throws. Poll on an empty heap returns `null`. If the arrival order is already sorted, the next number can match.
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
