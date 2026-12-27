---
title: Topological sort
slug: topological-sort
section: dsa
description: Edges 0 to 1, 0 to 2, 1 to 3, and 2 to 3. Kahn's order is 0 1 2 3.
tags: [graph, topo, kahn]
code: java
---

## Why it matters

In a course schedule, an earlier course must come before a later one, so an edge from `0` to `1` means `0` comes first. This lesson uses four nodes with edges `0->1`, `0->2`, `1->3`, and `2->3`: Kahn's algorithm produces `0 1 2 3`, and the second output line is `4`, meaning every node was placed.

Node `3` can enter only after both `1` and `2` have left the queue. Since `1` and `2` depend only on `0` and not on each other, their relative order comes directly from the edge list.

Where you'll see this in a real job: a build step with no remaining dependencies runs first.

## Definition

A topological order of a directed graph places the source of every edge before its target. Kahn's algorithm tracks each node's indegree—the number of incoming edges—and puts any node with indegree `0` into a queue. Removing a node decreases the indegree of each outgoing target, and on these four nodes, the result is `0 1 2 3`.

## Example

Brute force tries every permutation and checks the edges, which means `n!` orders on `n` nodes. A better DFS builds the order from finish times in `O(n + e)` time. The optimal choice here is Kahn's algorithm, because any node with indegree `0` is immediately safe to place, running in `O(n + e)` time and `O(n + e)` space (for the adjacency list, plus `O(n)` for indegrees and queue).

First, build the indegree array: no edge points at `0` (indegree `0`), one edge from `0` points at `1` (indegree `1`), one edge from `0` points at `2` (indegree `1`), and edges from `1` and `2` point at `3` (indegree `2`), so the queue starts with only `0`.

When `0` leaves, the indegrees of both `1` and `2` drop to `0`; since `0->1` appears earlier in the edge list, `1` enters the queue before `2`. When `1` leaves, `3`'s indegree is still `1`, so `3` waits; when `2` leaves, `3`'s indegree drops to `0` and `3` enters. After `3` leaves, the queue is empty—four removals in total—printing `0 1 2 3` on the first line and `4` on the second.

If `2` had entered before `1`, the order would be `0 2 1 3`. Both orders are valid, as topological order is not necessarily unique; this is simply the order produced by this edge list.

```java TopoOrder.java run
import java.util.*;

public class TopoOrder {
    public static void main(String[] args) {
        // edges 0->1, 0->2, 1->3, 2->3. Adjacency list + Kahn prints 0 1 2 3 in O(n + e)
        int n = 4;
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indeg[e[1]]++;
        }
        int[] q = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
        int seen = 0;
        while (head < tail) {
            int u = q[head++];
            if (seen > 0) System.out.print(" ");
            System.out.print(u);
            seen++;
            for (int v : adj.get(u)) {
                indeg[v]--;
                if (indeg[v] == 0) q[tail++] = v;
            }
        }
        System.out.println();
        System.out.println(seen);
    }
}
```

**Expected output**

```output
0 1 2 3
4
```

`CycleSeen` runs the full Kahn loop on the cycle `0->1` and `1->0`: both indegrees are `1`, so the queue stays empty, `0` nodes are placed, and `placed < n` (`true`) detects the cycle.

```java CycleSeen.java run
import java.util.*;

public class CycleSeen {
    public static void main(String[] args) {
        // 0->1 and 1->0: run Kahn's loop and detect cycle when placed < n
        int n = 2;
        int[][] edges = {{0, 1}, {1, 0}};
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indeg[e[1]]++;
        }
        int[] q = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
        int placed = 0;
        while (head < tail) {
            int u = q[head++];
            placed++;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) q[tail++] = v;
            }
        }
        System.out.println(placed);
        System.out.println(placed < n);
    }
}
```

**Expected output**

```output
0
true
```

**Edge-direction warning:** In prerequisite problems like Course Schedule, `[a, b]` often means "`b` must come before `a` (`b -> a`)", not `a -> b`. Flipping all edge directions reverses the dependency order (the reverse of any valid topological order is valid on the flipped graph, though when multiple valid orders exist a tie-breaking run may pick a different valid reverse), so always verify the input convention first.

If you removed `3` while its indegree were still `1`, `3` would appear before an edge that still requires it, which is why Kahn's algorithm waits for indegree `0`.

Write down the starting indegree array: `0, 1, 1, 2`. `tail` advances whenever a new zero appears, `head` advances whenever a node leaves, and when `head` equals `tail`, the queue is empty. `seen` increments on every removal, so `seen == 4` confirms all four nodes were placed. If `seen` finishes smaller than `n`, at least one cycle blocked the remaining nodes from ever reaching indegree `0`. If the edge `2->3` were missing, `3` would start with indegree `1` and reach zero as soon as `1` leaves—an order would still exist, but with a different dependency. Do not change the edges in this file without recomputing the indegree and expected output.

## Dry run

The starting indegree is `0:0`, `1:1`, `2:1`, `3:2`.
The queue holds only `0`.
When `0` leaves, `1` and `2` enter.
`1` leaves, and `3` is still at `1`.
`2` leaves, the indegree of `3` becomes `0`, and `3` enters.
The line is `0 1 2 3` and the count is `4`.
On the cycle `0->1`, `1->0` there is no first removal, so the print is `0`.

## Common mistakes

- Using an undirected edge here, or reversing the prerequisite edge direction (`b -> a` vs `a -> b`).
- Expecting `4` on a cycle. On a cycle, `placed < n`.
- Treating `0 1 2 3` as the order of every graph. Another valid order is `0 2 1 3`.
- Forgetting to decrease indegree. The queue then stops, and the count never reaches `n`.

## Summary

- **Kahn.** A node of indegree `0` enters the queue first, and then its edges decrease.
- **Order.** On this edge list the print is `0 1 2 3`, because `1` enters before `2`.
- **Count.** The second line is `4`, which means every node was placed.
- **Cycle.** On `0->1` and `1->0` there is no start, so `CycleSeen` prints `0`.
- **Time.** Each node enters the queue once and each edge decreases once, so the time is `O(n + e)`.

The next chapter is union-find.
There the question is the group, not the order.

## Practice

1. What is the first line of this graph?

:::answer
`0 1 2 3`. `0` starts because its indegree is `0`. Then `1`, then `2`, then `3`. The second line is `4`, the number of placed nodes. The order belongs to this edge list.
:::

2. How many nodes are placed on the cycle `0->1`, `1->0`?

:::answer
`0`. Both indegrees are `1`, so the queue stays empty. `CycleSeen` prints that `0`. A full order does not exist in a cycle, because no node can come first.
:::

3. On a new input `n = 3` with edges `0->1`, `1->2`, and `2->1`, how many nodes does Kahn place and does it detect a cycle?

:::answer
Only `0` is placed (`placed = 1`), while `1` and `2` stay stuck in the cycle. Since `1 < 3`, Kahn detects the cycle.
:::

## Interview Q&A

:::qa
When does topological sort apply?
---
It applies when the work has an order and an edge means the source comes first. A course schedule and a build step have this shape. An undirected graph does not define this order. A cycle has no order in which every edge points forward.
:::

:::qa
What does TopoOrder print?
---
The first line is `0 1 2 3`. The edges are `0->1`, `0->2`, `1->3`, and `2->3`. `0` comes first because its indegree is `0`. The second line is `4`, which means every node was placed. This is the trace of this edge list.
:::

:::qa
How do you recognize a cycle?
---
The placed count at the end is less than `n`. `CycleSeen` has two nodes and places `0`. The queue never runs, because no node has indegree `0`. Kahn's count is enough here.
:::

:::qa
What is the complexity?
---
Each node enters the queue once, and each edge decreases an indegree once. The time is `O(n + e)`, and the space is `O(n + e)` for the adjacency list plus `O(n)` for the indegree array and queue. Brute force would check `n!` orders. Kahn is the optimal choice here because the start is visible.
:::

:::qa
Why is the order not unique?
---
`1` and `2` can both follow `0`, and there is no edge between them. The queue prints them in the order it stored them. In this program `1` is first. Another valid order is `0 2 1 3`. Any valid order is fine as long as the edges do not break.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
2. [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) — Medium
3. [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) — Medium
4. [All Ancestors of a Node in a Directed Acyclic Graph](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/) — Medium
5. [Topological sort](https://www.geeksforgeeks.org/problems/topological-sort/1) — Medium
6. [Course Schedule](https://www.geeksforgeeks.org/problems/course-schedule/1) — Medium
