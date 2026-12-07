---
title: Queue/Deque
slug: queue-deque
section: dsa
description: A FIFO queue, and sliding window maximum with a deque of indexes.
tags: [queue, deque, window]
---

## Why it matters

A queue is a line where the one who arrived first is the one who leaves first. At a tea stall, the person who stood first gets a glass first. The later person joins at the back. The name of this rule is first in, first out. On a stack, the one who arrived later left first. A queue is the opposite arrangement. Here the entry is at the back and the exit is at the front.

This chapter asks three questions. How do `addLast` and `removeFirst` run a queue, and how does the print `10`, `20`, `30` show that order? Why does the deque of a window maximum keep indexes, why does an index that left the window drop from the front, and why does a smaller value at the back drop? Why is the front the answer, and how do you read the printed windows on one line?

## Definition

A queue is first in, first out. Offer adds at the back. Poll removes from the front. A deque can add or remove at either end. The window-maximum deque stores indexes, not values, and keeps those indexes in decreasing value order. The front index is the maximum of the current window.

:::diagram
title: First in, first out
caption: enqueue A, then B, then C. dequeue returns A. B is the new front. C is still at the back.
lane: front A | B | C back
:::

## Example

Brute force scans each window for its max, about n times k comparisons. The better structure is a deque of candidates. The optimal update drops indexes that have fallen left of the window, drops indexes whose values are smaller than the new value, then pushes the new index. Each index enters and leaves once, so the pass is O(n) time. The deque holds at most k indexes.

### 1. Queue

The front of a queue is the one who arrived first and has not left yet. The back is where a new number joins.

#### 1.1 First in first out

Then `addLast(30)`. `30` joins at the back. The front is `20` and the back is `30`. The next `removeFirst` prints `20`. Now only `30` remains. The last `removeFirst` prints `30`. The queue becomes empty. The three lines are `10`, `20`, `30`.

#### 1.2 addLast and removeFirst

`addLast` always writes at the back. `removeFirst` always reads from the front. Together those two make a queue. `addFirst` and `removeLast` are the other arrangement. They are not in this demo. If you mix them in the middle, the order will not stay `10`, `20`, `30`. Read the method name and think: add at the last, remove from the first.

The deque is of `Integer`, not of `int` itself. `10` stays inside as an `Integer`. `println` shows the number, not a dump of the object. You do not write a separate line to box it. Whatever `removeFirst` returns is what gets printed. You captured the order with the `addLast` calls.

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

The first line is `10`, which arrived first. The second line is `20`. The third line is `30`, which joined at the back in the middle and left last. The queue printed `10`, then `20`, then `30`. A stack would have made the first number `20`. Here the first number is `10`.

### 2. Deque of indexes

In a window maximum, the largest number of every contiguous window of size `k` is required. The deque keeps indexes, not values. The front holds the index of the largest number in that window.

### 3. Window maximum

When the window is full, the value at the front is the maximum of that window. Print it. Do not remove it from the front until it leaves the window.

#### 3.2 Read the printed windows

If you write a separate `println` for each max, the output becomes three lines and it will not match the one-line expected output of this file. The builder holds that one line. A space joins only when some number is already written. No space arrives before the `3` of the first window.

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

> Remember this: a queue joins at the back with `addLast` and leaves from the front with `removeFirst`, so `10` then `20` then `30` come out. The deque of a window maximum keeps indexes. An index that is outside leaves from the front, a smaller value leaves from the back, and the value at the front is the max of that window: `3 5 5`.

## Dry run

The queue demo offers values and then polls the oldest, so the first printed line is 10, the value that went in first among the ones it removes. The window demo keeps indexes. Whenever the front index is the max of a full window, the program prints that value. The printed row is 3 5 5. Say which window each of those three numbers belongs to before you move on. An empty poll is not zero. Check the size first.

## Common mistakes

- Storing values in the window deque and then failing to know whether that value is still inside the window. Store the index.
- Pushing the new index before dropping the smaller ones behind it. The deque would no longer be decreasing.
- Forgetting to drop the front index once it is more than k steps behind.
- Using a stack for first-in-first-out. The oldest item would be stuck at the bottom.

## Summary

- **1. Queue.** The front of a queue is the one who arrived first and has not left yet.
- **2. Deque of indexes.** In a window maximum, the largest number of every contiguous window of size `k` is required.
- **3. Window maximum.** When the window is full, the value at the front is the maximum of that window.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** Peek or pop on empty is illegal. One element peeks as itself. The second pop returns `2`. Pour only when the output is empty, or the order breaks.

## Practice

1. After `10` and `20`, why does the first `removeFirst` not return `20`? Why does `30` still leave last even after joining later?

:::answer
**Answer:** The first `removeFirst` returns `10`, not `20`. `30` leaves last because it joined at the back last. `addLast(10)`, `addLast(20)`. The front is `10`. The first remove is `10`. Then `addLast(30)`, and the front is now `20`. The second remove is `20`. The third remove is `30`.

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
**Answer:** `push` and `pop` use one side, so the first pop is `20`. `addLast` joins at the back and `removeFirst` leaves from the front, so the first remove is `10`. Both store `10` then `20`. The stack is last in, first out.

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
**Answer:** The extra `removeFirst` throws `NoSuchElementException`. The three removes are safe because three adds already happened: `10`, `20`, `30`. A number is sitting there before every one of those removes. The fourth remove hits an empty deque. There is nothing left to take.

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
A new number joins at the back with `addLast`. A number leaves from the front with `removeFirst`. The one who entered first is the one who leaves first, until the one ahead of it has already left. In the demo `10` arrived first and `20` arrived later. The first print is `10`.
:::

:::qa
What do addLast and removeFirst require on an empty deque?
---
`addLast` can run even on an empty deque. The first number is both the front and the back at that moment. `removeFirst` should not run on an empty deque. There is no number to remove, and Java throws an exception. The demo adds three and removes three. Before every remove, something is sitting inside.
:::

:::qa
Why does the window maximum keep indexes, and not values?
---
A value does not say which index it was on. As the window moves forward, an old index goes outside. If only `3` is sitting there, you do not know whether it is the `3` at index `1` or some other one.
:::

:::qa
How does an index that left the window drop from the front?
---
The start of the window is `i - k + 1`. An index that is `i - k` or smaller is before the start. `peekFirst` looks at that index. If `<=` is true, `removeFirst` removes it. There is a loop, so if more than one old index is outside at once, all of them leave.
:::

:::qa
Why does a smaller value at the back leave?
---
The new number is larger than or equal to the old one, and the new index will stay in the window longer. The old smaller index will go outside sooner, and while it is inside it still cannot become the max. At `i = 1` the value is `3` and the value at index `0` is `1`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) — Easy
2. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) — Hard
3. [Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/) — Easy
4. [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/) — Easy
5. [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) — Medium
6. [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/) — Easy
