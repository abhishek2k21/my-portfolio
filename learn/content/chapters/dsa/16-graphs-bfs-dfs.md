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
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: shehar ki sadkon ko jagah aur unke connections ki list mein rakhta hai.
en: Swiggy stores city roads as places and the list of roads that join each place. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: City roads as lists
subtitle: Jaise Swiggy har jagah ki sadkon ki list rakhe
nodes: Place | Roads | Both ways
captions: node number | neighbours | undirected
pill: ok | list
step: 1. Two lists | Ek road dono jagah ki list mein likhi jaati hai | focus: 0
step: 2. Sort | Chhota number pehle aata hai, taaki walk same rahe | focus: 1
step: 3. Both ways | "City roads as lists" mein Both ways aakhri stop hai, Roads ke baad. Neeche likha "undirected" batata hai ki is stop pe kya dekhna hai: Both ways ka matlab yahan undirected hai. | focus: 2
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
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek sadak pe gehra chal kar us path ko khatam karta hai, phir agli sadak.
en: Netflix follows one city road until that path ends, and only then try the next road. That is DFS, not a private Netflix number. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: One road, all the way
subtitle: Jaise Netflix ek sadak ko ant tak follow kare
nodes: Start | Deep | Seen
captions: place 0 | next road | stop the loop
pill: ok | dfs
step: 1. Go deep | Pehle unseen neighbour ki poori gali | focus: 0
step: 2. Mark seen | Cycle pe wapas call mat karo | focus: 1
step: 3. Seen | "One road, all the way" mein Seen aakhri stop hai, Deep ke baad. Neeche likha "stop the loop" batata hai ki is stop pe kya dekhna hai: Seen ka matlab yahan stop the loop hai. | focus: 2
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
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: hle paas ke junctions ko dekhta hai, phir door ke junctions ko.
en: IRCTC looks at nearby junctions before farther junctions. That is BFS, not a private IRCTC number. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Nearby junctions first
subtitle: Jaise IRCTC paas ki sadak door ki sadak se pehle dekhe
nodes: Start | Near | Far
captions: queue | one road away | two roads away
pill: ok | bfs
step: 1. Queue | Jo pehle aaya, woh pehle nikalta hai | focus: 0
step: 2. Mark on entry | Ek junction ek hi baar line mein aaye | focus: 1
step: 3. Far | "Nearby junctions first" mein Far aakhri stop hai, Near ke baad. Neeche likha "two roads away" batata hai ki is stop pe kya dekhna hai: Far ka matlab yahan two roads away hai. | focus: 2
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
step: 3. 0 | 3 do edges door hai, chahe raasta 0-1-3 ho ya 0-2-3. | focus: 2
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

:::answer
**Jawab:** `2` islands.

```
1 1 0
0 1 0
0 0 1
```

`(0,0)`, `(0,1)`, `(1,1)` ek island, chaar taraf se jude. `(2,2)` doosra, paani se alag. `0` paani hai, dobara nahi ginte. `seen` usi `1` ko doosri baar island nahi banne deta. Grid `O(rows * cols)`.

```java Dsa16I1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I1 {
    public static void main(String[] args) {
        // a new island starts on an unseen land cell, then flood its neighbours
        int[][] g = {{1, 1, 0}, {0, 1, 0}, {0, 0, 1}};
        int rows = g.length;
        int cols = g[0].length;
        boolean[][] seen = new boolean[rows][cols];
        int islands = 0;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (g[r][c] == 0 || seen[r][c]) continue;
                islands++;
                Deque<int[]> q = new ArrayDeque<>();
                q.add(new int[]{r, c});
                seen[r][c] = true;
                while (!q.isEmpty()) {
                    int[] cur = q.removeFirst();
                    for (int d = 0; d < 4; d++) {
                        int nr = cur[0] + dr[d];
                        int nc = cur[1] + dc[d];
                        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
                        if (seen[nr][nc] || g[nr][nc] == 0) continue;
                        seen[nr][nc] = true;
                        q.add(new int[]{nr, nc});
                    }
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

**Time and space:** Grid walk `O(rows * cols)` time aur `seen` `O(rows * cols)` space hai.

**Edges:** Khali grid `0`. Sirf paani `0`. Ek `1` ek island. Poora `1` ek island. `seen` ke bina wahi cell baar baar gina ja sakta hai.
:::

2. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/). Har component `O(V + E)`. Matrix input `O(V^2)` padhni padti hai.

:::answer
**Jawab:** `2` provinces.

Matrix `[[1,1,0],[1,1,0],[0,0,1]]`. `0` aur `1` ek component. `2` akela. Har unseen city ek naya province. Matrix padhna `O(V^2)` hai, chahe edges kam hon. Walk khud `O(V + E)`.

```java Dsa16I2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I2 {
    public static void main(String[] args) {
        // each unseen city starts one province
        int[][] m = {{1, 1, 0}, {1, 1, 0}, {0, 0, 1}};
        int n = m.length;
        boolean[] seen = new boolean[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (seen[i]) continue;
            count++;
            Deque<Integer> q = new ArrayDeque<>();
            q.add(i);
            seen[i] = true;
            while (!q.isEmpty()) {
                int u = q.removeFirst();
                for (int v = 0; v < n; v++) {
                    if (m[u][v] == 1 && !seen[v]) {
                        seen[v] = true;
                        q.add(v);
                    }
                }
            }
        }
        System.out.println(count);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Matrix read `O(V^2)` time hai. `seen` `O(V)` space hai. List graph pe walk `O(V + E)` hota.

**Edges:** Ek city `1`. Sab disconnected `V`. Khali `0`. Self `1` diagonal province ko do baar nahi gin-ti, `seen` rokta hai.
:::

3. [Clone Graph](https://leetcode.com/problems/clone-graph/). BFS ya DFS `O(V + E)`. Map purane node se naye node tak. Cycle `seen` se.

:::answer
**Jawab:** clone ki value `1` hai, neighbour `2`, aur wahi object nahi.

`1` aur `2` ek dusre ke neighbour hain, cycle. Map pehle `1` ka naya node banata hai, phir `2` ka. `2` wapas `1` dekhe to map purana clone deta hai, naya `1` nahi banta. DFS `O(V + E)`. Bina map ke cycle kabhi nahi rukti.

```java Dsa16I3.java run
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
public class Dsa16I3 {
    static class GNode {
        int val;
        List<GNode> neighbors = new ArrayList<>();
        GNode(int val) { this.val = val; }
    }
    static Map<GNode, GNode> seen = new HashMap<>();
    static GNode clone(GNode n) {
        if (n == null) return null;
        if (seen.containsKey(n)) return seen.get(n);
        GNode copy = new GNode(n.val);
        seen.put(n, copy);
        for (GNode nb : n.neighbors) copy.neighbors.add(clone(nb));
        return copy;
    }
    public static void main(String[] args) {
        // the map stops the cycle 1 <-> 2 from building a second copy
        GNode a = new GNode(1);
        GNode b = new GNode(2);
        a.neighbors.add(b);
        b.neighbors.add(a);
        GNode copy = clone(a);
        System.out.println(copy.val);
        System.out.println(copy.neighbors.get(0).val);
        System.out.println(copy == a);
    }
}
```

**Expected output**

```output
1
2
false
```

**Time and space:** DFS `O(V + E)` time hai aur map `O(V)` space hai.

**Edges:** `null` graph `null`. Ek node bina neighbour ke clone akela hai. Cycle bina map ke stack bhar deti hai. Do nodes ek edge pe clone ka neighbour naya object hai.
:::

4. [Course Schedule](https://leetcode.com/problems/course-schedule/). Cycle detection `O(V + E)`. Indegree wala Kahn bhi yahi bill.

:::answer
**Jawab:** `0 → 1` `true` hai. `0 → 1` aur `1 → 0` `false` hai.

Do courses. `[1,0]` ka matlab `0` pehle, edge `0` se `1`, indegree `1` ek hai. Queue `0` se shuru, phir `1`, taken `2`, `true`. Cycle pe dono indegree `1`, queue khali, taken `0`, `false`. Kahn `O(V + E)`.

```java Dsa16I4.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class Dsa16I4 {
    static boolean can(int n, int[][] pre) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : pre) {
            g.get(e[1]).add(e[0]);
            indeg[e[0]]++;
        }
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int taken = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            taken++;
            for (int v : g.get(u)) {
                indeg[v]--;
                if (indeg[v] == 0) q.add(v);
            }
        }
        return taken == n;
    }
    public static void main(String[] args) {
        // a cycle leaves both indegrees above zero, so the queue never starts
        System.out.println(can(2, new int[][]{{1, 0}}));
        System.out.println(can(2, new int[][]{{1, 0}, {0, 1}}));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Kahn `O(V + E)` time aur `O(V + E)` space hai.

**Edges:** Zero courses `true`. Koi prerequisite nahi to sab indegree `0`, `true`. Self loop `[0,0]` `false`. Ek course `true`.
:::

5. [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/). Do BFS `O(rows * cols)`. Uphill nahi, heights ke hisaab se.

:::answer
**Jawab:** cells `0,4` `1,3` `1,4` `2,2` `3,0` `3,1` `4,0`.

Paani neeche ya barabar height pe behta hai, uphill nahi. Search ocean se shuru karke us cell pe jaati hai jo current se unchi ya barabar ho, kyunki wahan se paani neeche ocean ki taraf aa sakta hai. Pacific upar aur left. Atlantic neeche aur right. Dono `seen` ka intersection yahi cells hai. Do BFS `O(rows * cols)`.

```java Dsa16I5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I5 {
    static void flood(int[][] h, boolean[][] seen, Deque<int[]> q) {
        int rows = h.length;
        int cols = h[0].length;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        while (!q.isEmpty()) {
            int[] cur = q.removeFirst();
            for (int d = 0; d < 4; d++) {
                int r = cur[0] + dr[d];
                int c = cur[1] + dc[d];
                if (r < 0 || c < 0 || r >= rows || c >= cols || seen[r][c]) continue;
                if (h[r][c] < h[cur[0]][cur[1]]) continue;
                seen[r][c] = true;
                q.add(new int[]{r, c});
            }
        }
    }
    public static void main(String[] args) {
        // water flows to an equal or lower cell, so the search steps to an equal or higher neighbour
        int[][] h = {
            {1, 2, 2, 3, 5},
            {3, 2, 3, 4, 4},
            {2, 4, 5, 3, 1},
            {6, 7, 1, 4, 5},
            {5, 1, 1, 2, 4}
        };
        int rows = h.length;
        int cols = h[0].length;
        boolean[][] pac = new boolean[rows][cols];
        boolean[][] atl = new boolean[rows][cols];
        Deque<int[]> q = new ArrayDeque<>();
        for (int c = 0; c < cols; c++) { pac[0][c] = true; q.add(new int[]{0, c}); }
        for (int r = 1; r < rows; r++) { pac[r][0] = true; q.add(new int[]{r, 0}); }
        flood(h, pac, q);
        q.clear();
        for (int c = 0; c < cols; c++) { atl[rows - 1][c] = true; q.add(new int[]{rows - 1, c}); }
        for (int r = 0; r < rows - 1; r++) { atl[r][cols - 1] = true; q.add(new int[]{r, cols - 1}); }
        flood(h, atl, q);
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (pac[r][c] && atl[r][c]) System.out.println(r + "," + c);
            }
        }
    }
}
```

**Expected output**

```output
0,4
1,3
1,4
2,2
3,0
3,1
4,0
```

**Time and space:** Do BFS `O(rows * cols)` time aur `O(rows * cols)` space hain.

**Edges:** Ek cell dono oceans ko chhoo-ta hai, `true`. Khali grid koi cell nahi. Uphill step paani ko nahi le jaata, isliye search ulti direction mein unchi cell pe jaati hai.
:::

6. [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/). Multi-source BFS `O(rows * cols)`. Koi fresh bache to `-1`.

:::answer
**Jawab:** `4` minute.

```
2 1 1
1 1 0
0 1 1
```

Shuru ka rotten `(0,0)`. Minute `1`: `(0,1)` aur `(1,0)`. Minute `2`: `(0,2)` aur `(1,1)`. Minute `3`: `(2,1)`. Minute `4`: `(2,2)`. Fresh `0`. Multi-source BFS `O(rows * cols)`. Koi fresh bache to `-1`.

```java Dsa16I6.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa16I6 {
    public static void main(String[] args) {
        // every rotten orange is a source at minute 0
        int[][] g = {{2, 1, 1}, {1, 1, 0}, {0, 1, 1}};
        int rows = g.length;
        int cols = g[0].length;
        Deque<int[]> q = new ArrayDeque<>();
        int fresh = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (g[r][c] == 2) q.add(new int[]{r, c});
                if (g[r][c] == 1) fresh++;
            }
        }
        int minutes = 0;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        while (!q.isEmpty() && fresh > 0) {
            int size = q.size();
            minutes++;
            for (int s = 0; s < size; s++) {
                int[] cur = q.removeFirst();
                for (int d = 0; d < 4; d++) {
                    int r = cur[0] + dr[d];
                    int c = cur[1] + dc[d];
                    if (r < 0 || c < 0 || r >= rows || c >= cols || g[r][c] != 1) continue;
                    g[r][c] = 2;
                    fresh--;
                    q.add(new int[]{r, c});
                }
            }
        }
        System.out.println(fresh == 0 ? minutes : -1);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Multi-source BFS `O(rows * cols)` time aur queue `O(rows * cols)` space hai.

**Edges:** Koi fresh nahi to `0`. Ek fresh jo rotten se juda nahi, `-1`. Sirf `0` cells `0`. Do rotten sources ek saath phailte hain.
:::

7. [Word Ladder](https://leetcode.com/problems/word-ladder/). BFS `O(n * L^2)` jahan `L` word length hai. Visited word dobara queue mein mat daalo.

:::answer
**Jawab:** lambai `5`.

`hit → hot → dot → dog → cog`. Begin `hit`, end `cog`, list `hot, dot, dog, lot, log, cog`. BFS ek letter badalta hai. Pehli baar `cog` level `5` pe milta hai, begin count ke saath. Visited word dobara queue mein nahi jaata, warna `hot` aur `dot` ghumte rehte. `O(n * L^2)`.

```java Dsa16I7.java run
import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;
import java.util.HashSet;
import java.util.Set;
public class Dsa16I7 {
    public static void main(String[] args) {
        // BFS changes one letter, and a seen word never returns to the queue
        String begin = "hit";
        String end = "cog";
        Set<String> dict = new HashSet<>(Arrays.asList("hot", "dot", "dog", "lot", "log", "cog"));
        Deque<String> q = new ArrayDeque<>();
        q.add(begin);
        Set<String> seen = new HashSet<>();
        seen.add(begin);
        int steps = 1;
        int answer = 0;
        while (!q.isEmpty() && answer == 0) {
            int size = q.size();
            for (int s = 0; s < size; s++) {
                String cur = q.removeFirst();
                if (cur.equals(end)) answer = steps;
                char[] cs = cur.toCharArray();
                for (int i = 0; i < cs.length && answer == 0; i++) {
                    char old = cs[i];
                    for (char c = 'a'; c <= 'z'; c++) {
                        cs[i] = c;
                        String next = new String(cs);
                        if (dict.contains(next) && seen.add(next)) q.addLast(next);
                    }
                    cs[i] = old;
                }
            }
            steps++;
        }
        System.out.println(answer);
    }
}
```

**Expected output**

```output
5
```

**Time and space:** BFS `O(n * L^2)` time hai. Queue aur seen `O(n * L)` space ho sakte hain.

**Edges:** Begin hi end ho to `1`. End list mein na ho to `0`. Ek letter ka farq seedha `2`. Visited word wapas daaloge to queue lambi hoti hai aur jawab badal sakta hai.
:::
## Summary

- **1. Adjacency list.** Undirected edge dono taraf likha jaata hai.
- **2. DFS.** DFS depth-first hai, tree ke preorder ki tarah.
- **3. BFS.** Queue wahi karti hai jo level order mein ki thi.
- undirected edge dono lists mein likha hai. Neighbours sort hain, taaki chhota number pehle aaye. Walk usi order ko follow karti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Node `0` ki neighbour list kya hai, aur node `3` ki kya hai?

:::answer
**Jawab:** node `0` ke neighbours `1 2` hain. Node `3` ke neighbours `1 2` hain.

Edges `0-1`, `0-2`, `1-3`, `2-3`, sort ke baad. `0` seedha `1` aur `2` se juda hai. `3` seedha `1` aur `2` se juda hai. `0` aur `3` ek dusre ki list mein nahi.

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

**Time and space:** Edge add `O(E)` time hai, list `O(V + E)` space.

**Edges:** Akela node ki list khali. Ek edge do lists mein do numbers. Khali graph pe `get` se pehle lists banao, warna crash.
:::

2. Edge `0-1` dono lists mein kyun likha jaata hai?

:::answer
**Jawab:** undirected edge dono taraf chalti hai. `0` ki list mein `1` hai aur `1` ki list mein `0` hai.

Sirf `0` ki list mein likhoge to `1` se `0` dikhega hi nahi. Walk `1` se shuru ho to `0` tak rasta toot jaata hai.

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

**Time and space:** Do adds `O(1)` time aur `O(1)` extra space hain.

**Edges:** Directed edge sirf ek list mein hoti. Self loop ek node ki apni list mein ek baar. Khali lists pe `contains` `false`.
:::

3. Sort hataoge to is particular edge array pe lists badlengi ya nahi? Sort phir bhi kyun hai?

:::answer
**Jawab:** is edge array pe lists nahi badalti. `0` pehle se `1` phir `2` hai. Sort isliye hai taaki doosra add order bhi `1 2` rakhe.

`{{2,0},{0,1}}` bina sort `0` ki list `2 1` bana deta hai. Sort use `1 2` kar deta. Is sample ka order pehle se sorted hai, isliye sort line nahi badalta. Walk ka order phir bhi fixed rehta hai.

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

**Time and space:** Sort degree `d` pe `O(d log d)` time hai. Lists `O(V + E)` space.

**Edges:** Ek neighbour pe sort kuch nahi badalta. Khali list sort safe hai. Bina sort ke DFS ki pehli gali add order pe depend karti hai.
:::

4. DFS `0 1 3 2` kyun hai? `2` ant mein kyun aata hai?

:::answer
**Jawab:** DFS `0 1 3 2` hai. `2` ant mein aata hai kyunki pehli gali `0 → 1 → 3` use `3` ke neighbour ki tarah pahunchati hai.

`0` ka chhota neighbour `1` hai. `1` se naya neighbour `3` hai. `3` ke neighbours `1` aur `2` hain. `1` seen hai, `2` nahi, isliye `2` yahin likha jaata hai. Wapas `0` pe doosra neighbour `2` pehle se seen hai, skip. Seedha edge `0-2` print ko pehle nahi laata.

```java Dsa16Q4.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q4 {
    static void dfs(List<List<Integer>> g, int u, boolean[] seen, StringBuilder sb) {
        seen[u] = true;
        if (sb.length() > 0) sb.append(' ');
        sb.append(u);
        for (int v : g.get(u)) if (!seen[v]) dfs(g, v, seen, sb);
    }
    public static void main(String[] args) {
        // the first branch is 0-1-3, and 2 is reached from 3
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

**Time and space:** DFS `O(V + E)` time hai aur `seen` `O(V)` space hai.

**Edges:** Ek node sirf `0`. Khali neighbour list pe walk rukti hai. Bina `seen` ke `1` wapas `0` pe jaata hai aur stack bharti rehti hai. Start `3` ho to line badal jaati hai.
:::

5. BFS mein `3` `2` ke baad kyun aata hai?

:::answer
**Jawab:** line `0 1 2 3` hai. `3` `2` ke baad aata hai kyunki `2` seedha `0` se queue mein pehle lagta hai.

`0` pehle `1` daalta hai, phir `2`. `3` `0` ka neighbour nahi. `3` tab lagta hai jab `1` nikalta hai, aur us waqt `2` pehle se line mein hai. BFS ek edge door wale nodes pehle khatam karti hai.

```java Dsa16Q5.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class Dsa16Q5 {
    public static void main(String[] args) {
        // 2 is queued from 0 before 3 is queued from 1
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

**Time and space:** BFS `O(V + E)` time hai aur queue `O(V)` space hai.

**Edges:** Ek node `0`. `3` start ho to `1` aur `2` pehle aate hain, `0` baad mein. Bina `seen` ke `3` do baar queue mein aa sakta hai.
:::

6. `seen` ke bina DFS is square pe kya karta rahega?

:::answer
**Jawab:** walk rukti nahi. Pehle paanch visits `0 1 0 1 0` hain, edge `0-1` pe wapas.

`0` ka pehla neighbour `1`. `1` ka pehla neighbour `0`. Bina `seen` ke recursion `0` pe laut-ti hai, phir `1` pe, aur stack badhti rehti hai. Square `0-1-3-2` tak pahunchne se pehle hi pehli edge pe atak jaati hai. Cap hataoge to program stack overflow pe girta hai.

```java Dsa16Q6.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa16Q6 {
    static void walk(List<List<Integer>> g, int u, StringBuilder sb, int[] left) {
        if (left[0] == 0) return;
        left[0]--;
        if (sb.length() > 0) sb.append(' ');
        sb.append(u);
        if (!g.get(u).isEmpty()) walk(g, g.get(u).get(0), sb, left);
    }
    public static void main(String[] args) {
        // no seen array, so the first neighbour of 1 is 0 again
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        for (List<Integer> nbrs : g) nbrs.sort(Integer::compareTo);
        StringBuilder sb = new StringBuilder();
        walk(g, 0, sb, new int[]{5});
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 0 1 0
```

**Time and space:** Bina cap ke time rukta nahi, stack `O(n)` nahi, unbounded. Cap `5` pe `O(1)` time hai.

**Edges:** Ek node bina edge ke ek visit pe rukta hai, neighbour list khali. Do nodes ek edge pe yahi bounce. `seen` lagaoge to line `0 1 3 2` ban jaati hai.
:::

7. `3` ko queue mein daalte waqt mark na karo to woh do baar kyun aa sakta hai?

:::answer
**Jawab:** print `0 1 2 3 3`. `1` aur `2` dono `3` ko daalte hain, kyunki `3` tab tak seen nahi.

Mark nikalte waqt hota hai, daalte waqt nahi. `1` `3` ko daalta hai. `2` apni list mein `3` dekhta hai, `seen[3]` abhi false hai, doosri entry. Dono baar print hota hai. Daalte waqt mark karo to `2` doosri entry nahi banata.

```java Dsa16Q7.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
public class Dsa16Q7 {
    public static void main(String[] args) {
        // mark on dequeue, so 1 and 2 both enqueue 3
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
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(u);
            seen[u] = true;
            for (int v : g.get(u)) if (!seen[v]) q.addLast(v);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0 1 2 3 3
```

**Time and space:** Is buggy walk mein `3` do baar queue mein hai. Sahi mark `O(V + E)` time aur `O(V)` space hai.

**Edges:** Ek node do baar nahi aata. `3` ka koi doosra parent na ho to ek hi print. Daalte waqt `seen[3] = true` karo to line `0 1 2 3` reh jaati hai. Cycle is bug ko aur lambi queue de sakti hai.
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
