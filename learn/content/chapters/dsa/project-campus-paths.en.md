---
title: Project: Campus paths
slug: project-campus-paths
section: dsa
description: Four buildings. Two unions leave two parts. The hop from 0 to 3 is 2.
tags: [capstone, union-find, bfs]
code: java
---

## Why it matters

Graphs, union-find, and shortest paths lived in separate chapters. A campus map asks for them together. Where you'll see this in a real job: from the gate to the lab there are two questions, how many separate groups exist, and how many hops separate one building from another. In this lesson there are four buildings. The unions `0-1` and `2-3` leave `2` parts. The hops `0-1` and `1-3` make the distance from `0` to `3` equal to `2`.

## Definition

This capstone joins two graph tools. Union-find says which buildings sit in one connected part. BFS counts unweighted hops. A topological order exists when a direction means before and after. The hop graph here is undirected.

Think of a campus. North block `0` and `1` share one path. South block `2` and `3` is separate. The lab `3` is two hops from the gate, with no direct edge.

## Example

Brute force scans the whole list from every building to every building. The better BFS writes distance once. Union-find drops the part count as edges arrive. That split is optimal when one question is connectivity and the other question is the hop count. Dijkstra is the tool when weights differ. There is no weight here.

In an interview, say it in this order. Name the buildings first. Then name the edges. Then say that the component question is union-find and the hop question is BFS. A topological order appears when an edge means before and after. The hop file in this capstone is undirected, so it does not produce an order. In the union file, `0` and `1` are one part and `2` and `3` are the other part, and there is no edge between the parts. That is why the parts are `2`. In the hop file, `0` to `1` is one hop and `1` to `3` is the second hop. Building `2` is not on that path, so `dist[2]` stays `-1`. The program prints only `dist[3]`, which is `2`. If a direct edge `0-3` existed, the hop count would be `1`. The old `2` would be wrong on that graph. There is no negative weight in this BFS. Dijkstra is the tool when the weights differ. Here every edge is one hop. Do not add the two prints. `2` parts is one question. `2` hops is the other question. They are equal in this lesson, and the meanings differ.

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

`CampusParts` prints `2`. Two unions on four buildings leave two parts.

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

`CampusHops` prints `2`. That is a hop count, not a component count.

## Dry run

The parent array starts as `[0, 1, 2, 3]` and the parts are `4`. Unite `0-1` makes the parts `3`. Unite `2-3` makes the parts `2`. There is no unite between the groups. The hop queue starts at `0` with distance `0`. The edge `0-1` gives building `1` distance `1`. The edge `1-3` gives building `3` distance `2`. Building `2` never enters that queue. The print is `2`.

Read the map twice, first the groups, then the hops. The buildings are `0`, `1`, `2`, and `3`. The union edges are only `0-1` and `2-3`. That makes the north one group and the south another group. There is no third unite, so the parts stop at `2`. The hop edges live in the other file: `0-1` and `1-3`. The queue starts at `0`. Building `1` receives distance `1`. Building `3` receives distance `2`. Building `2` never enters that queue, so its distance stays `-1`. If you add the parts' `2` to the hops' `2`, you merge two questions. An interviewer will ask for the unit. Say the first `2` is groups and the second `2` is hops. There is no direct edge `0-3` in this file. The path is `0` to `1` to `3`. There is no weight, so Dijkstra is not required. Every edge is one hop. There is no negative edge in this lesson. A topological order does not come out of this undirected map, because there is no before-and-after direction. Class order was a different chapter. Here the questions are only the group and the distance. Change an input and run both programs again. The old `2` can be wrong on a new edge.

## Common mistakes

- Treating parts `2` and hops `2` as one question.
- Reading a topological order out of the undirected hop graph.
- Assuming `dist[2]` is `0`. It is `-1`, because that building was not visited.
- Assuming a direct edge when the path is `0-1-3`.

## Summary

- **Parts.** `0-1` and `2-3` are two groups, and the print is `2`.
- **Hops.** `0` to `3` is two hops away, and the other print is `2`.
- **Different meaning.** The equal numbers are two different units.
- **Visit.** Building `2` is not on the hop path.
- **Tool.** There is no weight, so BFS is enough. Union is only for the group.

The next chapter is greedy, where a local choice builds the order.

## Practice

1. How many parts remain?

:::answer
`2`. Two successful unions on four buildings leave two parts. `CampusParts` prints that. It is not the hop count.
:::

2. How many hops is `0` from `3`?

:::answer
`2`. The path is `0-1-3`. `CampusHops` prints that. There is no direct edge.
:::

3. Why is building `2` off the hop path?

:::answer
The hop edges are only `0-1` and `1-3`. `2` is not joined to them. `dist[2]` stays `-1`. In the union file, `2` is in the other part, with `3`.
:::

## Interview Q&A

:::qa
Why do both programs print 2?
---
`CampusParts` counts components. `0-1` is one part and `2-3` is the other, so the print is `2`. `CampusHops` counts unweighted distance. `0-1-3` is two hops, so the print is `2`. The numbers match and the questions differ. In an interview, say the unit.
:::

:::qa
Where is topological sort in this capstone?
---
This hop graph is undirected, so Kahn's order does not apply. Use topo when an edge means before and after, such as class `0` before class `1`. On this map the questions are the group and the hop. Both tools are in the earlier chapters.
:::

:::qa
Why is Dijkstra not here?
---
Every edge costs `1` hop. BFS writes the shortest hop on the first visit. If the edge `0-2` had weight `4` and the path `0-1-3` had a smaller weight, Dijkstra would be the tool. A negative weight is not a case for this code.
:::

:::qa
What is the hop count if a direct edge 0-3 exists?
---
`1`. The queue would give `3` distance `1` straight from `0`. The old `2` is wrong on that graph. The parts can stay `2` if the union edges do not change. The hop changed and the group did not.
:::

:::qa
What is the complexity?
---
Union in this small file is a walk, O(n) in the worst chain. BFS is O(n + e). Brute force scans every pair separately. The optimal split keeps union-find for the group and BFS for the hop. Do not use one program's print as the other program's answer.
:::

## Problems

Solve these yourself. Open the statement, build it, then look at the tag.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
5. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
