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
name: Google
hi: Ek system jaise Google Maps har road segment ko ek hop maan kar doori likh sakta hai jab har segment ka cost same ho. Ola routing bhi yahi public idea use kar sakti hai. Yeh Google ka private number nahi.
en: A system like Google Maps could count each road segment as one hop when every segment has the same cost. Ola routing could use the same public idea. This is not a private Google number.
:::

:::steps
title: Count the road segments
subtitle: Jaise Google Maps same cost pe hops gine
nodes: Start | One hop | Two hops
captions: distance 0 | a neighbour | node 3
pill: ok | hops
step: 1. First visit | Pehli baar dikhe to distance likh do | focus: 0
step: 2. Plus one | Parent ke hops mein ek segment jodo | focus: 1
step: 3. Two hops | Yeh node Two hops hai. Picture mein iska kaam node 3 hai. | focus: 2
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
step: 3. dist[0] = 0 | se tak zero edges hain, isliye . | focus: 2
step: 4. dist[1] = 1 | Dono do edges ke hain, isliye . | focus: 3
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
name: Google
hi: Ek system jaise Google Maps alag road costs ka sabse sasta raasta nikal sakta hai. Ola routing bhi yahi public idea use kar sakti hai. Yeh Google ka private number nahi.
en: A system like Google Maps could find the cheapest path when road costs differ. Ola routing could use the same public idea. This is not a private Google number.
:::

:::steps
title: Cheapest path
subtitle: Jaise Google Maps alag costs ka sasta raasta nikale
nodes: Cost | Next | Relax
captions: smallest first | priority queue | better total
pill: ok | weights
step: 1. Smallest cost first | Queue se sabse chhota distance nikalta hai | focus: 0
step: 2. Relax | Naya total chhota ho to hi distance badlo | focus: 2
step: 3. Next | Yeh node Next hai. Picture mein iska kaam priority queue hai. | focus: 1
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
step: 3. 2 | se do hop hai, weights aur , total . | focus: 2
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
name: Google
hi: Ek system jaise Google Maps alag costs pe sirf hop count se doori na likhe, aur negative weight is tarah ke code ka case nahi hai. Ola routing bhi yahi public seema maanti hai. Yeh Google ka private number nahi.
en: A system like Google Maps would not trust a hop count when road costs differ, and this code is not for negative weights. Ola routing meets the same public limit. This is not a private Google number.
:::

:::steps
title: When the shortcut fails
subtitle: Jaise Google Maps alag cost pe hop count na maane
nodes: Same cost | Different cost | Negative
captions: BFS hops | Dijkstra | not this code
pill: warn | limit
step: 1. Same cost | BFS ki pehli visit shortest rehti hai | focus: 0
step: 2. Different cost | Weights jodo, sirf hops mat gino | focus: 1
step: 3. Negative | Yeh node Negative hai. Picture mein iska kaam not this code hai. | focus: 2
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
2. [Network Delay Time](https://leetcode.com/problems/network-delay-time/). Dijkstra `O((V + E) log V)`. Koi node unreachable ho to `-1`.
3. [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/). Stops ki limit Dijkstra ko badal deti hai. Bellman style `O(K * E)` seedha hai.
4. [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/). Effort pe Dijkstra ya binary search plus BFS.
5. [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/). Time pe Dijkstra `O(n^2 log n)` grid pe.
6. [01 Matrix](https://leetcode.com/problems/01-matrix/). Multi-source BFS `O(rows * cols)`. Har 0 ek source hai.
7. [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/). Max heap pe Dijkstra. Probabilities multiply hoti hain, add nahi.
## Summary

- **1. Unweighted hops.** Jab har edge ka cost `1` ho, doori hop count hai.
- **2. Weights.** `0` se `2` ka ek hi hop hai, lekin weight `4` hai.
- **3. Limits.** Dijkstra wali yeh pehli-pop wali soch unhi pe tikti hai: jab aap queue se sabse chhota `d` nikalte ho aur woh `dist[u]` se match karta hai, us node ka distance final maante ho.
- har edge ka cost same ho to BFS hop likhti hai, aur pehli visit shortest hoti hai. Costs alag hon to Dijkstra chhota distance pehle nikalta hai aur edge ko tabhi relax karta hai jab naya total chhota ho. Negative weight is code ka case nahi hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Unweighted graph mein `0` se `3` ke do raaste kaun se hain, aur dono ke hop kitne hain?

:::answer
`0`, `3` se shuru karo. Dijkstra wali yeh pehli-pop wali soch unhi pe tikti hai: jab aap queue se sabse chhota `d` nikalte ho aur woh `dist[u]` se match karta hai, us node ka distance final maante ho. Negative edge baad mein kisi door ke raaste ko sasta kar sakta hai, us node ke "final" hone ke baad bhi. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `dist` mein `-1` ka matlab kya hai, aur `3` pehli baar kis node se `2` banta hai?

:::answer
`dist`, `-1`, `3`, `2` se shuru karo. `if (d != dist[u]) continue;` purani entry ko chhodta hai. Jab queue se pair nikle aur uska `d` ab `dist[u]` ke barabar na ho, matlab us node ka behtar distance baad mein mil chuka hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Doosri baar `2` se `3` dikhe to code distance kyun nahi badalta?

:::answer
`2`, `3` se shuru karo. Unweighted graph pe BFS distance kyun likhta hai, aur pehli visit shortest kyun hoti hai? Weight aane pe Dijkstra edge ko relax kaise karta hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. Weighted graph mein `3` ka cost `2` kis path se aata hai? `0-2-3` ka total kya hai?

:::answer
`3`, `2`, `0-2-3` se shuru karo. --- title: Shortest Path slug: shortest-path section: dsa description: BFS distance on an unweighted graph, and Dijkstra on a tiny weighted graph. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. Dijkstra node `3` ko node `2` se pehle queue se kyun nikalta hai?

:::answer
`3`, `2` se shuru karo. `BfsDistance` do numbers print karta hai: `dist[3]` phir `dist[1]`. `DijkstraDemo` do numbers print karta hai: `dist[3]` phir `dist[2]`. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `d != dist[u]` wali line kis purani entry ko chhodti hai?

:::answer
`d != dist[u]` se shuru karo. `if (d != dist[u]) continue;` purani entry ko chhodta hai. Jab queue se pair nikle aur uska `d` ab `dist[u]` ke barabar na ho, matlab us node ka behtar distance baad mein mil chuka hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. Node `2` pe hop count `1` aur Dijkstra `4` kyun kehte hain?

:::answer
`2`, `1`, `4` se shuru karo. Unweighted graph pe BFS distance kyun likhta hai, aur pehli visit shortest kyun hoti hai? Weight aane pe Dijkstra edge ko relax kaise karta hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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
