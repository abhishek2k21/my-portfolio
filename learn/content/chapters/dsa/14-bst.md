---
title: BST
slug: bst
section: dsa
description: Insert, search, inorder, minimum, aur delete in a binary search tree.
tags: [bst, insert, search]
---

## Why it matters

Pichhle chapter ka tree ek shape tha. 2, 1 se bada hote hue bhi 1 ke left pe latka tha. Walk chal gayi, lekin numbers ki line sorted nahi thi. BST us shape pe ek order rule lagata hai. Chhota key left mein jaata hai. Jo chhota nahi, woh right mein jaata hai. Is wade ke baad search poore tree ko har baar nahi ghumti. Woh ek raasta choose karti hai.

Is chapter mein do chhote trees hain, dono insert se bante hain. Pehla tree keys `5, 2, 8, 1` se banta hai. Inorder `1 2 5 8` hai. Search `8` true deta hai. Search `3` false deta hai. Doosra tree keys `7, 3, 9, 1` se banta hai. Sabse chhota key `1` hai. Root `7` hi rehta hai.

Is chapter mein teen sawal hain. Order rule left aur right ko kaise baantta hai? Insert aur search us rule pe neeche kaise chalte hain, aur missing key pe false kahan se aata hai? Inorder sorted kyun dikhta hai, aur minimum leftmost node pe kyun milta hai?

## Definition

Binary search tree order rakhta hai. Left subtree ki har value node se chhoti hai, aur right subtree ki har value badi hai. Search aur insert usi comparison pe left ya right jaate hain, aur null pe rukte hain. Binary search tree ka inorder sorted order hai. Minimum leftmost node hai. Delete ke teen shape hain: leaf, ek child, ya do children. Do children wale case mein successor copy hota hai aur woh successor delete hota hai.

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

Brute force order ko ignore karke har node scan karta hai, O(n). Better aur optimal search, insert, aur minimum comparisons ke peeche chalte hain, O(h) time. Balanced tree pe h lagbhag log n hota hai. Sorted insert order pe tree ek line ban jaati hai aur h, n ho jaata hai. Optimal delete wahi walk karta hai, phir ek node theek karta hai. Poora tree dubara banana brute repair hai.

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

> Yaad rakho: chhota key left jaata hai. Jo chhota nahi, woh right jaata hai. Rule har node pe hai, sirf root pe nahi. Pehla insert root ban kar rehta hai.

#### 2.2 A missing key

Neeche pehli file hai. Loop `5, 2, 8, 1` insert karta hai. Phir inorder ek line mein. Phir do search.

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

`StringBuilder` ka space rule wahi hai. Pehli key se pehle space nahi. Keys ke beech ek space. Isliye output `1 2 5 8` hai, `1 2 5 8 ` nahi, aur na hi alag lines. Ek walk, ek line.

#### 3.2 Leftmost node

Sabse bada key rightmost node pe hoga, kyunki bada right jaata hai. Is file mein woh method nahi hai. Doosre tree pe woh 9 hota. Aap `while (n.right != null) n = n.right` soch sakte ho. Yahan print sirf minimum aur root ka hai.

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

Inorder shuru mein `1 2 3 5 7 8 9` hai. Delete ke baad bhi inorder sorted rehni chahiye. Wahi check hai ki rule toota nahi.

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

Sample values insert karo aur inorder line padho jo program print karta hai, 1 2 5 8. Yeh line sorted hai, yahi check hai ki order rule tikka raha. 8 ki search greater side pe jaati hai aur use dhoondh leti hai. Program ki doosri search, jo gayab value hai, nahi dhoondhti. Minimum program 1 print karta hai, leftmost value. Delete ke baad bachi inorder line 1 2 3 5 7 8 9 hai. Use delete se pehle ki line se milao taaki dikhe kaun si value gayi.

## Common mistakes

- Bina rule ke duplicates allow karna. Yeh search equal ko found maanta hai. Equal ka insert ek chosen side maangta hai, aur is chapter ki search woh insert nahi hai.
- Sirf parent comparison check karna. Valid tree ke liye poora subtree parent ki bounds ke andar hona chahiye.
- Do children wale node ko aise delete karna ki dono children parent ki taraf point karein. Successor ko jagah leni padti hai.
- Khaali tree pe minimum bulaana. Leftmost walk ko ek node chahiye.

## Summary

- **1. The order rule.** Har node pe wahi rule hota hai, sirf root pe nahi.
- **2. Insert and search.** Insert ek walk hai jo null tak jaati hai, aur null ki jagah naya node bana deti hai.
- **3. Inorder and minimum.** Inorder wahi walk hai jo pichhle chapter mein thi: pehle left, phir node, phir right.
- **4. Delete.** Insert aur search ke baad teesra kaam delete hai.
- chhota key left jaata hai. Jo chhota nahi, woh right jaata hai. Rule har node pe hai, sirf root pe nahi. Pehla insert root ban kar rehta hai.

## Practice

1. `5, 2, 8, 1` insert ke baad 8 kis node ka child hai, aur kyun?

:::answer
**Jawab:** `8` node `5` ka right child hai. `8 > 5`, aur `5` ka right khali tha. Insert `5` root banata hai. `2 < 5`, left. `8 > 5`, right. `1 < 5`, left `2` pe, `1 < 2`, `2` ka left.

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

2. Search 3 false deta hai. Walk kaun se nodes ko dekhti hai, aur kahan rukti hai?

:::answer
**Jawab:** `false`. Walk `5` phir `2` dekhti hai, aur `2` ke right `null` pe rukti hai. `3 < 5`, left `2`. `3 > 2`, right. `2` ka right `null` hai, search `false` return karti hai. `8` aur `1` is walk mein nahi aate.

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

3. Search 5 true kis node pe milta hai? Kya walk 1 tak jaati hai?

:::answer
**Jawab:** `true` root `5` pe milta hai. Walk `1` tak nahi jaati. Pehli line `n.value == 5` match hai. Left call hoti hi nahi. `1` left ke left mein pada rehta hai.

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
Har node pe, usse chhota key left ke tree mein hota hai. Jo key chhoti nahi, woh right ke tree mein hoti hai. Yahi baat root pe bhi lagi hoti hai aur har child pe bhi.
:::

:::qa
Missing key pe search exception kyun nahi deti?
---
Search null tak pahunch kar false return karti hai. Null ka matlab us raaste pe aur node nahi. Key gayab hai, yeh ek normal jawab hai. `BstDemo` mein 3 isi tarah false banata hai: 5 se left, 2 se right, aur wahan null. Program `n.value` us null pe padhta hi nahi.
:::

:::qa
Inorder BST pe sorted kyun hota hai?
---
Inorder pehle left ka poora hissa likhta hai, phir node, phir right. BST mein left ka hissa current se chhota hota hai aur right ka hissa current se bada. Har node pe yahi order hai, isliye chhote keys pehle likhe jaate hain aur bade baad mein.
:::

:::qa
Minimum leftmost node pe kyun milta hai?
---
Chhota key hamesha left gaya. Isliye sabse chhota key us raaste ke ant pe hai jahan aur left possible nahi. `min` wahi karti hai: jab tak left null na ho, left pe jao, phir value return karo. Right child is loop mein aata hi nahi. Doosre sample mein walk 7 se 3, phir 1 pe rukti hai.
:::

:::qa
Pehla insert root kyun bana rehta hai?
---
Khaali tree pe insert null dekhta hai aur naya node return karta hai. `main` use root mein rakh leta hai. Agla insert usi node se walk shuru karta hai aur neeche kahin naya child lagata hai. Method ant mein wahi node return karti hai jis pe call aayi thi, isliye root wahi object rehta hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) — Medium
2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) — Easy
3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) — Medium
4. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) — Medium
5. [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) — Medium
6. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) — Medium
