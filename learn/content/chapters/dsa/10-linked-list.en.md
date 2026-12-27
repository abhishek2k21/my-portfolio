---
title: Linked List
slug: linked-list
section: dsa
description: Reverse, insert/delete with dummy node, middle and cycle with slow/fast, and merge two sorted lists.
tags: [linked-list, reverse, two-pointers]
---

## Why it matters

In an array, `a[2]` jumps straight to the third slot, whereas a linked list has no such index. Instead, each node holds a value and the address of the next node—called `next`—and when `next` is `null`, the list ends.

To reach a middle node, you start at the first node and follow `next` step by step without shortcuts.

This chapter answers three questions: what `value` and `next` hold, why reversing needs three references and why the new head is not the old head, and how one slow step paired with two fast steps finds the middle.

## Definition

A linked list is a chain of nodes where each node holds a value and the address of the next node, ending with `null`. Because there is no index, you cannot write `head[2]`—the third node is `head.next.next`.

Reversing turns each `next` pointer backward so the new head becomes `prev`, while finding the middle moves `slow` by one node and `fast` by two so that when `fast` stops, `slow` sits at the middle.

As a quick example, in the chain `1 -> 2 -> 3`, the head is `1`, the `next` of `1` is `2`, and the `next` of `3` is `null`.

:::diagram
title: Three nodes, then null
caption: head names the first node, which stores 10. Each next field names the following node. The last next is null, so the walk stops there.
lane: head | 10 | 20 | 30 | null
:::

## Example

Brute means the direct approach that gets the right answer even if it is slow or uses extra memory—here, copying values into an array, reversing it, and building a new list in `O(n)` extra space. Better and optimal reverse uses `prev`, `cur`, and `nxt` in-place for `O(n)` time and `O(1)` extra space. Similarly, the brute middle counts the length in an extra pass, while the optimal slow-and-fast pair finds the middle in one pass.

### 1. Nodes, insert, and delete

A node is a small object. The number of slots is not fixed in advance.

A new node is built with `new`. Its address goes into the `next` of an older node.

#### 1.1 value and next

The helper class is not `public`. The public class is `ReverseList` or `MiddleNode`, so the file name matches that class. The helper stays in the same file. Each program compiles alone.

#### 1.2 Insert, delete, and dummy node

Think of a linked list like train coaches coupled together: to insert a new coach after `cur`, hook `newNode.next = cur.next` first, then `cur.next = newNode`; to delete `cur.next`, bypass it with `cur.next = cur.next.next`.

A **dummy node** is a permanent fake anchor before `head` (`dummy.next = head`). It lets you treat deleting or inserting at the head the exact same way as any middle node, and you simply return `dummy.next` at the end.

```java InsertDeleteDemo.java run
class DNode {
    int value;
    DNode next;
    DNode(int value) { this.value = value; }
}
public class InsertDeleteDemo {
    static DNode deleteValue(DNode head, int target) {
        DNode dummy = new DNode(0);
        dummy.next = head;
        DNode cur = dummy;
        while (cur.next != null) {
            if (cur.next.value == target) {
                cur.next = cur.next.next;
                break;
            }
            cur = cur.next;
        }
        return dummy.next;
    }
    public static void main(String[] args) {
        // insert 15 after 10, then delete head 10 using a dummy node
        DNode head = new DNode(10);
        head.next = new DNode(20);
        DNode inserted = new DNode(15);
        inserted.next = head.next;
        head.next = inserted;
        head = deleteValue(head, 10);
        System.out.println(head.value + " " + head.next.value);
    }
}
```

**Expected output**

```output
15 20
```

### 2. Reverse

Reverse does not mean writing the values backward into a new array. Each `next` turns toward the previous node.

Save the forward address in `nxt` before you break it. Otherwise you lose the address of the rest of the chain.

#### 2.1 Three references

`prev` starts as `null` (the reversed part, empty at first), `cur` starts at `head` (the node being turned), and `nxt` saves `cur.next` before it is overwritten.

On the second lap, `cur` is node `2`: `nxt` saves node `3`, `cur.next = prev` points node `2` back to node `1`, `prev` becomes `2`, and `cur` becomes `3` (leaving `2 -> 1 -> null` while node `3` still points to `null`).

On the third lap, `cur` is node `3` and `nxt` is `null`: node `3` turns toward node `2`, `prev` becomes `3`, and `cur` becomes `null`, ending the loop with `3 -> 2 -> 1 -> null`.

#### 2.2 The new head

`main` reads three values from `rev`: `rev.value` is `3`, `rev.next.value` is `2`, and `rev.next.next.value` is `1`, followed by `null` (asking `null` for `value` would crash). No new nodes were created—only the `next` pointers of the same three objects were reversed.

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

The list `1-2-3` reverses into `3`, then `2`, then `1`. The new head is `3`. The old head `1` is now last. The program reads from `rev`, not from the old `head`.

### 3. Slow and fast

The middle uses two pointers. Both start on the same node. One is slow. One is fast.

Fast takes two steps. When fast cannot move forward, slow is in the middle.

#### 3.1 Middle node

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

The list is `1-2-3-4-5`. `slow` stops on node `3` when `fast` reaches node `5` and cannot move. There is one line, because the middle is one node.

> Remember this: before a reverse, save the next node in `nxt`. The new head is `prev`, not the old head. For the middle, slow takes one step and fast takes two. Read `fast.next` only when `fast` is not null.

#### 3.2 Cycle detection

Imagine two runners on a track: if the track is a straight line, the faster runner (`2` steps) hits the end (`null`). If the track loops into a cycle, the faster runner eventually laps and meets the slower runner (`1` step) at the same node.

```java CycleDemo.java run
class CNode {
    int value;
    CNode next;
    CNode(int value) { this.value = value; }
}
public class CycleDemo {
    static boolean hasCycle(CNode head) {
        CNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
    public static void main(String[] args) {
        // 1 -> 2 -> 3 -> 2 forms a cycle
        CNode head = new CNode(1);
        head.next = new CNode(2);
        head.next.next = new CNode(3);
        head.next.next.next = head.next;
        System.out.println(hasCycle(head));
    }
}
```

**Expected output**

```output
true
```

### 4. Merge two sorted lists

Think of zipping two sorted lines of tickets: keep a `dummy` node at the front and a `tail` pointer, pick whichever front node (`a` or `b`) is smaller, attach it to `tail.next`, and advance that list until one runs out, then attach the remaining chain.

#### 4.1 Zipping with a dummy node

```java MergeSortedLists.java run
class MNode {
    int value;
    MNode next;
    MNode(int value) { this.value = value; }
}
public class MergeSortedLists {
    static MNode merge(MNode a, MNode b) {
        MNode dummy = new MNode(0);
        MNode tail = dummy;
        while (a != null && b != null) {
            if (a.value <= b.value) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        return dummy.next;
    }
    public static void main(String[] args) {
        // merge 1 -> 3 and 2 -> 4
        MNode a = new MNode(1);
        a.next = new MNode(3);
        MNode b = new MNode(2);
        b.next = new MNode(4);
        MNode m = merge(a, b);
        StringBuilder sb = new StringBuilder();
        while (m != null) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(m.value);
            m = m.next;
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4
```

## Dry run

Reverse walks `1-2-3` using `prev`, `cur`, and `nxt`, printing `3`, `2`, `1` from `rev`. Middle walks `1-2-3-4-5` with `slow` (`1` step) and `fast` (`2` steps), stopping at `3`. Cycle detection checks `slow == fast`, and `merge` zips `1->3` and `2->4` into `1 2 3 4` using a `dummy` node.

## Common mistakes

- Losing the address of the rest of the chain; save `node.next` in `nxt` first.
- Returning the old head instead of `prev` after reverse.
- Moving fast by two without checking `fast != null && fast.next != null`.
- Using an array index `a[i]` on a node instead of following `next`.

## Summary

- **Node and dummy.** Each node holds `value` and `next`; a `dummy` node before `head` makes head insert/delete and list merging uniform.
- **Reverse.** The three addresses are `prev`, `cur`, and `nxt`. The new head is `prev`, not the old head.
- **Slow and fast.** Slow takes one step and fast takes two—finding the middle when fast stops, or detecting a cycle when `slow == fast`.
- **Merge sorted.** Compare front nodes with a `dummy` tail, attach the smaller one, and append the leftover chain.
- **Null check.** Read `fast.next` only when `fast` is not null, and save `cur.next` before rewiring links.

The next chapter is the stack. There you add and remove at the same end.

## Practice

1. What stays in `value` and `next` of a node, and why is `next` of a new node null at the start?

:::answer
**Answer:** `value` holds the number. `next` holds the address of the next node. The `next` of a new node is `null` because the constructor sets only the number. `new Node(1)` has value `1`. It does not point at any node yet. Later, `next = new Node(2)` builds the chain.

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

2. On two new sorted lists `1 -> 4` and `2 -> 3 -> 5`, what order does `merge` produce?

:::answer
**Answer:** It produces `1 2 3 4 5`. Each step attaches the smaller front node to `tail.next`, and when `1 -> 4` finishes, `5` is attached as the leftover tail.

```java Dsa10Q2.java run
public class Dsa10Q2 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // zip 1->4 and 2->3->5 using a dummy node
        Node a = new Node(1);
        a.next = new Node(4);
        Node b = new Node(2);
        b.next = new Node(3);
        b.next.next = new Node(5);
        Node dummy = new Node(0), tail = dummy;
        while (a != null && b != null) {
            if (a.value <= b.value) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        StringBuilder sb = new StringBuilder();
        for (Node cur = dummy.next; cur != null; cur = cur.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(cur.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4 5
```
:::

3. In a cycle `1 -> 2 -> 3 -> 2`, why does `slow == fast` eventually trigger?

:::answer
**Answer:** `fast` closes the gap by `1` node per step inside the loop, so it must land on `slow`.

```java Dsa10Q3.java run
public class Dsa10Q3 {
    static class Node { int v; Node next; Node(int v) { this.v = v; } }
    public static void main(String[] args) {
        // fast catches slow inside the cycle
        Node a = new Node(1); a.next = new Node(2); a.next.next = new Node(3); a.next.next.next = a.next;
        Node s = a, f = a;
        while (f != null && f.next != null) { s = s.next; f = f.next.next; if (s == f) { System.out.println(s.v); break; } }
    }
}
```

**Expected output**

```output
3
```
:::

## Interview Q&A

:::qa
Why does a linked list have no index like an array?
---
Each node stores only its value and `next`, not a contiguous slot, so you follow `next` from `head` (`head.next.next` for the third node).
:::

:::qa
Why are there three references in a reverse?
---
`prev` holds the reversed prefix (`null` at start), `cur` is the current node, and `nxt` saves `cur.next` before rewiring `cur.next = prev`.
:::

:::qa
Why does the new head not stay the old head?
---
After reversal the old head becomes the tail pointing to `null`, while `prev` points to the new front (`3` in `1-2-3`).
:::

:::qa
How do slow and fast find the middle?
---
Both start at `head`. Slow moves one `next` and fast moves two `next`s; when fast stops, slow is at the middle (`3` in `1-2-3-4-5`).
:::

:::qa
How does fast.next.next stay safe from a crash?
---
The loop checks `fast != null && fast.next != null` first; because `&&` short-circuits, `.next` never runs on `null`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) — Easy
3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) — Easy
4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) — Easy
5. [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) — Medium
6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) — Easy
