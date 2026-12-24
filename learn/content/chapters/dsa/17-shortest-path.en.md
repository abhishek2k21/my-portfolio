---
title: Shortest Path
slug: shortest-path
section: dsa
description: BFS distance on an unweighted graph, and Dijkstra on a tiny weighted graph.
tags: [shortest-path, bfs, dijkstra]
---

## Why it matters

The last chapter wrote the visit order. This chapter asks how far a node is from `0`.

In the first file, every edge is one hop: `0-1`, `0-2`, `1-3`, and `2-3`. Node `1` is one hop from `0`, while `3` is two hops away along either `0-1-3` or `0-2-3`.

The second file is directed: `0` to `1` costs `1`, `1` to `3` costs `1`, `0` to `2` costs `4`, and `2` to `3` costs `1`, with no edges going back. The cheapest path to `3` is `0-1-3` with cost `2`, whereas `0-2-3` totals `5`, and the cost to `2` is `4`.

## Definition

On an unweighted graph, the shortest path has the fewest edges, which breadth-first search finds because the first visit always takes the fewest hops.

On positive weights, the shortest path has the smallest sum, and Dijkstra expands the next cheapest vertex using a priority queue. Negative weights break that rule, because the best `d` settled so far must never become cheaper later.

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

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

Brute tries every path and keeps the smallest sum. The path count grows fast. The better answer on an unweighted graph is BFS, O(n + e). The optimal answer on positive weights is Dijkstra. With a simple binary heap the time is O((n + e) log n). Bellman-Ford is the tool when a weight can be negative, and it costs more. Do not run Dijkstra and hope.

#### 1.2 First visit is the shortest

Every slot of `dist` starts at `-1` (meaning no path yet), except `dist[0] = 0`. Node `0` leaves the queue and sets `dist` to `1` for both `1` and `2`. Next, `1` leaves and writes `dist[1] + 1` onto `3`, which is `2`. When `2` later visits `3`, `dist[3]` is no longer `-1`, so the check fails and the second `+ 1` never runs. The program prints `dist[3]` then `dist[1]`: `2` and `1`.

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

The graph is directed, so the loop adds `{e[1], e[2]}` only to `g.get(e[0])`, where `e[2]` is the weight and no reverse edge is built. You cannot go from `3` to `0` or from `2` to `0`.

```text
0 --1--> 1 --1--> 3
0 --4--> 2 --1--> 3
```

The priority queue stores `{distance, node}` pairs, and its comparator compares `a[0]` with `b[0]` so the smaller distance leaves first. This acts as a min-heap on `int[]` rather than `Integer`, starting with `{0, 0}`.

#### 2.2 Relax an edge

First, `{0, 0}` leaves the queue, setting `dist[1] = 1` from `0` to `1` and `dist[2] = 4` from `0` to `2`.

Next, `{1, 1}` leaves because `1` is smaller than `4`, updating `dist[3]` to `1 + 1 = 2`.

Node `3` leaves next because its distance `2` is smaller than node `2`'s distance of `4`, and since `3` has no outgoing edges, nothing changes.

Finally, `{4, 2}` leaves, and the candidate from `2` to `3` is `4 + 1 = 5`; since `5` is not smaller than the `2` already in `dist[3]`, no update happens.

Printing `dist[3]` gives `2` and `dist[2]` gives `4`. Even though `2` is only one hop away in the drawing, its edge cost is `4`.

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

The same four vertices are here. Each unweighted edge is one hop. The BFS distance from `0` to `3` is `2`, through `1` or through `2`. The distance to `1` is `1`. Those are the two printed lines: `2`, then `1`.

The weighted edges are `0` to `1` at cost `1`, `1` to `3` at cost `1`, `0` to `2` at cost `4`, and `2` to `3` at cost `1`. The cheap path to `3` is `0-1-3`, total `2`. `0-2-3` totals `5`, so `3` does not improve. The program prints `2` for vertex `3`. The second line is the distance `4` of vertex `2`.

## Common mistakes

- Using DFS for the fewest hops. DFS finds a path, not the shortest hop count.
- Using Dijkstra with a negative weight. Settling a vertex the first time is no longer final.
- Updating a distance and forgetting to push that new distance into the priority queue.
- Treating an unreachable vertex as distance `0`. Leave the sentinel, and print the sentinel the program chose. Here the sentinel is `-1`.

## Summary

- **Hops.** When every edge costs `1`, distance is a hop count. `3` is two hops from `0`. `1` is one hop from `0`.
- **First visit.** BFS takes out the nodes with fewer hops first. The first value written is the smaller one. A second visit does not change `dist[3]`.
- **Weights.** The sum of `0-1-3` is `2`. The sum of `0-2-3` is `5`. The direct cost to `2` is `4`.
- **Relax.** Write a new total only when it is smaller than the old `dist`. The smaller distance leaves the queue first.
- **Negative.** This Dijkstra is direct only when no weight is negative. This code is not for a negative edge.

## Practice

1. In the unweighted graph, what are the two paths from `0` to `3`, and how many hops does each have?

:::answer
**Answer:** The paths are `0-1-3` and `0-2-3`. Both have `2` hops. There is no direct edge. The first path has two edges, so the hop count is `2`. The second path also has two edges.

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
**Answer:** `-1` means there is no path yet. `3` first becomes `2` from node `1`. Every slot starts at `-1`, except `dist[0] = 0`. `0` writes `1` on `1` and on `2`. Then `1` writes `2` on `3`.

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
**Answer:** The distance stays `2` the second time. The first visit from `1` already wrote `dist[3] = 2`. When `2` leaves, `dist[3]` is no longer `-1`. The check fails. The second `+ 1` does not run.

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
In this graph an edge has no separate price. Crossing one edge is one hop. `0` to `1` is one edge, so the distance is `1`. Both paths from `0` to `3` have two edges, so the distance is `2`. The code writes that `+ 1` onto `dist[u]`.
:::

:::qa
Why is the first visit the shortest?
---
BFS takes out the nodes that were discovered with fewer hops first. A new neighbour from one of them has hop `dist[u] + 1`. A later path has at least that many hops, because each edge adds one hop. The first value written is the smaller one. A later meeting of `3` from `2` does not update it.
:::

:::qa
Why does Dijkstra write 2 for node 3?
---
The weight from `0` to `1` is `1`, and the weight from `1` to `3` is `1`. The sum is `2`. When node `1` leaves the queue, its distance is `1`, and relax writes `2` into `dist[3]`. The sum from `0` to `2` to `3` is `4 + 1 = 5`, which is larger than `2`.
:::

:::qa
Why is the distance of node 2 equal to 4?
---
In this drawing there is one edge to `2`, from `0` to `2`, with weight `4`. There is no second path to `2`, because the graph is directed and there is no edge back from `3`. The first relax writes `dist[2] = 4`. Nothing later makes it smaller. In hops this is one hop, and the cost is separate.
:::

:::qa
Why should this code not be run with a negative weight?
---
This Dijkstra is direct only when no weight is negative. Taking the smaller distance first means the node you remove with the best `d` will not become cheaper later. A negative edge can break that promise. Bellman-Ford is a different tool for a negative weight, and it costs more.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
2. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) — Medium
3. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) — Medium
4. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) — Hard
6. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) — Medium
