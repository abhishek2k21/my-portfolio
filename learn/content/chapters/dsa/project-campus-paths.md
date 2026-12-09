---
title: Project: Campus paths
slug: project-campus-paths
section: dsa
description: Chaar buildings. Do unions do parts chhodte hain. 0 se 3 do hop hai.
tags: [capstone, union-find, bfs]
code: java
---

## Why it matters

Graph, union-find, aur shortest path alag chapters the.
Yeh project unhe ek saath poochta hai.
Chaar buildings hain, number `0`, `1`, `2`, aur `3`.
Do sawal hain.
Kitne alag groups hain?
Ek building se doosri kitne hop door hai?

Unions `0-1` aur `2-3` parts `2` chhodte hain.
Hop edges `0-1` aur `1-3` hain.
`0` se `3` ki doori `2` hai.
Dono programs `2` print karte hain.
Number barabar hai.
Sawal alag hai.

Asli job mein gate se lab tak bhi do sawal ho sakte hain.
Kitne alag hisse hain, aur kitne hop door hai.
Unit alag rakho.

## Definition

Yeh capstone do graph tools jodta hai.
Union-find batata hai kaun se buildings ek connected part mein hain.
BFS unweighted hops ginta hai.
English terms union-find aur breadth-first search hain.
Topological order tab hai jab direction pehle-baad kahe.
Yahan hop wala graph undirected hai.
Order nahi nikalta.
Chhota example do prints hain, dono `2`, alag matlab ke saath.

## Example

Brute force har building se har building tak poori list scan karta hai.
Better BFS ek baar distance likhta hai.
Union-find edges aane pe parts ghatata hai.
Optimal yahi hai jab ek sawal connected hai ya nahi, aur doosra sawal kitne hop hain.
Dijkstra tab chahiye jab weight alag ho.
Yahan har edge ek hop hai.
Negative weight is BFS mein nahi hai.

Union file mein `0` aur `1` ek part hain.
`2` aur `3` doosra part hain.
Beech mein koi unite nahi hai.
Isliye parts `2` hain.
Chaar buildings se do successful unions do parts chhodte hain.
`4 - 2 = 2`.

Hop file alag edges leti hai.
`0-1` ek hop hai.
`1-3` doosra hop hai.
Path `0` se `1` se `3` hai.
Seedha edge `0-3` is file mein nahi hai.
Building `2` is queue mein aati hi nahi.
`dist[2]` `-1` rehta hai.
`-1` ka matlab visit nahi hui.
Use `0` mat padho.
Program sirf `dist[3]` print karta hai, jo `2` hai.

Agar `0-3` seedha edge hota to hop `1` hota.
Purana `2` us graph pe galat hai.
Parts tab bhi `2` reh sakte hain agar union edges na badle.
Hop badla, group nahi badla.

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

`CampusParts` `2` print karta hai.
Yeh parts hain, hops nahi.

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

`CampusHops` `2` print karta hai.
Yeh hop count hai, component count nahi.
Dono files ek graph nahi hain.
Interview mein bolo kaun si file kaun sa sawal hai.
Building `2` group mein `3` ke saath hai.
Hop path pe `2` nahi hai.

Union wale parent ko alag se likho.
Shuru `[0, 1, 2, 3]`.
`0-1` ke baad `[0, 0, 2, 3]`, parts `3`.
`2-3` ke baad `[0, 0, 2, 2]`, parts `2`.
`1` ka parent `0` hai aur `3` ka parent `2` hai.
Find `1` aur find `3` alag roots dete hain.
Isliye yeh do groups hain.
Teesra unite is file mein hai hi nahi.

Hop queue alag file mein chalti hai.
`dist` shuru `-1, -1, -1, -1` hai.
`dist[0] = 0`, queue mein `0`.
`0` nikalta hai, edge `0-1` milta hai, `dist[1] = 1`, queue mein `1`.
`1` nikalta hai, edge `1-3` milta hai, `dist[3] = 2`, queue mein `3`.
`3` nikalta hai, uski koi nayi building nahi.
`2` kabhi queue mein nahi aata.
`dist` ant mein `0, 1, -1, 2` hai.
Print sirf aakhri cell hai.
Agar aap parts wale `2` ko is array ke `2` se jod doge to do sawal ek ban jaayenge.
Pehla `2` groups hain.
Doosra `2` hops hain.
Unit bolo, phir number.

## Dry run

Parent shuru `[0, 1, 2, 3]` hai, parts `4`.
Unite `0-1` parts `3` karta hai.
Unite `2-3` parts `2` karta hai.
Beech ka unite nahi hai.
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

- **Parts.** Unions `0-1` aur `2-3` do groups chhodte hain, aur `CampusParts` `2` print karta hai.
- **Hops.** Path `0-1-3` do hop hai, aur `CampusHops` `2` print karta hai.
- **Two files.** Group wali edges aur hop wali edges ek graph nahi hain.
- **Visit.** Building `2` hop path pe nahi hai, isliye `dist[2]` `-1` rehta hai.
- **Tool.** Weight nahi hai, isliye BFS. Union-find sirf group ke liye hai.

Agla chapter greedy hai.
Wahan best local choice final hoti hai, aur peeche nahi jaate.

## Practice

1. Kitne parts bachte hain?

:::answer
`2`. Chaar buildings se do successful unions do parts chhodte hain. `CampusParts` yahi print karta hai. Yeh hop count nahi hai. `0-1` ek group hai aur `2-3` doosra.
:::

2. `0` se `3` kitne hop hain?

:::answer
`2`. Path `0-1-3` hai. `CampusHops` yahi print karta hai. Seedha edge `0-3` nahi hai. Har edge ek hop hai.
:::

3. Building `2` hop path pe kyun nahi hai?

:::answer
Hop edges sirf `0-1` aur `1-3` hain. `2` unse juda nahi hai. `dist[2]` `-1` rehta hai. Union file mein `2` doosre part mein hai, `3` ke saath.
:::

## Interview Q&A

:::qa
Do programs dono 2 kyun print karte hain?
---
`CampusParts` components ginata hai. `0-1` ek part hai aur `2-3` doosra, isliye `2`. `CampusHops` unweighted distance ginata hai. `0-1-3` do hop hai, isliye `2`. Number barabar hai aur sawal alag hai. Unit bolo.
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
Union is chhoti file mein parent walk `O(n)` tak ja sakti hai. BFS `O(n + e)` hai. Brute har pair ko alag se scan karta hai. Optimal tab hai jab group ke liye union-find aur hop ke liye BFS alag rakho. Ek ka print doosre ka jawab mat banao.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
5. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
