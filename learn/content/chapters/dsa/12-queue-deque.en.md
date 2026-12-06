---
title: Queue/Deque
slug: queue-deque
section: dsa
description: A FIFO queue, and sliding window maximum with a deque of indexes.
tags: [queue, deque, window]
---

## Introduction

A queue is a line where the one who arrived first is the one who leaves first. At a tea stall, the person who stood first gets a glass first. The later person joins at the back. The name of this rule is first in, first out. On a stack, the one who arrived later left first. A queue is the opposite arrangement. Here the entry is at the back and the exit is at the front.

This chapter asks three questions. How do `addLast` and `removeFirst` run a queue, and how does the print `10`, `20`, `30` show that order? Why does the deque of a window maximum keep indexes, why does an index that left the window drop from the front, and why does a smaller value at the back drop? Why is the front the answer, and how do you read the printed windows on one line?

The first program is a queue. `10` arrives, then `20`. The first one out is `10`. Then `30` joins at the back. The next ones out are `20` and `30`. The order is `10`, `20`, `30`, even though `30` arrived in the middle. The second program has the array `1, 3, 2, 5, 4` and a window size of `3`. The maximums of the three windows are `3`, `5`, and `5`. The program writes them on one line: `3 5 5`.

Both programs use `ArrayDeque`. The previous chapter turned it into a stack with `push` and `pop`. Here a queue is built with `addLast` and `removeFirst`. The window deque removes from both sides: from the front, the index that left the window, and from the back, the index whose value is smaller than or equal to the new number. Same class, different method, different rule. Do not call `removeFirst` on an empty deque. That crashes. The first program removes only as many times as it added.

## 1. Queue

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: order queue mein pehle aaye order ko pehle nikaale aur naya order peeche jode.
en: Google Maps runs an order queue where the first order in is the first order served, and a new order joins at the back. In public, a person searches a place and the map draws a route.
:::

:::steps
title: First order out
subtitle: Like a Google Maps order queue serving the first order first
nodes: 10 | 20 | 30
captions: removeFirst | still waiting | addLast
pill: ok | 10 then 20 then 30
step: 1. First out | 10 and 20 join, and removeFirst returns 10 | focus: 0
step: 3. 30 at the back | 30 joins with addLast, then 20 leaves, and 30 leaves last | focus: 2
step: 2. 20 | In "First order out", 20 sits between 10 and 30. The note "still waiting" is what you check on this stop: 20 means still waiting at this moment. | focus: 1
:::

The front of a queue is the one who arrived first and has not left yet. The back is where a new number joins.

### 1.1 First in first out

:::steps
title: First in first out
subtitle: Like a worked trace of First in first out
nodes: QueueDemo | Deque<Integer> | addLast(10) | 10
captions: start | check | result | edge
pill: ok | trace
step: 1. QueueDemo | At the start it is empty. | focus: 0
step: 2. Deque<Integer> | Now the queue holds only 10, and that is both the front and the back. | focus: 1
step: 3. addLast(10) | removes the front and returns it. | focus: 2
step: 4. 10 | The front is 20 and the back is 30. | focus: 3
:::

`QueueDemo` builds a `Deque<Integer>`. At the start it is empty. `addLast(10)` puts `10` at the back. Now the queue holds only `10`, and that is both the front and the back. `addLast(20)` puts `20` behind `10`. The front is still `10`. The back is `20`. `removeFirst` removes the front and returns it. The first `println` writes `10`. `20` remains in the queue.

Then `addLast(30)`. `30` joins at the back. The front is `20` and the back is `30`. The next `removeFirst` prints `20`. Now only `30` remains. The last `removeFirst` prints `30`. The queue becomes empty. The three lines are `10`, `20`, `30`.

`30` arrived after `10` had left, and still `30` left last. It had joined at the back. `20` was already in the line before it, so `20` left first. That is first in, first out. The order of entry was `10`, then `20`, then `30`. The order of exit is the same. A remove arrived in the middle, but the order among the ones that were inside did not change.

If this were a stack, the first `pop` after two `push` calls would give `20`, because `20` arrived later. Here the first print is `10`. That is the difference. The class `ArrayDeque` can become both. `push` puts on one side and `pop` removes from that same side, so last in, first out. `addLast` puts at the back and `removeFirst` removes from the front, so first in, first out. The name deque exists because both ends can be open. Which ends you use is told by your methods.

### 1.2 addLast and removeFirst

`addLast` always writes at the back. `removeFirst` always reads from the front. Together those two make a queue. `addFirst` and `removeLast` are the other arrangement. They are not in this demo. If you mix them in the middle, the order will not stay `10`, `20`, `30`. Read the method name and think: add at the last, remove from the first.

`removeFirst` on an empty queue throws an exception. In this `main`, two adds come before the first remove, so `10` is sitting there. Before the second remove, `20` is still there and `30` has joined. Before the third remove, `30` is sitting there. Three removes, three adds. The account is even. Write one more remove and the empty deque will crash. The sample does not crash.

The deque is of `Integer`, not of `int` itself. `10` stays inside as an `Integer`. `println` shows the number, not a dump of the object. You do not write a separate line to box it. Whatever `removeFirst` returns is what gets printed. You captured the order with the `addLast` calls.

This small demo sits before the window maximum so that front and back come into your hands. The next program also has a front and a back, but there the queue is not a queue of numbers. There it is a deque of indexes, and removal happens from both ends. First settle the straight queue with `10`, `20`, `30`. Then putting the deque on a window is easier.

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

## 2. Deque of indexes

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: hot dishes ki window mein indexes rakhe, bahar wala index front se hataaye aur chhoti value peeche se.
en: Zomato keeps indexes for a window of hot dishes, drop an index that left the window, and drop a smaller value at the back. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Indexes of hot dishes
subtitle: Like a Zomato window of hot dishes kept by index
nodes: idx 0 | idx 1 | idx 3
captions: value 1 dropped | value 3 front | value 5
pill: ok | values fall to the back
step: 1. Smaller at the back | At i = 1 the value is 3, so the value 1 at index 0 leaves | focus: 0
step: 2. New larger | At i = 3 the value is 5, so both 2 and 3 leave from the back | focus: 1
step: 3. idx 3 | In "Indexes of hot dishes", idx 3 is the last stop, after idx 1. The note "value 5" is what you check on this stop: idx 3 means value 5 at this moment. | focus: 2
:::

In a window maximum, the largest number of every contiguous window of size `k` is required. The deque keeps indexes, not values. The front holds the index of the largest number in that window.

### 2.1 Drop what left the window

:::steps
title: Drop what left the window
subtitle: Like a worked trace of Drop what left the window
nodes: 1, 3, 2, 5, 4 | k | 3 | 0
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 3, 2, 5, 4 | The first window is indexes 0, 1, 2, values 1, 3, 2. | focus: 0
step: 2. k | The second window is indexes 1, 2, 3, values 3, 2, 5. | focus: 1
step: 3. 3 | The third window is indexes 2, 3, 4, values 2, 5, 4. | focus: 2
step: 4. 0 | Index is not in the second window. | focus: 3
:::

The array is `1, 3, 2, 5, 4`. `k` is `3`. The first window is indexes `0`, `1`, `2`, values `1`, `3`, `2`. The maximum is `3`. The second window is indexes `1`, `2`, `3`, values `3`, `2`, `5`. The maximum is `5`. The third window is indexes `2`, `3`, `4`, values `2`, `5`, `4`. The maximum is `5`. Index `0` is not in the second window. Index `1` is not in the third window. An index that has left cannot become the answer, no matter how large it was before.

The deque holds an index instead of a value because a value does not tell its own place. `3` does not say that it is at index `1`. If two values are equal, their indexes are different. One may have left and the other may still be inside. If you keep only the value, you cannot make that decision. The value comes out of the index as `a[index]`. It also comes out of the index whether that index is behind `i - k` or not.

At every new index `i` the first job is to remove the old front. The condition is `dq.peekFirst() <= i - k`. The start of the window is `i - k + 1`. An index that is `i - k` or smaller is before the start, which means it is outside. `<=` removes it. `peekFirst` does not remove, it only looks at the front. `removeFirst` removes. The loop runs while the front is outside. In this sample more than one front does not leave at the same time, but the loop is ready.

At `i = 3`, `i - k` is `0`. If the front were `0` it would leave. In the walk, index `0` has already left from the back, so at this step the front is `1` and `1 <= 0` is false. At `i = 4`, `i - k` is `1`. The front at that moment is `3`, which is larger than `1`, so it is inside. Index `1` has also already left, by the value rule. The two removals are different. This subsection is only the removal that means "it left the window."

### 2.2 Drop smaller values at the back

The second `while` removes from the back. If `a[dq.peekLast()] <= a[i]`, that old index is no longer useful. The new index `i` holds a value larger than or equal to it, and the new index will leave the window later, because it is farther to the right. The old smaller index will leave the window sooner, and until then it still cannot become the max, because the new number is larger than or equal to it and will stay inside longer. `removeLast` removes it. Then the new index joins at the back with `addLast`.

At `i = 0`, the value is `1`. The deque is empty. Neither while runs. Index `0` joins. At `i = 1`, the value is `3`. The front `0` is still in the window, because `0 <= 1 - 3` is false. At the back, `a[0]` is `1`, `1 <= 3` is true, and index `0` leaves. Index `1` joins. `3` is larger than `1` and will stay inside longer. `1` cannot become the max while `3` is present.

At `i = 2`, the value is `2`. The front `1` is inside. At the back, `a[1]` is `3`. `3 <= 2` is false. Index `2` joins at the back. The deque indexes are `1`, `2`. The values are `3`, then `2`. The front is larger, and the back is smaller. At `i = 3`, the value is `5`. The front `1` is still larger than `i - k`. At the back, `a[2]` is `2`, `2 <= 5`, and index `2` leaves. Now at the back `a[1]` is `3`, `3 <= 5`, and index `1` leaves. Index `3` joins. The deque holds only `3`. `5` was larger than both old values.

At `i = 4`, the value is `4`. The front `3` is inside, because `3 <= 4 - 3` is false. At the back, `a[3]` is `5`. `5 <= 4` is false. Index `4` joins. The deque is `3`, `4`. The values are `5`, then `4`. Again the front is larger and the back is smaller. That shape is the signature of the deque: indexes grow from left to right, and values get smaller from front to back. When a new larger value arrives, the smaller ones at the back fall, and that is how the shape stays.

## 3. Window maximum

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: har hot-dish window ka max front se padhe aur ek line mein 3 5 5 likhe.
en: Swiggy reads each hot-dish window maximum from the front of the deque and print those maximums on one line. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Hottest dish in each window
subtitle: Like the hottest dish in a Swiggy window
nodes: 3 | 5 | 5
captions: window 1,3,2 | window 3,2,5 | window 2,5,4
pill: ok | 3 5 5
step: 1. First full window | At i = 2 the front value 3 is printed with no leading space | focus: 0
step: 3. Two windows | The value 5 at index 3 stays at the front, and the line becomes 3 5 5 | focus: 2
step: 2. 5 | In "Hottest dish in each window", 5 sits between 3 and 5. The note "window 3,2,5" is what you check on this stop: 5 means window 3,2,5 at this moment. | focus: 1
:::

When the window is full, the value at the front is the maximum of that window. Print it. Do not remove it from the front until it leaves the window.

### 3.1 Front is the answer

:::steps
title: Front is the answer
subtitle: Like a worked trace of Front is the answer
nodes: i >= k - 1 | k | 3 | i >= 2
captions: start | check | result | edge
pill: ok | trace
step: 1. i >= k - 1 | At indexes and the window is not three yet. | focus: 0
step: 2. k | The deque is filling, and nothing is printed. | focus: 1
step: 3. 3 | At the first print happens. | focus: 2
step: 4. i >= 2 | The front index is 1, and a[1] is 3. | focus: 3
:::

The print happens when `i >= k - 1`. `k` is `3`, so `i >= 2`. At indexes `0` and `1` the window is not three yet. The deque is filling, and nothing is printed. At `i = 2` the first print happens. The front index is `1`, and `a[1]` is `3`. That is the max of the first window. At `i = 3` the front index is `3`, value `5`. At `i = 4` the front is still index `3`, value `5`. Index `4` sits at the back and is smaller, so the front did not change.

The front is the answer because the smaller candidates have already left from the back, and the indexes that are outside have already left from the front. The index that remains at the front has the largest value among the remaining values, and it is still in the window. `peekFirst` does not remove it. In the next window that same index can still be the max, the way the value `5` at index `3` stays the max for two windows. If you removed it, the next max would have to be found again.

In the sliding window of a sum, the old sum updated by add and subtract. A maximum does not update that way. If the largest number leaves the window, the next largest can be an old number that you did not keep if you stored only one `max` variable. The deque keeps the candidates that can still win. On this short array, looking at every window from the start also pulls out `3`, `5`, `5`. The gain of the deque is on a long array: each index joins at the back once and leaves once from the front or from the back. The whole window is not scanned again at every step.

`<=` in the value removal also removes an equal value. A new equal index is as large as the old one and will stay inside longer. The old equal one cannot change the max into something better. In this sample two equal maximums are not on different indexes. `5` appears once. The rule still lets the new index keep the equal case.

### 3.2 Read the printed windows

:::steps
title: Read the printed windows
subtitle: Like a worked trace of Read the printed windows
nodes: StringBuilder | 3 5 5 | println | 3
captions: start | check | result | edge
pill: ok | trace
step: 1. StringBuilder | The program does not write each max on a separate line. | focus: 0
step: 2. 3 5 5 | It builds one line in a StringBuilder. | focus: 1
step: 3. println | The first number joins directly. | focus: 2
step: 4. 3 | After that, if the builder is not empty, a space joins first, then the number. | focus: 3
:::

The program does not write each max on a separate line. It builds one line in a `StringBuilder`. The first number joins directly. After that, if the builder is not empty, a space joins first, then the number. So there is a space in the middle and no extra space at the start or the end. After three windows the line is `3 5 5`. One `println` writes that whole line.

`3` is the max of the first window `1, 3, 2`. The first `5` is the max of the second window `3, 2, 5`. The second `5` is the max of the third window `2, 5, 4`. The two `5` values are two windows, not one number written twice by mistake. The value at index `3` stayed at the front in both windows. While reading, count three numbers. `k = 3` and the length is `5`, so the windows are `5 - 3 + 1`, which is three. Three prints are required.

If you write a separate `println` for each max, the output becomes three lines and it will not match the one-line expected output of this file. The builder holds that one line. A space joins only when some number is already written. No space arrives before the `3` of the first window.

A window is not printed until `i` is at least `2`. Do not treat the deque from before that as the answer. At `i = 1` the deque holds index `1`, value `3`, but the window is only two numbers, and `k` asks for three. The print is held back. At `i = 2` the window becomes full and that same `3` enters the line for the first time.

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

There is one line, three maximums, with one space between them. On the array `1, 3, 2, 5, 4` and `k = 3` the window maximums are `3`, then `5`, then `5`. The first `3` is a value, from index `1`. Both `5` values are values, from index `3`. The queue program gave three separate lines. This program gives three numbers on one line.

> Remember this: a queue joins at the back with `addLast` and leaves from the front with `removeFirst`, so `10` then `20` then `30` come out. The deque of a window maximum keeps indexes. An index that is outside leaves from the front, a smaller value leaves from the back, and the value at the front is the max of that window: `3 5 5`.

## Complexity

`addLast` and `removeFirst` on an `ArrayDeque` are amortized `O(1)`. The first element leaves first. The sample queue takes three values out one after another. The space is the elements sitting in the queue, `O(n)` at the worst.

For the window maximum on `1, 3, 2, 5, 4` with `k = 3`, the deque stores indexes. Each index is pushed once at the back and removed once from the front or the back. Time is `O(n)`. Space is `O(k)`, because an index that fell out of the window leaves from the front. Scanning each window from scratch is `O(nk)`. When `k = 1` every element is its own max. When `k = n` there is one window, the max of the whole array. Do not read the front of an empty deque.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| addLast / removeFirst | `O(1) amortized` | `O(n)` | FIFO. This is an array deque, not a linked-list insert at both ends written by hand. |
| Window max, deque | `O(n)` | `O(k)` | Each index enters once and leaves once. The answer sits at the front. |
| Window max, rescan | `O(nk)` | `O(1)` | Correct and slow. The deque removes that repeated work. |
| Empty deque | `O(1)` | `O(1)` | Read the front only after the window is full, `i >= k - 1`. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/). Two stacks. Amortized `O(1)` per operation. On one element the order is trivial.

:::answer
**Answer:** Peek is `1`, pop is `1`, and empty is `false`.

Push `1`, then push `2`. Both sit on the input stack. On peek the output stack is empty, so the input pours across in reverse: `2` first, then `1` on top. Peek is `1`, and pop is also `1`. `2` stays on the output stack, so empty is `false`. On one element the pour is trivial, because there is no second number to reverse. Each element moves from input to output once, amortized `O(1)`.

```java Dsa12I1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I1 {
    static class QueueByStacks {
        Deque<Integer> in = new ArrayDeque<>();
        Deque<Integer> out = new ArrayDeque<>();
        void push(int x) { in.push(x); }
        void pour() {
            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
        }
        int peek() { pour(); return out.peek(); }
        int pop() { pour(); return out.pop(); }
        boolean empty() { return in.isEmpty() && out.isEmpty(); }
    }
    public static void main(String[] args) {
        // pour the input stack only when the output stack is empty
        QueueByStacks q = new QueueByStacks();
        q.push(1);
        q.push(2);
        System.out.println(q.peek());
        System.out.println(q.pop());
        System.out.println(q.empty());
    }
}
```

**Expected output**

```output
1
1
false
```

**Time and space:** Each operation is amortized `O(1)` time. The two stacks are `O(n)` space.

**Edges:** Peek or pop on empty is illegal. One element peeks as itself. The second pop returns `2`. Pour only when the output is empty, or the order breaks.
:::

2. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/). A deque is `O(n)`. Drop an index from the front when it is older than `k`.

:::answer
**Answer:** `3 3 5 5 6 7`.

On `1, 3, -1, -3, 5, 3, 6, 7` with `k = 3`, the first window max is `3`. The next window is also `3`, because `-1` is smaller. Then `5` becomes the front and stays for two windows. Then `6`, then `7`. Drop a front index that is less than or equal to `i - k`. Drop a smaller or equal value from the back. The deque is `O(n)`.

```java Dsa12I2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I2 {
    public static void main(String[] args) {
        // front index is the max, drop indexes that fell out of k
        int[] a = {1, 3, -1, -3, 5, 3, 6, 7};
        int k = 3;
        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
            if (i >= k - 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(a[dq.peekFirst()]);
            }
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
3 3 5 5 6 7
```

**Time and space:** The deque is `O(n)` time and `O(k)` space.

**Edges:** An empty array has no window. `k = 1` makes the array itself the line. `k` equal to the length prints one max. Negative numbers do not break the compare.
:::

3. [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/). A fixed array gives `O(1)` operations. Full and empty must look different.

:::answer
**Answer:** The fourth enqueue is `false`. The rear is `3`. After the dequeue, `4` wraps, the front is `2`, and the rear is `4`.

The capacity is `3`. `1`, `2`, and `3` fit. The size is `3`, the ring is full, and `4` does not enter. The rear index `(head + size - 1) % 3` holds `3`. Dequeue moves the head to `1` and the size to `2`. `4` sits at slot `(1 + 2) % 3 = 0`. The front is now `2` and the rear is `4`. Size `0` is empty and size `3` is full. Those two states do not look the same just because `head` matches.

```java Dsa12I3.java run
public class Dsa12I3 {
    static class CircularQueue {
        int[] a;
        int head;
        int size;
        CircularQueue(int k) { a = new int[k]; }
        boolean enQueue(int v) {
            if (size == a.length) return false;
            a[(head + size) % a.length] = v;
            size++;
            return true;
        }
        boolean deQueue() {
            if (size == 0) return false;
            head = (head + 1) % a.length;
            size--;
            return true;
        }
        int front() { return size == 0 ? -1 : a[head]; }
        int rear() { return size == 0 ? -1 : a[(head + size - 1) % a.length]; }
        boolean isFull() { return size == a.length; }
    }
    public static void main(String[] args) {
        // size separates full from empty on a fixed ring
        CircularQueue q = new CircularQueue(3);
        System.out.println(q.enQueue(1));
        System.out.println(q.enQueue(2));
        System.out.println(q.enQueue(3));
        System.out.println(q.enQueue(4));
        System.out.println(q.rear());
        System.out.println(q.isFull());
        System.out.println(q.deQueue());
        System.out.println(q.enQueue(4));
        System.out.println(q.rear());
        System.out.println(q.front());
    }
}
```

**Expected output**

```output
true
true
true
false
3
true
true
true
4
2
```

**Time and space:** Each operation is `O(1)` time. The fixed array is `O(k)` space.

**Edges:** Capacity `1` becomes full on one enqueue, and a dequeue makes it empty again. Front and rear on empty are `-1`. Dequeue on empty is `false`, not a crash. The head can wrap back to `0`.
:::

4. [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/). The window sum is `O(1)` per call. Before `k` values arrive, divide by the size you have, not by `k`.

:::answer
**Answer:** `1.0`, `5.5`, `4.666666666666667`, `6.0`.

The window is `3`. `1` is alone, the size is `1`, and the average is `1.0`. Dividing by `k` would give the wrong `0.333`. `1` and `10` have size `2`, sum `11`, average `5.5`. When `3` arrives the size is `3`, the sum is `14`, and the average is `14/3`. `5` arrives, `1` leaves, the sum is `10 + 3 + 5 = 18`, and the average is `6.0`. Each call updates the sum in `O(1)`.

```java Dsa12I4.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I4 {
    public static void main(String[] args) {
        // divide by the values you have, not by k, until the window is full
        int k = 3;
        Deque<Integer> q = new ArrayDeque<>();
        int sum = 0;
        for (int x : new int[]{1, 10, 3, 5}) {
            q.addLast(x);
            sum += x;
            if (q.size() > k) sum -= q.removeFirst();
            System.out.println(sum / (double) q.size());
        }
    }
}
```

**Expected output**

```output
1.0
5.5
4.666666666666667
6.0
```

**Time and space:** Each call is `O(1)` time. The window is `O(k)` space.

**Edges:** The first call divides by size `1`. `k = 1` makes the average the current value. An empty stream has no next call. After the window is full, the old value leaves the sum.
:::

5. [Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/). Drop old timestamps from the queue. Each call is amortized `O(1)`.

:::answer
**Answer:** `1`, `2`, `3`, `3`.

`ping(1)` leaves the queue at `1`, size `1`. `ping(100)` makes the size `2`. `ping(3001)` covers `[1, 3001]`, `1` is still inside, and the size is `3`. `ping(3002)` covers `[2, 3002]`, so `1` is outside and leaves. What remains is `100, 3001, 3002`, size `3`. Each timestamp enters once and leaves once, amortized `O(1)`.

```java Dsa12I5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I5 {
    public static void main(String[] args) {
        // drop a timestamp once it is more than 3000 ms old
        Deque<Integer> q = new ArrayDeque<>();
        for (int t : new int[]{1, 100, 3001, 3002}) {
            q.addLast(t);
            while (q.peekFirst() < t - 3000) q.removeFirst();
            System.out.println(q.size());
        }
    }
}
```

**Expected output**

```output
1
2
3
3
```

**Time and space:** Each ping is amortized `O(1)` time. The queue is `O(n)` space in the worst case.

**Edges:** One ping is `1`. The same timestamp twice keeps both inside. A front older than `3000` leaves. A front equal to `t - 3000` stays. The first ping on an empty queue has size `1`.
:::

6. [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/). A queue simulation is `O(n * tickets)`. A direct formula is also `O(n)`.

:::answer
**Answer:** `6` seconds.

`tickets` is `2, 3, 2` and `k` is `2`. Person `2` needs `2` tickets. Everyone at that index or before contributes `min(tickets[i], 2)` seconds: `2`, `2`, `2`. Everyone after `k` would contribute `min(tickets[i], 1)`, and there is nobody after. The total is `6`. A queue simulation spends one second per ticket, `O(n * tickets)`. This formula is `O(n)`.

```java Dsa12I6.java run
public class Dsa12I6 {
    public static void main(String[] args) {
        // people at or before k buy up to tickets[k], people after buy one less
        int[] tickets = {2, 3, 2};
        int k = 2;
        int need = tickets[k];
        int time = 0;
        for (int i = 0; i < tickets.length; i++) {
            if (i <= k) time += Math.min(tickets[i], need);
            else time += Math.min(tickets[i], need - 1);
        }
        System.out.println(time);
    }
}
```

**Expected output**

```output
6
```

**Time and space:** The formula is `O(n)` time and `O(1)` space. The simulation is `O(n * tickets)` time.

**Edges:** `k = 0` gives the first person `tickets[0]` seconds, and later people buy one less. One person takes exactly that person's tickets. When `tickets[k]` is `1`, everyone contributes at most `1`, and people after `k` contribute `0`.
:::

7. [Reveal Cards In Increasing Order](https://leetcode.com/problems/reveal-cards-in-increasing-order/). Simulate the indexes with a deque in `O(n)`. Then place the sorted values on those indexes.

:::answer
**Answer:** `2 13 3 11 5 17 7`.

The sorted deck is `2, 3, 5, 7, 11, 13, 17`. Indexes `0..6` sit on a deque. Give the front index the next smallest card, then send the next index to the back. Index `0` gets `2`, `2` gets `3`, `4` gets `5`, `6` gets `7`, `3` gets `11`, `1` gets `13`, and `5` gets `17`. The deque simulation is `O(n)` after the `O(n log n)` sort.

```java Dsa12I7.java run
import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;
public class Dsa12I7 {
    public static void main(String[] args) {
        // reveal the next sorted card, then move the next index to the back
        int[] deck = {17, 13, 11, 2, 3, 5, 7};
        Arrays.sort(deck);
        Deque<Integer> idx = new ArrayDeque<>();
        for (int i = 0; i < deck.length; i++) idx.add(i);
        int[] ans = new int[deck.length];
        for (int v : deck) {
            ans[idx.removeFirst()] = v;
            if (!idx.isEmpty()) idx.addLast(idx.removeFirst());
        }
        StringBuilder sb = new StringBuilder();
        for (int v : ans) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(v);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
2 13 3 11 5 17 7
```

**Time and space:** The sort is `O(n log n)` time, and the deque is `O(n)` time and `O(n)` space.

**Edges:** One card is that same card. Two cards put the first sorted card at index `0` and the second at index `1`, with no index left to move. An empty deck is an empty line.
:::
## Summary

- **1. Queue.** The front of a queue is the one who arrived first and has not left yet.
- **2. Deque of indexes.** In a window maximum, the largest number of every contiguous window of size `k` is required.
- **3. Window maximum.** When the window is full, the value at the front is the maximum of that window.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. After `10` and `20`, why does the first `removeFirst` not return `20`? Why does `30` still leave last even after joining later?

:::answer
**Answer:** The first `removeFirst` returns `10`, not `20`. `30` leaves last because it joined at the back last.

`addLast(10)`, `addLast(20)`. The front is `10`. The first remove is `10`. Then `addLast(30)`, and the front is now `20`. The second remove is `20`. The third remove is `30`. A stack would have popped `20` first. Here the two ends are different.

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

**Time and space:** The three removes are amortized `O(1)`. The queue is `O(n)` space.

**Edges:** One add makes the first remove that same number. Remove on empty throws. `30` joins after `10` has left, and it still does not leave before `20`.
:::

2. How do `push` and `pop` turn this same `ArrayDeque` into a stack, while `addLast` and `removeFirst` make a queue?

:::answer
**Answer:** `push` and `pop` use one side, so the first pop is `20`. `addLast` joins at the back and `removeFirst` leaves from the front, so the first remove is `10`.

Both store `10` then `20`. The stack is last in, first out. The queue is first in, first out. The class is the same. The method names choose the rule.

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

**Time and space:** Both operations are amortized `O(1)` time and `O(1)` extra space on these two numbers.

**Edges:** `pop` and `removeFirst` both throw on an empty deque. One number returns that same number under both rules. `addFirst` would change the queue front. This demo does not call it.
:::

3. What does one extra `removeFirst` do on an empty deque, and why are the three removes in this demo safe?

:::answer
**Answer:** The extra `removeFirst` throws `NoSuchElementException`. The three removes are safe because three adds already happened: `10`, `20`, `30`.

A number is sitting there before every one of those removes. The fourth remove hits an empty deque. There is nothing left to take.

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

**Time and space:** The removes are amortized `O(1)` time. The queue is `O(n)` space while the numbers are stored.

**Edges:** Starting empty makes the first remove throw at once. One add makes one remove safe, and the second throws. `addLast` on an empty deque is safe. That first number is both the front and the back.
:::

4. Why does the window maximum keep indexes instead of values? Why is a value alone not enough when two values are equal?

:::answer
**Answer:** An index records the place. A value does not. On `5, 1, 5` with `k = 2`, the first `5` at index `0` leaves the window, and the second `5` at index `2` stays at the front.

At `i = 2`, `0 <= 2 - 2`. Index `0` is outside. A deque that stored only the value `5` would see both fives as the same and could not tell which one left. The value at index `2` is still the max, `5`.

```java Dsa12Q4.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q4 {
    public static void main(String[] args) {
        // equal values stay distinct because the deque stores indexes
        int[] a = {5, 1, 5};
        int k = 2;
        Deque<Integer> dq = new ArrayDeque<>();
        int dropped = -1;
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dropped = dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
        }
        System.out.println(dropped);
        System.out.println(dq.peekFirst());
        System.out.println(a[dq.peekFirst()]);
    }
}
```

**Expected output**

```output
0
2
5
```

**Time and space:** The deque walk is `O(n)` time and `O(k)` space.

**Edges:** `k = 1` makes every index its own front, and the old index leaves at once. One element is never dropped. Two different indexes with the same value collapse into one entry in a value-only deque.
:::

5. At `i = 3`, how is index `0` outside the window, and how does the condition `<= i - k` catch it?

:::answer
**Answer:** `i - k = 0`. Index `0` is `<= 0`, so it is before the window start `1`. The condition catches it.

`k = 3`. The window start is `i - k + 1 = 1`. Index `0` equals `i - k`, so it is before that start. `peekFirst() <= i - k` is true, and `removeFirst` drops it. In this chapter's real walk, index `0` has often already left under the value rule. The rule still asks the front on every step.

```java Dsa12Q5.java run
public class Dsa12Q5 {
    public static void main(String[] args) {
        // index 0 is the boundary i - k, so it is already outside
        int i = 3;
        int k = 3;
        int index = 0;
        System.out.println(i - k);
        System.out.println(index <= i - k);
        System.out.println(i - k + 1);
    }
}
```

**Expected output**

```output
0
true
1
```

**Time and space:** One compare is `O(1)` time and `O(1)` space.

**Edges:** At `i = 0`, `i - k` is negative, so no index is outside. `k = 1` makes `i - k = i - 1`, and the previous index is outside. Do not `peekFirst` on an empty deque.
:::

6. At `i = 1`, why does index `0` leave from the back, even though it is still inside the window?

:::answer
**Answer:** Index `0` is still inside the window, because `0 <= 1 - 3` is false. It leaves from the back because the value `1` is smaller than the new value `3`.

`a` is `1, 3, 2, 5, 4`. `i = 1` and `k = 3`. The outside test is `i - k = -2`. Index `0` is larger than that, so it is still alive. The back rule is `a[0] <= a[1]`, which is `1 <= 3`, true. A smaller candidate will leave the window sooner and cannot be the max. The new index `1` takes its place.

```java Dsa12Q6.java run
public class Dsa12Q6 {
    public static void main(String[] args) {
        // index 0 is inside the window and still loses because 1 <= 3
        int[] a = {1, 3, 2, 5, 4};
        int i = 1;
        int k = 3;
        int index = 0;
        System.out.println(index <= i - k);
        System.out.println(a[index] <= a[i]);
        System.out.println(a[i]);
    }
}
```

**Expected output**

```output
false
true
3
```

**Time and space:** The two compares are `O(1)` time and `O(1)` space.

**Edges:** An equal value also leaves from the back, under `<=`. With `k = 1`, index `0` is already outside at `i = 1` by the front rule, so it does not survive until the back rule. Do not peek the back of an empty deque.
:::

7. Why is the output not three lines? Which two windows are the two `5` values in `3 5 5`?

:::answer
**Answer:** The output is one line, `3 5 5`, not three `println` calls. The first `5` is the window `3, 2, 5`. The second `5` is the window `2, 5, 4`.

The max of `1, 3, 2` is `3`. The max of `3, 2, 5` is `5`. The max of `2, 5, 4` is `5`. A `StringBuilder` inserts a space between them. Separate `println` calls would make three lines. Both fives come from index `3`, which stays at the front for two windows.

```java Dsa12Q7.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q7 {
    public static void main(String[] args) {
        // one line, and the two 5s are the windows 3,2,5 and 2,5,4
        int[] a = {1, 3, 2, 5, 4};
        int k = 3;
        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
            if (i >= k - 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(a[dq.peekFirst()]);
            }
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
3 5 5
```

**Time and space:** The deque is `O(n)` time and `O(k)` space.

**Edges:** `k = 1` makes the line `1 3 2 5 4`, one window per element. `k` equal to the length prints one number, the max of the whole array, `5`. An empty array leaves the builder empty, and `println` can still write one blank line.
:::

## Assignment

Write `QueuePractice.java`. Match the public class to the file. First build a queue, from `ArrayDeque`. Put `5`, then `6`, then `7` with `addLast`. Print `removeFirst` three times. The lines should be `5`, `6`, `7`. `7` arrived last and should leave last. Do not mix in `addFirst` in the middle. After it becomes empty, do not write another remove.

After that, write a window maximum. Keep the array `4, 1, 4` and keep `k` at `2`. The max of the first window `4, 1` is `4`. The max of the second window `1, 4` is `4`. The deque should keep indexes. Before each new index, remove from the front the index that is smaller than or equal to `i - k`. Then remove from the back the indexes whose value is smaller than or equal to the new number. Then join the index at the back. When `i >= 1`, write the front value into a `StringBuilder`, with one space between numbers. After the three lines of the queue, `main` should print one line `4 4`. Do not write the two maximums with separate `println` calls, or two lines will appear in place of one line.

## Q&A

:::qa
How does a queue keep first in, first out?
---
A new number joins at the back with `addLast`. A number leaves from the front with `removeFirst`. The one who entered first is the one who leaves first, until the one ahead of it has already left. In the demo `10` arrived first and `20` arrived later. The first print is `10`. `30` joins at the back after that and leaves last.

A stack does the opposite on this same class with `push` and `pop`, because both actions happen on one side. A queue uses two different ends. The method names are the rule. `10`, `20`, `30` show that rule by printing it.
:::

:::qa
What do addLast and removeFirst require on an empty deque?
---
`addLast` can run even on an empty deque. The first number is both the front and the back at that moment. `removeFirst` should not run on an empty deque. There is no number to remove, and Java throws an exception. The demo adds three and removes three. Before every remove, something is sitting inside.

`30` joins when `10` has already left and `20` is still the front. Keep the account even. One extra remove is a crash. The window deque also looks at `isEmpty` before `removeFirst`, in the condition of the `while`. That same habit helps in the queue demo too, except here you matched the count yourself.
:::

:::qa
Why does the window maximum keep indexes, and not values?
---
A value does not say which index it was on. As the window moves forward, an old index goes outside. If only `3` is sitting there, you do not know whether it is the `3` at index `1` or some other one. From the index, `a[index]` gives the value, and `index <= i - k` also tells you whether it is outside.

Two equal values can sit on different indexes. One outside, one inside. The value makes both look the same. The index keeps them apart. In this sample `5` is on one index, `3`, and it stays at the front for two windows. The index is what says it is still inside.
:::

:::qa
How does an index that left the window drop from the front?
---
The start of the window is `i - k + 1`. An index that is `i - k` or smaller is before the start. `peekFirst` looks at that index. If `<=` is true, `removeFirst` removes it. There is a loop, so if more than one old index is outside at once, all of them leave. The front stays a part of the current window, or the deque becomes empty.

At `i = 3` and `k = 3`, `i - k` is `0`. Index `0` is outside. In this walk it has already left by the value rule, so the front stays `1` and `1 <= 0` is false. The rule still asks the front at every step. An index that is outside cannot become the answer.
:::

:::qa
Why does a smaller value at the back leave?
---
The new number is larger than or equal to the old one, and the new index will stay in the window longer. The old smaller index will go outside sooner, and while it is inside it still cannot become the max. At `i = 1` the value is `3` and the value at index `0` is `1`. `1` leaves. `3` joins at the back in its place.

At `i = 3` the value `5` is larger than both the `2` and the `3` at the back. Both indexes leave. Only the new index remains in the deque. The shape stays this: values get smaller from the front to the back. When a new larger value arrives, the ones at the back fall. That is how the front stays the largest.
:::

:::qa
Why is the front the answer, and why is 3 5 5 one line?
---
The index at the front has the largest value among the remaining candidates, and that index is still in the window. The smaller ones left from the back, and the outside ones left from the front. `peekFirst` does not remove it, because it can stay the max in the next window. The `5` at index `3` stays at the front for two windows.

The print starts when the window is full, `i >= 2`. The `StringBuilder` joins the first max with no space, and joins one space before each later max. Three windows, three numbers, one line: `3 5 5`. A separate `println` would make three lines. The expected output of this file is one line. `3` is the first window. Both `5` values are the next two windows.
:::
