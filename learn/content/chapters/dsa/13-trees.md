---
title: Trees
slug: trees
section: dsa
description: Binary tree par preorder, inorder, postorder, level order, height, aur diameter.
tags: [tree, traversal, bfs]
---

## Why it matters

Array aur queue dono ek seedhi line hain, jabki tree ka shape alag hota hai—ek node upar hota hai aur uske neeche children hote hain, jahan har child khud ek chhota tree ho sakta hai.

Is chapter ka tree chhota rakha hai taaki aap chaar nodes trace kar sako: root `1` hai, uska left `2` aur right `3` hai, `2` ka left `4` aur right khali hai, aur `3` aur `4` ke neeche koi child nahi—chaar nodes, teen links, aur koi cycle nahi.

Teen sawal yeh hain: root aur child ka matlab kya hai aur `null` khali seat kyun hai, preorder aur inorder ka print order alag kyun hota hai, aur level order queue se har level ko left se right kaise padhta hai.

## Definition

Binary tree ke node ke paas value, left child, aur right child hota hai, jahan koi bhi child `null` ho sakta hai—`null` ka matlab koi node nahi hai, jabki `0` ek asli number ho sakta hai.

Inorder pehle left, phir node, phir right jaata hai; preorder pehle node jaata hai; postorder ant mein node jaata hai; aur level order queue ki madad se ek-ek depth padhta hai.

:::diagram
title: Root, phir left, phir right
caption: Preorder pehle 1 jaata hai, phir left side 2 aur 4, phir right child 3. Node 4, 2 ka left child hai.
node: 1 | 1
node: 2 | 2 | 1
node: 3 | 3 | 1
node: 4 | 4 | 2
:::

## Example

Brute matlab seedha tarika jo sahi jawab deta hai chahe slow ho ya extra jagah le—yahan parent dhoondhne ke liye har node par poora tree scan karna. Better aur optimal teen depth-first orders aur level order hain, jahan har walk har node ko ek baar milta hai (`O(n)` time). Depth-first recursion `O(h)` stack space leti hai (`h` height hai), jabki level order queue use karta hai jo wide level par `O(n)` space le sakti hai.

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

`2` ka right `null` hai. Wahan koi child nahi. Walk `null` pe turant return karti hai. Woh `null` ko print nahi karti. Output mein sirf `1`, `2`, `3`, aur `4` aate hain.

> Yaad rakho: null ka matlab koi child nahi. Zero ek number ho sakta hai. Null ek khali reference hai. Walk null pe return karti hai, null ko print nahi karti.

Aage BST, heap, aur graph mein bhi "yahan koi node nahi" ka signal aayega. Signal kabhi null hoga, kabhi `-1`. Is chapter mein signal null hai.

### 2. Depth-first walks

#### 2.1 Preorder

Preorder pehle current node likhta hai, phir poora left, aur phir poora right—is tree par line `1 2 4 3` banti hai jahan `4`, `3` se pehle aata hai kyunki left side pehle khatam hoti hai.

#### 2.2 Inorder

Inorder pehle poora left likhta hai, phir current node, aur phir poora right: `in` pehle `in(n.left, sb)` call karta hai, phir value append karta hai, aur phir right chalta hai, jabki pehli line ka `null` check program ko crash hone se bachata hai. Is tree par line `4 2 1 3` aati hai.

Postorder left, phir right, phir node likhta hai (is tree par `4 2 3 1`). Teeno recursive methods (`pre`, `in`, `post`) missing child par `null` ke saath call hote hain, aur base case `if (n == null) return;` bina `n.value` padhe safely return kar deta hai.

`main` alag builders banata hai taaki `pre`, `in`, aur `post` ek doosre ka output na chhedein.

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

Pehli line preorder, doosri inorder, aur teesri postorder hai. `javac TreeWalks.java` ke baad `java TreeWalks` chalao. Class ka naam likho. Run ke time `.java` mat likho.

### 3. Level order

#### 3.1 A queue

`ArrayDeque` aur `Deque` `java.util` mein hain. `StringBuilder` bina import ke milta hai. `Deque` type hai. `ArrayDeque` us type ka ek implementation hai. Queue `add` aur `removeFirst` se chalti hai. Chaar nodes ke liye andar ka array grow matter nahi karta.

#### 3.2 Left then right

Shuru mein queue mein `1` hota hai: `1` nikalta hai aur `2` phir `3` peeche lagte hain, phir `2` nikalta hai aur `4` peeche lagta hai, jabki `3` ke children `null` hain isliye kuch naya nahi lagta aur `4` ant mein nikalta hai—line `1 2 3 4` banti hai.

Pehli value bina space ke likhi jaati hai aur baaki values se pehle ek space aata hai. Kyunki `ArrayDeque` `null` daalne par `NullPointerException` deta hai, `q.add(root)` se pehle `if (root == null) return "";` lagate hain taaki khali tree safely khali string de, aur `null` child kabhi `addLast` na ho.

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

**Height** ko root se leaf tak sabse oonchi manzil samjho: `null` par `0`, aur node par `1 + max(height(left), height(right))`. **Diameter** kisi bhi do nodes ke beech edges mein sabse lamba raasta hai—har node par usse guzarne wala raasta `leftHeight + rightHeight` hota hai, isliye ek hi `O(n)` postorder pass mein sabse bada total track ho jaata hai.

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

Lesson tree mein root `1` hai, left `2`, right `3`, aur `2` ka left `4` hai. Preorder `1 2 4 3`, inorder `4 2 1 3`, aur postorder `4 2 3 1` print karta hai. `pre(n.left, sb)` jaise recursive calls missing child par `null` ke saath chalte hain aur base case `if (n == null) return;` unhe safely handle karta hai.

Level order `1 2 3 4` print karta hai kyunki `1` ke dono children `3` se pehle queue mein lagte hain, aur `if (root == null) return "";` khali tree par `ArrayDeque` ko `NullPointerException` dene se bachata hai. Height `3` nodes aur diameter `3` edges (`4-2-1-3`) hai.

## Common mistakes

- `if (n == null) return;` base case se pehle `n.value` ya `n.left` padhna (ya level order mein `ArrayDeque` mein `null` daalna). `pre(n.left, sb)` ko `null` ke saath call karna tabhi safe hai jab base case turant return kare.
- Level order ke liye stack. Level order ko queue chahiye, taaki left sibling pehle bahar aaye.
- Null child ko node ginna. `n` asli nodes ki sankhya hai.
- Yeh maan lena ki inorder hamesha sorted hai. Yeh BST pe sach hai. Har binary tree pe nahi.

## Summary

- **Binary tree.** Har node ke paas value, left, aur right hota hai. Koi bhi child `null` ho sakta hai.
- **DFS walks.** Preorder (`1 2 4 3`), inorder (`4 2 1 3`), aur postorder (`4 2 3 1`) children par recursively call hote hain aur `null` ko base case mein handle karte hain.
- **Level order.** Queue left se right chalti hai; `root == null` guard karo kyunki `ArrayDeque` `null` reject karta hai.
- **Height aur diameter.** Height `1 + max(lh, rh)` hai aur diameter sabhi nodes par `lh + rh` ka max hai.
- **Null.** Null koi node nahi hai. Zero ek asli value ho sakti hai. Walk null pe return karti hai.

Agla chapter BST hai. Wahan chhota key left mein jaata hai.

## Practice

1. Naye tree mein root `10`, left `20`, aur right `30` hai (`20` ka left `40` aur `40` ka left `50`), to height aur postorder kya honge?

:::answer
**Jawab:** height `4` nodes (`10 -> 20 -> 40 -> 50`) aur postorder `50 40 20 30 10` hai.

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

3. Teen-node left chain `1 -> 2 -> 3` ka diameter edges mein kitna hoga?

:::answer
**Jawab:** Diameter `2` edges (`1-2-3`) hai, jo root par `lh + rh = 2 + 0` ke barabar hai.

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
Binary tree aur ek simple linked list mein farak kya hai?
---
Linked list mein ek `next` link hota hai; binary tree mein `left` aur `right` do links hote hain, jinmein se koi bhi `null` ho sakta hai.
:::

:::qa
Preorder aur inorder ka print order alag kyun hota hai?
---
Dono same tree chalte hain; `pre` node ko `left` aur `right` se pehle likhta hai, jabki `in` `left` aur `right` ke beech mein.
:::

:::qa
Level order ke liye queue kyun use hoti hai?
---
Queue depth-by-depth paas se door chalti hai: pehle `1`, phir `2` aur `3`, phir `4`, jisse `1 2 3 4` milta hai.
:::

:::qa
Null child ko print kyun nahi karte?
---
`null` ka matlab koi node nahi hai; recursive walks `if (n == null) return;` par rukti hain aur level order `null` ko queue mein nahi daalta.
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
