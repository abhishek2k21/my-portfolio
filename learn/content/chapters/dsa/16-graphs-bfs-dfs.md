---
title: Graphs BFS/DFS
slug: graphs-bfs-dfs
section: dsa
description: An adjacency list, DFS, and BFS on four nodes.
tags: [graph, dfs, bfs]
---

## Why it matters

Is graph mein cycle hai. Nodes `0`, `1`, `2`, aur `3` hain. Undirected edges `0-1`, `0-2`, `1-3`, aur `2-3` hain. Edge dono taraf chalti hai. `0` se `3` seedha edge nahi hai. `3` tak `1` se bhi raasta hai aur `2` se bhi.

```text
0 —— 1
|    |
2 —— 3
```

Teen sawal yeh hain. Adjacency list nodes aur edges ko kaise rakhti hai, aur neighbours sort kyun hote hain? DFS ek raaste mein gehra kyun jaata hai, aur `seen` cycle ko kaise rokta hai? BFS queue se paas wale nodes pehle kyun likhta hai?

`DfsDemo` ki line `0 1 3 2` hai. `BfsDemo` ki line `0 1 2 3` hai. Dono same graph banati hain. Neighbours sort hote hain, taaki walk har baar yahi rahe.

## Definition

Graph vertices plus edges hai. Yeh chapter undirected graph ko adjacency list ki tarah rakhta hai. Har vertex ke liye neighbours ki list hoti hai.

Depth-first search ek neighbour pe jitna door ja sakti hai jaati hai, phir agla try karti hai. Call stack us wapas aane ko rakhta hai. Breadth-first search neighbours ko us order mein milti hai jis order mein woh discover hue. Queue yeh order rakhti hai. Visited array cycle ko hamesha ke liye chalne se rokta hai.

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

Brute bina visited mark ke har vertex se search restart karta hai. Cycle kabhi khatam nahi hoti. Better vertex ko tab record karta hai jab aap use pehli baar dekho. Optimal traversals DFS aur BFS hain. Dono O(n + e) hain, n vertices aur e edges pe. Har vertex aur har neighbour reference constant baar handle hota hai. BFS level by level milta hai. DFS pehle branch khatam karta hai. Sawal se chuno.

#### 1.1 Nodes and edges

```text
0: 1, 2
1: 0, 3
2: 0, 3
3: 1, 2
```

Bahar wali list ka index node hai. Andar wali list uske neighbours hain. `g.get(0)` mein `1` aur `2` hain. `g.get(3)` mein `1` aur `2` hain. `0` aur `3` ek dusre ki list mein nahi hain. Node ka alag object nahi banta. Node ka number hi uski pehchaan hai.

#### 1.2 Sort the neighbours

Undirected edge dono lists mein likha hai. `0` ki list mein `1` hai aur `1` ki list mein `0` hai. Sirf ek taraf likhoge to wapas ka rasta toot jaata hai.

`Integer::compareTo` list ke integers ko unke apne compare se sort karta hai. Chhota number pehle aata hai. Is edge array pe lists pehle se `1` phir `2` hain, isliye sort unhe badalta nahi. Doosra add order, jaise pehle `2` phir `0`, bina sort `0` ki list `2 1` bana deta. Sort use `1 2` kar deta. Walk usi order ko follow karti hai.

> Yaad rakho: undirected edge dono lists mein likha hai. Neighbours sort hain, taaki chhota number pehle aaye. Walk usi order ko follow karti hai.

#### 2.1 Go deep

DFS start `0` se hoti hai. Pehli branch `1` hai, phir `3`, phir `2`. Line `0 1 3 2` hai.

`seen` ek `boolean[4]` hai. Pehla kaam `seen[u] = true` hai, print se pehle. Cycle `0-1-3-2-0` hai. Bina `seen` ke stack badhta rehta hai. Ant tab hai jab saare neighbours seen hon. Null child yahan ant nahi hai.

Start `3` karoge to line badlegi. Is file ko `0` pe chhod kar output milao.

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

## Dry run

Vertices `0`, `1`, `2`, aur `3` hain. Edges `0-1`, `0-2`, `1-3`, aur `2-3` hain. DFS `0` se `0 1 3 2` print karta hai. Woh `0` se `1` se `3` jaata hai, phir `2` pe backtrack karta hai. BFS `0 1 2 3` print karta hai. Woh `0` ke dono neighbours khatam karta hai, phir `3` milta hai. `3` pe visited mark na ho to do paths use do baar mil sakte hain.

## Common mistakes

- Undirected graph mein edge sirf ek disha mein jodna. Har edge dono lists mein honi chahiye.
- Pop karte waqt visited mark karna. Wahi vertex queue mein kai baar baith sakta hai. Pehli baar dekhte hi mark karo.
- BFS use karke gehri branch pehle expect karna. BFS pehle current level khatam karta hai.
- Neighbour lists ko vertex number se index karna jab vertex numbers `0` se `n - 1` na hon.

## Summary

- **List.** Har node ke neighbours ki list hoti hai. Undirected edge dono lists mein likha jaata hai.
- **Sort.** Chhota neighbour pehle aata hai, isliye DFS aur BFS ki lines is sample pe fixed hain.
- **DFS.** `seen` entry pe true hota hai. Line `0 1 3 2` hai, kyunki pehli branch `1` phir `3` phir `2` hai.
- **BFS.** Queue paas wale pehle nikalta hai. Line `0 1 2 3` hai.
- **Cycle.** Bina `seen` ke `0-1-3-2-0` kabhi nahi rukta. Null child yahan ant nahi hai.

Distance shortest-path chapter mein likha jaayega. Yahan sirf visit order hai.

## Practice

1. Node `0` ki neighbour list kya hai, aur node `3` ki kya hai?

:::answer
**Jawab:** node `0` ke neighbours `1 2` hain. Node `3` ke neighbours `1 2` hain. `0` seedha `1` aur `2` se juda hai. `3` seedha `1` aur `2` se juda hai. `0` aur `3` ek dusre ki list mein nahi.

```java Dsa16Q1.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q1 {
    public static void main(String[] args) {
        // 0 touches 1 and 2, 3 touches 1 and 2
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        System.out.println(g.get(0).get(0) + " " + g.get(0).get(1));
        System.out.println(g.get(3).get(0) + " " + g.get(3).get(1));
    }
}
```

**Expected output**

```output
1 2
1 2
```
:::

2. Edge `0-1` dono lists mein kyun likha jaata hai?

:::answer
**Jawab:** undirected edge dono taraf chalti hai. `0` ki list mein `1` hai aur `1` ki list mein `0` hai. Sirf `0` ki list mein likhoge to `1` se `0` dikhega hi nahi. Walk `1` se shuru ho to `0` tak rasta toot jaata hai.

```java Dsa16Q2.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q2 {
    public static void main(String[] args) {
        // both ends of an undirected edge store the other end
        List<List<Integer>> g = new ArrayList<>();
        g.add(new ArrayList<>());
        g.add(new ArrayList<>());
        g.get(0).add(1);
        g.get(1).add(0);
        System.out.println(g.get(0).contains(1));
        System.out.println(g.get(1).contains(0));
    }
}
```

**Expected output**

```output
true
true
```
:::

3. Sort hataoge to is particular edge array pe lists badlengi ya nahi? Sort phir bhi kyun hai?

:::answer
**Jawab:** is edge array pe lists nahi badalti. `0` pehle se `1` phir `2` hai. Sort isliye hai taaki doosra add order bhi `1 2` rakhe. `{{2,0},{0,1}}` bina sort `0` ki list `2 1` bana deta hai. Sort use `1 2` kar deta.

```java Dsa16Q3.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q3 {
    static String line(List<Integer> nbrs) {
        return nbrs.get(0) + " " + nbrs.get(1);
    }
    public static void main(String[] args) {
        // this edge order is already sorted, a reversed add is not
        List<List<Integer>> chapter = new ArrayList<>();
        for (int i = 0; i < 4; i++) chapter.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            chapter.get(e[0]).add(e[1]);
            chapter.get(e[1]).add(e[0]);
        }
        List<Integer> other = new ArrayList<>();
        other.add(2);
        other.add(1);
        System.out.println(line(chapter.get(0)));
        System.out.println(line(other));
    }
}
```

**Expected output**

```output
1 2
2 1
```
:::

## Interview Q&A

:::qa
Adjacency list kya rakhti hai?
---
Bahar wali list ka index node hai. Andar wali list us node ke neighbours hai. Is graph mein `g.get(0)` mein `1` aur `2` hain, aur `g.get(3)` mein `1` aur `2` hain. Node ka alag object nahi banta. Node ka number hi uski pehchaan hai, `0` se `3` tak.
:::

:::qa
Neighbours ko sort kyun karte hain?
---
Walk neighbour list ke order ko follow karti hai. Sort chhote number ko pehle rakhta hai. DFS pehle chhote unseen neighbour mein jaati hai. BFS pehle chhote neighbour ko queue mein daalti hai. Is sample ki lines `0 1 3 2` aur `0 1 2 3` usi order se banti hain.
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
2. [Clone Graph](https://leetcode.com/problems/clone-graph/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) — Medium
5. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) — Medium
6. [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) — Medium
