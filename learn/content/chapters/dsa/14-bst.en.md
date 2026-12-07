---
title: BST
slug: bst
section: dsa
description: Insert, search, inorder, the minimum, and delete in a binary search tree.
tags: [bst, insert, search]
---

## Why it matters

The tree in the previous chapter was only a shape. 2 was larger than 1, and it still hung on the left of 1. The walk ran, but the line of numbers was not sorted. A binary search tree puts an order rule on that shape. A smaller key goes left. A key that is not smaller goes right. After that promise, search does not walk the whole tree every time. It chooses one path.

This chapter has two small trees, and both are built by insert. The first tree is built from the keys `5, 2, 8, 1`. Inorder is `1 2 5 8`. Search for `8` returns true. Search for `3` returns false. The second tree is built from the keys `7, 3, 9, 1`. The smallest key is `1`. The root stays `7`.

This chapter asks three questions. How does the order rule split left and right? How do insert and search walk down on that rule, and where does false come from on a missing key? Why does inorder look sorted, and why is the minimum found at the leftmost node?

## Definition

A binary search tree keeps an order. Every value in the left subtree is smaller than the node, and every value in the right subtree is larger. Search and insert follow that comparison, left or right, and stop at null. Inorder of a binary search tree is the sorted order. The minimum is the leftmost node. Delete has three shapes: a leaf, one child, or two children, and the two-child case copies the successor in and deletes that successor.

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

Brute force ignores the order and scans every node, O(n). The better and optimal search, insert, and minimum follow the comparisons, O(h) time. On a balanced tree h is about log n. On a sorted insert order the tree becomes a line and h is n. The optimal delete still does that walk, then fixes one node. Rebuilding the whole tree is the brute repair.

#### 1.1 Smaller goes left

```text
      5
     / \
    2   8
   /
  1
```

#### 1.2 Bigger goes right

```text
      7
     / \
    3   9
   /
  1
```

> Remember: a smaller key goes left. A key that is not smaller goes right. The rule is on every node, not only on the root. The first insert becomes the root and stays the root.

#### 2.2 A missing key

The first file is below. The loop inserts `5, 2, 8, 1`. Then inorder is one line. Then two searches.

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

Zerodha reads prices with this walk and show them from small to large. The sorted line comes from the placement rule, not from a separate sort call. That is a public idea, not a private Zerodha number.

#### 3.2 Leftmost node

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

The inorder line starts as `1 2 3 5 7 8 9`. After every delete the inorder line should still be sorted. That is the check that the rule did not break.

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

> Keep this: a leaf's place becomes null. One child moves up. With two children, copy the minimum value from the right, then delete that successor. A missing key does not change the line. The time is `O(h)`.

## Dry run

Insert the sample values and read the inorder line the program prints, 1 2 5 8. That line is sorted, which is the check that the order rule held. Search for 8 follows the greater side and finds it. Search for a missing value, the program's second search, does not. The minimum program prints 1, the leftmost value. Delete then prints the inorder that remains, 1 2 3 5 7 8 9, after the removed value is gone. Compare that line with the line before the delete so you can see which value left.

## Common mistakes

- Allowing duplicates without a rule. This search treats equal as found. An insert of an equal needs a chosen side, and this chapter's search is not that insert.
- Checking only the parent comparison. A valid tree needs the whole subtree inside the parent's bounds.
- Deleting a two-child node by pointing both children at the parent. The successor has to take the place.
- Calling the minimum on an empty tree. The leftmost walk needs a node.

## Summary

- **1. The order rule.** The same rule holds at every node, not only at the root.
- **2. Insert and search.** Insert is a walk that goes until null, and it builds a new node in place of that null.
- **3. Inorder and minimum.** Inorder is the same walk as in the previous chapter: left first, then the node, then right.
- **4. Delete.** After insert and search, the third job is delete.
- a smaller key goes left. A key that is not smaller goes right. The rule is on every node, not only on the root. The first insert becomes the root and stays the root.

## Practice

1. After inserting `5, 2, 8, 1`, which node's child is 8, and why?

:::answer
**Answer:** `8` is the right child of node `5`. `8 > 5`, and the right of `5` was empty. Inserting `5` creates the root. `2 < 5`, so it goes left. `8 > 5`, so it goes right.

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

2. Search for 3 returns false. Which nodes does the walk look at, and where does it stop?

:::answer
**Answer:** `false`. The walk looks at `5`, then `2`, and stops on the `null` right of `2`. `3 < 5`, so go left to `2`. `3 > 2`, so go right. The right of `2` is `null`, and search returns `false`.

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

3. Search for 5 returns true at which node? Does the walk reach 1?

:::answer
**Answer:** `true` is found at the root `5`. The walk does not reach `1`. The first comparison `n.value == 5` matches. The left call never happens. `1` stays sitting at the left of the left child.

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
What does the order rule of a binary search tree say?
---
At every node, a key smaller than it lives in the left tree. A key that is not smaller lives in the right tree. The same fact is true at the root and at every child.
:::

:::qa
Why does search not throw an exception for a missing key?
---
Search reaches null and returns false. Null means there is no further node on that path. The key is absent, and that is a normal answer. In `BstDemo`, 3 becomes false this way: left from 5, right from 2, and null there. The program never reads `n.value` on that null.
:::

:::qa
Why is inorder sorted on a binary search tree?
---
Inorder writes the whole left part first, then the node, then the right. In a binary search tree the left part is smaller than the current node and the right part is larger than the current node. That order holds at every node, so smaller keys are written first and larger keys are written later.
:::

:::qa
Why is the minimum found at the leftmost node?
---
A smaller key always went left. So the smallest key is at the end of the path where no further left is possible. `min` does exactly that: while the left is not null, go left, then return the value. The right child never enters this loop.
:::

:::qa
Why does the first insert remain the root?
---
On an empty tree, insert sees null and returns a new node. `main` stores it in the root. The next insert starts the walk at that same node and attaches a new child somewhere below. At the end the method returns the same node the call arrived on, so the root stays that object.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) — Medium
2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) — Easy
3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) — Medium
4. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) — Medium
5. [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) — Medium
6. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) — Medium
