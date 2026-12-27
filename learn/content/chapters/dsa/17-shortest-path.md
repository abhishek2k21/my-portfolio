---
title: Shortest Path
slug: shortest-path
section: dsa
description: Unweighted graphs par BFS distance, non-negative weights par Dijkstra, aur path reconstruction ke saath Bellman-Ford.
tags: [shortest-path, bfs, dijkstra]
---

## Why it matters

Pichhle chapter ne visit order likha tha. Is chapter ka sawal yeh hai: `0` se kisi node tak kitna door hai?

Pehli file mein har edge ek hop hai, jahan edges `0-1`, `0-2`, `1-3`, aur `2-3` hain. `0` se `1` ek hop door hai aur `0` se `3` do hop door hai, chahe aap `0-1-3` raaste se jaayein ya `0-2-3` se.

Doosri file directed hai: `0` se `1` ka weight `1`, `1` se `3` ka weight `1`, `0` se `2` ka weight `4`, aur `2` se `3` ka weight `1` hai, aur wapas aane wali koi edge nahi hai. `3` tak sabse sasta raasta `0-1-3` hai jiska cost `2` hai, jabki `0-2-3` ka total `5` banta hai aur `2` tak ka seedha cost `4` hai.

## Definition

Unweighted graph par shortest path sabse kam edges hai, jise BFS nikalta hai kyunki pehli visit sabse kam hops se hoti hai.

Non-negative weights (jismein `0` bhi allowed hai) par shortest path weights ka sabse chhota sum hai, jise Dijkstra priority queue se nikalta hai. Negative weight yeh rule tod deta hai kyunki settle ho chuke node ka cost baad mein kam nahi hona chahiye.

:::diagram
title: Code graph par hops aur weights
caption: BFS mein 0-1-3 aur 0-2-3 dono 2 hops ke hain. Weights ke saath 0-1-3 ka cost 1+1=2 aur 0-2-3 ka 4+1=5 hai, isliye Dijkstra 0-1-3 chunta hai.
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

Brute har path try karta hai aur sabse chhota sum rakhta hai, jisse path count jaldi badhta hai. Better unweighted jawab BFS hai, O(n + e). Optimal non-negative-weight (`w >= 0`) jawab Dijkstra hai, jo binary heap ke saath O((n + e) log n) leta hai. Negative weight hone par Bellman-Ford use hota hai, jo `O(n * e)` leta hai.

### 1. Unweighted BFS distance

#### 1.1 Sentinel `-1` and unit hops

Shuru mein `dist` ka har slot `-1` (abhi unreachable) aur `dist[0] = 0` hota hai. Har unweighted edge `1` hop jodti hai.

#### 1.2 First visit is the shortest

Shuru mein `dist` ka har slot `-1` (koi raasta nahi) aur `dist[0] = 0` hota hai. `0` nikal kar `1` aur `2` par `1` likhta hai, phir `1` nikal kar `3` par `dist[1] + 1 = 2` likhta hai. Baad mein `2` se `3` milne par `dist[3]` `-1` nahi hota, isliye update nahi hota. Output `2` aur `1` aata hai.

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

Graph directed hai, isliye loop sirf `g.get(e[0])` mein `{e[1], e[2]}` daalta hai jahan `e[2]` weight hai, aur wapas aane wali koi edge nahi banti—aap `3` se `0` ya `2` se `0` nahi ja sakte.

```text
0 --1--> 1 --1--> 3
0 --4--> 2 --1--> 3
```

Priority queue `{distance, node}` pairs rakhti hai, aur comparator `a[0]` ko `b[0]` se compare karta hai taaki chhota distance pehle nikle. Yeh `Integer` ki jagah `int[]` par min-heap hai, jo `{0, 0}` se shuru hota hai.

#### 2.2 Relax an edge

Sabse pehle `{0, 0}` nikalta hai, jisse `0` se `1` ka `dist[1] = 1` aur `0` se `2` ka `dist[2] = 4` set hota hai.

Phir `{1, 1}` nikalta hai kyunki `1`, `4` se chhota hai, aur `1` se `3` ka cost `1 + 1 = 2` hone par `dist[3] = 2` ho jaata hai.

Agla node `3` nikalta hai kyunki uska distance `2`, node `2` ke `4` se chhota hai; `3` se koi outgoing edge na hone ke kaaran kuch nahi badalta.

Aakhir mein `{4, 2}` nikalta hai, aur `2` se `3` ka candidate `4 + 1 = 5` banta hai, jo `dist[3]` ke `2` se chhota nahi hai isliye koi update nahi hota.

`dist[3]` `2` aur `dist[2]` `4` print hota hai. Is graph mein `2` tak ek hi edge hai—hop se dekhein to ek hop, lekin cost `4` hai.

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

Bellman-Ford ko `n - 1` hops tak failti hui price-drop afwahon ki tarah samjho: sabse sasta node greedily lock karne ki jagah, **saare** `e` edges ko `n - 1` baar relax karo (`O(n * e)`), jo negative weights par bhi kaam karta hai (aur agar `n`-th pass mein bhi koi distance kam ho to negative cycle pakad leta hai).

Asli path wapas banane ke liye `int[] parent` ko `-1` se start karo, jab bhi `u -> v` `dist[v]` sudhare to `parent[v] = u` likho, aur target se source tak peeche chalo. Unreachable nodes ke liye andar `Integer.MAX_VALUE` rakhne ke baad print karte waqt hamesha `-1` mein badlo taaki `2147483647` print na ho.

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

Wahi chaar vertices hain. Har unweighted edge ek hop hai. `0` se `3` tak BFS distance `2` hai, `1` se ya `2` se. `1` tak distance `1` hai. Yahi do printed lines hain: `2`, phir `1`.

Weighted edges hain `0` se `1` cost `1`, `1` se `3` cost `1`, `0` se `2` cost `4`, aur `2` se `3` cost `1`. `3` tak sasta path `0-1-3` hai, total `2`. `0-2-3` total `5` hai, isliye `3` improve nahi hota. Program vertex `3` ke liye `2` print karta hai. Doosri line vertex `2` ki distance `4` hai.

`BellmanFordPath` `{0->1 (4), 0->2 (5), 2->1 (-3)}` ko `n - 1 = 2` passes mein relax karta hai: `dist[1]` pehle `4` (`0->1`) aur `dist[2]` `5` banta hai, phir `2->1 (-3)` se `dist[1]` ghat kar `2` (`parent[1] = 2`, `parent[2] = 0`) ho jaata hai. Extra negative-cycle check mein koi edge kam nahi hota, isliye `2` aur `[0, 2, 1]` print hota hai.

## Common mistakes

- Fewest hops ke liye DFS. DFS ek path dhoondhta hai, shortest hop count nahi.
- Negative weight ke saath Dijkstra. Pehli baar vertex settle karna ab final nahi rehta.
- Distance update karke nayi distance ko priority queue mein push karna bhoolna.
- Unreachable vertex ko distance `0` maan lena ya seedha `Integer.MAX_VALUE` (`2147483647`) print kar dena. Andar comparisons ke liye `Integer.MAX_VALUE` rakho aur print karte waqt BFS ki tarah `-1` mein badlo.

## Summary

- **Hops.** Jab har edge ka cost `1` ho, doori hop count hai. `0` se `3` do hop hai. `0` se `1` ek hop hai.
- **Pehli visit.** BFS pehle kam hop wale nodes nikalta hai. Pehli likhi hui value hi chhoti hoti hai. Doosri visit `dist[3]` nahi badalti.
- **Weights.** `0-1-3` ka sum `2` hai. `0-2-3` ka sum `5` hai. `2` tak seedha cost `4` hai.
- **Relax.** Naya total tabhi likho jab woh purane `dist` se chhota ho. Chhota distance pehle queue se nikalta hai.
- **Negative aur paths.** Dijkstra non-negative weights (`0` allowed) par chalta hai; negative edges ke liye Bellman-Ford, path ke liye `parent[]`, aur unreachable ke liye `Integer.MAX_VALUE` ko `-1` mein badlo.

## Practice

1. Naye weighted graph `0 -> 1 (5)`, `0 -> 2 (2)`, aur `2 -> 1 (-1)` par Bellman-Ford node `1` tak distance `1` kaise nikaalta hai?

:::answer
**Jawab:** Seedha `0 -> 1` ka cost `5` hai, jabki `0 -> 2 -> 1` ka cost `2 + (-1) = 1` hai. Kyunki `2 -> 1` ka weight negative hai, Bellman-Ford saare edges ko `n - 1` baar relax karta hai jisse `dist[1]` `5` se ghat kar `1` ho jaata hai.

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

2. Naye 5-node graph mein edges `0-1`, `0-2`, `1-4`, `2-3`, aur `3-4` par `dist` mein `-1` ka matlab kya hai, aur `4` pehli baar kis node se `2` banta hai?

:::answer
**Jawab:** `-1` ka matlab abhi unvisited hai (koi raasta nahi dikha). `4` pehli baar node `1` se `2` banta hai. Shuru mein har slot `-1` hai, sirf `dist[0] = 0`; `0` `1` aur `2` ko `1` likhta hai, aur phir `1` `3` ke pahunchne se pehle hi `4` ko `2` likh deta hai.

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

3. Jab kisi edge ka weight `0` ho tab bhi Dijkstra kyun kaam karta hai?

:::answer
**Jawab:** `0` jodne se path ka total kabhi ghatta nahi hai, isliye priority queue se sabse chhota `dist` nikaalne ka greedy rule sahi rehta hai.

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
Unweighted distance hop kyun hai?
---
Har edge ka cost `1` hai, isliye BFS edges ginta hai (`1` tak `1` hop, `3` tak `2` hops).
:::

:::qa
Pehli visit shortest kyun hoti hai?
---
BFS kam hop wale nodes pehle nikaalta hai, isliye kisi node par pehli baar pahunchna sabse kam edges ki guarantee deta hai.
:::

:::qa
Dijkstra node 3 tak 2 kyun likhta hai?
---
`0 -> 1 -> 3` ka sum `1 + 1 = 2` hai, jo `0 -> 2 -> 3` (`4 + 1 = 5`) se chhota hai.
:::

:::qa
Node 2 ka distance 4 kyun hai?
---
`2` tak is drawing mein ek hi edge hai, `0` se `2`, weight `4`. Koi doosra raasta `2` tak hai hi nahi, kyunki graph directed hai aur `3` se wapas koi edge nahi. Pehli relax `dist[2] = 4` likh deti hai. Baad mein koi use chhota nahi karta. Hop se dekho to yeh ek hop hai, cost alag hai.
:::

:::qa
Negative weight is code mein kyun nahi chalana chahiye?
---
Yeh Dijkstra tab seedha hai jab weights negative na hon. Chhota distance pehle nikalne ka matlab hai: jo node aap ab best `d` ke saath nikal rahe ho, uska cost baad mein aur sasta nahi hoga. Negative edge us wade ko tod sakti hai. Negative weight ke liye Bellman-Ford alag tool hai, aur woh mehnga hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
2. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) — Medium (later, after ch20 DP/BFS)
3. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) — Medium
4. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) — Hard
6. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) — Medium
