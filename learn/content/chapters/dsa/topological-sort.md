---
title: Topological sort
slug: topological-sort
section: dsa
description: Edges 0 se 1, 0 se 2, 1 se 3, 2 se 3. Kahn ka order 0 1 2 3 hai.
tags: [graph, topo, kahn]
code: java
---

## Why it matters

Course schedule mein pehle wala course baad wale se pehle aana chahiye, isliye `0` se `1` ki edge ka matlab hai ki `0` pehle aata hai. Is lesson mein chaar nodes aur edges `0->1`, `0->2`, `1->3`, aur `2->3` hain: Kahn ka order `0 1 2 3` hai, aur doosri line `4` hai, jiska matlab saare nodes place hue.

`3` tabhi aa sakta hai jab `1` aur `2` dono queue se nikal chuke hon. Kyunki `1` aur `2` sirf `0` par depend karte hain aur ek-doosre par nahi, unka aapas ka order edge list se tay hota hai.

Asli kaam mein build steps bhi isi tarah chalti hain: jo step kisi par depend nahi karti, woh sabse pehle chalti hai.

## Definition

Topological order kisi directed graph ka aisa order hai jahan har edge ka source apne target se pehle aata hai. Kahn ka algorithm har node ki indegree—yani us par aane wali edges ki ginti—rakhta hai aur jis node ki indegree `0` ho use queue mein daalta hai. Queue se node nikaalte hi usse nikalne wali edges ke targets ki indegree ghatti hai; in chaar nodes par output `0 1 2 3` aata hai.

## Example

Brute force har order try karke edges check karta hai, jo `n` nodes par `n!` orders banata hai. Better DFS finish time se `O(n + e)` mein order bana sakta hai. Yahan optimal tarika Kahn hai kyunki indegree `0` wala node turant safe hota hai; iska time `O(n + e)` aur space `O(n + e)` (adjacency list ke liye, saath mein `O(n)` indegree aur queue ke liye) hai.

Pehle indegree array banayein: `0` par koi edge nahi aati (indegree `0`), `1` par `0` se ek edge (indegree `1`), `2` par `0` se ek edge (indegree `1`), aur `3` par `1` aur `2` se do edges aati hain (indegree `2`), isliye queue mein shuru mein sirf `0` rehta hai.

`0` nikalte hi `1` aur `2` dono ki indegree `0` ho jaati hai; edge list mein `0->1` pehle hone ke kaaran `1` queue mein `2` se pehle aata hai. `1` ke nikalne par `3` ki indegree abhi `1` rehti hai isliye `3` rukta hai, aur `2` ke nikalne par `3` ki indegree `0` hote hi `3` queue mein aata hai. Aakhir mein `3` nikalta hai aur queue khatam hoti hai—kul chaar removals ke baad pehli line `0 1 2 3` aur doosri line `4` print hoti hai.

Agar `2`, `1` se pehle queue mein aata to order `0 2 1 3` hota. Dono orders valid hain kyunki topological order ka unique hona zaroori nahi hai; yeh bas is edge list ka order hai.

```java TopoOrder.java run
import java.util.*;

public class TopoOrder {
    public static void main(String[] args) {
        // edges 0->1, 0->2, 1->3, 2->3. Adjacency list + Kahn prints 0 1 2 3 in O(n + e)
        int n = 4;
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indeg[e[1]]++;
        }
        int[] q = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
        int seen = 0;
        while (head < tail) {
            int u = q[head++];
            if (seen > 0) System.out.print(" ");
            System.out.print(u);
            seen++;
            for (int v : adj.get(u)) {
                indeg[v]--;
                if (indeg[v] == 0) q[tail++] = v;
            }
        }
        System.out.println();
        System.out.println(seen);
    }
}
```

**Expected output**

```output
0 1 2 3
4
```

`CycleSeen` cycle `0->1` aur `1->0` par poora Kahn algorithm chalata hai: dono ki indegree `1` hone se queue khali rehti hai, `0` nodes place hote hain, aur `placed < n` (`true`) cycle detect kar leta hai.

```java CycleSeen.java run
import java.util.*;

public class CycleSeen {
    public static void main(String[] args) {
        // 0->1 and 1->0: run Kahn's loop and detect cycle when placed < n
        int n = 2;
        int[][] edges = {{0, 1}, {1, 0}};
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indeg[e[1]]++;
        }
        int[] q = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
        int placed = 0;
        while (head < tail) {
            int u = q[head++];
            placed++;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) q[tail++] = v;
            }
        }
        System.out.println(placed);
        System.out.println(placed < n);
    }
}
```

**Expected output**

```output
0
true
```

**Edge-direction warning:** Course Schedule jaise problems mein pair `[a, b]` ka matlab aksar "`b` pehle aana chahiye (`b -> a`)" hota hai, na ki `a -> b`. Saari edges ki disha ulta karne par dependency order ulta ho jaata hai (kisi bhi valid topological order ka reverse flipped graph par valid hota hai, lekin agar kai valid orders hon to tie-breaking ke kaaran run alag valid reverse order chun sakta hai), isliye hamesha input format check karein.

Agar aap `3` ko tab nikaal dein jab uski indegree abhi `1` hai, to `3` us edge se pehle aa jaayega jo abhi use maangti hai—yahi wajah hai ki Kahn indegree `0` hone ka intezaar karta hai.

Shuru ka indegree array `0, 1, 1, 2` hai. Queue ka `tail` tab badhta hai jab naya zero aata hai, `head` tab badhta hai jab node nikalta hai, aur `head == tail` hone par queue khali hoti hai. `seen` har removal par badhta hai, isliye `seen == 4` ka matlab hai ki chaaron nodes place ho gaye. Agar `2->3` edge na hoti to `3` ki shuruaati indegree `1` rehti aur `1` nikalte hi `3` zero ho jaata—order phir bhi ban sakta tha, lekin dependency badal jaati. Is file ki edges badalne par naya indegree aur naya expected output zaroor banayein.

## Dry run

Indegree shuru mein `0:0`, `1:1`, `2:1`, `3:2` hai.
Queue mein sirf `0` hai.
`0` nikalte hi `1` aur `2` andar aate hain.
`1` nikalta hai, `3` abhi `1` pe rehta hai.
`2` nikalta hai, tab `3` ki indegree `0` hoti hai aur `3` aata hai.
Ant mein line `0 1 2 3` hai aur count `4` hai.
Cycle `0->1`, `1->0` pe pehli nikaasi bhi nahi hoti, isliye print `0` hai.

## Common mistakes

- Undirected edge ko yahan laga dena, ya prerequisite pair `[a, b]` ki edge disha (`b -> a` vs `a -> b`) ulta le lena.
- Cycle pe bhi `4` expect karna. Cycle mein `placed < n` hota hai.
- `0 1 2 3` ko har graph ka order maan lena. Doosra valid order `0 2 1 3` hai.
- Indegree ghatana bhoolna. Phir queue ruk jaati hai aur count `n` tak nahi pahunchta.

## Summary

- **Kahn.** Indegree `0` wala node pehle queue mein aata hai, phir uski edges ghatati hain.
- **Order.** Is edge list pe print `0 1 2 3` hai, kyunki `1` queue mein `2` se pehle aata hai.
- **Count.** Doosri line `4` hai, matlab saare nodes place hue.
- **Cycle.** `0->1` aur `1->0` pe koi start nahi, isliye `CycleSeen` `0` print karta hai.
- **Time.** Har node ek baar queue mein jaata hai aur har edge ek baar ghatati hai, time `O(n + e)`.

Agla chapter union-find hai.
Wahan group ka sawal hai, order ka nahi.

## Practice

1. Is graph ki pehli line kya hai?

:::answer
`0 1 2 3`. `0` indegree `0` se shuru hota hai. Phir `1`, phir `2`, phir `3`. Doosri line `4` hai, jo place hue nodes hain. Order is edge list ka hai, har graph ka nahi.
:::

2. Cycle `0->1`, `1->0` pe kitne nodes place hote hain?

:::answer
`0`. Dono ki indegree `1` hai, isliye queue khali rehti hai. `CycleSeen` yahi print karta hai. Poora order cycle mein nahi banta, kyunki koi node pehle nahi aa sakta.
:::

3. Naye input `n = 3` aur edges `0->1`, `1->2`, `2->1` par Kahn kitne nodes place karega aur kya cycle detect hoga?

:::answer
Sirf `0` place hoga (`placed = 1`), aur `1` tatha `2` cycle mein atak jaayenge. Kyunki `1 < 3`, Kahn cycle detect kar leta hai.
:::

## Interview Q&A

:::qa
Topological sort kab lagta hai?
---
Jab kaam ka order ho aur edge ka matlab ho ki source pehle hai. Course schedule aur build steps yahi shape hain. Undirected graph pe yeh order defined nahi hota. Cycle ho to koi aisa order nahi jisme har edge sahi disha mein ho.
:::

:::qa
TopoOrder kya print karta hai?
---
Pehli line `0 1 2 3` hai. Edges `0->1`, `0->2`, `1->3`, `2->3` hain. `0` pehle aata hai kyunki uski indegree `0` hai. Doosri line `4` hai, matlab saare nodes place hue. Yeh is edge list ka trace hai.
:::

:::qa
Cycle ko aap kaise pehchante ho?
---
Agar ant mein place hue nodes `n` se kam hon. `CycleSeen` mein do nodes hain aur place hue `0` hain. Queue kabhi chalti hi nahi, kyunki indegree `0` wala node hai hi nahi. Yahan Kahn ka count kaafi hai.
:::

:::qa
Complexity kya hai?
---
Har node ek baar queue mein jaata hai aur har edge ek baar indegree ghatati hai. Time `O(n + e)` hai, aur space `O(n + e)` adjacency list ke liye plus `O(n)` indegree array aur queue ke liye lagta hai. Brute har permutation check kare to `n!` orders hain. Yahan optimal Kahn hai kyunki start seedha dikhta hai.
:::

:::qa
Order unique kyun nahi?
---
`1` aur `2` dono `0` ke baad aa sakte hain aur ek doosre pe edge nahi hai. Queue unhe jis order mein daale, wahi print hota hai. Is program mein `1` pehle hai. Doosra valid order `0 2 1 3` hai. Koi bhi valid order theek hai jab tak edges toot na jayein.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
2. [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) — Medium
3. [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) — Medium
4. [All Ancestors of a Node in a Directed Acyclic Graph](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/) — Medium
5. [Topological sort](https://www.geeksforgeeks.org/problems/topological-sort/1) — Medium
6. [Course Schedule](https://www.geeksforgeeks.org/problems/course-schedule/1) — Medium
