---
title: Shortest Path
slug: shortest-path
section: dsa
description: BFS distance on an unweighted graph, and Dijkstra on a tiny weighted graph.
tags: [shortest-path, bfs, dijkstra]
---

## Introduction

The previous chapter walked the same four nodes and wrote an order. The question in this chapter is not the order. The question is: how far is some node from `0`? In the first file every edge is one hop. There is no weight. The graph is undirected, and the edges are the same: `0-1`, `0-2`, `1-3`, `2-3`. From `0` to `3` is two hops. From `0` to `1` is one hop.

In the second file the edges are directed and their weights differ. The weight from `0` to `1` is `1`. The weight from `1` to `3` is `1`. The weight from `0` to `2` is `4`. The weight from `2` to `3` is `1`. There is no edge back. Dijkstra finds the cheapest path in these weights. The cost to `3` is `2`, along the path `0-1-3`. The cost to `2` is `4`, the direct edge.

This chapter asks three questions. Why does BFS write distance on an unweighted graph, and why is the first visit the shortest? When a weight arrives, how does Dijkstra relax an edge? Why should this code not be run on a negative weight, and why does a hop count lie when the weights differ?

There are two complete files. `BfsDistance` prints two numbers: `dist[3]` then `dist[1]`. `DijkstraDemo` prints two numbers: `dist[3]` then `dist[2]`. Write the paths on paper first, then match the output. The heap chapter is useful here, because Dijkstra's priority queue takes out the smallest distance first.

A system like Google Maps could count each road segment as one hop when every segment has the same cost, and it could add the costs when the roads differ. Ola routing could use the same public idea. The weights in this chapter are the sample in the file. They are not a private Google number and not a private Ola number.

## 1. Unweighted hops

:::company
name: Google
hi: Ek system jaise Google Maps har road segment ko ek hop maan kar doori likh sakta hai jab har segment ka cost same ho. Ola routing bhi yahi public idea use kar sakti hai. Yeh Google ka private number nahi.
en: A system like Google Maps could count each road segment as one hop when every segment has the same cost. Ola routing could use the same public idea. This is not a private Google number.
:::

:::steps
title: Count the road segments
subtitle: Like Google, equal costs are counted as hops
nodes: Start | One hop | Two hops
captions: distance 0 | a neighbour | node 3
pill: ok | hops
step: 1. First visit | Write the distance the first time a node is seen | focus: 0
step: 2. Plus one | Add one segment to the parent's hop count | focus: 1
step: 3. Two hops | This node is Two hops. Its role in the picture is node 3. | focus: 2
:::

### 1.1 BFS distance

:::steps
title: BFS distance
subtitle: Like a worked trace of BFS distance
nodes: 1 | 0 | dist[0] = 0 | dist[1] = 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | When every edge has cost , distance is a hop count. | focus: 0
step: 2. 0 | How many edges did you have to cross? | focus: 1
step: 3. dist[0] = 0 | From to there are zero edges, so . | focus: 2
step: 4. dist[1] = 1 | From to there is one edge, so . | focus: 3
:::

When every edge has cost `1`, distance is a hop count. How many edges did you have to cross? From `0` to `0` there are zero edges, so `dist[0] = 0`. From `0` to `1` there is one edge, so `dist[1] = 1`. From `0` to `2` there is also one edge, so `dist[2] = 1`. There is no direct edge from `0` to `3`. There are two paths: `0-1-3` and `0-2-3`. Both have two edges, so `dist[3] = 2`.

`BfsDistance` builds the same adjacency list, in both directions, like the previous file. This file has no `sort` line. From the order of the edge array the lists are built like this: `0` has `1` then `2`, `1` has `0` then `3`, `2` has `0` then `3`, and `3` has `1` then `2`. Distance does not change because of this order, because both paths to `3` have the same number of hops. The visit order can move. The hop count does not move.

`dist` starts at `-1`, from `Arrays.fill`. `-1` means there is no path yet. We set `0` to `0` and put it into the queue. The loop is BFS. Take out node `u`. Look at every neighbour `v`. If `dist[v]` is still `-1`, then `dist[v] = dist[u] + 1`, and attach `v` at the back. That `+ 1` is the hop. One edge forward from the parent.

The trace is short. The queue starts with `0`, distance `0`. From `0`, both `1` and `2` are `-1`, and both get distance `1`. Then `1` is taken out. The distance of `0` is already `0`, so leave it. `3` is still `-1`, and its distance becomes `1 + 1 = 2`. Then `2` is taken out. The distance of `3` is no longer `-1`, so the second path `0-2-3` does not write it again. Then `3` is taken out, and its neighbours are already written. The print of `dist[3]` is `2`, then `dist[1]` is `1`.

A system like Google Maps could count road segments this way when every segment has the same cost. One segment is one hop. Two segments are two hops. Ola routing could use the same public idea on roads that all cost the same. The hop numbers in this file are the chapter's sample, not a private travel time.

### 1.2 First visit is the shortest

BFS takes nodes out in order of distance. First distance `0`, then the nodes discovered at distance `1`, then the nodes discovered at distance `2`. When `v` is seen for the first time, it came from some `u` whose distance is the smallest pending level so far. The new distance is `dist[u] + 1`. Later, some other `u` will see it only when that `u` is at least this far, or farther. A new hop count cannot become smaller, because every edge is only one hop.

That is why the code writes the first visit and then closes the door. The check is `dist[v] == -1`. If it equals `-1`, write it. Otherwise leave the old value. `3` is met first from `1`, with value `2`. It is met again from `2`, and the value would be `2` again, but the code does not write the second time. If the second path had three edges, the first value `2` would still be correct. Replacing the first visit does not help on an unweighted graph.

`-1` here is the signal for unseen, like null. A hop count is not negative, so `-1` is free for an empty signal. A node that is still `-1` after the loop is never reached from `0`. This graph has no such node. The distance of all four is written. The print is only two of those places.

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

The first line is the hops from `0` to `3`. The second line is the hops from `0` to `1`. `dist[2]` would also be `1`, and the file does not print it. `dist[0]` is `0`, and that is not printed either. Do not read the output as "the name of a node." Both numbers are distances.

## 2. Weights

:::company
name: Google
hi: Ek system jaise Google Maps alag road costs ka sabse sasta raasta nikal sakta hai. Ola routing bhi yahi public idea use kar sakti hai. Yeh Google ka private number nahi.
en: A system like Google Maps could find the cheapest path when road costs differ. Ola routing could use the same public idea. This is not a private Google number.
:::

:::steps
title: Cheapest path
subtitle: Like Google, different costs produce the cheapest path
nodes: Cost | Next | Relax
captions: smallest first | priority queue | better total
pill: ok | weights
step: 1. Smallest cost first | The queue takes out the smallest distance | focus: 0
step: 2. Relax | Change the distance only when the new total is smaller | focus: 2
step: 3. Next | This node is Next. Its role in the picture is priority queue. | focus: 1
:::

### 2.1 Dijkstra

:::steps
title: Dijkstra
subtitle: Like a worked trace of Dijkstra
nodes: 1 | 0 | 2 | 4
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | Now the cost of an edge is not . | focus: 0
step: 2. 0 | From to there is a single hop, but the weight is . | focus: 1
step: 3. 2 | From to there are two hops, weights and , total . | focus: 2
step: 4. 4 | A hop count does not tell the truth here. | focus: 3
:::

Now the cost of an edge is not `1`. From `0` to `2` there is a single hop, but the weight is `4`. From `0` to `3` there are two hops, weights `1` and `1`, total `2`. A hop count does not tell the truth here. `2` is one hop away and it is still expensive. Dijkstra keeps the account of the weights.

The graph is directed. The loop puts `{e[1], e[2]}` only into `g.get(e[0])`. `e[2]` is the weight. No edge back is built. You cannot go from `3` to `0`. You cannot go from `2` to `0`.

```text
0 --1--> 1 --1--> 3
0 --4--> 2 --1--> 3
```

`dist` starts at `Integer.MAX_VALUE`. That is the signal for "there is no path yet." `-1` will not work here. Later the comparison is `d + w < dist[v]`. `-1` would look smaller than every real cost, and a new path would not improve it, because a new cost is not smaller than `-1`. A very large value loses this comparison, so the first real path replaces it. `dist[0] = 0` is the real path at the start.

The priority queue holds pairs: `{distance, node}`. The comparator compares `a[0]` with `b[0]`, smaller distance first. This is the min-heap from the previous chapter, on `int[]` instead of `Integer`. At the start the queue holds `{0, 0}`: distance `0`, node `0`.

A system like Google Maps could add a cost to each road and look for the cheapest total, not the fewest segments. Ola routing could use the same public idea. The weights `1` and `4` are the sample drawn in this chapter. They are not a private road toll.

### 2.2 Relax an edge

Relax means: improve the old distance by this edge, if the new total is smaller. Node `u` has distance `d`. The edge from `u` to `v` has weight `w`. If `d + w` is smaller than `dist[v]` so far, write `dist[v]` as `d + w` and put `{dist[v], v}` into the queue. An old, larger entry can keep sitting in the queue. We do not delete it separately.

`if (d != dist[u]) continue;` skips the old entry. When a pair is taken out of the queue and its `d` is no longer equal to `dist[u]`, a better distance for that node has already been found later. Do not open edges from that old pair. In this small graph no second pair like that is built. On every pop, `d` matches. The line is still that guard, so that in a larger graph an old long path does not do the work again.

The pop order of this sample is this.

First `{0, 0}` comes out. The new cost from `0` to `1` is `1`. `dist[1] = 1`. The new cost from `0` to `2` is `4`. `dist[2] = 4`.

Then `{1, 1}` comes out, because `1` is smaller than `4`. The cost from `1` to `3` is `1 + 1 = 2`. `dist[3] = 2`.

Then `{2, 3}` comes out, because the distance of node `3` is `2` and the distance of node `2` is still the larger `4`. Node `3` has no outgoing edge. Nothing is improved.

Then `{4, 2}` comes out. The candidate from `2` to `3` is `4 + 1 = 5`. `5` is not smaller than the current `dist[3]`, because `2` is already better. There is no update.

The print of `dist[3]` is `2`. The print of `dist[2]` is `4`. The cheap path to `3` is `0-1-3`. The only path to `2` is the direct edge, cost `4`. The total of `0-2-3` is `5`, and it does not improve `3`.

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

The first line is the best cost of node `3`. The second line is the best cost of node `2`. If you read it as a hop count, you will take `2` to mean `1`, because there is one edge. The file prints `4`, because the weight of that edge is `4`. This second number is the most important check in the chapter.

## 3. Limits

:::company
name: Google
hi: Ek system jaise Google Maps alag costs pe sirf hop count se doori na likhe, aur negative weight is tarah ke code ka case nahi hai. Ola routing bhi yahi public seema maanti hai. Yeh Google ka private number nahi.
en: A system like Google Maps would not trust a hop count when road costs differ, and this code is not for negative weights. Ola routing meets the same public limit. This is not a private Google number.
:::

:::steps
title: When the shortcut fails
subtitle: Like Google, a hop count is not used when costs differ
nodes: Same cost | Different cost | Negative
captions: BFS hops | Dijkstra | not this code
pill: warn | limit
step: 1. Same cost | The first BFS visit stays the shortest | focus: 0
step: 2. Different cost | Add the weights, and do not only count hops | focus: 1
step: 3. Negative | This node is Negative. Its role in the picture is not this code. | focus: 2
:::

### 3.1 No negative weights here

:::steps
title: No negative weights here
subtitle: Like a worked trace of No negative weights here
nodes: 1 | 4 | d | dist[u]
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | The weights in this graph are and . | focus: 0
step: 2. 4 | Both are greater than zero. | focus: 1
step: 3. d | The first-pop thinking of this Dijkstra stands on exactly that: when you take the smallest out of the queue and it matches , you treat that node's distance as final. | focus: 2
step: 4. dist[u] | A negative edge can later make some far path cheaper, even after that node was "final." Then this guard is not enough. | focus: 3
:::

The weights in this graph are `1` and `4`. Both are greater than zero. The first-pop thinking of this Dijkstra stands on exactly that: when you take the smallest `d` out of the queue and it matches `dist[u]`, you treat that node's distance as final. A negative edge can later make some far path cheaper, even after that node was "final." Then this guard is not enough.

A negative cycle is worse. A looping path whose total weight is negative can keep driving the distance down. New pairs will keep landing in the queue. The loop will not end. This file has no such cycle, and the weights are not negative. Do not run the code on a negative weight. A different algorithm is for that case. Its code is not here.

Adding a weight to `Integer.MAX_VALUE` also does not happen in this sample. Relax runs only when `d` is a real distance, reached from node `0`. The sentinel is only there to lose the comparison for now. Do not build an overflow by adding `w` to it. In this small file that addition never happens.

### 3.2 BFS is wrong when weights differ

:::steps
title: BFS is wrong when weights differ
subtitle: Like a worked trace of BFS is wrong when weights differ
nodes: BfsDistance | + 1 | 2 | 3
captions: start | check | result | edge
pill: ok | trace
step: 1. BfsDistance | That is correct when every edge has the same cost. | focus: 0
step: 2. + 1 | On the weighted drawing a hop count would say: is one hop away, is two hops away, so is near. | focus: 1
step: 3. 2 | The weights say the opposite. | focus: 2
step: 4. 3 | Two cheap hops together are cheaper than one expensive hop. | focus: 3
:::

`BfsDistance` treats every edge as `+ 1`. That is correct when every edge has the same cost. On the weighted drawing a hop count would say: `2` is one hop away, `3` is two hops away, so `2` is near. The weights say the opposite. The cost of `2` is `4`. The cost of `3` is `2`. Two cheap hops together are cheaper than one expensive hop. BFS cannot see this account, because it has no weight column.

Both paths to `3` are two hops, `0-1-3` and `0-2-3`, but the weights are `2` and `5`. A hop-count BFS will treat both as the same distance and stop at the first visit. By accident the first visit might write `2` from `1`, and the number would match. There is no such accident at node `2`. There the hop is `1` and the weight is `4`. So the rule of this section is: if the edges have the same cost, use BFS distance. If the costs differ and they are not negative, use Dijkstra.

Do not mix directed and undirected either. The first file writes every edge in both directions. The second file writes only in the given direction. A weight for going back from `2` to `0` is not in this drawing. Dijkstra does not invent it.

> Remember: if every edge has the same cost, BFS writes the hops, and the first visit is the shortest. If the costs differ, Dijkstra takes out the smaller distance first and relaxes an edge only when the new total is smaller. A negative weight is not a case for this code.

Look at both outputs together. The unweighted distance of `3` is `2`, and the weighted cost of `3` is also `2`. The numbers match, and the reason is different. In the unweighted file, `2` is a count of two edges. In the weighted file, `1 + 1` is the sum of two weights. They do not match at node `2`. The hop would be `1`. The weight is `4`. That same node tells you which file answers which question.

A system like Google Maps would not report a hop count as the answer when one road is much more costly than another. Ola routing meets the same public limit. Use hops when every segment costs the same. Add the costs when they differ. Do not feed a negative weight to this program.

## Complexity

On the unweighted graph, `0` to `3` is two hops and `0` to `1` is one hop. In BFS, the first time you touch a node is the fewest hops, because the queue walks level by level. Time is `O(V + E)` and space is `O(V)`. You cannot reach that node later with fewer hops when every edge is one hop. When weights differ, that story becomes false. The edge `0-2` of weight `4` and the path `0-1-3` of cost `2` are not what a hop count would say.

Dijkstra relaxes every edge. With a binary heap the next smallest is `O(log V)`. Each vertex leaves once and each edge is relaxed once, so the time is `O((V + E) log V)`. Space is `O(V)`. In the sample `dist[3]` is `2` and `dist[2]` is `4`. With a negative weight Dijkstra can be wrong, because a node that already left is not decreased again. On negative edges Bellman-Ford is `O(V * E)`. A negative cycle means there is no shortest path. This file has no negative weight.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| BFS distance, unweighted | `O(V + E)` | `O(V)` | The first visit is the shortest hop. It is wrong when weights differ. |
| Dijkstra, binary heap | `O((V + E) log V)` | `O(V)` | Relax. Non-negative weights. The sample has `dist[3] = 2`. |
| Bellman-Ford | `O(V * E)` | `O(V)` | Negative edges. `|V| - 1` rounds. One more round detects a cycle. |
| Naive rescan of all pairs | `O(V^3) or worse` | `O(V)` | Floyd is `O(V^3)` on a dense graph. It is not required on this small graph. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/). Eight directions, BFS `O(n^2)`. If the start or the end is blocked, return `-1`.
2. [Network Delay Time](https://leetcode.com/problems/network-delay-time/). Dijkstra is `O((V + E) log V)`. If any node is unreachable, return `-1`.
3. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/). A stop limit changes Dijkstra. A Bellman-style pass is a direct `O(K * E)`.
4. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/). Dijkstra on the effort, or binary search plus BFS.
5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/). Dijkstra on the time is `O(n^2 log n)` on the grid.
6. [01 Matrix](https://leetcode.com/problems/01-matrix/). Multi-source BFS is `O(rows * cols)`. Every 0 is a source.
7. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/). Dijkstra with a max heap. Probabilities multiply. They do not add.
## Summary

- **1. Unweighted hops.** When every edge has cost `1`, distance is a hop count.
- **2. Weights.** From `0` to `2` there is a single hop, but the weight is `4`.
- **3. Limits.** The weights in this graph are `1` and `4`.
- if every edge has the same cost, BFS writes the hops, and the first visit is the shortest. If the costs differ, Dijkstra takes out the smaller distance first and relaxes an edge only when the new total is smaller. A negative weight is not a case for this code.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. In the unweighted graph, what are the two paths from `0` to `3`, and how many hops does each have?

:::answer
Start from `0`, `3`. `BfsDistance` builds the same adjacency list, in both directions, like the previous file. From the order of the edge array the lists are built like this: `0` has `1` then `2`, `1` has `0` then `3`, `2` has `0` then `3`, and `3` has `1` then `2`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. What does `-1` mean in `dist`, and from which node does `3` first become `2`?

:::answer
Start from `-1`, `dist`, `3`, `2`. The first line is the hops from `0` to `3`. The second line is the hops from `0` to `1`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. When `3` is seen a second time from `2`, why does the code not change the distance?

:::answer
Start from `3`, `2`. BFS takes nodes out in order of distance. First distance `0`, then the nodes discovered at distance `1`, then the nodes discovered at distance `2`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. In the weighted graph, which path gives `3` the cost `2`? What is the total of `0-2-3`?

:::answer
Start from `3`, `2`, `0-2-3`. On the unweighted graph, `0` to `3` is two hops and `0` to `1` is one hop. In BFS, the first time you touch a node is the fewest hops, because the queue walks level by level. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does Dijkstra take node `3` out of the queue before node `2`?

:::answer
Start from `3`, `2`. The weights in this graph are `1` and `4`. The first-pop thinking of this Dijkstra stands on exactly that: when you take the smallest `d` out of the queue and it matches `dist[u]`, you treat that node's distance as final. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Which old entry does the line `d != dist[u]` skip?

:::answer
Start from `d != dist[u]`. `if (d != dist[u]) continue;` skips the old entry. When a pair is taken out of the queue and its `d` is no longer equal to `dist[u]`, a better distance for that node has already been found later. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why do a hop count and Dijkstra say `1` and `4` at node `2`?

:::answer
Start from `1`, `4`, `2`. Both paths to `3` are two hops, `0-1-3` and `0-2-3`, but the weights are `2` and `5`. A hop-count BFS will treat both as the same distance and stop at the first visit. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

On paper, write the distance of all four nodes in both graphs, starting from `0`. In the unweighted graph, `0` should be `0`, `1` should be `1`, `2` should be `1`, and `3` should be `2`. In the weighted graph, `0` should be `0`, `1` should be `1`, `2` should be `4`, and `3` should be `2`. Then one more question: if a directed edge from `0` to `3` with weight `10` is added, what does `dist[3]` stay? If the weight is `1`, what does it become? Write it by Dijkstra's rule, not by hops.

Weight `10` does not improve `3`, because `2` is already smaller. `dist[3]` stays `2`. Weight `1` does improve it, because `0 + 1` is smaller than the `2` so far. `dist[3]` becomes `1`. The `4` of node `2` stays the same in both thoughts, because the new edge does not touch `2`. After the paper, run the files without changing them and match their pairs of prints with your table. The first line of `BfsDistance` is the unweighted `3`. The second line of `DijkstraDemo` is the weighted `2`. These two numbers are the ones that often get mixed up.

## Q&A

:::qa
Why is an unweighted distance a hop?
---
In this graph an edge has no separate price. Crossing one edge is one hop. From `0` to `1` there is one edge, so the distance is `1`. Both paths from `0` to `3` have two edges, so the distance is `2`. The code writes that by adding `+ 1` to `dist[u]`.

`dist[0] = 0` because no edge has been crossed yet at the start. Everything else starts at `-1`, which means there is no path yet. The first time a neighbour is seen, a hop count replaces `-1`. The first line of the output is the hop of `3`, and the second is the hop of `1`.
:::

:::qa
Why is the first visit the shortest?
---
BFS takes out the nodes that were discovered at fewer hops first. A new neighbour found from them has hop `dist[u] + 1`. A later path will have at least that many hops, because every edge adds one hop. That is why the first value written is the small one.

The code closes this with `dist[v] == -1`. `3` first becomes `2` from `1`. When it is seen again from `2`, the check fails and the old `2` stays. Both paths in this graph are equal. If the second path were longer, the first value would still be correct. When the weights differ, closing the door this way can be wrong. That is the next section.
:::

:::qa
Why does Dijkstra write 2 for node 3?
---
The weight from `0` to `1` is `1`, and the weight from `1` to `3` is `1`. The sum of the two is `2`. When node `1` comes out of the queue, it has distance `1`, and relax writes `dist[3]` as `2`. The sum from `0` through `2` to `3` is `4 + 1 = 5`. `5` is not smaller than this `2`, so later there is no update from node `2`.

The queue takes node `3` out, with distance `2`, before node `2`, because `2` is smaller than `4` at that moment. Node `3` has no outgoing edge, so no new number is built on that pop. The first line of the print is that same `2`.
:::

:::qa
Why is the distance of node 2 equal to 4?
---
In this drawing there is one edge to `2`, from `0` to `2`, with weight `4`. There is no second path to `2`, because the graph is directed and there is no edge back from `3`. The first relax writes `dist[2] = 4`. Later nothing makes it smaller.

Look at it as hops and it is one hop. Look at it as weight and it is `4`. The file prints the weight. That is why the second line of `DijkstraDemo` is `4`. If you expect `1`, you are applying the BFS `+ 1` to this graph. Here it is not `+ 1`. It is `+ w`.
:::

:::qa
Why should a negative weight not be run in this code?
---
This Dijkstra is straight when the weights are not negative. Taking the smaller distance out first means: the node you are taking out now with the best `d` will not become cheaper later. A negative edge can break that promise. You will already have treated the node as final, and a later path will make it cheaper.

A negative cycle does not even stop the loop. The distance keeps falling, and new pairs keep arriving in the queue. The weights in this file are `1` and `4`. Both are positive. Do not make them negative and run this same `main`. After that change the sample output will no longer be the output of this chapter.
:::

:::qa
Why does a BFS hop count read wrong when the weights differ?
---
A hop count treats every edge as one. In the weighted graph there is one edge from `0` to `2` and there are two edges from `0` to `3`. BFS would call `2` near. The weights say the cost of `2` is `4` and the cost of `3` is `2`. Two cheap edges are cheaper than one expensive edge. The code that does `+ 1` never reads the weight column.

`BfsDistance` is correct on the unweighted file, because there every edge has the same cost and the first visit is the shortest. `DijkstraDemo` looks for the smaller total when the costs differ. The question starts with the same word, distance. The unit is different. One counts hops. The other adds weights.
:::
