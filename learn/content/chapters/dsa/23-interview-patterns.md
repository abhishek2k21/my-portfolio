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
name: Swiggy
hi: Ek system jaise Swiggy ka restaurant id se menu dhoondh sakta hai. Clue se tool ka naam bhi ek lookup hai. Yeh Swiggy ka private hash nahi hai.
en: A system like Swiggy's can look up a restaurant by id. A clue-to-tool name is the same kind of lookup. This is not Swiggy's private hash table.
:::

:::steps
title: Clue lookup
subtitle: Jaise Swiggy ek id se kitchen dhundhe
nodes: Clue | Map | Tool
captions: key | lookup | name
pill: ok | ready
step: 1. Clue aati hai | Sorted pair ka clue two pointers hai | focus: 0
step: 2. Naam milta hai | Prefix ka clue trie hai, hops ka clue bfs hai | focus: 1
step: 3. Tool | Yeh node Tool hai. Picture mein iska kaam name hai. | focus: 2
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
name: Zomato
hi: Ek system jaise Zomato ka order line purana order hata kar naya order jod sakta hai. Yeh queue jaisa slide hai. Yeh Zomato ka private queue nahi hai.
en: A system like Zomato's could drop the order that leaves a short line and add the order that arrives. This is a queue-style analogy, not Zomato's source code.
:::

:::steps
title: Order line
subtitle: Jaise Zomato ki order queue aage sarke
nodes: Leave | Line | Arrive
captions: old | window | new
pill: ok | ready
step: 1. Pehli line | Teen orders ka sum 8 hai, window 2, 1, 5 | focus: 0
step: 2. Slide | 2 nikalta hai aur 3 aata hai, best sum 9 hota hai | focus: 1
step: 3. Arrive | Yeh node Arrive hai. Picture mein iska kaam new hai. | focus: 2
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
name: Flipkart
hi: Ek system jaise Flipkart ka search box prefix se product suggest kar sakta hai. Yeh Flipkart ka private trie nahi hai.
en: A system like Flipkart's could suggest products from a prefix. This is an analogy, not Flipkart's source code.
:::

:::company
name: Ola
hi: Ek system jaise Ola ka route har sadak ko ek hop maan kar kam se kam hops nikal sakta hai. Yeh Ola ka private graph nahi hai.
en: A system like Ola's could count each road as one hop and look for the fewest hops. This is an analogy, not Ola's source code.
:::

:::steps
title: Prefix and hops
subtitle: Jaise Flipkart prefix se product suggest kare
nodes: Prefix | Trie | Hops
captions: ca | words | roads
pill: ok | ready
step: 1. Prefix word | cat aur car trie mein ca share karte hain | focus: 0
step: 2. Shortest hops | Ola jaisi ek-hop sadak pe bfs kam se kam edges deta hai | focus: 1
step: 3. Hops | Yeh node Hops hai. Picture mein iska kaam roads hai. | focus: 2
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
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/). Window `O(n)`. Clue: contiguous, no repeat.
3. [Number of Islands](https://leetcode.com/problems/number-of-islands/). Grid graph `O(rows * cols)`. Clue: connected component.
4. [Course Schedule](https://leetcode.com/problems/course-schedule/). Directed cycle `O(V + E)`. Clue: prerequisites.
5. [Merge Intervals](https://leetcode.com/problems/merge-intervals/). Sort `O(n log n)` phir ek walk. Clue: overlap.
6. [Binary Search](https://leetcode.com/problems/binary-search/). Sorted exact value `O(log n)`. Unsorted pe mat lagaana.
7. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). Count plus heap `O(n log k)`. Clue: top k.
8. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). DP `O(n)` `O(1)`. Clue: previous answers add.
## Summary

- **1. Name the shape first.** Clue woh chhota hissa hai jo sawal ke sentence mein chhupa hai.
- **2. Two solved sketches.** Do indexes chahiye jinpar values ka jod `6` ho.
- **3. A pocket list.** PatternMap ki `tool` method chaar clues jaanti hai.
- pehle clue ka naam, phir tool. Sorted pair pe two pointers. Fixed `k` pe sliding window. Prefix pe trie. Shortest hops pe BFS. Chhota jawab baar baar aaye to dynamic programming. Ek value sorted array mein ho to binary search. Aakhri khula bracket pehle band ho to stack.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Array `1, 2, 4, 7` aur target `6` pe `i` aur `j` kaun se indexes pe rukte hain? Wahan values kya hain? Print mein `1+2` indexes hain ya values?

:::answer
`1, 2, 4, 7`, `6`, `i`, `j` se shuru karo. Pehli sketch sorted array `1, 2, 4, 7` hai. Two pointers indexes `1` aur `2` pe rukte hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. Pehla jod `8` hone pe `j` kyun ghatta hai, aur doosra jod `5` hone pe `i` kyun badhta hai?

:::answer
`8`, `j`, `5`, `i` se shuru karo. Pattern us shape ka naam hai jo aap pehle solve kar chuke ho. Interview mein naya sawal aksar purani shape pe baitha hota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Window `2, 1, 5`, phir `1, 5, 1`, phir `5, 1, 3` ke sums kya hain? Best `9` kaun si window hai?

:::answer
`2, 1, 5`, `1, 5, 1`, `5, 1, 3`, `9` se shuru karo. Pehli sketch sorted array `1, 2, 4, 7` hai. Two pointers indexes `1` aur `2` pe rukte hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `t = 4` pe code kaun sa number jodta hai aur kaun sa ghatata hai?

:::answer
`t = 4` se shuru karo. Window pe bhi har block ko zero se jod sakte ho. Length `3` ki har window ka sum alag se nikal jaayega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `tool("sorted-pair")`, `tool("prefix-word")`, aur `tool("shortest-hops")` kya return karte hain?

:::answer
`tool("sorted-pair")`, `tool("prefix-word")`, `tool("shortest-hops")` se shuru karo. Map teen clues ko teen tools pe le jaata hai. Code mein chautha clue bhi hai, `k-window`, jo sliding window return karta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `k-window` method mein hai. `main` use print kyun nahi karti, aur return text kya hoga agar call kiya jaaye?

:::answer
`k-window`, `main` se shuru karo. Continuous `k` numbers ka sum, ya us jaisa fixed block. PatternPick ka neeche wala hissa yahi hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. Sorted array mein sirf yeh poochha jaaye ki `4` maujood hai. Two pointers ki jagah kaun sa tool aur kaun sa chapter?

:::answer
`4` se shuru karo. Clue woh chhota hissa hai jo sawal ke sentence mein chhupa hai. Sorted array aur do numbers ka target sum ho, to clue pair hai, tool two pointers hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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
