---
title: Graphs BFS/DFS
slug: graphs-bfs-dfs
section: dsa
description: Adjacency list, DFS, BFS, disconnected components, directed edges, and 2D grid graphs.
tags: [graph, dfs, bfs]
---

## Why it matters

This graph has a cycle: the nodes are `0`, `1`, `2`, and `3`, and the undirected edges are `0-1`, `0-2`, `1-3`, and `2-3`. Because each edge runs both ways and there is no direct edge from `0` to `3`, you can reach `3` either through `1` or through `2`.

```text
0 —— 1
|    |
2 —— 3
```

Three questions sit in this chapter. How does an adjacency list store nodes and edges, and why are the neighbours sorted? Why does DFS go deep on one path, and how does `seen` stop a cycle? Why does BFS write the near nodes first, with a queue?

The output from `DfsDemo` is `0 1 3 2`, while `BfsDemo` prints `0 1 2 3`. Both programs build the exact same graph, and the neighbours are sorted so the traversal order stays identical every time.

## Definition

A graph consists of vertices and edges, and this chapter stores an undirected graph as an adjacency list where each vertex holds a list of its neighbours.

Depth-first search goes as far as it can along one neighbour before trying the next, using the call stack to remember where to return. Breadth-first search visits neighbours in the order they were discovered using a queue, while a visited array stops cycles from running forever.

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

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

Brute restarts the search from every vertex with no visited mark. A cycle never ends. Better records a vertex the first time you see it. The optimal traversals are DFS and BFS. Each is O(n + e) on n vertices and e edges. Each vertex and each neighbour reference is handled a constant number of times. BFS meets level by level. DFS finishes a branch first. Choose from the question.

### 1. Adjacency list

#### 1.1 Nodes and edges

```text
0: 1, 2
1: 0, 3
2: 0, 3
3: 1, 2
```

The index of the outer list represents the node, and the inner list holds its neighbours: `g.get(0)` holds `1` and `2`, and `g.get(3)` holds `1` and `2`, while `0` and `3` are not in each other's list. There is no separate node object because the node's number is its identity.

#### 1.2 Sort the neighbours

An undirected edge is written in both lists, so `1` appears in the list of `0` and `0` appears in the list of `1`. If you write only one side, the path back breaks.

`Integer::compareTo` sorts the integers in natural order so the smaller number comes first. On this edge array the lists are already `1` then `2`, so sorting does not change them, but inserting edge `0-2` before `0-1` would leave `0`'s list as `2 1` without sorting. Sorting turns it into `1 2`, and the traversal follows that order.

> Remember this: an undirected edge is written in both lists. Neighbours are sorted so the smaller number comes first. The walk follows that order.

### 2. Depth-first search (DFS)

#### 2.1 Go deep

DFS starts at `0` and takes the first branch `1`, then `3`, then `2`, producing `0 1 3 2`.

`seen` is a `boolean[4]` array, and its first job is setting `seen[u] = true` before appending to the output. Because the cycle is `0-1-3-2-0`, omitting `seen` would make the call stack grow forever. The walk ends when every neighbour has been seen rather than at a null child.

If you start at `3`, the output order changes, so keep this file starting at `0` to match the expected output.

#### 2.2 Mark seen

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

There is one line. After `javac DfsDemo.java`, run `java DfsDemo`.

### 3. Breadth-first search (BFS)

#### 3.1 A queue

BFS moves from near to far. The one that joined the line first leaves first. `add` joins at the back. `removeFirst` leaves from the front.

| Taken out | Print | New in the queue |
| --- | --- | --- |
| 0 | 0 | 1, then 2 |
| 1 | 1 | 3 |
| 2 | 2 | none |
| 3 | 3 | none |

`0` leaves and adds `1`, then `2`. `1` leaves and adds the new `3`. The neighbours of `2` are `0` and `3`, and both are seen, so no new number joins. The neighbours of `3` are `1` and `2`, and both are seen. The line is `0 1 2 3`. `1` and `2` come before `3` because they are one edge from `0`.

#### 3.2 Visit near nodes first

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

The visit order stops here. How many edges away a node is does not appear in this output. That hop count is the `dist` array in the shortest-path chapter.

### 4. Disconnected, directed, and grid graphs

#### 4.1 Components, one-way edges, and 2D grids

- **Disconnected graphs:** Like separate islands with no bridge—a single `dfs(0)` misses unreachable islands, so loop `for (int i = 0; i < n; i++)` and start a new traversal whenever `!seen[i]` to visit every component.
- **Directed graphs:** Like one-way streets—add `g.get(u).add(v)` only, without the reverse edge (directed cycle detection and ordering come later, in the Topological Sort chapter).
- **Grid graphs:** A 2D matrix is an implicit graph where each cell `(r, c)` connects to 4 neighbours via `dr = {-1, 1, 0, 0}` and `dc = {0, 0, -1, 1}`—check bounds before stepping.

```java GridAndComponents.java run
public class GridAndComponents {
    static final int[] DR = {-1, 1, 0, 0};
    static final int[] DC = {0, 0, -1, 1};
    static void sink(int[][] grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] == 0) return;
        grid[r][c] = 0;
        for (int d = 0; d < 4; d++) sink(grid, r + DR[d], c + DC[d]);
    }
    public static void main(String[] args) {
        // count islands in a 2D grid (each island is a connected component)
        int[][] grid = {
            {1, 1, 0},
            {0, 0, 0},
            {0, 1, 1}
        };
        int islands = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == 1) {
                    islands++;
                    sink(grid, r, c);
                }
            }
        }
        System.out.println(islands);
    }
}
```

**Expected output**

```output
2
```

## Dry run

The vertices are `0`, `1`, `2`, and `3`. The edges are `0-1`, `0-2`, `1-3`, and `2-3`. DFS from `0` prints `0 1 3 2`. It walks `0 -> 1 -> 3 -> 2` (visiting `2` from `3`), then backtracks through `3`, `1`, and `0` (where `2` is already seen). BFS prints `0 1 2 3`. It finishes both neighbours of `0`, and then `3` is found. If `3` is not marked visited, the two paths can meet it twice.

## Common mistakes

- Adding an undirected edge in only one direction. Each edge must be in both lists.
- Marking visited at pop time. The same vertex can sit in the queue many times. Mark it the first time you see it.
- Expecting the deep branch first while using BFS. BFS finishes the current level first.
- Indexing neighbour lists by vertex number when the vertex numbers are not `0` through `n - 1`.

## Summary

- **List.** Each node has a list of neighbours. An undirected edge is written in both lists; a directed edge in one.
- **Sort.** The smaller neighbour comes first, so the DFS and BFS lines are fixed on this sample.
- **DFS and BFS.** DFS goes deep (`0 1 3 2`) using recursion; BFS uses a queue (`0 1 2 3`) for near-to-far order.
- **Disconnected and grids.** Loop over all nodes to cover disconnected components, and use 4-direction offsets on 2D grids.
- **Cycle.** Without `seen`, `0-1-3-2-0` never stops. A null child is not the end here.

Distance is written in the shortest-path chapter. This chapter stops at visit order.

## Practice

1. On a new 5-node disconnected graph with edges `0-1` and `2-3` (and isolated node `4`), how many connected components exist?

:::answer
**Answer:** There are `3` connected components: `{0, 1}`, `{2, 3}`, and `{4}`. A loop over all `5` nodes starts DFS `3` times.

```java Dsa16Q1.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q1 {
    static void dfs(List<List<Integer>> g, int u, boolean[] seen) {
        seen[u] = true;
        for (int v : g.get(u)) if (!seen[v]) dfs(g, v, seen);
    }
    public static void main(String[] args) {
        // 5 nodes with edges 0-1 and 2-3, plus isolated node 4
        int n = 5;
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        boolean[] seen = new boolean[n];
        int components = 0;
        for (int i = 0; i < n; i++) {
            if (!seen[i]) {
                components++;
                dfs(g, i, seen);
            }
        }
        System.out.println(components);
    }
}
```

**Expected output**

```output
3
```
:::

2. On a new 3-node undirected graph, why is the edge `1-2` written in both lists?

:::answer
**Answer:** An undirected edge runs both ways. `2` is in the list of `1`, and `1` is in the list of `2`. If you write it only in the list of `1`, a walk starting at `2` never sees `1` and loses the path.

```java Dsa16Q2.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q2 {
    public static void main(String[] args) {
        // both ends of undirected edge 1-2 store the other end
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 3; i++) g.add(new ArrayList<>());
        g.get(1).add(2);
        g.get(2).add(1);
        System.out.println(g.get(1).contains(2));
        System.out.println(g.get(2).contains(1));
    }
}
```

**Expected output**

```output
true
true
```
:::

3. In a directed graph with only `0 -> 1`, what does `g.get(1).contains(0)` return?

:::answer
**Answer:** `false`, because a directed edge is added only to `g.get(0)`.

```java Dsa16Q3.java run
import java.util.*;
public class Dsa16Q3 {
    public static void main(String[] args) {
        // directed edge 0 -> 1 has no reverse edge
        List<List<Integer>> g = Arrays.asList(new ArrayList<>(), new ArrayList<>());
        g.get(0).add(1);
        System.out.println(g.get(1).contains(0));
    }
}
```

**Expected output**

```output
false
```
:::

## Interview Q&A

:::qa
What does an adjacency list store?
---
Each outer index `u` is a vertex, and `g.get(u)` lists its neighbours (`1` and `2` for vertex `0`).
:::

:::qa
Why are the neighbours sorted?
---
Sorting places smaller neighbours first so DFS (`0 1 3 2`) and BFS (`0 1 2 3`) stay deterministic regardless of edge insertion order.
:::

:::qa
Why is the DFS line 0 1 3 2?
---
The start is `0`. Its neighbours are `1` then `2`, so the first branch is `1`. From `1` the new neighbour is `3`, because `0` is seen. From `3` the new neighbour is `2`, because `1` is seen. Both neighbours of `2` are seen. Back at `0`, `2` is seen too.
:::

:::qa
Why is the BFS line 0 1 2 3?
---
The queue takes `0` first and adds its neighbours `1` and `2` at the back. Both are one edge from `0`, so they come before `3`. When `1` leaves, `3` is new. When `2` leaves, `3` is seen. `3` leaves last. The line is `0 1 2 3`.
:::

:::qa
What goes wrong without the seen array?
---
This graph has a cycle: `0` to `1`, `1` to `3`, `3` to `2`, and `2` to `0`. DFS without seen keeps making a recursive call on that cycle. The stack keeps growing. The program does not finish a visit order. In BFS, `3` is also visible from two paths, so the first visit has to be marked.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
2. [Clone Graph](https://leetcode.com/problems/clone-graph/) — Medium (later, after ch09 hashing + DFS)
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium (later, after Topological Sort)
4. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) — Medium
5. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) — Medium
6. [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) — Medium
