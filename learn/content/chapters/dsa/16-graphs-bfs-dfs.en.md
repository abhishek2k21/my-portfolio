---
title: Graphs BFS/DFS
slug: graphs-bfs-dfs
section: dsa
description: An adjacency list, DFS, and BFS on four nodes.
tags: [graph, dfs, bfs]
---

## Introduction

The tree had no edge that climbed from below back to above. The graph in this chapter has a cycle. There are four nodes, numbered `0`, `1`, `2`, and `3`. The undirected edges are `0-1`, `0-2`, `1-3`, and `2-3`. A road runs both ways. You can go from `0` to `1` and also from `1` to `0`. The shape is a square. There is no direct edge from `0` to `3`. There is a path to `3` through `1`, and there is also a path through `2`.

```text
0 —— 1
|    |
2 —— 3
```

This chapter asks three questions. How does an adjacency list store nodes and edges, and why do we sort the neighbours? Why does DFS run deep along one path, and how does `seen` stop a cycle? Why does BFS use a queue to write the nearer nodes first?

There are two complete files. Both build the same graph. The line of `DfsDemo` is `0 1 3 2`. The line of `BfsDemo` is `0 1 2 3`. The neighbours are sorted, so the walk stays the same every time. Write the lists on paper first, then match the output.

The recursion and the queue from the tree come back here. The new part is the cycle. Without `seen`, DFS would keep spinning around the same square. BFS can put one node into the line twice, because both `1` and `2` know `3`. A graph is different from a tree for this reason. A loop is allowed in the shape.

Ola stores city roads this way: places are nodes, and a road that runs both ways is an edge in both lists. Following one road to its end is DFS. Looking at nearby junctions before farther ones is BFS. That is a public graph idea, not a private Ola number.

## 1. Adjacency list

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: shehar ki sadkon ko jagah aur unke connections ki list mein rakhta hai.
en: Swiggy stores city roads as places and the list of roads that join each place. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: City roads as lists
subtitle: Like Swiggy, each place keeps a list of its roads
nodes: Place | Roads | Both ways
captions: node number | neighbours | undirected
pill: ok | list
step: 1. Two lists | One road is written in the list of both places | focus: 0
step: 2. Sort | The smaller number comes first, so the walk stays the same | focus: 1
step: 3. Both ways | In "City roads as lists", Both ways is the last stop, after Roads. The note "undirected" is what you check on this stop: Both ways means undirected at this moment. | focus: 2
:::

### 1.1 Nodes and edges

:::steps
title: Nodes and edges
subtitle: Like a worked trace of Nodes and edges
nodes: 0 | 3 | 0-1 | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 0 | A node here is not an object. | focus: 0
step: 2. 3 | A node is a number, from 0 to 3. | focus: 1
step: 3. 0-1 | An edge is a pair of two numbers. | focus: 2
step: 4. 1 | An undirected edge is written in both directions. | focus: 3
:::

A node here is not an object. A node is a number, from `0` to `3`. An edge is a pair of two numbers. An undirected edge is written in both directions. `0-1` means `1` is in the list of `0`, and `0` is in the list of `1`. If you write only one direction, the way back will not be visible from the other side.

An adjacency list is a list of lists. The index of the outer list is the node. `g.get(0)` is the neighbours of node `0`. Four empty lists are built first, because there are four nodes. If you forget that loop, the program falls at `g.get(0)` itself, because the outer list will be empty. The edges are filled in later.

```text
0: 1, 2
1: 0, 3
2: 0, 3
3: 1, 2
```

These lists are built from the edge array `{{0, 1}, {0, 2}, {1, 3}, {2, 3}}`. On every pair the code puts `e[1]` into the list of `e[0]` and puts `e[0]` into the list of `e[1]`. `0` meets `1` first, then `2`. `3` meets `1` first, then `2`. In this edge order the numbers are already increasing. The sort is still in the next subsection, so that if the order of the edge array changes tomorrow, the walk does not change.

A graph has no parent field. The neighbour of `1` is `0`, and it is also `3`. In a tree a child was only below. Here a link means "joined," not above or below. That is why the walk has to remember which node has already arrived. Otherwise it goes from `0` to `1`, from `1` to `0`, and back again, and it keeps spinning.

Ola keeps each place and the roads that leave it in a list like this. A road that can be driven both ways would be stored from both ends. That is a public way to store a city graph. It is not a private map number.

### 1.2 Sort the neighbours

Both files sort the neighbours with `nbrs.sort(Integer::compareTo)`. That puts the smaller number first. If the list were `2, 1`, it would become `1, 2`. The lists in this sample do not change because of the sort, because the edge array already filled them in increasing order. The job of the sort is stability. You can write the edge line as `0-2` first and `0-1` later, and the neighbours of `0` will still be `1` then `2`.

The walk reads this order. DFS will enter the smaller unseen neighbour first. BFS will put the smaller neighbour into the queue first. Without the sort, both answers depend on the order of the edge array. An interview sample moves when some pair is swapped up or down. After the sort, the sample stays put.

`Integer::compareTo` is a method reference. It means sort the integers in the list by their own compare. You could also think of `Collections.sort`. Here the list sorts itself. There are four small lists. It is not expensive. The benefit is that the trace in the next subsection stays the same on every machine.

> Remember: an undirected edge is written in both lists. The neighbours are sorted, so the smaller number comes first. The walk follows that order.

Do not mix the index and the value. `g.get(2)` means the list of node `2`. Inside that list are `0` and `3`. `2` itself is the index of that list, not a value in the list. This chapter has no separate `value` field on a node. The node's name is its number.

## 2. DFS

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek sadak pe gehra chal kar us path ko khatam karta hai, phir agli sadak.
en: Netflix follows one city road until that path ends, and only then try the next road. That is DFS, not a private Netflix number. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: One road, all the way
subtitle: Like Netflix, one road is followed until that path ends
nodes: Start | Deep | Seen
captions: place 0 | next road | stop the loop
pill: ok | dfs
step: 1. Go deep | Finish the whole lane of the first unseen neighbour | focus: 0
step: 2. Mark seen | Do not call again around a cycle | focus: 1
step: 3. Seen | In "One road, all the way", Seen is the last stop, after Deep. The note "stop the loop" is what you check on this stop: Seen means stop the loop at this moment. | focus: 2
:::

### 2.1 Go deep

:::steps
title: Go deep
subtitle: Like a worked trace of Go deep
nodes: dfs | seen[u] = true | v | g.get(u)
captions: start | check | result | edge
pill: ok | trace
step: 1. dfs | DFS is depth-first, like the preorder of a tree. | focus: 0
step: 2. seen[u] = true | You arrive at a node, you write it, you finish the whole lane of the first unseen neighbour, and then you take the next neighbour. | focus: 1
step: 3. v | The method does exactly that. | focus: 2
step: 4. g.get(u) | Then the number goes into the builder. | focus: 3
:::

DFS is depth-first, like the preorder of a tree. You arrive at a node, you write it, you finish the whole lane of the first unseen neighbour, and then you take the next neighbour. The `dfs` method does exactly that. `seen[u] = true` comes first. Then the number goes into the builder. Then, for every `v` in `g.get(u)`, if `seen[v]` is false, `dfs` calls itself on `v`.

The start is `0`. The neighbours of `0` are `1` then `2`. First `1`. The neighbours of `1` are `0` then `3`. `0` is already seen. `3` is new. The neighbours of `3` are `1` then `2`. `1` is seen. `2` is new. Both neighbours of `2`, `0` and `3`, are seen. On the way back, the second neighbour of `0`, which is `2`, is also seen. There is no new call.

| Call | Print | Next new call |
| --- | --- | --- |
| dfs 0 | 0 | dfs 1 |
| dfs 1 | 1 | dfs 3 |
| dfs 3 | 3 | dfs 2 |
| dfs 2 | 2 | none |

The line is `0 1 3 2`. `2` arrives at the end because, before a direct step from `0` to `2`, the lane of `1` has already taken `2` through `3`. Depth-first finishes the first lane. `2` is the end of that lane. By level, `2` is a neighbour of `0`, but DFS does not look at levels.

This recursion is small. There are never more than four frames at once. Stopping, even with a cycle, is because of `seen`, not because of null. A graph does not end with "the child is null." The end is when every neighbour is seen.

Ola follows one city road this way: stay on the first new road until that path has nowhere new to go, then try the next road out of the start. That is DFS. It is a public walk, not a private routing number.

### 2.2 Mark seen

`seen` is a `boolean[4]`. The index is the node. At the start everything is false, because `new boolean[4]` fills with false. The first job inside the method is `seen[u] = true`, before the print. That means: once a call has arrived on this node, do not enter it again.

Picture the square. `0-1-3-2-0`. Without seen, the calls go from `0` to `1`, from `1` to `0`, and this never ends. The stack keeps growing. `seen` cuts that loop. When `1` sees `0` among its neighbours, `seen[0]` is true, so there is no call.

The mark happens when the call on the node starts, not later. If you mark at the end, a cycle in the middle can still enter. In this code the mark is on entry. The neighbour loop calls only on an unseen node. The two lines work together.

A tree did not need an array like this, because the tree walks did not follow an edge back toward the parent. They went to left and right, and they came up by returning. In this graph `0` and `1` are each in the other's list. The edge that goes back is actually written. `seen` closes that edge for the walk. It does not delete it from the list.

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

There is one line. The start node is `0`, and that is the call to `dfs` in `main`. If you start at `3`, the line changes, because the first lane opens from the smaller neighbour of `3`, which is `1`. Leave this file at `0` and match the output. Compile with `javac DfsDemo.java` and run with `java DfsDemo`.

## 3. BFS

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: hle paas ke junctions ko dekhta hai, phir door ke junctions ko.
en: IRCTC looks at nearby junctions before farther junctions. That is BFS, not a private IRCTC number. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Nearby junctions first
subtitle: Like IRCTC, a nearby road is checked before a far road
nodes: Start | Near | Far
captions: queue | one road away | two roads away
pill: ok | bfs
step: 1. Queue | Whoever entered first leaves first | focus: 0
step: 2. Mark on entry | A junction enters the line only once | focus: 1
step: 3. Far | In "Nearby junctions first", Far is the last stop, after Near. The note "two roads away" is what you check on this stop: Far means two roads away at this moment. | focus: 2
:::

### 3.1 A queue

:::steps
title: A queue
subtitle: Like a worked trace of A queue
nodes: ArrayDeque | add | addLast | removeFirst
captions: start | check | result | edge
pill: ok | trace
step: 1. ArrayDeque | BFS goes from near to far. | focus: 0
step: 2. add | The queue does what it did in level order. | focus: 1
step: 3. addLast | Whoever entered the line first leaves first. | focus: 2
step: 4. removeFirst | At the start the queue holds 0, and seen[0] is already true, before the loop. | focus: 3
:::

BFS goes from near to far. The queue does what it did in level order. Whoever entered the line first leaves first. The queue is an `ArrayDeque`. `add` and `addLast` attach at the back. `removeFirst` takes from the front.

At the start the queue holds `0`, and `seen[0]` is already true, before the loop. This mark happens at a slightly different time from DFS. DFS marks inside the call. BFS marks when it puts the node into the queue. Both mean: this node has been discovered, so do not bring it into the line again.

The loop runs until the queue is empty. Take `u` from the front, print it, then among its neighbours mark the ones that are not seen and attach them at the back. The neighbours are sorted, so `0` puts `1` in first, then `2`. `3` is not in the list of `0` at all. `3` arrives when `1` leaves, because `3` is in the list of `1`. When `2` leaves, `3` is already seen.

| Taken out | Print | New in the queue |
| --- | --- | --- |
| 0 | 0 | 1, then 2 |
| 1 | 1 | 3 |
| 2 | 2 | none |
| 3 | 3 | none |

The neighbours of `2` are `0` and `3`. Both are seen. So at the time of `2` no new number is attached. The neighbours of `3`, `1` and `2`, are also seen. The line is `0 1 2 3`.

### 3.2 Visit near nodes first

:::steps
title: Visit near nodes first
subtitle: Like a worked trace of Visit near nodes first
nodes: 1 | 2 | 0 | 3
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | Both 1 and 2 are one edge away from 0. | focus: 0
step: 2. 2 | Both are printed before 3. | focus: 1
step: 3. 0 | 3 is two edges away, whether the path is 0-1-3 or 0-2-3. | focus: 2
step: 4. 3 | BFS finishes the one-edge nodes first, then the two-edge nodes. | focus: 3
:::

Both `1` and `2` are one edge away from `0`. Both are printed before `3`. `3` is two edges away, whether the path is `0-1-3` or `0-2-3`. BFS finishes the one-edge nodes first, then the two-edge nodes. DFS wrote `3` before `2`, because it had gone deep into a lane. BFS does not get stuck in a lane. It finishes the line like a level.

The mark happens at insertion so that `3` enters the queue only once. `1` inserts it and marks it seen. When `2` sees `3` in its list, `seen[3]` is true, and a second entry is not created. If you mark at removal and not at insertion, both `1` and `2` will insert `3`, because `3` will not be seen before either of them is removed. `3` can appear twice in the print. In this file the mark is earlier, so `3` appears once.

The level order of a tree is a cousin of this queue. The difference is `seen`, and the difference is that the neighbour list is not a pair of left and right fields. In place of left and right there is `for (int v : g.get(u))`. The sort has made the "left first" promise from the order of the numbers. The smaller neighbour joins the line first.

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

The DFS line was `0 1 3 2`. The BFS line is `0 1 2 3`. The graph is the same. The start is the same. The difference is only the walk. `2` comes before `3` in BFS because `2` is joined directly to `0`. `3` is farther. Compile the two files separately. The helper class names do not clash, because both lists are local.

The next chapter will write distance on this same BFS. For now there is only the visit order. How many edges away a node is does not appear as a number in this output. From the order you can guess: `1` and `2` arrived before `3`, so they are nearer. The exact hop is the `dist` array in the next chapter.

## Complexity

Four nodes `0, 1, 2, 3` and edges `0-1`, `0-2`, `1-3`, `2-3`. An adjacency list stores each edge once (twice for an undirected edge, one copy in each direction). Space is `O(V + E)`. `V` is nodes, `E` is edges. A matrix is `O(V^2)`, cheap on four nodes and expensive on a thousand. This chapter chooses the list.

DFS and BFS visit each node once through `seen`, and each edge once. Time is `O(V + E)`. Space is the `seen` array `O(V)`, plus a DFS stack of `O(V)` at the worst, or a BFS queue of `O(V)` at the worst. Sorting neighbours makes the order stable. The extra bill of the sort is a `log` of the degree. Without `seen`, DFS on a cycle never stops. From one source a disconnected graph does not reach every node. A loop over every component is required, and the total is still `O(V + E)`.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Adjacency list | `O(1) per edge add` | `O(V + E)` | A matrix is `O(V^2)` space. The list is cheaper on a sparse graph. |
| DFS | `O(V + E)` | `O(V)` | `seen` stops a cycle. The stack height can be a whole chain. |
| BFS | `O(V + E)` | `O(V)` | The queue. The first visit is the nearest hop, on an unweighted graph. |
| Sort neighbours | `O(E log d)` | `O(1) extra` | Only to keep the order fixed. Correctness of the search does not depend on it. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Number of Islands](https://leetcode.com/problems/number-of-islands/). Grid DFS or BFS is `O(rows * cols)`. Do not count water and `seen` cells again.

:::answer
**Answer:** `2` islands.

On the grid, `(0,0)`, `(0,1)`, and `(1,1)` are one island joined on four sides. `(2,2)` is a second island, separated by water. A `0` is water and is not counted again. `seen` stops the same `1` from starting a second island. The grid is `O(rows * cols)`.

```java Dsa16I1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I1 {
    public static void main(String[] args) {
        // a new island starts on an unseen land cell, then flood its neighbours
        int[][] g = {{1, 1, 0}, {0, 1, 0}, {0, 0, 1}};
        int rows = g.length;
        int cols = g[0].length;
        boolean[][] seen = new boolean[rows][cols];
        int islands = 0;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (g[r][c] == 0 || seen[r][c]) continue;
                islands++;
                Deque<int[]> q = new ArrayDeque<>();
                q.add(new int[]{r, c});
                seen[r][c] = true;
                while (!q.isEmpty()) {
                    int[] cur = q.removeFirst();
                    for (int d = 0; d < 4; d++) {
                        int nr = cur[0] + dr[d];
                        int nc = cur[1] + dc[d];
                        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
                        if (seen[nr][nc] || g[nr][nc] == 0) continue;
                        seen[nr][nc] = true;
                        q.add(new int[]{nr, nc});
                    }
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

**Time and space:** The grid walk is `O(rows * cols)` time and `seen` is `O(rows * cols)` space.

**Edges:** An empty grid is `0`. Only water is `0`. One `1` is one island. A grid of all `1`s is one island. Without `seen`, the same cell can be counted again.
:::
2. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/). Each component is `O(V + E)`. A matrix input still has to be read in `O(V^2)`.

:::answer
**Answer:** `2` provinces.

The matrix is `[[1,1,0],[1,1,0],[0,0,1]]`. `0` and `1` are one component. `2` is alone. Each unseen city starts a province. Reading the matrix is `O(V^2)`, even when the edges are few. The walk itself is `O(V + E)`.

```java Dsa16I2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I2 {
    public static void main(String[] args) {
        // each unseen city starts one province
        int[][] m = {{1, 1, 0}, {1, 1, 0}, {0, 0, 1}};
        int n = m.length;
        boolean[] seen = new boolean[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (seen[i]) continue;
            count++;
            Deque<Integer> q = new ArrayDeque<>();
            q.add(i);
            seen[i] = true;
            while (!q.isEmpty()) {
                int u = q.removeFirst();
                for (int v = 0; v < n; v++) {
                    if (m[u][v] == 1 && !seen[v]) {
                        seen[v] = true;
                        q.add(v);
                    }
                }
            }
        }
        System.out.println(count);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Reading the matrix is `O(V^2)` time. `seen` is `O(V)` space. On a list graph the walk is `O(V + E)`.

**Edges:** One city is `1`. All disconnected is `V`. Empty is `0`. The diagonal `1` does not count a province twice. `seen` stops that.
:::
3. [Clone Graph](https://leetcode.com/problems/clone-graph/). BFS or DFS is `O(V + E)`. A map goes from the old node to the new node. A cycle needs `seen`.

:::answer
**Answer:** The clone value is `1`, the neighbour is `2`, and it is not the same object.

`1` and `2` are neighbours of each other, a cycle. The map builds a new node for `1`, then a new node for `2`. When `2` looks back at `1`, the map returns the existing clone. A second `1` is not built. DFS is `O(V + E)`. Without the map the cycle never stops.

```java Dsa16I3.java run
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
public class Dsa16I3 {
    static class GNode {
        int val;
        List<GNode> neighbors = new ArrayList<>();
        GNode(int val) { this.val = val; }
    }
    static Map<GNode, GNode> seen = new HashMap<>();
    static GNode clone(GNode n) {
        if (n == null) return null;
        if (seen.containsKey(n)) return seen.get(n);
        GNode copy = new GNode(n.val);
        seen.put(n, copy);
        for (GNode nb : n.neighbors) copy.neighbors.add(clone(nb));
        return copy;
    }
    public static void main(String[] args) {
        // the map stops the cycle 1 <-> 2 from building a second copy
        GNode a = new GNode(1);
        GNode b = new GNode(2);
        a.neighbors.add(b);
        b.neighbors.add(a);
        GNode copy = clone(a);
        System.out.println(copy.val);
        System.out.println(copy.neighbors.get(0).val);
        System.out.println(copy == a);
    }
}
```

**Expected output**

```output
1
2
false
```

**Time and space:** DFS is `O(V + E)` time and the map is `O(V)` space.

**Edges:** A `null` graph is `null`. One node with no neighbour clones alone. A cycle without the map fills the stack. On one edge the neighbour of the clone is a new object.
:::
4. [Course Schedule](https://leetcode.com/problems/course-schedule/). Cycle detection is `O(V + E)`. Kahn's algorithm with indegree has the same bill.

:::answer
**Answer:** `0 → 1` is `true`. `0 → 1` together with `1 → 0` is `false`.

There are two courses. `[1,0]` puts `0` first: the edge runs from `0` to `1`, and the indegree of `1` is one. The queue starts at `0`, then `1`, taken is `2`, so `true`. On the cycle both indegrees are `1`, the queue is empty, taken is `0`, so `false`. Kahn's algorithm is `O(V + E)`.

```java Dsa16I4.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class Dsa16I4 {
    static boolean can(int n, int[][] pre) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : pre) {
            g.get(e[1]).add(e[0]);
            indeg[e[0]]++;
        }
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int taken = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            taken++;
            for (int v : g.get(u)) {
                indeg[v]--;
                if (indeg[v] == 0) q.add(v);
            }
        }
        return taken == n;
    }
    public static void main(String[] args) {
        // a cycle leaves both indegrees above zero, so the queue never starts
        System.out.println(can(2, new int[][]{{1, 0}}));
        System.out.println(can(2, new int[][]{{1, 0}, {0, 1}}));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Kahn's algorithm is `O(V + E)` time and `O(V + E)` space.

**Edges:** Zero courses is `true`. No prerequisite leaves every indegree at `0`, so `true`. A self loop `[0,0]` is `false`. One course is `true`.
:::
5. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/). Two BFS walks are `O(rows * cols)`. Not uphill. Follow the heights.

:::answer
**Answer:** The cells are `0,4` `1,3` `1,4` `2,2` `3,0` `3,1` `4,0`.

Water flows to an equal or lower height. It does not flow uphill. The search starts at an ocean and steps onto a neighbour that is higher or equal, because water from that cell can drain down toward the ocean. Pacific is the top and the left. Atlantic is the bottom and the right. The cells in both `seen` grids are the answer. Two BFS walks are `O(rows * cols)`.

```java Dsa16I5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I5 {
    static void flood(int[][] h, boolean[][] seen, Deque<int[]> q) {
        int rows = h.length;
        int cols = h[0].length;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        while (!q.isEmpty()) {
            int[] cur = q.removeFirst();
            for (int d = 0; d < 4; d++) {
                int r = cur[0] + dr[d];
                int c = cur[1] + dc[d];
                if (r < 0 || c < 0 || r >= rows || c >= cols || seen[r][c]) continue;
                if (h[r][c] < h[cur[0]][cur[1]]) continue;
                seen[r][c] = true;
                q.add(new int[]{r, c});
            }
        }
    }
    public static void main(String[] args) {
        // water flows to an equal or lower cell, so the search steps to an equal or higher neighbour
        int[][] h = {
            {1, 2, 2, 3, 5},
            {3, 2, 3, 4, 4},
            {2, 4, 5, 3, 1},
            {6, 7, 1, 4, 5},
            {5, 1, 1, 2, 4}
        };
        int rows = h.length;
        int cols = h[0].length;
        boolean[][] pac = new boolean[rows][cols];
        boolean[][] atl = new boolean[rows][cols];
        Deque<int[]> q = new ArrayDeque<>();
        for (int c = 0; c < cols; c++) { pac[0][c] = true; q.add(new int[]{0, c}); }
        for (int r = 1; r < rows; r++) { pac[r][0] = true; q.add(new int[]{r, 0}); }
        flood(h, pac, q);
        q.clear();
        for (int c = 0; c < cols; c++) { atl[rows - 1][c] = true; q.add(new int[]{rows - 1, c}); }
        for (int r = 0; r < rows - 1; r++) { atl[r][cols - 1] = true; q.add(new int[]{r, cols - 1}); }
        flood(h, atl, q);
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (pac[r][c] && atl[r][c]) System.out.println(r + "," + c);
            }
        }
    }
}
```

**Expected output**

```output
0,4
1,3
1,4
2,2
3,0
3,1
4,0
```

**Time and space:** The two BFS walks are `O(rows * cols)` time and `O(rows * cols)` space.

**Edges:** One cell that touches both oceans is included. An empty grid has no cell. An uphill step does not carry the water, so the search walks the reverse way onto a higher cell.
:::
6. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/). Multi-source BFS is `O(rows * cols)`. If a fresh orange remains, return `-1`.

:::answer
**Answer:** `4` minutes.

The starting rotten cell is `(0,0)`. Minute `1` reaches `(0,1)` and `(1,0)`. Minute `2` reaches `(0,2)` and `(1,1)`. Minute `3` reaches `(2,1)`. Minute `4` reaches `(2,2)`. Fresh is `0`. Multi-source BFS is `O(rows * cols)`. If a fresh orange remains, return `-1`.

```java Dsa16I6.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I6 {
    public static void main(String[] args) {
        // every rotten orange is a source at minute 0
        int[][] g = {{2, 1, 1}, {1, 1, 0}, {0, 1, 1}};
        int rows = g.length;
        int cols = g[0].length;
        Deque<int[]> q = new ArrayDeque<>();
        int fresh = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (g[r][c] == 2) q.add(new int[]{r, c});
                if (g[r][c] == 1) fresh++;
            }
        }
        int minutes = 0;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        while (!q.isEmpty() && fresh > 0) {
            int size = q.size();
            minutes++;
            for (int s = 0; s < size; s++) {
                int[] cur = q.removeFirst();
                for (int d = 0; d < 4; d++) {
                    int r = cur[0] + dr[d];
                    int c = cur[1] + dc[d];
                    if (r < 0 || c < 0 || r >= rows || c >= cols || g[r][c] != 1) continue;
                    g[r][c] = 2;
                    fresh--;
                    q.add(new int[]{r, c});
                }
            }
        }
        System.out.println(fresh == 0 ? minutes : -1);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Multi-source BFS is `O(rows * cols)` time and the queue is `O(rows * cols)` space.

**Edges:** No fresh orange is `0`. One fresh orange with no path to a rotten orange is `-1`. Only empty cells are `0`. Two rotten sources spread in the same minute.
:::
7. [Word Ladder](https://leetcode.com/problems/word-ladder/). BFS is `O(n * L^2)` where `L` is the word length. Do not put a visited word back on the queue.

:::answer
**Answer:** The length is `5`.

`hit → hot → dot → dog → cog`. The begin word is `hit`, the end word is `cog`, and the list is `hot, dot, dog, lot, log, cog`. BFS changes one letter. `cog` is first found at length `5`, counting the begin word. A visited word does not go back on the queue, or `hot` and `dot` would keep turning into each other. The cost is `O(n * L^2)`.

```java Dsa16I7.java run
import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;
import java.util.HashSet;
import java.util.Set;
public class Dsa16I7 {
    public static void main(String[] args) {
        // BFS changes one letter, and a seen word never returns to the queue
        String begin = "hit";
        String end = "cog";
        Set<String> dict = new HashSet<>(Arrays.asList("hot", "dot", "dog", "lot", "log", "cog"));
        Deque<String> q = new ArrayDeque<>();
        q.add(begin);
        Set<String> seen = new HashSet<>();
        seen.add(begin);
        int steps = 1;
        int answer = 0;
        while (!q.isEmpty() && answer == 0) {
            int size = q.size();
            for (int s = 0; s < size; s++) {
                String cur = q.removeFirst();
                if (cur.equals(end)) answer = steps;
                char[] cs = cur.toCharArray();
                for (int i = 0; i < cs.length && answer == 0; i++) {
                    char old = cs[i];
                    for (char c = 'a'; c <= 'z'; c++) {
                        cs[i] = c;
                        String next = new String(cs);
                        if (dict.contains(next) && seen.add(next)) q.addLast(next);
                    }
                    cs[i] = old;
                }
            }
            steps++;
        }
        System.out.println(answer);
    }
}
```

**Expected output**

```output
5
```

**Time and space:** BFS is `O(n * L^2)` time. The queue and the seen set can be `O(n * L)` space.

**Edges:** If begin is already end, the length is `1`. If end is missing from the list, the length is `0`. One different letter is length `2`. Putting a visited word back makes the queue longer and can change the answer.
:::
## Summary

- **1. Adjacency list.** An undirected edge is written in both directions.
- **2. DFS.** DFS is depth-first, like the preorder of a tree.
- **3. BFS.** The queue does what it did in level order.
- an undirected edge is written in both lists. The neighbours are sorted, so the smaller number comes first. The walk follows that order.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. What is the neighbour list of node `0`, and what is the neighbour list of node `3`?

:::answer
**Answer:** The neighbours of node `0` are `1 2`. The neighbours of node `3` are `1 2`.

The edges are `0-1`, `0-2`, `1-3`, and `2-3`, after the sort. `0` touches `1` and `2` directly. `3` touches `1` and `2` directly. `0` and `3` are not in each other's lists.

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

**Time and space:** Adding the edges is `O(E)` time and the lists are `O(V + E)` space.

**Edges:** A lone node has an empty list. One edge puts one number in each of two lists. Build the lists before `get`, or an empty graph crashes.
:::

2. Why is the edge `0-1` written in both lists?

:::answer
**Answer:** An undirected edge runs both ways. `1` is in the list of `0`, and `0` is in the list of `1`.

If you write the edge only in the list of `0`, a walk that starts at `1` never sees `0`. The road would be broken from that side.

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

**Time and space:** The two adds are `O(1)` time and `O(1)` extra space.

**Edges:** A directed edge lives in only one list. A self loop appears once in that node's own list. `contains` on empty lists is `false`.
:::

3. If you remove the sort, do the lists change on this particular edge array? Why is the sort still there?

:::answer
**Answer:** On this edge array the lists do not change. `0` is already `1` then `2`. The sort is still there so a different add order also stays `1 2`.

Adding `2` and then `1` into the list of `0`, with no sort, builds `2 1`. The chapter edges were inserted in increasing order, so the sort does not rewrite that line. The walk order still stays fixed when the adds arrive in another order.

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

**Time and space:** A sort on degree `d` is `O(d log d)` time. The lists are `O(V + E)` space.

**Edges:** One neighbour does not change under a sort. An empty list is safe to sort. Without the sort, the first lane of DFS depends on the add order.
:::

4. Why is DFS `0 1 3 2`? Why does `2` arrive at the end?

:::answer
**Answer:** DFS is `0 1 3 2`. `2` arrives at the end because the first lane `0 → 1 → 3` reaches it as a neighbour of `3`.

The smaller neighbour of `0` is `1`. The new neighbour from `1` is `3`. The neighbours of `3` are `1` and `2`. `1` is seen and `2` is not, so `2` is written there. Back at `0`, the second neighbour `2` is already seen, so it is skipped. The direct edge `0-2` does not print earlier.

```java Dsa16Q4.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q4 {
    static void dfs(List<List<Integer>> g, int u, boolean[] seen, StringBuilder sb) {
        seen[u] = true;
        if (sb.length() > 0) sb.append(' ');
        sb.append(u);
        for (int v : g.get(u)) if (!seen[v]) dfs(g, v, seen, sb);
    }
    public static void main(String[] args) {
        // the first branch is 0-1-3, and 2 is reached from 3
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

**Time and space:** DFS is `O(V + E)` time and `seen` is `O(V)` space.

**Edges:** One node is only `0`. An empty neighbour list stops the walk. Without `seen`, `1` returns to `0` and the stack keeps growing. A start at `3` changes the line.
:::

5. Why does `3` come after `2` in BFS?

:::answer
**Answer:** The line is `0 1 2 3`. `3` comes after `2` because `2` is queued from `0` first.

`0` enqueues `1`, then `2`. `3` is not a neighbour of `0`. `3` is enqueued when `1` leaves, and by then `2` is already in the line. BFS finishes the nodes that are one edge away before the farther node.

```java Dsa16Q5.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class Dsa16Q5 {
    public static void main(String[] args) {
        // 2 is queued from 0 before 3 is queued from 1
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

**Time and space:** BFS is `O(V + E)` time and the queue is `O(V)` space.

**Edges:** One node is `0`. If the start is `3`, then `1` and `2` come first and `0` comes later. Without `seen`, `3` can enter the queue twice.
:::

6. What will DFS keep doing on this square without `seen`?

:::answer
**Answer:** The walk does not stop. The first five visits are `0 1 0 1 0`, bouncing on the edge `0-1`.

The first neighbour of `0` is `1`. The first neighbour of `1` is `0`. Without `seen`, the recursion returns to `0`, then to `1`, and the stack keeps growing. It gets stuck on the first edge before it can tour the square `0-1-3-2`. Remove the cap and the program falls on a stack overflow.

```java Dsa16Q6.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q6 {
    static void walk(List<List<Integer>> g, int u, StringBuilder sb, int[] left) {
        if (left[0] == 0) return;
        left[0]--;
        if (sb.length() > 0) sb.append(' ');
        sb.append(u);
        if (!g.get(u).isEmpty()) walk(g, g.get(u).get(0), sb, left);
    }
    public static void main(String[] args) {
        // no seen array, so the first neighbour of 1 is 0 again
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        StringBuilder sb = new StringBuilder();
        walk(g, 0, sb, new int[]{5});
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 0 1 0
```

**Time and space:** Without the cap the time does not stop and the stack is unbounded. With a cap of `5` the time is `O(1)`.

**Edges:** One node with no edge stops after one visit, because the neighbour list is empty. Two nodes on one edge bounce the same way. Add `seen` and the line becomes `0 1 3 2`.
:::

7. If you do not mark `3` when you put it into the queue, why can it appear twice?

:::answer
**Answer:** The print is `0 1 2 3 3`. Both `1` and `2` enqueue `3`, because `3` is not seen yet.

The mark happens on dequeue, not on enqueue. `1` enqueues `3`. `2` sees `3` in its list while `seen[3]` is still false, so a second entry is created. Both copies are printed. Mark at enqueue and `2` does not create the second entry.

```java Dsa16Q7.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class Dsa16Q7 {
    public static void main(String[] args) {
        // mark on dequeue, so 1 and 2 both enqueue 3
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
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(u);
            seen[u] = true;
            for (int v : g.get(u)) if (!seen[v]) q.addLast(v);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 2 3 3
```

**Time and space:** In this buggy walk `3` sits in the queue twice. The correct mark is `O(V + E)` time and `O(V)` space.

**Edges:** One node does not appear twice. If `3` has only one parent, it prints once. Set `seen[3] = true` at enqueue and the line stays `0 1 2 3`. A cycle can make this bug grow the queue further.
:::

## Assignment

On paper, write the same four lists, after the sort. Then trace both DFS and BFS from the start node `3`, not from `0`. Keep the neighbour order the same: smaller first. Mark `seen` on every new node in the same place the file marks it. In DFS, mark at the start of the call. In BFS, mark a node when it enters the queue, and mark the start as seen before the loop begins.

DFS from `3` will write `3` first, then the smaller neighbour `1`, then the new node `0` from `1`, then the new node `2` from `0`. The line should be `3 1 0 2`. The second neighbour of `3`, which is `2`, will already be seen by then. BFS from `3` will put `1` and `2` into the line first, then `0` will arrive from `1`, and nothing new will arrive from `2`. The line should be `3 1 2 0`. After the paper, write `3` in place of the start `0` in the file, run it, and match. Put `0` back when you want to see the sample again. The difference between the two walks stays the same when the start changes: DFS finishes the first lane, and BFS writes the nearer nodes first.

## Q&A

:::qa
What does an adjacency list store?
---
The index of the outer list is the node. The inner list is the neighbours of that node. In this graph `g.get(0)` holds `1` and `2`, and `g.get(3)` holds `1` and `2`. No separate object is built for a node. The node's number is its identity, from `0` to `3`.

Four empty lists are `add`ed first, then the edges are filled. Without the empty lists, `get` will crash. The edge is undirected, so every pair is written at both indexes. If `0-1` is only in the list of `0`, the way from `1` to `0` will not be visible.
:::

:::qa
Why do we sort the neighbours?
---
The walk follows the order of the neighbour list. The sort keeps the smaller number first, so DFS enters the smaller unseen neighbour first and BFS puts the smaller neighbour into the queue first. The lines in this sample, `0 1 3 2` and `0 1 2 3`, are built from that order.

With this edge array the lists are already sorted. If you remove the sort, today's output will not change. Tomorrow, if the pair `0-2` is written before `0-1`, then without the sort the list of `0` can be `2, 1` and the walk can change. The sort stops that change. The sample stays stable.
:::

:::qa
Why is the DFS line 0 1 3 2?
---
The start is `0`. Its neighbours are `1` then `2`, so the first lane is the lane of `1`. From `1` the new neighbour is `3`, because `0` is seen. From `3` the new neighbour is `2`, because `1` is seen. Both neighbours of `2` are seen. Back at `0`, `2` is also seen. The print is the order in which the calls started: `0`, `1`, `3`, `2`.

`2` is at the end even though it is a direct neighbour of `0`. DFS does not look at levels. It takes the first lane to the end, and `2` is met from `3` at the end of that lane. The work is already finished before the second lane starts.
:::

:::qa
Why is the BFS line 0 1 2 3?
---
The queue takes `0` out first and attaches its neighbours `1` and `2` at the back. Both are one edge away from `0`, so they come before `3`. When `1` is taken out, `3` is new, and it joins the queue. When `2` is taken out, `3` is seen. `3` is taken out at the end. The line is `0 1 2 3`.

This same graph was `0 1 3 2` in DFS. The data is the same. The question is different. BFS writes the nearer nodes first. `2` is near, and `3` is far. The queue keeps that distance, because the entry that arrived first leaves first and new neighbours always attach at the back.
:::

:::qa
What goes wrong without the seen array?
---
This graph has a cycle: from `0` to `1`, from `1` to `3`, from `3` to `2`, and from `2` to `0`. Without seen, DFS keeps making a recursive call around that same cycle. The stack keeps growing. The program will not finish by printing a visit order.

In BFS, `3` is also visible by two paths. Without a mark, both `1` and `2` will put it into the queue. `3` can be printed twice. `seen`, or a cousin of it such as a distance of `-1` in the next chapter, makes discovery happen once. A tree did not have this array because the edge that goes back was never written.
:::

:::qa
Why do DFS and BFS not mark seen at the same moment?
---
DFS marks when the call on the node starts. The call itself is "it has entered the line." Inside, `seen[u] = true` is the first line, then the print, then the neighbours. There is no separate queue.

BFS marks when the node enters the queue, while it waits to be taken out. The start was marked before the loop. A neighbour is marked before `addLast`. If you wait until removal, two parents can insert it twice. The goal in both is the same: one node is discovered once. The place is different according to the structure of the code.
:::
