---
title: Topological sort
slug: topological-sort
section: dsa
description: Edges 0 to 1, 0 to 2, 1 to 3, and 2 to 3. Kahn's order is 0 1 2 3.
tags: [graph, topo, kahn]
code: java
---

## Why it matters

In a course schedule the earlier course has to come before the later one.
An edge from `0` to `1` means `0` comes first.
This lesson has four nodes.
The edges are `0->1`, `0->2`, `1->3`, and `2->3`.
Kahn's order is `0 1 2 3`.
The second line is `4`, which means every node was placed.

`3` can arrive only after both `1` and `2` have left the queue.
`1` and `2` depend only on `0`.
They do not depend on each other.
Their order therefore comes from the edge list.

Where you'll see this in a real job: a build step with no dependency runs first.

## Definition

A topological order of a directed graph puts the source of every edge before its target.
The English term is topological order.
Kahn counts indegree.
Indegree means how many edges point at a node.
A node whose indegree is `0` enters the queue.
Taking it out decreases the indegree of each outgoing edge.
A tiny example is these four nodes.
The print is `0 1 2 3`.

## Example

Brute force tries every order and checks the edges.
On `n` nodes there are `n!` orders.
A better DFS can build the order from finish times.
That is also `O(n + e)`.
The optimal choice here is Kahn, because a node of indegree `0` is safe now.
The time is `O(n + e)`.
The extra space is the queue.

Build the indegree first.
No edge points at `0`, so its indegree is `0`.
One edge from `0` points at `1`, so its indegree is `1`.
One edge from `0` points at `2`, so its indegree is `1`.
Edges from `1` and `2` point at `3`, so its indegree is `2`.
The queue starts with only `0`.

When `0` leaves, the indegree of `1` and of `2` becomes `0`.
`0->1` is earlier in the edge list, so `1` enters the queue first.
Then `2` enters.
When `1` leaves, the indegree of `3` is still `1`.
`3` does not enter yet.
When `2` leaves, the indegree of `3` becomes `0`.
Then `3` enters the queue.
`3` leaves, and the queue is done.
There are four removals.
The first line is `0 1 2 3`.
The second line is `4`.

If `2` entered before `1`, the order would be `0 2 1 3`.
Both orders are valid.
This is not a claim that the order is unique.
It is the order of this edge list.

```java TopoOrder.java run
public class TopoOrder {
    public static void main(String[] args) {
        // edges 0->1, 0->2, 1->3, 2->3. Kahn prints 0 1 2 3
        int n = 4;
        int[] indeg = new int[n];
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) indeg[e[1]]++;
        int[] q = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
        int seen = 0;
        while (head < tail) {
            int u = q[head++];
            if (seen > 0) System.out.print(" ");
            System.out.print(u);
            seen++;
            for (int[] e : edges) {
                if (e[0] != u) continue;
                indeg[e[1]]--;
                if (indeg[e[1]] == 0) q[tail++] = e[1];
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

`CycleSeen` is the cycle `0->1` and `1->0`.
Both indegrees are `1`.
No node has indegree `0`.
The queue stays empty.
The number of placed nodes is `0`.
A cycle has no order in which every edge points forward.

```java CycleSeen.java run
public class CycleSeen {
    public static void main(String[] args) {
        // 0->1 and 1->0. both indegrees are 1, so nothing is placed
        int[] indeg = {1, 1};
        int placed = 0;
        for (int d : indeg) if (d == 0) placed++;
        System.out.println(placed);
    }
}
```

**Expected output**

```output
0
```

If you take `3` out while its indegree is still `1`, `3` appears before an edge that still requires it.
That order is wrong.
Kahn waits for indegree `0` for this reason.

Write the indegree array from the start: `0, 1, 1, 2`.
`tail` grows when a new zero appears.
`head` grows when a node leaves.
When `head` and `tail` are equal, the queue is empty.
`seen` grows on every removal.
`seen` equal to `4` means four nodes were placed.
If the edge `2->3` were missing, the starting indegree of `3` would stay `1`.
`3` would reach zero as soon as `1` leaves.
An order could still exist, but the dependency would have changed.
Do not change the edges in this file until you build a new indegree.
Do not paste the old print onto the new graph.

## Dry run

The starting indegree is `0:0`, `1:1`, `2:1`, `3:2`.
The queue holds only `0`.
When `0` leaves, `1` and `2` enter.
`1` leaves, and `3` is still at `1`.
`2` leaves, the indegree of `3` becomes `0`, and `3` enters.
The line is `0 1 2 3` and the count is `4`.
On the cycle `0->1`, `1->0` there is no first removal, so the print is `0`.

## Common mistakes

- Using an undirected edge here. A topological order needs a direction.
- Expecting `4` on a cycle. A cycle can place `0` nodes.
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

3. Can the order of `1` and `2` change?

:::answer
Yes. If `2` enters the queue before `1`, the order is `0 2 1 3`. Both orders are valid. This program prints `0 1 2 3` because the edges put `1` into the queue first.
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
Each node enters the queue once, and each edge decreases an indegree once. The time is `O(n + e)`. The queue uses `O(n)` extra space. Brute force would check `n!` orders. Kahn is the optimal choice here because the start is visible.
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
