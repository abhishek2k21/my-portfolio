---
title: BST
slug: bst
section: dsa
description: Insert, search, inorder, minimum, and delete in a binary search tree.
tags: [bst, insert, search]
---

## Why it matters

In the last tree, `2` was larger than `1` and still sat on the left. The walk ran, but the numbers were not sorted.

A BST sends a smaller key left. A key that is not smaller goes right. Search chooses one path.

The first tree is `5, 2, 8, 1`. Inorder is `1 2 5 8`. Search for `8` is true. Search for `3` is false. The second tree is `7, 3, 9, 1`. The minimum is `1`. The root stays `7`.

## Definition

A binary search tree keeps an order. Every left value is smaller than the node. Every right value is larger. The rule sits on every node.

Search and insert follow that comparison and stop at null. Inorder is sorted. The minimum is the leftmost node.

Delete has three shapes. A leaf becomes null. One child moves up. With two children, the right minimum is copied, and then that successor is deleted.

:::diagram
title: Smaller on the left, larger on the right
caption: The left of 8 holds 1, 3, and 6, all smaller than 8. The right holds 10 and 14, both larger than 8. 6 sits to the right of 3 and is still smaller than 8.
node: 8 | 8
node: 3 | 3 | 8
node: 10 | 10 | 8
node: 1 | 1 | 3
node: 6 | 6 | 3
node: 14 | 14 | 10
:::

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

Scanning every node and ignoring the order is brute, O(n). The better and optimal search, insert, and minimum follow the comparisons, O(h). On a balanced tree, `h` is about log n. Sorted inserts make a line, and `h` becomes n. The optimal delete walks, then fixes one node. Rebuilding the whole tree is the brute repair.

#### 1.1 Smaller goes left

```text
      5
     / \
    2   8
   /
  1
```

`5` is the first insert, so it stays the root. `2` goes left. `1` goes to the left of `2`.

#### 1.2 Bigger goes right

```text
      7
     / \
    3   9
   /
  1
```

`8 > 5`, and the right was empty, so `8` is the right child of node `5`. In the second tree, `9` goes right and `1` goes furthest left.

> Remember this: a smaller key goes left. A key that is not smaller goes right. The rule is on every node, not only the root. The first insert stays the root.

#### 2.2 A missing key

Search for `3` goes from `5` to `2`, then to a null right, and returns `false`. `8` and `1` are not on this walk. Search for `5` matches at the root and does not reach `1`.

```java BstDemo.java run
class BstNode {
    int value;
    BstNode left, right;
    BstNode(int value) { this.value = value; }
}
public class BstDemo {
    static BstNode insert(BstNode n, int v) {
        if (n == null) return new BstNode(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static boolean search(BstNode n, int v) {
        if (n == null) return false;
        if (n.value == v) return true;
        if (v < n.value) return search(n.left, v);
        return search(n.right, v);
    }
    static void inorder(BstNode n, StringBuilder sb) {
        if (n == null) return;
        inorder(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        inorder(n.right, sb);
    }
    public static void main(String[] args) {
        // lesson sample
        BstNode root = null;
        int[] values = {5, 2, 8, 1};
        for (int v : values) root = insert(root, v);
        StringBuilder sb = new StringBuilder();
        inorder(root, sb);
        System.out.println(sb);
        System.out.println(search(root, 8));
        System.out.println(search(root, 3));
    }
}
```

**Expected output**

```output
1 2 5 8
true
false
```

#### 3.1 Inorder is sorted

There is no space before the first key. One space sits between keys. The line is `1 2 5 8`. The left side is smaller and the right side is larger, so the line is sorted.

#### 3.2 Leftmost node

A smaller key always went left. `min` moves left until left is null. On the second sample the walk goes from `7` to `3`, then stops on `1`. The print is `1`, then the root `7`. The largest key would be the rightmost node. That method is not in this file. On the second tree it would be `9`.

```java BstMin.java run
class BNode {
    int value;
    BNode left, right;
    BNode(int value) { this.value = value; }
}
public class BstMin {
    static BNode insert(BNode n, int v) {
        if (n == null) return new BNode(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static int min(BNode n) {
        while (n.left != null) n = n.left;
        return n.value;
    }
    public static void main(String[] args) {
        // leftmost node is the smallest key
        BNode root = null;
        for (int v : new int[]{7, 3, 9, 1}) root = insert(root, v);
        System.out.println(min(root));
        System.out.println(root.value);
    }
}
```

**Expected output**

```output
1
7
```

### 4. Delete

```text
      5
   2     8
 1  3   7  9
```

After `5, 2, 8, 1, 3, 7, 9`, the line is `1 2 3 5 7 8 9`. `1` is a leaf, so its place becomes null and the line is `2 3 5 7 8 9`. `8` has two children. The right minimum `9` is copied, then that successor is deleted. The line is `2 3 5 7 9`. Then the one child `3` of `2` moves up. The line is `3 5 7 9`. The missing `4` does not change it. The time is O(h).

#### 4.2 Two children, and a missing key

```java BstDelete.java run
class BNode {
    int value;
    BNode left, right;
    BNode(int value) { this.value = value; }
}
public class BstDelete {
    static BNode insert(BNode n, int v) {
        if (n == null) return new BNode(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static BNode minNode(BNode n) {
        while (n.left != null) n = n.left;
        return n;
    }
    static BNode delete(BNode n, int v) {
        if (n == null) return null;
        if (v < n.value) n.left = delete(n.left, v);
        else if (v > n.value) n.right = delete(n.right, v);
        else {
            if (n.left == null) return n.right;
            if (n.right == null) return n.left;
            BNode next = minNode(n.right);
            n.value = next.value;
            n.right = delete(n.right, next.value);
        }
        return n;
    }
    static void inorder(BNode n, StringBuilder sb) {
        if (n == null) return;
        inorder(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        inorder(n.right, sb);
    }
    static String line(BNode n) {
        StringBuilder sb = new StringBuilder();
        inorder(n, sb);
        return sb.toString();
    }
    public static void main(String[] args) {
        // delete a leaf, a two-child node, a one-child node, then a missing key
        BNode root = null;
        for (int v : new int[]{5, 2, 8, 1, 3, 7, 9}) root = insert(root, v);
        System.out.println(line(root));
        root = delete(root, 1);
        System.out.println(line(root));
        root = delete(root, 8);
        System.out.println(line(root));
        root = delete(root, 2);
        System.out.println(line(root));
        root = delete(root, 4);
        System.out.println(line(root));
    }
}
```

**Expected output**

```output
1 2 3 5 7 8 9
2 3 5 7 8 9
2 3 5 7 9
3 5 7 9
3 5 7 9
```

> Remember this: a leaf becomes null. One child moves up. With two children, the minimum value on the right is copied, and then that successor is deleted. A missing key does not change the line. The time is `O(h)`.

## Dry run

The inorder of `5, 2, 8, 1` is the sorted line `1 2 5 8`. Search for `8` is true. Search for `3` is false. The minimum prints `1`, then the root `7`. The delete lines are `1 2 3 5 7 8 9`, then `2 3 5 7 8 9`, then `2 3 5 7 9`, then `3 5 7 9` twice. The missing `4` does not change the last line.

## Common mistakes

- Allowing duplicates with no rule. This search treats equal as found. An equal insert needs one chosen side, and this search is not that insert.
- Checking only the parent comparison. A valid tree needs the whole subtree inside the parent's bounds.
- Deleting a two-child node by pointing both children at the parent. The successor has to take the place.
- Calling minimum on an empty tree. The leftmost walk needs a node.

## Summary

- **Order.** On every node, a smaller key is on the left and a key that is not smaller is on the right. The first insert stays the root.
- **Search.** A missing key returns `false` at null, not an exception. `3` stops at the null right of `2` after `5`.
- **Inorder.** Left, node, right gives a sorted line. On the first sample it is `1 2 5 8`.
- **Minimum.** The leftmost node is the smallest. On the second sample it is `1`, and the root stays `7`.
- **Delete.** A leaf becomes null. One child moves up. Two children copy the successor. The missing `4` does not change the line.

The next chapter is the heap. There, the smallest value stays at the root, and left and right do not have to be sorted against each other.

## Practice

1. After inserting `5, 2, 8, 1`, which node is the parent of `8`, and why?

:::answer
**Answer:** `8` is the right child of node `5`. `8 > 5`, and the right of `5` was empty. Insert makes `5` the root. `2 < 5`, so it goes left. `1 < 2`, so it is the left of `2`.

```java Dsa14Q1.java run
public class Dsa14Q1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // 8 is greater than the root 5, so it becomes the right child
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        System.out.println(root.value);
        System.out.println(root.right.value);
    }
}
```

**Expected output**

```output
5
8
```
:::

2. Search for `3` returns false. Which nodes does the walk see, and where does it stop?

:::answer
**Answer:** It is `false`. The walk sees `5` and then `2`, and it stops on the null right of `2`. `3 < 5`, so it goes left. `3 > 2`, so it goes right. `8` and `1` are not on this walk.

```java Dsa14Q2.java run
public class Dsa14Q2 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // 3 goes left of 5, right of 2, then the child is null
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        Node n = root;
        StringBuilder seen = new StringBuilder();
        int target = 3;
        boolean found = false;
        while (n != null) {
            if (seen.length() > 0) seen.append(' ');
            seen.append(n.value);
            if (n.value == target) { found = true; break; }
            n = target < n.value ? n.left : n.right;
        }
        System.out.println(found);
        System.out.println(seen);
    }
}
```

**Expected output**

```output
false
5 2
```
:::

3. Where does search for `5` find true? Does the walk reach `1`?

:::answer
**Answer:** `true` is found at the root `5`. The walk does not reach `1`. The first line `n.value == 5` matches. The left call never runs.

```java Dsa14Q3.java run
public class Dsa14Q3 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // 5 matches the root, so the left child 1 is never visited
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        boolean reachedOne = false;
        Node n = root;
        boolean found = false;
        while (n != null) {
            if (n.value == 1) reachedOne = true;
            if (n.value == 5) { found = true; break; }
            n = 5 < n.value ? n.left : n.right;
        }
        System.out.println(found);
        System.out.println(reachedOne);
    }
}
```

**Expected output**

```output
true
false
```
:::

## Interview Q&A

:::qa
What does the BST order rule say?
---
On every node, a smaller key lives in the left tree. A key that is not smaller lives in the right tree. The same rule is on the root and on every child.
:::

:::qa
Why does search not throw on a missing key?
---
Search reaches null and returns false. A missing key is a normal answer. `3` goes left from `5`, right from `2`, and stops on null. The program never reads `n.value` on that null.
:::

:::qa
Why is inorder sorted on a BST?
---
Inorder writes the left side, then the node, then the right side. The left side is smaller and the right side is larger, so smaller keys are written first. The first line is `1 2 5 8`.
:::

:::qa
Why is the minimum at the leftmost node?
---
A smaller key always went left, so the smallest key is where left ends. `min` moves left until left is null. On the second sample the walk goes from `7` to `3`, then stops on `1`. The root stays `7`.
:::

:::qa
Why does the first insert stay the root?
---
On an empty tree, insert sees null and returns a new node. `main` stores that node as the root. The next insert attaches a child below it and returns the same root object.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) — Medium
2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) — Easy
3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) — Medium
4. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) — Medium
5. [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) — Medium
6. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) — Medium
