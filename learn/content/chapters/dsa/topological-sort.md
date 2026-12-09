---
title: Topological sort
slug: topological-sort
section: dsa
description: Edges 0 se 1, 0 se 2, 1 se 3, 2 se 3. Kahn ka order 0 1 2 3 hai.
tags: [graph, topo, kahn]
code: java
---

## Why it matters

Course schedule mein pehle wala course baad wale se pehle aana chahiye. Edge `0` se `1` ka matlab hai `0` pehle hai. Asli job mein fee slip tab print hoti hai jab marks pehle lock ho chuke hon. Is lesson mein chaar nodes hain aur edges `0->1`, `0->2`, `1->3`, `2->3` hain. Kahn ka order `0 1 2 3` hai, aur place hue nodes `4` hain.

## Definition

Topological order ek directed graph ka order hai jisme har edge ka source, target se pehle aata hai. Kahn indegree ginta hai. Jiska indegree `0` hai woh queue mein jaata hai. Use nikalte hi uske bahar wale edges ki indegree ghatati hai.

Mess socho. Counter `0` khulta hai kyunki usse pehle koi nahi. `1` aur `2` uske baad. `3` tab jab dono aa chuke hon.

## Example

Brute force har order try karta hai aur edges check karta hai. Better DFS finish time se order bana sakta hai. Optimal yahan Kahn hai, kyunki indegree `0` wala node abhi safe hai. Time O(n + e) hai. Extra space queue ka hai.


Dobara gino, awaaz se. Pehle input bolo, phir unit, phir operation. Yeh lesson assumption hai. Kisi company ka graph nahi hai. Input badlo to print badlega. Purana number us naye input pe chipkao mat. Interview mein formula bolo. Box ka naam rakho. Generic step mat chhodo. Capacity aur din, ya node aur edge, ek line pe mat jodo. Har print ka matlab alag hai. Pehli line aur doosri line alag sawal hain.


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


`TopoOrder` pehle `0` nikalta hai, phir `1`, phir `2`, phir `3`. Doosri line `4` hai, saare nodes place hue.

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


`CycleSeen` cycle `0->1` aur `1->0` hai. Dono indegree `1` hain. Queue khali hai. Place hue nodes `0` hain. Cycle mein poora order nahi banta.

## Dry run

Indegree shuru mein `0:0`, `1:1`, `2:1`, `3:2` hai. Queue mein sirf `0` hai. `0` nikalte hi `1` aur `2` ki indegree `0` ho jaati hai, isliye woh queue mein aate hain. `1` nikalne pe `3` ki indegree `1` rehti hai. `2` nikalne pe `3` ki indegree `0` hoti hai aur `3` queue mein aata hai. Ant mein line `0 1 2 3` hai aur count `4` hai. Agar `2` pehle `1` se queue mein hota to order `0 2 1 3` hota. Yahan edges ke order ki wajah se `1` pehle aata hai. Yeh unique order ka claim nahi hai. Yeh is edge list ka order hai.

Queue ki har nikaasi ko alag se likho. `0` nikalta hai, `1` aur `2` andar aate hain. `1` nikalta hai, `3` abhi andar nahi aata. `2` nikalta hai, tab `3` aata hai. `3` nikalta hai aur queue khatam. Char nikaasi, doosri line `4`. Cycle mein yeh chaar nikaasi hoti hi nahi. Wahan pehli nikaasi bhi nahi, isliye `0`. Edge list badlo to yeh `0 1 2 3` mat dohrao. Naya indegree banao, naya queue chalao, naya print lo. Node `3` tabhi queue mein aata hai jab `1` aur `2` dono nikal chuke hon, kyunki uski shuruaati indegree `2` thi. Ek nikalne se woh `1` rehti hai. Doosra nikalne se `0`. Yahi dependency hai. `0` pe koi dependency nahi, isliye woh pehla hai. `1` aur `2` sirf `0` pe depend karte hain, ek doosre pe nahi. Isliye unka aapas ka order edge list se aata hai, kisi dusre rule se nahi. Cycle mein aisa koi `0` indegree wala node bacha hi nahi, isliye ek bhi pop nahi hota. Interview mein pehle edges likho, phir indegree, phir queue. Print baad mein aata hai. Agar aap `3` ko beech mein nikaal doge jab indegree abhi `1` hai, to `3` us edge se pehle aa jaayega jo use maangta hai. Yahi galat order hai. Kahn isi liye indegree `0` ka wait karta hai. Pehle edges likho, phir ginti, phir queue. Bina indegree ke order andaza hai. Ginti pehle, print baad mein. Yeh lesson ka order hai, har graph ka nahi hai. Input badlo to dubara chalao.

## Common mistakes

- Undirected edge ko yahan laga dena. Topological order direction maangta hai.
- Cycle pe bhi `4` expect karna. Cycle mein place hue nodes `0` ho sakte hain.
- `0 1 2 3` ko har graph ka order maan lena.
- Indegree ghatana bhoolna, to queue ruk jaati hai.

## Summary

- **Kahn.** Indegree `0` wala node pehle aata hai.
- **Order.** Is edge list pe print `0 1 2 3` hai.
- **Count.** Doosri line `4` hai, saare nodes place hue.
- **Cycle.** `CycleSeen` `0` print karta hai, kyunki koi start nahi.
- **Time.** O(n + e). Har edge ek baar ghatati hai.

Agla pattern union-find hai, jahan component bina order ke judte hain.

## Practice

1. Is graph ki pehli line kya hai?

:::answer
`0 1 2 3`. `0` indegree `0` se shuru hota hai. Phir `1`, phir `2`, phir `3`. Doosri line `4` hai, jo place hue nodes hain. Order is edge list ka hai.
:::

2. Cycle `0->1`, `1->0` pe kitne nodes place hote hain?

:::answer
`0`. Dono ki indegree `1` hai, isliye queue khali rehti hai. `CycleSeen` yahi print karta hai. Poora order cycle mein nahi banta.
:::

3. `1` aur `2` ka order badal sakta hai?

:::answer
Haan, agar queue mein `2` pehle `1` se aaye. Phir order `0 2 1 3` hota. Dono orders valid hain. Is program ka print `0 1 2 3` isliye hai kyunki edges `1` ko pehle queue mein daalte hain.
:::

## Interview Q&A

:::qa
Topological sort kab lagta hai?
---
Jab kaam ka order ho aur edge ka matlab ho ki source pehle hai. Course schedule, build steps, aur fee lock se pehle slip. Undirected graph pe yeh order defined nahi hota. Cycle ho to koi aisa order nahi jisme har edge sahi disha mein ho.
:::

:::qa
TopoOrder kya print karta hai?
---
Pehli line `0 1 2 3` hai. Edges `0->1`, `0->2`, `1->3`, `2->3` hain. `0` pehle aata hai kyunki uski indegree `0` hai. Doosri line `4` hai, matlab saare nodes place hue. Yeh kisi company ke scheduler ka trace nahi hai.
:::

:::qa
Cycle ko aap kaise pehchante ho?
---
Agar ant mein place hue nodes `n` se kam hon. `CycleSeen` mein do nodes hain aur place hue `0` hain. Queue kabhi chalti hi nahi, kyunki indegree `0` wala node hai hi nahi. DFS mein back edge bhi cycle kehta hai. Yahan Kahn ka count kaafi hai.
:::

:::qa
Complexity kya hai?
---
Har node ek baar queue mein jaata hai aur har edge ek baar indegree ghatati hai. Time O(n + e) hai. Queue ke liye O(n) extra space hai. Brute har permutation check kare to n! orders hain. Better DFS finish time bhi O(n + e) hai. Yahan optimal Kahn hai kyunki start seedha dikhta hai.
:::

:::qa
Order unique kyun nahi?
---
`1` aur `2` dono `0` ke baad aa sakte hain aur ek doosre pe edge nahi hai. Queue unhe jis order mein daale, wahi print hota hai. Is program mein `1` pehle hai. Doosra valid order `0 2 1 3` hai. Interview mein bolo ki koi bhi valid order theek hai jab tak edges toot na jayein.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
2. [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) — Medium
3. [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) — Medium
4. [All Ancestors of a Node in a Directed Acyclic Graph](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/) — Medium
5. [Topological sort](https://www.geeksforgeeks.org/problems/topological-sort/1) — Medium
6. [Course Schedule](https://www.geeksforgeeks.org/problems/course-schedule/1) — Medium
