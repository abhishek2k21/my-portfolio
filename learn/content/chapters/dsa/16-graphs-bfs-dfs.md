---
title: Graphs BFS/DFS
slug: graphs-bfs-dfs
section: dsa
description: An adjacency list, DFS, and BFS on four nodes.
tags: [graph, dfs, bfs]
---

## Introduction

Tree mein neeche se upar wapas aane wala edge nahi tha. Is chapter ke graph mein cycle hai. Chaar nodes hain, number `0`, `1`, `2`, aur `3`. Undirected edges hain: `0-1`, `0-2`, `1-3`, aur `2-3`. Road dono taraf chalti hai. Aap `0` se `1` ja sakte ho aur `1` se `0` bhi. Square ka shape hai. `0` se `3` seedha edge nahi hai. `3` tak `1` se bhi raasta hai aur `2` se bhi.

```text
0 —— 1
|    |
2 —— 3
```

Is chapter mein teen sawal hain. Adjacency list nodes aur edges ko kaise rakhti hai, aur neighbours ko sort kyun karte hain? DFS ek raaste mein gehra kyun chala jaata hai, aur `seen` cycle ko rokta kaise hai? BFS queue se paas wale nodes pehle kyun likhta hai?

Do poori files hain. Dono same graph banati hain. `DfsDemo` ki line `0 1 3 2` hai. `BfsDemo` ki line `0 1 2 3` hai. Neighbours sort hote hain, taaki walk har baar yahi rahe. Pehle lists kagaz pe likho, phir output milao.

Tree wali recursion aur queue yahan wapas aati hain. Naya hissa cycle hai. Bina `seen` ke DFS usi square pe ghumta rahega. BFS ek node ko do baar line mein laga sakta hai, kyunki `3` ko `1` bhi jaanta hai aur `2` bhi. Graph tree se isliye alag hai. Shape mein loop allowed hai.

## 1. Adjacency list

:::company
name: Ola
hi: Ek system jaise Ola shehar ki sadkon ko jagah aur unke connections ki list mein rakh sakta hai. Yeh public graph idea hai, Ola ka private number nahi.
en: A system like Ola's could store city roads as places and the list of roads that join each place. This is a public graph idea, not a private Ola number.
:::

:::steps
title: City roads as lists
subtitle: Jaise Ola har jagah ki sadkon ki list rakhe
nodes: Place | Roads | Both ways
captions: node number | neighbours | undirected
pill: ok | list
step: 1. Two lists | Ek road dono jagah ki list mein likhi jaati hai | focus: 0
step: 2. Sort | Chhota number pehle aata hai, taaki walk same rahe | focus: 1
step: 3. Both ways | Yeh node Both ways hai. Picture mein iska kaam undirected hai. | focus: 2
:::

### 1.1 Nodes and edges

:::steps
title: Nodes and edges
subtitle: Jaise Nodes and edges ko chhote example se trace karo
nodes: 0 | 3 | 0-1 | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 0 | Node yahan ek object nahi hai. | focus: 0
step: 2. 3 | Node ek number hai, se tak. | focus: 1
step: 3. 0-1 | Edge do numbers ka pair hai. | focus: 2
step: 4. 1 | Undirected edge dono taraf likha jaata hai. | focus: 3
:::

Node yahan ek object nahi hai. Node ek number hai, `0` se `3` tak. Edge do numbers ka pair hai. Undirected edge dono taraf likha jaata hai. `0-1` ka matlab `0` ki list mein `1` hai aur `1` ki list mein `0` hai. Sirf ek taraf likhoge to doosri taraf se wapas nahi dikhega.

Adjacency list ek list ki list hai. Bahar wali list ka index node hai. `g.get(0)` node `0` ke neighbours hain. Pehle char khaali lists banti hain, kyunki char nodes hain. Woh loop bhoologe to `g.get(0)` pe hi program gir jayega, kyunki bahar wali list khaali hogi. Edges baad mein bharti hain.

```text
0: 1, 2
1: 0, 3
2: 0, 3
3: 1, 2
```

Yeh lists edge array `{{0, 1}, {0, 2}, {1, 3}, {2, 3}}` se banti hain. Har pair pe code `e[0]` ki list mein `e[1]` daalta hai aur `e[1]` ki list mein `e[0]`. `0` pehle `1` milta hai, phir `2`. `3` pehle `1` milta hai, phir `2`. Is edge order mein numbers pehle se badhte hue hain. Sort phir bhi agle subsection mein hai, taaki kal edge array ka order badle to walk na badle.

Graph mein parent field nahi hoti. `1` ka neighbour `0` bhi hai aur `3` bhi. Tree mein child sirf neeche hota tha. Yahan link "jude hue" ka hai, upar-neeche ka nahi. Isliye walk ko yaad rakhna padta hai kaun sa node pehle aa chuka hai. Warna `0` se `1`, `1` se `0`, aur phir wapas, yahi ghumta rahega.

### 1.2 Sort the neighbours

Dono files neighbours ko `nbrs.sort(Integer::compareTo)` se sort karti hain. Yeh chhote number ko pehle karta hai. `2, 1` hota to `1, 2` ban jaata. Is sample ki lists sort se badalti nahi, kyunki edge array ne unhe pehle hi badhte order mein bhara. Sort ka kaam stability hai. Aap edge ki line ko `0-2` pehle aur `0-1` baad mein likh do, phir bhi `0` ke neighbours `1` phir `2` rahenge.

Walk isi order ko padhti hai. DFS pehle chhote unseen neighbour mein ghusega. BFS pehle chhote neighbour ko queue mein dalega. Bina sort ke dono answers edge array ke order pe depend karte. Interview ka sample tab hilta hai jab koi pair upar neeche ho jaye. Sort ke baad sample tikta hai.

`Integer::compareTo` method reference hai. Matlab list ke integers ko unke apne compare se sort karo. Aap `Collections.sort` bhi soch sakte ho. Yahan list khud `sort` karti hai. Char chhoti lists hain. Mehnga nahi. Fayda yeh hai ki agli subsection ki trace har machine pe yahi rahe.

> Yaad rakho: undirected edge dono lists mein likha hai. Neighbours sort hain, taaki chhota number pehle aaye. Walk usi order ko follow karti hai.

Index aur value ko mix mat karna. `g.get(2)` ka matlab node `2` ki list hai. Us list ke andar `0` aur `3` hain. `2` khud us list ka index hai, list ki value nahi. Node ki koi alag `value` field is chapter mein nahi. Node ka naam hi uska number hai.

## 2. DFS

:::company
name: Ola
hi: Ek system jaise Ola ek sadak pe gehra chal kar us path ko khatam kar sakta hai, phir agli sadak. Yeh DFS hai, Ola ka private number nahi.
en: A system like Ola's could follow one city road until that path ends, and only then try the next road. That is DFS, not a private Ola number.
:::

:::steps
title: One road, all the way
subtitle: Jaise Ola ek sadak ko ant tak follow kare
nodes: Start | Deep | Seen
captions: place 0 | next road | stop the loop
pill: ok | dfs
step: 1. Go deep | Pehle unseen neighbour ki poori gali | focus: 0
step: 2. Mark seen | Cycle pe wapas call mat karo | focus: 1
step: 3. Seen | Yeh node Seen hai. Picture mein iska kaam stop the loop hai. | focus: 2
:::

### 2.1 Go deep

:::steps
title: Go deep
subtitle: Jaise Go deep ko chhote example se trace karo
nodes: dfs | seen[u] = true | g.get(u) | v
captions: shuru | check | result | edge
pill: ok | trace
step: 1. dfs | DFS depth-first hai, tree ke preorder ki tarah. | focus: 0
step: 2. seen[u] = true | Node pe aao, use likho, phir pehle unseen neighbour ki poori gali khatam karo, phir agla neighbour. | focus: 1
step: 3. g.get(u) | Phir number ko builder mein. | focus: 2
step: 4. v | Phir ke har pe, agar false ho to khud ko pe call karti hai. | focus: 3
:::

DFS depth-first hai, tree ke preorder ki tarah. Node pe aao, use likho, phir pehle unseen neighbour ki poori gali khatam karo, phir agla neighbour. `dfs` method yahi karti hai. `seen[u] = true` pehle. Phir number ko builder mein. Phir `g.get(u)` ke har `v` pe, agar `seen[v]` false ho to `dfs` khud ko `v` pe call karti hai.

Start `0` se hai. `0` ke neighbours `1` phir `2` hain. Pehle `1`. `1` ke neighbours `0` phir `3` hain. `0` pehle se seen hai. `3` naya hai. `3` ke neighbours `1` phir `2` hain. `1` seen hai. `2` naya hai. `2` ke neighbours `0` aur `3` dono seen hain. Wapas lautte hue `0` ka doosra neighbour `2` bhi seen milta hai. Nayi call nahi hoti.

| Call | Print | Agla naya call |
| --- | --- | --- |
| dfs 0 | 0 | dfs 1 |
| dfs 1 | 1 | dfs 3 |
| dfs 3 | 3 | dfs 2 |
| dfs 2 | 2 | koi nahi |

Line `0 1 3 2` hai. `2` ant mein isliye aaya kyunki `0` se seedha `2` pe jaane se pehle `1` ki gali ne `3` ke through `2` ko khaa liya. Depth-first pehli gali ko khatam karti hai. `2` us gali ka ant hai. Level ke hisaab se `2`, `0` ka padosi hai, lekin DFS level nahi dekhti.

Yeh recursion chhoti hai. Char se zyada frames ek saath nahi. Cycle ke bawajood rukna `seen` ki wajah se hai, null ki wajah se nahi. Graph mein "child null hai" wala ant nahi hota. Ant tab hai jab saare neighbours seen hon.

### 2.2 Mark seen

`seen` ek `boolean[4]` hai. Index node hai. Shuru mein sab false hain, kyunki `new boolean[4]` false se bharti hai. Method ke andar pehli kaam `seen[u] = true` hai, print se pehle. Matlab jis node pe call aa gayi, use dubara mat ghusna.

Square socho. `0-1-3-2-0`. Bina seen ke `0` se `1`, `1` se `0`, aur yeh kabhi khatam nahi hota. Stack badhta rahega. `seen` us loop ko kaat deta hai. `1` jab `0` ko neighbour mein dekhta hai, `seen[0]` true hota hai, isliye call nahi hoti.

Mark tab hota hai jab node pe call shuru hoti hai, baad mein nahi. Agar mark ant mein karo, to beech ki cycle phir bhi ghus sakti hai. Is code mein mark entry pe hai. Neighbour loop sirf unseen pe call karta hai. Dono lines ek saath kaam karti hain.

Tree ko aisa array isliye nahi chahiye tha kyunki tree ke walk parent ki taraf edge follow nahi karte the. Woh left aur right pe jaate the, aur return se upar aate the. Is graph mein `0` aur `1` dono ek dusre ki list mein hain. Wapas jaane wala edge asal mein likha hua hai. `seen` us edge ko walk ke liye band karta hai, list se delete nahi karta.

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

## 3. BFS

:::company
name: Ola
hi: Ek system jaise Ola pehle paas ke junctions ko dekh sakta hai, phir door ke junctions ko. Yeh BFS hai, Ola ka private number nahi.
en: A system like Ola's could look at nearby junctions before farther junctions. That is BFS, not a private Ola number.
:::

:::steps
title: Nearby junctions first
subtitle: Jaise Ola paas ki sadak door ki sadak se pehle dekhe
nodes: Start | Near | Far
captions: queue | one road away | two roads away
pill: ok | bfs
step: 1. Queue | Jo pehle aaya, woh pehle nikalta hai | focus: 0
step: 2. Mark on entry | Ek junction ek hi baar line mein aaye | focus: 1
step: 3. Far | Yeh node Far hai. Picture mein iska kaam two roads away hai. | focus: 2
:::

### 3.1 A queue

:::steps
title: A queue
subtitle: Jaise A queue ko chhote example se trace karo
nodes: ArrayDeque | add | addLast | removeFirst
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ArrayDeque | BFS paas se door jaata hai. | focus: 0
step: 2. add | Queue wahi karti hai jo level order mein ki thi. | focus: 1
step: 3. addLast | Jo pehle line mein aaya, woh pehle nikalta hai. | focus: 2
step: 4. removeFirst | Shuru mein queue mein hai, aur pehle se true hai, loop se pehle. | focus: 3
:::

BFS paas se door jaata hai. Queue wahi karti hai jo level order mein ki thi. Jo pehle line mein aaya, woh pehle nikalta hai. `ArrayDeque` hai. `add` aur `addLast` peeche lagate hain. `removeFirst` aage se nikalta hai.

Shuru mein queue mein `0` hai, aur `seen[0]` pehle se true hai, loop se pehle. Yeh mark DFS se thoda alag waqt pe hai. DFS mark call ke andar karta hai. BFS mark queue mein daalte waqt karta hai. Dono ka matlab hai: is node ko discover kar liya, dobara line mein mat lao.

Loop khaali hone tak chalta hai. Aage se `u` niklo, use print karo, phir uske neighbours mein se jo seen nahi unhe seen karke peeche lagao. Neighbour sort hai, isliye `0` pehle `1` ko dalega, phir `2` ko. `3` `0` ki list mein hai hi nahi. `3` tab aayega jab `1` niklega, kyunki `1` ki list mein `3` hai. `2` jab niklega tab `3` pehle se seen hoga.

| Nikla | Print | Queue mein naya |
| --- | --- | --- |
| 0 | 0 | 1, phir 2 |
| 1 | 1 | 3 |
| 2 | 2 | koi nahi |
| 3 | 3 | koi nahi |

`2` ke neighbours `0` aur `3` hain. Dono seen hain. Isliye `2` ke time koi naya number nahi lagta. `3` ke neighbours `1` aur `2` bhi seen hain. Line `0 1 2 3` hai.

### 3.2 Visit near nodes first

:::steps
title: Visit near nodes first
subtitle: Jaise Visit near nodes first ko chhote example se trace karo
nodes: 1 | 2 | 0 | 3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | aur dono se ek edge door hain. | focus: 0
step: 2. 2 | Dono se pehle print hote hain. | focus: 1
step: 3. 0 | do edges door hai, chahe raasta ho ya . | focus: 2
step: 4. 3 | BFS pehle ek-edge wale nodes khatam karti hai, phir do-edge wale. | focus: 3
:::

`1` aur `2` dono `0` se ek edge door hain. Dono `3` se pehle print hote hain. `3` do edges door hai, chahe raasta `0-1-3` ho ya `0-2-3`. BFS pehle ek-edge wale nodes khatam karti hai, phir do-edge wale. DFS ne `3` ko `2` se pehle likha tha, kyunki woh gali mein gehra chali gayi thi. BFS gali mein nahi phans ti. Woh line ko level ki tarah khatam karti hai.

Mark daalte waqt isliye hai taaki `3` ek hi baar queue mein aaye. `1` use daal kar seen kar deta hai. Jab `2` apni list mein `3` dekhta hai, `seen[3]` true hota hai, doosri entry nahi banti. Agar mark nikalte waqt karo aur daalte waqt na karo, to `1` bhi `3` ko daalega aur `2` bhi, kyunki dono ke nikalne se pehle `3` seen nahi hoga. Print mein `3` do baar aa sakta hai. Is file mein mark pehle hai, isliye `3` ek baar hai.

Tree ka level order is queue ka cousin hai. Farak `seen` hai, aur farak yeh hai ki neighbour list left-right fields nahi hai. Left-right ki jagah `for (int v : g.get(u))` hai. Sort ne "left pehle" wala wada number ke order se kar diya hai. Chhota neighbour pehle line mein lagta hai.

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

DFS ki line `0 1 3 2` thi. BFS ki line `0 1 2 3` hai. Graph same hai. Start same hai. Farak sirf walk ka hai. `2` BFS mein `3` se pehle hai kyunki `2` seedha `0` se juda hai. `3` door hai. Dono files ko alag compile karo. Helper class ka naam clash nahi karta, kyunki dono lists local hain.

Agla chapter isi BFS pe distance likhega. Abhi sirf visit order hai. Kitne edges door hai, woh number is output mein nahi. Order se aap andaza laga sakte ho: `1` aur `2` `3` se pehle aaye, isliye woh paas hain. Exact hop agle chapter ka `dist` array hai.

## Complexity

Chaar nodes `0, 1, 2, 3` aur edges `0-1`, `0-2`, `1-3`, `2-3`. Adjacency list har edge ko ek baar (undirected pe do taraf) rakhti hai. Space `O(V + E)` hai. `V` nodes, `E` edges. Matrix `O(V^2)` hoti, chaar nodes pe chhoti, hazar nodes pe mehngi. Is chapter ki list chosen hai.

DFS aur BFS har node ek baar `seen` se, aur har edge ek baar. Time `O(V + E)`. Space `seen` array `O(V)`, plus DFS stack `O(V)` worst, ya BFS queue `O(V)` worst. Neighbours sort karna order stable banata hai. Sort ka extra bill degree pe `log` hai. Cycle pe bina `seen` ke DFS kabhi nahi rukta. Disconnected graph pe ek source se saare nodes nahi milte. Har component ke liye loop chahiye, woh bhi total `O(V + E)` hi rehta hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Adjacency list | `O(1) per edge add` | `O(V + E)` | Matrix `O(V^2)` space. List sparse graph pe sasti hai. |
| DFS | `O(V + E)` | `O(V)` | `seen` cycle rokta hai. Stack height chain jitni ho sakti hai. |
| BFS | `O(V + E)` | `O(V)` | Queue. Pehli visit nearest hop hai, unweighted pe. |
| Sort neighbours | `O(E log d)` | `O(1) extra` | Order fixed rakhne ke liye. Algorithm ki correctness ispe nahi tikti. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Number of Islands](https://leetcode.com/problems/number-of-islands/). Grid DFS/BFS `O(rows * cols)`. Paani aur `seen` dobara mat gino.
2. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/). Har component `O(V + E)`. Matrix input `O(V^2)` padhni padti hai.
3. [Clone Graph](https://leetcode.com/problems/clone-graph/). BFS ya DFS `O(V + E)`. Map purane node se naye node tak. Cycle `seen` se.
4. [Course Schedule](https://leetcode.com/problems/course-schedule/). Cycle detection `O(V + E)`. Indegree wala Kahn bhi yahi bill.
5. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/). Do BFS `O(rows * cols)`. Uphill nahi, heights ke hisaab se.
6. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/). Multi-source BFS `O(rows * cols)`. Koi fresh bache to `-1`.
7. [Word Ladder](https://leetcode.com/problems/word-ladder/). BFS `O(n * L^2)` jahan `L` word length hai. Visited word dobara queue mein mat daalo.
## Summary

- **1. Adjacency list.** Undirected edge dono taraf likha jaata hai.
- **2. DFS.** DFS depth-first hai, tree ke preorder ki tarah.
- **3. BFS.** Queue wahi karti hai jo level order mein ki thi.
- undirected edge dono lists mein likha hai. Neighbours sort hain, taaki chhota number pehle aaye. Walk usi order ko follow karti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Node `0` ki neighbour list kya hai, aur node `3` ki kya hai?

:::answer
`0`, `3` se shuru karo. Undirected edge dono taraf likha jaata hai. `0-1` ka matlab `0` ki list mein `1` hai aur `1` ki list mein `0` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. Edge `0-1` dono lists mein kyun likha jaata hai?

:::answer
`0-1` se shuru karo. Undirected edge dono taraf likha jaata hai. `0-1` ka matlab `0` ki list mein `1` hai aur `1` ki list mein `0` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Sort hataoge to is particular edge array pe lists badlengi ya nahi? Sort phir bhi kyun hai?

:::answer
Sawal ke sample se shuru karo. Dono files neighbours ko `nbrs.sort(Integer::compareTo)` se sort karti hain. Is sample ki lists sort se badalti nahi, kyunki edge array ne unhe pehle hi badhte order mein bhara. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. DFS `0 1 3 2` kyun hai? `2` ant mein kyun aata hai?

:::answer
`0 1 3 2`, `2` se shuru karo. Adjacency list nodes aur edges ko kaise rakhti hai, aur neighbours ko sort kyun karte hain? DFS ek raaste mein gehra kyun chala jaata hai, aur `seen` cycle ko rokta kaise hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. BFS mein `3` `2` ke baad kyun aata hai?

:::answer
`3`, `2` se shuru karo. Adjacency list nodes aur edges ko kaise rakhti hai, aur neighbours ko sort kyun karte hain? DFS ek raaste mein gehra kyun chala jaata hai, aur `seen` cycle ko rokta kaise hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `seen` ke bina DFS is square pe kya karta rahega?

:::answer
`seen` se shuru karo. Tree wali recursion aur queue yahan wapas aati hain. Bina `seen` ke DFS usi square pe ghumta rahega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. `3` ko queue mein daalte waqt mark na karo to woh do baar kyun aa sakta hai?

:::answer
`3` se shuru karo. Mark daalte waqt isliye hai taaki `3` ek hi baar queue mein aaye. Jab `2` apni list mein `3` dekhta hai, `seen[3]` true hota hai, doosri entry nahi banti. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

Kagaz pe wahi char lists likho, sort ke baad. Phir DFS aur BFS dono ko start node `3` se trace karo, `0` se nahi. Neighbours ka order wahi rakho: chhota pehle. `seen` ko har naye node pe wahi jagah mark karo jahan file karti hai. DFS mein mark call ki shuruaat pe. BFS mein mark queue mein daalte waqt, aur start ko daalne se pehle.

DFS `3` se pehle `3` likhega, phir chhota neighbour `1`, phir `1` se naya `0`, phir `0` se naya `2`. Line `3 1 0 2` honi chahiye. `3` ka doosra neighbour `2` us waqt tak seen ho chuka hoga. BFS `3` se `1` aur `2` ko pehle line mein rakhega, phir `1` se `0` aayega, `2` se koi naya nahi aayega. Line `3 1 2 0` honi chahiye. Kagaz ke baad file mein start `0` ki jagah `3` likh kar chalao aur milao. Wapas `0` kar dena jab sample phir se dekhna ho. Dono walks ka farak start badalne pe bhi wahi hai: DFS pehli gali khatam karti hai, BFS paas wale nodes pehle likhti hai.

## Q&A

:::qa
Adjacency list kya rakhti hai?
---
Bahar wali list ka index node hai. Andar wali list us node ke neighbours hai. Is graph mein `g.get(0)` mein `1` aur `2` hain, `g.get(3)` mein `1` aur `2` hain. Node ka alag object nahi banta. Node ka number hi uski pehchaan hai, `0` se `3` tak.

Pehle char khaali lists `add` hoti hain, phir edges bharti hain. Khaali lists ke bina `get` gir jayega. Edge undirected hai, isliye har pair dono index pe likha jaata hai. `0-1` sirf `0` ki list mein ho to `1` se `0` dikhega hi nahi.
:::

:::qa
Neighbours ko sort kyun karte hain?
---
Walk neighbour list ke order ko follow karti hai. Sort chhote number ko pehle rakhata hai, isliye DFS pehle chhote unseen neighbour mein jaati hai aur BFS pehle chhote neighbour ko queue mein daalti hai. Is sample ki lines `0 1 3 2` aur `0 1 2 3` usi order se banti hain.

Is edge array se lists pehle hi sorted hain. Sort hataoge to aaj ka output nahi badlega. Kal agar `0-2` pair `0-1` se pehle likha ho, to bina sort ke `0` ki list `2, 1` ho sakti hai aur walk badal sakti hai. Sort wahi badlaav rokta hai. Sample stable rehta hai.
:::

:::qa
DFS ki line 0 1 3 2 kyun hai?
---
Start `0` hai. Uske neighbours `1` phir `2` hain, isliye pehli gali `1` ki hai. `1` se naya neighbour `3` hai, kyunki `0` seen hai. `3` se naya neighbour `2` hai, kyunki `1` seen hai. `2` ke dono neighbours seen hain. Wapas `0` pe `2` bhi seen milta hai. Print usi order mein hai jis order mein call shuru hui: `0`, `1`, `3`, `2`.

`2` seedha `0` ka neighbour hote hue bhi ant mein hai. DFS level nahi dekhti. Woh pehli gali ko ant tak le jaati hai, aur `2` us gali ke ant mein `3` se milta hai. Doosri gali shuru hone se pehle kaam khatam ho chuka hota hai.
:::

:::qa
BFS ki line 0 1 2 3 kyun hai?
---
Queue pehle `0` nikalati hai aur uske neighbours `1` aur `2` ko peeche lagati hai. Dono `0` se ek edge door hain, isliye `3` se pehle aate hain. `1` nikalte waqt `3` naya hai, queue mein lagta hai. `2` nikalte waqt `3` seen hai. `3` ant mein nikalta hai. Line `0 1 2 3` hai.

Yahi graph DFS mein `0 1 3 2` tha. Data same hai. Sawal alag hai. BFS paas wale nodes ko pehle likhta hai. `2` paas hai, `3` door hai. Queue wahi doori sambhalti hai, kyunki pehle aayi entry pehle nikalti hai aur naye neighbours hamesha peeche lagte hain.
:::

:::qa
seen array ke bina kya bura hota hai?
---
Is graph mein cycle hai: `0` se `1`, `1` se `3`, `3` se `2`, `2` se `0`. DFS bina seen ke usi cycle pe recursive call karti rahegi. Stack badhta rahega. Program visit order print karke khatam nahi hoga.

BFS mein bhi `3` do raston se dikhta hai. Bina mark ke `1` bhi use queue mein dalega aur `2` bhi. `3` do baar print ho sakta hai. `seen` ya uska cousin, jaise agle chapter ka distance `-1`, discovery ko ek baar ka banata hai. Tree mein yeh array isliye nahi tha kyunki wapas jaane wala edge likha hi nahi tha.
:::

:::qa
DFS aur BFS dono seen ko same waqt pe mark kyun nahi karte?
---
DFS tab mark karta hai jab node pe call shuru hoti hai. Call hi uski "line mein aa gaya" hai. Andar `seen[u] = true` pehli line hai, phir print, phir neighbours. Koi alag queue nahi.

BFS tab mark karta hai jab node queue mein jaata hai, nikalne ka wait karte hue. Start ko loop se pehle mark kiya gaya hai. Neighbour ko `addLast` se pehle mark kiya jaata hai. Agar nikalne tak intezaar karo, to do parents use do baar daal sakte hain. Maqsad dono mein same hai: ek node ek baar discover ho. Jagah code ke structure ke hisaab se alag hai.
:::
