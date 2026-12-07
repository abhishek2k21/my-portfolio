---
title: Shortest Path
slug: shortest-path
section: dsa
description: BFS distance on an unweighted graph, and Dijkstra on a tiny weighted graph.
tags: [shortest-path, bfs, dijkstra]
---

## Why it matters

The previous chapter walked the same four nodes and wrote an order. The question in this chapter is not the order. The question is: how far is some node from `0`? In the first file every edge is one hop. There is no weight. The graph is undirected, and the edges are the same: `0-1`, `0-2`, `1-3`, `2-3`. From `0` to `3` is two hops. From `0` to `1` is one hop.

In the second file the edges are directed and their weights differ. The weight from `0` to `1` is `1`. The weight from `1` to `3` is `1`. The weight from `0` to `2` is `4`. The weight from `2` to `3` is `1`. There is no edge back. Dijkstra finds the cheapest path in these weights. The cost to `3` is `2`, along the path `0-1-3`. The cost to `2` is `4`, the direct edge.

This chapter asks three questions. Why does BFS write distance on an unweighted graph, and why is the first visit the shortest? When a weight arrives, how does Dijkstra relax an edge? Why should this code not be run on a negative weight, and why does a hop count lie when the weights differ?

## Definition

On an unweighted graph, the shortest path is the fewest edges. Breadth-first search computes that, because the first time you reach a vertex is by the fewest hops. On a graph with positive weights, the shortest path is the smallest sum of weights. Dijkstra grows a frontier of the next cheapest vertex, using a priority queue. A negative weight breaks that rule.

:::diagram
title: Hops and weight are different
caption: A-B-D is 2 hops and weight 1+2=3. A-C-D is also 2 hops and weight 4+1=5. On an unweighted graph, BFS counts hops, not the numbers on the edges.
node: A | A
node: B | B | A
node: C | C | A
node: D | D | B
link: A | B | 1
link: B | D | 2
link: A | C | 4
link: C | D | 1
:::

## Example

Brute force tries every path and keeps the smallest sum. The path count explodes. The better unweighted answer is BFS, O(n + e). The optimal weighted answer, when every weight is positive, is Dijkstra. A simple implementation is O((n + e) log n) with a binary heap. Bellman-Ford is the tool when a weight can be negative, and it costs more. Do not run Dijkstra and hope.

#### 1.2 First visit is the shortest

```java BfsDistance.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Deque;
import java.util.List;
public class BfsDistance {
    public static void main(String[] args) {
        // lesson sample
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[4];
        Arrays.fill(dist, -1);
        Deque<Integer> q = new ArrayDeque<>();
        q.add(0);
        dist[0] = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : g.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.addLast(v);
                }
            }
        }
        System.out.println(dist[3]);
        System.out.println(dist[1]);
    }
}
```

**Expected output**

```output
2
1
```

#### 2.1 Dijkstra

The graph is directed. The loop puts `{e[1], e[2]}` only into `g.get(e[0])`. `e[2]` is the weight. No edge back is built. You cannot go from `3` to `0`. You cannot go from `2` to `0`.

```text
0 --1--> 1 --1--> 3
0 --4--> 2 --1--> 3
```

The priority queue holds pairs: `{distance, node}`. The comparator compares `a[0]` with `b[0]`, smaller distance first. This is the min-heap from the previous chapter, on `int[]` instead of `Integer`. At the start the queue holds `{0, 0}`: distance `0`, node `0`.

#### 2.2 Relax an edge

The pop order of this sample is this.

First `{0, 0}` comes out. The new cost from `0` to `1` is `1`. `dist[1] = 1`. The new cost from `0` to `2` is `4`. `dist[2] = 4`.

Then `{1, 1}` comes out, because `1` is smaller than `4`. The cost from `1` to `3` is `1 + 1 = 2`. `dist[3] = 2`.

Then `{2, 3}` comes out, because the distance of node `3` is `2` and the distance of node `2` is still the larger `4`. Node `3` has no outgoing edge. Nothing is improved.

Then `{4, 2}` comes out. The candidate from `2` to `3` is `4 + 1 = 5`. `5` is not smaller than the current `dist[3]`, because `2` is already better. There is no update.

```java DijkstraDemo.java run
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;
public class DijkstraDemo {
    public static void main(String[] args) {
        // lesson sample
        int n = 4;
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1, 1}, {1, 3, 1}, {0, 2, 4}, {2, 3, 1}};
        for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d != dist[u]) continue;
            for (int[] e : g.get(u)) {
                int v = e[0], w = e[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.add(new int[]{dist[v], v});
                }
            }
        }
        System.out.println(dist[3]);
        System.out.println(dist[2]);
    }
}
```

**Expected output**

```output
2
4
```
## Dry run

The same four vertices and edges as the graph chapter, each edge one hop. BFS distance from 0 to 3 is 2, through 1 or through 2, and the distance to 1 is 1. Those are the two printed lines. The weighted demo uses edges 0→1 cost 1, 1→3 cost 1, 0→2 cost 4, and 2→3 cost 1. The cheap path to 3 is 0-1-3 with total 2, not the direct-looking 0-2-3 which costs 5. The program prints 2 for vertex 3. The second printed line is the distance it records for vertex 2.

## Common mistakes

- Using DFS for fewest hops. DFS finds a path, not the shortest hop count.
- Running Dijkstra with a negative weight. The first time you settle a vertex is no longer final.
- Updating a distance and forgetting to push the new distance into the priority queue.
- Treating an unreachable vertex as distance 0. Leave it as a sentinel and print the sentinel your program chose.

## Summary

- **1. Unweighted hops.** When every edge has cost `1`, distance is a hop count.
- **2. Weights.** From `0` to `2` there is a single hop, but the weight is `4`.
- **3. Limits.** The weights in this graph are `1` and `4`.
- if every edge has the same cost, BFS writes the hops, and the first visit is the shortest. If the costs differ, Dijkstra takes out the smaller distance first and relaxes an edge only when the new total is smaller. A negative weight is not a case for this code.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. In the unweighted graph, what are the two paths from `0` to `3`, and how many hops does each have?

:::answer
**Answer:** The paths are `0-1-3` and `0-2-3`. Both have `2` hops. The undirected edges are `0-1`, `0-2`, `1-3`, and `2-3`. There is no direct edge from `0` to `3`. The first path has two edges, so the hop count is `3 - 1 = 2`.

```java Dsa17Q1.java run
public class Dsa17Q1 {
    static int hops(int[] nodes) { return nodes.length - 1; }
    public static void main(String[] args) {
        // each edge in the listed path is one hop
        int[] first = {0, 1, 3};
        int[] second = {0, 2, 3};
        System.out.println("0-1-3 " + hops(first));
        System.out.println("0-2-3 " + hops(second));
    }
}
```

**Expected output**

```output
0-1-3 2
0-2-3 2
```
:::

2. What does `-1` mean in `dist`, and from which node does `3` first become `2`?

:::answer
**Answer:** `-1` means no path yet. `3` first becomes `2` from node `1`. Every slot of `dist` starts at `-1`, except `dist[0] = 0`. Node `0` leaves the queue and writes `1` onto both `1` and `2`. Then node `1` leaves.

```java Dsa17Q2.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
public class Dsa17Q2 {
    public static void main(String[] args) {
        // -1 means unseen; 3 is first written from node 1
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[4];
        Arrays.fill(dist, -1);
        int parent = -1;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(0);
        dist[0] = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : g.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == 3 && parent == -1) parent = u;
                    q.addLast(v);
                }
            }
        }
        System.out.println(-1);
        System.out.println(parent);
        System.out.println(dist[3]);
    }
}
```

**Expected output**

```output
-1
1
2
```
:::

3. When `3` is seen a second time from `2`, why does the code not change the distance?

:::answer
**Answer:** The distance stays `2` on the second look. The code does not change it. The first visit, from `1`, has already written `dist[3] = 2`. When `2` leaves the queue, `3` is a neighbour, but `dist[3]` is no longer `-1`.

```java Dsa17Q3.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
public class Dsa17Q3 {
    public static void main(String[] args) {
        // second sight of 3 fails the -1 check, so 2 stays
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[4];
        Arrays.fill(dist, -1);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(0);
        dist[0] = 0;
        int first = -1;
        int second = -1;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : g.get(u)) {
                if (v == 3 && dist[v] != -1 && second == -1) second = dist[v];
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == 3) first = dist[v];
                    q.addLast(v);
                }
            }
        }
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
2
2
```
:::

## Interview Q&A

:::qa
Why is an unweighted distance a hop?
---
In this graph an edge has no separate price. Crossing one edge is one hop. From `0` to `1` there is one edge, so the distance is `1`. Both paths from `0` to `3` have two edges, so the distance is `2`. The code writes that by adding `+ 1` to `dist[u]`.
:::

:::qa
Why is the first visit the shortest?
---
BFS takes out the nodes that were discovered at fewer hops first. A new neighbour found from them has hop `dist[u] + 1`. A later path will have at least that many hops, because every edge adds one hop. That is why the first value written is the small one.
:::

:::qa
Why does Dijkstra write 2 for node 3?
---
The weight from `0` to `1` is `1`, and the weight from `1` to `3` is `1`. The sum of the two is `2`. When node `1` comes out of the queue, it has distance `1`, and relax writes `dist[3]` as `2`. The sum from `0` through `2` to `3` is `4 + 1 = 5`.
:::

:::qa
Why is the distance of node 2 equal to 4?
---
In this drawing there is one edge to `2`, from `0` to `2`, with weight `4`. There is no second path to `2`, because the graph is directed and there is no edge back from `3`. The first relax writes `dist[2] = 4`. Later nothing makes it smaller.
:::

:::qa
Why should a negative weight not be run in this code?
---
This Dijkstra is straight when the weights are not negative. Taking the smaller distance out first means: the node you are taking out now with the best `d` will not become cheaper later. A negative edge can break that promise. You will already have treated the node as final, and a later path will make it cheaper.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
2. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) — Medium
3. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) — Medium
4. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) — Hard
6. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) — Medium
