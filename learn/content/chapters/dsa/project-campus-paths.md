---
title: Project: Campus paths
slug: project-campus-paths
section: dsa
description: Chaar buildings. Ek hi graph (0-1, 1-3) par 2 parts bachte hain aur 0 se 3 do hop hai.
tags: [capstone, union-find, bfs]
code: java
---

## Why it matters

Graph, union-find, aur shortest path alag chapters the, aur yeh project unhein ek saath chaar buildings (`0`, `1`, `2`, aur `3`) par laata hai. Yahan do alag sawal hain: kitne alag groups hain, aur ek building se doosri building kitne hops door hai?

`0-1` aur `1-3` ek hi campus graph ki edges hain: inhein unite karne se `2` parts (`{0, 1, 3}` aur akela `{2}`) bachte hain, aur isi graph par `0` se `3` ki doori `2` hops aati hai. Dono programs `2` print karte hain—number barabar hai, lekin sawal bilkul alag hai.

Asli kaam mein gate se lab tak ka sawal bhi do hisson mein aata hai: kitne alag hisse hain, aur rasta kitne hops ka hai—isliye units hamesha alag rakhein.

## Definition

Yeh capstone do graph tools ko jodta hai: union-find batata hai ki kaun si buildings ek connected part mein hain, aur BFS unweighted hops ginta hai. Topological order tab lagta hai jab direction pehle-aur-baad dikhaye, jabki yahan hop graph undirected hai aur koi order nahi banata. Dono programs `2` print karte hain, par alag matlab ke saath.

## Example

Brute force har building se har building tak poora graph scan karta hai. Better BFS ek baar mein distance likhta hai, aur union-find edges aate hi parts ghatata hai. Optimal tarika connectivity ke liye union-find aur hop count ke liye BFS ko alag rakhta hai. Dijkstra tab chahiye jab weights alag hon; yahan har edge ek hop hai, aur negative weights BFS ka case nahi hain.

Dono files ek hi graph (`0-1` aur `1-3`) par chalti hain. Union file mein `0`, `1`, aur `3` ek connected part banate hain aur building `2` akeli rehti hai, isliye chaar buildings par do successful unions `4 - 2 = 2` parts chhodte hain.

Hop file usi graph ki adjacency list banati hai: `0-1` ek hop aur `1-3` doosra hop hai, jisse rasta `0 -> 1 -> 3` banta hai aur seedhi edge `0-3` maujood nahi hai. Building `2` alag component mein hone ke kaaran kabhi queue mein nahi aati, isliye `dist[2]` `-1` rehta hai (yani visit nahi hui, `0` nahi), aur program sirf `dist[3]` (`2`) print karta hai.

Agar `0-3` seedhi edge hoti to hop `1` ho jaata aur purana `2` us graph par galat hota, jabki `0, 1, 3` pehle se ek component mein hone ke kaaran parts abhi bhi `2` rehte. Hop badla, par group nahi badla.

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

`CampusParts` `2` print karta hai.
Yeh parts hain, hops nahi.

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

`CampusHops` `2` print karta hai—yeh hop count hai, component count nahi—aur dono files ek hi graph (`0-1`, `1-3`) par chalti hain. Building `2` alag component mein hai isliye `dist[2]` `-1` rehta hai.

Union wale parent array ko alag se dekhein: shuru mein `[0, 1, 2, 3]`, `0-1` ke baad `[0, 0, 2, 3]` (`3` parts), aur `1-3` ke baad `[0, 0, 2, 0]` (`2` parts) banta hai. Kyunki `find(0) = find(1) = find(3) = 0` aur `find(2) = 2` hai, isliye do alag groups (`{0, 1, 3}` aur `{2}`) hain.

Doosri file mein hop queue chalti hai: `dist` `-1, -1, -1, -1` se shuru hota hai, jahan `dist[0] = 0` aur queue mein `0` hai. `0` nikalne par `0-1` se `dist[1] = 1` set hokar `1` aata hai, `1` nikalne par `1-3` se `dist[3] = 2` set hokar `3` aata hai, aur `3` nikalne par koi nayi building nahi milti. Building `2` kabhi queue mein nahi aati, isliye ant mein `dist` `0, 1, -1, 2` rehta hai aur sirf aakhri cell print hota hai. Parts ke `2` ko is `2` ke saath mat jodo—pehla `2` groups hain aur doosra `2` hops—hamesha unit ke saath number bolo.

## Dry run

Parent shuru `[0, 1, 2, 3]` hai, parts `4`.
Unite `0-1` parts `3` karta hai.
Unite `1-3` parts `2` karta hai (`{0, 1, 3}` aur `{2}`).
Hop queue `0` se shuru hoti hai, distance `0`.
Edge `0-1` building `1` ko distance `1` deta hai.
Edge `1-3` building `3` ko distance `2` deta hai.
Building `2` is queue mein aati hi nahi.
Print `2` hai, aur yeh hops hain.
Group wala `2` is queue se nahi aaya.
Woh `4 - 2` unions se aaya.
Hop wala `2` parent array se nahi aaya.
Woh `dist[0] + 1 + 1` se aaya.
Dono hisaab alag rakhne se interview ka jawab saaf rehta hai.
Pehle file ka naam bolo, phir unit, phir number.

## Common mistakes

- Parts `2` aur hops `2` ko ek sawal samajhna. Dono alag units hain.
- Undirected hop graph se topological order nikalna. Pehle-baad ki direction nahi hai.
- `dist[2]` ko `0` maan lena. Woh `-1` hai, visit nahi hui.
- Seedha edge maan lena jab path `0-1-3` hai. Seedha `0-3` is file mein nahi hai.

## Summary

- **Parts.** Unions `0-1` aur `1-3` do groups (`{0, 1, 3}` aur `{2}`) chhodte hain, aur `CampusParts` `2` print karta hai.
- **Hops.** Isi graph par path `0-1-3` do hop hai, aur adjacency list BFS `O(n + e)` mein `2` print karta hai.
- **Same graph.** Dono files ek hi edge list `{{0, 1}, {1, 3}}` use karti hain.
- **Visit.** Building `2` hop path pe nahi hai, isliye `dist[2]` `-1` rehta hai.
- **Tool.** Weight nahi hai, isliye BFS. Union-find sirf group ke liye hai.

Agla chapter greedy hai.
Wahan best local choice final hoti hai, aur peeche nahi jaate.

## Practice

1. Kitne parts bachte hain?

:::answer
`2`. Chaar buildings par `0-1` aur `1-3` unite karne se `{0, 1, 3}` ek group aur `{2}` doosra group bachta hai. `CampusParts` yahi `2` print karta hai.
:::

2. `0` se `3` kitne hop hain?

:::answer
`2`. Path `0-1-3` hai. `CampusHops` adjacency list BFS se yahi `2` print karta hai. Seedha edge `0-3` nahi hai.
:::

3. Agar isi graph mein nayi edge `2-3` jod dein to ab kitne parts bachenge aur `0` se `dist[2]` kya hoga?

:::answer
`1` part bachega kyunki ab chaaron buildings jud jaayengi, aur `dist[2]` `3` hops (`0 -> 1 -> 3 -> 2`) hoga.
:::

## Interview Q&A

:::qa
Do programs dono 2 kyun print karte hain?
---
`CampusParts` components ginata hai: `0-1` aur `1-3` se `{0, 1, 3}` ek part hai aur `{2}` doosra, isliye `2`. `CampusHops` usi graph par unweighted distance ginata hai: `0-1-3` do hop hai, isliye `2`. Number barabar hai aur sawal alag hai. Unit bolo.
:::

:::qa
Topological sort is capstone mein kahan hai?
---
Yeh hop graph undirected hai, isliye Kahn ka order nahi nikalta. Topo tab use karo jab edge pehle-baad kahe, jaise class `0` class `1` se pehle. Is map pe sawal group aur hop ka hai. Dono tools pehle ke chapters mein hain.
:::

:::qa
Dijkstra yahan kyun nahi?
---
Har edge ka cost `1` hop hai. BFS pehli visit pe shortest hop likh deta hai. Agar `0-2` ka weight `4` hota aur doosra path chhota hota, tab Dijkstra chahiye. Negative weight is code ka case nahi hai.
:::

:::qa
Agar 0-3 seedha edge ho to hop kya hoga?
---
`1`. Queue `0` se `3` ko seedha distance `1` de degi. Purana `2` us graph pe galat hai. Parts tab bhi `2` reh sakte hain agar union edges na badle. Hop badla, group nahi badla.
:::

:::qa
Complexity kya hai?
---
`CampusParts` path compression aur union by rank use karta hai, isliye har union-find operation `O(α(n))` amortized time mein chalta hai. BFS `O(n + e)` hai. Brute har pair ko alag se scan karta hai. Optimal tab hai jab group ke liye union-find aur hop ke liye BFS alag rakho. Ek ka print doosre ka jawab mat banao.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
5. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
