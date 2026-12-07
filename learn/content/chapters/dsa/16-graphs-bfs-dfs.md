---
title: Graphs BFS/DFS
slug: graphs-bfs-dfs
section: dsa
description: An adjacency list, DFS, and BFS on four nodes.
tags: [graph, dfs, bfs]
---

## Why it matters

Tree mein neeche se upar wapas aane wala edge nahi tha. Is chapter ke graph mein cycle hai. Chaar nodes hain, number `0`, `1`, `2`, aur `3`. Undirected edges hain: `0-1`, `0-2`, `1-3`, aur `2-3`. Road dono taraf chalti hai. Aap `0` se `1` ja sakte ho aur `1` se `0` bhi. Square ka shape hai. `0` se `3` seedha edge nahi hai. `3` tak `1` se bhi raasta hai aur `2` se bhi.

```text
0 —— 1
|    |
2 —— 3
```

Is chapter mein teen sawal hain. Adjacency list nodes aur edges ko kaise rakhti hai, aur neighbours ko sort kyun karte hain? DFS ek raaste mein gehra kyun chala jaata hai, aur `seen` cycle ko rokta kaise hai? BFS queue se paas wale nodes pehle kyun likhta hai?

Do poori files hain. Dono same graph banati hain. `DfsDemo` ki line `0 1 3 2` hai. `BfsDemo` ki line `0 1 2 3` hai. Neighbours sort hote hain, taaki walk har baar yahi rahe. Pehle lists kagaz pe likho, phir output milao.

## Definition

Graph vertices plus edges hai. Yeh chapter undirected graph ko adjacency list ki tarah rakhta hai: har vertex ke liye neighbours ki list. Depth-first search ek neighbour pe jitna door ja sakta hai jaata hai, phir agla try karta hai, call stack se. Breadth-first search neighbours ko us order mein milta hai jis order mein woh discover hue, queue se. Visited array cycle ko hamesha ke liye chalne se rokta hai.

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

Brute force bina visited mark ke har vertex se search restart karta hai, aur cycle kabhi khatam nahi hoti. Better mark vertex ko tab record karta hai jab aap use pehli baar dekho. Optimal traversals DFS aur BFS hain, har ek O(n + e) n vertices aur e edges pe, kyunki har vertex aur har neighbour reference constant baar handle hota hai. BFS level by level milta hai. DFS pehle branch khatam karta hai. Sawal se chuno, aadat se nahi.

#### 1.1 Nodes and edges

```text
0: 1, 2
1: 0, 3
2: 0, 3
3: 1, 2
```

#### 1.2 Sort the neighbours

`Integer::compareTo` method reference hai. Matlab list ke integers ko unke apne compare se sort karo. Aap `Collections.sort` bhi soch sakte ho. Yahan list khud `sort` karti hai. Char chhoti lists hain. Mehnga nahi. Fayda yeh hai ki agli subsection ki trace har machine pe yahi rahe.

> Yaad rakho: undirected edge dono lists mein likha hai. Neighbours sort hain, taaki chhota number pehle aaye. Walk usi order ko follow karti hai.

#### 2.1 Go deep

Yeh recursion chhoti hai. Char se zyada frames ek saath nahi. Cycle ke bawajood rukna `seen` ki wajah se hai, null ki wajah se nahi. Graph mein "child null hai" wala ant nahi hota. Ant tab hai jab saare neighbours seen hon.

#### 2.2 Mark seen

`seen` ek `boolean[4]` hai. Index node hai. Shuru mein sab false hain, kyunki `new boolean[4]` false se bharti hai. Method ke andar pehli kaam `seen[u] = true` hai, print se pehle. Matlab jis node pe call aa gayi, use dubara mat ghusna.

Square socho. `0-1-3-2-0`. Bina seen ke `0` se `1`, `1` se `0`, aur yeh kabhi khatam nahi hota. Stack badhta rahega. `seen` us loop ko kaat deta hai. `1` jab `0` ko neighbour mein dekhta hai, `seen[0]` true hota hai, isliye call nahi hoti.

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

Ek hi line hai. Start node `0` hai, `dfs` ki call `main` mein yahi hai. Agar start `3` karoge to line badlegi, kyunki pehli gali `3` ke chhote neighbour `1` se khulegi. Is file ko `0` pe chhod kar output milao. Compile `javac DfsDemo.java`, run `java DfsDemo`.

#### 3.1 A queue

BFS paas se door jaata hai. Queue wahi karti hai jo level order mein ki thi. Jo pehle line mein aaya, woh pehle nikalta hai. `ArrayDeque` hai. `add` aur `addLast` peeche lagate hain. `removeFirst` aage se nikalta hai.

| Nikla | Print | Queue mein naya |
| --- | --- | --- |
| 0 | 0 | 1, phir 2 |
| 1 | 1 | 3 |
| 2 | 2 | koi nahi |
| 3 | 3 | koi nahi |

`2` ke neighbours `0` aur `3` hain. Dono seen hain. Isliye `2` ke time koi naya number nahi lagta. `3` ke neighbours `1` aur `2` bhi seen hain. Line `0 1 2 3` hai.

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

Agla chapter isi BFS pe distance likhega. Abhi sirf visit order hai. Kitne edges door hai, woh number is output mein nahi. Order se aap andaza laga sakte ho: `1` aur `2` `3` se pehle aaye, isliye woh paas hain. Exact hop agle chapter ka `dist` array hai.

## Dry run

Sample graph ke vertices 0, 1, 2, aur 3 hain, edges 0-1, 0-2, 1-3, aur 2-3. DFS 0 se 0 1 3 2 print karta hai: woh 0 se 1 se 3 jaata hai, phir doosre neighbour 2 pe backtrack karta hai. BFS 0 se 0 1 2 3 print karta hai: woh 0 ke dono neighbours khatam karta hai, phir 3 milta hai. Chaar vertices khincho aur order pencil se mark karo. 3 pe visited mark na ho to do paths use do baar mil sakte hain.

## Common mistakes

- Undirected graph mein edge sirf ek disha mein jodna. Har edge dono lists mein honi chahiye.
- Pop karte waqt visited mark karna, jis se wahi vertex queue mein kai baar baith sakta hai.
- BFS use karke gehri branch pehle expect karna. BFS pehle current level khatam karta hai.
- Neighbour lists ko vertex number se index karna jab vertex numbers 0 se n - 1 na hon.

## Summary

- **1. Adjacency list.** Undirected edge dono taraf likha jaata hai.
- **2. DFS.** DFS depth-first hai, tree ke preorder ki tarah.
- **3. BFS.** Queue wahi karti hai jo level order mein ki thi.
- undirected edge dono lists mein likha hai. Neighbours sort hain, taaki chhota number pehle aaye. Walk usi order ko follow karti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Node `0` ki neighbour list kya hai, aur node `3` ki kya hai?

:::answer
**Jawab:** node `0` ke neighbours `1 2` hain. Node `3` ke neighbours `1 2` hain. Edges `0-1`, `0-2`, `1-3`, `2-3`, sort ke baad. `0` seedha `1` aur `2` se juda hai. `3` seedha `1` aur `2` se juda hai. `0` aur `3` ek dusre ki list mein nahi.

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
Bahar wali list ka index node hai. Andar wali list us node ke neighbours hai. Is graph mein `g.get(0)` mein `1` aur `2` hain, `g.get(3)` mein `1` aur `2` hain. Node ka alag object nahi banta. Node ka number hi uski pehchaan hai, `0` se `3` tak.
:::

:::qa
Neighbours ko sort kyun karte hain?
---
Walk neighbour list ke order ko follow karti hai. Sort chhote number ko pehle rakhata hai, isliye DFS pehle chhote unseen neighbour mein jaati hai aur BFS pehle chhote neighbour ko queue mein daalti hai. Is sample ki lines `0 1 3 2` aur `0 1 2 3` usi order se banti hain.
:::

:::qa
DFS ki line 0 1 3 2 kyun hai?
---
Start `0` hai. Uske neighbours `1` phir `2` hain, isliye pehli gali `1` ki hai. `1` se naya neighbour `3` hai, kyunki `0` seen hai. `3` se naya neighbour `2` hai, kyunki `1` seen hai. `2` ke dono neighbours seen hain. Wapas `0` pe `2` bhi seen milta hai.
:::

:::qa
BFS ki line 0 1 2 3 kyun hai?
---
Queue pehle `0` nikalati hai aur uske neighbours `1` aur `2` ko peeche lagati hai. Dono `0` se ek edge door hain, isliye `3` se pehle aate hain. `1` nikalte waqt `3` naya hai, queue mein lagta hai. `2` nikalte waqt `3` seen hai. `3` ant mein nikalta hai. Line `0 1 2 3` hai.
:::

:::qa
seen array ke bina kya bura hota hai?
---
Is graph mein cycle hai: `0` se `1`, `1` se `3`, `3` se `2`, `2` se `0`. DFS bina seen ke usi cycle pe recursive call karti rahegi. Stack badhta rahega. Program visit order print karke khatam nahi hoga. BFS mein bhi `3` do raston se dikhta hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
2. [Clone Graph](https://leetcode.com/problems/clone-graph/) — Medium
3. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
4. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) — Medium
5. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) — Medium
6. [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) — Medium
