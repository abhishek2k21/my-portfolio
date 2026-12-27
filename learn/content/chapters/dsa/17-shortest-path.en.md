---
title: Shortest Path
slug: shortest-path
section: dsa
description: BFS distance on unweighted graphs, Dijkstra on non-negative weights, and Bellman-Ford with path reconstruction.
tags: [shortest-path, bfs, dijkstra]
---

## Why it matters

The last chapter wrote the visit order. This chapter asks how far a node is from `0`.

In the first file, every edge is one hop: `0-1`, `0-2`, `1-3`, and `2-3`. Node `1` is one hop from `0`, while `3` is two hops away along either `0-1-3` or `0-2-3`.

The second file is directed: `0` to `1` costs `1`, `1` to `3` costs `1`, `0` to `2` costs `4`, and `2` to `3` costs `1`, with no edges going back. The cheapest path to `3` is `0-1-3` with cost `2`, whereas `0-2-3` totals `5`, and the cost to `2` is `4`.

## Definition

On an unweighted graph, the shortest path has the fewest edges, which breadth-first search finds because the first visit always takes the fewest hops.

On non-negative weights (including `0`), the shortest path has the smallest sum, and Dijkstra expands the next cheapest vertex using a priority queue. Negative weights break that rule, because the best `d` settled so far must never become cheaper later.

:::diagram
title: Hops and weights on the code graph
caption: Both 0-1-3 and 0-2-3 are 2 hops in BFS. With weights, 0-1-3 costs 1+1=2 while 0-2-3 costs 4+1=5, so Dijkstra picks 0-1-3.
node: 0 | 0
node: 1 | 1 | 0
node: 2 | 2 | 0
node: 3 | 3 | 1
link: 0 | 1 | 1
link: 1 | 3 | 1
link: 0 | 2 | 4
link: 2 | 3 | 1
:::

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

Brute tries every path and keeps the smallest sum. The path count grows fast. The better answer on an unweighted graph is BFS, O(n + e). The optimal answer on non-negative weights (`w >= 0`) is Dijkstra. With a simple binary heap the time is O((n + e) log n). Bellman-Ford is the tool when a weight can be negative, and it costs `O(n * e)`. Do not run Dijkstra and hope.

### 1. Unweighted BFS distance

#### 1.1 Sentinel `-1` and unit hops

Every slot in `dist` starts at `-1` (meaning unreachable so far), except `dist[0] = 0`. Each unweighted edge adds `1` hop.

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

### 2. Dijkstra on non-negative weights

#### 2.1 Graph and priority queue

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
        System.out.println(dist[3] == Integer.MAX_VALUE ? -1 : dist[3]);
        System.out.println(dist[2] == Integer.MAX_VALUE ? -1 : dist[2]);
    }
}
```

**Expected output**

```output
2
4
```

### 3. Bellman-Ford and path reconstruction

#### 3.1 Negative edges and parent pointers

Think of Bellman-Ford like price-drop rumors rippling across `n - 1` hops: instead of locking the cheapest node greedily, relax **all** `e` edges `n - 1` times (`O(n * e)`), which works even with negative edge weights (and detects a negative cycle if an `n`-th pass still improves a distance).

To reconstruct the actual path, keep `int[] parent` initialized to `-1`, set `parent[v] = u` whenever `u -> v` improves `dist[v]`, and walk backward from target to source. Always convert any remaining `Integer.MAX_VALUE` (used internally for relax comparisons) to `-1` before printing so unreachable nodes never print `2147483647`.

```java BellmanFordPath.java run
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
public class BellmanFordPath {
    public static void main(String[] args) {
        // directed graph with a negative edge: 0->1 (4), 0->2 (5), 2->1 (-3)
        int n = 3;
        int[][] edges = {{0, 1, 4}, {0, 2, 5}, {2, 1, -3}};
        int[] dist = new int[n];
        int[] parent = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        Arrays.fill(parent, -1);
        dist[0] = 0;
        for (int i = 0; i < n - 1; i++) {
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    parent[v] = u;
                }
            }
        }
        boolean hasNegCycle = false;
        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                hasNegCycle = true;
                break;
            }
        }
        int target = 1;
        if (hasNegCycle) {
            System.out.println("negative cycle");
        } else if (dist[target] == Integer.MAX_VALUE) {
            System.out.println(-1);
            System.out.println("[]");
        } else {
            List<Integer> path = new ArrayList<>();
            for (int cur = target; cur != -1; cur = parent[cur]) path.add(cur);
            Collections.reverse(path);
            System.out.println(dist[target]);
            System.out.println(path);
        }
    }
}
```

**Expected output**

```output
2
[0, 2, 1]
```

## Dry run

The same four vertices are here. Each unweighted edge is one hop. The BFS distance from `0` to `3` is `2`, through `1` or through `2`. The distance to `1` is `1`. Those are the two printed lines: `2`, then `1`.

The weighted edges are `0` to `1` at cost `1`, `1` to `3` at cost `1`, `0` to `2` at cost `4`, and `2` to `3` at cost `1`. The cheap path to `3` is `0-1-3`, total `2`. `0-2-3` totals `5`, so `3` does not improve. The program prints `2` for vertex `3`. The second line is the distance `4` of vertex `2`.

`BellmanFordPath` relaxes `{0->1 (4), 0->2 (5), 2->1 (-3)}` for `n - 1 = 2` passes: `dist[1]` starts at `4` via `0->1`, `dist[2]` becomes `5`, and `2->1 (-3)` lowers `dist[1]` to `2` (`parent[1] = 2`, `parent[2] = 0`). The extra negative-cycle pass finds no smaller edge, so it prints `2` and `[0, 2, 1]`.

## Common mistakes

- Using DFS for the fewest hops. DFS finds a path, not the shortest hop count.
- Using Dijkstra with a negative weight. Settling a vertex the first time is no longer final.
- Updating a distance and forgetting to push that new distance into the priority queue.
- Treating an unreachable vertex as distance `0` or printing raw `Integer.MAX_VALUE` (`2147483647`). Use `Integer.MAX_VALUE` internally for Dijkstra/Bellman-Ford comparisons, and convert unreachable nodes to `-1` at output, matching BFS.

## Summary

- **Hops.** When every edge costs `1`, distance is a hop count. `3` is two hops from `0`. `1` is one hop from `0`.
- **First visit.** BFS takes out the nodes with fewer hops first. The first value written is the smaller one. A second visit does not change `dist[3]`.
- **Weights.** The sum of `0-1-3` is `2`. The sum of `0-2-3` is `5`. The direct cost to `2` is `4`.
- **Relax.** Write a new total only when it is smaller than the old `dist`. The smaller distance leaves the queue first.
- **Negative and paths.** Dijkstra handles non-negative weights (`0` allowed); use Bellman-Ford for negative edges, `parent[]` for path reconstruction, and convert `Integer.MAX_VALUE` to `-1` for unreachable nodes.

## Practice

1. On a new weighted graph with `0 -> 1 (5)`, `0 -> 2 (2)`, and `2 -> 1 (-1)`, why does Bellman-Ford find distance `1` to node `1`?

:::answer
**Answer:** Direct `0 -> 1` costs `5`, whereas `0 -> 2 -> 1` costs `2 + (-1) = 1`. Because `2 -> 1` has a negative weight, Bellman-Ford relaxes all edges `n - 1` times so `dist[1]` updates from `5` down to `1`.

```java Dsa17Q1.java run
import java.util.Arrays;
public class Dsa17Q1 {
    public static void main(String[] args) {
        // 0->2 (2) then 2->1 (-1) beats direct 0->1 (5)
        int n = 3;
        int[][] edges = {{0, 1, 5}, {0, 2, 2}, {2, 1, -1}};
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        for (int i = 0; i < n - 1; i++) {
            for (int[] e : edges) {
                if (dist[e[0]] != Integer.MAX_VALUE && dist[e[0]] + e[2] < dist[e[1]]) {
                    dist[e[1]] = dist[e[0]] + e[2];
                }
            }
        }
        System.out.println(dist[1]);
    }
}
```

**Expected output**

```output
1
```
:::

2. On a new 5-node graph with edges `0-1`, `0-2`, `1-4`, `2-3`, and `3-4`, what does `-1` mean in `dist`, and from which node does `4` first become `2`?

:::answer
**Answer:** `-1` means unvisited (no path seen yet). `4` first becomes `2` from node `1`. Every slot starts at `-1` except `dist[0] = 0`; `0` sets `dist[1] = 1` and `dist[2] = 1`, and then `1` sets `dist[4] = 2` before `3` is even reached.

```java Dsa17Q2.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
public class Dsa17Q2 {
    public static void main(String[] args) {
        // -1 means unseen; 4 is first written from node 1
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 5; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 4}, {2, 3}, {3, 4}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[5];
        Arrays.fill(dist, -1);
        int firstFrom = -1;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(0);
        dist[0] = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : g.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == 4 && firstFrom == -1) firstFrom = u;
                    q.addLast(v);
                }
            }
        }
        System.out.println(-1);
        System.out.println(firstFrom);
        System.out.println(dist[4]);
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

3. Why does Dijkstra still work when an edge has weight `0`?

:::answer
**Answer:** Adding `0` never shrinks the current path total, so the greedy choice of the smallest `dist` in the priority queue remains valid.

```java Dsa17Q3.java run
public class Dsa17Q3 {
    public static void main(String[] args) {
        // adding 0 never decreases the path cost
        int d = 2, w = 0;
        System.out.println(d + w >= d);
    }
}
```

**Expected output**

```output
true
```
:::

## Interview Q&A

:::qa
Why is an unweighted distance a hop?
---
Every edge has unit cost `1`, so BFS counts edges (`1` to node `1`, `2` to node `3`).
:::

:::qa
Why is the first visit the shortest?
---
BFS expands nodes in increasing hop order, so the first time a vertex is reached is guaranteed to have the fewest edges.
:::

:::qa
Why does Dijkstra write 2 for node 3?
---
`0 -> 1 -> 3` sums to `1 + 1 = 2`, which is smaller than `0 -> 2 -> 3` (`4 + 1 = 5`).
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
2. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) — Medium (later, after ch20 DP/BFS)
3. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) — Medium
4. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) — Hard
6. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) — Medium
