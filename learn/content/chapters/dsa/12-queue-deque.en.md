---
title: Queue/Deque
slug: queue-deque
section: dsa
description: A FIFO queue, circular queue with modulo wrap-around, and sliding window maximum with a deque of indexes.
tags: [queue, deque, window]
---

## Why it matters

A queue works like a line of people: the one who arrived first leaves first, while a new number joins at the back. On a stack, the last arrival left first; a queue uses the opposite rule.

Three questions sit in this chapter: how `addLast` and `removeFirst` produce the order `10`, `20`, `30`; why the window-maximum deque stores indexes; and why the front is the answer while the output is one line, `3 5 5`.

The first program is a queue: `10` and `20` arrive, `10` leaves first, then `30` joins at the back before `20` and `30` leave. The second program uses `1, 3, 2, 5, 4` with window size `3`, producing the three maximums `3`, `5`, and `5`.

## Definition

A queue is first in, first out. `addLast` adds at the back. `removeFirst` removes from the front. The person who came first leaves first.

A deque can add or remove at both ends. The window-maximum deque stores indexes, not values. Those indexes stay in decreasing value order. The front index is the maximum of the current window.

:::diagram
title: First in, first out
caption: enqueue A, then B, then C. dequeue returns A. B is the new front. C is still at the back.
lane: front A | B | C back
:::

## Example

Brute means the direct approach that gets the right answer even if it is slow or uses extra memory—here, scanning every window for its maximum in roughly `n * k` comparisons. Better and optimal use a deque of candidate indexes, doing three things per step: drop indexes that fell off the left of the window, drop back indexes whose values are smaller than or equal to the new value, and push the new index. Each index enters and leaves once for `O(n)` time, while the deque holds at most `k` indexes.

### 1. Queue

The front is the number that arrived first and has not left yet. The back is the place where a new number joins.

#### 1.1 First in first out

First `addLast(10)` and `addLast(20)` run, making `10` the front, so the first `removeFirst` prints `10`. Then `addLast(30)` puts `30` at the back while `20` is at the front, so the next two `removeFirst` calls print `20` and `30`, leaving the queue empty.

#### 1.2 addLast and removeFirst

`addLast` always writes at the back and `removeFirst` always reads from the front—together those two calls make a queue, whereas mixing in `addFirst` or `removeLast` would break the `10, 20, 30` order.

Because this is a `Deque<Integer>` rather than raw `int`, `10` is autoboxed as an `Integer`, and `println` prints the number directly.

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

#### 3.1 Drop outside and smaller indexes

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

### 4. Circular queue

Think of a clock face with `cap` seats: when `tail` reaches the last seat and seats at the front have emptied, instead of shifting everyone forward in `O(n)`, `tail = (tail + 1) % cap` wraps around to index `0` in `O(1)` time. Tracking `size` tells apart an empty queue (`size == 0`) from a full queue (`size == cap`).

#### 4.1 Wrap-around with modulo

```java CircularQueueDemo.java run
public class CircularQueueDemo {
    static class RingQueue {
        int[] buf;
        int head = 0, tail = 0, size = 0;
        RingQueue(int cap) { buf = new int[cap]; }
        boolean enqueue(int x) {
            if (size == buf.length) return false;
            buf[tail] = x;
            tail = (tail + 1) % buf.length;
            size++;
            return true;
        }
        int dequeue() {
            if (size == 0) return -1;
            int val = buf[head];
            head = (head + 1) % buf.length;
            size--;
            return val;
        }
    }
    public static void main(String[] args) {
        // capacity 3: enqueue 10, 20, 30; dequeue 10; enqueue 40 wraps to index 0
        RingQueue rq = new RingQueue(3);
        rq.enqueue(10);
        rq.enqueue(20);
        rq.enqueue(30);
        System.out.println(rq.dequeue());
        System.out.println(rq.enqueue(40));
        System.out.println(rq.dequeue());
        rq.dequeue();
        rq.dequeue();
        System.out.println(rq.dequeue());
    }
}
```

**Expected output**

```output
10
true
20
-1
```

## Dry run

The queue receives `10` and `20`, prints `10`, then `30` joins at the back and `20`, `30` print. For window max, `1` drops when `3` arrives, and `5` dominates the last two windows, printing `3 5 5`. In `RingQueue`, `dequeue()` guards `if (size == 0) return -1;` so `size` never goes negative, and checking size before `removeFirst` keeps `ArrayDeque` from throwing.

## Common mistakes

- Storing values in the window deque. Then you cannot tell whether the value is still inside the window. Store the index.
- Pushing the new index before the smaller back indexes leave. The deque stops being decreasing.
- Forgetting to remove a front index that is more than `k` steps behind.
- Using a stack for first in, first out. The oldest item gets stuck underneath.

## Summary

- **Queue.** `addLast` joins at the back. `removeFirst` leaves from the front. The one who came first leaves first.
- **Circular queue.** A fixed array wraps `head` and `tail` with `% cap` so freed front slots are reused in `O(1)`.
- **Indexes.** The window deque does not store values. The front index is the maximum of the current window.
- **Two removals.** An outside index falls from the front. A smaller or equal value falls from the back.
- **Print.** The max of the three windows is one line: `3 5 5`.

The next chapter is the tree. One node can have two children.

## Practice

1. On a new array `{4, 2, 1, 5}` with window size `k = 2`, what does `WindowMax` print?

:::answer
**Answer:** It prints `4 2 5`. The three windows of size `2` are `{4, 2}` (max `4`), `{2, 1}` (max `2`), and `{1, 5}` (max `5`).

```java Dsa12Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q1 {
    public static void main(String[] args) {
        // window max on {4, 2, 1, 5} with k = 2
        int[] a = {4, 2, 1, 5};
        int k = 2;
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
4 2 5
```
:::

2. On new values `5` then `15`, how do `push` and `pop` turn this same `ArrayDeque` into a stack, while `addLast` and `removeFirst` make a queue?

:::answer
**Answer:** `push` and `pop` use one side, so the first pop is `15`. `addLast` adds at the back and `removeFirst` removes from the front, so the first remove is `5`. Both store `5` then `15`. A stack is last in, first out. A queue is first in, first out.

```java Dsa12Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q2 {
    public static void main(String[] args) {
        // one side is a stack, two ends are a queue
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(5);
        stack.push(15);
        Deque<Integer> queue = new ArrayDeque<>();
        queue.addLast(5);
        queue.addLast(15);
        System.out.println(stack.pop());
        System.out.println(queue.removeFirst());
    }
}
```

**Expected output**

```output
15
5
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
