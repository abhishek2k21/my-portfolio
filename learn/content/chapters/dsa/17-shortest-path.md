---
title: Shortest Path
slug: shortest-path
section: dsa
description: BFS distance on an unweighted graph, and Dijkstra on a tiny weighted graph.
tags: [shortest-path, bfs, dijkstra]
---

## Why it matters

Pichhle chapter ne wahi chaar nodes ghum kar order likha tha. Is chapter ka sawal order nahi hai. Sawal yeh hai: `0` se kisi node tak kitna door hai? Pehli file mein har edge ek hop hai. Weight nahi hai. Graph undirected hai, edges wahi hain: `0-1`, `0-2`, `1-3`, `2-3`. `0` se `3` do hop door hai. `0` se `1` ek hop door hai.

Doosri file mein edges directed hain aur unka weight alag hai. `0` se `1` ka weight `1` hai. `1` se `3` ka weight `1` hai. `0` se `2` ka weight `4` hai. `2` se `3` ka weight `1` hai. Wapas aane wala edge nahi hai. Dijkstra in weights ka sabse sasta raasta nikalta hai. `3` tak ka cost `2` hai, raasta `0-1-3`. `2` tak ka cost `4` hai, seedha edge.

Is chapter mein teen sawal hain. Unweighted graph pe BFS distance kyun likhta hai, aur pehli visit shortest kyun hoti hai? Weight aane pe Dijkstra edge ko relax kaise karta hai? Negative weight is code mein kyun nahi chalana, aur hop count alag weights pe kyun jhoot bolta hai?

## Definition

Unweighted graph pe shortest path sabse kam edges hai. Breadth-first search yahi nikalta hai, kyunki pehli baar kisi vertex tak pahunchna sabse kam hops se hota hai. Positive weights wale graph pe shortest path weights ka sabse chhota sum hai. Dijkstra agle sabse saste vertex ki frontier badhata hai, priority queue se. Negative weight yeh rule tod deta hai.

:::diagram
title: Hops aur weight alag hain
caption: A-B-D do hops hai aur weight 1+2=3. A-C-D bhi do hops hai aur weight 4+1=5. Unweighted graph pe BFS hops ginata hai, edge ke numbers nahi.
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

Brute force har path try karta hai aur sabse chhota sum rakhta hai. Path count phat padta hai. Better unweighted jawab BFS hai, O(n + e). Optimal weighted jawab, jab har weight positive ho, Dijkstra hai. Simple implementation binary heap ke saath O((n + e) log n) hai. Bellman-Ford tab ka tool hai jab weight negative ho sakta hai, aur woh mehnga hai. Dijkstra chala ke ummeed mat rakho.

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

Graph directed hai. Loop sirf `g.get(e[0])` mein `{e[1], e[2]}` daalta hai. `e[2]` weight hai. Wapas ka edge nahi banta. `3` se `0` nahi ja sakte. `2` se `0` nahi ja sakte.

```text
0 --1--> 1 --1--> 3
0 --4--> 2 --1--> 3
```

Priority queue pairs rakhti hai: `{distance, node}`. Comparator `a[0]` ko `b[0]` se compare karta hai, chhota distance pehle. Yeh pichhle chapter ki min-heap hai, `Integer` ki jagah `int[]` pe. Shuru mein queue mein `{0, 0}` hai: distance `0`, node `0`.

#### 2.2 Relax an edge

Is sample ka pop order yeh hai.

Pehle `{0, 0}` nikalta hai. `0` se `1` ka naya cost `1` hai. `dist[1] = 1`. `0` se `2` ka naya cost `4` hai. `dist[2] = 4`.

Phir `{1, 1}` nikalta hai, kyunki `1`, `4` se chhota hai. `1` se `3` ka cost `1 + 1 = 2` hai. `dist[3] = 2`.

Phir `{2, 3}` nikalta hai, kyunki node `3` ka distance `2` hai aur node `2` ka `4` abhi bada hai. Node `3` ki koi outgoing edge nahi. Kuch improve nahi hota.

Phir `{4, 2}` nikalta hai. `2` se `3` ka candidate `4 + 1 = 5` hai. `5` abhi ke `dist[3]` se chhota nahi, `2` pehle se behtar hai. Update nahi hota.

Print `dist[3]` hai `2`. Print `dist[2]` hai `4`. Sasta raasta `3` tak `0-1-3` hai. `2` tak sirf seedha edge hai, cost `4`. `0-2-3` ka total `5` hai, jo `3` ko improve nahi karta.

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

Wahi chaar vertices aur edges jo graph chapter mein the, har edge ek hop. 0 se 3 tak BFS distance 2 hai, 1 se ya 2 se, aur 1 tak distance 1 hai. Yahi do printed lines hain. Weighted demo ke edges hain 0 se 1 cost 1, 1 se 3 cost 1, 0 se 2 cost 4, aur 2 se 3 cost 1. 3 tak sasta path 0-1-3 hai, total 2, na ki 0-2-3 jo 5 ka hai. Program vertex 3 ke liye 2 print karta hai. Doosri printed line vertex 2 ki distance hai jo woh record karta hai.

## Common mistakes

- Fewest hops ke liye DFS. DFS ek path dhoondhta hai, shortest hop count nahi.
- Negative weight ke saath Dijkstra. Pehli baar vertex settle karna ab final nahi rehta.
- Distance update karke nayi distance ko priority queue mein push karna bhoolna.
- Unreachable vertex ko distance 0 maan lena. Use sentinel rehne do aur wahi sentinel print karo jo program ne chuna.

## Summary

- **1. Unweighted hops.** Jab har edge ka cost `1` ho, doori hop count hai.
- **2. Weights.** `0` se `2` ka ek hi hop hai, lekin weight `4` hai.
- **3. Limits.** Dijkstra wali yeh pehli-pop wali soch unhi pe tikti hai: jab aap queue se sabse chhota `d` nikalte ho aur woh `dist[u]` se match karta hai, us node ka distance final maante ho.
- har edge ka cost same ho to BFS hop likhti hai, aur pehli visit shortest hoti hai. Costs alag hon to Dijkstra chhota distance pehle nikalta hai aur edge ko tabhi relax karta hai jab naya total chhota ho. Negative weight is code ka case nahi hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Unweighted graph mein `0` se `3` ke do raaste kaun se hain, aur dono ke hop kitne hain?

:::answer
**Jawab:** raaste `0-1-3` aur `0-2-3` hain, dono ke `2` hop. Undirected edges `0-1`, `0-2`, `1-3`, `2-3` hain. `0` se `3` tak seedha edge nahi. Pehle path mein do edges hain, isliye hop `3 - 1 = 2`. Doosre path mein bhi do edges hain, hop phir `2`.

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

2. `dist` mein `-1` ka matlab kya hai, aur `3` pehli baar kis node se `2` banta hai?

:::answer
**Jawab:** `-1` ka matlab abhi koi raasta nahi. `3` pehli baar node `1` se `2` banta hai. Shuru mein `dist` ka har slot `-1` hai, sirf `dist[0] = 0`. Queue se `0` nikalta hai aur `1` aur `2` ko `1` likhta hai. Phir `1` nikalta hai.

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

3. Doosri baar `2` se `3` dikhe to code distance kyun nahi badalta?

:::answer
**Jawab:** doosri baar bhi distance `2` rehta hai. Code use badalta nahi. `1` se pehli visit `dist[3] = 2` likh chuki hoti hai. Jab `2` nikalta hai, uska neighbour `3` hai, lekin `dist[3]` ab `-1` nahi hai. Check fail hota hai, `+ 1` dobara nahi chalta.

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
Unweighted distance hop kyun hai?
---
Is graph mein edge ka alag price nahi hai. Ek edge paar karna ek hop hai. `0` se `1` ek edge hai, isliye distance `1` hai. `0` se `3` ke dono raaste do edges ke hain, isliye distance `2` hai. Code woh `+ 1` `dist[u]` pe jod kar likhta hai.
:::

:::qa
Pehli visit shortest kyun hoti hai?
---
BFS pehle un nodes ko nikalati hai jo kam hop pe discover hue. Unse jo naya neighbour milta hai, uska hop `dist[u] + 1` hota hai. Baad ka koi raasta kam se kam itne hi hops ka hoga, kyunki har edge ek hop jodta hai. Isliye pehli likhi hui value hi chhoti hoti hai.
:::

:::qa
Dijkstra node 3 tak 2 kyun likhta hai?
---
`0` se `1` ka weight `1` hai, `1` se `3` ka weight `1` hai. Dono ka jod `2` hai. Jab node `1` queue se nikalta hai, uske paas distance `1` hota hai, aur relax `dist[3]` ko `2` likh deta hai. `0` se `2` se `3` ka jod `4 + 1 = 5` hai.
:::

:::qa
Node 2 ka distance 4 kyun hai?
---
`2` tak is drawing mein ek hi edge hai, `0` se `2`, weight `4`. Koi doosra raasta `2` tak hai hi nahi, kyunki graph directed hai aur `3` se wapas koi edge nahi. Pehli relax `dist[2] = 4` likh deti hai. Baad mein koi use chhota nahi karta. Hop se dekho to yeh ek hop hai.
:::

:::qa
Negative weight is code mein kyun nahi chalana chahiye?
---
Yeh Dijkstra tab seedha hai jab weights negative na hon. Chhota distance pehle nikalne ka matlab hai: jo node aap ab best `d` ke saath nikal rahe ho, uska cost baad mein aur sasta nahi hoga. Negative edge us wade ko tod sakti hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
2. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) — Medium
3. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) — Medium
4. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) — Hard
6. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) — Medium
