---
title: Linked List
slug: linked-list
section: dsa
description: Reverse a singly linked list, and find the middle with slow and fast.
tags: [linked-list, reverse, two-pointers]
---

## Why it matters

In an array the slots sit in a line and they are cheap, and `a[2]` takes you straight to the third slot. A linked list does not give you that box. Each node keeps its own number, and it keeps a reference to the next node. When the next reference is `null`, the list is over. There is no shortcut index to a node in the middle. You start at the first node, follow `next`, and follow it again.

This chapter asks three questions. What do `value` and `next` hold in a node, and why is there no random index? While reversing, why are three references required, and why does the new head not stay the old head? If the slow pointer takes one step and the fast pointer takes two, how is the middle node found?

## Definition

A linked list is a chain of nodes. Each node holds a value and a reference to the next node, or null at the end. There is no index math. Reverse walks the chain once and turns each next pointer backward. The slow and fast pair finds the middle: slow steps one node, fast steps two, and when fast cannot move, slow is at the middle.

:::diagram
title: Three nodes, then null
caption: head names the first node, which stores 10. Each next field names the following node. The last next is null, so the walk stops there.
lane: head | 10 | 20 | 30 | null
:::

## Example

Brute force copies every value into an array, reverses the array, and builds a new list. That is correct and uses O(n) extra space. The better and optimal reverse uses three references, previous, current, and next, and finishes in O(n) time and O(1) extra space. The middle search has the same ladder: counting the length first is a correct extra pass; slow and fast does it in one pass.

### 1. Nodes

A node is a small object. Unlike an array, the number of its slots is not fixed in advance. A new node is built with `new`, and its reference is placed in the `next` of an old node.

#### 1.1 value and next

The helper class is not `public`. The public class of the file is `ReverseList` or `MiddleNode`, so the file name matches that. The helper can stay in the same file. Another file cannot see it, and this chapter has no need to see it, because each program compiles alone.

### 2. Reverse

Reverse does not mean writing the values backward into a new array. It means turning the `next` of every node toward the previous node. Before you break the old forward link, you have to remember it, or the rest of the train is lost.

#### 2.1 Three references

On the second lap `cur` is node `2`. `nxt` saves node `3`. `cur.next = prev` turns node `2` toward node `1`. `prev` becomes node `2`. `cur` becomes node `3`. The chain is now `2 -> 1 -> null`, and node `3` is still alone, its `next` still `null`.

On the third lap `cur` is node `3`. `nxt` is `null`, because nothing sits ahead of `3`. `cur.next = prev` turns node `3` toward node `2`. `prev` becomes node `3`. `cur` becomes `null`. The loop condition `cur != null` breaks. The whole chain is now `3 -> 2 -> 1 -> null`.

#### 2.2 The new head

`main` reads three lines from `rev`. `rev.value` is `3`. `rev.next.value` is `2`. `rev.next.next.value` is `1`. There is no fourth line, because `rev.next.next.next` is `null` and asking for its `value` would crash. The print is `3`, then `2`, then `1` for that reason. Reverse did not build new nodes. It turned the `next` of the same three objects.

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

### 3. Slow and fast

Finding the middle uses two pointers. Both start from the same node. One is slow, one is fast. The fast one takes two steps. When the fast one cannot move forward, the slow one is in the middle.

#### 3.2 Fast takes two steps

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

## Dry run

Reverse starts at a node whose value prints as 3 after the turn, then the next node, then the one after that. Read the three printed values as the new order from the new head. The middle program prints 3, the node slow stands on when fast runs out. If you draw the chain, mark slow and fast on paper before you trust that single number. A null head reverses to null. A one-node list reverses to itself.

## Common mistakes

- Losing the rest of the chain. Save node.next before you overwrite it.
- Returning the old head. After reverse, the old head is the tail, and previous is the new head.
- Moving fast by two without checking fast and fast.next. A null next cannot take another step.
- Using indexes. A node has next, not a[i].

## Summary

- **1. Nodes.** Unlike an array, the number of its slots is not fixed in advance.
- **2. Reverse.** Reverse does not mean writing the values backward into a new array.
- **3. Slow and fast.** When the fast one cannot move forward, the slow one is in the middle.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** An empty list keeps a `null` head. One node stays that same head. On a cycle this loop never stops, so `seen` is a separate check.

## Practice

1. What stays in `value` and `next` of a node, and why is `next` of a new node null at the start?

:::answer
**Answer:** `value` holds the number, and `next` holds the reference to the next node. The `next` of a new node is `null` because the constructor sets only the number. `new Node(1)` has value `1` and does not point at any node yet.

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
:::

2. Why can you not write `head[2]` on a linked list? How do you reach the third node?

:::answer
**Answer:** There is no place to write `head[2]`. The third node is `head.next.next`, and its value is `3`. On `1 → 2 → 3` the head is node `1`. One `next` is node `2`. The second `next` is node `3`.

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
:::

3. In a reverse, why is the rest of the list lost if you do `cur.next = prev` without saving `nxt`?

:::answer
**Answer:** `nxt` saves node `2`. Without it, `cur.next = prev` erases the path from node `1` to node `2`. On `1 → 2 → 3`, `prev` is `null` and `cur` is node `1`. First `nxt = cur.next`, which is node `2`.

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
:::

## Interview Q&A

:::qa
Why does a linked list have no index like an array?
---
Each node knows only its own number and a reference to the next node. It does not have a line of slots, so there is no place to write `head[2]`. If you need the third node, follow `next` from the head twice. Until you walk there, you do not hold a reference to that node.
:::

:::qa
Why are there three references in a reverse?
---
`prev` is the part that has already been turned. At the start it is `null`. `cur` is the node being turned on this lap. `nxt` is the next node, which has to be grabbed before `cur.next` changes.
:::

:::qa
Why does the new head not stay the old head?
---
The old head keeps pointing at node `1`. After the reverse, node `1` is the tail, and its `next` is `null`. Printing from there shows only `1`. The other nodes did not leave. They are joined from `3` to `2` and from `2` to `1`. The starting place changed. The method returns `prev`.
:::

:::qa
How do slow and fast find the middle?
---
Both walk together from the head. On every lap slow takes one `next` and fast takes two `next` steps. When fast cannot move forward, slow has taken about half as many steps. In `1-2-3-4-5` fast goes to `3` first, then to `5`. Slow goes to `2` first, then to `3`.
:::

:::qa
How does fast.next.next stay safe from a crash?
---
Two steps are taken only when `fast` itself is not null and `fast.next` is not null either. When the first condition of `&&` is false, the second condition is not read at all. So `.next` does not run on null.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) — Easy
3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) — Easy
4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) — Easy
5. [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) — Medium
6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) — Easy
