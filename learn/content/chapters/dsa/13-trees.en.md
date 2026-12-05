---
title: Trees
slug: trees
section: dsa
description: Preorder, inorder, and level order on one small binary tree.
tags: [tree, traversal, bfs]
---

## Introduction

Until now you have stored numbers in a line. An array is a line. A queue is a line. A tree has a different shape. One node sits at the top. The nodes under it are its children. Each child can itself be a smaller tree. The tree in this chapter is deliberately small, so you can trace all four nodes with a finger.

The shape is this. The root value is 1. The left child of 1 is 2, and the right child of 1 is 3. The left child of 2 is 4. Node 2 has no right child. Node 3 has no child under it. Node 4 has no child under it either. Four nodes, three links. There is no cycle. This drawing has no edge that climbs from a child back to a parent.

This chapter asks three questions. In a binary tree, what do the root and the children mean, and why does null mean an empty seat? In a depth-first walk, why do preorder and inorder print different orders? How does level order use one queue to read a level from left to right?

There are two complete files. `TreeWalks` prints preorder and inorder, each on its own line. `LevelOrder` reads the same tree with a queue. Compile both and run them. The output is written below. Draw the tree on paper first, then match it with the program.

A folder tree, a tree of comment replies, and an office reporting tree are cousins of this idea. The first tree question in an interview is the same question: what do you do at this node, when do you go left, and when do you go right? The null check you write here later saves you from a `NullPointerException`.

A system like Amazon's could keep a catalog in this shape: one root category, then a left branch and a right branch. That is a public way to picture a tree. It is not a claim about a private Amazon catalog, and it is not a private Amazon number.

## 1. A binary tree

:::company
name: Amazon
hi: Ek system jaise Amazon ka category tree ek root se left branch aur right branch mein ja sakta hai. Yeh public tree idea hai, Amazon ka koi private number nahi.
en: A system like Amazon's could keep a category tree with one root, a left branch, and a right branch. This is a public tree idea, not a private Amazon number.
:::

:::steps
title: Category tree
subtitle: Like Amazon, a category sits at the root with a left and a right
nodes: Root | Left | Right
captions: top category | one branch | other branch
pill: ok | tree
step: 1. Root | The top category has no parent | focus: 0
step: 2. Two children | Each side holds a category or is null | focus: 1
step: 3. Right | This node is Right. Its role in the picture is other branch. | focus: 2
:::

### 1.1 Root and children

:::steps
title: Root and children
subtitle: Like a worked trace of Root and children
nodes: TreeNode | value | left | right
captions: start | check | result | edge
pill: ok | trace
step: 1. TreeNode | In a binary tree every node has one value, and at most two children: left and right. | focus: 0
step: 2. value | That limit is what the word binary means here. | focus: 1
step: 3. left | Three children are not allowed in this shape. | focus: 2
step: 4. right | Zero children are allowed too. | focus: 3
:::

In a binary tree every node has one value, and at most two children: left and right. That limit is what the word binary means here. Three children are not allowed in this shape. One child is allowed. Zero children are allowed too. A node with zero children can be called a leaf. In this tree, 4 is a leaf, and 3 is a leaf as well.

The root is 1. The root has no parent. Every other node has one parent. The parent of both 2 and 3 is 1. The parent of 4 is 2. The path to 4 is straight: from 1 to 2, then from 2 to 4. There is no direct link between 4 and 3. To go from 3 to 4 you would have to return to 1, then go to 2. The walk methods do not move toward a parent. They follow only left and right. Coming back up happens when the call returns.

Picture a small team. Node 1 is the lead. Nodes 2 and 3 report directly to 1. Node 4 reports only to 2. Node 3 has no junior under it. That organization chart is the tree of this chapter. In a meeting you might ask for the whole left team, or you might ask for the people who are one step away from the lead. Those are two different walks. The first question is depth-first. The second question is level order.

A system like Amazon's could use the same public shape for categories. The root is the whole catalog. One branch holds one group of categories. The other branch holds another group. A missing group is an empty seat, not a secret internal code.

`TreeNode` is a small class. `value` is a number. `left` and `right` are references to other nodes. The constructor sets only the value. Left and right start as null, because Java starts an unassigned reference field at null. `main` attaches the links later: `root.left = new TreeNode(2)`, then `root.right = new TreeNode(3)`, then `root.left.left = new TreeNode(4)`.

```text
      1
     / \
    2   3
   /
  4
```

That drawing is for your eyes. The program does not read the slashes. The program reads references on objects. The file name is `TreeWalks.java` because the public class is `TreeWalks`. `TreeNode` is not public. It is a helper class in the same file. The second file names its helper `TNode`, so both files can be compiled in the same folder. The shape is the same in both places.

Catch the difference from a list here. In a linked list the next node is one node, usually named `next`. In a tree the next step is not one node. Left is one path. Right is another path. Both can be empty. Both can be filled. In this tree both sides of 1 are filled, only the left of 2 is filled, and both sides of 3 and of 4 are empty.

### 1.2 Null means no child

Null means the reference does not point at a node. The right of 2 is null. Do not read that as "the right child has the value zero." Zero can be a real node whose value is 0. Null means the seat is empty. This tree has no zero value at all. The empty seats are: the right of 2, the left of 3, the right of 3, the left of 4, and the right of 4.

The first line of a walk is this. If the node is null, return. You cannot read the value of null. You cannot read the left of null. If you do, the program falls with a `NullPointerException`. Both depth-first methods begin with `if (n == null) return;`. Level order never puts null into the queue, so a node taken out of the queue is always a real node.

Picture a room in a building. There is no door on the right side of room 2. You do not knock on the wall and ask for a name inside. You turn back at once. The null check is that turn. Empty doors do not appear in the print. The output contains only 1, 2, 3, and 4.

> Remember: null means there is no child. Zero can be a number. Null is an empty reference. A walk returns at null. It does not print null.

Do not treat this as a small detail you can skip. Later, a binary search tree, a heap, and a graph will also need a signal for "there is no node here." Sometimes the signal is null, sometimes it is `-1`, and sometimes it is a very large number. The signal changes. The family of the meaning stays the same: there is no real thing here yet. In this chapter the signal is null.

## 2. Depth-first walks

:::company
name: Amazon
hi: Ek system jaise Amazon ka category tree ek branch ko poora padh kar phir doosri branch shuru kar sakta hai. Yeh depth-first walk hai, Amazon ka private number nahi.
en: A system like Amazon's could finish one category branch before it starts the next branch. That is a depth-first walk, not a private Amazon number.
:::

:::steps
title: Depth-first categories
subtitle: Like Amazon, one whole branch is finished first
nodes: Category | Left branch | Right branch
captions: current | finish this | then the other
pill: ok | order
step: 1. Preorder | Write the category, then the left branch, then the right branch | focus: 0
step: 2. Inorder | Finish the left branch, then write the category, then the right branch | focus: 1
step: 3. Right branch | This node is Right branch. Its role in the picture is then the other. | focus: 2
:::

### 2.1 Preorder

:::steps
title: Preorder
subtitle: Like a worked trace of Preorder
nodes: pre | StringBuilder | pre(n.left, sb) | pre(n.right, sb)
captions: start | check | result | edge
pill: ok | trace
step: 1. pre | Depth-first means you go down one path to the end, and you start the other path only after that end has arrived. | focus: 0
step: 2. StringBuilder | Preorder has three steps. | focus: 1
step: 3. pre(n.left, sb) | First write the value of the current node. | focus: 2
step: 4. pre(n.right, sb) | Then the whole left part. | focus: 3
:::

Depth-first means you go down one path to the end, and you start the other path only after that end has arrived. Preorder has three steps. First write the value of the current node. Then the whole left part. Then the whole right part. The left part is finished only when the left and the right inside it are finished too.

The `pre` method does exactly that. It returns on null. Otherwise it puts the value into a `StringBuilder`. If the builder already has text, it puts one space before the value. Then it calls `pre(n.left, sb)`. Then it calls `pre(n.right, sb)`. The method calls itself. That is recursion. On a small tree there is nothing to fear. The base case is null. At null the method does not call any further.

Walk the tree with a finger.

`pre(1)` writes 1, then goes left. `pre(2)` writes 2, then goes left. `pre(4)` writes 4. The left of 4 is null, so that call returns at once. The right of 4 is also null, so that call returns at once too. Now the right of 2 is null, and that call returns as well. Then `pre(3)` writes 3. Both children of 3 are null. The line is `1 2 4 3`.

The root came first because preorder writes a node before its children. 4 came before 3 because 4 lies on the left path, and the right path does not start until the whole left path is finished. 2 came before 4 because 2 is the parent of 4 and preorder writes the parent first. The call stack here is like a stack of plates. `pre(2)` sits on `pre(1)`, and `pre(4)` sits on `pre(2)`. When 4 returns, that plate is removed, and 2 tries its right child.

A space rule keeps the output clean. There is no space before the first value, because the builder length is zero then. There is one space between two values. There is no space after the last value, because the space is placed before a value, not after it. A separate `println` for every value would put each number on a new line. Here one walk is one line, so the values are joined in the builder and printed once. `StringBuilder` lives in `java.lang`, so this file does not import it.

A system like Amazon's could walk a category branch the same way: read the current category, finish the left group, then finish the right group. The print order is the walk rule. It is not a private catalog number.

### 2.2 Inorder

Inorder uses a different order. First the whole left part. Then the current node. Then the whole right part. The `in` method calls `in(n.left, sb)` first. The value is appended after that. Then the right. The null check is still the first line. Without it the program falls at the end of the left path.

Same tree, second order.

`in(1)` goes left first. 1 is not printed yet. `in(2)` also goes left first. The left of `in(4)` is null, then 4 is printed, then the right is null. Control returns to 2 and 2 is printed. The right of 2 is null. Control returns to 1 and 1 is printed. Then `in(3)` prints 3. The line is `4 2 1 3`.

4 is first this time because it is the leftmost leaf, and inorder writes the left side before the node. 1 is in the middle because its left part finished first. 3 is at the end because it is on the right. A parent lands in the middle when the left side is finished and the right side is still waiting.

These numbers are not a sorted line. `4 2 1 3` is not increasing order. This tree has no rule that says "the smaller value stays on the left." 2 is larger than 1, and it still hangs on the left of 1. Inorder here is only the name of a walk: left, node, right. In the next chapter a binary search tree makes this walk sorted, because the insert rule there will be built that way. Do not read this file as a sorted print.

There is a third depth-first order, postorder: left first, then right, then the node. That method is not in this file. On this tree the line would be `4 2 3 1`. The node is written when both children are finished. We stop at preorder and inorder here, because those are the two methods in the code.

The whole file is below. `main` builds the tree, builds two separate builders, runs `pre`, runs `in`, and then prints two lines. The two walks do not touch each other's builder.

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

The first line is preorder. The second line is inorder. In the terminal, run `javac TreeWalks.java` and then `java TreeWalks`. Write the class name. Do not write `.java` at run time. If the second line appears first, look at the order of the calls in `main`: `pre` first, then `in`.

## 3. Level order

:::company
name: Amazon
hi: Ek system jaise Amazon ka category tree ek level ke saare groups pehle dikha sakta hai, phir agla level. Yeh queue wala public idea hai, Amazon ka private number nahi.
en: A system like Amazon's could show every category on one level before the next level. That uses a queue, and it is not a private Amazon number.
:::

:::steps
title: One level at a time
subtitle: Like Amazon, every group on one level is shown together
nodes: Root | Near | Deeper
captions: first | children | next level
pill: ok | queue
step: 1. Queue | The category that entered the line first leaves first | focus: 0
step: 2. Left then right | 2 is written before 3, and 4 waits behind them | focus: 1
step: 3. Deeper | This node is Deeper. Its role in the picture is next level. | focus: 2
:::

### 3.1 A queue

:::steps
title: A queue
subtitle: Like a worked trace of A queue
nodes: ArrayDeque | add | addLast | removeFirst
captions: start | check | result | edge
pill: ok | trace
step: 1. ArrayDeque | Level order is not depth-first. | focus: 0
step: 2. add | A level is the line of nodes that are the same number of steps away from the root. | focus: 1
step: 3. addLast | The question is this: the near nodes first, then the far nodes, and inside one level from left to right. | focus: 2
step: 4. removeFirst | Whoever entered the line first leaves first. | focus: 3
:::

Level order is not depth-first. It moves by level. A level is the line of nodes that are the same number of steps away from the root. Level 0 has only 1. Level 1 has 2 and 3. Level 2 has only 4. The question is this: the near nodes first, then the far nodes, and inside one level from left to right.

A queue is a line. Whoever entered the line first leaves first. `ArrayDeque` is used here as a queue. `add` attaches at the back. `addLast` also attaches at the back. `removeFirst` takes from the front. A stack does the reverse: whoever arrived later leaves first. Level order does not want a stack, because we need the older level to finish before the newer level. The node we met first is the node we should write first.

`LevelOrder` starts by putting only the root into the queue. The loop runs until the queue is empty. Each time it takes one node from the front, writes its value, then attaches its left at the back if the left is not null, then the right. A null child never enters the queue. That is why `n.value` is safe inside the level-order loop. A node entered the queue only when it was a real node.

The import will be visible in this file. `ArrayDeque` and `Deque` live in `java.util`. `StringBuilder` is available again without an import. `Deque` is the type. `ArrayDeque` is one implementation of that type. You drive the queue with `add` and `removeFirst`. The array inside can grow. For four nodes that detail does not matter.

The depth-first methods did not need a separate queue, because the recursion call stack remembers "I am still in this lane." Level order needs that memory in the queue, because we do not go to the end of one lane. We move to the next level only when the whole current level has been taken out. The queue is that waiting line.

A system like Amazon's could show a catalog the same way: the root category first, then the categories one step away, then the categories one step deeper. Nearby groups appear before deeper groups. That is a public level-order idea, not a private Amazon number.

### 3.2 Left then right

:::steps
title: Left then right
subtitle: Like a worked trace of Left then right
nodes: 1 2 3 4 | 1 3 2 4 | sb.length() > 0 | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 2 3 4 | That is why 2 is printed before 3. | focus: 0
step: 2. 1 3 2 4 | 4 is deeper, but it is attached behind 3 in the queue. | focus: 1
step: 3. sb.length() > 0 | When 2 is processed, 3 is already standing in the line. | focus: 2
step: 4. 1 | That is why 3 is printed before 4. | focus: 3
:::

Left first, right after. That is why 2 is printed before 3. 4 is deeper, but it is attached behind 3 in the queue. When 2 is processed, 3 is already standing in the line. 4 joins behind it. That is why 3 is printed before 4. Preorder was the other way around: 4 before 3, because the whole left lane finishes first there. Both walks are correct. They ask different questions.

At the start the queue holds 1. After that the trace is this.

| Step | Taken out | Printed | Added at the back |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 2, then 3 |
| 2 | 2 | 2 | 4 |
| 3 | 3 | 3 | no child |
| 4 | 4 | 4 | no child |

At step 3 both children of 3 are null, so no new entry joins the queue. The 4 that joined at step 2 keeps waiting at the back. At the end the line is `1 2 3 4`. Three levels land on one line, with no separate marker between levels. This chapter wants only the visit order. It does not print the level number by itself.

If you reverse left and right, meaning the right enters the queue first and the left after it, the line becomes `1 3 2 4`. After 1, 3 leaves first, then 2, and 4 joins when 2 leaves. The code does not do that. The code checks left first, then right. In an interview you have to say this order, because "level order" promises left to right when you insert the left child first.

`sb.length() > 0` is the same space rule as in preorder. The first value, `1`, is written with no space. Each later value is preceded by one space. The output is a single line.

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

`q.add(root)` is the first entry. In `ArrayDeque`, `add` attaches at the tail, the same way `addLast` does. Inside the loop the code writes `addLast` for the children. Both keep the new node at the back in this program. `removeFirst` always takes the oldest entry. In this small tree the queue never holds more than two nodes: sometimes `2` and `3`, sometimes `3` and `4`. In a large file the queue can be as wide as a whole level. Here the width of level 1 is 2.

Compile with `javac LevelOrder.java` and run with `java LevelOrder`. The first file printed two lines. This file prints one line. Do not stack the two outputs on top of each other as if they were the same walk. `1 2 4 3` is depth-first preorder. `1 2 3 4` is level order. The difference is only the place of 4 and 3, and that difference is the lesson of this chapter.

## Complexity

On a four-node tree, preorder, inorder, and level order write each node once. The time is `O(n)`. With `n` nodes, none of the `n` values stays hidden. On a null child the method returns at once. Those null calls can outnumber the nodes, and they are still `O(n)`, because each node has two child links.

The space depends on the walk. Preorder and inorder use a recursion stack of the height `h`. On a balanced tree `h` is near `log n`. On a long chain `h = n`, so the stack is `O(n)`. Level order keeps the width of the current level in the queue. A full level can have width `O(n)`. On an empty tree all three walks write an empty line. On a single root all three write that one number.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Preorder / inorder | `O(n)` | `O(h)` | Each node once. The stack is the height. A chain is `O(n)`. |
| Level order | `O(n)` | `O(w)` | The queue keeps the current level. `w` is the width, worst `O(n)`. |
| Null checks | `O(n)` | `O(1)` | Two links per node. They do not form a bigger class on their own. |
| Empty tree or one root | `O(1)` | `O(1)` | An empty line, or one number. The loop practically does not run. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/). Recursive is `O(n)` time and `O(h)` space. An empty tree is an empty list.
2. [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/). DFS is `O(n)`. An empty tree has depth `0`. One node has depth `1`.
3. [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/). BFS is `O(n)` time and `O(w)` space. Keep the levels as separate lists.
4. [Same Tree](https://leetcode.com/problems/same-tree/). Walk both together in `O(n)`. Both the null and the value must match.
5. [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/). Each node once, `O(n)`. An empty tree stays null.
6. [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/). Height at each node is `O(n)` total, if you do not recompute height from scratch. The edge count is not the node count.
7. [Path Sum](https://leetcode.com/problems/path-sum/). DFS is `O(n)`. Check the target only at a leaf. Values can be negative.
## Summary

- **1. A binary tree.** In a binary tree every node has one value, and at most two children: left and right.
- **2. Depth-first walks.** Depth-first means you go down one path to the end, and you start the other path only after that end has arrived.
- **3. Level order.** A level is the line of nodes that are the same number of steps away from the root.
- null means there is no child. Zero can be a number. Null is an empty reference. A walk returns at null. It does not print null.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Who is the root of this tree, and who is the parent of 4?

:::answer
Start from the sample in the question. The left child of 1 is 2, and the right child of 1 is 3. This drawing has no edge that climbs from a child back to a parent. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. The right child of 2 is null. What is the difference between null and the value 0?

:::answer
Start from the sample in the question. In a binary tree every node has one value, and at most two children: left and right. That limit is what the word binary means here. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why is preorder `1 2 4 3`? Why does 4 come before 3?

:::answer
Start from `1 2 4 3`. The root came first because preorder writes a node before its children. 4 came before 3 because 4 lies on the left path, and the right path does not start until the whole left path is finished. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is 4 printed first in inorder?

:::answer
Start from the sample in the question. In a binary tree, what do the root and the children mean, and why does null mean an empty seat? In a depth-first walk, why do preorder and inorder print different orders? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does 3 come before 4 in level order?

:::answer
Start from the sample in the question. Whoever entered the line first leaves first. A stack does the reverse: whoever arrived later leaves first. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. If you remove `if (n == null) return;`, where can `pre` fall?

:::answer
Start from `if (n == null) return;`, `pre`. If you do, the program falls with a `NullPointerException`. Both depth-first methods begin with `if (n == null) return;`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. If you put the right child into the queue before the left child, what level-order line do you get?

:::answer
Start from the sample in the question. `LevelOrder` starts by putting only the root into the queue. Each time it takes one node from the front, writes its value, then attaches its left at the back if the left is not null, then the right. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

On paper, build a new binary tree. The root is 10. The left of 10 is 20 and the right of 10 is 30. The left of 30 is 40. Node 20 has no child. Node 40 has no child. Write the preorder, the inorder, and the level order of this shape yourself, before you run a program. Then change the values in `TreeWalks` and `LevelOrder` to this new shape and run them. Match the three outputs with your paper.

In preorder, 10 should come first, then the left value 20, then the right side: 30 and the left child of 30, which is 40. That means the line `10 20 30 40`. Inorder writes the left side first, so 20 comes first, then 10, then 40 before 30, then 30. That means `20 10 40 30`. Level order should be `10 20 30 40`, because 20 and 30 are on the same level and 40 waits behind them on the next level. If any line comes out different, trace that walk with your finger again. Do not let a null child get printed, and keep a space only between two numbers.

## Q&A

:::qa
What is the difference between a binary tree and a simple linked list?
---
In a linked list every node has one next node in front of it. In a tree every node has two seats, left and right. Both seats can be empty. In this chapter both seats of 1 are filled, and only the left seat of 2 is filled. That is why a walk has to look at two paths at every node, not one.

If you keep moving forward on a list, you get one order. In a tree the order is built by your rule. Preorder writes the node first. Inorder writes the node after the left side. Level order uses a queue and writes the nearer nodes first. The data can be the same. The print can still be different.
:::

:::qa
Why do preorder and inorder print different orders?
---
Both methods run on the same tree and keep the same null check. The difference is only where the value is written. `pre` writes the value first, then the left, then the right. `in` runs the whole left side first, then writes the value, then the right. That is why 1 is the start of preorder and lands in the middle of inorder.

4 comes after 2 in preorder, because the parent is written first. In inorder, 4 comes before 2, because the left side finishes first. 3 is near the end in both, because it is on the right and the right starts last. Read the two methods together. Do not memorize only the output.
:::

:::qa
Why does level order use a queue?
---
Level order wants the nodes that are near the root first, and the nodes that are farther away later. A queue keeps that order. The root enters the line first, so it leaves first. Its children attach at the back, so they arrive in the next level. A child that was attached later leaves after the siblings of its parent. That is why 4 comes after 3.

The recursion stack was enough for depth-first search, because there we go down one path. Level order does not get stuck in one path. It finishes a level from the side. If you try the same job with a stack, the later node comes out first and the level breaks. In this file `removeFirst` and `addLast` keep that line.
:::

:::qa
Why do we not print a null child?
---
Null is not a node. It has no value. `pre` and `in` return at once on null, so `n.value` never runs on it. Level order never calls `addLast` on null. Both styles keep the empty seat out of the output. This tree has five empty seats, and no number for them appears in the output.

If you remove the null check, `n.value` on the first empty seat will crash the program. You will get a `NullPointerException`. Comparing with zero does not catch this bug either, because null is not zero. The check is on the reference: `n == null`.
:::

:::qa
Why is the inorder of this tree not sorted?
---
Inorder means left, then the node, then right. It gives sorted numbers only when the rule that built the tree was "the smaller value went left and the larger value went right." The tree in this chapter did not follow that rule. 2 is larger than 1, and it is still on the left of 1. The walk only reads the shape. It does not sort the numbers.

That is why the second line is `4 2 1 3`. That line is correct when you are reading the walk. Do not call it a sorted tree. In the next chapter, insert will build that rule, and inorder there will give an increasing line such as `1 2 5 8`. The tool stays the same. The promise will be new.
:::

:::qa
Why does changing the queue order of left and right change level order?
---
A queue takes values out in the same order you put them in. The code puts the left child in first, then the right child. The children of 1 therefore become 2 and then 3. If you put the right child in first, 3 leaves after 1, then 2. 4 enters the queue when 2 leaves, so it comes after 2. The line becomes `1 3 2 4`.

The usual promise of level order is left to right. That promise is the order of the two `if` lines in the code. If you swap left and right in the drawing, the tree itself changes. If you change only the order of `addLast`, the tree stays the same and the print changes. Keep those two changes separate.
:::
