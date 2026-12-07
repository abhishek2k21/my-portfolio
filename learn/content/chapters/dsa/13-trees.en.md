---
title: Trees
slug: trees
section: dsa
description: Preorder, inorder, and level order on one small binary tree.
tags: [tree, traversal, bfs]
---

## Why it matters

Until now you have stored numbers in a line. An array is a line. A queue is a line. A tree has a different shape. One node sits at the top. The nodes under it are its children. Each child can itself be a smaller tree. The tree in this chapter is deliberately small, so you can trace all four nodes with a finger.

The shape is this. The root value is 1. The left child of 1 is 2, and the right child of 1 is 3. The left child of 2 is 4. Node 2 has no right child. Node 3 has no child under it. Node 4 has no child under it either. Four nodes, three links. There is no cycle. This drawing has no edge that climbs from a child back to a parent.

This chapter asks three questions. In a binary tree, what do the root and the children mean, and why does null mean an empty seat? In a depth-first walk, why do preorder and inorder print different orders? How does level order use one queue to read a level from left to right?

## Definition

A binary tree node has a value, a left child, and a right child. Either child can be null. Inorder visits left, then the node, then right. Preorder visits the node first. Postorder visits the node last. Level order visits one depth at a time, using a queue.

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

Brute force searches for a parent with a scan of every node for every node. The better and optimal walks are the three depth-first orders and level order. Each visits every node once, so time is O(n). The depth-first recursion uses O(h) stack space, where h is the height. Level order uses a queue, O(n) in the worst case of a wide level. Those are the optimal traversals. Fancy parent maps are extra.

#### 1.1 Root and children

A catalog uses the same shape. The root is the whole catalog. One branch holds one group of categories. The other branch holds another group. A missing group is an empty seat, not a secret internal code.

```text
      1
     / \
    2   3
   /
  4
```

#### 1.2 Null means no child

> Remember: null means there is no child. Zero can be a number. Null is an empty reference. A walk returns at null. It does not print null.

#### 2.1 Preorder

Walk the tree with a finger.

Read a category branch the same way: read the current category, finish the left group, then finish the right group. The print order is the walk rule. It is not a private catalog number.

#### 2.2 Inorder

Inorder uses a different order. First the whole left part. Then the current node. Then the whole right part. The `in` method calls `in(n.left, sb)` first. The value is appended after that. Then the right. The null check is still the first line. Without it the program falls at the end of the left path.

Same tree, second order.

The whole file is below. `main` builds the tree, builds two separate builders, runs `pre`, runs `in`, and then prints two lines. The two walks do not touch each other's builder.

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

The first line is preorder. The second line is inorder. In the terminal, run `javac TreeWalks.java` and then `java TreeWalks`. Write the class name. Do not write `.java` at run time. If the second line appears first, look at the order of the calls in `main`: `pre` first, then `in`.

#### 3.1 A queue

The import will be visible in this file. `ArrayDeque` and `Deque` live in `java.util`. `StringBuilder` is available again without an import. `Deque` is the type. `ArrayDeque` is one implementation of that type. You drive the queue with `add` and `removeFirst`. The array inside can grow. For four nodes that detail does not matter.

Show a catalog the same way: the root category first, then the categories one step away, then the categories one step deeper. Nearby groups appear before deeper groups.

#### 3.2 Left then right

At the start the queue holds 1. After that the trace is this.

`sb.length() > 0` is the same space rule as in preorder. The first value, `1`, is written with no space. Each later value is preceded by one space. The output is a single line.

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

Build the small tree the program builds, then read the printed walks. TreeWalks prints one depth-first order as the line 1 2 4 3. Match each number to a node before you name the order. LevelOrder prints 1 2 3 4, one level after another, left to right. A null child is not printed and is not a zero. An empty tree prints nothing and must not call a method on null.

## Common mistakes

- Calling left or right without a null check. A missing child is null, and the call crashes.
- Using a stack mental model for level order. Level order needs a queue so the left sibling comes out first.
- Counting a null child as a node. n is the number of real nodes.
- Assuming inorder is sorted. That is true for a binary search tree, not for every binary tree.

## Summary

- **1. A binary tree.** In a binary tree every node has one value, and at most two children: left and right.
- **2. Depth-first walks.** Depth-first means you go down one path to the end, and you start the other path only after that end has arrived.
- **3. Level order.** A level is the line of nodes that are the same number of steps away from the root.
- null means there is no child. Zero can be a number. Null is an empty reference. A walk returns at null. It does not print null.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Who is the root of this tree, and who is the parent of 4?

:::answer
**Answer:** The root is `1`. The parent of `4` is `2`. The left of `1` is `2` and the right of `1` is `3`. The left of `2` is `4`. `2` sits directly above `4`. The root has no parent.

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

2. The right child of 2 is null. What is the difference between null and the value 0?

:::answer
**Answer:** The right of `2` is `null`, so there is no node. The value `0` is a real node. The reference is not empty. `null` is an empty seat. `new Node(0)` has value `0` and the object exists. Do not treat those as the same thing.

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

3. Why is preorder `1 2 4 3`? Why does 4 come before 3?

:::answer
**Answer:** Preorder is `1 2 4 3`. `4` comes before `3` because the whole left path finishes first. Write node `1` first. Then the left child `2`. Then the left of `2`, which is `4`. The children of `4` are `null`.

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
In a linked list every node has one next node in front of it. In a tree every node has two seats, left and right. Both seats can be empty. In this chapter both seats of 1 are filled, and only the left seat of 2 is filled.
:::

:::qa
Why do preorder and inorder print different orders?
---
Both methods run on the same tree and keep the same null check. The difference is only where the value is written. `pre` writes the value first, then the left, then the right. `in` runs the whole left side first, then writes the value, then the right.
:::

:::qa
Why does level order use a queue?
---
Level order wants the nodes that are near the root first, and the nodes that are farther away later. A queue keeps that order. The root enters the line first, so it leaves first. Its children attach at the back, so they arrive in the next level.
:::

:::qa
Why do we not print a null child?
---
Null is not a node. It has no value. `pre` and `in` return at once on null, so `n.value` never runs on it. Level order never calls `addLast` on null. Both styles keep the empty seat out of the output. This tree has five empty seats, and no number for them appears in the output.
:::

:::qa
Why is the inorder of this tree not sorted?
---
Inorder means left, then the node, then right. It gives sorted numbers only when the rule that built the tree was "the smaller value went left and the larger value went right." The tree in this chapter did not follow that rule. 2 is larger than 1, and it is still on the left of 1.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) — Easy
2. [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) — Medium
3. [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) — Easy
4. [Same Tree](https://leetcode.com/problems/same-tree/) — Easy
5. [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) — Easy
6. [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) — Easy
