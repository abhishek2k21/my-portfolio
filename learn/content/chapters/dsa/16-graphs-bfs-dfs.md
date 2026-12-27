---
title: Graphs BFS/DFS
slug: graphs-bfs-dfs
section: dsa
description: Adjacency list, DFS, BFS, disconnected components, directed edges, aur 2D grid graphs.
tags: [graph, dfs, bfs]
---

## Why it matters

Is graph mein cycle hai: nodes `0`, `1`, `2`, aur `3` hain, aur undirected edges `0-1`, `0-2`, `1-3`, aur `2-3` hain. Har edge dono taraf chalti hai aur `0` se `3` tak seedhi edge nahi hai, isliye `3` tak aap `1` ya `2` ke raaste pahunch sakte hain.

```text
0 —— 1
|    |
2 —— 3
```

Teen sawal yeh hain. Adjacency list nodes aur edges ko kaise rakhti hai, aur neighbours sort kyun hote hain? DFS ek raaste mein gehra kyun jaata hai, aur `seen` cycle ko kaise rokta hai? BFS queue se paas wale nodes pehle kyun likhta hai?

`DfsDemo` ka output `0 1 3 2` hai aur `BfsDemo` ka `0 1 2 3` hai. Dono programs ek hi graph banate hain, aur neighbours ko sort kiya gaya hai taaki traversal har baar ek hi order mein chale.

## Definition

Graph vertices aur edges se banta hai, aur yeh chapter undirected graph ko adjacency list mein store karta hai jahan har vertex ke paas neighbours ki list hoti hai.

DFS ek neighbour par jitni door ja sakti hai jaati hai, phir agla try karti hai, jismein call stack wapas aane ka rasta rakhta hai. BFS neighbours ko milne ke order mein queue se visit karti hai, aur visited array cycle ko rokta hai.

:::diagram
title: BFS pehle padosi, phir gehra
caption: A se BFS pehle padosi B aur C dekhta hai, phir D. Ek order A, B, C, D hai. C se D ki extra edge is order ko pehle wale padosiyon se pehle nahi le jaati.
node: A | A
node: B | B | A
node: C | C | A
node: D | D | B
link: C | D
:::

## Example

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Brute bina visited mark ke har vertex se search restart karta hai, jisse cycle kabhi khatam nahi hoti. Better vertex ko pehli baar dekhte hi record karta hai. Optimal traversals DFS aur BFS hain, dono O(n + e) mein n vertices aur e edges par. Har vertex aur neighbour reference constant baar handle hota hai. BFS level by level chalta hai, jabki DFS pehle branch khatam karta hai.

### 1. Adjacency list

#### 1.1 Nodes and edges

```text
0: 1, 2
1: 0, 3
2: 0, 3
3: 1, 2
```

Bahar wali list ka index node hai aur andar wali list neighbours rakhti hai: `g.get(0)` aur `g.get(3)` dono mein `1` aur `2` hain, jabki `0` aur `3` ek-doosre ki list mein nahi. Node ka number hi uski pehchaan hai.

#### 1.2 Sort the neighbours

Undirected edge dono lists mein likhi jaati hai, warna wapas aane ka rasta toot jaata hai.

`Integer::compareTo` list ko natural order mein sort karta hai taaki chhota number pehle aaye. Is edge array par lists pehle se `1, 2` hain, lekin agar edge `0-2` pehle aur `0-1` baad mein insert hota to bina sort ke `0` ki list `2 1` ban jaati. Sort use `1 2` kar deta hai, aur walk usi order ko follow karti hai.

> Yaad rakho: undirected edge dono lists mein likha hai. Neighbours sort hain, taaki chhota number pehle aaye. Walk usi order ko follow karti hai.

### 2. Depth-first search (DFS)

#### 2.1 Go deep

DFS `0` se shuru hota hai aur pehli branch `1`, phir `3`, phir `2` par jaakar `0 1 3 2` print karta hai.

`seen` ek `boolean[4]` array hai, aur print karne se pehle hi `seen[u] = true` set kiya jaata hai. Kyunki cycle `0-1-3-2-0` hai, bina `seen` ke call stack lagatar badhta rahega. Yahan traversal null child par nahi balki tab rukta hai jab saare neighbours seen ho jaayein.

Agar aap `3` se start karenge to output order badal jaayega, isliye output match karne ke liye is file ko `0` se hi shuru rakhein.

#### 2.2 Mark seen

```java DfsDemo.java run
import java.util.ArrayList;
import java.util.List;
public class DfsDemo {
    static void dfs(List<List<Integer>> g, int u, boolean[] seen, StringBuilder sb) {
        seen[u] = true;
        if (sb.length() > 0) sb.append(' ');
        sb.append(u);
        for (int v : g.get(u)) if (!seen[v]) dfs(g, v, seen, sb);
    }
    public static void main(String[] args) {
        // lesson sample
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        StringBuilder sb = new StringBuilder();
        dfs(g, 0, new boolean[4], sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 3 2
```

Ek hi line hai. `javac DfsDemo.java` ke baad `java DfsDemo` chalao.

### 3. Breadth-first search (BFS)

#### 3.1 A queue

BFS paas se door jaata hai. Jo pehle line mein aaya, woh pehle nikalta hai. `add` peeche lagata hai. `removeFirst` aage se nikalta hai.

| Nikla | Print | Queue mein naya |
| --- | --- | --- |
| 0 | 0 | 1, phir 2 |
| 1 | 1 | 3 |
| 2 | 2 | koi nahi |
| 3 | 3 | koi nahi |

`0` nikalta hai aur `1`, phir `2` lagata hai. `1` nikalta hai aur naya `3` lagata hai. `2` ke neighbours `0` aur `3` seen hain, isliye koi naya number nahi lagta. `3` ke neighbours `1` aur `2` bhi seen hain. Line `0 1 2 3` hai. `1` aur `2` `3` se pehle aaye, kyunki woh `0` se ek edge door hain.

#### 3.2 Visit near nodes first

```java BfsDemo.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class BfsDemo {
    public static void main(String[] args) {
        // lesson sample
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        boolean[] seen = new boolean[4];
        Deque<Integer> q = new ArrayDeque<>();
        q.add(0);
        seen[0] = true;
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(u);
            for (int v : g.get(u)) {
                if (!seen[v]) {
                    seen[v] = true;
                    q.addLast(v);
                }
            }
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 2 3
```

Visit order yahin rukta hai. Kitne edges door hai, woh number is output mein nahi. Woh hop count shortest-path chapter ka `dist` array hai.

### 4. Disconnected, directed, and grid graphs

#### 4.1 Components, one-way edges, and 2D grids

- **Disconnected graphs:** Alag-alag islands jinke beech koi pul nahi—akela `dfs(0)` doosre islands tak nahi pahunchta, isliye `for (int i = 0; i < n; i++)` chalakar har `!seen[i]` par naya traversal start karo.
- **Directed graphs:** One-way sadkon jaisa—sirf `g.get(u).add(v)` jodo, reverse edge nahi (directed cycle detection aur ordering baad mein, Topological Sort chapter mein aayega).
- **Grid graphs:** 2D matrix ek implicit graph hai jahan har cell `(r, c)` ke 4 neighbours `dr = {-1, 1, 0, 0}` aur `dc = {0, 0, -1, 1}` se milte hain—step lene se pehle bounds check karo.

```java GridAndComponents.java run
public class GridAndComponents {
    static final int[] DR = {-1, 1, 0, 0};
    static final int[] DC = {0, 0, -1, 1};
    static void sink(int[][] grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] == 0) return;
        grid[r][c] = 0;
        for (int d = 0; d < 4; d++) sink(grid, r + DR[d], c + DC[d]);
    }
    public static void main(String[] args) {
        // count islands in a 2D grid (each island is a connected component)
        int[][] grid = {
            {1, 1, 0},
            {0, 0, 0},
            {0, 1, 1}
        };
        int islands = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == 1) {
                    islands++;
                    sink(grid, r, c);
                }
            }
        }
        System.out.println(islands);
    }
}
```

**Expected output**

```output
2
```

## Dry run

Vertices `0`, `1`, `2`, `3` aur edges `0-1`, `0-2`, `1-3`, `2-3` par DFS `0` se `1`, `3`, `2` chalkar `0 1 3 2` print karta hai, aur BFS queue se `0 1 2 3` print karta hai; bina `seen` ke cycle `0-1-3-2-0` kabhi nahi rukta.

## Common mistakes

- Undirected graph mein edge sirf ek disha mein jodna. Har edge dono lists mein honi chahiye.
- Pop karte waqt visited mark karna. Wahi vertex queue mein kai baar baith sakta hai. Pehli baar dekhte hi mark karo.
- BFS use karke gehri branch pehle expect karna. BFS pehle current level khatam karta hai.
- Neighbour lists ko vertex number se index karna jab vertex numbers `0` se `n - 1` na hon.

## Summary

- **List.** Har node ke neighbours ki list hoti hai. Undirected edge dono lists mein aur directed edge ek mein likhi jaati hai.
- **Sort.** Chhota neighbour pehle aata hai, isliye DFS aur BFS ki lines is sample pe fixed hain.
- **DFS aur BFS.** DFS recursion se gehra jaata hai (`0 1 3 2`); BFS queue se paas-se-door chalta hai (`0 1 2 3`).
- **Disconnected aur grids.** Disconnected components ke liye sabhi nodes par loop chalao, aur 2D grids par 4-direction offsets use karo.
- **Cycle.** Bina `seen` ke `0-1-3-2-0` kabhi nahi rukta. Null child yahan ant nahi hai.

Distance shortest-path chapter mein likha jaayega. Yahan sirf visit order hai.

## Practice

1. Naye 5-node disconnected graph mein edges `0-1` aur `2-3` (aur akela node `4`) hain, to kitne connected components hain?

:::answer
**Jawab:** `3` connected components hain: `{0, 1}`, `{2, 3}`, aur `{4}`. Sabhi `5` nodes par loop DFS ko `3` baar start karta hai.

```java Dsa16Q1.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q1 {
    static void dfs(List<List<Integer>> g, int u, boolean[] seen) {
        seen[u] = true;
        for (int v : g.get(u)) if (!seen[v]) dfs(g, v, seen);
    }
    public static void main(String[] args) {
        // 5 nodes with edges 0-1 and 2-3, plus isolated node 4
        int n = 5;
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        boolean[] seen = new boolean[n];
        int components = 0;
        for (int i = 0; i < n; i++) {
            if (!seen[i]) {
                components++;
                dfs(g, i, seen);
            }
        }
        System.out.println(components);
    }
}
```

**Expected output**

```output
3
```
:::

2. Naye 3-node undirected graph mein edge `1-2` dono lists mein kyun likha jaata hai?

:::answer
**Jawab:** undirected edge dono taraf chalti hai. `1` ki list mein `2` hai aur `2` ki list mein `1` hai. Sirf `1` ki list mein likhoge to `2` se `1` dikhega hi nahi, aur `2` se shuru hone wali walk `1` tak rasta kho degi.

```java Dsa16Q2.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q2 {
    public static void main(String[] args) {
        // both ends of undirected edge 1-2 store the other end
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 3; i++) g.add(new ArrayList<>());
        g.get(1).add(2);
        g.get(2).add(1);
        System.out.println(g.get(1).contains(2));
        System.out.println(g.get(2).contains(1));
    }
}
```

**Expected output**

```output
true
true
```
:::

3. Directed graph mein sirf `0 -> 1` ho to `g.get(1).contains(0)` kya deta hai?

:::answer
**Jawab:** `false`, kyunki directed edge sirf `g.get(0)` mein jodi jaati hai.

```java Dsa16Q3.java run
import java.util.*;
public class Dsa16Q3 {
    public static void main(String[] args) {
        // directed edge 0 -> 1 has no reverse edge
        List<List<Integer>> g = Arrays.asList(new ArrayList<>(), new ArrayList<>());
        g.get(0).add(1);
        System.out.println(g.get(1).contains(0));
    }
}
```

**Expected output**

```output
false
```
:::

## Interview Q&A

:::qa
Adjacency list kya rakhti hai?
---
Bahar ka index `u` vertex hai aur `g.get(u)` uske neighbours (`0` ke liye `1` aur `2`) rakhta hai.
:::

:::qa
Neighbours ko sort kyun karte hain?
---
Sort chhote neighbour ko pehle rakhta hai taaki DFS (`0 1 3 2`) aur BFS (`0 1 2 3`) ka order fixed rahe.
:::

:::qa
DFS ki line 0 1 3 2 kyun hai?
---
Start `0` hai. Uske neighbours `1` phir `2` hain, isliye pehli branch `1` ki hai. `1` se naya neighbour `3` hai, kyunki `0` seen hai. `3` se naya neighbour `2` hai, kyunki `1` seen hai. `2` ke dono neighbours seen hain. Wapas `0` pe `2` bhi seen milta hai.
:::

:::qa
BFS ki line 0 1 2 3 kyun hai?
---
Queue pehle `0` nikalati hai aur uske neighbours `1` aur `2` ko peeche lagati hai. Dono `0` se ek edge door hain, isliye `3` se pehle aate hain. `1` nikalte waqt `3` naya hai. `2` nikalte waqt `3` seen hai. `3` ant mein nikalta hai. Line `0 1 2 3` hai.
:::

:::qa
seen array ke bina kya bura hota hai?
---
Is graph mein cycle hai: `0` se `1`, `1` se `3`, `3` se `2`, `2` se `0`. DFS bina seen ke usi cycle pe recursive call karti rahegi. Stack badhta rahega. Program visit order print karke khatam nahi hoga. BFS mein bhi `3` do raston se dikhta hai, isliye pehli visit pe mark karna zaroori hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
2. [Clone Graph](https://leetcode.com/problems/clone-graph/) — Medium (later, after ch09 hashing + DFS)
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium (later, after Topological Sort)
4. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) — Medium
5. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) — Medium
6. [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) — Medium
