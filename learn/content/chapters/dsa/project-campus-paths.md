---
title: Project: Campus paths
slug: project-campus-paths
section: dsa
description: Chaar buildings. Do unions do parts chhodte hain. 0 se 3 do hop hai.
tags: [capstone, union-find, bfs]
code: java
---

## Why it matters

Graph, union-find, aur shortest path alag chapters the. Campus map unhe ek saath poochta hai. Asli job mein gate se lab tak do sawal hain: kitne alag groups hain, aur ek building se doosri kitne hop door hai. Is lesson mein chaar buildings hain. Unions `0-1` aur `2-3` parts `2` chhodte hain. Hops `0-1` aur `1-3` se `0` se `3` ki doori `2` hai.

## Definition

Yeh capstone do graph tools jodta hai. Union-find batata hai kaun se buildings ek connected part mein hain. BFS unweighted hops ginta hai. Topological order tab hai jab direction pehle-baad kahe. Yahan hop wala graph undirected hai.

Campus socho. North block `0` aur `1` ek raaste se jude hain. South block `2` aur `3` alag. Gate se lab `3` tak do hop hain, seedha edge nahi.

## Example

Brute force har building se har building tak poori list scan karta hai. Better BFS ek baar distance likhta hai. Union-find edges aane pe parts ghatata hai. Optimal yahi hai jab sawal connected hai ya nahi, aur alag sawal kitne hop hain. Dijkstra tab jab weight alag ho. Yahan weight nahi hai.

Interview mein is order mein bolo. Pehle buildings ke naam. Phir kaun si edges hain. Phir bolo ki component ka sawal union-find hai aur hop ka sawal BFS hai. Topo tab aata hai jab edge ka matlab pehle-baad ho. Is capstone ki hop file undirected hai, isliye order nahi nikalta. Union file mein `0` aur `1` ek part hain, `2` aur `3` doosra part hain, aur beech mein koi edge nahi hai. Isliye parts `2` hain. Hop file mein `0` se `1` ek hop hai aur `1` se `3` doosra hop hai. Building `2` us path pe hai hi nahi, isliye `dist[2]` `-1` rehta hai. Program sirf `dist[3]` print karta hai, jo `2` hai. Agar `0-3` seedha edge hota to hop `1` hota. Purana `2` us graph pe galat hai. Negative weight is BFS mein nahi hai. Dijkstra tab chahiye jab weights alag hon. Yahan har edge ek hop hai. Do prints ko mat jodo. `2` parts ek sawal hai. `2` hops doosra sawal hai. Dono barabar hain is lesson mein, matlab alag hai.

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


`CampusParts` `2` print karta hai. Do unions, chaar buildings, do parts.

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


`CampusHops` `2` print karta hai. Woh hop count hai, component count nahi.

## Dry run

Parent shuru `[0, 1, 2, 3]` hai, parts `4`. Unite `0-1` parts `3` karta hai. Unite `2-3` parts `2` karta hai. Beech ka unite nahi hai. Hop queue `0` se shuru hoti hai, distance `0`. Edge `0-1` building `1` ko distance `1` deta hai. Edge `1-3` building `3` ko distance `2` deta hai. Building `2` is queue mein aati hi nahi. Print `2`.

Map ko do dafa padho, pehle groups, phir hops. Buildings `0`, `1`, `2`, `3` hain. Union edges sirf `0-1` aur `2-3` hain. Isse north ek group hai aur south doosra group hai. Koi teesra unite nahi hai, isliye parts `2` pe rukte hain. Hop edges alag file mein hain: `0-1` aur `1-3`. Queue `0` se chalti hai. `1` distance `1` paata hai. `3` distance `2` paata hai. `2` is queue mein kabhi nahi aata, isliye uska distance `-1` rehta hai. Agar aap parts wale `2` ko hop wale `2` se jod doge to aap do sawal ek bana doge. Interviewer unit poochega. Bolo pehla `2` groups hain aur doosra `2` hops hain. Seedha edge `0-3` is file mein nahi hai. Path `0` se `1` se `3` hai. Weight nahi hai, isliye Dijkstra ki zaroorat nahi. Har edge ek hop hai. Negative edge is lesson mein nahi hai. Topological order is undirected map se nahi nikalta, kyunki pehle-baad ki direction nahi hai. Class order alag chapter ka sawal tha. Yahan sawal sirf group aur doori ka hai. Input badlo to dono programs dubara chalao. Purana `2` naye edge pe galat ho sakta hai. Unit bolo, phir number. Groups aur hops ko ek sawal mat kaho.

Ek aur baar alag kaho. Group wala program edges `0-1` aur `2-3` leta hai aur `2` parts chhodta hai. Hop wala program edges `0-1` aur `1-3` leta hai aur `0` se `3` tak `2` hop likhta hai. Dono files ek graph nahi hain. Interview mein bolo kaun si file kaun sa sawal hai. Building `2` group mein `3` ke saath hai, hop path pe nahi. `dist` `-1` ka matlab visit nahi hui. Use `0` mat padho. Seedha edge add karoge to hop `1` ho jaayega aur parts tab tak `2` rahenge jab tak unite na badle.

## Common mistakes

- Parts `2` aur hops `2` ko ek sawal samajhna.
- Undirected hop graph se topological order nikalna.
- `dist[2]` ko `0` maan lena. Woh `-1` hai, visit nahi hui.
- Seedha edge maan lena jab path `0-1-3` hai.

## Summary

- **Parts.** `0-1` aur `2-3` do groups hain, print `2`.
- **Hops.** `0` se `3` do hop door hai, doosra print `2`.
- **Alag matlab.** Barabar number do alag units hain.
- **Visit.** Building `2` hop wale path pe nahi hai.
- **Tool.** Weight nahi hai, isliye BFS. Union sirf group ke liye.

Agla chapter greedy hai, jahan local choice order banati hai.

## Practice

1. Kitne parts bachte hain?

:::answer
`2`. Chaar buildings se do successful unions do parts chhodte hain. `CampusParts` yahi print karta hai. Yeh hop count nahi hai.
:::

2. `0` se `3` kitne hop hain?

:::answer
`2`. Path `0-1-3` hai. `CampusHops` yahi print karta hai. Seedha edge nahi hai.
:::

3. Building `2` hop path pe kyun nahi hai?

:::answer
Hop edges sirf `0-1` aur `1-3` hain. `2` unse juda nahi hai. `dist[2]` `-1` rehta hai. Union file mein `2` doosre part mein hai, `3` ke saath.
:::

## Interview Q&A

:::qa
Do programs dono 2 kyun print karte hain?
---
`CampusParts` components ginata hai. `0-1` ek part hai aur `2-3` doosra, isliye `2`. `CampusHops` unweighted distance ginata hai. `0-1-3` do hop hai, isliye `2`. Number barabar hai aur sawal alag hai. Interview mein unit bolo.
:::

:::qa
Topological sort is capstone mein kahan hai?
---
Yeh hop graph undirected hai, isliye Kahn ka order nahi nikalta. Topo tab use karo jab edge pehle-baad kahe, jaise class `0` class `1` se pehle. Is map pe sawal group aur hop ka hai. Dono tools pehle ke chapters mein hain.
:::

:::qa
Dijkstra yahan kyun nahi?
---
Har edge ka cost `1` hop hai. BFS pehli visit pe shortest hop likh deta hai. Agar `0-2` ka weight `4` hota aur `0-1-3` ka weight chhota hota, tab Dijkstra chahiye. Negative weight is code ka case nahi hai.
:::

:::qa
Agar 0-3 seedha edge ho to hop kya hoga?
---
`1`. Queue `0` se `3` ko seedha distance `1` de degi. Purana `2` us graph pe galat hai. Parts tab bhi `2` reh sakte hain agar union edges na badle. Hop badla, group nahi badla.
:::

:::qa
Complexity kya hai?
---
Union is chhoti file mein O(n) walks hai. BFS O(n + e) hai. Brute har pair ko alag se scan karta hai. Optimal tab hai jab group ke liye union-find aur hop ke liye BFS alag rakho. Ek ko doosre ka print mat banao.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Medium
5. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
