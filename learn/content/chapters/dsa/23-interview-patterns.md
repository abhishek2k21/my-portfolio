---
title: Interview Patterns
slug: interview-patterns
section: dsa
description: Pick two pointers or a window from the shape of the problem, and a small clue-to-tool map.
tags: [patterns, interviews]
---

## Introduction

Pattern us shape ka naam hai jo aap pehle solve kar chuke ho. Interview mein naya sawal aksar purani shape pe baitha hota hai. Pehla kaam loop likhna nahi hai. Pehla kaam clue padhna hai, phir us clue ka tool naam lena hai. Tool woh chapter hai jahan yeh shape pehli baar code bani thi.

Abhishek, aap Two Pointers, Sliding Window, Binary Search, Stack, Graphs BFS/DFS, Shortest Path, Tries, aur Dynamic Programming padh chuke ho. Backtracking bhi ab pichhle chapter mein hai. Is chapter mein nayi data structure nahi aati. Do solved sketches hain, dono ek hi file mein. Teesri file ek chhota map hai: clue ka string andar, tool ka naam bahar.

Pehli sketch sorted array `1, 2, 4, 7` hai. Target `6` hai. Two pointers indexes `1` aur `2` pe rukte hain. Wahan values `2` aur `4` hain. Print `two-pointers 1+2` hai. Index print hota hai, value nahi. Doosri sketch array `2, 1, 5, 1, 3` pe length `3` ki window hai. Best sum `9` hai. Woh window `5, 1, 3` hai. Print `sliding-window 9` hai.

Map teen clues ko teen tools pe le jaata hai. `sorted-pair` ka tool two pointers hai. `prefix-word` ka tool trie hai. `shortest-hops` ka tool bfs hai. Code mein chautha clue bhi hai, `k-window`, jo sliding window return karta hai. `main` use print nahi karti. Teen lines wahi hain jo `main` call karti hai.

## 1. Name the shape first

:::company
name: IRCTC
hi: IRCTC ka restaurant id se menu dhoondh hai. Clue se tool ka naam bhi ek lookup hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC as system like IRCTC's can look up a restaurant by id. A clue-to-tool name is the same kind of lookup. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Clue lookup
subtitle: Jaise IRCTC ek id se kitchen dhundhe
nodes: Clue | Map | Tool
captions: key | lookup | name
pill: ok | ready
step: 1. Clue aati hai | Sorted pair ka clue two pointers hai | focus: 0
step: 2. Naam milta hai | Prefix ka clue trie hai, hops ka clue bfs hai | focus: 1
step: 3. Tool | "Clue lookup" mein Tool aakhri stop hai, Map ke baad. Neeche likha "name" batata hai ki is stop pe kya dekhna hai: Tool ka matlab yahan name hai. | focus: 2
:::

### 1.1 Clue then tool

:::steps
title: Clue then tool
subtitle: Jaise Clue then tool ko chhote example se trace karo
nodes: ca | cat | car | tool
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ca | Clue woh chhota hissa hai jo sawal ke sentence mein chhupa hai. | focus: 0
step: 2. cat | Sorted array aur do numbers ka target sum ho, to clue pair hai, tool two pointers hai. | focus: 1
step: 3. car | Yeh Two Pointers wale chapter ki shape hai. | focus: 2
step: 4. tool | K continuous numbers ka sum ho, to clue window hai, tool sliding window hai. | focus: 3
:::

Clue woh chhota hissa hai jo sawal ke sentence mein chhupa hai. Sorted array aur do numbers ka target sum ho, to clue pair hai, tool two pointers hai. Yeh Two Pointers wale chapter ki shape hai. K continuous numbers ka sum ho, to clue window hai, tool sliding window hai. Woh Sliding Window wale chapter ki shape hai.

Word ki shuruaat poochi jaaye, jaise "kaun se words `ca` se shuru hote hain", to clue prefix hai. Tool trie hai. Tries wale chapter mein `cat` aur `car` ne `ca` share kiya tha, aur `ca` khud stored word nahi tha. Wahi farak yahan kaam aata hai. Graph mein har edge ek jaisi ho aur sawal ho "kam se kam kitni edges", to clue shortest hops hai. Tool BFS hai. Graphs BFS/DFS aur Shortest Path mein queue level by level chalti thi.

PatternMap yahi aadat code mein likhta hai. Method `tool` ek string leti hai. `sorted-pair` pe woh `two pointers` return karti hai. `k-window` pe `sliding window`. `prefix-word` pe `trie`. `shortest-hops` pe `bfs`. Koi aur string ho to woh `restate the clue` return karti hai. `main` teen calls karti hai, isliye teen lines aati hain: `two pointers`, phir `trie`, phir `bfs`.

Map ko yaad karne ki list mat banao jab tak har naam ke peeche ek chhota example na ho. Sorted pair ka example agle section ka `1, 2, 4, 7` hai. Window ka example `2, 1, 5, 1, 3` hai. Trie ka example `cat` aur `car` hai. BFS ka example kuch sheher hain jinme har sadak ek hop hai. Example ke bina naam interview mein nahi tikta.

### 1.2 Do not start coding blind

Notebook ki pehli line clue honi chahiye, doosri line tool ka naam, teesri line woh loop jo us chapter mein thi. PatternPick isi order ko print mein rakhta hai. Pehle `two-pointers`, phir indexes. Agli line pe `sliding-window`, phir best sum. Naam answer se pehle hai. Yeh chhoti aadat badi nested loop se bachati hai.

Sorted array pe do nested loops bhi pair dhoondh lenge. `1` ko `2`, `4`, aur `7` se jodenge, phir `2` ko aage walon se. Target `6` mil jaayega. Kaam ho jaayega aur shape chhup jaayegi. Interviewer ne sorted isliye diya tha taaki do ends se andar aao. Andar aane wala loop Two Pointers ka loop hai. Use pehle naam do, phir likho.

Window pe bhi har block ko zero se jod sakte ho. Length `3` ki har window ka sum alag se nikal jaayega. Sahi best `9` mil sakta hai. Sliding Window wala tarika ek running sum rakhta hai, naya number jodta hai, bahar gaya hua number ghatata hai. Pattern ka naam yahi hai. Andha code sahi jawab de bhi de, to agla sawal, jahan `k` bada ho, phir se atak jaayega.

Isliye section 2 mein pehle numbers haath se chalte hain, phir poori file aati hai. File ko pehli baar dekh kar loop mat uthao. Pehle bolo: yeh sorted pair hai, yeh fixed window hai. Phir code mein wahi do hisse dhoondo.

## 2. Two solved sketches

:::company
name: Uber
hi: Uber ka order line purana order hata kar naya order jod hai. Yeh queue jaisa slide hai. Yeh khule mein dikhta hai: rider trip maangta hai aur paas ka driver accept karta hai.
en: Uber drops the order that leaves a short line and add the order that arrives. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Order line
subtitle: Jaise Uber ki order queue aage sarke
nodes: Leave | Line | Arrive
captions: old | window | new
pill: ok | ready
step: 1. Pehli line | Teen orders ka sum 8 hai, window 2, 1, 5 | focus: 0
step: 2. Slide | 2 nikalta hai aur 3 aata hai, best sum 9 hota hai | focus: 1
step: 3. Arrive | "Order line" mein Arrive aakhri stop hai, Line ke baad. Neeche likha "new" batata hai ki is stop pe kya dekhna hai: Arrive ka matlab yahan new hai. | focus: 2
:::

### 2.1 Sorted pair

:::steps
title: Sorted pair
subtitle: Jaise Sorted pair ko chhote example se trace karo
nodes: 1, 2, 4, 7 | 6 | i | 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 2, 4, 7 | Do indexes chahiye jinpar values ka jod ho. | focus: 0
step: 2. 6 | left pe se shuru hota hai. | focus: 1
step: 3. i | Milne pe yeh string indexes se banegi. | focus: 2
step: 4. 0 | Right value badi hai, isliye ek kadam left aata hai. | focus: 3
:::

Array `1, 2, 4, 7` sorted hai. Target `6` hai. Do indexes chahiye jinpar values ka jod `6` ho. `i` left pe `0` se shuru hota hai. `j` right pe `a.length - 1` se, yaani `3`. `pair` shuru mein `"none"` hai. Milne pe yeh string indexes se banegi.

Pehla jod `a[0] + a[3] = 1 + 7 = 8`. `8` target se bada hai. Right value badi hai, isliye `j` ek kadam left aata hai. Ab `j = 2`, value `4`.

Doosra jod `1 + 4 = 5`. `5` target se chhota hai. Left value chhoti hai, isliye `i` ek kadam right jaata hai. Ab `i = 1`, value `2`.

Teesra jod `2 + 4 = 6`. Target mil gaya. `pair = i + "+" + j`, yaani `"1+2"`. `break` loop ko rok deta hai. `i < j` ab aur nahi chalna.

Print `two-pointers 1+2` hai. `1` aur `2` indexes hain. Values `a[1]` aur `a[2]` hain, yaani `2` aur `4`. In dono ko print samajh loge to match toot jaayega. Code `i` aur `j` ko string mein jodta hai, `a[i]` ko nahi.

Move ka reason sorted hona hai. Jod chhota hai to left ko badhao, kyunki left hi chhoti value hai. Jod bada hai to right ko ghatao, kyunki right hi badi value hai. Dono pointers beech mein milte hain. Yeh Two Pointers wale chapter ka pair hai. Palindrome wahan do ends se letters milata tha. Yahan do ends se numbers ka jod milta hai. Shape wahi hai: ek index left, ek index right, har kadam pe ek taraf chalne ka faisla.

Agar target `3` hota, to `1 + 2 = 3` indexes `0` aur `1` pe milta. Agar target `100` hota, to pointers beech mein mil jaate aur `pair` `"none"` rehta. Demo ka target `6` hai, isliye `"none"` screen pe nahi aata. Variable phir bhi hai, taaki na milne ki jagah khali na rahe.

### 2.2 Fixed window

Doosra array `2, 1, 5, 1, 3` hai. `k = 3`. Window ki length fixed hai. Teen continuous numbers ka sum chahiye, aur un sums mein sabse bada. Yeh "fixed window" hai. Window ka size beech mein nahi badalta.

Pehle teen numbers ka sum seedha banta hai. `t = 0, 1, 2` pe `sum = 2 + 1 + 5 = 8`. `best` bhi `8` hai. Yeh window indexes `0` se `2` tak hai.

Ab window ek kadam right sarakti hai. Naya number `b[3] = 1` andar aata hai. Purana number `b[0] = 2` bahar jaata hai. Code `sum += b[t] - b[t - k]` likhta hai. `t = 3` pe `k = 3`, isliye `t - k = 0`. `sum = 8 + 1 - 2 = 7`. `7` best se chhota hai, `best` `8` rehta hai. Yeh window `1, 5, 1` hai.

`t = 4` pe naya number `b[4] = 3` hai. Bahar jaane wala `b[1] = 1` hai. `sum = 7 + 3 - 1 = 9`. `9` best se bada hai, `best = 9`. Yeh window `5, 1, 3` hai. Loop khatam, kyunki array ki length `5` hai aur `t` uske barabar ho chuka hai.

Teen windows ke sums `8`, `7`, aur `9` hain. Sabse bada `9` hai. Print `sliding-window 9` hai. Yahan `9` value hai, index nahi. Upar wali line indexes print karti thi. Neeche wali line sum print karti hai. Dono ko ek format mat samajhna. Har line ka pehla word tool ka naam hai. Uske baad us tool ka jawab hai.

```java PatternPick.java run
public class PatternPick {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 4, 7};
        int i = 0, j = a.length - 1, target = 6;
        String pair = "none";
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) { pair = i + "+" + j; break; }
            if (sum < target) i++;
            else j--;
        }
        System.out.println("two-pointers " + pair);
        int[] b = {2, 1, 5, 1, 3};
        int k = 3, sum = 0;
        for (int t = 0; t < k; t++) sum += b[t];
        int best = sum;
        for (int t = k; t < b.length; t++) {
            sum += b[t] - b[t - k];
            if (sum > best) best = sum;
        }
        System.out.println("sliding-window " + best);
    }
}
```

**Expected output**

```output
two-pointers 1+2
sliding-window 9
```

File ke upar wala hissa sorted pair hai. Neeche wala hissa window hai. Dono `main` mein ek ke baad ek hain. Beech mein koi method split nahi. Padhte waqt `pair` wali while ko section 2.1 se milao, aur `best` wali for ko section 2.2 se milao. Pehli print indexes `1+2` hai. Doosri print sum `9` hai.

`b[t] - b[t - k]` ek hi expression mein do kaam karta hai. `b[t]` naya right hai. `b[t - k]` woh left hai jo window se bahar chala gaya. Length `k` constant hai, isliye bahar jaane wala index `t - k` hai. `k` badlega to yahi expression naya size sambhal lega. Demo mein `k` `3` hai.

## 3. A pocket list

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Google Maps suggests products from a prefix. In public, a person searches a place and the map draws a route.
:::

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: route har sadak ko ek hop maan kar kam se kam hops nikal hai.
en: Zomato counts each road as one hop and look for the fewest hops. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Prefix and hops
subtitle: Jaise Google Maps prefix se product suggest kare
nodes: Prefix | Trie | Hops
captions: ca | words | roads
pill: ok | ready
step: 1. Prefix word | cat aur car trie mein ca share karte hain | focus: 0
step: 2. Shortest hops | Ola jaisi ek-hop sadak pe bfs kam se kam edges deta hai | focus: 1
step: 3. Hops | "Prefix and hops" mein Hops aakhri stop hai, Trie ke baad. Neeche likha "roads" batata hai ki is stop pe kya dekhna hai: Hops ka matlab yahan roads hai. | focus: 2
:::

### 3.1 Four clues

:::steps
title: Four clues
subtitle: Jaise Four clues ko chhote example se trace karo
nodes: tool | sorted-pair | k-window | k
captions: shuru | check | result | edge
pill: ok | trace
step: 1. tool | PatternMap ki method chaar clues jaanti hai. | focus: 0
step: 2. sorted-pair | Paanchvi string pe woh "restate the clue" kehti hai. | focus: 1
step: 3. k-window | Array sorted hai aur do indexes ka jod target ke barabar chahiye. | focus: 2
step: 4. k | PatternPick ka upar wala hissa yahi hai. | focus: 3
:::

PatternMap ki `tool` method chaar clues jaanti hai. Paanchvi string pe woh "restate the clue" kehti hai. Chaar clues yeh hain.

`sorted-pair`. Array sorted hai aur do indexes ka jod target ke barabar chahiye. Tool two pointers hai. PatternPick ka upar wala hissa yahi hai. Chapter Two Pointers.

`k-window`. Continuous `k` numbers ka sum, ya us jaisa fixed block. Tool sliding window hai. PatternPick ka neeche wala hissa yahi hai. Chapter Sliding Window. `main` is clue ko print nahi karti. Method use return karti hai agar aap `tool("k-window")` call karo. Return text `sliding window` hoga.

`prefix-word`. Kai words hain aur sawal unki shuruaat ka hai. Tool trie hai. Chapter Tries. `cat` aur `car` ka shared `ca`, search ka false, starts ka true, aur prefix count `2`. Jab dictionary badi ho aur prefix baar baar poocha jaaye, tab trie wahi tree hai.

`shortest-hops`. Graph hai, har edge ek hop hai, kam se kam hops chahiye. Tool bfs hai. Chapter Graphs BFS/DFS, aur Shortest Path wala unweighted distance. Queue pehle distance `1` ke padosiyon ko dekhti hai, phir distance `2` ko. Jo node pehli baar milta hai, wohi kam se kam hops hai.

`main` teen calls karti hai: `sorted-pair`, `prefix-word`, `shortest-hops`. Teen lines `two pointers`, `trie`, aur `bfs` hain. `k-window` code mein hai aur output mein nahi. Use padhna, print mein dhundhna nahi.

In chaar ke alawa teen tools aapke pichhle chapters se hain. Unhe isi pocket mein rakho, nayi file ke bina.

Binary search tab, jab array sorted ho aur ek value ya ek boundary chahiye. "Kya `4` is array mein hai?" PatternPick wala pair nahi hai. Pair do numbers ka jod hai. Ek number dhoondhna half range phenkne ka kaam hai. Mid dekho, target chhota ho to left aadha rakho, bada ho to right aadha rakho. Chapter Binary Search. Sorted hona shared clue hai. Doosra hissa faisla karta hai: ek value ho to binary search, do ends ka jod ho to two pointers.

Stack tab, jab aakhri khuli cheez pehle band honi chahiye. Brackets `([])` sahi hain. `([)]` galat hain, kyunki `[` abhi khula hai aur `)` pehle aa gaya. Next greater element bhi isi "baad wala, pehle niklo" shape pe tha. Chapter Stack. Queue ka order ulta hai. Stack mein latest pehle aata hai.

Dynamic programming tab, jab bada jawab chhote jawabon ka jod ya best ho, aur wahi chhota jawab dohraye. Stairs pe `ways(4)` ki value `5` thi, `ways(3)` aur `ways(2)` se. Knapsack pe capacity `5` ka best `7` tha, do items ek ek baar. Chapter Dynamic Programming. Count of ways ho, ya best value ho, aur chhota sawal baar baar aaye, to use store karo. Overlap na ho to recursion kaafi ho sakti hai. Overlap ho to store wala chapter kholo.

BFS upar wale clue mein aa chuka hai. Trie bhi. Unhe doosri baar isliye yaad karo kyunki map ki line aur chapter ka example alag cheezein nahi hain. `shortest-hops` wahi BFS hai jo graph chapter mein level print karti thi. `prefix-word` wahi trie hai jo `ca` ko word nahi maanti thi aur prefix maanti thi.

```java PatternMap.java run
public class PatternMap {
    static String tool(String clue) {
        if (clue.equals("sorted-pair")) return "two pointers";
        if (clue.equals("k-window")) return "sliding window";
        if (clue.equals("prefix-word")) return "trie";
        if (clue.equals("shortest-hops")) return "bfs";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(tool("sorted-pair"));
        System.out.println(tool("prefix-word"));
        System.out.println(tool("shortest-hops"));
    }
}
```

**Expected output**

```output
two pointers
trie
bfs
```

`equals` string ka text milata hai. `==` yahan mat sochna. Clue `"sorted-pair"` bilkul yahi spelling maangta hai. Extra space ho to koi `if` nahi chalegi, aur method last line pe pahunch jaayegi. Last line ka matlab agle subsection mein hai.

### 3.2 What to do when the clue is new

:::steps
title: What to do when the clue is new
subtitle: Jaise What to do when the clue is new ko chhote example se trace karo
nodes: return "restate the clue" | if | k | 1, 2, 4, 7
captions: shuru | check | result | edge
pill: ok | trace
step: 1. return "restate the clue" | Woh rukne ka instruction hai. | focus: 0
step: 2. if | Naya sentence aaya aur chaar mein se koi na bani, to ek line mein sawal ko phir se likho. | focus: 1
step: 3. k | Likhte waqt yeh words dhundo: sorted, do ends, continuous, prefix, brackets, hops, ways, best value, saare arrangements. | focus: 2
step: 4. 1, 2, 4, 7 | Restate ke baad pocket list pe wapas aao. | focus: 3
:::

`return "restate the clue"` haar nahi hai. Woh rukne ka instruction hai. Naya sentence aaya aur chaar `if` mein se koi na bani, to ek line mein sawal ko phir se likho. Likhte waqt yeh words dhundo: sorted, do ends, `k` continuous, prefix, brackets, hops, ways, best value, saare arrangements.

Restate ke baad pocket list pe wapas aao. "Sorted hai aur ek jagah dhoondhni hai" binary search hai. "Sorted hai aur do numbers ka jod hai" two pointers hai. "Har block ki length `k` hai" sliding window hai. "Words ki shuruaat" trie hai. "Kam se kam edges" BFS hai. "Matching brackets" stack hai. "Kitne tareeke" ya "best value jo chhote answers se bane" dynamic programming hai. "Saare subsets ya saare orders" backtracking hai, choose explore undo.

Agar ek line ke baad bhi naam na bane, to chaar items ka example banao aur use haath se solve karo. PatternPick ne yahi kiya hai, bas file mein. `1, 2, 4, 7` pe aapne khud pehle bada jod dekh kar right ko andar kiya. Woh move two pointers ka move hai. `2, 1, 5` se `1, 5, 1` jaate waqt aapne `2` ghata kar `1` joda. Woh move sliding window ka move hai. Haath jo kaam dohrata hai, wahi tool hai.

Nayi shape pe purana code mat chipkao. Trie ko stairs pe mat lagao. Stairs mein letters ka path nahi hai. BFS ko sorted pair pe mat lagao. Wahan graph hai hi nahi. Galat tool aksar isliye aata hai kyunki pichhla chapter abhi yaad hai. Clue ko chapter se pehle likho. Phir chapter kholo.

> Yaad rakho: pehle clue ka naam, phir tool. Sorted pair pe two pointers. Fixed `k` pe sliding window. Prefix pe trie. Shortest hops pe BFS. Chhota jawab baar baar aaye to dynamic programming. Ek value sorted array mein ho to binary search. Aakhri khula bracket pehle band ho to stack.

Pocket list lambi hoti jaayegi. Is file ki chaar lines uska chhota version hain. Baaki tools usi tarah judte hain: ek clue, ek chapter, ek chhota number jise aap pehle se jaante ho. `ways(4)` ka `5`, knapsack ka `7`, trie ka `ca`, bits wala chapter alag hai. Bit tab sochna jab sawal `AND`, set bit, ya power of two bole. Use is map mein jabran mat daalo.

## Complexity

Pattern ka naam bill batata hai. Sorted pair `1, 2, 4, 7` two pointers hai, time `O(n)`, space `O(1)`, sirf tab jab array sorted ho. Fixed window ek sum slide karti hai, time `O(n)`, space `O(1)`. Exact partner unsorted ho to map average `O(n)` time `O(n)` space. "Agla bada" stack `O(n)`. "Top k" heap `O(n log k)`. "Chhote answers ka jod" DP, stairs `O(n)`, knapsack `O(nW)`.

Galat pattern ka bill alag hai aur jawab bhi galat ho sakta hai. Unsorted pe two pointers `O(n)` time mein galat false de sakta hai. Sorted two sum pe map sahi hai par `O(n)` space bekar hai. Pehle clue, phir tool, phir bill. Khali input har pattern pe alag hai: pointers false, window `0`, map empty, DP base case. Naya clue aaye to use list mein `O(n^2)` mat likh dena. Pehle shape bolo.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Sorted pair, two pointers | `O(n)` | `O(1)` | Sorted zaroori. Unsorted pe galat. |
| Fixed or growing window | `O(n)` | `O(1) or O(k)` | Start sirf aage badhe to total `O(n)`. |
| Exact key, hash map | `O(n) average` | `O(n)` | Worst chain `O(n)`. Order nahi milta. |
| Next greater, stack | `O(n)` | `O(n)` | Har index ek baar push aur pop. |
| Top k, heap | `O(n log k)` | `O(k)` | Poora sort `O(n log n)` se sasta jab `k` chhota ho. |
| Overlapping subproblems, DP | `O(n) or O(nW)` | `O(1) to O(nW)` | Stairs do variables. Knapsack capacity wali table. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Two Sum](https://leetcode.com/problems/two-sum/). Unsorted exact pair, map. Sorted ho to two pointers.

:::answer
**Jawab:** indexes `0+1` hain. Values `2` aur `7` hain, jod `9`.

Array unsorted hai, isliye map. Index `0` pe `2` store hota hai. Index `1` pe need `9 - 7 = 2` pehle se map mein hai. Pair `0+1`. Sorted hota to do pointers chalte, yahan order ka bharosa nahi.

```java Dsa23I1.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa23I1 {
    public static void main(String[] args) {
        // unsorted exact pair: remember the index of the complement
        int[] a = {2, 7, 11, 15};
        int target = 9;
        Map<Integer, Integer> seen = new HashMap<>();
        String pair = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                pair = seen.get(need) + "+" + i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(pair);
    }
}
```

**Expected output**

```output
0+1
```

**Time and space:** Ek walk `O(n)` time hai. Map `O(n)` space hai.

**Edges:** Khali array pe `none`. Ek element complement nahi banata, `none`. Do same values target unke dugne ke barabar ho to pehla index kaam aata hai. Negative value map mein waise hi rehti hai. Sorted ho to two pointers `O(1)` extra space le sakte hain.
:::

2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/). Window `O(n)`. Clue: contiguous, no repeat.

:::answer
**Jawab:** `abcabcbb` ki lambai `3` hai. Khali string `0` hai.

`abc` lambai `3` tak jaati hai. Doosra `a` start ko purane `a` ke baad le jaata hai. Aage ke repeats `3` se upar nahi jaane dete. Window contiguous hai aur repeat nahi. Khali string mein loop nahi chalti, best `0`.

```java Dsa23I2.java run
import java.util.Arrays;
public class Dsa23I2 {
    static int length(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i);
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            best = Math.max(best, i - start + 1);
        }
        return best;
    }
    public static void main(String[] args) {
        // contiguous window, start jumps past the previous copy
        System.out.println(length("abcabcbb"));
        System.out.println(length(""));
    }
}
```

**Expected output**

```output
3
0
```

**Time and space:** Walk `O(n)` time hai. Fixed `128` slots `O(1)` space hain.

**Edges:** Khali string `0`. Ek character `1`. Saare same characters `1`. Poori unique string `n`. Unicode `128` se bahar ho to map chahiye.
:::

3. [Number of Islands](https://leetcode.com/problems/number-of-islands/). Grid graph `O(rows * cols)`. Clue: connected component.

:::answer
**Jawab:** `2` islands hain.

Grid `1 1 0 / 0 1 0 / 0 0 1`. Upar left ka `1` apne right aur neeche wale `1` se juda hai, ek component. Neeche right ka `1` alag hai, paani beech mein hai. Doosra `1` naya count hai.

```java Dsa23I3.java run
public class Dsa23I3 {
    static int islands(int[][] g) {
        int count = 0;
        for (int r = 0; r < g.length; r++) {
            for (int c = 0; c < g[0].length; c++) {
                if (g[r][c] == 1) {
                    count++;
                    clear(g, r, c);
                }
            }
        }
        return count;
    }
    static void clear(int[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return;
        g[r][c] = 0;
        clear(g, r + 1, c);
        clear(g, r - 1, c);
        clear(g, r, c + 1);
        clear(g, r, c - 1);
    }
    public static void main(String[] args) {
        // one flood fill per connected component of land
        int[][] g = {{1, 1, 0}, {0, 1, 0}, {0, 0, 1}};
        System.out.println(islands(g));
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Har cell ek baar, `O(rows * cols)` time. Recursion stack worst `O(rows * cols)` space.

**Edges:** Khali grid `0`, lekin `g[0]` tab mat padhna jab rows `0` hon. Saare `0` pe `0`. Ek `1` pe `1`. Diagonal touch is code mein alag island hai, chaar direction hi hain.
:::

4. [Course Schedule](https://leetcode.com/problems/course-schedule/). Directed cycle `O(V + E)`. Clue: prerequisites.

:::answer
**Jawab:** `[[1,0]]` pe finish true hai. `[[1,0],[0,1]]` cycle hai, false.

Pehle graph `0 → 1`. `0` ki indegree `0` hai, phir `1` khul jaati hai, dono courses dikhte hain. Doosra graph `0 → 1` aur `1 → 0`. Kisi ki indegree zero nahi rehti, queue khali, `seen` `2` nahi banata.

```java Dsa23I4.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;
public class Dsa23I4 {
    static boolean can(int n, int[][] pre) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : pre) {
            g.get(e[1]).add(e[0]);
            indeg[e[0]]++;
        }
        ArrayDeque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int seen = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            seen++;
            for (int v : g.get(u)) {
                if (--indeg[v] == 0) q.add(v);
            }
        }
        return seen == n;
    }
    public static void main(String[] args) {
        // a course can be taken only after its prerequisites, unless a cycle remains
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

**Time and space:** Kahn ka walk `O(V + E)` time hai. Indegree aur list `O(V + E)` space hain.

**Edges:** Koi prerequisite na ho to sab indegree `0`, true. Ek course pe true. Do courses ek doosre pe depend karein to false. Duplicate edge indegree ko extra badha sakti hai, use ek baar hi gino.
:::

5. [Merge Intervals](https://leetcode.com/problems/merge-intervals/). Sort `O(n log n)` phir ek walk. Clue: overlap.

:::answer
**Jawab:** merged intervals `1-6`, `8-10`, aur `15-18` hain.

Sort ke baad `[1,3]` aur `[2,6]` overlap karte hain, end `6`. `[8,10]` `6` ke baad shuru hota hai, naya tukda. `[15,18]` bhi alag hai. Overlap ka clue yahi chubhta hua start hai.

```java Dsa23I5.java run
import java.util.Arrays;
public class Dsa23I5 {
    public static void main(String[] args) {
        // sort by start, then extend the end while the next start overlaps
        int[][] a = {{1, 3}, {2, 6}, {8, 10}, {15, 18}};
        Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));
        int start = a[0][0], end = a[0][1];
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] <= end) end = Math.max(end, a[i][1]);
            else {
                if (out.length() > 0) out.append(' ');
                out.append(start).append('-').append(end);
                start = a[i][0];
                end = a[i][1];
            }
        }
        if (out.length() > 0) out.append(' ');
        out.append(start).append('-').append(end);
        System.out.println(out);
    }
}
```

**Expected output**

```output
1-6 8-10 15-18
```

**Time and space:** Sort `O(n log n)` time hai. Walk `O(n)` hai. Extra space `O(1)` hai output ke alawa.

**Edges:** Khali list pe `a[0]` mat padhna. Ek interval wahi rehta hai. Touch `[1,3]` aur `[3,4]` is `<=` pe mil jaate hain. Duplicate same interval ek hi rehta hai.
:::

6. [Binary Search](https://leetcode.com/problems/binary-search/). Sorted exact value `O(log n)`. Unsorted pe mat lagaana.

:::answer
**Jawab:** `9` index `4` pe hai. `2` maujood nahi, `-1`.

Array `-1, 0, 3, 5, 9, 12`. Mid shuru mein `3` ya `5` ke aas-paas hai, `9` usse bada hai, right aadha rehta hai. `9` milta hai index `4`. `2` `0` aur `3` ke beech mein gayab hai, pointers cross ho jaate hain, `-1`.

```java Dsa23I6.java run
public class Dsa23I6 {
    static int find(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // sorted exact value, half the range falls away each step
        int[] a = {-1, 0, 3, 5, 9, 12};
        System.out.println(find(a, 9));
        System.out.println(find(a, 2));
    }
}
```

**Expected output**

```output
4
-1
```

**Time and space:** Sorted exact value `O(log n)` time hai. Extra space `O(1)` hai.

**Edges:** Khali array `hi = -1`, loop nahi, `-1`. Ek element match ho to `0`, warna `-1`. Unsorted pe yeh half rakhna galat hai. Duplicate `9` pe pehla mid jo barabar ho wahi index hai, leftmost ka promise nahi.
:::

7. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). Count plus heap `O(n log k)`. Clue: top k.

:::answer
**Jawab:** top `2` frequent `1` aur `2` hain.

`1` teen baar, `2` do baar, `3` ek baar. Min-heap size `2` se badi ho to sabse kam frequency nikal jaati hai, `3` bahar. Bache `1` aur `2`. Frequency se sort karke print `1 2`.

```java Dsa23I7.java run
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
public class Dsa23I7 {
    public static void main(String[] args) {
        // keep a min-heap of size k by frequency
        int[] a = {1, 1, 1, 2, 2, 3};
        int k = 2;
        Map<Integer, Integer> count = new HashMap<>();
        for (int v : a) count.merge(v, 1, Integer::sum);
        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(x[1], y[1]));
        for (Map.Entry<Integer, Integer> e : count.entrySet()) {
            pq.add(new int[]{e.getKey(), e.getValue()});
            if (pq.size() > k) pq.poll();
        }
        List<int[]> top = new ArrayList<>();
        while (!pq.isEmpty()) top.add(pq.poll());
        top.sort((x, y) -> y[1] == x[1] ? Integer.compare(x[0], y[0]) : Integer.compare(y[1], x[1]));
        System.out.println(top.get(0)[0] + " " + top.get(1)[0]);
    }
}
```

**Expected output**

```output
1 2
```

**Time and space:** Count `O(n)`. Heap `O(n log k)` time hai. Heap `O(k)` space hai.

**Edges:** `k = 1` pe sirf `1`. Khali array pe heap khali, `k` elements nahi. Saari frequencies barabar hon to tie value se toot-ti hai. Duplicate values count mein judte hain, alag entries nahi rehte.
:::

8. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). DP `O(n)` `O(1)`. Clue: previous answers add.

:::answer
**Jawab:** `n = 3` pe `3` raaste hain. `n = 1` pe `1` raasta hai.

`ways(1) = 1`, `ways(2) = 2`, `ways(3) = 2 + 1 = 3`. Raaste `1+1+1`, `1+2`, aur `2+1`. Clue yeh hai ki bada jawab pichle do chhote jawabon ka jod hai. Do variables poori table ki jagah kaafi hain.

```java Dsa23I8.java run
public class Dsa23I8 {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // previous answers add: ways(3) is ways(2) + ways(1)
        System.out.println(ways(3));
        System.out.println(ways(1));
    }
}
```

**Expected output**

```output
3
1
```

**Time and space:** DP `O(n)` time aur `O(1)` space hai.

**Edges:** `n = 1` aur `n = 2` base hain. `n = 0` is code mein `0`. Negative loop se pehle return ho jaata hai. Overlap na ho to store ki zaroorat kam padti hai, yahan `ways(1)` do branches mein dohraata hai.
:::

## Summary

- **1. Name the shape first.** Clue woh chhota hissa hai jo sawal ke sentence mein chhupa hai.
- **2. Two solved sketches.** Do indexes chahiye jinpar values ka jod `6` ho.
- **3. A pocket list.** PatternMap ki `tool` method chaar clues jaanti hai.
- pehle clue ka naam, phir tool. Sorted pair pe two pointers. Fixed `k` pe sliding window. Prefix pe trie. Shortest hops pe BFS. Chhota jawab baar baar aaye to dynamic programming. Ek value sorted array mein ho to binary search. Aakhri khula bracket pehle band ho to stack.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Array `1, 2, 4, 7` aur target `6` pe `i` aur `j` kaun se indexes pe rukte hain? Wahan values kya hain? Print mein `1+2` indexes hain ya values?

:::answer
**Jawab:** `i` aur `j` indexes `1` aur `2` pe rukte hain. Wahan values `2` aur `4` hain. Print `1+2` indexes hai, values nahi.

Pehle `1+7 = 8`, `j` ghata. Phir `1+4 = 5`, `i` badha. Phir `2+4 = 6`, indexes `1` aur `2`. Code `i + "+" + j` likhta hai, `a[i]` nahi.

```java Dsa23Q1.java run
public class Dsa23Q1 {
    public static void main(String[] args) {
        // the printed 1+2 is the indexes, while 2 and 4 are the values
        int[] a = {1, 2, 4, 7};
        int i = 0, j = a.length - 1, target = 6;
        String pair = "none";
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) { pair = i + "+" + j; break; }
            if (sum < target) i++;
            else j--;
        }
        System.out.println(i);
        System.out.println(j);
        System.out.println(a[i]);
        System.out.println(a[j]);
        System.out.println(pair);
    }
}
```

**Expected output**

```output
1
2
2
4
1+2
```

**Time and space:** Sorted pair `O(n)` time hai aur do indexes `O(1)` space hain.

**Edges:** Target `3` indexes `0` aur `1` pe milta hai, values `1` aur `2`. Target `100` pe pair `none` rehta hai. Ek element pe `i < j` false, loop nahi. Khali array pe `j = -1`, use mat chalana. Duplicate values ho to pehla match ruk jaata hai.
:::

2. Pehla jod `8` hone pe `j` kyun ghatta hai, aur doosra jod `5` hone pe `i` kyun badhta hai?

:::answer
**Jawab:** pehla jod `8` target `6` se bada hai, isliye `j` `3` se `2` ho jaata hai. Doosra jod `5` chhota hai, isliye `i` `0` se `1` ho jaata hai.

`a[3]` value `7` badi hai, right ko ghatao. `a[0]` value `1` chhoti pad jaati hai jab saath wala `4` ho, left ko badhao. Sorted hone ki wajah se yeh direction safe hai.

```java Dsa23Q2.java run
public class Dsa23Q2 {
    public static void main(String[] args) {
        // too big moves j left; too small moves i right
        int[] a = {1, 2, 4, 7};
        int i = 0, j = 3, target = 6;
        int first = a[i] + a[j];
        j--;
        int second = a[i] + a[j];
        i++;
        System.out.println(first);
        System.out.println(j);
        System.out.println(second);
        System.out.println(i);
    }
}
```

**Expected output**

```output
8
2
5
1
```

**Time and space:** Do kadam `O(1)` hain. Poora pair `O(n)` time aur `O(1)` space hai.

**Edges:** Jod barabar ho to koi pointer nahi hilta, `break`. Ek element pe yeh do sums hain hi nahi. Khali array pe index `3` hai hi nahi. Negative target pe `j` jaldi ghatega agar values positive hon.
:::

3. Window `2, 1, 5`, phir `1, 5, 1`, phir `5, 1, 3` ke sums kya hain? Best `9` kaun si window hai?

:::answer
**Jawab:** sums `8`, `7`, aur `9` hain. Best `9` window `5, 1, 3` hai.

`2+1+5 = 8`. Slide `8+1-2 = 7`, window `1, 5, 1`. Slide `7+3-1 = 9`, window `5, 1, 3`. `9` teeno mein sabse bada hai.

```java Dsa23Q3.java run
public class Dsa23Q3 {
    public static void main(String[] args) {
        // the best 9 is the last window, 5 + 1 + 3
        int[] b = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = b[0] + b[1] + b[2];
        System.out.println(sum);
        sum += b[3] - b[0];
        System.out.println(sum);
        sum += b[4] - b[1];
        System.out.println(sum);
        System.out.println(b[2] + "," + b[3] + "," + b[4]);
    }
}
```

**Expected output**

```output
8
7
9
5,1,3
```

**Time and space:** Slides `O(n)` time aur `O(1)` space hain.

**Edges:** `k = 1` pe har element khud window hai. `k` length ke barabar ho to ek hi sum. Khali array pe pehli window nahi banti. Negative numbers pe bhi pehli window se seed karo, zero se nahi.
:::

4. `t = 4` pe code kaun sa number jodta hai aur kaun sa ghatata hai?

:::answer
**Jawab:** `t = 4` pe code `3` jodta hai aur `1` ghatata hai.

`b[4] = 3` naya right hai. `t - k = 1`, `b[1] = 1` purana left hai jo window se bahar jaata hai. `7 + 3 - 1 = 9`.

```java Dsa23Q4.java run
public class Dsa23Q4 {
    public static void main(String[] args) {
        // t - k is the index that leaves when t arrives
        int[] b = {2, 1, 5, 1, 3};
        int t = 4, k = 3;
        System.out.println(b[t]);
        System.out.println(b[t - k]);
    }
}
```

**Expected output**

```output
3
1
```

**Time and space:** Ek slide `O(1)` time aur `O(1)` space hai.

**Edges:** `t = 3` pe add `1` aur subtract `2` hota, `t - k = 0`. `k = 1` pe subtract `b[t - 1]` hai. Khali array pe index `4` hai hi nahi. Negative `b[t]` bhi add hota hai, rule nahi badalta.
:::

5. `tool("sorted-pair")`, `tool("prefix-word")`, aur `tool("shortest-hops")` kya return karte hain?

:::answer
**Jawab:** return `two pointers`, `trie`, aur `bfs` hain.

`sorted-pair` do ends ka jod hai, two pointers. `prefix-word` shuruat ka sawal hai, trie. `shortest-hops` har edge ek hop, bfs. Teeno `main` ki lines yahi hain.

```java Dsa23Q5.java run
public class Dsa23Q5 {
    static String tool(String clue) {
        if (clue.equals("sorted-pair")) return "two pointers";
        if (clue.equals("k-window")) return "sliding window";
        if (clue.equals("prefix-word")) return "trie";
        if (clue.equals("shortest-hops")) return "bfs";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // three clues from main, three tool names
        System.out.println(tool("sorted-pair"));
        System.out.println(tool("prefix-word"));
        System.out.println(tool("shortest-hops"));
    }
}
```

**Expected output**

```output
two pointers
trie
bfs
```

**Time and space:** Teen string checks `O(1)` time aur `O(1)` extra space hain.

**Edges:** Anjaan clue `restate the clue` return karta hai. Khali string bhi wahi. `k-window` method mein hai aur in teen calls mein nahi. Duplicate call same string dubara deti hai.
:::

6. `k-window` method mein hai. `main` use print kyun nahi karti, aur return text kya hoga agar call kiya jaaye?

:::answer
**Jawab:** `main` `k-window` print nahi karti kyunki woh teen calls `sorted-pair`, `prefix-word`, aur `shortest-hops` hain. Call karo to text `sliding window` hai.

Method mein `if` maujood hai. `main` use chhedti nahi, isliye output ki teen lines mein yeh naam nahi aata. Return fixed string hai, array ka sum nahi.

```java Dsa23Q6.java run
public class Dsa23Q6 {
    static String tool(String clue) {
        if (clue.equals("sorted-pair")) return "two pointers";
        if (clue.equals("k-window")) return "sliding window";
        if (clue.equals("prefix-word")) return "trie";
        if (clue.equals("shortest-hops")) return "bfs";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // main prints three other clues, so k-window stays unprinted
        String[] printed = {"sorted-pair", "prefix-word", "shortest-hops"};
        boolean shown = false;
        for (String clue : printed) if (clue.equals("k-window")) shown = true;
        System.out.println(tool("k-window"));
        System.out.println(shown);
    }
}
```

**Expected output**

```output
sliding window
false
```

**Time and space:** Ek equals check `O(1)` time aur `O(1)` space hai.

**Edges:** Galat spelling `k window` ho to `restate the clue`. Khali clue bhi wahi. `k-window` do baar call karo to dono baar same text. Case farak kare `K-window` match nahi karega.
:::

7. Sorted array mein sirf yeh poochha jaaye ki `4` maujood hai. Two pointers ki jagah kaun sa tool aur kaun sa chapter?

:::answer
**Jawab:** tool binary search hai, chapter Binary Search. `4` index `2` pe hai.

Sawal ek value ka hai, do numbers ke jod ka nahi. Array sorted hai. Mid `2` ya `4` ke aas-paas aata hai aur `4` barabar milta hai. Two pointers pair ke liye the, yahan ek number dhoondhna half range phenkne ka kaam hai.

```java Dsa23Q7.java run
public class Dsa23Q7 {
    static int find(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // one sorted value is binary search, not a two-pointer pair
        int[] a = {1, 2, 4, 7};
        System.out.println(find(a, 4));
        System.out.println("binary search");
    }
}
```

**Expected output**

```output
2
binary search
```

**Time and space:** Binary search `O(log n)` time aur `O(1)` space hai.

**Edges:** `4` na ho to `-1`. Ek element `4` ho to index `0`. Khali array `-1`. Unsorted array pe binary search mat lagana. Duplicate `4` jo bhi mid pehle barabar ho wahi dega.
:::

## Assignment

Teen interview sentences likho, har ek ke neeche tool ka naam, chapter ka naam, aur ek chhota number ya word jo us chapter se aata hai. Pehli sentence: sorted array mein ek value dhoondhni hai. Tool binary search hona chahiye, example ke taur pe array `1, 2, 4, 7` mein `4` ka index. Doosri sentence: brackets `([])` sahi hain aur `([)]` galat hain. Tool stack hona chahiye. Teesri sentence: words `cat`, `car`, `dog` mein se `ca` se shuru hone wale kitne hain. Tool trie hona chahiye, ginti `2`.

Phir do aur sentences apne shabdon mein likho. Ek stairs: `n = 4` pe tareeke kitne hain, tool dynamic programming, jawab `5`. Ek graph: har sadak ek hop hai, ghar se office kam se kam hops mein, tool BFS. Aakhri paragraph mein likho ki PatternPick ki pehli line indexes `1` aur `2` kyun print karti hai, values `2` aur `4` kyun nahi, aur doosri line `9` kaun si teen numbers ka sum hai. Nayi Java file mat banana. Paanch sentences aur woh aakhri paragraph assignment hain.

## Q&A

:::qa
Interview mein pattern choose karne ka pehla kadam kya hai?
---
Pehle clue ka naam likho. Sorted pair, fixed window, prefix, shortest hops, brackets, ya repeated smaller answer. Naam ke bina loop shuru mat karo. PatternPick ki print bhi tool ka naam pehle rakhti hai, `two-pointers 1+2` aur `sliding-window 9`.

Phir us naam ka chapter kholo. Two Pointers, Sliding Window, Tries, Graphs BFS/DFS, Stack, Binary Search, ya Dynamic Programming. Chapter ki chhoti file wahi loop hai. Naya sawal us loop ki copy hai, nayi language nahi. Agar naam na bane to PatternMap wali last line maano: clue ko ek sentence mein phir se likho.
:::

:::qa
Sorted array pe two pointers aur binary search mein se kaun sa tool kab hai?
---
Dono tools sorted array maangte hain. Faisla dusre hisse se hota hai. Ek value dhoondhni ho, ya pehli jagah jahan condition badle, to binary search hai. Aap mid pe jaate ho aur aadha range chhodte ho. Chapter Binary Search yahi hai.

Do indexes chahiye jinka jod target ho, to two pointers hain. Left aur right se shuru karo. Jod chhota ho to left badhao. Jod bada ho to right ghatao. PatternPick mein `1 + 7` bada tha, `1 + 4` chhota tha, `2 + 4` target `6` tha. Indexes `1` aur `2` hain. Yeh pair wala clue hai, "kya `4` maujood hai" wala clue nahi.
:::

:::qa
Fixed window mein running sum poora sum dobara kyun nahi banata?
---
Window ki length `k` constant hai. Ek kadam right jaane pe ek naya number andar aata hai aur ek purana bahar jaata hai. Baaki numbers wahi rehte hain. Unhe zero se phir jodna wahi kaam dohrana hai.

Code `sum += b[t] - b[t - k]` likhta hai. `2, 1, 5` ka sum `8` hai. Agli window `8 + 1 - 2 = 7` hai. Uske baad `7 + 3 - 1 = 9`. Best `9` hai, window `5, 1, 3`. `t - k` woh index hai jo bahar gaya. `k = 3` hone ki wajah se yeh index teen peeche hai. Chapter Sliding Window ka yahi fixed form hai.
:::

:::qa
Trie, BFS, aur stack ko aap kis sentence pe pehchanoge?
---
Trie us sentence pe hai jisme kai words hon aur unki shuruaat poochi jaaye. `cat` aur `car` ka prefix `ca` hai. Search `ca` ko word nahi maanti, starts use prefix maanti hai, count `2` deta hai. Chapter Tries. PatternMap is clue ko `trie` return karta hai.

BFS us sentence pe hai jisme graph ho aur kam se kam hops hon, har edge ek jaisi. Queue level by level chalti hai. Chapter Graphs BFS/DFS aur Shortest Path. Map is clue ko `bfs` return karta hai. Stack us sentence pe hai jisme aakhri khula pehle band ho. `([])` sahi hai, `([)]` galat hai. Chapter Stack. Map ki teen prints mein stack nahi hai. Use sentence se pehchano.
:::

:::qa
Dynamic programming wala clue stairs aur knapsack se kaise yaad aayega?
---
Clue yeh hai ki bada jawab chhote jawabon se banta hai aur wahi chhota jawab dohrata hai. Stairs pe `ways(4)` ki value `5` hai, kyunki `ways(3)` aur `ways(2)` judte hain. `ways(2)` do jagah kaam aata hai. Do variables use store karte hain.

Knapsack pe capacity `5` ka best value `7` hai. Item weight `2` value `3` aur item weight `3` value `4` dono ek baar aate hain. `dp[5]` woh store hai. Jab sentence "kitne tareeke" ya "best value" bole, aur chhote tukde same hon, to Dynamic Programming wala chapter kholo. Overlap na dikhe to pehle recursion se chhota case likho. Phir dekho kaun sa number do baar maanga gaya.
:::

:::qa
Jab clue map mein na ho to pehli line kya likhni chahiye?
---
`restate the clue`. Sawal ko ek sentence mein likho, apne shabdon mein. Us sentence mein sorted, window, prefix, hops, brackets, ways, ya saare arrangements dhundo. Jo word mile, uska tool upar wali list se lo.

Phir chaar items ka haath wala example banao. Jo move aap dohrate ho, wahi pattern hai. Right ko andar laana two pointers hai. Bahar wala number ghatana sliding window hai. Level ke padosi dekhna BFS hai. End mark dekhna trie hai. Pichla answer jodna dynamic programming hai. Naam us move se aata hai, pichhle chapter ki yaad se nahi.
:::
