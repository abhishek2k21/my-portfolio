---
title: Queue/Deque
slug: queue-deque
section: dsa
description: A FIFO queue, and a sliding window maximum with a deque of indexes.
tags: [queue, deque, window]
---

## Why it matters

A queue is a line of people. The person who came first leaves first. A new number joins at the back. On a stack, the one who came later left first. A queue is the other rule.

Three questions sit in this chapter. How do `addLast` and `removeFirst` make the order `10`, `20`, `30`? Why does the window-maximum deque store indexes? Why is the front the answer, and why is the print one line, `3 5 5`?

The first program is a queue. `10` arrives, then `20`. The first one out is `10`. Then `30` joins at the back. The next ones out are `20` and `30`. The second program uses `1, 3, 2, 5, 4`. The window size is `3`. The three maximums are `3`, `5`, and `5`.

## Definition

A queue is first in, first out. `addLast` adds at the back. `removeFirst` removes from the front. The person who came first leaves first.

A deque can add or remove at both ends. The window-maximum deque stores indexes, not values. Those indexes stay in decreasing value order. The front index is the maximum of the current window.

:::diagram
title: First in, first out
caption: enqueue A, then B, then C. dequeue returns A. B is the new front. C is still at the back.
lane: front A | B | C back
:::

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

The brute window maximum scans every window for its max. The comparisons are about n times k. The better structure is a deque of candidates. The optimal update does three jobs. It removes indexes that have fallen out on the left of the window. It removes indexes whose values are smaller than the new value. Then it pushes the new index. Each index enters once and leaves once. The time is O(n). The deque holds at most k indexes.

### 1. Queue

The front is the number that arrived first and has not left yet. The back is the place where a new number joins.

#### 1.1 First in first out

`addLast(10)` and `addLast(20)` happen first. The front is `10`. The first `removeFirst` prints `10`. Then `addLast(30)` runs. The front is now `20`. The back is `30`. The next `removeFirst` prints `20`. The last `removeFirst` prints `30`. The queue is empty.

#### 1.2 addLast and removeFirst

`addLast` always writes at the back. `removeFirst` always reads from the front. Those two calls make a queue. `addFirst` and `removeLast` are a different arrangement. This demo does not use them. If you mix them in, the order will not stay `10`, `20`, `30`.

This is a `Deque<Integer>`, not a raw `int`. `10` sits inside as an `Integer`. `println` shows the number. You do not write a separate boxing line.

```java QueueDemo.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class QueueDemo {
    public static void main(String[] args) {
        // lesson sample
        Deque<Integer> q = new ArrayDeque<>();
        q.addLast(10);
        q.addLast(20);
        System.out.println(q.removeFirst());
        q.addLast(30);
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
    }
}
```

**Expected output**

```output
10
20
30
```

The first line is `10`. The second line is `20`. The third line is `30`. `30` joined at the back in the middle and left last. A stack would have printed `20` first. Here the first number is `10`.

### 2. Deque of indexes

Each window of size `k` needs its largest number. The deque does not store values. It stores indexes. A value alone does not say whether that index is still inside the window. The front holds the index of the largest number in that window.

### 3. Window maximum

First remove a front index that is `i - k` or smaller. That index is outside the window. Then remove back indexes whose value is smaller than or equal to the new `a[i]`. The new index stays in the window longer. Then `addLast` the new index.

When `i >= k - 1`, the window is full. The value at the front is the maximum of that window. Print it. Do not remove the front until that index leaves the window.

#### 3.2 Read the printed windows

The array is `1, 3, 2, 5, 4`. `k` is `3`. The max of the first window `1, 3, 2` is `3`. The max of `3, 2, 5` is `5`. The max of `2, 5, 4` is `5`.

The output is one line: `3 5 5`. A separate `println` for each max would make three lines. That would not match the expected output of this file. A space is added only when a number is already there. No space comes before the first `3`.

```java WindowMax.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class WindowMax {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 3, 2, 5, 4};
        int k = 3;
        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
            if (i >= k - 1) {
                if (out.length() > 0) out.append(' ');
                out.append(a[dq.peekFirst()]);
            }
        }
        System.out.println(out);
    }
}
```

**Expected output**

```output
3 5 5
```

> Remember this: a queue joins at the back with `addLast` and leaves from the front with `removeFirst`. That is why `10`, then `20`, then `30` come out. The window deque stores indexes. An outside index leaves from the front. A smaller value leaves from the back. The front value is the max: `3 5 5`.

## Dry run

The queue takes `10` and `20` first. The first printed line is `10`, because that value arrived first. Then `30` joins at the back. The next lines are `20` and `30`.

The window stores indexes. Index `0` holds `1`. Index `1` holds `3`, which is larger, so `1` falls from the back. The front of the first full window is `3`. When `5` arrives, the smaller indexes fall. The max of the next two windows is `5`. The printed row is `3 5 5`. An empty `removeFirst` is not zero. Check the size first.

## Common mistakes

- Storing values in the window deque. Then you cannot tell whether the value is still inside the window. Store the index.
- Pushing the new index before the smaller back indexes leave. The deque stops being decreasing.
- Forgetting to remove a front index that is more than `k` steps behind.
- Using a stack for first in, first out. The oldest item gets stuck underneath.

## Summary

- **Queue.** `addLast` joins at the back. `removeFirst` leaves from the front. The one who came first leaves first.
- **Sample order.** The prints are `10`, then `20`, then `30`. `30` joined at the back in the middle.
- **Indexes.** The window deque does not store values. The front index is the maximum of the current window.
- **Two removals.** An outside index falls from the front. A smaller or equal value falls from the back.
- **Print.** The max of the three windows is one line: `3 5 5`.

The next chapter is the tree. One node can have two children.

## Practice

1. After `10` and `20`, why is the first `removeFirst` not `20`? Why does `30` still leave last?

:::answer
**Answer:** The first `removeFirst` returns `10`, not `20`. `30` leaves last because it joined at the back last. The front is `10`, then `20`, then `30`. A stack would have popped `20` first.

```java Dsa12Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q1 {
    public static void main(String[] args) {
        // first in leaves first, so 30 is last even though it joins in the middle
        Deque<Integer> q = new ArrayDeque<>();
        q.addLast(10);
        q.addLast(20);
        System.out.println(q.removeFirst());
        q.addLast(30);
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
    }
}
```

**Expected output**

```output
10
20
30
```
:::

2. How do `push` and `pop` turn this same `ArrayDeque` into a stack, while `addLast` and `removeFirst` make a queue?

:::answer
**Answer:** `push` and `pop` use one side, so the first pop is `20`. `addLast` adds at the back and `removeFirst` removes from the front, so the first remove is `10`. Both store `10` then `20`. A stack is last in, first out. A queue is first in, first out.

```java Dsa12Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q2 {
    public static void main(String[] args) {
        // one side is a stack, two ends are a queue
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(10);
        stack.push(20);
        Deque<Integer> queue = new ArrayDeque<>();
        queue.addLast(10);
        queue.addLast(20);
        System.out.println(stack.pop());
        System.out.println(queue.removeFirst());
    }
}
```

**Expected output**

```output
20
10
```
:::

3. What does one extra `removeFirst` do on an empty deque, and why are the three removes in this demo safe?

:::answer
**Answer:** The extra `removeFirst` throws `NoSuchElementException`. The three removes are safe because three adds already happened: `10`, `20`, and `30`. A number is inside before each remove. The fourth remove hits an empty deque.

```java Dsa12Q3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q3 {
    public static void main(String[] args) {
        // three adds make three removes safe, the fourth throws
        Deque<Integer> q = new ArrayDeque<>();
        q.addLast(10);
        q.addLast(20);
        q.addLast(30);
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
        try {
            q.removeFirst();
            System.out.println("no throw");
        } catch (RuntimeException ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
    }
}
```

**Expected output**

```output
10
20
30
NoSuchElementException
```
:::

## Interview Q&A

:::qa
How does a queue keep first in, first out?
---
A new number joins at the back with `addLast`. A number leaves from the front with `removeFirst`. The one that entered first leaves first. In the demo, `10` arrived before `20`. The first print is `10`. `30` joins at the back after that and leaves last.
:::

:::qa
What do addLast and removeFirst require on an empty deque?
---
`addLast` can run on an empty deque. The first number is both the front and the back at that moment. `removeFirst` should not run on an empty deque. There is no number to remove, and Java throws. The demo adds three and removes three.
:::

:::qa
Why does the window maximum store indexes, not values?
---
A value does not say which index it came from. When the window moves forward, the old index falls outside. If only `3` is stored, you cannot tell whether it is the `3` at index `1` or some other `3`. The index is what the `i - k` check needs.
:::

:::qa
How does an index that left the window fall from the front?
---
The window starts at `i - k + 1`. An index that is `i - k` or smaller is before that start. `peekFirst` reads that index. When `<=` is true, `removeFirst` drops it. The loop exists so more than one old index can leave together.
:::

:::qa
Why does a smaller value at the back leave?
---
The new number is larger than or equal to the old one, and the new index stays in the window longer. The old smaller index cannot become the max. At `i = 1` the value is `3`, and the value at index `0` is `1`. That `1` leaves from the back.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) — Easy
2. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) — Hard
3. [Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/) — Easy
4. [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/) — Easy
5. [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) — Medium
6. [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/) — Easy
