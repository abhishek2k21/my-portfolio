---
title: Project: Campus paths
slug: project-campus-paths
section: dsa
description: Four buildings. Two unions leave two parts. The hop from 0 to 3 is 2.
tags: [capstone, union-find, bfs]
code: java
---

## Why it matters

Graphs, union-find, and shortest path were separate chapters, and this project brings them together on four buildings numbered `0`, `1`, `2`, and `3`. It asks two separate questions: how many separate groups exist, and how many hops one building is from another.

Uniting `0-1` and `2-3` leaves `2` parts, while the hop edges `0-1` and `1-3` give a distance of `2` from `0` to `3`. Both programs print `2`—the number matches, even though the questions do not.

Where you'll see this in a real job: a gate-to-lab query often splits into two separate questions—how many disconnected pieces exist, and how many hops a path takes—so keep the units separate.

## Definition

This capstone combines two graph tools: union-find tells which buildings share a connected component, while BFS counts unweighted hops. Topological order applies only when directed edges mean before-and-after, whereas the hop graph here is undirected and has no ordering. Both outputs print `2`, with completely different meanings.

## Example

There are three ways to solve graph problems like this: brute force checks every pair directly even when it is slow, a better approach avoids repeated scans, and the optimal split uses the right tool for each question. Brute force scans the whole graph from every building to every other building. Better BFS records distances in one pass, and union-find shrinks the component count as edges arrive. The optimal split uses union-find for connectivity and BFS for hop count. Dijkstra is only needed when edge weights differ; here every edge is one hop, and negative weights do not apply to BFS.

In the union file, `0` and `1` form one part and `2` and `3` form the other, with no union between them, so two successful unions on four buildings leave `4 - 2 = 2` parts.

The hop file uses different edges: `0-1` is one hop and `1-3` is the second, forming the path `0 -> 1 -> 3` with no direct `0-3` edge. Building `2` never enters the queue, so `dist[2]` stays `-1` (meaning unvisited, not `0`), and the program prints only `dist[3]`, which is `2`.

If a direct edge `0-3` existed, the hop count would drop to `1`, making the old `2` wrong for that graph, while the component count could stay `2` if the union edges stayed the same. The hop count changed, and the group count did not. Always keep the two edge lists and their units distinct when explaining both outputs.

```java CampusParts.java run
public class CampusParts {
    public static void main(String[] args) {
        // four buildings. unions 0-1 and 2-3 leave two parts
        int n = 4;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int parts = n;
        parts -= unite(parent, 0, 1);
        parts -= unite(parent, 2, 3);
        System.out.println(parts);
    }
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x];
        return x;
    }
    static int unite(int[] parent, int a, int b) {
        int ra = find(parent, a);
        int rb = find(parent, b);
        if (ra == rb) return 0;
        parent[rb] = ra;
        return 1;
    }
}
```

**Expected output**

```output
2
```

`CampusParts` prints `2`.
That is parts, not hops.

```java CampusHops.java run
public class CampusHops {
    public static void main(String[] args) {
        // undirected hops 0-1 and 1-3. distance from 0 to 3 is 2
        int[][] edges = {{0, 1}, {1, 3}};
        int[] dist = {-1, -1, -1, -1};
        int[] q = new int[4];
        int head = 0;
        int tail = 0;
        dist[0] = 0;
        q[tail++] = 0;
        while (head < tail) {
            int u = q[head++];
            for (int[] edge : edges) {
                int v = -1;
                if (edge[0] == u) v = edge[1];
                else if (edge[1] == u) v = edge[0];
                if (v >= 0 && dist[v] < 0) {
                    dist[v] = dist[u] + 1;
                    q[tail++] = v;
                }
            }
        }
        System.out.println(dist[3]);
    }
}
```

**Expected output**

```output
2
```

`CampusHops` prints `2`—a hop count, not a component count—because the two files do not share the same graph. In an interview, always state which file answers which question: building `2` shares a group with `3`, even though `2` is not on the hop path.

Tracing the union parent array on its own: it starts as `[0, 1, 2, 3]`, becomes `[0, 0, 2, 3]` (`3` parts) after `0-1`, and becomes `[0, 0, 2, 2]` (`2` parts) after `2-3`. Because `find(1)` returns `0` and `find(3)` returns `2`, there are two separate groups with no third union.

Meanwhile, in the hop file, `dist` starts as `-1, -1, -1, -1` with `dist[0] = 0` and `0` in the queue. When `0` leaves, edge `0-1` sets `dist[1] = 1` and enqueues `1`. When `1` leaves, edge `1-3` sets `dist[3] = 2` and enqueues `3`. When `3` leaves, no new buildings are reachable, and `2` never enters the queue, leaving `dist` as `0, 1, -1, 2`. Only the last cell is printed; adding the `2` from parts to this `2` would mix two different units (groups vs. hops), so always state the unit alongside the number.

## Dry run

The parent starts as `[0, 1, 2, 3]`, and the parts are `4`.
Unite `0-1` makes the parts `3`.
Unite `2-3` makes the parts `2`.
There is no unite between the groups.
The hop queue starts at `0`, with distance `0`.
Edge `0-1` gives building `1` distance `1`.
Edge `1-3` gives building `3` distance `2`.
Building `2` never enters this queue.
The print is `2`, and that number is hops.

## Common mistakes

- Treating parts `2` and hops `2` as one question. They are different units.
- Taking a topological order from the undirected hop graph. There is no before-and-after direction.
- Reading `dist[2]` as `0`. It is `-1`, which means not visited.
- Assuming a direct edge when the path is `0-1-3`. Direct `0-3` is not in this file.

## Summary

- **Parts.** The unions `0-1` and `2-3` leave two groups, and `CampusParts` prints `2`.
- **Hops.** The path `0-1-3` is two hops, and `CampusHops` prints `2`.
- **Two files.** The group edges and the hop edges are not one graph.
- **Visit.** Building `2` is not on the hop path, so `dist[2]` stays `-1`.
- **Tool.** There is no weight, so BFS is enough. Union-find is only for the group.

The next chapter is greedy.
There the best local choice is final, and you do not go back.

## Practice

1. How many parts remain?

:::answer
`2`. Two successful unions on four buildings leave two parts. `CampusParts` prints that `2`. It is not a hop count. `0-1` is one group and `2-3` is the other.
:::

2. How many hops is `3` from `0`?

:::answer
`2`. The path is `0-1-3`. `CampusHops` prints that `2`. There is no direct edge `0-3`. Each edge is one hop.
:::

3. Why is building `2` not on the hop path?

:::answer
The hop edges are only `0-1` and `1-3`. `2` is not joined to them. `dist[2]` stays `-1`. In the union file, `2` is in the other part, with `3`.
:::

## Interview Q&A

:::qa
Why do both programs print 2?
---
`CampusParts` counts components. `0-1` is one part and `2-3` is the other, so the print is `2`. `CampusHops` counts unweighted distance. `0-1-3` is two hops, so the print is `2`. The number matches and the question does not. Say the unit.
:::

:::qa
Where is topological sort in this capstone?
---
This hop graph is undirected, so Kahn's order does not come out of it. Use topo when an edge means before and after, such as class `0` before class `1`. On this map the questions are the group and the hop. Both tools are in earlier chapters.
:::

:::qa
Why is Dijkstra not used here?
---
Every edge costs `1` hop. BFS writes the shortest hop on the first visit. If `0-2` had weight `4` and another path were smaller, Dijkstra would be the tool. A negative weight is not a case for this code.
:::

:::qa
If there is a direct edge 0-3, what is the hop?
---
`1`. The queue would give `3` distance `1` straight from `0`. The old `2` is wrong on that graph. The parts can stay `2` if the union edges do not change. The hop changed, and the group did not.
:::

:::qa
What is the complexity?
---
The parent walk in this small union file can take `O(n)`. BFS is `O(n + e)`. Brute force scans each pair on its own. The optimal split keeps union-find for the group and BFS for the hop. Do not turn one print into the answer of the other.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
5. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
