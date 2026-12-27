---
title: BST
slug: bst
section: dsa
description: BST mein insert, search, inorder, minimum, delete, validate, kth smallest, aur LCA.
tags: [bst, insert, search]
---

## Why it matters

Pichhle tree mein `2`, `1` se bada hote hue bhi left par tha—walk chal gayi, par numbers sorted nahi the.

BST chhote key ko left mein aur bade key ko right mein bhejta hai (duplicates ignore karke), isliye search har step par ek hi raasta chunta hai.

Pehla tree `5, 2, 8, 1` hai jiska inorder `1 2 5 8` hai, aur `8` search karne par `true` jabki `3` par `false` aata hai. Doosra tree `7, 3, 9, 1` hai jahan minimum `1` hai aur root `7` rehta hai.

## Definition

Binary search tree ek order rakhta hai: har node par left subtree ki har value usse chhoti aur right subtree ki har value usse badi hoti hai—yeh rule har node par laagu hota hai.

Search aur insert usi comparison par left ya right jaakar `null` par rukte hain; inorder sorted order deta hai aur minimum leftmost node hota hai.

Delete ke teen cases hain: leaf ki jagah `null` aa jaata hai, ek child hone par woh upar aa jaata hai, aur do children hone par right ka minimum copy karke us successor ko delete kar diya jaata hai.

:::diagram
title: Left chhota, right bada
caption: 8 ke left mein 1, 3, 6 hain, sab 8 se chhote. Right mein 10 aur 14 hain, dono 8 se bade. 6, 3 ke right pe hai aur phir bhi 8 se chhota hai.
node: 8 | 8
node: 3 | 3 | 8
node: 10 | 10 | 8
node: 1 | 1 | 3
node: 6 | 6 | 3
node: 14 | 14 | 10
:::

## Example

Brute matlab order ignore karke har node scan karna (`O(n)`). Better aur optimal search, insert, aur minimum `O(h)` time mein chalte hain: balanced tree par `h` lagbhag `log n` aur sorted insert par `n` hota hai. Optimal delete ek node theek karta hai, jabki poora tree dubara banana brute repair hai.

### 1. Ordering rule

#### 1.1 Smaller goes left

```text
      5
     / \
    2   8
   /
  1
```

`5` pehla insert hai, isliye shuru mein root wahi rehta hai (jab tak delete root ko hata ya badal na de). `2` left jaata hai. `1` uske left jaata hai. 

#### 1.2 Bigger goes right

```text
      7
     / \
    3   9
   /
  1
```

`8 > 5`, aur right khali tha, isliye `8` node `5` ka right child hai. Doosre tree mein `9` right jaata hai aur `1` sabse left.

> Yaad rakho: strictly chhota key left jaata hai aur strictly bada key right jaata hai (duplicates ignore hote hain). Rule har node pe hai, sirf root pe nahi, aur pehla insert tab tak root rehta hai jab tak delete na ho.

### 2. Search and insert

#### 2.1 Following one path

Search `v` ko `n.value` se compare karta hai: barabar ho to `true`, chhota ho to left, bada ho to right.

#### 2.2 A missing key

Search `3` `5` se left `2` pe jaati hai. `3 > 2`, isliye right. `2` ka right `null` hai. Search `false` return karti hai. `8` aur `1` is walk mein nahi aate. Search `5` root pe milta hai. Walk `1` tak nahi jaati.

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

Keys ke beech ek space hone se line `1 2 5 8` banti hai—left chhota aur right bada hone se yeh sorted hai.

#### 3.2 Leftmost node

`min` tab tak left jaata hai jab tak left `null` na ho: doosre sample mein `7 -> 3 -> 1` par rukkar `1` aur root `7` print hota hai (largest key rightmost node `9` hota).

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

Insert `5, 2, 8, 1, 3, 7, 9` ke baad line `1 2 3 5 7 8 9` hai. `1` leaf hai, uski jagah null, line `2 3 5 7 8 9`. `8` ke do children hain. Right ka minimum `9` copy hota hai, phir successor delete hota hai. Line `2 3 5 7 9`. Phir `2` ka ek child `3` upar aata hai. Line `3 5 7 9`. Missing `4` line nahi badalta. Time O(h) hai.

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

> Yaad rakho: leaf ki jagah null. Ek child upar aa jaata hai. Do children pe right ka minimum value copy hoti hai, phir woh successor delete hota hai. Missing key line nahi badalti. Time `O(h)`.

### 5. Validate, Kth Smallest, and LCA

#### 5.1 Bounds, inorder rank, and split point

- **Validate BST:** Har node apne ancestors se ek `(min, max)` limit inherit karta hai—sirf `left < node < right` check karna kaafi nahi kyunki left subtree ke andar koi node root se bada ho sakta hai.
- **Kth smallest:** Kyunki inorder keys ko sorted order mein visit karta hai, `k`-th visit kiya gaya node hi `k`-th smallest hota hai.
- **LCA:** Root se neeche chalo—agar `p` aur `q` dono chhote hain to left jao, dono bade hain to right jao; jahan dono alag disha mein jaayein (ya `n` se match karein), wahi Lowest Common Ancestor hai. Yeh split-point walk maan kar chalti hai ki `p` aur `q` dono BST mein maujood hain; agar ek ya dono keys absent hon to yeh galat ancestor (ya `null`) de sakti hai, isliye zaroorat ho to pehle membership check karo.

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

`5, 2, 8, 1` par `1 2 5 8`, search `8` par `true`, aur `3` par `false` aata hai. Minimum `1` aur `7` print karta hai. Delete `1 2 3 5 7 8 9`, `2 3 5 7 8 9`, `2 3 5 7 9`, aur do baar `3 5 7 9` print karta hai. `BstExtras` `{5, 2, 8, 1, 3}` banakar `isValid` se `true`, `kthSmallest` se `3`rd (`3`) aur `1`st (`1`) smallest, aur `lca(root, 1, 3) = 2` nikalta hai (yeh maankar ki dono keys BST mein hain).

## Common mistakes

- Bina rule ke duplicates allow karna (yeh BST duplicates ignore karta hai).
- Sirf parent check karna, jabki valid BST ke liye `(min, max)` bounds neeche bhejna zaroori hai.
- Do children wale node par right subtree se inorder successor copy kiye bina delete karna.
- `p` aur `q` dono BST mein hain ya nahi check kiye bina `lca` chalana (ek ya dono absent hon to split-point walk galat node ya `null` de sakti hai).
- Khali (`null`) tree par minimum call karna.

## Summary

- **Order.** Har node pe chhota key left mein aur bada key right mein jaata hai (duplicates ignore). Pehla insert delete hone tak root rehta hai.
- **Search.** Missing key `null` par `false` deta hai, exception nahi—`3` pehle `5` aur phir `2` ke `null` right par rukta hai.
- **Inorder aur Kth.** Left, node, right sorted line (`1 2 5 8`) deta hai, isliye `k`-th visit node `k`-th smallest hai.
- **Validate aur LCA.** Validate `(min, max)` bounds neeche bhejta hai; LCA `p` aur `q` ke split point par rukta hai (yeh maankar ki dono keys BST mein hain).
- **Delete.** Leaf null hota hai. Ek child upar aata hai. Do children pe successor copy hota hai. Missing `4` line nahi badalta.

Agla chapter heap hai. Wahan sabse chhota root pe rehta hai, left-right sorted hone ki zaroorat nahi.

## Practice

1. Naye BST `{6, 2, 8, 0, 4}` mein `0` aur `4` ka LCA kya hai?

:::answer
**Jawab:** LCA `2` hai. `0` aur `4` dono `6` se chhote hain isliye walk left mein `2` par jaati hai, jahan `0 < 2 < 4` unhe alag kar deta hai.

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

2. Naye BST `{7, 3, 9, 1}` mein search `4` `false` deta hai. Walk kaun se nodes ko dekhti hai, aur kahan rukti hai?

:::answer
**Jawab:** `false`. Walk `7` phir `3` dekhti hai, aur `3` ke right `null` pe rukti hai (`4 < 7` left, `4 > 3` right). `9` aur `1` is walk mein nahi aate.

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

3. `{5, 2, 8, 1}` mein `2`nd smallest key kaun si hai?

:::answer
**Jawab:** `2`, kyunki inorder `1, 2, 5, 8` visit karta hai aur doosra node `2` hai.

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
BST ka order rule kya kehta hai?
---
Har node pe, usse strictly chhota key left subtree mein hota hai aur strictly bada key right subtree mein hota hai (duplicates ignore kiye jaate hain). Yahi baat root pe bhi lagi hoti hai aur har descendant pe bhi.
:::

:::qa
Missing key pe search exception kyun nahi deti?
---
Search comparisons follow karke `null` par rukti hai aur bina `n.value` padhe `false` return karti hai—missing key ek normal jawab hai, error nahi.
:::

:::qa
Inorder BST pe sorted kyun hota hai?
---
Inorder har node par pehle chhota `left`, phir `node`, phir bada `right` likhta hai, jisse `1 2 5 8` milta hai.
:::

:::qa
Minimum leftmost node pe kyun milta hai?
---
Chhota key hamesha left jaata hai, isliye `n.left == null` tak left chalne par sabse chhota key (`1`) milta hai.
:::

:::qa
Kya pehla insert hamesha root bana rehta hai?
---
Khali tree par pehla insert root banta hai aur aage ke inserts uske neeche lagte hain. Lekin agar baad mein root node ko delete kar diya jaaye (jaise inorder successor se replace karke), to root badal jaata hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) — Medium
2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) — Easy
3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) — Medium
4. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) — Medium
5. [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) — Medium
6. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) — Medium
