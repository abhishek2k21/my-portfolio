---
title: BST
slug: bst
section: dsa
description: Insert, search, inorder, minimum, delete, validate, kth smallest, and LCA in a BST.
tags: [bst, insert, search]
---

## Why it matters

In the last tree, `2` was larger than `1` yet still sat on the left—the walk ran, but the numbers were not sorted.

A BST sends smaller keys left and larger keys right (ignoring duplicates), so search chooses a single path at each step.

The first tree is `5, 2, 8, 1`, whose inorder is `1 2 5 8`: searching for `8` returns `true` and searching for `3` returns `false`. The second tree is `7, 3, 9, 1`, where the minimum is `1` and the root stays `7`.

## Definition

A binary search tree maintains an ordering rule on every node: every value in the left subtree is smaller than the node, and every value in the right subtree is larger.

Search and insert follow that comparison down one path until hitting `null`; inorder traversal produces a sorted line, and the minimum is always the leftmost node.

Deletion has three cases: a leaf becomes `null`, a node with one child is replaced by its child, and a node with two children copies the minimum from its right subtree and then deletes that successor.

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

Brute means scanning every node in `O(n)` while ignoring BST order. Better and optimal search, insert, and minimum follow comparisons in `O(h)` time—about `log n` on a balanced tree, or `n` on sorted inserts. Optimal delete fixes one node, whereas rebuilding the whole tree is brute repair.

### 1. Ordering rule

#### 1.1 Smaller goes left

```text
      5
     / \
    2   8
   /
  1
```

`5` is the first insert, so it starts as the root (until a later delete removes or replaces it). `2` goes left. `1` goes to the left of `2`.

#### 1.2 Bigger goes right

```text
      7
     / \
    3   9
   /
  1
```

`8 > 5`, and the right was empty, so `8` is the right child of node `5`. In the second tree, `9` goes right and `1` goes furthest left.

> Remember this: a strictly smaller key goes left and a strictly larger key goes right (duplicates are ignored). The rule applies at every node, not only the root, and the first insert stays the root until deleted.

### 2. Search and insert

#### 2.1 Following one path

Search compares `v` with `n.value`: if equal, return `true`; if smaller, go left; if larger, go right.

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
        else if (v > n.value) n.right = insert(n.right, v);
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

### 3. Inorder and minimum

#### 3.1 Inorder is sorted

With one space between keys, the output is `1 2 5 8`—sorted because left is smaller and right is larger.

#### 3.2 Leftmost node

`min` walks left until `left` is `null`: on the second sample it walks `7 -> 3 -> 1`, printing `1` and root `7` (the largest key would be the rightmost node, `9`).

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
        else if (v > n.value) n.right = insert(n.right, v);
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

#### 4.1 Three delete cases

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
        else if (v > n.value) n.right = insert(n.right, v);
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

### 5. Validate, Kth Smallest, and LCA

#### 5.1 Bounds, inorder rank, and split point

- **Validate BST:** Each node inherits a `(min, max)` ceiling from its ancestors—checking only `left < node < right` is not enough because a node deep in the left subtree could still exceed the root.
- **Kth smallest:** Since inorder visits keys in sorted order, the `k`-th visited node is the `k`-th smallest.
- **LCA:** Walk from the root—if both `p` and `q` are smaller, go left; if both are larger, go right; the split point where they diverge (or match `n`) is the Lowest Common Ancestor. Note that this split-point walk assumes both `p` and `q` exist in the BST; if one or both keys are absent, it can return a misleading ancestor (or `null`), so verify both keys exist first if absence is possible.

```java BstExtras.java run
class ENode {
    int value;
    ENode left, right;
    ENode(int value) { this.value = value; }
}
public class BstExtras {
    static ENode insert(ENode n, int v) {
        if (n == null) return new ENode(v);
        if (v < n.value) n.left = insert(n.left, v);
        else if (v > n.value) n.right = insert(n.right, v);
        return n;
    }
    static boolean isValid(ENode n, long min, long max) {
        if (n == null) return true;
        if (n.value <= min || n.value >= max) return false;
        return isValid(n.left, min, n.value) && isValid(n.right, n.value, max);
    }
    static void kth(ENode n, int k, int[] state) {
        if (n == null || state[0] >= k) return;
        kth(n.left, k, state);
        if (state[0] >= k) return;
        if (++state[0] == k) { state[1] = n.value; return; }
        kth(n.right, k, state);
    }
    static int kthSmallest(ENode root, int k) {
        int[] state = {0, -1}; // {count, answer} per call so repeated calls are safe
        kth(root, k, state);
        return state[1];
    }
    static ENode lca(ENode n, int p, int q) {
        while (n != null) {
            if (p < n.value && q < n.value) n = n.left;
            else if (p > n.value && q > n.value) n = n.right;
            else return n;
        }
        return null;
    }
    public static void main(String[] args) {
        // tree: 5, 2, 8, 1, 3
        ENode root = null;
        for (int v : new int[]{5, 2, 8, 1, 3}) root = insert(root, v);
        System.out.println(isValid(root, Long.MIN_VALUE, Long.MAX_VALUE));
        System.out.println(kthSmallest(root, 3));
        System.out.println(kthSmallest(root, 1));
        System.out.println(lca(root, 1, 3).value);
    }
}
```

**Expected output**

```output
true
3
1
2
```

## Dry run

`5, 2, 8, 1` prints `1 2 5 8`, search `8` is `true`, and `3` is `false`. Minimum prints `1` then `7`. Delete prints `1 2 3 5 7 8 9`, `2 3 5 7 8 9`, `2 3 5 7 9`, and `3 5 7 9` twice. `BstExtras` builds `{5, 2, 8, 1, 3}`, confirms `isValid` is `true`, finds the `3`rd (`3`) and `1`st (`1`) smallest keys via `kthSmallest`, and finds `lca(root, 1, 3) = 2` (assuming both keys exist in the BST).

## Common mistakes

- Allowing duplicates with no rule (this BST ignores duplicates and treats equal as found).
- Checking only the parent comparison instead of passing `(min, max)` bounds down the subtree.
- Deleting a two-child node without copying its inorder successor from the right subtree.
- Calling `lca` without checking that `p` and `q` are both in the BST (if one or both are absent, the split-point walk can return a wrong node or `null`).
- Calling minimum on an empty (`null`) tree.

## Summary

- **Order.** On every node, smaller keys go left and larger keys go right (duplicates ignored). The first insert starts as the root until deleted.
- **Search.** A missing key returns `false` at null, not an exception. `3` stops at the null right of `2` after `5`.
- **Inorder and Kth.** Left, node, right gives a sorted line (`1 2 5 8`), so the `k`-th visited node is the `k`-th smallest.
- **Validate and LCA.** Validate passes `(min, max)` bounds down; LCA stops at the split point between `p` and `q` (assuming both keys are present in the BST).
- **Delete.** A leaf becomes null. One child moves up. Two children copy the successor. The missing `4` does not change the line.

The next chapter is the heap. There, the smallest value stays at the root, and left and right do not have to be sorted against each other.

## Practice

1. On a new BST built from `{6, 2, 8, 0, 4}`, what is the LCA of `0` and `4`?

:::answer
**Answer:** The LCA is `2`. Both `0` and `4` are smaller than `6` so the walk moves left to `2`, where `0 < 2 < 4` splits them.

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
        else if (v > n.value) n.right = insert(n.right, v);
        return n;
    }
    static Node lca(Node n, int p, int q) {
        while (n != null) {
            if (p < n.value && q < n.value) n = n.left;
            else if (p > n.value && q > n.value) n = n.right;
            else return n;
        }
        return null;
    }
    public static void main(String[] args) {
        // 0 and 4 both go left of 6, then split at 2
        Node root = null;
        for (int v : new int[]{6, 2, 8, 0, 4}) root = insert(root, v);
        System.out.println(lca(root, 0, 4).value);
    }
}
```

**Expected output**

```output
2
```
:::

2. On a new BST `{7, 3, 9, 1}`, search for `4` returns `false`. Which nodes does the walk see, and where does it stop?

:::answer
**Answer:** It is `false`. The walk sees `7` and then `3`, and stops on the `null` right child of `3` (`4 < 7` goes left; `4 > 3` goes right). `9` and `1` are not visited.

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
        else if (v > n.value) n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // 4 goes left of 7, right of 3, then the child is null
        Node root = null;
        for (int v : new int[]{7, 3, 9, 1}) root = insert(root, v);
        Node n = root;
        StringBuilder seen = new StringBuilder();
        int target = 4;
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
7 3
```
:::

3. On `{5, 2, 8, 1}`, what is the `2`nd smallest key?

:::answer
**Answer:** `2`, because inorder visits `1, 2, 5, 8` and the second visited node is `2`.

```java Dsa14Q3.java run
public class Dsa14Q3 {
    static class Node { int v; Node left, right; Node(int v) { this.v = v; } }
    static void kth(Node n, int k, int[] state) {
        if (n == null || state[0] >= k) return;
        kth(n.left, k, state);
        if (state[0] >= k) return;
        if (++state[0] == k) { state[1] = n.v; return; }
        kth(n.right, k, state);
    }
    public static void main(String[] args) {
        // 2nd smallest key in {5, 2, 8, 1} is 2
        Node r = new Node(5); r.left = new Node(2); r.right = new Node(8); r.left.left = new Node(1);
        int[] state = {0, -1};
        kth(r, 2, state);
        System.out.println(state[1]);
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
What does the BST order rule say?
---
On every node, a strictly smaller key lives in the left subtree and a strictly larger key lives in the right subtree (duplicates are ignored). The same rule applies to the root and every descendant.
:::

:::qa
Why does search not throw on a missing key?
---
Search follows comparisons until it reaches `null` and returns `false` without ever reading `n.value` on `null`—a missing key is a normal answer, not an error.
:::

:::qa
Why is inorder sorted on a BST?
---
Inorder visits `left` (smaller), `node`, then `right` (larger) at every node, producing `1 2 5 8`.
:::

:::qa
Why is the minimum at the leftmost node?
---
Smaller keys always go left, so walking `n = n.left` until `n.left == null` lands on the smallest key (`1`).
:::

:::qa
Does the first insert always stay the root?
---
It starts as the root when the tree is empty, and subsequent inserts attach below it. However, if you later delete the root node (for example, replacing it with its inorder successor), the root value or node changes.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) — Medium
2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) — Easy
3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) — Medium
4. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) — Medium
5. [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) — Medium
6. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) — Medium
