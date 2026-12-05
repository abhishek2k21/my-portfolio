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

A system like Ola's could store city roads this way: places are nodes, and a road that runs both ways is an edge in both lists. Following one road to its end is DFS. Looking at nearby junctions before farther ones is BFS. That is a public graph idea, not a private Ola number.

## 1. Adjacency list

:::company
name: Ola
hi: Ek system jaise Ola shehar ki sadkon ko jagah aur unke connections ki list mein rakh sakta hai. Yeh public graph idea hai, Ola ka private number nahi.
en: A system like Ola's could store city roads as places and the list of roads that join each place. This is a public graph idea, not a private Ola number.
:::

:::steps
title: City roads as lists
subtitle: Like Ola, each place keeps a list of its roads
nodes: Place | Roads | Both ways
captions: node number | neighbours | undirected
pill: ok | list
step: 1. Two lists | One road is written in the list of both places | focus: 0
step: 2. Sort | The smaller number comes first, so the walk stays the same | focus: 1
step: 3. Both ways | This node is Both ways. Its role in the picture is undirected. | focus: 2
:::

### 1.1 Nodes and edges

:::steps
title: Nodes and edges
subtitle: Like a worked trace of Nodes and edges
nodes: 0 | 3 | 0-1 | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 0 | A node here is not an object. | focus: 0
step: 2. 3 | A node is a number, from to . | focus: 1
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

A system like Ola's could keep each place and the roads that leave it in a list like this. A road that can be driven both ways would be stored from both ends. That is a public way to store a city graph. It is not a private map number.

### 1.2 Sort the neighbours

Both files sort the neighbours with `nbrs.sort(Integer::compareTo)`. That puts the smaller number first. If the list were `2, 1`, it would become `1, 2`. The lists in this sample do not change because of the sort, because the edge array already filled them in increasing order. The job of the sort is stability. You can write the edge line as `0-2` first and `0-1` later, and the neighbours of `0` will still be `1` then `2`.

The walk reads this order. DFS will enter the smaller unseen neighbour first. BFS will put the smaller neighbour into the queue first. Without the sort, both answers depend on the order of the edge array. An interview sample moves when some pair is swapped up or down. After the sort, the sample stays put.

`Integer::compareTo` is a method reference. It means sort the integers in the list by their own compare. You could also think of `Collections.sort`. Here the list sorts itself. There are four small lists. It is not expensive. The benefit is that the trace in the next subsection stays the same on every machine.

> Remember: an undirected edge is written in both lists. The neighbours are sorted, so the smaller number comes first. The walk follows that order.

Do not mix the index and the value. `g.get(2)` means the list of node `2`. Inside that list are `0` and `3`. `2` itself is the index of that list, not a value in the list. This chapter has no separate `value` field on a node. The node's name is its number.

## 2. DFS

:::company
name: Ola
hi: Ek system jaise Ola ek sadak pe gehra chal kar us path ko khatam kar sakta hai, phir agli sadak. Yeh DFS hai, Ola ka private number nahi.
en: A system like Ola's could follow one city road until that path ends, and only then try the next road. That is DFS, not a private Ola number.
:::

:::steps
title: One road, all the way
subtitle: Like Ola, one road is followed until that path ends
nodes: Start | Deep | Seen
captions: place 0 | next road | stop the loop
pill: ok | dfs
step: 1. Go deep | Finish the whole lane of the first unseen neighbour | focus: 0
step: 2. Mark seen | Do not call again around a cycle | focus: 1
step: 3. Seen | This node is Seen. Its role in the picture is stop the loop. | focus: 2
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

A system like Ola's could follow one city road this way: stay on the first new road until that path has nowhere new to go, then try the next road out of the start. That is DFS. It is a public walk, not a private routing number.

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
name: Ola
hi: Ek system jaise Ola pehle paas ke junctions ko dekh sakta hai, phir door ke junctions ko. Yeh BFS hai, Ola ka private number nahi.
en: A system like Ola's could look at nearby junctions before farther junctions. That is BFS, not a private Ola number.
:::

:::steps
title: Nearby junctions first
subtitle: Like Ola, a nearby road is checked before a far road
nodes: Start | Near | Far
captions: queue | one road away | two roads away
pill: ok | bfs
step: 1. Queue | Whoever entered first leaves first | focus: 0
step: 2. Mark on entry | A junction enters the line only once | focus: 1
step: 3. Far | This node is Far. Its role in the picture is two roads away. | focus: 2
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
step: 4. removeFirst | At the start the queue holds , and is already true, before the loop. | focus: 3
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
step: 1. 1 | Both and are one edge away from . | focus: 0
step: 2. 2 | Both are printed before . | focus: 1
step: 3. 0 | is two edges away, whether the path is or . | focus: 2
step: 4. 3 | BFS finishes the one-edge nodes first, then the two-edge nodes. | focus: 3
:::

Both `1` and `2` are one edge away from `0`. Both are printed before `3`. `3` is two edges away, whether the path is `0-1-3` or `0-2-3`. BFS finishes the one-edge nodes first, then the two-edge nodes. DFS wrote `3` before `2`, because it had gone deep into a lane. BFS does not get stuck in a lane. It finishes the line like a level.

The mark happens at insertion so that `3` enters the queue only once. `1` inserts it and marks it seen. When `2` sees `3` in its list, `seen[3]` is true, and a second entry is not created. If you mark at removal and not at insertion, both `1` and `2` will insert `3`, because `3` will not be seen before either of them is removed. `3` can appear twice in the print. In this file the mark is earlier, so `3` appears once.

The level order of a tree is a cousin of this queue. The difference is `seen`, and the difference is that the neighbour list is not a pair of left and right fields. In place of left and right there is `for (int v : g.get(u))`. The sort has made the "left first" promise from the order of the numbers. The smaller neighbour joins the line first.

A system like Ola's could look at junctions one road away before junctions two roads away. The queue keeps that order, because a new neighbour always joins at the back. That is BFS. It is a public idea, not a private Ola number.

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
2. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/). Each component is `O(V + E)`. A matrix input still has to be read in `O(V^2)`.
3. [Clone Graph](https://leetcode.com/problems/clone-graph/). BFS or DFS is `O(V + E)`. A map goes from the old node to the new node. A cycle needs `seen`.
4. [Course Schedule](https://leetcode.com/problems/course-schedule/). Cycle detection is `O(V + E)`. Kahn's algorithm with indegree has the same bill.
5. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/). Two BFS walks are `O(rows * cols)`. Not uphill. Follow the heights.
6. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/). Multi-source BFS is `O(rows * cols)`. If a fresh orange remains, return `-1`.
7. [Word Ladder](https://leetcode.com/problems/word-ladder/). BFS is `O(n * L^2)` where `L` is the word length. Do not put a visited word back on the queue.
## Summary

- **1. Adjacency list.** An undirected edge is written in both directions.
- **2. DFS.** DFS is depth-first, like the preorder of a tree.
- **3. BFS.** The queue does what it did in level order.
- an undirected edge is written in both lists. The neighbours are sorted, so the smaller number comes first. The walk follows that order.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. What is the neighbour list of node `0`, and what is the neighbour list of node `3`?

:::answer
Start from `0`, `3`. An undirected edge is written in both directions. `0-1` means `1` is in the list of `0`, and `0` is in the list of `1`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is the edge `0-1` written in both lists?

:::answer
Start from `0-1`. A system like Ola's could store city roads this way: places are nodes, and a road that runs both ways is an edge in both lists. Looking at nearby junctions before farther ones is BFS. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. If you remove the sort, do the lists change on this particular edge array? Why is the sort still there?

:::answer
Start from the sample in the question. These lists are built from the edge array `{{0, 1}, {0, 2}, {1, 3}, {2, 3}}`. On every pair the code puts `e[1]` into the list of `e[0]` and puts `e[0]` into the list of `e[1]`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is DFS `0 1 3 2`? Why does `2` arrive at the end?

:::answer
Start from `0 1 3 2`, `2`. DFS is depth-first, like the preorder of a tree. You arrive at a node, you write it, you finish the whole lane of the first unseen neighbour, and then you take the next neighbour. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does `3` come after `2` in BFS?

:::answer
Start from `3`, `2`. How does an adjacency list store nodes and edges, and why do we sort the neighbours? Why does DFS run deep along one path, and how does `seen` stop a cycle? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. What will DFS keep doing on this square without `seen`?

:::answer
Start from `seen`. The recursion and the queue from the tree come back here. Without `seen`, DFS would keep spinning around the same square. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. If you do not mark `3` when you put it into the queue, why can it appear twice?

:::answer
Start from `3`. The mark happens at insertion so that `3` enters the queue only once. When `2` sees `3` in its list, `seen[3]` is true, and a second entry is not created. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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
