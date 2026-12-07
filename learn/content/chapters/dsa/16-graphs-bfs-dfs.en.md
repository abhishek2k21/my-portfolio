---
title: Graphs BFS/DFS
slug: graphs-bfs-dfs
section: dsa
description: An adjacency list, DFS, and BFS on four nodes.
tags: [graph, dfs, bfs]
---

## Why it matters

The tree had no edge that climbed from below back to above. The graph in this chapter has a cycle. There are four nodes, numbered `0`, `1`, `2`, and `3`. The undirected edges are `0-1`, `0-2`, `1-3`, and `2-3`. A road runs both ways. You can go from `0` to `1` and also from `1` to `0`. The shape is a square. There is no direct edge from `0` to `3`. There is a path to `3` through `1`, and there is also a path through `2`.

```text
0 —— 1
|    |
2 —— 3
```

This chapter asks three questions. How does an adjacency list store nodes and edges, and why do we sort the neighbours? Why does DFS run deep along one path, and how does `seen` stop a cycle? Why does BFS use a queue to write the nearer nodes first?

There are two complete files. Both build the same graph. The line of `DfsDemo` is `0 1 3 2`. The line of `BfsDemo` is `0 1 2 3`. The neighbours are sorted, so the walk stays the same every time. Write the lists on paper first, then match the output.

## Definition

A graph is vertices plus edges. This chapter stores an undirected graph as an adjacency list: for each vertex, the list of neighbours. Depth-first search goes as far as it can down one neighbour before it tries the next, using the call stack. Breadth-first search visits neighbours in the order they were discovered, using a queue. A visited array stops a cycle from running forever.

:::diagram
title: BFS visits neighbors before it goes deeper
caption: BFS from A visits neighbors B and C before D. One order is A, B, C, D. The extra edge from C to D does not jump ahead of those neighbors.
node: A | A
node: B | B | A
node: C | C | A
node: D | D | B
link: C | D
:::

## Example

Brute force restarts a search from every vertex without a visited mark, and a cycle never ends. The better mark records a vertex when you first see it. The optimal traversals are DFS and BFS, each O(n + e) for n vertices and e edges, because every vertex and every neighbour reference is handled a constant number of times. BFS is the one that visits level by level. DFS is the one that finishes a branch first. Pick by the question, not by habit.

#### 1.1 Nodes and edges

```text
0: 1, 2
1: 0, 3
2: 0, 3
3: 1, 2
```

Ola keeps each place and the roads that leave it in a list like this. A road that can be driven both ways would be stored from both ends. That is a public way to store a city graph. It is not a private map number.

#### 1.2 Sort the neighbours

> Remember: an undirected edge is written in both lists. The neighbours are sorted, so the smaller number comes first. The walk follows that order.

#### 2.1 Go deep

This recursion is small. There are never more than four frames at once. Stopping, even with a cycle, is because of `seen`, not because of null. A graph does not end with "the child is null." The end is when every neighbour is seen.

Ola follows one city road this way: stay on the first new road until that path has nowhere new to go, then try the next road out of the start. That is DFS. It is a public walk, not a private routing number.

#### 2.2 Mark seen

Picture the square. `0-1-3-2-0`. Without seen, the calls go from `0` to `1`, from `1` to `0`, and this never ends. The stack keeps growing. `seen` cuts that loop. When `1` sees `0` among its neighbours, `seen[0]` is true, so there is no call.

The mark happens when the call on the node starts, not later. If you mark at the end, a cycle in the middle can still enter. In this code the mark is on entry. The neighbour loop calls only on an unseen node. The two lines work together.

```java DfsDemo.java run
import java.util.ArrayList;
import java.util.List;
public class DfsDemo {
    static void dfs(List<List<Integer>> g, int u, boolean[] seen, StringBuilder sb) {
        seen[u] = true;
        if (sb.length() > 0) sb.append(' ');
        sb.append(u);
        for (int v : g.get(u)) if (!seen[v]) dfs(g, v, seen, sb);
    }
    public static void main(String[] args) {
        // lesson sample
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        StringBuilder sb = new StringBuilder();
        dfs(g, 0, new boolean[4], sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 3 2
```

#### 3.1 A queue

BFS goes from near to far. The queue does what it did in level order. Whoever entered the line first leaves first. The queue is an `ArrayDeque`. `add` and `addLast` attach at the back. `removeFirst` takes from the front.

| Taken out | Print | New in the queue |
| --- | --- | --- |
| 0 | 0 | 1, then 2 |
| 1 | 1 | 3 |
| 2 | 2 | none |
| 3 | 3 | none |

The neighbours of `2` are `0` and `3`. Both are seen. So at the time of `2` no new number is attached. The neighbours of `3`, `1` and `2`, are also seen. The line is `0 1 2 3`.

#### 3.2 Visit near nodes first

Ola looks at junctions one road away before junctions two roads away. The queue keeps that order, because a new neighbour always joins at the back. That is BFS. It is a public idea, not a private Ola number.

```java BfsDemo.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class BfsDemo {
    public static void main(String[] args) {
        // lesson sample
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        boolean[] seen = new boolean[4];
        Deque<Integer> q = new ArrayDeque<>();
        q.add(0);
        seen[0] = true;
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(u);
            for (int v : g.get(u)) {
                if (!seen[v]) {
                    seen[v] = true;
                    q.addLast(v);
                }
            }
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 2 3
```
## Dry run

The sample graph has vertices 0, 1, 2, and 3, with edges 0-1, 0-2, 1-3, and 2-3. DFS from 0 prints 0 1 3 2: it walks 0 to 1 to 3, then backtracks to the other neighbour 2. BFS from 0 prints 0 1 2 3: it finishes both neighbours of 0 before it visits 3. Draw the four vertices and mark the order in pencil. A missing visited mark on 3 would let the two paths visit it twice.

## Common mistakes

- Adding the edge in only one direction for an undirected graph. Each edge belongs in both lists.
- Marking visited when you pop, so the same vertex can sit in the queue many times.
- Using BFS and expecting the deep branch first. BFS finishes the current level first.
- Indexing neighbour lists with the vertex number when the vertex numbers are not 0 to n - 1.

## Summary

- **1. Adjacency list.** An undirected edge is written in both directions.
- **2. DFS.** DFS is depth-first, like the preorder of a tree.
- **3. BFS.** The queue does what it did in level order.
- an undirected edge is written in both lists. The neighbours are sorted, so the smaller number comes first. The walk follows that order.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. What is the neighbour list of node `0`, and what is the neighbour list of node `3`?

:::answer
**Answer:** The neighbours of node `0` are `1 2`. The neighbours of node `3` are `1 2`. The edges are `0-1`, `0-2`, `1-3`, and `2-3`, after the sort. `0` touches `1` and `2` directly. `3` touches `1` and `2` directly.

```java Dsa16Q1.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q1 {
    public static void main(String[] args) {
        // 0 touches 1 and 2, 3 touches 1 and 2
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        System.out.println(g.get(0).get(0) + " " + g.get(0).get(1));
        System.out.println(g.get(3).get(0) + " " + g.get(3).get(1));
    }
}
```

**Expected output**

```output
1 2
1 2
```
:::

2. Why is the edge `0-1` written in both lists?

:::answer
**Answer:** An undirected edge runs both ways. `1` is in the list of `0`, and `0` is in the list of `1`. If you write the edge only in the list of `0`, a walk that starts at `1` never sees `0`.

```java Dsa16Q2.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q2 {
    public static void main(String[] args) {
        // both ends of an undirected edge store the other end
        List<List<Integer>> g = new ArrayList<>();
        g.add(new ArrayList<>());
        g.add(new ArrayList<>());
        g.get(0).add(1);
        g.get(1).add(0);
        System.out.println(g.get(0).contains(1));
        System.out.println(g.get(1).contains(0));
    }
}
```

**Expected output**

```output
true
true
```
:::

3. If you remove the sort, do the lists change on this particular edge array? Why is the sort still there?

:::answer
**Answer:** On this edge array the lists do not change. `0` is already `1` then `2`. The sort is still there so a different add order also stays `1 2`. Adding `2` and then `1` into the list of `0`, with no sort, builds `2 1`.

```java Dsa16Q3.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q3 {
    static String line(List<Integer> nbrs) {
        return nbrs.get(0) + " " + nbrs.get(1);
    }
    public static void main(String[] args) {
        // this edge order is already sorted, a reversed add is not
        List<List<Integer>> chapter = new ArrayList<>();
        for (int i = 0; i < 4; i++) chapter.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            chapter.get(e[0]).add(e[1]);
            chapter.get(e[1]).add(e[0]);
        }
        List<Integer> other = new ArrayList<>();
        other.add(2);
        other.add(1);
        System.out.println(line(chapter.get(0)));
        System.out.println(line(other));
    }
}
```

**Expected output**

```output
1 2
2 1
```
:::

## Interview Q&A

:::qa
What does an adjacency list store?
---
The index of the outer list is the node. The inner list is the neighbours of that node. In this graph `g.get(0)` holds `1` and `2`, and `g.get(3)` holds `1` and `2`. No separate object is built for a node. The node's number is its identity, from `0` to `3`.
:::

:::qa
Why do we sort the neighbours?
---
The walk follows the order of the neighbour list. The sort keeps the smaller number first, so DFS enters the smaller unseen neighbour first and BFS puts the smaller neighbour into the queue first. The lines in this sample, `0 1 3 2` and `0 1 2 3`, are built from that order.
:::

:::qa
Why is the DFS line 0 1 3 2?
---
The start is `0`. Its neighbours are `1` then `2`, so the first lane is the lane of `1`. From `1` the new neighbour is `3`, because `0` is seen. From `3` the new neighbour is `2`, because `1` is seen. Both neighbours of `2` are seen. Back at `0`, `2` is also seen.
:::

:::qa
Why is the BFS line 0 1 2 3?
---
The queue takes `0` out first and attaches its neighbours `1` and `2` at the back. Both are one edge away from `0`, so they come before `3`. When `1` is taken out, `3` is new, and it joins the queue. When `2` is taken out, `3` is seen. `3` is taken out at the end.
:::

:::qa
What goes wrong without the seen array?
---
This graph has a cycle: from `0` to `1`, from `1` to `3`, from `3` to `2`, and from `2` to `0`. Without seen, DFS keeps making a recursive call around that same cycle. The stack keeps growing. The program will not finish by printing a visit order. In BFS, `3` is also visible by two paths.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
2. [Clone Graph](https://leetcode.com/problems/clone-graph/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) — Medium
5. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) — Medium
6. [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) — Medium
