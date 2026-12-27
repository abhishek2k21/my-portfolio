---
title: Interview Patterns
slug: interview-patterns
section: dsa
description: 15-pattern clue-to-chapter decision table aur PatternMap ke saath problem ki shape se sahi tool chunein.
tags: [patterns, interviews]
---

## Why it matters

Pattern us shape ka naam hai jo aap pehle solve kar chuke ho, aur interview mein naya sawal aksar kisi purani shape par hi baitha hota hai. Pehla kaam loop likhna nahi hai—pehla kaam clue padhna aur uske hisaab se tool ka naam lena hai, yani woh chapter jahan yeh shape pehli baar code bani thi.

Is chapter mein koi nayi data structure nahi aati: ek file mein do sketches hain, aur doosri file clue ko tool ke naam se map karti hai. Asli kaam mein naya code likhne se pehle purani shape ka naam lo.

## Definition

Interview pattern input ki shape hai, na ki pichhle problem ka costume. Sorted pair two pointers ki taraf ishaara karta hai, fixed-size segment sliding window ki taraf, word ka prefix trie ki taraf, aur unweighted graph par sabse kam hops breadth-first search ki taraf. Pehle shape ka naam lo, phir cost batao, aur phir code likho. Chhota example sorted `1, 2, 4, 7` aur target `6` hai, jahan pointers indexes `1` aur `2` par rukte hain.

## Example

Brute force wahi pattern try karta hai jo yaad ho aur ummeed karta hai ki sample pass ho jaaye. Better step clue ko ek line mein dobara kehta hai—sorted, window, prefix, hops, ya overlapping subproblems—aur optimal step us clue se match karne wala tool chunta hai jiski time aur space complexity aap defend kar sakein. `PatternPick` aur `PatternMap` kisi lambe solution se pehle yahi naming dikhate hain.

#### 1.1 Fixed window

Array `{1, 2, 4, 7}` aur target `6` par `i` left aur `j` right par rehta hai: pehle `1 + 7 = 8` bada hone se `j` ghatta hai, phir `1 + 4 = 5` chhota hone se `i` badhta hai, aur aakhir mein `2 + 4 = 6` milta hai. Print `1+2` indexes hain, jabki values `2` aur `4` hain.

Wahi file `{2, 1, 5, 1, 3}` par width `3` ki sliding window bhi chalati hai: pehli window `2 + 1 + 5 = 8`, phir `8 + 1 - 2 = 7` (`1, 5, 1`), aur phir `7 + 3 - 1 = 9` (`5, 1, 3`), jahan best `9` milta hai. Beech ke numbers dobara nahi jode jaate; sirf naya right aata hai aur purana left nikalta hai.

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

#### 2.1 Fifteen-pattern clue map

`PatternMap` neeche diye 15-pattern decision table ko code mein dikhata hai: kisi bhi clue string (jaise `sorted-pair`, `stream-median`, `topo-order`, ya `dp-states`) par yeh sahi tool aur chapter batata hai, aur anjaan clue par `restate the clue` return karta hai.

```java PatternMap.java run
public class PatternMap {
    static String tool(String clue) {
        if (clue.equals("cycle-list")) return "fast & slow pointers (ch10)";
        if (clue.equals("intervals")) return "sorting in ch05 + greedy in ch18; interval merge explained here";
        if (clue.equals("top-k")) return "size-K heap (ch15)";
        if (clue.equals("stream-median")) return "problem list in ch15; two-heap technique explained here";
        if (clue.equals("monotonic")) return "monotonic stack (ch11)";
        if (clue.equals("index-swap")) return "problem list in ch02; cyclic-sort swap explained here";
        if (clue.equals("prefix-hash")) return "hashing / prefix sum (ch02/ch09)";
        if (clue.equals("sorted-pair")) return "two pointers (ch07)";
        if (clue.equals("k-window")) return "sliding window (ch08)";
        if (clue.equals("answer-space")) return "binary search on answer";
        if (clue.equals("shortest-hops")) return "bfs / dfs (ch16)";
        if (clue.equals("topo-order")) return "topological sort";
        if (clue.equals("connected-groups")) return "union-find";
        if (clue.equals("dp-states")) return "dynamic programming (ch20)";
        if (clue.equals("prefix-word")) return "trie (ch21)";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // sample lookups across the 15-pattern table
        System.out.println(tool("sorted-pair"));
        System.out.println(tool("stream-median"));
        System.out.println(tool("topo-order"));
        System.out.println(tool("dp-states"));
    }
}
```

**Expected output**

```output
two pointers (ch07)
problem list in ch15; two-heap technique explained here
topological sort
dynamic programming (ch20)
```

#### 2.2 Capstone clue-to-tool decision table

Hamesha tool se pehle clue ka naam lo. Yeh 15-row decision table `PatternMap` ke har clue ko 1-to-1 uske tool aur chapter se jodta hai:

| Signal words / Clue | Tool | Ek line mein kyun | Chapter |
|---|---|---|---|
| Cycle, middle node, duplicate in linked list (`cycle-list`) | Fast & slow pointers | Do speeds (`1x` aur `2x`) bina extra memory ke loop ya middle pakadti hain | [Linked List (ch10)](../linked-list/) |
| Overlapping time slots, meeting ranges (`intervals`) | Sorting + greedy intervals | Start time par sort karke overlapping ends `O(n log n)` mein merge hote hain | [Sorting (ch05)](../sorting/) + [Greedy (ch18)](../greedy/) (interval merge explained here) |
| Top K, Kth largest/smallest (`top-k`) | Size-`K` heap | Size-`K` heap `O(n log K)` mein top-`K` elements rakhta hai | [Heap/Priority Queue (ch15)](../heap-priority-queue/) |
| Running median from a data stream (`stream-median`) | Two heaps (max-heap + min-heap) | Lower half max-heap aur upper half min-heap mein rakh kar `O(1)` median milta hai | [Heap/Priority Queue (ch15)](../heap-priority-queue/) (problem list in ch15; two-heap technique explained here) |
| Next greater/smaller, histogram, spans (`monotonic`) | Monotonic stack | Chhote/bade elements pop karke har item ek hi baar stack mein jaata hai (`O(n)`) | [Stack (ch11)](../stack/) |
| Numbers `1..n` or `0..n`, missing/duplicate (`index-swap`) | In-place array index swap | Har value `x` ko uske index `x - 1` par swap karke `O(n)` aur `O(1)` space milta hai | [Arrays (ch02)](../arrays/) (problem list in ch02; cyclic-sort swap explained here) |
| Pair/subarray sum `k`, frequency count (`prefix-hash`) | Hashing / Prefix sum | Prefix array ya map pichhle sums `O(1)` mein lookup karta hai | [Arrays (ch02)](../arrays/) / [Hashing (ch09)](../hashing/) |
| Sorted pair, palindrome, partition (`sorted-pair`) | Two pointers | Left aur right ends `O(n)` mein ek-doosre ki taraf chalte hain | [Two Pointers (ch07)](../two-pointers/) |
| Contiguous subarray/substring of size `k` or constraint (`k-window`) | Sliding window | Window right badha kar aur left ghata kar `O(n)` mein chalti hai | [Sliding Window (ch08)](../sliding-window/) |
| Minimize max / maximize min, monotonic feasibility (`answer-space`) | Binary search on answer | Answer space par `check(mid)` se `O(log R * n)` mein search hoti hai | [Binary Search on Answer](../binary-search-on-answer/) |
| Shortest unweighted path, grid/graph traversal (`shortest-hops`) | BFS / DFS | BFS shortest hops deta hai; DFS connected components ghoomta hai | [Graphs (ch16)](../graphs-bfs-dfs/) |
| Prerequisites, dependency ordering in a DAG (`topo-order`) | Topological Sort | Kahn ka algorithm indegree `0` se DAG nodes ko `O(n + e)` mein order karta hai | [Topological Sort](../topological-sort/) |
| Dynamic connectivity, grouping components (`connected-groups`) | Union-Find | Path compression + rank groups ko `O(α(n))` mein merge aur query karta hai | [Union-Find](../union-find/) |
| Overlapping subproblems, count ways, min/max cost (`dp-states`) | Dynamic Programming | Chhote states ek baar solve karke table mein reuse hote hain | [Dynamic Programming (ch20)](../dynamic-programming/) |
| Prefix search, autocomplete, word dictionary (`prefix-word`) | Trie | Characters prefix path share karte hain jisse `O(length)` lookup aur prefix walk milti hai | [Tries (ch21)](../tries/) |

#### 2.3 Three capstone-only techniques

In teen techniques ka summary:
- **Interval merge (`intervals`):** Start time par `O(n log n)` sort karein; jab `next[0] <= cur[1]` ho, `cur[1] = Math.max(cur[1], next[1])` se merge karein.
- **Two-heap stream median (`stream-median`):** Chhota half max-heap aur bada half min-heap mein rakhein, size farak `<= 1` rakh kar `O(1)` mein top(s) se median lein.
- **Cyclic-sort index swap (`index-swap`):** `1..n` values ko jab tak `a[i] != a[a[i] - 1]`, slot `a[i] - 1` par swap karein (`O(n)` time, `O(1)` space), phir missing/duplicate scan karein.

## Dry run

`PatternPick` `{1, 2, 4, 7}` aur target `6` use karta hai.
Ends tab tak hilte hain jab tak index `1` aur index `2` ka sum `6` na ban jaaye.
Pehli line `two-pointers 1+2` hai.
Wahi file `{2, 1, 5, 1, 3}` pe width `3` ka window sum chalati hai.
Doosri line `sliding-window 9` hai.
`PatternMap` 15-pattern table ke clues map karta hai: `sorted-pair` par two pointers (`ch07`), `stream-median` par do heaps (`ch15`), `topo-order` par topological sort, aur `dp-states` par dynamic programming (`ch20`).
Agar munh koi aur tool bole, ruko aur clue phir padho.

## Common mistakes

- Pattern ka naam lena kyunki title jaana pehchana lagta hai. Clue input mein hai, title mein nahi.
- Cost chhodna. Sahi tool ke saath chhupa `O(n²)` woh jawab nahi jo unhone maanga.
- Two pointers aur sliding window ko mila dena. Ends jo ek doosre ki taraf chalte hain, fixed width nahi hain.
- Code shuru karna jab tak base case, khali input, aur single-element input ka ek ek sentence na ho.

## Summary

- **Name the shape.** Clue input ki shape hai, title ka naam nahi.
- **Two pointers.** Sorted `{1, 2, 4, 7}` pe target `6` indexes `1` aur `2` pe milta hai.
- **Window.** Width `3` pe sums `8`, `7`, aur `9` hain, aur best window `5, 1, 3` hai.
- **Map.** `PatternMap` aur 15-pattern table har input clue ko 1-to-1—two pointers (`ch07`), sliding window (`ch08`), two-heap median (`ch15`) se lekar Graphs (`ch16`), Topological Sort, Union-Find, DP (`ch20`), aur Trie (`ch21`) tak—uske tool aur chapter se jodte hain.
- **Cost.** Tool ke saath time aur space bhi bolo, warna chhupa `O(n²)` reh jaata hai.

Yeh DSA track ka aakhri pattern chapter hai.
Agle sawal pe pehle clue ka naam lo.

## Practice

1. Array `1, 2, 4, 7` aur target `6` pe `i` aur `j` kaun se indexes pe rukte hain? Wahan values kya hain? Print mein `1+2` indexes hain ya values?

:::answer
**Jawab:** `i` aur `j` indexes `1` aur `2` pe rukte hain. Wahan values `2` aur `4` hain. Print `1+2` indexes hai, values nahi. Pehle `1+7 = 8`, `j` ghata. Phir `1+4 = 5`, `i` badha. Phir `2+4 = 6`.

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
:::

2. Pehla jod `8` hone pe `j` kyun ghatta hai, aur doosra jod `5` hone pe `i` kyun badhta hai?

:::answer
**Jawab:** pehla jod `8` target `6` se bada hai, isliye `j` `3` se `2` ho jaata hai. Doosra jod `5` chhota hai, isliye `i` `0` se `1` ho jaata hai. Bada sum right ko ghatata hai. Chhota sum left ko badhata hai.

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
:::

3. Naye input `{3, 1, 4, 1, 5}` aur `k = 2` par sliding window ka best sum kya hai, aur agar `{1, 3, 5, 8}` par target `9` ho to two pointers kahan rukenge?

:::answer
**Jawab:** `{3, 1, 4, 1, 5}` par `k = 2` windows ke sums `4`, `5`, `5`, aur `6` hain, isliye best sum `6` (`1 + 5`) hai. Sorted `{1, 3, 5, 8}` par target `9` ke liye `1 + 8 = 9` pehle hi step par indexes `0` aur `3` par mil jaata hai.

```java Dsa23Q3.java run
public class Dsa23Q3 {
    public static void main(String[] args) {
        // new input: k=2 window on {3,1,4,1,5} and two-pointers on {1,3,5,8} target 9
        int[] b = {3, 1, 4, 1, 5};
        int sum = b[0] + b[1];
        int best = sum;
        for (int t = 2; t < b.length; t++) {
            sum += b[t] - b[t - 2];
            if (sum > best) best = sum;
        }
        System.out.println(best);
        int[] a = {1, 3, 5, 8};
        int i = 0, j = a.length - 1;
        while (i < j) {
            int s = a[i] + a[j];
            if (s == 9) { System.out.println(i + "+" + j); break; }
            if (s < 9) i++;
            else j--;
        }
    }
}
```

**Expected output**

```output
6
0+3
```
:::

## Interview Q&A

:::qa
Big O aur exact step count mein farak kya hai?
---
Exact count is `n` pe body kitni baar chali. Big O us family ka naam hai jab `n` bada ho. Chhote `n` pe number badal sakta hai, family nahi.
:::

:::qa
Prefix sum simple loop se behtar kab hai?
---
Kai ranges ek hi array pe hon to build ek baar `O(n)` hai. Har range phir ek subtraction hai. Ek range ho to seedha loop kaafi hai.
:::

:::qa
char minus 'a' interview mein kaise samjhaoge?
---
`char` ek number hai. `'a'` zero ho to `'b'` ek hai aur `'z'` pachees. Wahi farak trie ke array ka index ban jaata hai.
:::

:::qa
Recursion aur loop mein farak kya hai jab dono same jawab de sakte hain?
---
Loop ek frame mein value badalta hai. Recursion har chhote sawal ka naya frame banati hai. Factorial loop se ho jaata hai. Tukdon wali problem recursion rakhti hai.
:::

:::qa
Bubble sort ko O(n^2) kyun kehte hain jab tail har pass chhoti ho jaati hai?
---
Chhoti tail sirf chhote terms hatati hai. Jod `n + (n - 1) + ... + 1` ka bada term `n^2` hai. Family `O(n^2)` rehti hai.
:::

:::qa
Binary search linear scan se tez kab hai, aur kab nahi?
---
Sorted array aur bada `n` ho to har check aadha hissa hataata hai. Linear scan har slot dekhta hai. Sorted na ho to binary search galat ho sakta hai.
:::

:::qa
Sorted array pe pair sum two pointers se kaise nikalta hai?
---
Left chhote pe hai, right bade pe. Chhota sum left ko aage karta hai. Bada sum right ko peeche karta hai. Yahan `2 + 4` target `6` pe rukta hai.
:::

:::qa
Fixed window mein purana sum dubara kyun nahi jodte?
---
Agli window sirf do jagah badalti hai. Naya number right se aata hai, purana left se jaata hai. Beech same hai, isliye `sum + new - old` kaafi hai.
:::

:::qa
Two sum mein map number ko index se kyun yaad rakhta hai?
---
Print indexes maangta hai, sirf values nahi. Map ki key number hai aur value uski jagah hai. Is file ka `1+2` bhi indexes hain.
:::

:::qa
Linked list mein array jaisa index kyun nahi hota?
---
Node apna number aur agla reference rakhti hai. Slots ki line nahi hoti, isliye `head[2]` likha nahi ja sakta. Jagah chahiye to aage walk karo.
:::

:::qa
Stack last in first out kaise rakhta hai?
---
`push` upar rakhta hai aur `pop` upar se hatata hai. Jo baad mein aayi, woh pehle jaati hai. Beech tab tak rukti hai jab tak upar khali na ho.
:::

:::qa
Queue first in first out kaise rakhti hai?
---
Naya number peeche judta hai aur purana aage se nikalta hai. Pehla andar, pehla bahar. BFS isi queue se paas wale nodes pehle likhti hai.
:::

:::qa
Binary tree aur ek simple linked list mein farak kya hai?
---
List ka agla node ek hota hai. Tree ke paas left aur right do seats hain, dono khali ho sakti hain. List ek line hai, tree branch karti hai.
:::

:::qa
BST ka order rule kya kehta hai?
---
Chhota key left tree mein hota hai. Bada ya barabar key right tree mein hota hai. Yahi rule har node pe lagta hai. Inorder sorted order likhti hai.
:::

:::qa
Min-heap se sabse chhota pehle kyun nikalta hai?
---
Parent children se chhota ya barabar hota hai, isliye root sabse chhota hai. `poll` root nikalta hai. Naya root wahi rule wapas lagata hai.
:::

:::qa
Adjacency list kya rakhti hai?
---
Bahar ka index node hai, andar ki list uske neighbours hai. `0` ke neighbours `1` aur `2` hain. Seedha edge na ho to `3` us list mein nahi aata.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
3. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
4. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
6. [Merge Intervals](https://leetcode.com/problems/merge-intervals/) — Medium
