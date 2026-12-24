---
title: Project: Campus paths
slug: project-campus-paths
section: dsa
description: Chaar buildings. Do unions do parts chhodte hain. 0 se 3 do hop hai.
tags: [capstone, union-find, bfs]
code: java
---

## Why it matters

Graph, union-find, aur shortest path alag chapters the, aur yeh project unhein ek saath chaar buildings (`0`, `1`, `2`, aur `3`) par laata hai. Yahan do alag sawal hain: kitne alag groups hain, aur ek building se doosri building kitne hops door hai?

`0-1` aur `2-3` ko unite karne se `2` parts bachte hain, jabki hop edges `0-1` aur `1-3` se `0` se `3` ki doori `2` aati hai. Dono programs `2` print karte hain—number barabar hai, lekin sawal bilkul alag hai.

Asli kaam mein gate se lab tak ka sawal bhi do hisson mein aata hai: kitne alag hisse hain, aur rasta kitne hops ka hai—isliye units hamesha alag rakhein.

## Definition

Yeh capstone do graph tools ko jodta hai: union-find batata hai ki kaun si buildings ek connected part mein hain, aur BFS unweighted hops ginta hai. Topological order tab lagta hai jab direction pehle-aur-baad dikhaye, jabki yahan hop graph undirected hai aur koi order nahi banata. Dono programs `2` print karte hain, par alag matlab ke saath.

## Example

Brute force har building se har building tak poora graph scan karta hai. Better BFS ek baar mein distance likhta hai, aur union-find edges aate hi parts ghatata hai. Optimal tarika connectivity ke liye union-find aur hop count ke liye BFS ko alag rakhta hai. Dijkstra tab chahiye jab weights alag hon; yahan har edge ek hop hai, aur negative weights BFS ka case nahi hain.

Union file mein `0` aur `1` ek part hain aur `2` aur `3` doosra part hain, aur unke beech koi unite nahi hai, isliye chaar buildings par do successful unions `4 - 2 = 2` parts chhodte hain.

Hop file alag edges leti hai: `0-1` ek hop aur `1-3` doosra hop hai, jisse rasta `0 -> 1 -> 3` banta hai aur seedhi edge `0-3` maujood nahi hai. Building `2` kabhi queue mein nahi aati, isliye `dist[2]` `-1` rehta hai (yani visit nahi hui, `0` nahi), aur program sirf `dist[3]` (`2`) print karta hai.

Agar `0-3` seedhi edge hoti to hop `1` ho jaata aur purana `2` us graph par galat hota, jabki union edges na badalne par parts abhi bhi `2` reh sakte hain. Hop badla, par group nahi badla.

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

`CampusHops` `2` print karta hai—yeh hop count hai, component count nahi—kyunki dono files ek hi graph par nahi chalti hain. Interview mein saaf batao ki kaun si file kis sawal ka jawab deti hai: building `2` group mein `3` ke saath hai, bhale hi woh hop path par na ho.

Union wale parent array ko alag se dekhein: shuru mein `[0, 1, 2, 3]`, `0-1` ke baad `[0, 0, 2, 3]` (`3` parts), aur `2-3` ke baad `[0, 0, 2, 2]` (`2` parts) banta hai. Kyunki `find(1)` `0` aur `find(3)` `2` deta hai, isliye do alag groups hain aur teesra unite is file mein nahi hai.

Doosri file mein hop queue chalti hai: `dist` `-1, -1, -1, -1` se shuru hota hai, jahan `dist[0] = 0` aur queue mein `0` hai. `0` nikalne par `0-1` se `dist[1] = 1` set hokar `1` aata hai, `1` nikalne par `1-3` se `dist[3] = 2` set hokar `3` aata hai, aur `3` nikalne par koi nayi building nahi milti. Building `2` kabhi queue mein nahi aati, isliye ant mein `dist` `0, 1, -1, 2` rehta hai aur sirf aakhri cell print hota hai. Parts ke `2` ko is `2` ke saath mat jodo—pehla `2` groups hain aur doosra `2` hops—hamesha unit ke saath number bolo.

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
