---
title: BST
slug: bst
section: dsa
description: Insert, search, inorder, minimum, aur delete in a binary search tree.
tags: [bst, insert, search]
---

## Why it matters

Pichhle tree mein `2`, `1` se bada hote hue bhi left pe tha. Walk chal gayi, numbers sorted nahi the.

BST chhota key left mein bhejta hai. Jo chhota nahi, woh right mein jaata hai. Search ek raasta choose karti hai.

Pehla tree `5, 2, 8, 1` hai. Inorder `1 2 5 8` hai. Search `8` true hai. Search `3` false hai. Doosra tree `7, 3, 9, 1` hai. Minimum `1` hai. Root `7` rehta hai.

## Definition

Binary search tree order rakhta hai. Left subtree ki har value node se chhoti hoti hai. Right subtree ki har value badi hoti hai. Rule sirf root pe nahi, har node pe hota hai.

Search aur insert usi comparison pe left ya right jaate hain. Null pe rukte hain. Inorder sorted order hai. Minimum leftmost node hai.

Delete ke teen shape hain. Leaf ki jagah null aa jaata hai. Ek child upar aa jaata hai. Do children pe right ka minimum copy hota hai, phir woh successor delete hota hai.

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

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Order ko ignore karke har node scan karna brute hai. Time O(n) hai. Better aur optimal search, insert, aur minimum comparisons ke peeche chalte hain. Time O(h) hai. Balanced tree pe `h` lagbhag log n hota hai. Sorted insert order pe tree ek line ban jaati hai, aur `h` n ho jaata hai. Optimal delete wahi walk karta hai, phir ek node theek karta hai. Poora tree dubara banana brute repair hai.

#### 1.1 Smaller goes left

```text
      5
     / \
    2   8
   /
  1
```

`5` pehla insert hai, isliye root wahi rehta hai. `2` left jaata hai. `1` uske left jaata hai. 

#### 1.2 Bigger goes right

```text
      7
     / \
    3   9
   /
  1
```

`8 > 5`, aur right khali tha, isliye `8` node `5` ka right child hai. Doosre tree mein `9` right jaata hai aur `1` sabse left.

> Yaad rakho: chhota key left jaata hai. Jo chhota nahi, woh right jaata hai. Rule har node pe hai, sirf root pe nahi. Pehla insert root ban kar rehta hai.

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

Pehli key se pehle space nahi hota. Keys ke beech ek space hota hai. Line `1 2 5 8` hai. Left chhota hai aur right bada hai, isliye line sorted hai.

#### 3.2 Leftmost node

Chhota key hamesha left gaya. `min` left pe jaati hai jab tak left null na ho. Doosre sample mein walk `7` se `3`, phir `1`. Print `1`, phir root `7`. Sabse bada key rightmost hota. Is file mein woh method nahi hai. Doosre tree pe woh `9` hota.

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

> Yaad rakho: leaf ki jagah null. Ek child upar aa jaata hai. Do children pe right ka minimum value copy hoti hai, phir woh successor delete hota hai. Missing key line nahi badalti. Time `O(h)`.

## Dry run

`5, 2, 8, 1` ka inorder `1 2 5 8` sorted hai. Search `8` true hai. Search `3` false hai. Minimum `1` print karta hai, phir root `7`. Delete ki lines `1 2 3 5 7 8 9`, phir `2 3 5 7 8 9`, phir `2 3 5 7 9`, phir `3 5 7 9` do baar hain. Missing `4` aakhri line nahi badalta.

## Common mistakes

- Bina rule ke duplicates allow karna. Yeh search equal ko found maanta hai. Equal ka insert ek chosen side maangta hai, aur is chapter ki search woh insert nahi hai.
- Sirf parent comparison check karna. Valid tree ke liye poora subtree parent ki bounds ke andar hona chahiye.
- Do children wale node ko aise delete karna ki dono children parent ki taraf point karein. Successor ko jagah leni padti hai.
- Khali tree pe minimum bulana. Leftmost walk ko ek node chahiye.

## Summary

- **Order.** Har node pe chhota left mein hai aur jo chhota nahi woh right mein hai. Pehla insert root ban kar rehta hai.
- **Search.** Missing key null pe `false` deti hai, exception nahi. `3` `5` phir `2` ke null right pe rukta hai.
- **Inorder.** Left, node, right sorted line deta hai. Pehle sample pe `1 2 5 8`.
- **Minimum.** Leftmost node sabse chhota hai. Doosre sample pe `1`, aur root `7` rehta hai.
- **Delete.** Leaf null hota hai. Ek child upar aata hai. Do children pe successor copy hota hai. Missing `4` line nahi badalta.

Agla chapter heap hai. Wahan sabse chhota root pe rehta hai, left-right sorted hone ki zaroorat nahi.

## Practice

1. `5, 2, 8, 1` insert ke baad `8` kis node ka child hai, aur kyun?

:::answer
**Jawab:** `8` node `5` ka right child hai. `8 > 5`, aur `5` ka right khali tha. Insert `5` root banata hai. `2 < 5`, left. `1 < 2`, `2` ka left.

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

2. Search `3` false deta hai. Walk kaun se nodes ko dekhti hai, aur kahan rukti hai?

:::answer
**Jawab:** `false`. Walk `5` phir `2` dekhti hai, aur `2` ke right `null` pe rukti hai. `3 < 5`, left. `3 > 2`, right. `8` aur `1` is walk mein nahi aate.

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

3. Search `5` true kis node pe milta hai? Kya walk `1` tak jaati hai?

:::answer
**Jawab:** `true` root `5` pe milta hai. Walk `1` tak nahi jaati. Pehli line `n.value == 5` match hai. Left call hoti hi nahi.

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
BST ka order rule kya kehta hai?
---
Har node pe, usse chhota key left ke tree mein hota hai. Jo key chhoti nahi, woh right ke tree mein hoti hai. Yahi baat root pe bhi lagi hoti hai aur har child pe bhi. Pehla insert us khali tree ka root ban kar rehta hai.
:::

:::qa
Missing key pe search exception kyun nahi deti?
---
Search null tak pahunch kar false return karti hai. Key gayab hai, yeh normal jawab hai. `3` `5` se left, `2` se right, aur wahan null pe rukta hai. Program us null pe `n.value` nahi padhta.
:::

:::qa
Inorder BST pe sorted kyun hota hai?
---
Inorder pehle left ka poora hissa likhta hai, phir node, phir right. BST mein left ka hissa current se chhota hota hai aur right ka hissa current se bada. Har node pe yahi order hai, isliye chhote keys pehle likhe jaate hain. Pehli line `1 2 5 8` hai.
:::

:::qa
Minimum leftmost node pe kyun milta hai?
---
Chhota key hamesha left gaya. Isliye sabse chhota key us raaste ke ant pe hai jahan aur left possible nahi. `min` jab tak left null na ho, left pe jaati hai, phir value return karti hai. Doosre sample mein walk `7` se `3`, phir `1` pe rukti hai. Root `7` rehta hai.
:::

:::qa
Pehla insert root kyun bana rehta hai?
---
Khali tree pe insert null dekhta hai aur naya node return karta hai. `main` use root mein rakh leta hai. Agla insert usi node se walk shuru karta hai aur neeche kahin naya child lagata hai. Method wahi node return karti hai jis pe call aayi thi, isliye root wahi object rehta hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) — Medium
2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) — Easy
3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) — Medium
4. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) — Medium
5. [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) — Medium
6. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) — Medium
