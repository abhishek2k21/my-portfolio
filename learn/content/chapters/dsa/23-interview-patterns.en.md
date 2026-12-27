---
title: Interview Patterns
slug: interview-patterns
section: dsa
description: Pick the right tool from the shape of the problem with a 15-pattern clue-to-chapter decision table and PatternMap.
tags: [patterns, interviews]
---

## Why it matters

A pattern is the name of a shape you have already solved, and in an interview, a new question often sits on top of an old shape. Your first job is not to write a loop—it is to read the clue and name the tool from the chapter where that shape first became code.

This chapter adds no new data structure: one file holds two sketches, and a second file maps a clue string to a tool name. Where you'll see this in a real job: name the old shape before you write the new code.

## Definition

An interview pattern is the shape of the input, not a costume from the last problem. A sorted pair points to two pointers, a fixed segment points to a sliding window, a prefix points to a trie, and the fewest hops point to breadth-first search. Name the shape first, then the cost, then write the code. For example, on sorted `1, 2, 4, 7` with target `6`, the two pointers stop at indexes `1` and `2`.

## Example

Brute force tries whatever pattern you remember and hopes the sample passes. A better step restates the clue in one line—sorted, window, prefix, hops, or overlapping subproblems—and the optimal step picks the tool that matches that clue with a time and space complexity you can defend. `PatternPick` and `PatternMap` show that naming before writing any longer solution.

#### 1.1 Fixed window

On `{1, 2, 4, 7}` with target `6`, `1+7` is too big and `1+4` is too small, so `2+4` stops at indexes `1` and `2`; the output `1+2` shows those indexes, while the values are `2` and `4`. The sliding window on `{2, 1, 5, 1, 3}` with width `3` moves through sums `8`, `7`, and `9`, adding only the new right value and dropping the old left value.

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

#### 2.1 Fifteen-pattern clue map

`PatternMap` encodes the 15-pattern decision table below: given a clue string (such as `sorted-pair`, `k-window`, `stream-median`, `connected-groups`, `topo-order`, or `dp-states`), it returns the matching tool, or `restate the clue` if unknown.

```java PatternMap.java run
public class PatternMap {
    static String tool(String clue) {
        if (clue.equals("cycle-list")) return "fast & slow pointers (ch10)";
        if (clue.equals("intervals")) return "sorting in ch05 + greedy in ch18; interval merge explained here";
        if (clue.equals("top-k")) return "size-K heap (ch15)";
        if (clue.equals("stream-median")) return "problem list in ch15; two-heap technique explained here";
        if (clue.equals("monotonic")) return "monotonic stack (ch11)";
        if (clue.equals("index-swap")) return "problem list in ch02; cyclic-sort swap explained here";
        if (clue.equals("prefix-hash")) return "hashing / prefix sum (ch02/ch09)";
        if (clue.equals("sorted-pair")) return "two pointers (ch07)";
        if (clue.equals("k-window")) return "sliding window (ch08)";
        if (clue.equals("answer-space")) return "binary search on answer";
        if (clue.equals("shortest-hops")) return "bfs / dfs (ch16)";
        if (clue.equals("topo-order")) return "topological sort";
        if (clue.equals("connected-groups")) return "union-find";
        if (clue.equals("dp-states")) return "dynamic programming (ch20)";
        if (clue.equals("prefix-word")) return "trie (ch21)";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // sample lookups across the 15-pattern table
        System.out.println(tool("sorted-pair"));
        System.out.println(tool("stream-median"));
        System.out.println(tool("topo-order"));
        System.out.println(tool("dp-states"));
    }
}
```

**Expected output**

```output
two pointers (ch07)
problem list in ch15; two-heap technique explained here
topological sort
dynamic programming (ch20)
```

#### 2.2 Capstone clue-to-tool decision table

Always name the clue before picking the tool. This 15-row decision table maps every clue in `PatternMap` 1-to-1 to its tool and chapter:

| Signal words / Clue | Tool | One-line why | Chapter |
|---|---|---|---|
| Cycle, middle node, duplicate in linked list (`cycle-list`) | Fast & slow pointers | Two speeds (`1x` and `2x`) detect loops or midpoints in `O(1)` space | [Linked List (ch10)](../linked-list/) |
| Overlapping time slots, meeting ranges (`intervals`) | Sorting + greedy intervals | Sort by start time and merge overlapping ends in `O(n log n)` | [Sorting (ch05)](../sorting/) + [Greedy (ch18)](../greedy/) (interval merge explained here) |
| Top K, Kth largest/smallest (`top-k`) | Size-`K` heap | A size-`K` heap tracks top-`K` elements in `O(n log K)` | [Heap/Priority Queue (ch15)](../heap-priority-queue/) |
| Running median from a data stream (`stream-median`) | Two heaps (max-heap + min-heap) | A max-heap for the lower half and min-heap for the upper half give `O(1)` median | [Heap/Priority Queue (ch15)](../heap-priority-queue/) (problem list in ch15; two-heap technique explained here) |
| Next greater/smaller, histogram, spans (`monotonic`) | Monotonic stack | Popping dominated items visits each element once (`O(n)`) | [Stack (ch11)](../stack/) |
| Numbers `1..n` or `0..n`, missing/duplicate (`index-swap`) | In-place array index swap | Placing `x` at index `x - 1` runs in `O(n)` time, `O(1)` space | [Arrays (ch02)](../arrays/) (problem list in ch02; cyclic-sort swap explained here) |
| Pair/subarray sum `k`, frequency count (`prefix-hash`) | Hashing / Prefix sum | A prefix array or map looks up prior sums in `O(1)` | [Arrays (ch02)](../arrays/) / [Hashing (ch09)](../hashing/) |
| Sorted pair, palindrome, partition (`sorted-pair`) | Two pointers | Left and right ends walk inward in `O(n)` | [Two Pointers (ch07)](../two-pointers/) |
| Contiguous subarray/substring of size `k` or constraint (`k-window`) | Sliding window | Expanding right and shrinking left runs in `O(n)` | [Sliding Window (ch08)](../sliding-window/) |
| Minimize max / maximize min, monotonic feasibility (`answer-space`) | Binary search on answer | Binary searching the answer space with `check(mid)` takes `O(log R * n)` | [Binary Search on Answer](../binary-search-on-answer/) |
| Shortest unweighted path, grid/graph traversal (`shortest-hops`) | BFS / DFS | BFS finds shortest hops; DFS explores connected components | [Graphs (ch16)](../graphs-bfs-dfs/) |
| Prerequisites, dependency ordering in a DAG (`topo-order`) | Topological Sort | Kahn's algorithm orders nodes by indegree `0` in `O(n + e)` | [Topological Sort](../topological-sort/) |
| Dynamic connectivity, grouping components (`connected-groups`) | Union-Find | Path compression + rank merges and queries groups in `O(α(n))` | [Union-Find](../union-find/) |
| Overlapping subproblems, count ways, min/max cost (`dp-states`) | Dynamic Programming | Smaller subproblems are solved once and reused from a table | [Dynamic Programming (ch20)](../dynamic-programming/) |
| Prefix search, autocomplete, word dictionary (`prefix-word`) | Trie | Characters share prefix paths for `O(length)` lookup and prefix walks | [Tries (ch21)](../tries/) |

#### 2.3 Three capstone-only techniques

Three rows above point to problem lists in earlier chapters whose exact technique is summarized here:
- **Interval merge (`intervals`):** Sort intervals by start time in `O(n log n)`, keep a current interval, and whenever `next[0] <= cur[1]`, merge them with `cur[1] = Math.max(cur[1], next[1])`.
- **Two-heap stream median (`stream-median`):** Store the smaller half in a max-heap and the larger half in a min-heap, rebalance after each push so their sizes differ by at most `1`, and read the median from the heap top(s) in `O(1)`.
- **Cyclic-sort index swap (`index-swap`):** For values in `1..n`, while `a[i]` is not at `a[a[i] - 1]`, swap `a[i]` into slot `a[i] - 1` (`O(n)` total swaps, `O(1)` extra space), then scan once to spot any missing or duplicate value.

## Dry run

`PatternPick` uses `{1, 2, 4, 7}` and target `6`.
The ends move until index `1` and index `2` sum to `6`.
The first line is `two-pointers 1+2`.
The same file then runs a window of width `3` on `{2, 1, 5, 1, 3}`.
The second line is `sliding-window 9`.
`PatternMap` maps clues across the 15-pattern table: `sorted-pair` to two pointers (`ch07`), `stream-median` to two heaps (`ch15`), `topo-order` to topological sort, and `dp-states` to dynamic programming (`ch20`).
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
- **Map.** `PatternMap` and the 15-pattern table map every input clue 1-to-1—from two pointers (`ch07`), sliding window (`ch08`), and two-heap median (`ch15`) to Graphs (`ch16`), Topological Sort, Union-Find, DP (`ch20`), and Trie (`ch21`)—to its tool and chapter.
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

3. On a new input `{3, 1, 4, 1, 5}` with `k = 2`, what is the best sliding-window sum, and on `{1, 3, 5, 8}` with target `9`, where do the two pointers stop?

:::answer
**Answer:** On `{3, 1, 4, 1, 5}` with `k = 2`, the window sums are `4`, `5`, `5`, and `6`, so the best sum is `6` (`1 + 5`). On sorted `{1, 3, 5, 8}` with target `9`, `1 + 8 = 9` matches on the first step at indexes `0` and `3`.

```java Dsa23Q3.java run
public class Dsa23Q3 {
    public static void main(String[] args) {
        // new input: k=2 window on {3,1,4,1,5} and two-pointers on {1,3,5,8} target 9
        int[] b = {3, 1, 4, 1, 5};
        int sum = b[0] + b[1];
        int best = sum;
        for (int t = 2; t < b.length; t++) {
            sum += b[t] - b[t - 2];
            if (sum > best) best = sum;
        }
        System.out.println(best);
        int[] a = {1, 3, 5, 8};
        int i = 0, j = a.length - 1;
        while (i < j) {
            int s = a[i] + a[j];
            if (s == 9) { System.out.println(i + "+" + j); break; }
            if (s < 9) i++;
            else j--;
        }
    }
}
```

**Expected output**

```output
6
0+3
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
