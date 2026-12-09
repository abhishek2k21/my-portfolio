---
title: Linked List
slug: linked-list
section: dsa
description: Reverse a singly linked list, and find the middle with slow and fast.
tags: [linked-list, reverse, two-pointers]
---

## Why it matters

In an array, `a[2]` lands on the third slot at once. A linked list has no index like that.

Each node holds a value. The same node holds the address of the next node. That address is called `next`. When `next` is `null`, the list is over.

To reach a middle node, you start at the first node and follow `next`. Then you follow it again. There is no shortcut.

Three questions sit in this chapter. What do `value` and `next` hold? Why does a reverse need three addresses, and why is the new head not the old head? How do one slow step and two fast steps find the middle?

## Definition

A linked list is a chain of nodes. Each node holds a value and the address of the next node. The last address is `null`.

There is no index. You cannot write `head[2]`. The third node is `head.next.next`.

Reverse turns each `next` backward. The new head is `prev`.

For the middle, slow moves one node and fast moves two. When fast stops, slow is on the middle.

A tiny chain is `1`, `2`, `3`. The head is `1`. The next of `1` is `2`. The next of `3` is `null`.

:::diagram
title: Three nodes, then null
caption: head names the first node, which stores 10. Each next field names the following node. The last next is null, so the walk stops there.
lane: head | 10 | 20 | 30 | null
:::

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

The brute reverse copies the values into an array, reverses the array, and builds a new list. That is correct. The extra space is O(n).

The better and optimal reverse uses `prev`, `cur`, and `nxt`. The time is O(n). The extra space is O(1).

The brute middle counts the length first. That extra pass is correct. The optimal slow and fast pair finds the middle in one pass.

### 1. Nodes

A node is a small object. The number of slots is not fixed in advance.

A new node is built with `new`. Its address goes into the `next` of an older node.

#### 1.1 value and next

The helper class is not `public`. The public class is `ReverseList` or `MiddleNode`, so the file name matches that class. The helper stays in the same file. Each program compiles alone.

### 2. Reverse

Reverse does not mean writing the values backward into a new array. Each `next` turns toward the previous node.

Save the forward address in `nxt` before you break it. Otherwise you lose the address of the rest of the chain.

#### 2.1 Three references

`prev` starts as `null`. It is the part already turned. At the start that part is empty.

`cur` starts as `head`. It is the node being turned on this lap.

`nxt` is the next node. Save that address before `cur.next` changes.

On the second lap `cur` is node `2`. `nxt` saves node `3`. `cur.next = prev` turns node `2` toward node `1`. `prev` becomes node `2`. `cur` becomes node `3`. The chain is `2 -> 1 -> null`. The next of node `3` is still `null`.

On the third lap `cur` is node `3`. `nxt` is `null`. Node `3` turns toward node `2`. `prev` becomes node `3`. `cur` becomes `null`. The loop stops. The chain is `3 -> 2 -> 1 -> null`.

#### 2.2 The new head

`main` reads three values from `rev`. `rev.value` is `3`. `rev.next.value` is `2`. `rev.next.next.value` is `1`. The next address is `null`. Asking that `null` for `value` would crash. No new nodes were built. The same three objects had their `next` turned.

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

The list is `1-2-3-4-5`. `slow` stops on node `3` when `fast` reaches node `5` and cannot move. There is one line, because the middle is one node.

> Remember this: before a reverse, save the next node in `nxt`. The new head is `prev`, not the old head. For the middle, slow takes one step and fast takes two. Read `fast.next` only when `fast` is not null.

## Dry run

Reverse walks `1-2-3`. First node `1` turns toward `null`, and `nxt` still holds node `2`. Then node `2` turns toward node `1`. Then node `3` turns toward node `2`.

The first printed value is `3`. That is the new head. Then `2` prints. Then `1` prints. The three lines are the new order.

The middle walks `1-2-3-4-5`. First slow is `2` and fast is `3`. Then slow is `3` and fast is `5`. The next of fast is `null`, so the loop stops. The print is `3`. A null head stays `null`. One node stays that same node.

## Common mistakes

- Losing the address of the rest of the chain. Save `node.next` in `nxt` before you overwrite it.
- Returning the old head. After reverse, the old head is the tail. The new head is `prev`.
- Moving fast by two without checking `fast` and `fast.next`. A null next cannot take another step.
- Using an index. A node has `next`. A node does not have `a[i]`.

## Summary

- **Node.** Each node holds a value and the address of the next node. The last address is `null`.
- **Reverse.** The three addresses are `prev`, `cur`, and `nxt`. The new head is `prev`, not the old head.
- **Middle.** Slow takes one step and fast takes two. When fast stops, slow is on the middle.
- **Null check.** Read `fast.next` only when `fast` is not null. When the first side of `&&` is false, the second side is not read.
- **Small cases.** An empty list keeps a `null` head. One node stays that same node after reverse.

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

2. Why can you not write `head[2]` on a linked list? How do you reach the third node?

:::answer
**Answer:** There is no place to write `head[2]`. The third node is `head.next.next`. Its value is `3`. On `1 → 2 → 3` the head is node `1`. One `next` is node `2`. The second `next` is node `3`. There is no index slot. You cannot jump straight to the third node. You follow two addresses.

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
**Answer:** `nxt` saves the address of node `2`. Without it, `cur.next = prev` erases the path from node `1` to node `2`. On `1 → 2 → 3`, `prev` is `null` and `cur` is node `1`. First set `nxt = cur.next`. That is node `2`. Then the next of node `1` becomes `null`. Node `2` still points at node `3`.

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
Each node knows only its own number and the address of the next node. There is no line of slots, so there is no place to write `head[2]`. Follow `next` from the head twice to reach the third node.
:::

:::qa
Why are there three references in a reverse?
---
`prev` is the part already turned, and it starts as `null`. `cur` is the node on this lap. `nxt` is the address of the next node, and you grab it before `cur.next` changes.
:::

:::qa
Why does the new head not stay the old head?
---
The old head still points at node `1`. After the reverse, node `1` is the tail and its `next` is `null`. The other nodes join from `3` to `2` and from `2` to `1`. The method returns `prev`, not the old head.
:::

:::qa
How do slow and fast find the middle?
---
Both walk together from the head. On every lap slow takes one `next` and fast takes two. When fast cannot move forward, slow has taken about half as many steps. In `1-2-3-4-5` fast goes to `3` first, then to `5`. Slow goes to `2` first, then to `3`. The print is `3`.
:::

:::qa
How does fast.next.next stay safe from a crash?
---
Two steps are taken only when `fast` itself is not null and `fast.next` is not null either. When the first side of `&&` is false, the second side is not read at all. So `.next` does not run on null. On node `5`, `fast` is not null, but its next is null. The loop stops. `fast.next.next` is never written.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) — Easy
3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) — Easy
4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) — Easy
5. [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) — Medium
6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) — Easy
