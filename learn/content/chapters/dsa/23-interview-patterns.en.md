---
title: Interview Patterns
slug: interview-patterns
section: dsa
description: Pick two pointers or a window from the shape of the problem, and a small clue-to-tool map.
tags: [patterns, interviews]
---

## Why it matters

A pattern is the name of a shape you have already solved.
In an interview a new question often sits on an old shape.
The first job is not to write a loop.
The first job is to read the clue.
Then name the tool for that clue.
The tool is the chapter where this shape first became code.

This chapter adds no new data structure.
One file holds two sketches.
A second file maps a clue string to a tool name.
Where you'll see this in a real job: name the old shape before you write the new code.

## Definition

An interview pattern is the shape of the input.
It is not a costume from the last problem.
The English term is pattern.
A sorted pair means two pointers, a fixed segment means a window, a prefix means a trie, and the fewest hops mean breadth-first search.
Name the shape, then the cost, then the code.
A tiny example is sorted `1, 2, 4, 7` with target `6`, stopping at indexes `1` and `2`.

## Example

Brute force tries the pattern you remember and hopes the sample passes.
The better step restates the clue in one line.
Sorted, window, prefix, hops, or overlapping subproblems.
The optimal step is the tool that matches that clue.
The time and the space should be ones you can defend.
`PatternPick` and `PatternMap` are that naming, before any longer solution.

#### 2.2 Fixed window

On `{1, 2, 4, 7}` with target `6`, `1+7` is too big, `1+4` is too small, and `2+4` stops at indexes `1` and `2`.
The print `1+2` is those indexes.
The values are `2` and `4`.
The window on `{2, 1, 5, 1, 3}` with width `3` moves `8`, then `7`, then `9`.
Only the new right value comes in, and the old left value leaves.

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

`PatternMap` knows four clues.
The tool for `sorted-pair` is two pointers.
The tool for `k-window` is a sliding window.
The tool for `prefix-word` is a trie.
The tool for `shortest-hops` is bfs.
On an unknown clue the method returns `restate the clue`.
`main` prints three clues.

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

Name the clue before the tool.
A sorted pair uses two pointers.
A fixed `k` uses a window.
A prefix uses a trie.
The shortest hops use BFS.
A repeated smaller answer uses dynamic programming.

## Dry run

`PatternPick` uses `{1, 2, 4, 7}` and target `6`.
The ends move until index `1` and index `2` sum to `6`.
The first line is `two-pointers 1+2`.
The same file then runs a window of width `3` on `{2, 1, 5, 1, 3}`.
The second line is `sliding-window 9`.
`PatternMap` prints two pointers for `sorted-pair`, trie for `prefix-word`, and bfs for `shortest-hops`.
If your mouth names a different tool, stop and read the clue again.

## Common mistakes

- Naming a pattern because the title sounds familiar. The clue is in the input, not in the title.
- Skipping the cost. A correct tool with a hidden `O(n²)` is not the answer they asked for.
- Mixing two pointers with a sliding window. Ends that walk toward each other are not a fixed width.
- Starting the code before the base case, the empty input, and the one-element input each have a sentence.

## Summary

- **Name the shape.** The clue is the shape of the input, not the name in the title.
- **Two pointers.** On sorted `{1, 2, 4, 7}`, target `6` is found at indexes `1` and `2`.
- **Window.** At width `3` the sums are `8`, `7`, and `9`, and the best window is `5, 1, 3`.
- **Map.** The tools for `sorted-pair`, `prefix-word`, and `shortest-hops` are two pointers, a trie, and bfs.
- **Cost.** Say the time and the space with the tool, or a hidden `O(n²)` stays hidden.

On the next question, name the clue first.

## Practice

1. On the array `1, 2, 4, 7` and target `6`, at which indexes do `i` and `j` stop? What are the values there? Is the print `1+2` indexes or values?

:::answer
**Answer:** `i` and `j` stop at indexes `1` and `2`, where the values are `2` and `4`. The print `1+2` is the indexes. `1+7` is too big, `1+4` is too small, and `2+4` matches.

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

2. Why does `j` decrease when the first sum is `8`, and why does `i` increase when the second sum is `5`?

:::answer
**Answer:** The sum `8` is above `6`, so `j` moves from `3` to `2`. The sum `5` is below `6`, so `i` moves from `0` to `1`. A large sum moves the right end, and a small sum moves the left end.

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
**Answer:** The sums are `8`, then `7`, then `9`. The best `9` is the window `5, 1, 3`. Each slide adds the new right value and drops the old left value.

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
An exact count is how many times the body ran for this n. Big O is the family of that count as n grows. A small n can change the number. It does not change the family.
:::

:::qa
When is a prefix sum better than a plain loop?
---
Use it when many ranges share one array. The build is once, in O(n). Each later range is one subtraction. A single range does not need the extra array.
:::

:::qa
How would you explain char minus 'a' in an interview?
---
A char is a number. The small letters sit in order. If a is zero, b is one and z is twenty-five. That gap is the index in a trie array.
:::

:::qa
What is the difference between recursion and a loop when both can give the same answer?
---
A loop changes one frame. Recursion makes a new frame for each smaller question. Factorial can be a loop. Keep recursion when the problem is already split.
:::

:::qa
Why is bubble sort called O(n^2) when the tail gets shorter on every pass?
---
A shorter tail only drops the small terms. The sum n + (n - 1) + ... + 1 still has n squared as its large term. The family stays O(n squared).
:::

:::qa
When is binary search faster than a linear scan, and when is it not?
---
On a sorted array, each check throws away half. A linear scan looks at every slot. If the array is not sorted, binary search can be wrong.
:::

:::qa
How does a pair sum come out of two pointers on a sorted array?
---
Left sits on the small end and right sits on the large end. A small sum moves left forward. A large sum moves right back. Here 2 + 4 stops on 6.
:::

:::qa
Why is the old window sum not added again in a fixed window?
---
The next window changes in two places only. A new value comes in on the right. An old value leaves on the left. The middle stays, so add the new and drop the old.
:::

:::qa
Why does the map in two sum remember a number by its index?
---
The print asks for indexes, not only values. The map key is the number. The map value is its place. The 1+2 in this file is indexes too.
:::

:::qa
Why does a linked list not have an index like an array?
---
A node holds its number and the next node. There is no line of slots, so head at 2 cannot be written. Walk forward when you need a place.
:::

:::qa
How does a stack keep last in, first out?
---
Push puts the new item on top. Pop takes from the top. The last item in leaves first. A middle item waits until the top is clear.
:::

:::qa
How does a queue keep first in, first out?
---
A new number joins at the back. An old number leaves at the front. First in is first out. Breadth-first search uses this so near nodes come first.
:::

:::qa
What is the difference between a binary tree and a simple linked list?
---
A list node has one next node. A tree node has a left seat and a right seat. Either seat can be empty. A list is a line. A tree branches.
:::

:::qa
What does the order rule of a BST say?
---
A smaller key belongs on the left. A key that is not smaller belongs on the right. The rule holds at every node. An inorder walk writes sorted keys.
:::

:::qa
Why does the smallest item come out of a min-heap first?
---
A parent is smaller than or equal to its children, so the root is the smallest. Poll removes that root. The new root restores the same rule.
:::

:::qa
What does an adjacency list hold?
---
The outer index is the node. The inner list holds its neighbours. The neighbours of 0 are 1 and 2. Without a direct edge, 3 is not in that list.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
3. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
4. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
6. [Merge Intervals](https://leetcode.com/problems/merge-intervals/) — Medium
