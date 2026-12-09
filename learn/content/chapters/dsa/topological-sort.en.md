---
title: Topological sort
slug: topological-sort
section: dsa
description: Edges 0 to 1, 0 to 2, 1 to 3, and 2 to 3. Kahn's order is 0 1 2 3.
tags: [graph, topo, kahn]
code: java
---

## Why it matters

In a course schedule the earlier course has to come before the later one. An edge from `0` to `1` means `0` comes first. Where you'll see this in a real job: a fee slip is printed only after the marks are locked. In this lesson there are four nodes and the edges are `0->1`, `0->2`, `1->3`, and `2->3`. Kahn's order is `0 1 2 3`, and the number of placed nodes is `4`.

## Definition

A topological order of a directed graph puts the source of every edge before its target. Kahn counts indegrees. A node whose indegree is `0` enters the queue. Taking it out decreases the indegree of each outgoing edge.

Think of a mess. Counter `0` opens because nothing comes before it. `1` and `2` come after it. `3` waits until both have arrived.

## Example

Brute force tries every order and checks the edges. A better DFS can build the order from finish times. The optimal choice here is Kahn, because a node of indegree `0` is safe now. The time is O(n + e). The extra space is the queue.


Count it again, out loud. Say the input, then the unit, then the operation. This is a lesson assumption. It is not a company's graph. Change an input and the print changes. Do not paste the old number onto the new input. In an interview, say the formula. Name the box. Do not leave a generic step. Do not add a node count and an edge count on one line. Each printed line answers a different question. The first line and the second line are separate.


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


`TopoOrder` takes out `0`, then `1`, then `2`, then `3`. The second line is `4`, so every node was placed.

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


`CycleSeen` is the cycle `0->1` and `1->0`. Both indegrees are `1`. The queue stays empty. The number of placed nodes is `0`. A cycle does not produce a full order.

## Dry run

The starting indegrees are `0:0`, `1:1`, `2:1`, and `3:2`. The queue holds only `0`. Taking `0` out drops the indegree of `1` and `2` to `0`, so they enter the queue. Taking `1` out leaves the indegree of `3` at `1`. Taking `2` out drops the indegree of `3` to `0`, and `3` enters the queue. The line is `0 1 2 3` and the count is `4`. If `2` entered the queue before `1`, the order would be `0 2 1 3`. Here `1` comes first because of the edge order. This is not a claim that the order is unique. It is the order of this edge list.

Write each pop on its own. `0` leaves, and `1` and `2` enter. `1` leaves, and `3` does not enter yet. `2` leaves, and then `3` enters. `3` leaves and the queue ends. Four pops, and the second line is `4`. A cycle never produces those four pops. It does not even produce the first pop, so the print is `0`. If the edge list changes, do not repeat `0 1 2 3`. Build the indegree again, run the queue again, and take the new print. Node `3` enters the queue only after both `1` and `2` have left, because its starting indegree was `2`. One pop leaves it at `1`. The second pop leaves it at `0`. That is the dependency. `0` has no dependency, so it is first. `1` and `2` depend only on `0`, not on each other. Their relative order comes from the edge list, not from a second rule. In a cycle no node of indegree `0` remains, so not even one pop happens. In an interview, write the edges first, then the indegree, then the queue. The print comes after that. If you take `3` out while its indegree is still `1`, then `3` appears before an edge that still points at it. That is the wrong order. Kahn waits for indegree `0` for that reason.

## Common mistakes

- Using an undirected edge here. A topological order needs a direction.
- Expecting `4` on a cycle. A cycle can place `0` nodes.
- Treating `0 1 2 3` as the order of every graph.
- Forgetting to decrease the indegree, so the queue stops early.

## Summary

- **Kahn.** A node of indegree `0` comes first.
- **Order.** On this edge list the print is `0 1 2 3`.
- **Count.** The second line is `4`, so every node was placed.
- **Cycle.** `CycleSeen` prints `0`, because there is no start.
- **Time.** O(n + e). Each edge decreases an indegree once.

The next pattern is union-find, where components join without an order.

## Practice

1. What is the first line for this graph?

:::answer
`0 1 2 3`. `0` starts because its indegree is `0`. Then `1`, then `2`, then `3`. The second line is `4`, the number of placed nodes. The order belongs to this edge list.
:::

2. How many nodes are placed on the cycle `0->1`, `1->0`?

:::answer
`0`. Both indegrees are `1`, so the queue stays empty. `CycleSeen` prints that. A full order does not exist inside a cycle.
:::

3. Can the order of `1` and `2` change?

:::answer
Yes, if `2` enters the queue before `1`. The order would then be `0 2 1 3`. Both orders are valid. This program prints `0 1 2 3` because the edges enqueue `1` first.
:::

## Interview Q&A

:::qa
When does a topological sort apply?
---
When the work has an order and an edge means the source comes first. A course schedule, build steps, and a fee slip that waits for a lock. An undirected graph does not define this order. A cycle means there is no order in which every edge points forward.
:::

:::qa
What does TopoOrder print?
---
The first line is `0 1 2 3`. The edges are `0->1`, `0->2`, `1->3`, and `2->3`. `0` comes first because its indegree is `0`. The second line is `4`, which means every node was placed. This is not a trace from a company's scheduler.
:::

:::qa
How do you recognise a cycle?
---
When the placed nodes at the end are fewer than `n`. In `CycleSeen` there are two nodes and zero of them are placed. The queue never runs, because no node has indegree `0`. A DFS back edge also names a cycle. Here Kahn's count is enough.
:::

:::qa
What is the complexity?
---
Each node enters the queue once and each edge decreases an indegree once. The time is O(n + e). The queue uses O(n) extra space. Brute force checks every permutation, which is n! orders. A better DFS on finish times is also O(n + e). Kahn is the optimal choice here because the start is visible.
:::

:::qa
Why is the order not unique?
---
`1` and `2` can both follow `0`, and there is no edge between them. The queue prints them in the order they were enqueued. In this program `1` is first. Another valid order is `0 2 1 3`. In an interview, say that any valid order is fine as long as the edges still point forward.
:::

## Problems

Solve these yourself. Open the statement, build it, then look at the tag.

1. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
2. [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) — Medium
3. [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) — Medium
4. [All Ancestors of a Node in a Directed Acyclic Graph](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/) — Medium
5. [Topological sort](https://www.geeksforgeeks.org/problems/topological-sort/1) — Medium
6. [Course Schedule](https://www.geeksforgeeks.org/problems/course-schedule/1) — Medium
