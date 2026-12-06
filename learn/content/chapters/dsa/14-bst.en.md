---
title: BST
slug: bst
section: dsa
description: Insert, search, inorder, the minimum, and delete in a binary search tree.
tags: [bst, insert, search]
---

## Introduction

The tree in the previous chapter was only a shape. 2 was larger than 1, and it still hung on the left of 1. The walk ran, but the line of numbers was not sorted. A binary search tree puts an order rule on that shape. A smaller key goes left. A key that is not smaller goes right. After that promise, search does not walk the whole tree every time. It chooses one path.

This chapter has two small trees, and both are built by insert. The first tree is built from the keys `5, 2, 8, 1`. Inorder is `1 2 5 8`. Search for `8` returns true. Search for `3` returns false. The second tree is built from the keys `7, 3, 9, 1`. The smallest key is `1`. The root stays `7`.

This chapter asks three questions. How does the order rule split left and right? How do insert and search walk down on that rule, and where does false come from on a missing key? Why does inorder look sorted, and why is the minimum found at the leftmost node?

There are two complete files. `BstDemo` shows insert, inorder, and two searches. `BstMin` shows the minimum and the root value on a second set of numbers. Draw the nodes on paper first, then match them with the output. The helper class has a different name in each file, `BstNode` and `BNode`, so both can compile in one folder.

The same idea is a cousin of an index in a backend. A smaller id sits in the left partition, and a larger id sits in the right partition. The first binary-search-tree question in an interview is the same question: what shape did insert build, and which path did search leave behind? In this chapter the `else` line sends an equal key to the right. The numbers in the samples are all different, and you still have to read that line.

Zerodha stores prices so that a smaller price sits to the left and a price that is not smaller sits to the right. An inorder walk would then read those prices from small to large. That is a public way to picture a binary search tree. It is not a private Zerodha number.

## 1. The order rule

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: prices is tarah rakhta hai ki chhoti price left mein ho aur jo chhoti nahi woh right mein.
en: IRCTC stores prices so a smaller price sits to the left and a price that is not smaller sits to the right. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Price on the correct side
subtitle: Like IRCTC, a smaller price is kept on the left
nodes: Smaller | Price | Larger
captions: left tree | this node | right tree
pill: ok | rule
step: 1. Compare | Ask whether the new price is smaller than the current price | focus: 0
step: 2. Place | A smaller price goes left, and a price that is not smaller goes right | focus: 1
step: 3. Larger | In "Price on the correct side", Larger is the last stop, after Price. The note "right tree" is what you check on this stop: Larger means right tree at this moment. | focus: 2
:::

### 1.1 Smaller goes left

:::steps
title: Smaller goes left
subtitle: Like a worked trace of Smaller goes left
nodes: Smaller | goes | left
captions: start | check | result
pill: ok | trace
step: 1. Smaller | The same rule holds at every node, not only at the root. | focus: 0
step: 2. goes | A key that is smaller than the node's value will go into the tree of the left child. | focus: 1
step: 3. left | Whatever is inside the left side follows the same rule on its own children. | focus: 2
:::

The same rule holds at every node, not only at the root. A key that is smaller than the node's value will go into the tree of the left child. Whatever is inside the left side follows the same rule on its own children. That means the whole left part stays smaller than the current value. If that promise breaks, the search path starts telling a lie.

The first number in the first file is 5. It becomes the root, because the tree was empty. The next number is 2. 2 is smaller than 5, so it becomes the left of 5. The last number is 1. 1 is smaller than 5, so the walk arrives at 2 on the left. 1 is also smaller than 2, so it becomes the left of 2. The drawing is this.

```text
      5
     / \
    2   8
   /
  1
```

8 is on the right for now. The next subsection is about it. Look at the left part here: 2 and 1 are both smaller than 5. 1 is smaller than 2, so it sits on the left of 2. No larger number is hiding on the left. The previous chapter's shape, with 2 on the left of 1, breaks this rule. On that shape you cannot run a search by saying "if it is smaller, go left."

Picture a reception desk. The desk is labeled 5. A token smaller than 5 is sent down the left corridor. There can be another desk inside the corridor. The desk labeled 2 sends 1 farther left. At every desk you make only one comparison. You do not read a list of the whole building.

Zerodha keeps a price the same way. A smaller price would be sent left of the price you are looking at. A price that is not smaller would be sent right. You compare once at the current price. You do not scan every stored price. That is a public search-tree idea, not a private Zerodha quote.

### 1.2 Bigger goes right

A key that is not smaller than the current value goes right. In both `insert` and `search` the condition is `v < n.value`. If it is true, go left. The `else` goes right. An equal key also falls into `else`, because equal is not smaller. The samples in this chapter have no two equal keys. Even so, know this while you read the code: if a duplicate arrives, it will go toward the right.

8 is larger than 5, so it becomes the right of 5. 8 has no child. In the second file, 9 is larger than 7, so it becomes the right of 7. 3 is smaller than 7, so it goes left. 1 is also smaller than 3, so it becomes the left of 3. The second drawing is this.

```text
      7
     / \
    3   9
   /
  1
```

The root is created by the first insert, and later inserts do not remove it. In the first file the first number is 5, so the root stays 5. In the second file the first number is 7, so the root stays 7. If you insert the same keys in the reverse order, `1` then `2` then `5` then `8`, the root becomes 1 and everything else becomes one long chain on the right. Inorder is still `1 2 5 8`. The shape depends on the order. The sorted line depends on the set of keys.

> Remember: a smaller key goes left. A key that is not smaller goes right. The rule is on every node, not only on the root. The first insert becomes the root and stays the root.

This rule is not the heap rule. The heap arrives in the next chapter. There a parent is smaller than its children, but left and right do not have to be sorted against each other. In a binary search tree the whole left part is smaller and the whole right part is larger, and in this code an equal key goes right. Do not call both trees by one name.

## 2. Insert and search

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek price dhoondhte waqt poori list na ghum kar left ya right raasta chun hai.
en: Uber searches for a price by choosing the left path or the right path instead of scanning every stored price. That is a public search idea, not a private Uber number. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Find one price
subtitle: Like Uber, one price is found by going left or right
nodes: Price | Left | Right
captions: compare | smaller | not smaller
pill: ok | search
step: 1. Insert | A null seat becomes the new price node | focus: 0
step: 2. Search | True when the price is found, false when the path ends | focus: 1
step: 3. Right | In "Find one price", Right is the last stop, after Left. The note "not smaller" is what you check on this stop: Right means not smaller at this moment. | focus: 2
:::

### 2.1 Walk down

:::steps
title: Walk down
subtitle: Like a worked trace of Walk down
nodes: insert | n | return new BstNode(v) | n.left = insert(n.left, v)
captions: start | check | result | edge
pill: ok | trace
step: 1. insert | Insert is a walk that goes until null, and it builds a new node in place of that null. | focus: 0
step: 2. n | The first line of insert is: if n is null, return new BstNode(v). | focus: 1
step: 3. return new BstNode(v) | That is the home of the new key. | focus: 2
step: 4. n.left = insert(n.left, v) | If the node exists and the value is smaller, then n.left = insert(n.left, v). | focus: 3
:::

Insert is a walk that goes until null, and it builds a new node in place of that null. The first line of `insert` is: if `n` is null, `return new BstNode(v)`. That is the home of the new key. If the node exists and the value is smaller, then `n.left = insert(n.left, v)`. If it is larger or equal, then `n.right = insert(n.right, v)`. At the end the method returns `n`, the same node the call arrived on.

The return matters because the parent needs the link. When the left was null, the recursive call returned a new node, and `n.left = ...` caught it. When the left was already filled, the recursive call returned that same old child, and the assignment wrote the same link again. The root has no parent inside the method. `main` itself writes `root = insert(root, v)`. On the first call the root is null, so the new node becomes the root. The later calls return that same root object, because the walk goes down from the root and `return n` sends the root back up.

Write the walk of `5, 2, 8, 1` by itself. `insert(null, 5)` returns a new node 5. `insert(5, 2)` sees a null left and makes 2 the left child. `insert(5, 8)` sees a null right and makes 8 the right child. `insert(5, 1)` goes left to 2, then sees that the left of 2 is null and makes 1. Four calls, four nodes. No array shift. No scan of a whole list.

Search also walks down, but it does not build a new node. If it meets null, it returns false. If it meets the value, it returns true. If the value is smaller, it returns the result of the left side. Otherwise it returns the result of the right side. `search(root, 8)` does not find 8 smaller than the root 5, so it goes right, finds 8, and returns true. It never looks at 2 or 1. Without the order rule this shortcut would be wrong, because a larger number could have been hiding on the left. The rule is here, so the shortcut is right.

### 2.2 A missing key

`search(root, 3)` also starts at the root 5. 3 is smaller than 5, so it goes left, to node 2. 3 is not smaller than 2, so it goes right. The right of 2 is null. The method returns false. 1 never appears on this walk, because 1 is on the left of 2 and 3 did not go left. 8 does not appear either. A missing key is not a failure of the whole tree. It is the end of one path.

False is a normal answer. It is not an exception. The key is absent, and the program does not crash. `BstDemo` prints this false on the third line. If you read `n.value` on null, the program falls there. The first line of search turns null into false and returns, so the value is never read.

Once the key is found, search does not go below it. At `v == n.value` it returns true at once. In this sample 8 is a leaf, so the question of "below" does not show. Suppose you search for 5. True is found at the root itself. The left 2 and the right 8 are never looked at. That is correct, because the value has already been found.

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

The first line is inorder. The second line is the search for 8. The third line is the search for 3. `true` and `false` are the print of a `boolean`, not a `String` you built by hand. We will open inorder in the next section. For now, see that after insert the tree holds those four keys, search says yes to one of them, and search says no to one key that is outside.

## 3. Inorder and minimum

:::company
name: Google Maps
hi: Google Maps inorder walk se prices ko chhote se bade order mein padh hai. Sabse chhoti price leftmost node pe milti hai. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Google Maps reads stored prices from small to large with an inorder walk, and the smallest price would be the leftmost node. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Sorted prices
subtitle: Like Google Maps, inorder shows the prices in sorted order
nodes: Leftmost | Inorder | Root
captions: minimum | small to large | first insert
pill: ok | sorted
step: 2. Inorder | Left first, then the price, then the right | focus: 1
step: 2. Minimum | Keep moving left until no left child remains | focus: 1
step: 1. Leftmost | In "Sorted prices", Leftmost is the first stop, before Inorder. The note "minimum" is what you check on this stop: Leftmost means minimum at this moment. | focus: 0
step: 3. Root | In "Sorted prices", Root is the last stop, after Inorder. The note "first insert" is what you check on this stop: Root means first insert at this moment. | focus: 2
:::

### 3.1 Inorder is sorted

:::steps
title: Inorder is sorted
subtitle: Like a worked trace of Inorder is sorted
nodes: 5 | inorder(5) | inorder(2) | inorder(1)
captions: start | check | result | edge
pill: ok | trace
step: 1. 5 | Inorder is the same walk as in the previous chapter: left first, then the node, then right. | focus: 0
step: 2. inorder(5) | On a binary search tree this walk writes the keys from small to large. | focus: 1
step: 3. inorder(2) | The whole left part is printed first, and that part is smaller than the current node. | focus: 2
step: 4. inorder(1) | Then the right, which is larger than the current node. | focus: 3
:::

Inorder is the same walk as in the previous chapter: left first, then the node, then right. On a binary search tree this walk writes the keys from small to large. The reason is the rule. The whole left part is printed first, and that part is smaller than the current node. Then the current node. Then the right, which is larger than the current node. The same fact holds at every node, so the whole line is sorted.

The trace on the tree rooted at `5` is short. `inorder(5)` goes left first. `inorder(2)` goes left first. `inorder(1)` sees no left, and writes 1. Then 2 is written. The right of 2 is null. Then 5 is written. Then 8 is written. The line is `1 2 5 8`. No separate sort method ran. The order was already sitting in the tree because of the insert rule. The walk read it.

If the tree is not a binary search tree, this same method does not give a sorted line. The previous chapter produced `4 2 1 3`. The method was not wrong. The promise of the tree was different. In an interview, when someone says "inorder is sorted," the full answer is this: it is sorted on a binary search tree, because the smaller key is on the left and the larger key is on the right.

The space rule of `StringBuilder` is the same. There is no space before the first key. There is one space between keys. That is why the output is `1 2 5 8`, not `1 2 5 8 ` with a trailing space, and not separate lines. One walk, one line.

Change the shape and these same keys still give this same line. Insert order `1, 2, 5, 8` makes the tree one right chain: the right of 1 is 2, the right of 2 is 5, and the right of 5 is 8. Inorder is still left (null), then the node, then the right, so it is `1 2 5 8`. Search also stays correct, but every search walks down a long chain. Being a binary search tree is the promise of a sorted walk. "Every search will be short" is a different promise, and it is strong only when the tree has not become a chain on one side. The sample in this chapter looks a little balanced with root 5. That is an accident of the insert order. The code does not balance the tree.

Zerodha reads prices with this walk and show them from small to large. The sorted line comes from the placement rule, not from a separate sort call. That is a public idea, not a private Zerodha number.

### 3.2 Leftmost node

The minimum is the key that is the smallest. The smaller key always went left, so the smallest key is at the leftmost node. There is no need to look right. `min` is a loop, not recursion. While `n.left` is not null, `n = n.left`. Then return `n.value`. In the second file the walk goes from `7` to `3`, then from `3` to `1`, then the left of 1 is null. It returns 1.

Inside the loop `n` is a local variable. Shifting it left does not shift the `root` in `main`. Java gives the method a copy of the reference. `n = n.left` takes that copy downward. The root variable still holds the object 7. That is why the second line is `root.value`, and that value is 7. The minimum is 1. The root is 7. Both are true together.

Do not run `min` on an empty tree. If `n` is null, reading `n.left` crashes the program at once. The `main` in this file inserts `7, 3, 9, 1` first, then calls min. The tree is not empty. Search can return false on an empty tree, because its first line handles null. The first line of min runs on the assumption that a node exists.

The largest key would be at the rightmost node, because a larger key goes right. That method is not in this file. On the second tree it would be 9. You can picture `while (n.right != null) n = n.right`. The print here is only the minimum and the root.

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

The first line is the leftmost key. The second line is the value of the root. The insert order is `7, 3, 9, 1`. 7 arrived first, so the root is 7. 1 arrived last, and it was smaller, so it reached the end of the left path. `min` picked it up from there. The root line is there so you can see that finding the minimum did not change the root.

Compile `BstDemo` with `javac BstDemo.java`, and compile `BstMin` separately. The two `main` methods are separate. The third line of the first file is the answer for a missing key, `false`. The first line of the second file is the answer for the smallest key that is present. Do not turn false and the minimum into one question.

## 4. Delete

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: sorted price tree se ek band restaurant hata hai, aur baaki prices ka order na toote.
en: Zomato removes one closed restaurant from a price-sorted tree and keep the remaining prices in order. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Remove one key
subtitle: Like Zomato removing one closed restaurant from a sorted tree
nodes: Leaf 1 | Node 8 | Node 2 | Missing 4
captions: no child | successor 9 | successor 3 | still there
pill: ok | order holds
step: 1. Leaf | 1 has no child, so its place becomes null | focus: 0
step: 2. Two children | The smallest key on the right of 8, which is 9, takes its place | focus: 1
step: 3. One child now | 3 takes the place of 2 | focus: 2
step: 4. Missing | 4 was never in the tree, so the line stays | focus: 3
:::

After insert and search, the third job is delete. The key has to leave, and the nodes that remain must still obey the BST rule: smaller goes left, and what is not smaller goes right. There are three shapes. A leaf, one child, and two children. The sample tree is built from the insert order `5, 2, 8, 1, 3, 7, 9`.

```text
      5
   2     8
 1  3   7  9
```

The inorder line starts as `1 2 3 5 7 8 9`. After every delete the inorder line should still be sorted. That is the check that the rule did not break.

### 4.1 A leaf, and one child

:::steps
title: A leaf, and one child
subtitle: Like a worked trace of A leaf, and one child
nodes: 1 | 2 | null | 2 3 5 7 8 9
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | Removing it means setting the left of its parent 2 to null. | focus: 0
step: 2. 2 | The inorder line becomes 2 3 5 7 8 9. | focus: 1
step: 3. null | The program prints the full line first, then deletes and prints the second line. | focus: 2
step: 4. 2 3 5 7 8 9 | On a node with one child, the remaining child moves up. | focus: 3
:::

A leaf has no child. `1` is a leaf. Removing it means setting the left of its parent `2` to `null`. No new node arrives. The inorder line becomes `2 3 5 7 8 9`. The program prints the full line first, then deletes `1` and prints the second line.

On a node with one child, the remaining child moves up. In this drawing `7` has no child, so it is a leaf. Imagine `7` had `9` on the right and null on the left. Removing `7` would make the left of `8` point straight at `9`. The code does that: if the left is null, return the right; if the right is null, return the left. The parent stores that return in its link. The first delete in this sample is a leaf, so the line `2 3 5 7 8 9` is easy to see.

The `min` walk is useful later, not in the leaf case. The leaf case only returns null. Delete on an empty tree returns null. If `main` stores that null as the root, the tree is gone. The root `5` in this file stays alive until the end, because `5` is never deleted.

### 4.2 Two children, and a missing key

:::steps
title: Two children, and a missing key
subtitle: Like a worked trace of Two children, and a missing key
nodes: 8 | 7 | 9 | 2 3 5 7 9
captions: start | check | result | edge
pill: ok | trace
step: 1. 8 | When there are two children, the node cannot simply become null. | focus: 0
step: 2. 7 | Both the left and the right have to land somewhere. | focus: 1
step: 3. 9 | The rule is: the smallest key in the right subtree, the inorder successor, takes this node's value. | focus: 2
step: 4. 2 3 5 7 9 | Then remove that successor from the right subtree. | focus: 3
:::

When there are two children, the node cannot simply become null. Both the left and the right have to land somewhere. The rule is: the smallest key in the right subtree, the inorder successor, takes this node's value. Then remove that successor from the right subtree. The successor's left is always null, because it is the leftmost node. So its delete is the leaf case or the one-child case. The two-child case does not open again.

`8` has two children, `7` and `9`. The minimum of the right is `9`. The value `8` becomes `9`, and the old `9` is removed as a leaf. `7` stays as the left of this new `9`. The inorder line is `2 3 5 7 9`. `8` is gone. That is the third line of the program.

Then remove `2`. The child `1` is already gone, so the left is now null and the right is `3`. This is now a one-child case. The right `3` moves up. The inorder line is `3 5 7 9`. If `1` were still there, `2` would have two children, the successor would be `3`, the value `3` would replace `2`, and the node `3` would be removed. The line would still be the old `1 3 5 7 8 9` without `2`. The successor is always the next sorted key, so the inorder line does not get a hole.

The last call deletes `4`. `4` is not in the tree. The walk goes left from `5` to `3`, falls off the right of `3` into null, and returns null. No value changes. The fourth and fifth lines are the same: `3 5 7 9`. A missing key is not an exception. As with search, not finding it is a normal answer.

The time is the height of the tree, `O(h)`. On a balanced tree `h` is near `log n`. On a long chain `h` is `n`, as with the insert order `1, 2, 3, 4`. The recursion stack is also `O(h)`. This code does not balance the tree. A chain can appear after deletes. In an interview, say `O(log n)` only when there is a balance promise, such as a balanced tree. The promise of this file is only the BST order.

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

An equal key goes right on insert, because `else` means "not smaller". Delete goes right when `v > n.value` and left when `v < n.value`. The equal case is the one that removes the node. This sample has no duplicate. If two keys were equal, this code would remove the first one it meets, which can sit on the right chain. When the successor is copied, the value changes. The node object does not always change. The parent's link changes when a leaf or a one-child node is returned.

> Keep this: a leaf's place becomes null. One child moves up. With two children, copy the minimum value from the right, then delete that successor. A missing key does not change the line. The time is `O(h)`.

## Complexity

Search and insert choose left or right at every step. The number of steps is the height `h`. Time is `O(h)`. Recursive space is also `O(h)`. On a balanced tree `h` is near `log n`, so people say `O(log n)`. The insert order `1, 2, 3, 4` builds a right chain, `h = n`, time `O(n)`. This code does not balance. In an interview, say `O(log n)` only when a balance promise exists.

Inorder writes each node once, time `O(n)`, space `O(h)`. The minimum walks to the leftmost node in `O(h)`. Delete is also `O(h)`: a leaf becomes null, one child moves up, two children copy the successor. The missing key `4` does not change the line, and the walk is still `O(h)`. Search on an empty tree is false. Min on an empty tree crashes, because you would read the value of null. A duplicate goes right in this code.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Search | `O(h)` | `O(h)` | On a balanced tree `O(log n)`, on a chain `O(n)`. Missing ends at null and returns false. |
| Insert | `O(h)` | `O(h)` | The same walk, then a new leaf. The first insert is the root. |
| Minimum | `O(h)` | `O(1)` | The leftmost node. Do not run it on an empty tree. |
| Inorder | `O(n)` | `O(h)` | A sorted line on a BST. Each node once. |
| Delete | `O(h)` | `O(h)` | Three cases. The successor is the min of the right. A missing key is a no-op. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/). Comparing only with the parent is not enough. You need a range. Equal keys are false in this problem.

:::answer
**Answer:** `false`.

`5` has left `1` and right `4`. `4` has left `3` and right `6`. A parent-only check can accept `4` because `3 < 4 < 6`. The range requires `4` to be greater than `5`, because `4` sits on the right of `5`. `4 <= 5`, so the tree fails. An equal key is `false` too, under a strict range.

```java Dsa14I1.java run
public class Dsa14I1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static boolean ok(Node n, long lo, long hi) {
        if (n == null) return true;
        if (n.value <= lo || n.value >= hi) return false;
        return ok(n.left, lo, n.value) && ok(n.right, n.value, hi);
    }
    public static void main(String[] args) {
        // 4 sits in the right of 5 but 4 is not greater than 5
        Node root = new Node(5);
        root.left = new Node(1);
        root.right = new Node(4);
        root.right.left = new Node(3);
        root.right.right = new Node(6);
        System.out.println(ok(root, Long.MIN_VALUE, Long.MAX_VALUE));
    }
}
```

**Expected output**

```output
false
```

**Time and space:** The range walk is `O(n)` time and the stack is `O(h)` space.

**Edges:** An empty tree is `true`. One node is `true`. An equal key is `false`. `<=` and `>=` block it. A parent-only compare can hide `3` in the right side of `5`.
:::

2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/). `O(h)`. Return null when it is missing. An empty tree is null.

:::answer
**Answer:** The node `8` is found.

Insert `5, 2, 8, 1`. The root is `5`. `8 > 5`, so go right. `8 == 8`, so that node is the answer. The steps follow the height, `O(h)`. `9` reaches `null` on the right of `8`. An empty tree is `null`.

```java Dsa14I2.java run
public class Dsa14I2 {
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
    static Node search(Node n, int v) {
        if (n == null) return null;
        if (n.value == v) return n;
        if (v < n.value) return search(n.left, v);
        return search(n.right, v);
    }
    public static void main(String[] args) {
        // 8 is the right child of 5
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        Node found = search(root, 8);
        System.out.println(found == null ? "null" : found.value);
    }
}
```

**Expected output**

```output
8
```

**Time and space:** Search is `O(h)` time and the stack is `O(h)` space.

**Edges:** An empty tree is `null`. A missing key is `null`, not a crash. One node matches itself, otherwise `null`. On a chain `h = n`.
:::

3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/). `O(h)`. Read the rule for a duplicate. Here it is usually the right side, or ignore.

:::answer
**Answer:** The inorder is `1 2 3 4 5 7`. `5` is the left child of `7`.

The tree is `4`, left `2` with `1` and `3`, right `7`. `5 > 4`, so go right. `5 < 7`, and the left is `null`, so the new node hangs there. Inorder stays sorted. The cost is `O(h)`. An equal key goes right in this code, because the test is `<`.

```java Dsa14I3.java run
public class Dsa14I3 {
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
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // 5 is greater than 4 and smaller than 7, so it hangs left of 7
        Node root = null;
        for (int v : new int[]{4, 2, 7, 1, 3, 5}) root = insert(root, v);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4 5 7
```

**Time and space:** Insert is `O(h)` time and the stack is `O(h)` space.

**Edges:** On an empty tree the new node becomes the root. A duplicate goes right under this `<` test. The chain `1, 2, 3` has `h = n`.
:::

4. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/). Three cases, `O(h)`. Either the successor or the predecessor works. A missing key leaves the root as it was.

:::answer
**Answer:** After deleting `3`, the inorder is `2 4 5 6`.

The tree is `5, 3, 6, 2, 4`. `3` has two children, `2` and `4`. The successor is the minimum of the right side, `4`. The value of `3` becomes `4`, and the old leaf `4` is removed. Inorder is `2 4 5 6`. The predecessor, the max of the left side, also works. A missing key does not touch the root. The three cases are `O(h)`.

```java Dsa14I4.java run
public class Dsa14I4 {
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
    static Node minNode(Node n) {
        while (n.left != null) n = n.left;
        return n;
    }
    static Node delete(Node n, int v) {
        if (n == null) return null;
        if (v < n.value) n.left = delete(n.left, v);
        else if (v > n.value) n.right = delete(n.right, v);
        else {
            if (n.left == null) return n.right;
            if (n.right == null) return n.left;
            Node next = minNode(n.right);
            n.value = next.value;
            n.right = delete(n.right, next.value);
        }
        return n;
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // 3 has two children, so the successor 4 takes its place
        Node root = null;
        for (int v : new int[]{5, 3, 6, 2, 4}) root = insert(root, v);
        root = delete(root, 3);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
2 4 5 6
```

**Time and space:** Delete is `O(h)` time and the stack is `O(h)` space.

**Edges:** A leaf is replaced by `null`. One child moves up. A missing key does not change the line. Deleting the root returns a new root. An empty tree is `null`.
:::

5. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/). Inorder can stop in `O(h + k)`. A full walk is `O(n)`.

:::answer
**Answer:** For `k = 3` the value is `4`.

The tree is `5, 3, 6, 2, 4`. Inorder is `2, 3, 4, 5, 6`. The third value is `4`. Finish the left side, then increase the count, and do not visit the right side once `k` is reached. Stopping can be `O(h + k)`. A full walk is `O(n)`.

```java Dsa14I5.java run
public class Dsa14I5 {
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
    static int seen;
    static int ans;
    static void walk(Node n, int k) {
        if (n == null || seen >= k) return;
        walk(n.left, k);
        if (seen >= k) return;
        seen++;
        if (seen == k) ans = n.value;
        if (seen < k) walk(n.right, k);
    }
    public static void main(String[] args) {
        // inorder is 2 3 4 5 6, so the third is 4
        Node root = null;
        for (int v : new int[]{5, 3, 6, 2, 4}) root = insert(root, v);
        walk(root, 3);
        System.out.println(ans);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** A stopped inorder can be `O(h + k)` time, with stack `O(h)`. A full walk is `O(n)`.

**Edges:** `k = 1` is the leftmost key. `k = n` is the rightmost key. An empty tree has no answer. One node with `k = 1` is that value.
:::

6. [Lowest Common Ancestor of a BST](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/). The split point is `O(h)`. If both are on the left, go left. If one is on each side, this node is the answer.

:::answer
**Answer:** The ancestor of `1` and `8` is `5`.

The tree is `5`, left `2`, the left of `2` is `1`, and the right is `8`. `1 < 5` and `8 > 5`. The split is here. If both were on the left, the walk would go left. The cost is `O(h)`.

```java Dsa14I6.java run
public class Dsa14I6 {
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
    static int lca(Node n, int p, int q) {
        while (n != null) {
            if (p < n.value && q < n.value) n = n.left;
            else if (p > n.value && q > n.value) n = n.right;
            else return n.value;
        }
        return -1;
    }
    public static void main(String[] args) {
        // 1 and 8 split at the root 5
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        System.out.println(lca(root, 1, 8));
    }
}
```

**Expected output**

```output
5
```

**Time and space:** The split walk is `O(h)` time and `O(1)` extra space in this loop.

**Edges:** One node can be the ancestor, as `2` is for `1` and `2`. An empty tree never enters the loop. Two copies of the same node return that node. On a chain `h = n`.
:::

7. [Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/). Make the middle the root. Time is `O(n)` and the height is `O(log n)`.

:::answer
**Answer:** The root is `0`. The inorder is `-10 -3 0 5 9`.

The array is `-10, -3, 0, 5, 9`. The middle index is `2`, value `0`, the root. The middle of the left side `-10, -3` is `-3`, and its left is `-10`. The middle of the right side `5, 9` is `9`, and its left is `5`. Each element becomes one node, `O(n)`. The height is `O(log n)`, because each call keeps half of the array.

```java Dsa14I7.java run
public class Dsa14I7 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node build(int[] a, int lo, int hi) {
        if (lo > hi) return null;
        int mid = (lo + hi) / 2;
        Node n = new Node(a[mid]);
        n.left = build(a, lo, mid - 1);
        n.right = build(a, mid + 1, hi);
        return n;
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // the middle value 0 becomes the root
        int[] a = {-10, -3, 0, 5, 9};
        Node root = build(a, 0, a.length - 1);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(root.value);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0
-10 -3 0 5 9
```

**Time and space:** The build is `O(n)` time, the stack is `O(log n)`, and the height is `O(log n)`.

**Edges:** An empty array is `null`. One element is that root, one node of height. Two elements put one child on the side the mid chooses. An unsorted array breaks the BST promise.
:::
## Summary

- **1. The order rule.** The same rule holds at every node, not only at the root.
- **2. Insert and search.** Insert is a walk that goes until null, and it builds a new node in place of that null.
- **3. Inorder and minimum.** Inorder is the same walk as in the previous chapter: left first, then the node, then right.
- **4. Delete.** After insert and search, the third job is delete.
- a smaller key goes left. A key that is not smaller goes right. The rule is on every node, not only on the root. The first insert becomes the root and stays the root.
- a leaf's place becomes null. One child moves up. With two children, copy the minimum value from the right, then delete that successor. A missing key does not change the line. The time is `O(h)`.
## Practice Questions

1. After inserting `5, 2, 8, 1`, which node's child is 8, and why?

:::answer
**Answer:** `8` is the right child of node `5`. `8 > 5`, and the right of `5` was empty.

Inserting `5` creates the root. `2 < 5`, so it goes left. `8 > 5`, so it goes right. `1 < 5`, so it goes to the left `2`, and `1 < 2`, so it becomes the left of `2`. `8` does not hang under anyone else.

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

**Time and space:** Four inserts are `O(h)` each. On this small tree the extra space is `O(1)` aside from the recursion and the nodes.

**Edges:** On an empty tree the first number is the root. One number has no child. A duplicate `8` goes to the right of that same `8` in this code.
:::

2. Search for 3 returns false. Which nodes does the walk look at, and where does it stop?

:::answer
**Answer:** `false`. The walk looks at `5`, then `2`, and stops on the `null` right of `2`.

`3 < 5`, so go left to `2`. `3 > 2`, so go right. The right of `2` is `null`, and search returns `false`. `8` and `1` are not on this walk.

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

**Time and space:** Search is `O(h)` time and `O(1)` extra space in this loop.

**Edges:** On an empty tree the walk never starts, and the result is `false`. On one node `5`, `3` falls straight to `null`. Finding `2` would be `true`. Here `3` is missing.
:::

3. Search for 5 returns true at which node? Does the walk reach 1?

:::answer
**Answer:** `true` is found at the root `5`. The walk does not reach `1`.

The first comparison `n.value == 5` matches. The left call never happens. `1` stays sitting at the left of the left child.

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

**Time and space:** A match at the root is `O(1)` time. A worst search is `O(h)`.

**Edges:** An empty tree is `false`, and `1` is not there. A tree of only `5` is still `true`, with a `null` left. Searching for `1` walks through `5` and `2` to reach `1`.
:::

4. If the insert order is `1, 2, 5, 8`, who is the root, and what is the inorder?

:::answer
**Answer:** The root is `1`. The inorder is `1 2 5 8`.

The first insert stays the root. `2 > 1`, so right. `5 > 2`, so right. `8 > 5`, so right. The shape is one right chain. Inorder is still small to large, because every left is `null` and the node is written before the right side.

```java Dsa14Q4.java run
public class Dsa14Q4 {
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
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // first insert stays the root, inorder is still sorted
        Node root = null;
        for (int v : new int[]{1, 2, 5, 8}) root = insert(root, v);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(root.value);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1
1 2 5 8
```

**Time and space:** On a chain each insert is `O(h)` and `h = n`. Inorder is `O(n)` time and the stack is `O(n)`.

**Edges:** One insert makes that value the root, and the inorder is that number. The reverse order `8, 5, 2, 1` makes the root `8`, and the inorder is still `1 2 5 8`. An empty array leaves the root `null`.
:::

5. Why is the first line of `BstMin` 1 when the root is 7?

:::answer
**Answer:** The first line is `1` because the leftmost key is `1`. The root stays `7`. Finding the minimum does not change it.

Insert `7, 3, 9, 1`. `7` is the root. `3` goes left. `1` is the left of `3`. `min` walks left until the left is `null`. It returns `1`. `n = n.left` moves a local copy, so `root.value` stays `7`.

```java Dsa14Q5.java run
public class Dsa14Q5 {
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
    static int min(Node n) {
        while (n.left != null) n = n.left;
        return n.value;
    }
    public static void main(String[] args) {
        // leftmost key is 1, and the root variable stays 7
        Node root = null;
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

**Time and space:** The left walk is `O(h)` time and `O(1)` extra space.

**Edges:** On one node the minimum is the root. On an empty tree `n.left` crashes, so do not call `min` on null. On a right chain the minimum is the root, because the left is `null`.
:::

6. In this code, does an equal key go left or right? Which line makes that decision?

:::answer
**Answer:** An equal key goes right. The decision is `if (v < n.value)`. Equal is not `<`, so the `else` goes right.

The first `5` is the root. The second `5` is not smaller, so it becomes the right child `5`. The left stays `null`.

```java Dsa14Q6.java run
public class Dsa14Q6 {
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
        // v < node goes left, so an equal key takes the else branch
        Node root = insert(null, 5);
        root = insert(root, 5);
        System.out.println(root.left == null);
        System.out.println(root.right.value);
    }
}
```

**Expected output**

```output
true
5
```

**Time and space:** Two inserts are `O(h)` time and the stack is `O(h)`.

**Edges:** One key leaves both left and right `null`. `4` goes left. `6` goes right. Validate BST treats an equal key as `false`. This insert keeps it on the right.
:::

7. Why is inorder sorted on a binary search tree, when it was not sorted in the previous chapter?

:::answer
**Answer:** The BST inorder is `1 2 5 8`, which is sorted. The previous chapter's tree has inorder `4 2 1 3`, which is not sorted, because that tree did not promise smaller keys on the left.

On a BST the left side, smaller than the current node, is written first, then the node, then the larger right side. The same method without a BST writes `4` before `1`. The method was not wrong. The tree rule was different.

```java Dsa14Q7.java run
public class Dsa14Q7 {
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
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // the same inorder walk is sorted only when smaller keys sit on the left
        Node bst = null;
        for (int v : new int[]{5, 2, 8, 1}) bst = insert(bst, v);
        Node plain = new Node(1);
        plain.left = new Node(2);
        plain.right = new Node(3);
        plain.left.left = new Node(4);
        StringBuilder a = new StringBuilder();
        StringBuilder b = new StringBuilder();
        in(bst, a);
        in(plain, b);
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1 2 5 8
4 2 1 3
```

**Time and space:** Both walks are `O(n)` time and the stack is `O(h)` space.

**Edges:** An empty tree is an empty line, with nothing to call sorted. One node is sorted in both trees. A BST chain still keeps inorder sorted, and the height can be `n`.
:::

## Assignment

On paper, build a binary search tree. Use the insert order `4, 2, 6, 5`. Apply the rule to every number: smaller goes left, and what is not smaller goes right. Then write the inorder, write the answer of searching for 5, write the answer of searching for 3, and write the minimum. Write separately who the root remains. After that, change the array in `BstDemo` to this order, run it, and match it with your paper. For the minimum you can also build the same tree with the loop from `BstMin`.

Inorder should be `2 4 5 6`. Search for 5 should be true, because 5 is larger than 4 and smaller than 6, so it sits on the left of 6. Search for 3 should be false: it is smaller than 4, so you go to 2, 3 is larger than what is there, and the right of 2 is null. The minimum is 2, because that is the leftmost node. The root stays 4, because 4 was inserted first. If any link is built the wrong way, the next search will scan the wrong path, and this same code can choose the wrong road. Check the rule at every node, not only at the root.

## Q&A

:::qa
What does the order rule of a binary search tree say?
---
At every node, a key smaller than it lives in the left tree. A key that is not smaller lives in the right tree. The same fact is true at the root and at every child. It is not enough to keep only the left of the root smaller, if some larger key inside that left side sits in the wrong seat.

In this code the comparison is `v < n.value`. True means left. `else` means right. An equal key goes right. Neither sample in this chapter has a duplicate, so the output is not built from a duplicate. When you read the rule, do not call `else` "larger." It is "not smaller."
:::

:::qa
Why does search not throw an exception for a missing key?
---
Search reaches null and returns false. Null means there is no further node on that path. The key is absent, and that is a normal answer. In `BstDemo`, 3 becomes false this way: left from 5, right from 2, and null there. The program never reads `n.value` on that null.

An exception arrives if the null check is missing. The first line of this method is that check. In an interview, do not call false an error. The caller wanted yes or no, and the answer was no. It is a different matter if the tree is empty and a method such as min goes on to read a value from null. Search and min do not treat null the same way in this chapter.
:::

:::qa
Why is inorder sorted on a binary search tree?
---
Inorder writes the whole left part first, then the node, then the right. In a binary search tree the left part is smaller than the current node and the right part is larger than the current node. That order holds at every node, so smaller keys are written first and larger keys are written later. The line of `5, 2, 8, 1` is `1 2 5 8` for this reason. There is no `sort` call.

Without the order rule, this same method only writes "left, node, right." The line in the previous chapter was not sorted, because a larger number could sit on the left there. Being sorted is not magic in the walk. Being sorted is the result of the tree's promise.
:::

:::qa
Why is the minimum found at the leftmost node?
---
A smaller key always went left. So the smallest key is at the end of the path where no further left is possible. `min` does exactly that: while the left is not null, go left, then return the value. The right child never enters this loop. In the second sample the walk goes from 7 to 3, then stops at 1.

The root does not change because of this walk. Inside the method, `n = n.left` takes the local reference downward. The `root` in `main` stays on 7. That is why the second line of the output is 7. Finding the minimum and turning the root into the minimum are two different jobs. This file does only the first job.
:::

:::qa
Why does the first insert remain the root?
---
On an empty tree, insert sees null and returns a new node. `main` stores it in the root. The next insert starts the walk at that same node and attaches a new child somewhere below. At the end the method returns the same node the call arrived on, so the root stays that object. If `5` arrived first, the root is 5. If `7` arrived first, the root is 7.

If the set of keys is the same and the order changes, the root can change. The root of `1, 2, 5, 8` will be 1, and the tree will be one right chain. Inorder will still be `1 2 5 8`, because the sorted line comes from the order rule, not from the shape alone. Search will stay correct, but it can be long on a chain. This code does not balance the tree.
:::

:::qa
Why is a binary search tree not the same thing as the binary tree in the previous chapter?
---
A binary tree allows every node up to two children. A binary search tree puts an order promise on top of that permission. The previous tree was binary, and it was not a binary search tree, because 2 was on the left of root 1 even though 2 was larger. Preorder and level order can run on it. A search that says "if it is smaller, go left" cannot.

Both files in this chapter keep the same left and right fields. The new part is the comparison, and the new part is that inorder now reads as sorted. When a drawing appears, ask this first: is the left of every node smaller, and is the right larger? If yes, apply the binary-search-tree facts. If no, read it only as a tree.
:::
