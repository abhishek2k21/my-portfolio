---
title: Interview Patterns
slug: interview-patterns
section: dsa
description: Pick two pointers or a window from the shape of the problem, and a small clue-to-tool map.
tags: [patterns, interviews]
---

## Why it matters

A pattern is the name of a shape you have already solved. In an interview a new question often sits on an old shape. The first job is not to write a loop. The first job is to read the clue, then name the tool for that clue. The tool is the chapter where this shape first became code.

Abhishek, you have already read Two Pointers, Sliding Window, Binary Search, Stack, Graphs BFS/DFS, Shortest Path, Tries, and Dynamic Programming. Backtracking is in the previous chapter now. This chapter does not bring a new data structure. There are two solved sketches, both in one file. The third file is a small map: the clue string goes in, and the name of the tool comes out.

## Definition

An interview pattern is the shape of the input, not the costume of the last problem you solved. A sorted pair suggests two pointers. A fixed-size segment suggests a sliding window. A prefix of a word suggests a trie. The fewest hops on an unweighted graph suggests breadth-first search. You name the shape, then you name the cost, then you write the code.

## Example

Brute force tries the pattern you remember first and hopes the sample passes. The better step restates the clue in one line: sorted, window, prefix, hops, overlapping subproblems. The optimal step is the tool that matches that clue, with a time and a space you can defend. PatternPick and PatternMap in this chapter are that naming, on purpose, before any longer solution.

#### 2.2 Fixed window

```java PatternPick.java run
public class PatternPick {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 4, 7};
        int i = 0, j = a.length - 1, target = 6;
        String pair = "none";
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) { pair = i + "+" + j; break; }
            if (sum < target) i++;
            else j--;
        }
        System.out.println("two-pointers " + pair);
        int[] b = {2, 1, 5, 1, 3};
        int k = 3, sum = 0;
        for (int t = 0; t < k; t++) sum += b[t];
        int best = sum;
        for (int t = k; t < b.length; t++) {
            sum += b[t] - b[t - k];
            if (sum > best) best = sum;
        }
        System.out.println("sliding-window " + best);
    }
}
```

**Expected output**

```output
two-pointers 1+2
sliding-window 9
```

#### 3.1 Four clues

```java PatternMap.java run
public class PatternMap {
    static String tool(String clue) {
        if (clue.equals("sorted-pair")) return "two pointers";
        if (clue.equals("k-window")) return "sliding window";
        if (clue.equals("prefix-word")) return "trie";
        if (clue.equals("shortest-hops")) return "bfs";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(tool("sorted-pair"));
        System.out.println(tool("prefix-word"));
        System.out.println(tool("shortest-hops"));
    }
}
```

**Expected output**

```output
two pointers
trie
bfs
```

#### 3.2 What to do when the clue is new

> Remember this: first the name of the clue, then the tool. Two pointers on a sorted pair. A sliding window on a fixed `k`. A trie on a prefix. BFS on the shortest hops. Dynamic programming when a smaller answer keeps coming back. Binary search when one value is in a sorted array. A stack when the last open bracket must close first.
## Dry run

PatternPick uses {1, 2, 4, 7} and target 6. The ends move until index 1 and index 2 sum to 6, so the first line is two-pointers 1+2. The same file then runs the window sum on {2, 1, 5, 1, 3} with width 3 and prints sliding-window 9. PatternMap prints two pointers for the clue sorted-pair, trie for prefix-word, and bfs for shortest-hops. If your mouth says a different tool, stop and reread the clue.

## Common mistakes

- Naming a pattern because the title sounds familiar. The clue is in the input, not the title.
- Skipping the cost. A correct tool with a hidden O(n²) is not the answer they asked for.
- Mixing two pointers with a sliding window. Ends that walk toward each other are not a fixed width.
- Starting to code before the base case, the empty input, and the single-element input have a sentence each.

## Summary

- **1. Name the shape first.** A clue is the small piece hidden in the sentence of the question.
- **2. Two solved sketches.** Two indexes are needed whose values add up to `6`.
- **3. A pocket list.** The `tool` method of PatternMap knows four clues.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** An empty array stays `none`. One element cannot form a complement, so it stays `none`. Two equal values work when the target is their double, using the first index. A negative value stays in the map as itself. A sorted array can use two pointers and `O(1)` extra space.

## Practice

1. On the array `1, 2, 4, 7` and target `6`, at which indexes do `i` and `j` stop? What are the values there? In the print, is `1+2` the indexes or the values?

:::answer
**Answer:** `i` and `j` stop at indexes `1` and `2`. The values there are `2` and `4`. In the print, `1+2` is the indexes, not the values. First `1+7 = 8`, so `j` decreases. Then `1+4 = 5`, so `i` increases.

```java Dsa23Q1.java run
public class Dsa23Q1 {
    public static void main(String[] args) {
        // the printed 1+2 is the indexes, while 2 and 4 are the values
        int[] a = {1, 2, 4, 7};
        int i = 0, j = a.length - 1, target = 6;
        String pair = "none";
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) { pair = i + "+" + j; break; }
            if (sum < target) i++;
            else j--;
        }
        System.out.println(i);
        System.out.println(j);
        System.out.println(a[i]);
        System.out.println(a[j]);
        System.out.println(pair);
    }
}
```

**Expected output**

```output
1
2
2
4
1+2
```
:::

2. When the first sum is `8`, why does `j` decrease, and when the second sum is `5`, why does `i` increase?

:::answer
**Answer:** The first sum `8` is larger than target `6`, so `j` moves from `3` to `2`. The second sum `5` is smaller, so `i` moves from `0` to `1`. `a[3]` is the value `7`, which is too big, so the right side decreases.

```java Dsa23Q2.java run
public class Dsa23Q2 {
    public static void main(String[] args) {
        // too big moves j left; too small moves i right
        int[] a = {1, 2, 4, 7};
        int i = 0, j = 3, target = 6;
        int first = a[i] + a[j];
        j--;
        int second = a[i] + a[j];
        i++;
        System.out.println(first);
        System.out.println(j);
        System.out.println(second);
        System.out.println(i);
    }
}
```

**Expected output**

```output
8
2
5
1
```
:::

3. What are the sums of the windows `2, 1, 5`, then `1, 5, 1`, then `5, 1, 3`? Which window is the best `9`?

:::answer
**Answer:** The sums are `8`, `7`, and `9`. The best `9` is the window `5, 1, 3`. `2+1+5 = 8`. The slide `8+1-2 = 7` is the window `1, 5, 1`. The slide `7+3-1 = 9` is the window `5, 1, 3`.

```java Dsa23Q3.java run
public class Dsa23Q3 {
    public static void main(String[] args) {
        // the best 9 is the last window, 5 + 1 + 3
        int[] b = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = b[0] + b[1] + b[2];
        System.out.println(sum);
        sum += b[3] - b[0];
        System.out.println(sum);
        sum += b[4] - b[1];
        System.out.println(sum);
        System.out.println(b[2] + "," + b[3] + "," + b[4]);
    }
}
```

**Expected output**

```output
8
7
9
5,1,3
```
:::

## Interview Q&A

:::qa
What is the difference between Big O and an exact step count?
---
An exact count says how many times the body ran at this `n`. In `OpCount` those numbers are `4` and `16`. Big O is the family name of that count when `n` is large.
:::

:::qa
When is a prefix sum better than a simple loop?
---
When many ranges are asked on the same array. The build happens once in `O(n)`. Each range after that is one subtraction. Without a prefix, every range runs its own loop.
:::

:::qa
How would you explain char minus 'a' in an interview?
---
A `char` is a number. Lowercase letters are encoded one after another. If you treat `'a'` as zero, then `'b'` is one and `'z'` is twenty-five. That same number becomes the array index.
:::

:::qa
What is the difference between recursion and a loop when both can give the same answer?
---
A loop changes the value inside one frame. Recursion builds a new frame for every smaller question and waits. Factorial and digit sum can both be done with a loop.
:::

:::qa
Why is bubble sort called O(n^2) when the tail gets smaller on every pass?
---
The saving from the tail drops the constant and the smaller terms. The comparisons are still about `n + (n - 1) + ... + 1`. The large term of that sum is `n^2`.
:::

:::qa
When is binary search faster than a linear scan, and when is it not?
---
On a sorted array, and on a large `n`, it is faster, because each check removes half. On a million items the checks are around twenty. A linear scan looks at every slot.
:::

:::qa
How does a pair sum come out of two pointers on a sorted array?
---
The left pointer sits on the smallest remaining number and the right pointer sits on the largest.
:::

:::qa
Why is the old sum not added again in a fixed window?
---
The next window differs from the old window in only two places. One new number arrives from the right. One old number leaves from the left. The middle numbers are in both windows.
:::

:::qa
Why does the map in two sum remember a number by its index?
---
The question is a sum of values, but the print asks for indexes. The sum of `2` and `7` is `9`, and the program writes `0,1`.
:::

:::qa
Why does a linked list have no index like an array?
---
Each node knows only its own number and a reference to the next node. It does not have a line of slots, so there is no place to write `head[2]`.
:::

:::qa
How does a stack keep last in, first out?
---
`push` puts the new thing on top. `pop` removes from the top. The thing that arrived last is the thing that leaves first.
:::

:::qa
How does a queue keep first in, first out?
---
A new number joins at the back with `addLast`. A number leaves from the front with `removeFirst`.
:::

:::qa
What is the difference between a binary tree and a simple linked list?
---
In a linked list every node has one next node in front of it. In a tree every node has two seats, left and right. Both seats can be empty.
:::

:::qa
What does the order rule of a binary search tree say?
---
At every node, a key smaller than it lives in the left tree. A key that is not smaller lives in the right tree.
:::

:::qa
Why does the smallest value come out of a min-heap first?
---
In a min-heap a parent is smaller than or equal to its children. That is why the root is the smallest value in the whole heap. `poll` takes out that root.
:::

:::qa
What does an adjacency list store?
---
The index of the outer list is the node. The inner list is the neighbours of that node. In this graph `g.get(0)` holds `1` and `2`, and `g.get(3)` holds `1` and `2`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
3. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
4. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
6. [Merge Intervals](https://leetcode.com/problems/merge-intervals/) — Medium
