---
title: Trees
slug: trees
section: dsa
description: Preorder, inorder, and level order on one small binary tree.
tags: [tree, traversal, bfs]
---

## Why it matters

Abhishek, ab tak aapne numbers ko line mein rakha hoga. Array ek line hai. Queue bhi ek line hai. Tree ka shape alag hai. Ek node upar hota hai. Uske neeche children hote hain. Har child khud ek chhota tree ho sakta hai. Is chapter ka tree jaan boojh kar chhota hai, taaki aap chaaron nodes ko ungli se trace kar sako.

Shape yeh hai. Root ki value 1 hai. 1 ka left child 2 hai aur right child 3 hai. 2 ka left child 4 hai. 2 ke right mein koi child nahi. 3 ke neeche koi child nahi. 4 ke neeche bhi koi child nahi. Chaar nodes, teen links. Koi cycle nahi. Neeche se upar wapas aane wala edge is drawing mein nahi hai.

Is chapter mein teen sawal hain. Binary tree mein root aur children ka matlab kya hai, aur null ka matlab khaali seat kyun hai? Depth-first walk mein preorder aur inorder ka print order alag kyun hota hai? Level order ek queue se level ko left se right kaise padhta hai?

## Definition

Binary tree node ke paas value, left child, aur right child hota hai. Koi bhi child null ho sakta hai. Inorder pehle left, phir node, phir right jaata hai. Preorder pehle node jaata hai. Postorder ant mein node jaata hai. Level order ek depth ek baar mein jaata hai, queue se.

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

Brute force har node ke liye har node scan karke parent dhoondhta hai. Better aur optimal walks teen depth-first orders aur level order hain. Har ek har node ko ek baar milta hai, isliye time O(n) hai. Depth-first recursion O(h) stack space leti hai, jahan h height hai. Level order queue use karta hai, wide level pe O(n). Yahi optimal traversals hain. Extra parent maps alag kharcha hain.

#### 1.1 Root and children

```text
      1
     / \
    2   3
   /
  4
```

#### 1.2 Null means no child

Socho building ka kamra. Room 2 ke right side pe koi darwaza nahi. Aap diwaar pe knock karke andar ka naam nahi poochte. Aap seedha wapas mud jaate ho. Null check wahi mudna hai. Print mein woh khaali darwaze dikhte nahi. Output mein sirf 1, 2, 3, aur 4 aate hain.

> Yaad rakho: null ka matlab koi child nahi. Zero ek number ho sakta hai. Null ek khaali reference hai. Walk null pe return karti hai, null ko print nahi karti.

Is baat ko abhi chhota mat samajhna. Aage BST, heap, aur graph mein bhi "yahan koi node nahi" ka signal aayega. Kabhi null, kabhi `-1`, kabhi ek bahut bada number. Signal alag hoga. Matlab same family ka hai: abhi yahan koi asli cheez nahi. Is chapter mein signal null hai.

#### 2.1 Preorder

Is tree pe ungli rakh kar chalo.

#### 2.2 Inorder

Inorder ka order badla hua hai. Pehle left ka poora hissa. Phir current node. Phir right ka poora hissa. `in` method pehle `in(n.left, sb)` call karti hai. Value uske baad append hoti hai. Phir right. Null check wahi pehli line hai. Bina uske left ke ant pe program gir jaayega.

Wahi tree, doosra order.

Ek teesra depth-first order bhi hota hai, postorder: pehle left, phir right, phir node. Is file mein woh method nahi hai. Is tree pe woh line `4 2 3 1` hoti. Node tab likhta hai jab dono children khatam ho chuke hon. Yahan hum preorder aur inorder pe rukte hain, kyunki wahi do methods code mein hain.

Neeche poori file hai. `main` tree banata hai, do alag builders banata hai, `pre` chalaata hai, `in` chalaata hai, phir do lines print karta hai. Dono walks ek dusre ka builder nahi chhedte.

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

Pehli line preorder hai. Doosri line inorder hai. Terminal pe `javac TreeWalks.java` ke baad `java TreeWalks` chalao. Class ka naam likho, `.java` run ke time mat likho. Agar doosri line pehle aa jaye, to `main` mein call ka order dekhna: pehle `pre`, phir `in`.

#### 3.1 A queue

Import is file mein dikhai dega. `ArrayDeque` aur `Deque` `java.util` mein hain. `StringBuilder` phir se bina import ke milta hai. `Deque` type hai, `ArrayDeque` us type ka ek implementation hai. Aap queue ko `add` aur `removeFirst` se chala rahe ho. Andar array grow ho sakta hai. Char nodes ke liye woh detail matter nahi karti.

#### 3.2 Left then right

Shuru mein queue mein 1 hai. Uske baad yeh trace hai.

`sb.length() > 0` wahi space rule hai jo preorder mein tha. Pehli value `1` bina space ke likhi jaati hai. Baaki values se pehle ek space. Output ki ek hi line hai.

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

Woh chhota tree banao jo program banata hai, phir printed walks padho. TreeWalks ek depth-first order ko line 1 2 4 3 ki tarah print karta hai. Order ka naam lene se pehle har number ko node se milao. LevelOrder 1 2 3 4 print karta hai, ek level ke baad doosra, left se right. Null child print nahi hota aur zero nahi hai. Khaali tree kuch print nahi karta aur null pe method nahi bulaana chahiye.

## Common mistakes

- Null check ke bina left ya right pe call. Gayab child null hai, aur call crash karti hai.
- Level order ke liye stack ka model. Level order ko queue chahiye taaki left sibling pehle baahar aaye.
- Null child ko node ginna. n asli nodes ki sankhya hai.
- Yeh maan lena ki inorder sorted hai. Yeh binary search tree pe sach hai, har binary tree pe nahi.

## Summary

- **1. A binary tree.** Binary tree mein har node ke paas ek value hoti hai, aur zyada se zyada do children: left aur right.
- **2. Depth-first walks.** Depth-first ka matlab hai ek raaste pe neeche tak jao, ant aane ke baad hi doosra raasta shuru karo.
- **3. Level order.** Level un nodes ki line hai jo root se same steps door hain.
- null ka matlab koi child nahi. Zero ek number ho sakta hai. Null ek khaali reference hai. Walk null pe return karti hai, null ko print nahi karti.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Is tree ka root kaun hai, aur 4 ka parent kaun hai?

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

2. 2 ka right child null hai. Null aur value 0 mein farak kya hai?

:::answer
**Jawab:** `2` ka right `null` hai, koi node nahi. Value `0` ek asli node hai, reference khali nahi. `null` ka matlab seat khali hai. `new Node(0)` ka value `0` hai aur object maujood hai. Dono ko ek mat samjho. Walk `null` pe return karti hai.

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

3. Preorder `1 2 4 3` kyun hai? 4, 3 se pehle kyun aata hai?

:::answer
**Jawab:** preorder `1 2 4 3` hai. `4` `3` se pehle aata hai kyunki poori left gali pehle khatam hoti hai. Pehle node `1`. Phir left `2`. Phir `2` ka left `4`. `4` ke bachche `null`. Tab right `3` shuru hota hai.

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
Linked list mein har node ke aage ek hi agla node hota hai. Tree mein har node ke paas do seats hain, left aur right. Dono seats khali ho sakti hain. Is chapter mein 1 ke dono seats bhari hain, 2 ki sirf left seat bhari hai.
:::

:::qa
Preorder aur inorder ka print order alag kyun hota hai?
---
Dono methods same tree pe chalti hain aur same null check rakhti hain. Farak sirf value likhne ki jagah ka hai. `pre` value pehle likhti hai, phir left, phir right. `in` pehle left ko poora chalaati hai, phir value likhti hai, phir right. Isliye 1 preorder ki shuruaat hai aur inorder ke beech mein aata hai.
:::

:::qa
Level order ke liye queue kyun use hoti hai?
---
Level order ko pehle woh nodes chahiye jo root ke paas hain, baad mein woh jo door hain. Queue wahi order rakhti hai. Root pehle line mein aata hai, isliye pehle nikalta hai. Uske children peeche lagte hain, isliye agle level mein aate hain.
:::

:::qa
Null child ko print kyun nahi karte?
---
Null koi node nahi hai. Uske paas value nahi hai. `pre` aur `in` null pe turant return karti hain, isliye `n.value` us pe chalta hi nahi. Level order null ko `addLast` karta hi nahi. Dono tareeke output se khaali seat ko bahar rakhte hain.
:::

:::qa
Is tree ka inorder sorted kyun nahi hai?
---
Inorder ka matlab left, phir node, phir right hai. Woh tab sorted numbers deta hai jab tree ka banne ka rule hi yeh ho ki chhota left mein gaya aur bada right mein gaya. Is chapter ke tree ne woh rule follow nahi kiya. 2, 1 se bada hai, phir bhi 1 ke left pe hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) — Easy
2. [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) — Medium
3. [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) — Easy
4. [Same Tree](https://leetcode.com/problems/same-tree/) — Easy
5. [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) — Easy
6. [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) — Easy
