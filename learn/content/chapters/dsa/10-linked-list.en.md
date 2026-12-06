---
title: Linked List
slug: linked-list
section: dsa
description: Reverse a singly linked list, and find the middle with slow and fast.
tags: [linked-list, reverse, two-pointers]
---

## Introduction

In an array the slots sit in a line and they are cheap, and `a[2]` takes you straight to the third slot. A linked list does not give you that box. Each node keeps its own number, and it keeps a reference to the next node. When the next reference is `null`, the list is over. There is no shortcut index to a node in the middle. You start at the first node, follow `next`, and follow it again.

This chapter asks three questions. What do `value` and `next` hold in a node, and why is there no random index? While reversing, why are three references required, and why does the new head not stay the old head? If the slow pointer takes one step and the fast pointer takes two, how is the middle node found?

The first list is `1`, then `2`, then `3`. After the reverse those same nodes are `3`, then `2`, then `1`. The program prints three lines: `3`, `2`, `1`. The second list runs from `1` to `5`. Slow and fast stop on its middle node, whose value is `3`. The program prints one line, `3`. The two files are separate. The first file calls the helper class `Node`. The second file calls it `ListNode`. The work of both is the same: one number, and a reference to the next node.

I will read the list as coaches of a train. Each coach has a number written on it. The coupling points only toward the next coach, not toward the previous one. This is a singly linked list. Reverse means turning the coupling around, not breaking the coaches and copying them into a new array. Middle means one coach takes one step and the other takes two, until the fast one touches the end. The slow one is halfway along at that moment.

## 1. Nodes

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: recently viewed items ki chain rakhe, har item sirf agle item ko yaad rakhe.
en: Swiggy keeps recently viewed items as a chain where each item only knows the next item. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Recently viewed chain
subtitle: Like Swiggy recently viewed items linked in a chain
nodes: 1 | 2 | 3
captions: head | next | next is null
pill: ok | no index
step: 1. First node | The value is 1, and next starts as null | focus: 0
step: 3. Chain links | 1 points at 2, 2 points at 3, and 3 points at null | focus: 2
step: 2. 2 | In "Recently viewed chain", 2 sits between 1 and 3. The note "next" is what you check on this stop: 2 means next at this moment. | focus: 1
:::

A node is a small object. Unlike an array, the number of its slots is not fixed in advance. A new node is built with `new`, and its reference is placed in the `next` of an old node.

### 1.1 value and next

:::steps
title: value and next
subtitle: Like a worked trace of value and next
nodes: ReverseList | Node | value | int
captions: start | check | result | edge
pill: ok | trace
step: 1. ReverseList | value is an int, and that is the number on the coach. | focus: 0
step: 2. Node | next is a Node, and that is the reference to the next coach. | focus: 1
step: 3. value | The constructor sets only value. | focus: 2
step: 4. int | stays at that moment, because you did not give it a value. | focus: 3
:::

The helper class of `ReverseList` is `Node`. It has two fields. `value` is an `int`, and that is the number on the coach. `next` is a `Node`, and that is the reference to the next coach. The constructor sets only `value`. `next` stays `null` at that moment, because you did not give it a value. `null` means there is no next coach yet. The end of the list shows up there.

`main` joins three nodes like this. `head` is a node whose value is `1`. `head.next = new Node(2)` hangs the second node. `head.next.next = new Node(3)` hangs the third node. The chain is now `1` to `2`, `2` to `3`, and the `next` of `3` is `null`. There are three objects. There is no array. There is no field named length either. If you have to count, you walk yourself and count until `null`.

In `MiddleNode` the class name is `ListNode`. The fields are the same: `value` and `next`. The name is different because that is a second file and it chose its own name. While reading, treat both as one idea. `main` first builds a node of value `1`, then places `cur` on that same node. The loop from `v = 2` through `v = 5` hangs a new node on `cur.next` each time and slides `cur` onto that new node. After the loop the chain is `1-2-3-4-5`, and `cur` stands on the last node. `head` is still on the first node. `cur` moved forward during the build, and `head` did not.

The helper class is not `public`. The public class of the file is `ReverseList` or `MiddleNode`, so the file name matches that. The helper can stay in the same file. Another file cannot see it, and this chapter has no need to see it, because each program compiles alone.

### 1.2 No random index

On an array, `a[4]` is one jump. On a linked list, writing `head[4]` will not compile. A node has no bracket index at all. If you need the fifth node, start at `head` and follow `next` once, twice, three times, four times. Each step follows one reference. You do not have the address of a middle node until you walk there.

Inserting in the middle of a list asks for a different way of thinking from inserting in the middle of an array. In an array, putting a slot in the middle shifts the slots on the right. In a list you walk to the node after which you want to insert, then turn `next` toward the new node, and point the `next` of the new node at the old next node. The programs in this chapter do not practice insert. They show that reverse and middle can still be found without an index, only by changing `next` or by following `next`.

Reading `.value` or `.next` on `null` is a crash. A `NullPointerException` will arrive. The loop often runs while `cur != null`. The `next` of the last node is `null`. Do not treat that `null` as a node and ask for its `value`. The reverse program does not read one more `next` after the third line, because the `next` of the third node is `null`. The middle program reads `fast.next` only when `fast` itself is not `null`. That check opens in the next section.

Having no length has one more effect. You do not count the whole list first and then take `length / 2` to find the "middle," not in this program. Counting is one walk, then a second walk to the middle. Slow and fast pull that middle out in one walk. Reverse is one walk as well. Neither program copies the list into an array.

## 2. Reverse

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: recently viewed chain ke links palat de, naya head purana aakhri item ho.
en: Netflix reverses the links in a recently viewed chain so the old last item becomes the new head. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Reverse the viewed chain
subtitle: Like Netflix reversing a chain of recently viewed items
nodes: nxt | prev | head 3
captions: save next | turned link | returned
pill: ok | 3 then 2 then 1
step: 1. Save the next | When cur is 1, nxt is 2, then the next of 1 becomes null | focus: 0
step: 2. New head | After the third lap prev is node 3, and the old head is the tail | focus: 1
step: 3. head 3 | In "Reverse the viewed chain", head 3 is the last stop, after prev. The note "returned" is what you check on this stop: head 3 means returned at this moment. | focus: 2
:::

Reverse does not mean writing the values backward into a new array. It means turning the `next` of every node toward the previous node. Before you break the old forward link, you have to remember it, or the rest of the train is lost.

### 2.1 Three references

:::steps
title: Three references
subtitle: Like a worked trace of Three references
nodes: prev | null | cur | head
captions: start | check | result | edge
pill: ok | trace
step: 1. prev | The method keeps three local variables. | focus: 0
step: 2. null | That is the part that has already been turned. | focus: 1
step: 3. cur | At the start the turned part is empty, so it is null. | focus: 2
step: 4. head | cur starts as head, which is the node that has to be turned now. | focus: 3
:::

The method keeps three local variables. `prev` starts as `null`. That is the part that has already been turned. At the start the turned part is empty, so it is `null`. `cur` starts as `head`, which is the node that has to be turned now. `nxt` is created inside the loop. It is the next node, which must be saved before `cur.next` changes.

The first list is `1 -> 2 -> 3 -> null`. On the first lap `cur` is node `1`. `nxt` grabs node `2`. Then `cur.next = prev` turns node `1` toward `null`. Then `prev` becomes node `1`. Then `cur` becomes node `2`. The turned part is now `1 -> null`, and the remaining chain `2 -> 3 -> null` is still straight.

On the second lap `cur` is node `2`. `nxt` saves node `3`. `cur.next = prev` turns node `2` toward node `1`. `prev` becomes node `2`. `cur` becomes node `3`. The chain is now `2 -> 1 -> null`, and node `3` is still alone, its `next` still `null`.

On the third lap `cur` is node `3`. `nxt` is `null`, because nothing sits ahead of `3`. `cur.next = prev` turns node `3` toward node `2`. `prev` becomes node `3`. `cur` becomes `null`. The loop condition `cur != null` breaks. The whole chain is now `3 -> 2 -> 1 -> null`.

Of the three references, `nxt` is the easiest to forget. If you write `cur.next = prev` directly and do not save `nxt` first, the reference to node `2` is erased. There is no place left to move `cur` forward. The rest of the list stays with nobody. `nxt` is the insurance for that one line. The name is kept apart from the `next` field, as `nxt`, so the field and the local variable do not climb onto each other.

### 2.2 The new head

The method returns `prev`, not `head`. After the loop `prev` is on node `3`. That is the new head. The old `head` variable, which `main` still holds, still points at node `1`. Node `1` is now the tail, and its `next` is `null`. If you print `head.value` you get `1`, and `head.next` is `null`. It looks as if the list shrank to one node. The nodes did not leave. You are reading from the tail. The new head is in `rev`, which the method returned.

`main` reads three lines from `rev`. `rev.value` is `3`. `rev.next.value` is `2`. `rev.next.next.value` is `1`. There is no fourth line, because `rev.next.next.next` is `null` and asking for its `value` would crash. The print is `3`, then `2`, then `1` for that reason. Reverse did not build new nodes. It turned the `next` of the same three objects.

If the method returned the old `head`, the `rev` in `main` would be node `1`, even though the links had been turned. The first line would be `1`, and the next `next` would be `null`. The test would think the reverse never happened. The links had changed. The starting place was wrong. The return value is part of the accounting, not only a side effect of the loop. The new head is the node that the last lap made into `prev`, which is the last node of the old list.

On an empty list `head` is `null`. `cur` is `null`, the loop does not run, `prev` stays `null`, and the method returns `null`. The list in this file is not empty. On a one-node list the loop runs once, `next` becomes `null`, and `prev` is that same lone node. After the reverse that same node is still the head. The sample has three nodes, so the three lines are different.

```java ReverseList.java run
class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
}
public class ReverseList {
    static Node reverse(Node head) {
        Node prev = null;
        Node cur = head;
        while (cur != null) {
            Node nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        return prev;
    }
    public static void main(String[] args) {
        // lesson sample
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        Node rev = reverse(head);
        System.out.println(rev.value);
        System.out.println(rev.next.value);
        System.out.println(rev.next.next.value);
    }
}
```

**Expected output**

```output
3
2
1
```

The list `1-2-3` reverses into `3`, then `2`, then `1`. Three lines are three nodes. The new head is `3`. The old head `1` is now last. The program reads from `rev`, not from the old `head`.

## 3. Slow and fast

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: viewed chain pe slow ek kadam aur fast do kadam chala kar beech ka item dhoondhe.
en: IRCTC finds the middle of a viewed chain with one slow step and two fast steps. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Middle of the viewed chain
subtitle: Like IRCTC finding the middle of recently viewed items
nodes: slow 2 | fast 3 | slow 3
captions: lap 1 | fast at 3 | lap 2 middle
pill: ok | value 3
step: 1. First lap | slow moves from 1 to 2 and fast moves from 1 to 3, both leaving the head together | focus: 0
step: 2. Second lap | slow is on 3 and fast is on 5, fast.next is null, and the print is 3 | focus: 1
step: 3. slow 3 | In "Middle of the viewed chain", slow 3 is the last stop, after fast 3. The note "lap 2 middle" is what you check on this stop: slow 3 means lap 2 middle at this moment. | focus: 2
:::

Finding the middle uses two pointers. Both start from the same node. One is slow, one is fast. The fast one takes two steps. When the fast one cannot move forward, the slow one is in the middle.

### 3.1 Middle

:::steps
title: Middle
subtitle: Like a worked trace of Middle
nodes: 1-2-3-4-5 | slow | fast | head
captions: start | check | result | edge
pill: ok | trace
step: 1. 1-2-3-4-5 | slow and fast both start on head, which is node 1. | focus: 0
step: 2. slow | On the first lap slow takes one step and goes to 2. | focus: 1
step: 3. fast | fast takes two steps and goes to 3. | focus: 2
step: 4. head | On the second lap slow goes to 3. | focus: 3
:::

The list is `1-2-3-4-5`. `slow` and `fast` both start on `head`, which is node `1`. On the first lap `slow` takes one step and goes to `2`. `fast` takes two steps and goes to `3`. On the second lap `slow` goes to `3`. `fast` takes two steps and goes to `5`. Now `fast.next` is `null`. The loop stops. `slow.value` is `3`. That is what gets printed.

An odd length has one middle. Among five nodes the third node is the middle. Slow took two steps, and fast took four steps and stopped on the fifth node. Fast has reached the end of the list. Slow has taken half as many steps, because in every lap slow takes one and fast takes two. They started together, so slow is halfway along.

An even length is not printed in this file. For thinking, take the list `1-2-3-4` and the same loop. First lap: `slow` is `2`, `fast` is `3`. Second lap: `slow` is `3`, and `fast` walks past `4` onto `null`. The loop stops. `slow` is on `3`. Among four nodes there are two middles, `2` and `3`. This loop stops on the later middle. The sample has five nodes, so this question does not appear in the print. There, `3` is the one real middle. On an even list, "which middle" is asked separately. The answer of this code is the second middle.

Before finding the middle, `main` builds the list with a loop. `head` has value `1`. `cur` starts there and hangs `2`, `3`, `4`, `5`. Then `slow` and `fast` are placed back on `head`. At that moment `cur` is on the last node. It is not used for the middle. The new pointers exist so the walk starts from the beginning, not from the middle.

### 3.2 Fast takes two steps

:::steps
title: Fast takes two steps
subtitle: Like a worked trace of Fast takes two steps
nodes: fast = fast.next.next | next | fast | null
captions: start | check | result | edge
pill: ok | trace
step: 1. fast = fast.next.next | The line for two steps is fast = fast.next.next. | focus: 0
step: 2. next | The first is the next node. | focus: 1
step: 3. fast | The second is the node after that. | focus: 2
step: 4. null | This is safe only when is not and is not either. | focus: 3
:::

The line for two steps is `fast = fast.next.next`. The first `next` is the next node. The second `next` is the node after that. This is safe only when `fast` is not `null` and `fast.next` is not `null` either. Otherwise the second `next` is a method call on `null`, and the program crashes. The loop condition is those two checks: `fast != null && fast.next != null`.

`&&` short-circuits. If the first condition is false, the second is not checked. If `fast` is `null`, `fast.next` is never read. If `fast` is on node `5`, it is not `null`, but `fast.next` is `null`, so the second condition is false and `fast.next.next` never runs. The loop stops. Wherever `slow` is, that is the answer. Taking two steps without the condition is a crash at the end. The check is part of the algorithm, not an extra caution.

On a one-node list `fast.next` is `null` at once. The loop does not run even once. `slow` stays on that lone node. The middle of a lone node is that node. An empty list is not in this program at all. If `head` were `null`, `slow` would be `null` too, the loop would not run, and `slow.value` would crash. The sample runs from `1` to `5`, so `slow` is a real node and `3` is printed.

Slow takes one step so that it moves at half the speed of fast. If you give fast three steps, slow will not stop in the middle. If you give fast only one step, the two stay together and slow reaches the end, not the middle. The ratio of two and one is the halfway point. Update both together on every lap. Do not run fast alone through the whole list and then run slow afterward. In this loop both grow inside the same `while`.

```java MiddleNode.java run
class ListNode {
    int value;
    ListNode next;
    ListNode(int value) { this.value = value; }
}
public class MiddleNode {
    public static void main(String[] args) {
        // lesson sample
        ListNode head = new ListNode(1);
        ListNode cur = head;
        for (int v = 2; v <= 5; v++) {
            cur.next = new ListNode(v);
            cur = cur.next;
        }
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        System.out.println(slow.value);
    }
}
```

**Expected output**

```output
3
```

The list is `1-2-3-4-5`. The middle node is `3`. `slow` stops there when `fast` reaches node `5` and cannot move forward. There is one line, because the middle is one node. The reverse program gives three lines. This program gives only the value of the middle.

> Remember this: before a reverse, save the next node in `nxt`, and the new head is `prev`, not the old head. For the middle, slow takes one step and fast takes two, and read `fast.next` only when `fast` is not null.

## Complexity

An array index opens a slot in `O(1)`. On a linked list, reaching index `k` follows `k` next pointers. When the length is `n`, the middle or the end is `O(n)`. Insert or delete at the head is `O(1)`, because only one link changes. Insert in the middle is also `O(1)` once you already hold the node. Finding that node is a separate `O(n)`.

Reverse with three references is one walk. Each node is seen once. Time is `O(n)` and extra space is `O(1)`. The recursive reverse spends `O(n)` stack. Slow and fast for the middle is also one walk, time `O(n)`, space `O(1)`. Fast takes two steps, slow takes one. On an empty list both are null, so there is no middle. On one node that node is the middle. On two nodes slow stops on the first. If there is a cycle, fast can meet slow. The reverse in this chapter does not expect a cycle. On a cycle, reverse without a `seen` mark never ends.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Read by index | `O(n)` | `O(1)` | It takes `k` steps from the head. There is no random slot. |
| Insert or delete at head | `O(1)` | `O(1)` | One link changes. Doing it at the end is `O(n)` when you have no tail. |
| Reverse, three references | `O(n)` | `O(1)` | Each node once. An empty list stays a null head. |
| Recursive reverse | `O(n)` | `O(n)` | The same links, with up to `n` stack frames. |
| Slow and fast middle | `O(n)` | `O(1)` | Fast takes two steps. On one node that node is the middle. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/). Iterative is `O(n)` time and `O(1)` space. Empty and one node return the same head.

:::answer
**Answer:** The new head is `3`. The lines are `3`, `2`, `1`.

On `1 → 2 → 3`, `nxt` first holds node `2`, node `1` points at `null`, and `prev` becomes node `1`. Then node `2` turns toward node `1`. Then node `3` turns toward node `2`. `cur` becomes `null` and the loop stops. `prev` is node `3`. An empty list stays `null`. One node keeps a `null` next and stays the head.

```java Dsa10I1.java run
public class Dsa10I1 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // three references: save next, turn the link, then step forward
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        Node prev = null;
        Node cur = head;
        while (cur != null) {
            Node nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        System.out.println(prev.value);
        System.out.println(prev.next.value);
        System.out.println(prev.next.next.value);
    }
}
```

**Expected output**

```output
3
2
1
```

**Time and space:** One walk is `O(n)` time and `O(1)` extra space.

**Edges:** An empty list keeps a `null` head. One node stays that same head. On a cycle this loop never stops, so `seen` is a separate check.
:::

2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/). Slow-fast is `O(n)`. When there are two middles, the problem wants the second one on an even length.

:::answer
**Answer:** The middle is `3`.

On `1 → 2 → 3 → 4 → 5` both pointers start at `1`. The first step puts slow on `2` and fast on `3`. The second step puts slow on `3` and fast on `5`. The next of `5` is `null`, so the loop stops. Slow is on `3`. On the even list `1 → 2 → 3 → 4`, slow stops on `3`, not on the earlier middle `2`. Two middles mean this code keeps the second one. Slow-fast is `O(n)`.

```java Dsa10I2.java run
public class Dsa10I2 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // slow takes one step, fast takes two, stop on the second middle
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 5; v++) {
            cur.next = new Node(v);
            cur = cur.next;
        }
        Node slow = head;
        Node fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        System.out.println(slow.value);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** Slow-fast is `O(n)` time and `O(1)` space.

**Edges:** On an empty list slow is `null`, so do not read a value. One node is its own middle. An even length keeps the second middle. On a cycle fast can meet slow and the loop does not stop.
:::

3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/). Floyd is `O(n)` time and `O(1)` space. A set also works and spends `O(n)` space.

:::answer
**Answer:** `true`.

On `1 → 2 → 3 → 2`, slow takes one step and fast takes two. First, slow is `2` and fast is `3`. Next, slow is `3`, and fast follows `3.next.next`. The next of `3` is `2` and the next of `2` is `3`, so fast lands on `3` too. Both references are the same node, so there is a cycle. A set would also return `true`, and it stores every node in `O(n)` space. Floyd stores no extra node.

```java Dsa10I3.java run
public class Dsa10I3 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // slow and fast meet inside the cycle 2 -> 3 -> 2
        Node a = new Node(1);
        Node b = new Node(2);
        Node c = new Node(3);
        a.next = b;
        b.next = c;
        c.next = b;
        Node slow = a;
        Node fast = a;
        boolean cycle = false;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) { cycle = true; break; }
        }
        System.out.println(cycle);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Floyd is `O(n)` time and `O(1)` space. A set is `O(n)` space.

**Edges:** An empty list is `false`. One node with no loop is `false`. One node whose next is itself is `true`. On the straight list `1 → 2 → 3`, fast reaches `null` and the result stays `false`.
:::

4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/). One walk is `O(n + m)` time and `O(1)` extra links. When one list is empty the other joins directly.

:::answer
**Answer:** `1 1 2 3 4 4`.

The lists are `1 → 2 → 4` and `1 → 3 → 4`. A dummy tail links them. Both heads are `1`, and `<=` takes the first list's `1`. Then the second list's `1`. Then `2`, then `3`, then the first `4`, and the leftover `4` joins in one link. No new value nodes are built. Only links change. When one list is empty, the other list becomes the rest of the tail.

```java Dsa10I4.java run
public class Dsa10I4 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // reuse the existing nodes, attach the smaller head each time
        Node a = new Node(1);
        a.next = new Node(2);
        a.next.next = new Node(4);
        Node b = new Node(1);
        b.next = new Node(3);
        b.next.next = new Node(4);
        Node dummy = new Node(0);
        Node tail = dummy;
        while (a != null && b != null) {
            if (a.value <= b.value) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = a != null ? a : b;
        StringBuilder sb = new StringBuilder();
        for (Node n = dummy.next; n != null; n = n.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 1 2 3 4 4
```

**Time and space:** One walk is `O(n + m)` time and the extra links are `O(1)`.

**Edges:** Both empty gives `null`. One empty list joins the other list unchanged. Equal values with `<=` keep the first list ahead.
:::

5. [Remove Nth Node From End](https://leetcode.com/problems/remove-nth-node-from-end-of-list/). Two pointers are `O(n)` in one walk. When `n` equals the length, the head is removed.

:::answer
**Answer:** `1 2 3 5`. Node `4` is removed.

On `1 → 2 → 3 → 4 → 5` with `n = 2`, fast moves two steps from the dummy and lands on node `2`. Then both move until the next of fast is `null`. Fast stops on `5` and slow stops on `3`. The next of `3` skips `4` and points at `5`. When `n` equals the length `5`, slow stays on the dummy and the head `1` is removed. One walk is `O(n)`.

```java Dsa10I5.java run
public class Dsa10I5 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // fast is n steps ahead, slow.next is the node to drop
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 5; v++) { cur.next = new Node(v); cur = cur.next; }
        int n = 2;
        Node dummy = new Node(0);
        dummy.next = head;
        Node fast = dummy;
        Node slow = dummy;
        for (int i = 0; i < n; i++) fast = fast.next;
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
        StringBuilder sb = new StringBuilder();
        for (Node p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 5
```

**Time and space:** The two pointers are `O(n)` time and `O(1)` space.

**Edges:** One node with `n = 1` returns `null`. When `n` equals the length, the head is removed. When `n` is larger than the length, fast can fall on `null`, and the input is invalid.
:::

6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/). Find the middle, reverse the half, compare. An extra array is easier and uses `O(n)` space. In place is `O(1)` space.

:::answer
**Answer:** `true`.

On `1 → 2 → 2 → 1`, slow-fast stops on the second `2`. The half after that reverses into `1 → 2`. The left side `1, 2` matches the right side `1, 2`. The values are equal. Copying the values into an array also returns `true`, and that copy is `O(n)` space. This in-place reverse is `O(1)` extra space.

```java Dsa10I6.java run
public class Dsa10I6 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // middle, reverse the right half, then compare from both ends
        int[] vals = {1, 2, 2, 1};
        Node head = new Node(vals[0]);
        Node cur = head;
        for (int i = 1; i < vals.length; i++) { cur.next = new Node(vals[i]); cur = cur.next; }
        Node slow = head;
        Node fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node prev = null;
        while (slow != null) {
            Node nxt = slow.next;
            slow.next = prev;
            prev = slow;
            slow = nxt;
        }
        boolean ok = true;
        Node left = head;
        Node right = prev;
        while (right != null) {
            if (left.value != right.value) ok = false;
            left = left.next;
            right = right.next;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Middle, reverse, and compare are `O(n)` time. In place is `O(1)` extra space. An array copy is `O(n)` space.

**Edges:** An empty list is `true`. One node is `true`. `1 → 2` is `false`. The reverse rewrites the list. On a cycle the middle loop does not stop.
:::

7. [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/). Both lists together are `O(n)`. A final carry can build one new node.

:::answer
**Answer:** `7 0 8`. That is `342 + 465 = 807`, with the digits stored in reverse.

The lists are `2 → 4 → 3` and `5 → 6 → 4`. `2 + 5 = 7`, carry `0`, node `7`. `4 + 6 = 10`, digit `0`, carry `1`. `3 + 4 + 1 = 8`, node `8`. The carry is `0`, so no extra node. A leftover carry of `1` at the end builds one more node. Both lists together are `O(n)`.

```java Dsa10I7.java run
public class Dsa10I7 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // add digits from the head, carry the tens into the next node
        Node a = new Node(2);
        a.next = new Node(4);
        a.next.next = new Node(3);
        Node b = new Node(5);
        b.next = new Node(6);
        b.next.next = new Node(4);
        Node dummy = new Node(0);
        Node tail = dummy;
        int carry = 0;
        while (a != null || b != null || carry != 0) {
            int sum = carry;
            if (a != null) { sum += a.value; a = a.next; }
            if (b != null) { sum += b.value; b = b.next; }
            tail.next = new Node(sum % 10);
            tail = tail.next;
            carry = sum / 10;
        }
        StringBuilder sb = new StringBuilder();
        for (Node n = dummy.next; n != null; n = n.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
7 0 8
```

**Time and space:** Both lists are `O(n)` time and the new result is `O(n)` space.

**Edges:** One empty list is the other list plus the carry. Both empty with carry `0` is an empty result. A final carry of `1` builds one new node, as `5` plus `5` becomes `0 → 1`.
:::
## Summary

- **1. Nodes.** Unlike an array, the number of its slots is not fixed in advance.
- **2. Reverse.** Reverse does not mean writing the values backward into a new array.
- **3. Slow and fast.** When the fast one cannot move forward, the slow one is in the middle.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. What stays in `value` and `next` of a node, and why is `next` of a new node null at the start?

:::answer
**Answer:** `value` holds the number, and `next` holds the reference to the next node. The `next` of a new node is `null` because the constructor sets only the number.

`new Node(1)` has value `1` and does not point at any node yet. A later `next = new Node(2)` builds the chain. The starting `null` is the end of the list until a link is added.

```java Dsa10Q1.java run
public class Dsa10Q1 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // a new node stores the number and leaves next empty
        Node n = new Node(1);
        System.out.println(n.value);
        System.out.println(n.next == null);
    }
}
```

**Expected output**

```output
1
true
```

**Time and space:** One node is `O(1)` time and `O(1)` space.

**Edges:** A value of `0` is still a real number, and `next` still starts as `null`. An empty list means the head itself is `null`, so there is no node. A later link replaces that `null`.
:::

2. Why can you not write `head[2]` on a linked list? How do you reach the third node?

:::answer
**Answer:** There is no place to write `head[2]`. The third node is `head.next.next`, and its value is `3`.

On `1 → 2 → 3` the head is node `1`. One `next` is node `2`. The second `next` is node `3`. There is no index slot, so there is no jump straight to the third box. Two references have to be followed.

```java Dsa10Q2.java run
public class Dsa10Q2 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // two next hops reach the third node
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        System.out.println(head.next.next.value);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** Reaching index `k` is `O(k)` time and `O(1)` space.

**Edges:** Reading `next` on an empty head crashes. On one node the second `next` is `null`, so there is no third node. A node whose value is `0` is still reached by a hop.
:::

3. In a reverse, why is the rest of the list lost if you do `cur.next = prev` without saving `nxt`?

:::answer
**Answer:** `nxt` saves node `2`. Without it, `cur.next = prev` erases the path from node `1` to node `2`.

On `1 → 2 → 3`, `prev` is `null` and `cur` is node `1`. First `nxt = cur.next`, which is node `2`. Then the next of node `1` becomes `null`. `nxt` still points at `2`, so the rest of the list is alive. Without `nxt` there is no reference left that can get back to `2`.

```java Dsa10Q3.java run
public class Dsa10Q3 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // nxt still points at 2 after node 1 turns toward null
        Node cur = new Node(1);
        cur.next = new Node(2);
        cur.next.next = new Node(3);
        Node prev = null;
        Node nxt = cur.next;
        cur.next = prev;
        System.out.println(nxt.value);
        System.out.println(cur.next == null);
        System.out.println(nxt.next.value);
    }
}
```

**Expected output**

```output
2
true
3
```

**Time and space:** One step is `O(1)` time and the three references are `O(1)` space.

**Edges:** On one node `nxt` is `null`, so there is no rest of the list to lose. On an empty list `cur` itself is `null`, so do not read `next`. On a cycle, saving `nxt` still never finds a `null`.
:::

4. After the third lap of `1-2-3`, which node is `prev`, and why does `main` not print from the old `head`?

:::answer
**Answer:** After the third lap `prev` is node `3`. The old `head` is node `1` and its next is `null`, so a print from there shows only `1`.

Lap 1: `prev` is node `1`, `cur` is node `2`. Lap 2: `prev` is node `2`, `cur` is node `3`. Lap 3: `prev` is node `3`, `cur` is `null`. The return is `prev`. The old head is now the tail. The print from `rev` reads `3`, `2`, `1`.

```java Dsa10Q4.java run
public class Dsa10Q4 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // prev is 3, the old head is the tail and its next is null
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        Node prev = null;
        Node cur = head;
        while (cur != null) {
            Node nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        System.out.println(prev.value);
        System.out.println(prev.next.value);
        System.out.println(prev.next.next.value);
        System.out.println(head.value);
        System.out.println(head.next == null);
    }
}
```

**Expected output**

```output
3
2
1
1
true
```

**Time and space:** The reverse is `O(n)` time and `O(1)` extra space.

**Edges:** On an empty list `prev` stays `null`, so do not print it. On one node `prev` is that node and its next is `null`. On a cycle the third lap is not the end.
:::

5. On `1-2-3-4-5`, which nodes do the two laps of slow and fast end on?

:::answer
**Answer:** The first lap ends with slow on `2` and fast on `3`. The second lap ends with slow on `3` and fast on `5`.

Both start on `1`. The first step gives slow one `next` and fast two. The second step does the same again. Fast is on `5`, its next is `null`, and a third lap does not start. Slow on `3` is the middle.

```java Dsa10Q5.java run
public class Dsa10Q5 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // lap 1 ends at 2 and 3, lap 2 ends at 3 and 5
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 5; v++) { cur.next = new Node(v); cur = cur.next; }
        Node slow = head;
        Node fast = head;
        slow = slow.next;
        fast = fast.next.next;
        System.out.println(slow.value);
        System.out.println(fast.value);
        slow = slow.next;
        fast = fast.next.next;
        System.out.println(slow.value);
        System.out.println(fast.value);
    }
}
```

**Expected output**

```output
2
3
3
5
```

**Time and space:** Two laps are `O(1)` on this fixed list. The full list is `O(n)` time and `O(1)` space.

**Edges:** On one node the first lap never starts, because the next of fast is `null`. On an empty list both are `null`. On the even list `1-2-3-4` the second lap moves fast onto `null`.
:::

6. In `fast != null && fast.next != null`, why is the second condition not looked at when the first is false?

:::answer
**Answer:** `&&` does not read the second condition when the first one is false. If `fast` is `null`, reading `fast.next` crashes, so that read never runs.

`looked` stays `false`. The second part was never assigned. On node `5`, `fast` is not `null`, but `fast.next` is `null`, so `fast.next.next` is not written.

```java Dsa10Q6.java run
public class Dsa10Q6 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // a null fast skips the second check, so next is never read
        boolean looked = false;
        Node fast = null;
        boolean go = fast != null && (looked = true);
        Node end = new Node(5);
        boolean endGo = end != null && end.next != null;
        System.out.println(go);
        System.out.println(looked);
        System.out.println(endGo);
    }
}
```

**Expected output**

```output
false
false
false
```

**Time and space:** The condition is `O(1)` time and `O(1)` space.

**Edges:** On an empty list fast is `null`, and the second check does not run. On one node fast exists and its next is `null`, so two steps are not taken. `next.next` is safe only when both sides are non-null.
:::

7. On four nodes `1-2-3-4`, why does this loop stop `slow` on `3` and not on `2`?

:::answer
**Answer:** Slow stops on `3`, not on `2`. The second lap still runs while fast is on node `3`, because the next of `3` is node `4`.

The first lap: slow `2`, fast `3`. Fast is not `null` and its next is not `null`, so the loop body runs again. The second lap: slow `3`, fast is the next of `4`, which is `null`. The condition then fails. `2` is the earlier middle. This code keeps the later one.

```java Dsa10Q7.java run
public class Dsa10Q7 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // the second lap still runs, so slow leaves 2 and stops on 3
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 4; v++) { cur.next = new Node(v); cur = cur.next; }
        Node slow = head;
        Node fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        System.out.println(slow.value);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** The loop is `O(n)` time and `O(1)` space.

**Edges:** On three nodes `1-2-3`, slow stops on `2`, the only middle. On one node the loop does not run and slow stays there. On an empty list slow is `null`. On a cycle this stop never arrives at `3`. The walk keeps spinning.
:::

## Assignment

Write `ListPractice.java`. Match the public class to the file name. Keep the helper class in the same file, without making it `public`, with fields `int value` and a next reference. In `main`, first build the list `5-6-7`. The reverse method should turn the links with three references: save the next one first, then turn the current node toward the previous one, then move both pointers forward. Return the new head. `main` should print three lines: `7`, then `6`, then `5`. Do not print from the old head. Do not write a fourth line, because the `next` of the tail is null.

After that, build another list `10-20-30-40-50`. Slow and fast should both start at the head. While fast and its next are both present, slow takes one step and fast takes two. Print the value that remains on slow. It should be `30`. In the loop condition, before `fast.next.next`, check that fast is not null and that fast.next is not null. The whole file can run both walks in one `main`. First the three lines of the reverse, then one line for the middle.

## Q&A

:::qa
Why does a linked list have no index like an array?
---
Each node knows only its own number and a reference to the next node. It does not have a line of slots, so there is no place to write `head[2]`. If you need the third node, follow `next` from the head twice. Until you walk there, you do not hold a reference to that node.

Length is not available as a field in this chapter either. You count yourself until `null`, or you pull out the middle with slow and fast without counting first. An array jump is cheap because the memory is one block. A list jump is a trip of one reference at a time.
:::

:::qa
Why are there three references in a reverse?
---
`prev` is the part that has already been turned. At the start it is `null`. `cur` is the node being turned on this lap. `nxt` is the next node, which has to be grabbed before `cur.next` changes. In `1-2-3`, `nxt` first saves node `2`, then the next of node `1` becomes `null`, then `prev` becomes node `1` and `cur` moves to node `2`.

Without `nxt`, turning node `1` erases the path to node `2`. `cur` cannot move forward. The rest of the list is lost without that reference. After the third lap `prev` is node `3` and `cur` becomes `null` and stops the loop. The three names are three different places. One variable cannot do the work.
:::

:::qa
Why does the new head not stay the old head?
---
The old head keeps pointing at node `1`. After the reverse, node `1` is the tail, and its `next` is `null`. Printing from there shows only `1`. The other nodes did not leave. They are joined from `3` to `2` and from `2` to `1`. The starting place changed.

The method returns `prev`. After the loop `prev` is on the old last node, `3` in the sample. `main` keeps that return in `rev` and reads three lines from there: `3`, `2`, `1`. If the method returns the old head, the first line is `1` and the next next is `null` even though the links were turned. When the return value is wrong, the test never sees the reverse.
:::

:::qa
How do slow and fast find the middle?
---
Both walk together from the head. On every lap slow takes one `next` and fast takes two `next` steps. When fast cannot move forward, slow has taken about half as many steps. In `1-2-3-4-5` fast goes to `3` first, then to `5`. Slow goes to `2` first, then to `3`. `3` is the middle, and that is what gets printed.

If you also give fast one step, slow walks with it all the way to the end. If you give fast three steps, the ratio is no longer half. The gap of one and two is the trick. Both are updated in the same loop. Counting the whole list first and then taking `length / 2` can also be correct, but that is two walks. This is one walk.
:::

:::qa
How does fast.next.next stay safe from a crash?
---
Two steps are taken only when `fast` itself is not null and `fast.next` is not null either. When the first condition of `&&` is false, the second condition is not read at all. So `.next` does not run on null. On node `5`, `fast` is not null, but its next is null, so the loop stops and `fast.next.next` is not written.

Without this check the second next near the end will crash. In the sample fast stops on `5` and comes out, and slow remains on `3`. On a one-node list next is null at once, the loop does not run, and slow stays on that node. An empty list is not in this file at all. `slow.value` is safe only when slow is a real node.
:::

:::qa
What does this middle code choose on a list of even length?
---
On `1-2-3-4` the first lap takes slow to `2` and fast to `3`. The second lap takes slow to `3` and fast to null past the end. The loop stops. Among four nodes, `2` and `3` are both near the middle. This code chooses the later one, `3`.

The program in this chapter does not print that list. It prints `1-2-3-4-5`, which has one middle, `3`. On an even list an interview sometimes asks for the first middle and sometimes for the second. The code in front of you chooses the second, because slow keeps moving while fast can still take two steps. The sample `3` does not get mixed up with this question, because among five nodes the third node is the middle.
:::
