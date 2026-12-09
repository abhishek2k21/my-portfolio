---
title: Topological sort
slug: topological-sort
section: dsa
description: Edges 0 se 1, 0 se 2, 1 se 3, 2 se 3. Kahn ka order 0 1 2 3 hai.
tags: [graph, topo, kahn]
code: java
---

## Why it matters

Course schedule mein pehle wala course baad wale se pehle aana chahiye.
Edge `0` se `1` ka matlab hai `0` pehle hai.
Is lesson mein chaar nodes hain.
Edges `0->1`, `0->2`, `1->3`, aur `2->3` hain.
Kahn ka order `0 1 2 3` hai.
Doosri line `4` hai, matlab saare nodes place hue.

`3` tabhi aa sakta hai jab `1` aur `2` dono nikal chuke hon.
`1` aur `2` sirf `0` pe depend karte hain.
Woh ek doosre pe depend nahi karte.
Isliye unka aapas ka order edge list se aata hai.

Asli job mein build step bhi isi tarah chalti hai.
Jo step kisi pe depend nahi karti, woh pehle chalti hai.

## Definition

Topological order directed graph ka order hai.
Har edge ka source, target se pehle aata hai.
English term topological order yahi hai.
Kahn indegree ginta hai.
Indegree ka matlab hai kitni edges is node pe aa rahi hain.
Jiska indegree `0` hai, woh queue mein jaata hai.
Use nikalte hi uske bahar wale edges ki indegree ghatati hai.
Chhota example yahi chaar nodes hain.
Print `0 1 2 3` hai.

## Example

Brute force har order try karta hai aur edges check karta hai.
`n` nodes pe `n!` orders hain.
Better DFS finish time se order bana sakta hai.
Woh bhi `O(n + e)` hai.
Optimal yahan Kahn hai, kyunki indegree `0` wala node abhi safe hai.
Time `O(n + e)` hai.
Extra space queue ka hai.

Pehle indegree banao.
`0` pe koi edge nahi aati, indegree `0`.
`1` pe `0` se ek edge, indegree `1`.
`2` pe `0` se ek edge, indegree `1`.
`3` pe `1` aur `2` se do edges, indegree `2`.
Queue mein shuru sirf `0` hai.

`0` nikalte hi `1` aur `2` ki indegree `0` ho jaati hai.
Edge list mein `0->1` pehle hai, isliye `1` pehle queue mein aata hai.
Phir `2` aata hai.
`1` nikalne pe `3` ki indegree `1` rehti hai.
`3` abhi queue mein nahi jaata.
`2` nikalne pe `3` ki indegree `0` hoti hai.
Tab `3` queue mein aata hai.
`3` nikalta hai aur queue khatam.
Char nikaasi hain.
Pehli line `0 1 2 3` hai.
Doosri line `4` hai.

Agar `2` pehle `1` se queue mein hota to order `0 2 1 3` hota.
Dono orders valid hain.
Yeh unique order ka claim nahi hai.
Yeh is edge list ka order hai.

```java TopoOrder.java run
public class TopoOrder {
    public static void main(String[] args) {
        // edges 0->1, 0->2, 1->3, 2->3. Kahn prints 0 1 2 3
        int n = 4;
        int[] indeg = new int[n];
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) indeg[e[1]]++;
        int[] q = new int[n];
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
        int seen = 0;
        while (head < tail) {
            int u = q[head++];
            if (seen > 0) System.out.print(" ");
            System.out.print(u);
            seen++;
            for (int[] e : edges) {
                if (e[0] != u) continue;
                indeg[e[1]]--;
                if (indeg[e[1]] == 0) q[tail++] = e[1];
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

`CycleSeen` cycle `0->1` aur `1->0` hai.
Dono ki indegree `1` hai.
Indegree `0` wala node hai hi nahi.
Queue khali rehti hai.
Place hue nodes `0` hain.
Cycle mein koi aisa order nahi jisme har edge sahi disha mein ho.

```java CycleSeen.java run
public class CycleSeen {
    public static void main(String[] args) {
        // 0->1 and 1->0. both indegrees are 1, so nothing is placed
        int[] indeg = {1, 1};
        int placed = 0;
        for (int d : indeg) if (d == 0) placed++;
        System.out.println(placed);
    }
}
```

**Expected output**

```output
0
```

Agar aap `3` ko tab nikaal do jab indegree abhi `1` hai, to `3` us edge se pehle aa jaayega jo use maangta hai.
Yahi galat order hai.
Kahn isi liye indegree `0` ka wait karta hai.

Indegree array ko shuru se likho: `0, 1, 1, 2`.
Queue ka `tail` tab badhta hai jab naya zero banta hai.
`head` tab badhta hai jab node nikalta hai.
`head` aur `tail` barabar hon to queue khali hai.
`seen` har nikaasi pe badhta hai.
`seen` `4` ka matlab char nodes place hue.
Agar `2->3` edge na ho to `3` ki shuruaati indegree `1` reh jaati hai.
`1` nikalte hi `3` zero ho jaata hai.
Order phir bhi ban sakta hai, lekin dependency badal gayi.
Is file ki edges mat badlo jab tak naya indegree na banao.
Purana print naye graph pe mat chipkao.

## Dry run

Indegree shuru mein `0:0`, `1:1`, `2:1`, `3:2` hai.
Queue mein sirf `0` hai.
`0` nikalte hi `1` aur `2` andar aate hain.
`1` nikalta hai, `3` abhi `1` pe rehta hai.
`2` nikalta hai, tab `3` ki indegree `0` hoti hai aur `3` aata hai.
Ant mein line `0 1 2 3` hai aur count `4` hai.
Cycle `0->1`, `1->0` pe pehli nikaasi bhi nahi hoti, isliye print `0` hai.

## Common mistakes

- Undirected edge ko yahan laga dena. Topological order direction maangta hai.
- Cycle pe bhi `4` expect karna. Cycle mein place hue nodes `0` ho sakte hain.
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

3. `1` aur `2` ka order badal sakta hai?

:::answer
Haan. Agar queue mein `2` pehle `1` se aaye to order `0 2 1 3` hota hai. Dono orders valid hain. Is program ka print `0 1 2 3` isliye hai kyunki edges `1` ko pehle queue mein daalte hain.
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
Har node ek baar queue mein jaata hai aur har edge ek baar indegree ghatati hai. Time `O(n + e)` hai. Queue ke liye `O(n)` extra space hai. Brute har permutation check kare to `n!` orders hain. Yahan optimal Kahn hai kyunki start seedha dikhta hai.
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
