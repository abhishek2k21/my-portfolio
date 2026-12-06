---
title: Shortest Path
slug: shortest-path
section: dsa
description: BFS distance on an unweighted graph, and Dijkstra on a tiny weighted graph.
tags: [shortest-path, bfs, dijkstra]
---

## Introduction

Pichhle chapter ne wahi chaar nodes ghum kar order likha tha. Is chapter ka sawal order nahi hai. Sawal yeh hai: `0` se kisi node tak kitna door hai? Pehli file mein har edge ek hop hai. Weight nahi hai. Graph undirected hai, edges wahi hain: `0-1`, `0-2`, `1-3`, `2-3`. `0` se `3` do hop door hai. `0` se `1` ek hop door hai.

Doosri file mein edges directed hain aur unka weight alag hai. `0` se `1` ka weight `1` hai. `1` se `3` ka weight `1` hai. `0` se `2` ka weight `4` hai. `2` se `3` ka weight `1` hai. Wapas aane wala edge nahi hai. Dijkstra in weights ka sabse sasta raasta nikalta hai. `3` tak ka cost `2` hai, raasta `0-1-3`. `2` tak ka cost `4` hai, seedha edge.

Is chapter mein teen sawal hain. Unweighted graph pe BFS distance kyun likhta hai, aur pehli visit shortest kyun hoti hai? Weight aane pe Dijkstra edge ko relax kaise karta hai? Negative weight is code mein kyun nahi chalana, aur hop count alag weights pe kyun jhoot bolta hai?

Do poori files hain. `BfsDistance` do numbers print karta hai: `dist[3]` phir `dist[1]`. `DijkstraDemo` do numbers print karta hai: `dist[3]` phir `dist[2]`. Pehle raaste kagaz pe likho, phir output milao. Heap wala chapter yahan kaam aata hai, kyunki Dijkstra ki priority queue sabse chhota distance pehle nikalati hai.

## 1. Unweighted hops

:::company
name: IRCTC
hi: IRCTC Maps har road segment ko ek hop maan kar doori likhta hai jab har segment ka cost same ho. Ola routing bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC counts each road segment as one hop when every segment has the same cost. Ola routing uses the same public idea. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Count the road segments
subtitle: Jaise IRCTC Maps same cost pe hops gine
nodes: Start | One hop | Two hops
captions: distance 0 | a neighbour | node 3
pill: ok | hops
step: 1. First visit | Pehli baar dikhe to distance likh do | focus: 0
step: 2. Plus one | Parent ke hops mein ek segment jodo | focus: 1
step: 3. Two hops | "Count the road segments" mein Two hops aakhri stop hai, One hop ke baad. Neeche likha "node 3" batata hai ki is stop pe kya dekhna hai: Two hops ka matlab yahan node 3 hai. | focus: 2
:::

### 1.1 BFS distance

:::steps
title: BFS distance
subtitle: Jaise BFS distance ko chhote example se trace karo
nodes: 1 | 0 | dist[0] = 0 | dist[1] = 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Jab har edge ka cost ho, doori hop count hai. | focus: 0
step: 2. 0 | Kitni edges paar karni padi. | focus: 1
step: 3. dist[0] = 0 | 0 se 0 tak zero edges hain, isliye dist[0] = 0. | focus: 2
step: 4. dist[1] = 1 | Dono do edges ke hain, isliye dist[3] = 2. | focus: 3
:::

Jab har edge ka cost `1` ho, doori hop count hai. Kitni edges paar karni padi. `0` se `0` tak zero edges hain, isliye `dist[0] = 0`. `0` se `1` ek edge hai, `dist[1] = 1`. `0` se `2` bhi ek edge hai, `dist[2] = 1`. `0` se `3` seedha edge nahi. Do raaste hain: `0-1-3` aur `0-2-3`. Dono do edges ke hain, isliye `dist[3] = 2`.

`BfsDistance` wahi adjacency list banata hai, dono taraf, jaise pichhli file. Is file mein `sort` ki line nahi hai. Edge array ke order se lists yahi banti hain: `0` ke paas `1` phir `2`, `1` ke paas `0` phir `3`, `2` ke paas `0` phir `3`, `3` ke paas `1` phir `2`. Distance is order se nahi badalta, kyunki dono raaste `3` tak same hop ke hain. Visit order hil sakta hai. Hop count nahi hilta.

`dist` shuru mein `-1` hai, `Arrays.fill` se. `-1` ka matlab abhi koi raasta nahi. `0` ko `0` karke queue mein daalte hain. Loop BFS hai. Node `u` niklo. Har neighbour `v` ko dekho. Agar `dist[v]` abhi `-1` hai, to `dist[v] = dist[u] + 1`, aur `v` ko peeche lagao. Yeh `+ 1` hi hop hai. Parent se ek edge aage.

Trace chhota hai. Queue mein pehle `0` hai, distance `0`. `0` se `1` aur `2` dono `-1` hain, dono ka distance `1` ho jaata hai. Phir `1` nikalta hai. `0` ka distance pehle se `0` hai, chhodo. `3` abhi `-1` hai, uska distance `1 + 1 = 2` ho jaata hai. Phir `2` nikalta hai. `3` ka distance `-1` nahi raha, isliye doosra raasta `0-2-3` use dobara nahi likhta. Phir `3` nikalta hai, uske neighbours pehle se likhe hain. Print `dist[3]` hai `2`, phir `dist[1]` hai `1`.

### 1.2 First visit is the shortest

BFS nodes ko doori ke order mein nikalati hai. Pehle distance `0`, phir jo distance `1` pe discover hue, phir jo distance `2` pe discover hue. Jab `v` pehli baar dikhta hai, woh kisi `u` se aaya hota hai jiska distance us waqt tak ka sabse chhota pending level hai. Naya distance `dist[u] + 1` hota hai. Baad mein koi aur `u` use tab dekhega jab woh khud itna hi door ya usse door hoga. Nayi hop count chhoti nahi ban sakti, kyunki har edge sirf ek hop hai.

Isi wajah se code pehli visit ko likh kar band kar deta hai. Check `dist[v] == -1` hai. Barabar `-1` ho to likho. Warna purani value rehne do. `3` pehli baar `1` se milta hai, value `2`. `2` se dobara milta hai, value phir `2` hoti, lekin code doosri baar likhta hi nahi. Agar doosra raasta teen edges ka hota, tab bhi pehli value `2` sahi rehti. Pehli visit ko badalna unweighted graph pe faayda nahi deta.

`-1` yahan unseen ka signal hai, null ki tarah. Hop count negative hoti nahi, isliye `-1` khaali signal ke liye free hai. Jo node loop ke baad bhi `-1` rahe, woh `0` se pahunchta hi nahi. Is graph mein aisa koi node nahi. Charon ka distance likh jaata hai. Print sirf do jagah ka hai.

```java BfsDistance.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Deque;
import java.util.List;
public class BfsDistance {
    public static void main(String[] args) {
        // lesson sample
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[4];
        Arrays.fill(dist, -1);
        Deque<Integer> q = new ArrayDeque<>();
        q.add(0);
        dist[0] = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : g.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.addLast(v);
                }
            }
        }
        System.out.println(dist[3]);
        System.out.println(dist[1]);
    }
}
```

**Expected output**

```output
2
1
```

Pehli line `0` se `3` tak ke hops hain. Doosri line `0` se `1` tak ke hops hain. `dist[2]` bhi `1` hota, file use print nahi karti. `dist[0]` `0` hai, woh bhi print nahi hota. Output ko "node ka naam" mat padhna. Dono numbers doori hain.

## 2. Weights

:::company
name: Uber
hi: Uber Maps alag road costs ka sabse sasta raasta nikal hai. Ola routing bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: rider trip maangta hai aur paas ka driver accept karta hai.
en: Uber finds the cheapest path when road costs differ. Ola routing uses the same public idea. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Cheapest path
subtitle: Jaise Uber Maps alag costs ka sasta raasta nikale
nodes: Cost | Next | Relax
captions: smallest first | priority queue | better total
pill: ok | weights
step: 1. Smallest cost first | Queue se sabse chhota distance nikalta hai | focus: 0
step: 3. Relax | Naya total chhota ho to hi distance badlo | focus: 2
step: 2. Next | "Cheapest path" mein Next Cost aur Relax ke beech hai. Neeche likha "priority queue" batata hai ki is stop pe kya dekhna hai: Next ka matlab yahan priority queue hai. | focus: 1
:::

### 2.1 Dijkstra

:::steps
title: Dijkstra
subtitle: Jaise Dijkstra ko chhote example se trace karo
nodes: 1 | 0 | 2 | 4
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Ab edge ka cost nahi hai. | focus: 0
step: 2. 0 | se ka ek hi hop hai, lekin weight hai. | focus: 1
step: 3. 2 | 0 se 3 do hop hai, weights 1 aur 1, total 2. | focus: 2
step: 4. 4 | Hop count yahan sach nahi bolta. | focus: 3
:::

Ab edge ka cost `1` nahi hai. `0` se `2` ka ek hi hop hai, lekin weight `4` hai. `0` se `3` do hop hai, weights `1` aur `1`, total `2`. Hop count yahan sach nahi bolta. `2` ek hop door hokar bhi mehnga hai. Dijkstra weights ka hisaab rakhta hai.

Graph directed hai. Loop sirf `g.get(e[0])` mein `{e[1], e[2]}` daalta hai. `e[2]` weight hai. Wapas ka edge nahi banta. `3` se `0` nahi ja sakte. `2` se `0` nahi ja sakte.

```text
0 --1--> 1 --1--> 3
0 --4--> 2 --1--> 3
```

`dist` shuru mein `Integer.MAX_VALUE` hai. Yeh "abhi koi raasta nahi" ka signal hai. `-1` yahan kaam nahi karega. Baad mein comparison `d + w < dist[v]` hai. `-1` har asli cost se chhota dikhega, aur naya raasta use improve nahi karega, kyunki naya cost `-1` se chhota nahi hota. Bahut badi value is comparison mein haar jaati hai, isliye pehla asli raasta use replace kar deta hai. `dist[0] = 0` shuru ka asli raasta hai.

Priority queue pairs rakhti hai: `{distance, node}`. Comparator `a[0]` ko `b[0]` se compare karta hai, chhota distance pehle. Yeh pichhle chapter ki min-heap hai, `Integer` ki jagah `int[]` pe. Shuru mein queue mein `{0, 0}` hai: distance `0`, node `0`.

### 2.2 Relax an edge

Relax ka matlab hai: is edge se purana distance improve karo, agar naya hisaab chhota hai. Node `u` ke paas distance `d` hai. Edge `u` se `v` ka weight `w` hai. Agar `d + w` ab tak ke `dist[v]` se chhota hai, to `dist[v]` ko `d + w` likh do aur queue mein `{dist[v], v}` daal do. Purani badi entry queue mein padi reh sakti hai. Use alag se delete nahi karte.

`if (d != dist[u]) continue;` purani entry ko chhodta hai. Jab queue se pair nikle aur uska `d` ab `dist[u]` ke barabar na ho, matlab us node ka behtar distance baad mein mil chuka hai. Us purane pair se edges mat kholo. Is chhote graph mein aisa doosra pair banta nahi. Har pop pe `d` match karta hai. Line phir bhi wahi guard hai, taaki bade graph mein purana lamba raasta dobara kaam na kare.

Is sample ka pop order yeh hai.

Pehle `{0, 0}` nikalta hai. `0` se `1` ka naya cost `1` hai. `dist[1] = 1`. `0` se `2` ka naya cost `4` hai. `dist[2] = 4`.

Phir `{1, 1}` nikalta hai, kyunki `1`, `4` se chhota hai. `1` se `3` ka cost `1 + 1 = 2` hai. `dist[3] = 2`.

Phir `{2, 3}` nikalta hai, kyunki node `3` ka distance `2` hai aur node `2` ka `4` abhi bada hai. Node `3` ki koi outgoing edge nahi. Kuch improve nahi hota.

Phir `{4, 2}` nikalta hai. `2` se `3` ka candidate `4 + 1 = 5` hai. `5` abhi ke `dist[3]` se chhota nahi, `2` pehle se behtar hai. Update nahi hota.

Print `dist[3]` hai `2`. Print `dist[2]` hai `4`. Sasta raasta `3` tak `0-1-3` hai. `2` tak sirf seedha edge hai, cost `4`. `0-2-3` ka total `5` hai, jo `3` ko improve nahi karta.

```java DijkstraDemo.java run
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;
public class DijkstraDemo {
    public static void main(String[] args) {
        // lesson sample
        int n = 4;
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1, 1}, {1, 3, 1}, {0, 2, 4}, {2, 3, 1}};
        for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d != dist[u]) continue;
            for (int[] e : g.get(u)) {
                int v = e[0], w = e[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.add(new int[]{dist[v], v});
                }
            }
        }
        System.out.println(dist[3]);
        System.out.println(dist[2]);
    }
}
```

**Expected output**

```output
2
4
```

Pehli line node `3` ka best cost hai. Doosri line node `2` ka best cost hai. Hop count se padhoge to `2` ko `1` samajh loge, kyunki ek edge hai. File `4` print karti hai, kyunki us edge ka weight `4` hai. Yeh doosra number is chapter ka sabse zaroori check hai.

## 3. Limits

:::company
name: Google Maps
hi: Google Maps Maps alag costs pe sirf hop count se doori na likhe, aur negative weight is tarah ke code ka case nahi hai. Ola routing bhi yahi public seema maanti hai. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Google Maps as system like Google Maps Maps would not trust a hop count when road costs differ, and this code is not for negative weights. Ola routing meets the same public limit. In public, a person searches a place and the map draws a route.
:::

:::steps
title: When the shortcut fails
subtitle: Jaise Google Maps Maps alag cost pe hop count na maane
nodes: Same cost | Different cost | Negative
captions: BFS hops | Dijkstra | not this code
pill: warn | limit
step: 1. Same cost | BFS ki pehli visit shortest rehti hai | focus: 0
step: 2. Different cost | Weights jodo, sirf hops mat gino | focus: 1
step: 3. Negative | "When the shortcut fails" mein Negative aakhri stop hai, Different cost ke baad. Neeche likha "not this code" batata hai ki is stop pe kya dekhna hai: Negative ka matlab yahan not this code hai. | focus: 2
:::

### 3.1 No negative weights here

:::steps
title: No negative weights here
subtitle: Jaise No negative weights here ko chhote example se trace karo
nodes: 1 | 4 | d | dist[u]
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Is graph ke weights aur hain. | focus: 0
step: 2. 4 | Dijkstra wali yeh pehli-pop wali soch unhi pe tikti hai: jab aap queue se sabse chhota nikalte ho aur woh se match karta hai, us node ka distance final maante ho. | focus: 1
step: 3. d | Negative edge baad mein kisi door ke raaste ko sasta kar sakta hai, us node ke "final" hone ke baad bhi. | focus: 2
step: 4. dist[u] | Tab yeh guard kaafi nahi rehta. | focus: 3
:::

Is graph ke weights `1` aur `4` hain. Dono zero se bade hain. Dijkstra wali yeh pehli-pop wali soch unhi pe tikti hai: jab aap queue se sabse chhota `d` nikalte ho aur woh `dist[u]` se match karta hai, us node ka distance final maante ho. Negative edge baad mein kisi door ke raaste ko sasta kar sakta hai, us node ke "final" hone ke baad bhi. Tab yeh guard kaafi nahi rehta.

Negative cycle aur bura hai. Ek ghumta hua raasta jiska total weight negative ho, distance ko giraata reh sakta hai. Queue mein naye pairs padte rahenge. Loop ka ant nahi aayega. Is file mein aisa cycle hai hi nahi, aur weights negative hain hi nahi. Code ko negative weight pe mat chalana. Alag algorithm us case ke liye hoti hai. Yahan uska code nahi hai.

`Integer.MAX_VALUE` ko weight se jodna bhi is sample mein nahi hota. Relax tabhi chalti hai jab `d` ek asli distance ho, node `0` se pahunch kar. Sentinel sirf "abhi haar jao comparison mein" ke kaam aata hai. Use `+ w` karke overflow mat banana. Is chhoti file mein woh addition hoti hi nahi.

### 3.2 BFS is wrong when weights differ

:::steps
title: BFS is wrong when weights differ
subtitle: Jaise BFS is wrong when weights differ ko chhote example se trace karo
nodes: BfsDistance | + 1 | 2 | 3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. BfsDistance | Woh tab sahi hai jab har edge ka cost same ho. | focus: 0
step: 2. + 1 | Weighted drawing pe hop count yeh bolega: ek hop door hai, do hop door hai, isliye paas hai. | focus: 1
step: 3. 2 | Do saste hop milkar ek mehnge hop se saste hain. | focus: 2
step: 4. 3 | BFS yeh hisaab dekh hi nahi paati, kyunki uske paas weight ka column hai hi nahi. | focus: 3
:::

`BfsDistance` har edge ko `+ 1` maanti hai. Woh tab sahi hai jab har edge ka cost same ho. Weighted drawing pe hop count yeh bolega: `2` ek hop door hai, `3` do hop door hai, isliye `2` paas hai. Weights ulta kehte hain. `2` ka cost `4` hai. `3` ka cost `2` hai. Do saste hop milkar ek mehnge hop se saste hain. BFS yeh hisaab dekh hi nahi paati, kyunki uske paas weight ka column hai hi nahi.

`3` pe dono raaste do hop ke hain, `0-1-3` aur `0-2-3`, lekin weights `2` aur `5` hain. Hop-count BFS dono ko same doori ka maanegi aur pehli visit pe ruk jayegi. Ittefaq se pehli visit `1` se `2` likh bhi de, to number mil jayega. `2` wale node pe ittefaq nahi hai. Wahan hop `1` hai aur weight `4` hai. Isliye section ka rule yeh hai: edges same cost ke hon to BFS distance. Costs alag hon aur negative na hon to Dijkstra.

Directed aur undirected ko bhi mix mat karo. Pehli file har edge dono taraf likhti hai. Doosri file sirf diye hue direction mein likhti hai. `2` se `0` wapas jaane ka weight is drawing mein hai hi nahi. Dijkstra use invent nahi karta.

> Yaad rakho: har edge ka cost same ho to BFS hop likhti hai, aur pehli visit shortest hoti hai. Costs alag hon to Dijkstra chhota distance pehle nikalta hai aur edge ko tabhi relax karta hai jab naya total chhota ho. Negative weight is code ka case nahi hai.

Dono output ko saath rakh ke dekho. Unweighted `3` ki doori `2` hai, weighted `3` ka cost bhi `2` hai. Numbers milte hain, wajah alag hai. Unweighted mein `2` do edges ki ginti hai. Weighted mein `1 + 1` do weights ka jod hai. Node `2` pe milaan nahi hota. Hop `1` hota. Weight `4` hai. Wahi node aapko batata hai ki kaun si file kaun se sawal ka jawab hai.

## Complexity

Unweighted graph pe `0` se `3` do hop hai, `0` se `1` ek hop. BFS pehli baar jis node ko chhuta hai, wahi sabse kam hops hain, kyunki queue level by level chalti hai. Time `O(V + E)`, space `O(V)`. Doosri baar us node ko kam doori se nahi pahunch sakte jab har edge ek hop ho. Weight alag ho to yeh jhoot ho jaata hai. `0-2` weight `4` aur `0-1-3` cost `2` isi liye BFS ke hop count se nahi nikalta.

Dijkstra har edge ko relax karta hai. Binary heap pe next smallest `O(log V)` hai. Har vertex ek baar nikalti hai aur har edge ek baar relax hoti hai, time `O((V + E) log V)`. Space `O(V)`. Sample mein `dist[3]` hai `2`, `dist[2]` hai `4`. Negative weight pe Dijkstra galat ho sakta hai, kyunki jo node nikal chuki use dobara kam nahi kiya jaata. Negative edges pe Bellman-Ford `O(V * E)` hai. Negative cycle pe koi shortest path nahi. Is file mein negative weight nahi hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| BFS distance, unweighted | `O(V + E)` | `O(V)` | Pehli visit shortest hop hai. Weights alag hon to galat. |
| Dijkstra, binary heap | `O((V + E) log V)` | `O(V)` | Relax. Non-negative weights. Sample `dist[3] = 2`. |
| Bellman-Ford | `O(V * E)` | `O(V)` | Negative edges. `|V| - 1` rounds. Ek aur round cycle pakadti hai. |
| Naive rescan of all pairs | `O(V^3) or worse` | `O(V)` | Floyd `O(V^3)` dense pe. Is chhote graph pe zaroori nahi. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/). 8 directions, BFS `O(n^2)`. Start ya end blocked ho to `-1`.

:::answer
**Jawab:** khuli 2 by 2 grid ki lambai `2` hai. Start blocked ho to `-1`.

`{{0,0},{0,0}}` pe start cell ki lambai `1` hai. Aath direction mein seedha diagonal `(1,1)` ek aur cell hai, isliye lambai `2`. `{{1,0},{0,0}}` pe `g[0][0]` already `1` hai, queue banti hi nahi, jawab `-1`.

```java Dsa17I1.java run
public class Dsa17I1 {
    static int path(int[][] g) {
        int n = g.length;
        if (g[0][0] == 1 || g[n - 1][n - 1] == 1) return -1;
        int[][] dir = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};
        boolean[][] seen = new boolean[n][n];
        java.util.ArrayDeque<int[]> q = new java.util.ArrayDeque<>();
        q.add(new int[]{0, 0, 1});
        seen[0][0] = true;
        while (!q.isEmpty()) {
            int[] cur = q.removeFirst();
            if (cur[0] == n - 1 && cur[1] == n - 1) return cur[2];
            for (int[] d : dir) {
                int r = cur[0] + d[0], c = cur[1] + d[1];
                if (r < 0 || c < 0 || r >= n || c >= n || seen[r][c] || g[r][c] == 1) continue;
                seen[r][c] = true;
                q.add(new int[]{r, c, cur[2] + 1});
            }
        }
        return -1;
    }
    public static void main(String[] args) {
        // 8-direction BFS, length counts the start cell
        System.out.println(path(new int[][]{{0, 0}, {0, 0}}));
        System.out.println(path(new int[][]{{1, 0}, {0, 0}}));
    }
}
```

**Expected output**

```output
2
-1
```

**Time and space:** Har cell ek baar queue mein jaata hai. Time `O(n^2)` hai aur queue `O(n^2)` space leti hai.

**Edges:** `n = 1` aur cell `0` ho to lambai `1`. End cell `1` ho to `-1`. Negative weight is grid mein hota hi nahi. Blocked start crash nahi karta.
:::

2. [Network Delay Time](https://leetcode.com/problems/network-delay-time/). Dijkstra `O((V + E) log V)`. Koi node unreachable ho to `-1`.

:::answer
**Jawab:** signal `2` time pe sab nodes tak pahunchta hai. Ek node bacha ho to `-1`.

`n = 4`, source `2`. Edge `2→1` cost `1`, `2→3` cost `1`, `3→4` cost `1`. Distances `1`, `0`, `1`, `2` hain. Sabse bada finite distance `2` hai. Doosra call source `2` hai aur sirf `1→2` hai, node `1` tak koi raasta nahi, isliye `-1`.

```java Dsa17I2.java run
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;
public class Dsa17I2 {
    static int delay(int n, int[][] times, int k) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int[] e : times) g.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[k] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, k});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d != dist[u]) continue;
            for (int[] e : g.get(u)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.add(new int[]{dist[e[0]], e[0]});
                }
            }
        }
        int best = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] == Integer.MAX_VALUE) return -1;
            if (dist[i] > best) best = dist[i];
        }
        return best;
    }
    public static void main(String[] args) {
        // max finite distance, or -1 when a node stays unseen
        System.out.println(delay(4, new int[][]{{2,1,1},{2,3,1},{3,4,1}}, 2));
        System.out.println(delay(2, new int[][]{{1,2,1}}, 2));
    }
}
```

**Expected output**

```output
2
-1
```

**Time and space:** Binary heap Dijkstra `O((V + E) log V)` time aur `O(V)` space hai.

**Edges:** Ek hi node ho to delay `0`. Koi edge na ho aur `n > 1` ho to `-1`. Negative weight is heap wale rule ko tod sakta hai. Duplicate edges mein chhoti cost rakho.
:::

3. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/). Stops ki limit Dijkstra ko badal deti hai. Bellman style `O(K * E)` seedha hai.

:::answer
**Jawab:** ek stop ke andar sasti flight `200` hai.

Cities `0, 1, 2`. Direct `0→2` cost `500`. `0→1` cost `100` aur `1→2` cost `100`. `k = 1` ka matlab do edges tak. Pehle round mein `dist[1] = 100` aur `dist[2] = 500`. Doosre round mein `100 + 100 = 200`, jo `500` se chhota hai. `dist[2]` `200` ho jaata hai.

```java Dsa17I3.java run
import java.util.Arrays;
public class Dsa17I3 {
    static int cheap(int n, int[][] flights, int src, int dst, int k) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;
        for (int hop = 0; hop <= k; hop++) {
            int[] next = dist.clone();
            for (int[] e : flights) {
                if (dist[e[0]] == Integer.MAX_VALUE) continue;
                int cand = dist[e[0]] + e[2];
                if (cand < next[e[1]]) next[e[1]] = cand;
            }
            dist = next;
        }
        return dist[dst] == Integer.MAX_VALUE ? -1 : dist[dst];
    }
    public static void main(String[] args) {
        // at most one stop: 100 + 100 beats the direct 500
        int[][] flights = {{0, 1, 100}, {1, 2, 100}, {0, 2, 500}};
        System.out.println(cheap(3, flights, 0, 2, 1));
    }
}
```

**Expected output**

```output
200
```

**Time and space:** `k + 1` rounds, har round saari edges. Time `O(K * E)` hai aur distance array `O(V)` space hai.

**Edges:** `k = 0` pe sirf direct `500` bachta hai. Koi route na ho to `-1`. Negative price is relax ko loop kar sakti hai. Same city pair do baar ho to chhoti price rakho.
:::

4. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/). Effort pe Dijkstra ya binary search plus BFS.

:::answer
**Jawab:** minimum effort `2` hai.

Heights `1 2 2 / 3 8 2 / 5 3 5`. Left column `1→3→5→3→5` ke steps `|3-1|`, `|5-3|`, `|3-5|`, `|5-3|` sab `2` hain. Path ka cost unka max hai, sum nahi. Beech ka `8` step `6` tak pahunchta hai, jo `2` se bura hai. Dijkstra chhota effort pehle nikalta hai, end pe `2` rehta hai.

```java Dsa17I4.java run
import java.util.Arrays;
import java.util.PriorityQueue;
public class Dsa17I4 {
    public static void main(String[] args) {
        // path cost is the max absolute step, not the sum
        int[][] h = {{1, 2, 2}, {3, 8, 2}, {5, 3, 5}};
        int rows = 3, cols = 3;
        int[][] dist = new int[rows][cols];
        for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
        dist[0][0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, 0, 0});
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int e = cur[0], r = cur[1], c = cur[2];
            if (e != dist[r][c]) continue;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
                int ne = Math.max(e, Math.abs(h[nr][nc] - h[r][c]));
                if (ne < dist[nr][nc]) {
                    dist[nr][nc] = ne;
                    pq.add(new int[]{ne, nr, nc});
                }
            }
        }
        System.out.println(dist[2][2]);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Grid Dijkstra `O(n^2 log n)` time hai 4-direction edges ke saath, aur distance table `O(n^2)` space hai.

**Edges:** `1 by 1` grid pe effort `0`. Ek hi row pe bhi yahi max-step rule chalta hai. Negative height farq `abs` se positive ho jaata hai. Duplicate cell pop pe purana bada effort skip hota hai.
:::

5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/). Time pe Dijkstra `O(n^2 log n)` grid pe.

:::answer
**Jawab:** pani `t = 3` pe end tak chadh jaata hai.

Grid `0 2 / 1 3`. Start pe time `0` hai. Left se `1` tak time `max(0, 1) = 1`. Wahan se end `3` pe time `max(1, 3) = 3`. Upar se `2` tak time `2`, phir end phir `3`. Dono raaston ka max `3` hai. Chhota time pehle nikalne pe end `3` hi rehta hai.

```java Dsa17I5.java run
import java.util.Arrays;
import java.util.PriorityQueue;
public class Dsa17I5 {
    public static void main(String[] args) {
        // time to enter a cell is the max height seen on the path
        int[][] h = {{0, 2}, {1, 3}};
        int n = 2;
        int[][] dist = new int[n][n];
        for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
        dist[0][0] = h[0][0];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{h[0][0], 0, 0});
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int t = cur[0], r = cur[1], c = cur[2];
            if (t != dist[r][c]) continue;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue;
                int nt = Math.max(t, h[nr][nc]);
                if (nt < dist[nr][nc]) {
                    dist[nr][nc] = nt;
                    pq.add(new int[]{nt, nr, nc});
                }
            }
        }
        System.out.println(dist[1][1]);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** Grid Dijkstra `O(n^2 log n)` time hai aur distance table `O(n^2)` space hai.

**Edges:** `1 by 1` grid pe time usi cell ki height hai. Ek cell `0` ho to time `0`. Negative height is problem ka input nahi. Ek hi raasta ho to us path ka max hi jawab hai.
:::

6. [01 Matrix](https://leetcode.com/problems/01-matrix/). Multi-source BFS `O(rows * cols)`. Har 0 ek source hai.

:::answer
**Jawab:** dooriyan `0 0 0`, `0 1 0`, aur `1 2 1` hain.

Saare `0` ek saath queue mein hain, distance `0`. Beech wala `1` apne upar wale `0` se `1` banta hai. Neeche left `1` apne upar wale `0` se `1` banta hai. Neeche beech wala `1` pehle step pe nahi milta, doosre step pe `2` banta hai. Neeche right `1` apne upar wale `0` se `1` hai.

```java Dsa17I6.java run
import java.util.ArrayDeque;
public class Dsa17I6 {
    public static void main(String[] args) {
        // every 0 is a source, then one step at a time
        int[][] m = {{0, 0, 0}, {0, 1, 0}, {1, 1, 1}};
        int rows = 3, cols = 3;
        int[][] dist = new int[rows][cols];
        ArrayDeque<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (m[r][c] == 0) q.add(new int[]{r, c});
                else dist[r][c] = -1;
            }
        }
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        while (!q.isEmpty()) {
            int[] cur = q.removeFirst();
            for (int k = 0; k < 4; k++) {
                int r = cur[0] + dr[k], c = cur[1] + dc[k];
                if (r < 0 || c < 0 || r >= rows || c >= cols || dist[r][c] != -1) continue;
                dist[r][c] = dist[cur[0]][cur[1]] + 1;
                q.add(new int[]{r, c});
            }
        }
        for (int r = 0; r < rows; r++) {
            System.out.println(dist[r][0] + " " + dist[r][1] + " " + dist[r][2]);
        }
    }
}
```

**Expected output**

```output
0 0 0
0 1 0
1 2 1
```

**Time and space:** Multi-source BFS `O(rows * cols)` time hai aur queue `O(rows * cols)` space leti hai.

**Edges:** Saare `0` hon to poori matrix `0` rehti hai. Ek hi `1` aur koi `0` na ho to woh cell `-1` reh jaata hai. Duplicate `0` doosri baar distance nahi badalta. Negative cell is matrix ka case nahi.
:::

7. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/). Max heap pe Dijkstra. Probabilities multiply hoti hain, add nahi.

:::answer
**Jawab:** sabse badi probability `0.25` hai.

`0→1` aur `1→2` dono `0.5` hain. Product `0.5 * 0.5 = 0.25`. Direct `0→2` sirf `0.2` hai. Max heap pehle `0.5` wala node `1` nikalta hai, phir `0.25` ko `0.2` se upar likh deta hai. Probabilities judti nahi, gunan hoti hain.

```java Dsa17I7.java run
import java.util.ArrayList;
import java.util.List;
import java.util.PriorityQueue;
public class Dsa17I7 {
    static class Node {
        double p; int u;
        Node(double p, int u) { this.p = p; this.u = u; }
    }
    public static void main(String[] args) {
        // multiply along the edge, take the larger product first
        int n = 3;
        List<List<double[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {1, 2}, {0, 2}};
        double[] succ = {0.5, 0.5, 0.2};
        for (int i = 0; i < edges.length; i++) {
            int a = edges[i][0], b = edges[i][1];
            g.get(a).add(new double[]{b, succ[i]});
            g.get(b).add(new double[]{a, succ[i]});
        }
        double[] best = new double[n];
        best[0] = 1;
        PriorityQueue<Node> pq = new PriorityQueue<>((x, y) -> Double.compare(y.p, x.p));
        pq.add(new Node(1, 0));
        while (!pq.isEmpty()) {
            Node cur = pq.poll();
            if (cur.p < best[cur.u]) continue;
            for (double[] e : g.get(cur.u)) {
                int v = (int) e[0];
                double np = cur.p * e[1];
                if (np > best[v]) {
                    best[v] = np;
                    pq.add(new Node(np, v));
                }
            }
        }
        System.out.println(best[2]);
    }
}
```

**Expected output**

```output
0.25
```

**Time and space:** Max-heap Dijkstra `O((V + E) log V)` time hai aur best array `O(V)` space hai.

**Edges:** Start hi end ho to probability `1`. Koi path na ho to `0`. Ek edge `0` ho to product `0` ho jaata hai. Do same edges mein badi probability rakho.
:::

## Summary

- **1. Unweighted hops.** Jab har edge ka cost `1` ho, doori hop count hai.
- **2. Weights.** `0` se `2` ka ek hi hop hai, lekin weight `4` hai.
- **3. Limits.** Dijkstra wali yeh pehli-pop wali soch unhi pe tikti hai: jab aap queue se sabse chhota `d` nikalte ho aur woh `dist[u]` se match karta hai, us node ka distance final maante ho.
- har edge ka cost same ho to BFS hop likhti hai, aur pehli visit shortest hoti hai. Costs alag hon to Dijkstra chhota distance pehle nikalta hai aur edge ko tabhi relax karta hai jab naya total chhota ho. Negative weight is code ka case nahi hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Unweighted graph mein `0` se `3` ke do raaste kaun se hain, aur dono ke hop kitne hain?

:::answer
**Jawab:** raaste `0-1-3` aur `0-2-3` hain, dono ke `2` hop.

Undirected edges `0-1`, `0-2`, `1-3`, `2-3` hain. `0` se `3` tak seedha edge nahi. Pehle path mein do edges hain, isliye hop `3 - 1 = 2`. Doosre path mein bhi do edges hain, hop phir `2`.

```java Dsa17Q1.java run
public class Dsa17Q1 {
    static int hops(int[] nodes) { return nodes.length - 1; }
    public static void main(String[] args) {
        // each edge in the listed path is one hop
        int[] first = {0, 1, 3};
        int[] second = {0, 2, 3};
        System.out.println("0-1-3 " + hops(first));
        System.out.println("0-2-3 " + hops(second));
    }
}
```

**Expected output**

```output
0-1-3 2
0-2-3 2
```

**Time and space:** Do path ginnna `O(1)` hai is chaar-node graph pe. BFS se shortest hop `O(V + E)` time aur `O(V)` space hai.

**Edges:** Node `3` gayab ho to dono path toot jaate hain aur distance `-1` rehta hai. Sirf `{0}` ho to hop `0` hai. Negative weight hop count ka hissa nahi. Duplicate edge hop ko `1` se upar nahi badalti jab tak path mein extra node na ho.
:::

2. `dist` mein `-1` ka matlab kya hai, aur `3` pehli baar kis node se `2` banta hai?

:::answer
**Jawab:** `-1` ka matlab abhi koi raasta nahi. `3` pehli baar node `1` se `2` banta hai.

Shuru mein `dist` ka har slot `-1` hai, sirf `dist[0] = 0`. Queue se `0` nikalta hai aur `1` aur `2` ko `1` likhta hai. Phir `1` nikalta hai. `3` abhi `-1` hai, isliye `dist[3] = 1 + 1 = 2` aur parent `1` likh diya jaata hai.

```java Dsa17Q2.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
public class Dsa17Q2 {
    public static void main(String[] args) {
        // -1 means unseen; 3 is first written from node 1
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[4];
        Arrays.fill(dist, -1);
        int parent = -1;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(0);
        dist[0] = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : g.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == 3 && parent == -1) parent = u;
                    q.addLast(v);
                }
            }
        }
        System.out.println(-1);
        System.out.println(parent);
        System.out.println(dist[3]);
    }
}
```

**Expected output**

```output
-1
1
2
```

**Time and space:** Yeh BFS `O(V + E)` time aur `O(V)` space hai.

**Edges:** `3` tak edge hi na ho to parent `-1` rehta hai aur `dist[3]` `-1` rehta hai. Ek node `{0}` pe distance `0` hai, `-1` nahi. Negative weight yahan nahi hai. `1` do baar neighbour ho to pehli visit hi parent rehti hai.
:::

3. Doosri baar `2` se `3` dikhe to code distance kyun nahi badalta?

:::answer
**Jawab:** doosri baar bhi distance `2` rehta hai. Code use badalta nahi.

`1` se pehli visit `dist[3] = 2` likh chuki hoti hai. Jab `2` nikalta hai, uska neighbour `3` hai, lekin `dist[3]` ab `-1` nahi hai. Check fail hota hai, `+ 1` dobara nahi chalta. `2` se bhi hop `1 + 1 = 2` hota, purani value ke barabar, isliye likhne ka koi faayda bhi nahi.

```java Dsa17Q3.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
public class Dsa17Q3 {
    public static void main(String[] args) {
        // second sight of 3 fails the -1 check, so 2 stays
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[4];
        Arrays.fill(dist, -1);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(0);
        dist[0] = 0;
        int first = -1;
        int second = -1;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : g.get(u)) {
                if (v == 3 && dist[v] != -1 && second == -1) second = dist[v];
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == 3) first = dist[v];
                    q.addLast(v);
                }
            }
        }
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
2
2
```

**Time and space:** Check `O(1)` hai. Poori BFS `O(V + E)` time aur `O(V)` space hai.

**Edges:** `3` pehli baar hi na dikhe to distance `-1` rehta hai. Ek hi path ho to doosri visit aati hi nahi. Negative weight pe yeh band karna galat ho sakta hai. Duplicate edge pe bhi pehli `2` rehti hai.
:::

4. Weighted graph mein `3` ka cost `2` kis path se aata hai? `0-2-3` ka total kya hai?

:::answer
**Jawab:** cost `2` path `0-1-3` se aata hai. `0-2-3` ka total `5` hai.

Directed weights: `0→1` hai `1`, `1→3` hai `1`, `0→2` hai `4`, `2→3` hai `1`. `1 + 1 = 2`. `4 + 1 = 5`. `5` bada hai, isliye `dist[3]` `2` pe rukta hai.

```java Dsa17Q4.java run
public class Dsa17Q4 {
    public static void main(String[] args) {
        // 0-1-3 is 1+1, and 0-2-3 is 4+1
        int viaLeft = 1 + 1;
        int viaRight = 4 + 1;
        System.out.println(viaLeft);
        System.out.println(viaRight);
    }
}
```

**Expected output**

```output
2
5
```

**Time and space:** Do path ka jod `O(1)` hai. Dijkstra `O((V + E) log V)` time aur `O(V)` space hai.

**Edges:** `2→3` gayab ho to `5` wala path hi nahi banta, `2` phir bhi rehta hai. Ek edge `0→3` weight `10` ho to `2` behtar rehta hai. Negative weight `5` ko `2` se neeche gira sakta hai. Duplicate `1→3` ho to chhoti weight jeetti hai.
:::

5. Dijkstra node `3` ko node `2` se pehle queue se kyun nikalta hai?

:::answer
**Jawab:** node `3` pehle nikalta hai kyunki uska distance `2` hai aur node `2` ka `4` abhi bada hai.

`0` se `dist[1] = 1` aur `dist[2] = 4`. Phir `1` nikalta hai aur `dist[3] = 1 + 1 = 2` likhta hai. Queue mein `{2, 3}` aur `{4, 2}` hain. `2 < 4`, isliye agla pop node `3` hai, node `2` nahi.

```java Dsa17Q5.java run
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;
public class Dsa17Q5 {
    public static void main(String[] args) {
        // after node 1, the queue holds 2 for node 3 and 4 for node 2
        int n = 4;
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1, 1}, {1, 3, 1}, {0, 2, 4}, {2, 3, 1}};
        for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d != dist[u]) continue;
            if (u == 3) {
                // 2 is still waiting at dist 4, so 3 wins the next pop
                System.out.println(u);
                System.out.println(d);
                System.out.println(dist[2]);
                return;
            }
            for (int[] e : g.get(u)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.add(new int[]{dist[e[0]], e[0]});
                }
            }
        }
    }
}
```

**Expected output**

```output
3
2
4
```

**Time and space:** Ek pop `O(log V)` hai. Poora Dijkstra `O((V + E) log V)` time aur `O(V)` space hai.

**Edges:** `1→3` na ho to `3` queue mein aata hi nahi aur `2` pehle nikalta. Ek hi node ho to sirf `{0, 0}` nikalta hai. Negative weight is "chhota pehle final hai" wale rule ko tod sakta hai. `2` aur `4` barabar hon to dono pop valid hain, order comparator pe depend karta hai.
:::

6. `d != dist[u]` wali line kis purani entry ko chhodti hai?

:::answer
**Jawab:** is sample mein woh line koi purani entry skip nahi karti. Skip count `0` hai.

Chaar pop hain: `{0,0}`, `{1,1}`, `{2,3}`, `{4,2}`. Har baar `d` us waqt ke `dist[u]` ke barabar hai. Line tab skip karti jab queue mein purana bada pair pada ho aur baad ki relax ne `dist[u]` chhota kar diya ho. Yahan har node ka pehla distance hi aakhri hai, doosra pair banta hi nahi.

```java Dsa17Q6.java run
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;
public class Dsa17Q6 {
    public static void main(String[] args) {
        // count pops whose d is no longer dist[u]
        int n = 4;
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[][] edges = {{0, 1, 1}, {1, 3, 1}, {0, 2, 4}, {2, 3, 1}};
        for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, 0});
        int skipped = 0;
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            System.out.println(d + "," + u);
            if (d != dist[u]) { skipped++; continue; }
            for (int[] e : g.get(u)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.add(new int[]{dist[e[0]], e[0]});
                }
            }
        }
        System.out.println(skipped);
    }
}
```

**Expected output**

```output
0,0
1,1
2,3
4,2
0
```

**Time and space:** Guard `O(1)` hai. Dijkstra `O((V + E) log V)` time aur `O(V)` space hai.

**Edges:** Ek node pe skip `0` rehta hai. Koi edge na ho to sirf `{0,0}` nikalta hai. Negative weight baad mein chhota `d` laa sakti hai, aur purana bada pair tab skip hota hai. Duplicate relax se do pairs banenge to bada wala skip hoga.
:::

7. Node `2` pe hop count `1` aur Dijkstra `4` kyun kehte hain?

:::answer
**Jawab:** node `2` ka hop `1` hai aur Dijkstra cost `4` hai.

Unweighted graph mein `0-2` ek edge hai, isliye BFS `hop[2] = 0 + 1 = 1` likhti hai. Weighted graph mein wahi direction `0→2` ka weight `4` hai. `2` tak doosra raasta hai hi nahi, isliye `dist[2] = 4`. Hop `1` edges ginta hai. `4` weight jodta hai.

```java Dsa17Q7.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;
public class Dsa17Q7 {
    public static void main(String[] args) {
        // one undirected edge is hop 1; the directed weight is 4
        List<List<Integer>> ug = new ArrayList<>();
        for (int i = 0; i < 4; i++) ug.add(new ArrayList<>());
        int[][] undirected = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
        for (int[] e : undirected) {
            ug.get(e[0]).add(e[1]);
            ug.get(e[1]).add(e[0]);
        }
        int[] hop = new int[4];
        Arrays.fill(hop, -1);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(0);
        hop[0] = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            for (int v : ug.get(u)) {
                if (hop[v] == -1) {
                    hop[v] = hop[u] + 1;
                    q.addLast(v);
                }
            }
        }
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < 4; i++) g.add(new ArrayList<>());
        int[][] directed = {{0, 1, 1}, {1, 3, 1}, {0, 2, 4}, {2, 3, 1}};
        for (int[] e : directed) g.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[4];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            if (cur[0] != dist[cur[1]]) continue;
            for (int[] e : g.get(cur[1])) {
                if (cur[0] + e[1] < dist[e[0]]) {
                    dist[e[0]] = cur[0] + e[1];
                    pq.add(new int[]{dist[e[0]], e[0]});
                }
            }
        }
        System.out.println(hop[2]);
        System.out.println(dist[2]);
    }
}
```

**Expected output**

```output
1
4
```

**Time and space:** BFS `O(V + E)` hai. Dijkstra `O((V + E) log V)` time aur `O(V)` space hai.

**Edges:** `0-2` edge na ho to hop `-1` rehta hai aur weight bhi missing rehta hai. Sirf node `2` akela ho to woh start nahi hai. Negative weight `4` ko neeche le jaa sakti hai, yeh code us case ka nahi. Duplicate `0→2` ho to chhoti weight rehti hai, hop phir bhi `1` hai.
:::

## Assignment

Kagaz pe dono graphs ke chaaron nodes ka distance likho, start `0` se. Unweighted mein `0` ka `0`, `1` ka `1`, `2` ka `1`, aur `3` ka `2` hona chahiye. Weighted mein `0` ka `0`, `1` ka `1`, `2` ka `4`, aur `3` ka `2` hona chahiye. Phir ek sawal aur: directed edge `0` se `3` weight `10` add ho jaye to `dist[3]` kya rahega? Weight `1` ho to kya rahega? Dijkstra ke rule se likho, hop se nahi.

Weight `10` `3` ko improve nahi karta, kyunki `2` pehle se chhota hai. `dist[3]` `2` rehta hai. Weight `1` improve karta hai, kyunki `0 + 1` ab tak ke `2` se chhota hai. `dist[3]` `1` ho jayega. Node `2` ka `4` dono soch mein wahi rehta hai, kyunki naya edge `2` ko chhedta nahi. Kagaz ke baad files ko bina badle chalao aur unke do-do prints apni table se milao. `BfsDistance` ki pehli line unweighted `3` hai. `DijkstraDemo` ki doosri line weighted `2` hai. Yahi do numbers aksar ulajhte hain.

## Q&A

:::qa
Unweighted distance hop kyun hai?
---
Is graph mein edge ka alag price nahi hai. Ek edge paar karna ek hop hai. `0` se `1` ek edge hai, isliye distance `1` hai. `0` se `3` ke dono raaste do edges ke hain, isliye distance `2` hai. Code woh `+ 1` `dist[u]` pe jod kar likhta hai.

`dist[0] = 0` isliye hai kyunki start pe koi edge abhi paar nahi hui. Baaki sab `-1` se shuru hote hain, matlab abhi raasta nahi. Pehli baar jab neighbour dikhta hai, `-1` ki jagah hop count aa jaata hai. Output ki pehli line `3` ka hop hai aur doosri `1` ka hop hai.
:::

:::qa
Pehli visit shortest kyun hoti hai?
---
BFS pehle un nodes ko nikalati hai jo kam hop pe discover hue. Unse jo naya neighbour milta hai, uska hop `dist[u] + 1` hota hai. Baad ka koi raasta kam se kam itne hi hops ka hoga, kyunki har edge ek hop jodta hai. Isliye pehli likhi hui value hi chhoti hoti hai.

Code `dist[v] == -1` se yahi band karta hai. `3` pehli baar `1` se `2` banta hai. `2` se dobara dikhe to check fail hota hai aur purana `2` rehta hai. Dono raaste is graph mein barabar ke hain. Agar doosra lamba hota, tab bhi pehli value sahi rehti. Weights alag hon to yeh band karna galat ho sakta hai. Woh agla section hai.
:::

:::qa
Dijkstra node 3 tak 2 kyun likhta hai?
---
`0` se `1` ka weight `1` hai, `1` se `3` ka weight `1` hai. Dono ka jod `2` hai. Jab node `1` queue se nikalta hai, uske paas distance `1` hota hai, aur relax `dist[3]` ko `2` likh deta hai. `0` se `2` se `3` ka jod `4 + 1 = 5` hai. `5` is `2` se chhota nahi, isliye baad mein node `2` se koi update nahi hota.

Queue node `3` ko distance `2` ke saath node `2` se pehle nikalati hai, kyunki `2` us waqt `4` se chhota hai. Node `3` ki koi outgoing edge nahi, isliye us pop pe naya number nahi banta. Print ki pehli line wahi `2` hai.
:::

:::qa
Node 2 ka distance 4 kyun hai?
---
`2` tak is drawing mein ek hi edge hai, `0` se `2`, weight `4`. Koi doosra raasta `2` tak hai hi nahi, kyunki graph directed hai aur `3` se wapas koi edge nahi. Pehli relax `dist[2] = 4` likh deti hai. Baad mein koi use chhota nahi karta.

Hop se dekho to yeh ek hop hai. Weight se dekho to `4` hai. File weight print karti hai. Isliye `DijkstraDemo` ki doosri line `4` hai. Use `1` ummeed karoge to aap BFS wala `+ 1` is graph pe laga rahe ho. Yahan `+ 1` nahi, `+ w` hai.
:::

:::qa
Negative weight is code mein kyun nahi chalana chahiye?
---
Yeh Dijkstra tab seedha hai jab weights negative na hon. Chhota distance pehle nikalne ka matlab hai: jo node aap ab best `d` ke saath nikal rahe ho, uska cost baad mein aur sasta nahi hoga. Negative edge us wade ko tod sakti hai. Aap node ko final maan chuke hoge, aur baad ka raasta use sasta kar dega.

Negative cycle to loop ko rokta hi nahi. Distance girta rahe, queue mein naye pairs aate rahen. Is file ke weights `1` aur `4` hain. Dono positive hain. Unhe negative karke yahi `main` mat chala dena. Sample ka output us badlaav ke baad is chapter ka output nahi rahega.
:::

:::qa
BFS hop count alag weights pe kyun galat padta hai?
---
Hop count har edge ko ek maanta hai. Weighted graph mein `0` se `2` ek edge hai aur `0` se `3` do edges hain. BFS `2` ko paas kahegi. Weights kehte hain `2` ka cost `4` hai aur `3` ka cost `2` hai. Do saste edges ek mehnge edge se saste hain. `+ 1` wala code weight ka column padhta hi nahi.

`BfsDistance` unweighted file pe sahi hai, kyunki wahan har edge ka cost same hai aur pehli visit shortest hai. `DijkstraDemo` alag costs pe chhoti total dhundhta hai. Sawal same "doori" shabd se shuru hota hai. Unit alag hai. Ek hops ginta hai. Doosra weights jodta hai.
:::
