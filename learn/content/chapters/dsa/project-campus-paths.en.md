---
title: Project: Campus paths
slug: project-campus-paths
section: dsa
description: Four buildings. On the same graph (0-1, 1-3), 2 parts remain and 0 to 3 is 2 hops.
tags: [capstone, union-find, bfs]
code: java
---

## Why it matters

Graphs, union-find, and shortest path were separate chapters, and this project brings them together on four buildings numbered `0`, `1`, `2`, and `3`. It asks two separate questions: how many separate groups exist, and how many hops one building is from another.

Edges `0-1` and `1-3` define one campus graph: uniting them leaves `2` parts (`{0, 1, 3}` and isolated `{2}`), and on that exact same graph the distance from `0` to `3` is `2` hops. Both programs print `2`—the number matches, even though the questions do not.

Where you'll see this in a real job: a gate-to-lab query often splits into two separate questions—how many disconnected pieces exist, and how many hops a path takes—so keep the units separate.

## Definition

This capstone combines two graph tools: union-find tells which buildings share a connected component, while BFS counts unweighted hops. Topological order applies only when directed edges mean before-and-after, whereas the hop graph here is undirected and has no ordering. Both outputs print `2`, with completely different meanings.

## Example

There are three ways to solve graph problems like this: brute force checks every pair directly even when it is slow, a better approach avoids repeated scans, and the optimal split uses the right tool for each question. Brute force scans the whole graph from every building to every other building. Better BFS records distances in one pass, and union-find shrinks the component count as edges arrive. The optimal split uses union-find for connectivity and BFS for hop count. Dijkstra is only needed when edge weights differ; here every edge is one hop, and negative weights do not apply to BFS.

Both files run on the same graph (`0-1` and `1-3`). In the union file, `0`, `1`, and `3` form one connected part and building `2` stays alone, so two successful unions on four buildings leave `4 - 2 = 2` parts.

The hop file builds an adjacency list from those same edges: `0-1` is one hop and `1-3` is the second, forming the path `0 -> 1 -> 3` with no direct `0-3` edge. Because building `2` is in a separate component, it never enters the queue, so `dist[2]` stays `-1` (meaning unvisited, not `0`), and the program prints only `dist[3]`, which is `2`.

If a direct edge `0-3` existed, the hop count would drop to `1`, making the old `2` wrong for that graph, while the component count would stay `2` since `0` and `3` are already in the same component. The hop count changed, and the group count did not.

```java CampusParts.java run
public class CampusParts {
    public static void main(String[] args) {
        // four buildings, same graph edges 0-1 and 1-3 leave two parts: {0,1,3} and {2}
        int n = 4;
        int[][] edges = {{0, 1}, {1, 3}};
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int parts = n;
        for (int[] e : edges) parts -= unite(parent, rank, e[0], e[1]);
        System.out.println(parts);
    }
    static int find(int[] parent, int x) {
        if (parent[x] != x) parent[x] = find(parent, parent[x]); // path compression
        return parent[x];
    }
    static int unite(int[] parent, int[] rank, int a, int b) {
        int ra = find(parent, a);
        int rb = find(parent, b);
        if (ra == rb) return 0;
        if (rank[ra] < rank[rb]) {
            parent[ra] = rb;
        } else if (rank[rb] < rank[ra]) {
            parent[rb] = ra;
        } else {
            parent[rb] = ra;
            rank[ra]++;
        }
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
import java.util.*;

public class CampusHops {
    public static void main(String[] args) {
        // same graph edges 0-1 and 1-3; BFS with adjacency list in O(n + e)
        int n = 4;
        int[][] edges = {{0, 1}, {1, 3}};
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] dist = {-1, -1, -1, -1};
        int[] q = new int[n];
        int head = 0, tail = 0;
        dist[0] = 0;
        q[tail++] = 0;
        while (head < tail) {
            int u = q[head++];
            for (int v : adj.get(u)) {
                if (dist[v] < 0) {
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

`CampusHops` prints `2`—a hop count, not a component count—and both files operate on the same graph (`0-1`, `1-3`). Building `2` is in its own component, so `dist[2]` stays `-1`.

Tracing the union parent array on its own: it starts as `[0, 1, 2, 3]`, becomes `[0, 0, 2, 3]` (`3` parts) after `0-1`, and becomes `[0, 0, 2, 0]` (`2` parts) after `1-3`. Because `find(0) = find(1) = find(3) = 0` and `find(2) = 2`, there are two separate groups (`{0, 1, 3}` and `{2}`).

Meanwhile, in the hop file, `dist` starts as `-1, -1, -1, -1` with `dist[0] = 0` and `0` in the queue. When `0` leaves, edge `0-1` sets `dist[1] = 1` and enqueues `1`. When `1` leaves, edge `1-3` sets `dist[3] = 2` and enqueues `3`. When `3` leaves, no new buildings are reachable, and `2` never enters the queue, leaving `dist` as `0, 1, -1, 2`. Only the last cell is printed; adding the `2` from parts to this `2` would mix two different units (groups vs. hops), so always state the unit alongside the number.

## Dry run

The parent starts as `[0, 1, 2, 3]`, and the parts are `4`.
Unite `0-1` makes the parts `3`.
Unite `1-3` makes the parts `2` (`{0, 1, 3}` and `{2}`).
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

- **Parts.** The unions `0-1` and `1-3` leave two groups (`{0, 1, 3}` and `{2}`), and `CampusParts` prints `2`.
- **Hops.** On the same graph, `0-1-3` is two hops, and adjacency-list BFS prints `2` in `O(n + e)`.
- **Same graph.** Both files share the exact same edge list `{{0, 1}, {1, 3}}`.
- **Visit.** Building `2` is not on the hop path, so `dist[2]` stays `-1`.
- **Tool.** There is no weight, so BFS is enough. Union-find is only for the group.

The next chapter is greedy.
There the best local choice is final, and you do not go back.

## Practice

1. How many parts remain?

:::answer
`2`. Uniting `0-1` and `1-3` on four buildings leaves `{0, 1, 3}` as one group and `{2}` as the second group. `CampusParts` prints that `2`.
:::

2. How many hops is `3` from `0`?

:::answer
`2`. The path is `0-1-3`. `CampusHops` prints `2` using adjacency-list BFS. There is no direct edge `0-3`.
:::

3. If a new edge `2-3` is added to this same graph, how many parts remain and what is `dist[2]` from `0`?

:::answer
`1` part remains because all four buildings are now connected, and `dist[2]` is `3` hops (`0 -> 1 -> 3 -> 2`).
:::

## Interview Q&A

:::qa
Why do both programs print 2?
---
`CampusParts` counts components: `0-1` and `1-3` form `{0, 1, 3}` as one part and `{2}` as the other, so the print is `2`. `CampusHops` counts unweighted distance on the same graph: `0-1-3` is two hops, so the print is `2`. The number matches and the question does not. Say the unit.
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
`CampusParts` uses path compression and union by rank, so each union-find operation runs in `O(α(n))` amortized time. BFS is `O(n + e)`. Brute force scans each pair on its own. The optimal split keeps union-find for the group and BFS for the hop. Do not turn one print into the answer of the other.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
5. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
