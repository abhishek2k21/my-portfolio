---
title: Trees
slug: trees
section: dsa
description: Preorder, inorder, and level order on one small binary tree.
tags: [tree, traversal, bfs]
---

## Why it matters

Array ek line hai. Queue bhi ek line hai. Tree ka shape alag hota hai. Ek node upar hota hai. Uske neeche children hote hain. Har child khud ek chhota tree ho sakta hai.

Is chapter ka tree chhota hai, taaki aap chaar nodes ko trace kar sako. Root ki value `1` hai. `1` ka left `2` hai aur right `3` hai. `2` ka left `4` hai. `2` ka right khali hai. `3` ke neeche koi child nahi. `4` ke neeche bhi koi child nahi. Chaar nodes hain. Teen links hain. Koi cycle nahi hai.

Teen sawal yeh hain. Root aur child ka matlab kya hai, aur null khali seat kyun hai? Preorder aur inorder ka print order alag kyun hai? Level order queue se ek level ko left se right kaise padhta hai?

## Definition

Binary tree ke node ke paas value, left child, aur right child hota hai. Koi bhi child `null` ho sakta hai. `null` ka matlab koi node nahi. Zero ek number ho sakta hai. Dono ek cheez nahi hain.

Inorder pehle left jaata hai, phir node, phir right. Preorder pehle node jaata hai. Postorder ant mein node jaata hai. Level order ek depth ek baar mein jaata hai, queue se.

:::diagram
title: Root, phir left, phir right
caption: Preorder pehle 1 jaata hai, phir poora left side 2, 4, 5, phir right child 3. 4 aur 5 dono 2 ke bacche hain.
node: 1 | 1
node: 2 | 2 | 1
node: 3 | 3 | 1
node: 4 | 4 | 2
node: 5 | 5 | 2
:::

## Example

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Parent dhoondhne ka brute har node ke liye har node scan karta hai. Better aur optimal walks teen depth-first orders aur level order hain. Har walk har node ko ek baar milti hai. Time O(n) hai. Depth-first recursion O(h) stack space leti hai. `h` height hai. Level order queue use karta hai. Wide level pe space O(n) ho sakta hai. Extra parent map alag kharcha hai.

#### 1.1 Root and children

```text
      1
     / \
    2   3
   /
  4
```

#### 1.2 Null means no child

`2` ka right `null` hai. Wahan koi child nahi. Walk `null` pe turant return karti hai. Woh `null` ko print nahi karti. Output mein sirf `1`, `2`, `3`, aur `4` aate hain.

> Yaad rakho: null ka matlab koi child nahi. Zero ek number ho sakta hai. Null ek khali reference hai. Walk null pe return karti hai, null ko print nahi karti.

Aage BST, heap, aur graph mein bhi "yahan koi node nahi" ka signal aayega. Signal kabhi null hoga, kabhi `-1`. Is chapter mein signal null hai.

#### 2.1 Preorder

Preorder pehle current node likhta hai. Phir poora left. Phir poora right. Is tree pe line `1 2 4 3` hai. `4`, `3` se pehle aata hai kyunki left side pehle khatam hoti hai.

#### 2.2 Inorder

Inorder pehle poora left likhta hai. Phir current node. Phir poora right. `in` pehle `in(n.left, sb)` call karti hai. Value uske baad append hoti hai. Phir right. Null check pehli line hai. Bina uske left ke ant pe program gir jaayega. Is tree pe line `4 2 1 3` hai.

Postorder pehle left, phir right, phir node likhta hai. Is file mein woh method nahi hai. Is tree pe woh line `4 2 3 1` hoti. Yahan hum preorder aur inorder pe rukte hain, kyunki wahi do methods code mein hain.

`main` do alag builders banata hai. `pre` aur `in` ek dusre ka builder nahi chhedte. Pehle `pre` chalta hai, phir `in`.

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

Pehli line preorder hai. Doosri line inorder hai. `javac TreeWalks.java` ke baad `java TreeWalks` chalao. Class ka naam likho. Run ke time `.java` mat likho. Agar doosri line pehle aa jaye, to `main` mein call ka order dekho.

#### 3.1 A queue

`ArrayDeque` aur `Deque` `java.util` mein hain. `StringBuilder` bina import ke milta hai. `Deque` type hai. `ArrayDeque` us type ka ek implementation hai. Queue `add` aur `removeFirst` se chalti hai. Chaar nodes ke liye andar ka array grow matter nahi karta.

#### 3.2 Left then right

Shuru mein queue mein `1` hai. `1` nikalta hai aur `2`, phir `3` peeche lagte hain. `2` nikalta hai aur `4` peeche lagta hai. `3` ke children `null` hain, isliye kuch naya nahi lagta. `4` ant mein nikalta hai. Line `1 2 3 4` hai.

Pehli value bina space ke likhi jaati hai. Baaki values se pehle ek space aata hai. Output ki ek hi line hai. Null child `addLast` nahi hota.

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

Lesson tree `1` hai, left `2`, right `3`, aur `2` ka left `4`. Preorder `1 2 4 3` print karta hai. Pehle node, phir poora left, phir right. Inorder `4 2 1 3` print karta hai. Pehle left khatam hota hai, phir node.

Level order `1 2 3 4` print karta hai. `1` ke dono children `3` se pehle aate hain, kyunki woh queue mein pehle lage. Null child print nahi hota aur zero nahi hai. Khali tree kuch print nahi karta. Null pe method nahi bulana chahiye.

## Common mistakes

- Null check ke bina left ya right pe call. Gayab child `null` hai, aur call crash karti hai.
- Level order ke liye stack. Level order ko queue chahiye, taaki left sibling pehle bahar aaye.
- Null child ko node ginna. `n` asli nodes ki sankhya hai.
- Yeh maan lena ki inorder hamesha sorted hai. Yeh BST pe sach hai. Har binary tree pe nahi.

## Summary

- **Binary tree.** Har node ke paas value, left, aur right hota hai. Koi bhi child `null` ho sakta hai.
- **Preorder.** Pehle node, phir left, phir right. Is tree pe line `1 2 4 3` hai.
- **Inorder.** Pehle left, phir node, phir right. Is tree pe line `4 2 1 3` hai. Yeh sorted nahi hai.
- **Level order.** Queue left se right, paas se door chalti hai. Line `1 2 3 4` hai.
- **Null.** Null koi node nahi hai. Zero ek asli value ho sakti hai. Walk null pe return karti hai.

Agla chapter BST hai. Wahan chhota key left mein jaata hai.

## Practice

1. Is tree ka root kaun hai, aur `4` ka parent kaun hai?

:::answer
**Jawab:** root `1` hai. `4` ka parent `2` hai. `1` ka left `2` hai aur right `3`. `2` ka left `4` hai. `4` ke upar seedha `2` hai. Root ka parent nahi hai.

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

2. `2` ka right child null hai. Null aur value `0` mein farak kya hai?

:::answer
**Jawab:** `2` ka right `null` hai. Wahan koi node nahi. Value `0` ek asli node hai. Reference khali nahi hota. Walk `null` pe return karti hai. Dono ko ek mat samjho.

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

3. Preorder `1 2 4 3` kyun hai? `4`, `3` se pehle kyun aata hai?

:::answer
**Jawab:** preorder `1 2 4 3` hai. `4`, `3` se pehle aata hai kyunki poori left side pehle khatam hoti hai. Pehle node `1`. Phir left `2`. Phir `2` ka left `4`. `4` ke children `null` hain. Tab right `3` shuru hota hai.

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
Binary tree aur ek simple linked list mein farak kya hai?
---
Linked list mein har node ke aage ek hi agla node hota hai. Tree mein har node ke paas do seats hain, left aur right. Dono seats khali ho sakti hain. Is chapter mein `1` ki dono seats bhari hain. `2` ki sirf left seat bhari hai, aur usme `4` hai.
:::

:::qa
Preorder aur inorder ka print order alag kyun hota hai?
---
Dono methods same tree pe chalti hain aur same null check rakhti hain. Farak sirf value likhne ki jagah ka hai. `pre` value pehle likhti hai, phir left, phir right. `in` pehle left ko poora chalaati hai, phir value, phir right. Isliye `1` preorder ki shuruaat hai aur inorder ke beech mein aata hai.
:::

:::qa
Level order ke liye queue kyun use hoti hai?
---
Level order ko pehle woh nodes chahiye jo root ke paas hain. Baad mein woh jo door hain. Queue wahi order rakhti hai. Root pehle line mein aata hai, isliye pehle nikalta hai. Uske children peeche lagte hain, isliye agle level mein aate hain. Line `1 2 3 4` hai.
:::

:::qa
Null child ko print kyun nahi karte?
---
Null koi node nahi hai. Uske paas value nahi hai. `pre` aur `in` null pe turant return karti hain, isliye `n.value` us pe chalta hi nahi. Level order null ko `addLast` karta hi nahi. Dono tareeke khali seat ko output se bahar rakhte hain.
:::

:::qa
Is tree ka inorder sorted kyun nahi hai?
---
Inorder ka matlab left, phir node, phir right hai. Woh tab sorted numbers deta hai jab chhota left mein gaya ho aur bada right mein gaya ho. Is tree ne woh rule follow nahi kiya. `2`, `1` se bada hai, phir bhi `1` ke left pe hai. Line `4 2 1 3` sorted nahi hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) — Easy
2. [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) — Medium
3. [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) — Easy
4. [Same Tree](https://leetcode.com/problems/same-tree/) — Easy
5. [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) — Easy
6. [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) — Easy
