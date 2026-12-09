---
title: Trees
slug: trees
section: dsa
description: Preorder, inorder, and level order on one small binary tree.
tags: [tree, traversal, bfs]
---

## Why it matters

An array is a line. A queue is a line too. A tree has a different shape. One node sits above, and children sit below it.

The tree in this chapter is small so you can trace four nodes. The root value is `1`. The left of `1` is `2` and the right is `3`. The left of `2` is `4`. The right of `2` is empty. `3` has no child. `4` has no child either. There are four nodes and three links. There is no cycle.

Three questions sit in this chapter. What do root and child mean, and why is null an empty seat? Why do preorder and inorder print in different orders? How does level order read one level from left to right with a queue?

## Definition

A binary tree node has a value, a left child, and a right child. Either child can be `null`. `null` means there is no node. Zero can be a number. Those two are not the same thing.

Inorder goes left, then the node, then right. Preorder visits the node first. Postorder visits the node last. Level order takes one depth at a time, with a queue.

:::diagram
title: Root, then left, then right
caption: Preorder visits 1 first, then the whole left side 2, 4, 5, then the right child 3. Both 4 and 5 are children of 2.
node: 1 | 1
node: 2 | 2 | 1
node: 3 | 3 | 1
node: 4 | 4 | 2
node: 5 | 5 | 2
:::

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

The brute search for a parent scans every node for every node. The better and optimal walks are the three depth-first orders and level order. Each walk meets every node once. The time is O(n). Depth-first recursion uses O(h) stack space. `h` is the height. Level order uses a queue. A wide level can take O(n) space. An extra parent map is a separate cost.

#### 1.1 Root and children

```text
      1
     / \
    2   3
   /
  4
```

#### 1.2 Null means no child

The right of `2` is `null`. There is no child there. The walk returns at once on `null`. It does not print `null`. The output contains only `1`, `2`, `3`, and `4`.

> Remember this: null means there is no child. Zero can be a number. Null is an empty reference. The walk returns on null and does not print null.

Later, a BST, a heap, and a graph also need a signal for "no node here." The signal may be null, or it may be `-1`. In this chapter the signal is null.

#### 2.1 Preorder

Preorder writes the current node first. Then the whole left side. Then the whole right side. On this tree the line is `1 2 4 3`. `4` comes before `3` because the left side finishes first.

#### 2.2 Inorder

Inorder writes the whole left side first. Then the current node. Then the whole right side. `in` calls `in(n.left, sb)` first. The value is appended after that. Then the right side runs. The null check is the first line. Without it the program crashes at the end of the left side. On this tree the line is `4 2 1 3`.

Postorder writes left, then right, then the node. That method is not in this file. On this tree the line would be `4 2 3 1`. We stop at preorder and inorder, because those are the two methods in the code.

`main` builds two separate builders. `pre` and `in` do not touch each other's builder. `pre` runs first, then `in`.

```java TreeWalks.java run
class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
}
public class TreeWalks {
    static void pre(TreeNode n, StringBuilder sb) {
        if (n == null) return;
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        pre(n.left, sb);
        pre(n.right, sb);
    }
    static void in(TreeNode n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // lesson sample
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        StringBuilder pre = new StringBuilder();
        StringBuilder in = new StringBuilder();
        pre(root, pre);
        in(root, in);
        System.out.println(pre);
        System.out.println(in);
    }
}
```

**Expected output**

```output
1 2 4 3
4 2 1 3
```

The first line is preorder. The second line is inorder. After `javac TreeWalks.java`, run `java TreeWalks`. Write the class name. Do not write `.java` at run time. If the second line comes first, look at the call order in `main`.

#### 3.1 A queue

`ArrayDeque` and `Deque` live in `java.util`. `StringBuilder` needs no import. `Deque` is the type, and `ArrayDeque` is one implementation. The queue runs with `add` and `removeFirst`.

#### 3.2 Left then right

The queue starts with `1`. `1` leaves, and `2` then `3` join at the back. `2` leaves, and `4` joins at the back. The children of `3` are `null`, so nothing new joins. `4` leaves last. The line is `1 2 3 4`.

The first value is written with no space. Each later value gets one space before it. The output is one line. A null child is not passed to `addLast`.

```java LevelOrder.java run
import java.util.ArrayDeque;
import java.util.Deque;
class TNode {
    int value;
    TNode left, right;
    TNode(int value) { this.value = value; }
}
public class LevelOrder {
    public static void main(String[] args) {
        // lesson sample
        TNode root = new TNode(1);
        root.left = new TNode(2);
        root.right = new TNode(3);
        root.left.left = new TNode(4);
        Deque<TNode> q = new ArrayDeque<>();
        q.add(root);
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            TNode n = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
            if (n.left != null) q.addLast(n.left);
            if (n.right != null) q.addLast(n.right);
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

The lesson tree is `1`, with left `2`, right `3`, and the left of `2` equal to `4`. Preorder prints `1 2 4 3`. That is the node, then the whole left side, then the right side. Inorder prints `4 2 1 3`. The left side finishes, then the node is written.

Level order prints `1 2 3 4`. Both children of `1` come before `3` is finished, because they joined the queue first. A null child is not printed, and it is not zero. An empty tree prints nothing. Do not call the method on null.

## Common mistakes

- Calling left or right with no null check. A missing child is `null`, and the call crashes.
- Using a stack model for level order. Level order needs a queue so the left sibling leaves first.
- Counting a null child as a node. `n` is the count of real nodes.
- Assuming inorder is always sorted. That is true on a BST. It is not true on every binary tree.

## Summary

- **Binary tree.** Each node has a value, a left, and a right. Either child can be `null`.
- **Preorder.** Node, then left, then right. On this tree the line is `1 2 4 3`.
- **Inorder.** Left, then node, then right. On this tree the line is `4 2 1 3`. It is not sorted.
- **Level order.** The queue moves left to right, near to far. The line is `1 2 3 4`.
- **Null.** Null is not a node. Zero can be a real value. The walk returns on null.

The next chapter is the BST. There, a smaller key goes to the left.

## Practice

1. Which node is the root of this tree, and which node is the parent of `4`?

:::answer
**Answer:** The root is `1`. The parent of `4` is `2`. The left of `1` is `2` and the right is `3`. The left of `2` is `4`. `2` sits directly above `4`. The root has no parent.

```java Dsa13Q1.java run
public class Dsa13Q1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // 1 is the root, and 4 hangs from 2
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        System.out.println(root.value);
        System.out.println(root.left.value);
        System.out.println(root.left.left.value);
    }
}
```

**Expected output**

```output
1
2
4
```
:::

2. The right child of `2` is null. What is the difference between null and the value `0`?

:::answer
**Answer:** The right of `2` is `null`. There is no node there. The value `0` is a real node. The reference is not empty. The walk returns on `null`. Do not treat the two as the same thing.

```java Dsa13Q2.java run
public class Dsa13Q2 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // null is an empty seat, 0 is a real node value
        Node two = new Node(2);
        Node zero = new Node(0);
        System.out.println(two.right == null);
        System.out.println(zero.value);
        System.out.println(zero == null);
    }
}
```

**Expected output**

```output
true
0
false
```
:::

3. Why is preorder `1 2 4 3`? Why does `4` come before `3`?

:::answer
**Answer:** Preorder is `1 2 4 3`. `4` comes before `3` because the whole left side finishes first. First the node `1`. Then the left child `2`. Then the left of `2`, which is `4`. The children of `4` are `null`. Only then does the right child `3` start.

```java Dsa13Q3.java run
public class Dsa13Q3 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static void pre(Node n, StringBuilder sb) {
        if (n == null) return;
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        pre(n.left, sb);
        pre(n.right, sb);
    }
    public static void main(String[] args) {
        // finish the whole left path before the right child of the root
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        StringBuilder sb = new StringBuilder();
        pre(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 4 3
```
:::

## Interview Q&A

:::qa
What is the difference between a binary tree and a simple linked list?
---
In a linked list each node has one next node. In a tree each node has two seats, left and right. Either seat can be empty. In this chapter both seats of `1` are filled. Only the left seat of `2` is filled, and it holds `4`.
:::

:::qa
Why do preorder and inorder print in different orders?
---
Both methods walk the same tree and keep the same null check. The only difference is where the value is written. `pre` writes the value first, then left, then right. `in` finishes the left side, then writes the value, then the right side. That is why `1` starts preorder and sits in the middle of inorder.
:::

:::qa
Why does level order use a queue?
---
Level order needs the nodes near the root first, and the farther nodes later. A queue keeps that order. The root joins the line first, so it leaves first. Its children join at the back, so they come in the next level. The line is `1 2 3 4`.
:::

:::qa
Why is a null child not printed?
---
Null is not a node. It has no value. `pre` and `in` return at once on null, so `n.value` never runs there. Level order never calls `addLast` with null. Both ways keep the empty seat out of the output.
:::

:::qa
Why is the inorder of this tree not sorted?
---
Inorder means left, then the node, then right. It prints sorted numbers only when a smaller key went left and a larger key went right. This tree did not follow that rule. `2` is larger than `1`, and it still sits on the left of `1`. The line `4 2 1 3` is not sorted.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) — Easy
2. [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) — Medium
3. [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) — Easy
4. [Same Tree](https://leetcode.com/problems/same-tree/) — Easy
5. [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) — Easy
6. [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) — Easy
