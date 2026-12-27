---
title: Trees
slug: trees
section: dsa
description: Preorder, inorder, postorder, level order, height, and diameter on a binary tree.
tags: [tree, traversal, bfs]
---

## Why it matters

An array is a line and a queue is a line too, whereas a tree branches downward—one node sits on top with children below it.

The tree in this chapter is small so you can trace all four nodes: the root is `1`, its left child is `2` and right child is `3`, `2`'s left child is `4` with an empty right, and neither `3` nor `4` has any children—four nodes, three links, and no cycles.

Three questions sit in this chapter: what root and child mean and why `null` is an empty seat, why preorder and inorder print in different orders, and how level order reads each level left to right using a queue.

## Definition

A binary tree node holds a value, a left child, and a right child, where either child can be `null` (`null` means no node exists, which is distinct from a node holding the number `0`).

Inorder visits left, then the node, then right; preorder visits the node first; postorder visits the node last; and level order visits one depth at a time using a queue.

:::diagram
title: Root, then left, then right
caption: Preorder visits 1 first, then the left side 2 and 4, then the right child 3. Node 4 is the left child of 2.
node: 1 | 1
node: 2 | 2 | 1
node: 3 | 3 | 1
node: 4 | 4 | 2
:::

## Example

Brute means the direct approach that gets the right answer even if it is slow or uses extra memory—here, scanning every node to find a parent. Better and optimal are the three depth-first traversals and level order: each visits every node once in `O(n)` time. Depth-first recursion uses `O(h)` stack space (where `h` is height), while level order uses a queue that can take `O(n)` space on a wide level.

### 1. Root and children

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

### 2. Depth-first walks

#### 2.1 Preorder

Preorder writes the current node first, then the entire left subtree, and then the entire right subtree—on this tree it produces `1 2 4 3`, with `4` appearing before `3` because the left side finishes first.

#### 2.2 Inorder

Inorder writes the entire left subtree first, then the current node, and then the entire right subtree: `in` calls `in(n.left, sb)` first, appends the value, and then walks the right side, with the `null` check on line 1 preventing a crash at the bottom. On this tree it produces `4 2 1 3`.

Postorder writes left, right, then node (`4 2 3 1` on this tree). All three recursive methods (`pre`, `in`, `post`) are called with `null` whenever a child is missing, and the base case `if (n == null) return;` handles it safely without reading `n.value`.

`main` creates separate `StringBuilder` instances so `pre`, `in`, and `post` do not interfere with each other.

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
    static void post(TreeNode n, StringBuilder sb) {
        if (n == null) return;
        post(n.left, sb);
        post(n.right, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
    }
    public static void main(String[] args) {
        // lesson sample
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        StringBuilder pre = new StringBuilder();
        StringBuilder in = new StringBuilder();
        StringBuilder post = new StringBuilder();
        pre(root, pre);
        in(root, in);
        post(root, post);
        System.out.println(pre);
        System.out.println(in);
        System.out.println(post);
    }
}
```

**Expected output**

```output
1 2 4 3
4 2 1 3
4 2 3 1
```

The first line is preorder, the second is inorder, and the third is postorder. After `javac TreeWalks.java`, run `java TreeWalks`. Write the class name. Do not write `.java` at run time.

### 3. Level order

#### 3.1 A queue

`ArrayDeque` and `Deque` live in `java.util`. `StringBuilder` needs no import. `Deque` is the type, and `ArrayDeque` is one implementation. The queue runs with `add` and `removeFirst`.

#### 3.2 Left then right

The queue starts with `1`: `1` leaves and `2` then `3` join at the back, then `2` leaves and `4` joins at the back, while `3`'s children are `null` so nothing joins and `4` leaves last—producing `1 2 3 4`.

The first value is written without a leading space while each later value gets one space before it. Because `ArrayDeque` throws `NullPointerException` if you add `null`, we guard `if (root == null) return "";` before `q.add(root)` so an empty tree safely returns an empty string, and `null` children are never passed to `addLast`.

```java LevelOrder.java run
import java.util.ArrayDeque;
import java.util.Deque;
class TNode {
    int value;
    TNode left, right;
    TNode(int value) { this.value = value; }
}
public class LevelOrder {
    static String levelOrder(TNode root) {
        if (root == null) return "";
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
        return sb.toString();
    }
    public static void main(String[] args) {
        // lesson sample, plus empty tree guard
        TNode root = new TNode(1);
        root.left = new TNode(2);
        root.right = new TNode(3);
        root.left.left = new TNode(4);
        System.out.println(levelOrder(root));
        System.out.println(levelOrder(null).isEmpty());
    }
}
```

**Expected output**

```output
1 2 3 4
true
```

### 4. Height and diameter

Think of **height** as the tallest floor count from root down to a leaf: `0` for `null`, and `1 + max(height(left), height(right))` for a node. **Diameter** is the longest path (in edges) between any two nodes—at each node, the path passing through it has length `leftHeight + rightHeight`, so we track the maximum across all nodes in one `O(n)` postorder pass.

#### 4.1 Computing height and diameter

```java TreeMetrics.java run
class MNode {
    int value;
    MNode left, right;
    MNode(int value) { this.value = value; }
}
public class TreeMetrics {
    static int bestDiameter = 0;
    static int height(MNode n) {
        if (n == null) return 0;
        int lh = height(n.left);
        int rh = height(n.right);
        bestDiameter = Math.max(bestDiameter, lh + rh);
        return 1 + Math.max(lh, rh);
    }
    static int diameter(MNode root) {
        bestDiameter = 0;
        height(root);
        return bestDiameter;
    }
    public static void main(String[] args) {
        // height (nodes) is 3, diameter (edges: 4-2-1-3) is 3
        MNode root = new MNode(1);
        root.left = new MNode(2);
        root.right = new MNode(3);
        root.left.left = new MNode(4);
        System.out.println(height(root));
        System.out.println(diameter(root));
    }
}
```

**Expected output**

```output
3
3
```

## Dry run

The lesson tree has root `1`, left `2`, right `3`, and `2`'s left `4`. Preorder prints `1 2 4 3`, inorder prints `4 2 1 3`, and postorder prints `4 2 3 1`. Recursive methods like `pre(n.left, sb)` are called with `null` at missing children and handled by the base case `if (n == null) return;`.

Level order prints `1 2 3 4`: both children of `1` enter the queue before `3` is processed, and `if (root == null) return "";` prevents `ArrayDeque` from throwing `NullPointerException` on an empty tree. Height is `3` nodes and diameter is `3` edges (`4-2-1-3`).

## Common mistakes

- Reading `n.value` or `n.left` before checking `if (n == null) return;` (or adding `null` to `ArrayDeque` in level order). Passing `null` into `pre(n.left, sb)` is safe only because the base case returns immediately.
- Using a stack model for level order. Level order needs a queue so the left sibling leaves first.
- Counting a null child as a node. `n` is the count of real nodes.
- Assuming inorder is always sorted. That is true on a BST. It is not true on every binary tree.

## Summary

- **Binary tree.** Each node has a value, a left, and a right. Either child can be `null`.
- **DFS walks.** Preorder (`1 2 4 3`), inorder (`4 2 1 3`), and postorder (`4 2 3 1`) all call children recursively and handle `null` in the base case.
- **Level order.** The queue moves left to right; guard `root == null` because `ArrayDeque` rejects `null`.
- **Height and diameter.** Height is `1 + max(lh, rh)` and diameter is the max of `lh + rh` across all nodes.
- **Null.** Null is not a node. Zero can be a real value. The walk returns on null.

The next chapter is the BST. There, a smaller key goes to the left.

## Practice

1. On a new tree with root `10`, left `20`, and right `30` (where `20` has left `40` and `40` has left `50`), what are the height and postorder?

:::answer
**Answer:** The height is `4` nodes (`10 -> 20 -> 40 -> 50`) and postorder is `50 40 20 30 10`.

```java Dsa13Q1.java run
public class Dsa13Q1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static int height(Node n) {
        if (n == null) return 0;
        return 1 + Math.max(height(n.left), height(n.right));
    }
    static void post(Node n, StringBuilder sb) {
        if (n == null) return;
        post(n.left, sb);
        post(n.right, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
    }
    public static void main(String[] args) {
        // new tree: 10 -> (20 -> 40 -> 50, 30)
        Node root = new Node(10);
        root.left = new Node(20);
        root.right = new Node(30);
        root.left.left = new Node(40);
        root.left.left.left = new Node(50);
        StringBuilder sb = new StringBuilder();
        post(root, sb);
        System.out.println(height(root));
        System.out.println(sb);
    }
}
```

**Expected output**

```output
4
50 40 20 30 10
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

3. On a 3-node chain `1 -> 2 -> 3` (all left), what is the diameter in edges?

:::answer
**Answer:** The diameter is `2` edges (`1-2-3`), equal to `lh + rh = 2 + 0` at the root.

```java Dsa13Q3.java run
public class Dsa13Q3 {
    static class Node { int v; Node left, right; Node(int v) { this.v = v; } }
    static int best = 0;
    static int h(Node n) {
        if (n == null) return 0;
        int l = h(n.left), r = h(n.right);
        best = Math.max(best, l + r);
        return 1 + Math.max(l, r);
    }
    public static void main(String[] args) {
        // diameter of 1 -> 2 -> 3 is 2 edges
        Node r = new Node(1); r.left = new Node(2); r.left.left = new Node(3);
        h(r);
        System.out.println(best);
    }
}
```

**Expected output**

```output
2
```
:::

## Interview Q&A

:::qa
What is the difference between a binary tree and a simple linked list?
---
A linked list node has one `next` link; a binary tree node has `left` and `right` links, either of which can be `null`.
:::

:::qa
Why do preorder and inorder print in different orders?
---
Both walk the same tree; `pre` appends the node before `left` and `right`, whereas `in` appends it between `left` and `right`.
:::

:::qa
Why does level order use a queue?
---
A queue visits nodes depth by depth from near to far: `1` leaves first, then `2` and `3`, then `4`, giving `1 2 3 4`.
:::

:::qa
Why is a null child not printed?
---
`null` means no node exists; recursive walks return on `if (n == null) return;` and level order skips `null` children.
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
