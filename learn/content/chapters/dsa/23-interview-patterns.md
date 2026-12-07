---
title: Interview Patterns
slug: interview-patterns
section: dsa
description: Pick two pointers or a window from the shape of the problem, and a small clue-to-tool map.
tags: [patterns, interviews]
---

## Why it matters

Pattern us shape ka naam hai jo aap pehle solve kar chuke ho. Interview mein naya sawal aksar purani shape pe baitha hota hai. Pehla kaam loop likhna nahi hai. Pehla kaam clue padhna hai, phir us clue ka tool naam lena hai. Tool woh chapter hai jahan yeh shape pehli baar code bani thi.

Abhishek, aap Two Pointers, Sliding Window, Binary Search, Stack, Graphs BFS/DFS, Shortest Path, Tries, aur Dynamic Programming padh chuke ho. Backtracking bhi ab pichhle chapter mein hai. Is chapter mein nayi data structure nahi aati. Do solved sketches hain, dono ek hi file mein. Teesri file ek chhota map hai: clue ka string andar, tool ka naam bahar.

## Definition

Interview pattern input ki shape hai, pichhle problem ka costume nahi. Sorted pair two pointers ki taraf ishaara karta hai. Fixed-size segment sliding window ki taraf. Word ka prefix trie ki taraf. Unweighted graph pe sabse kam hops breadth-first search ki taraf. Pehle shape ka naam lo, phir cost ka, phir code likho.

## Example

Brute force woh pattern try karta hai jo yaad hai aur ummeed karta hai ki sample pass ho jaaye. Better step clue ko ek line mein dobara kehta hai: sorted, window, prefix, hops, overlapping subproblems. Optimal step woh tool hai jo us clue se milta hai, aise time aur space ke saath jise aap defend kar sako. Is chapter ke PatternPick aur PatternMap wahi naming hain, jaan bujh kar, kisi lambi solution se pehle.

#### 2.2 Fixed window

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

#### 3.1 Four clues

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

#### 3.2 What to do when the clue is new

> Yaad rakho: pehle clue ka naam, phir tool. Sorted pair pe two pointers. Fixed `k` pe sliding window. Prefix pe trie. Shortest hops pe BFS. Chhota jawab baar baar aaye to dynamic programming. Ek value sorted array mein ho to binary search. Aakhri khula bracket pehle band ho to stack.
## Dry run

PatternPick {1, 2, 4, 7} aur target 6 use karta hai. Ends tab tak hilte hain jab tak index 1 aur index 2 ka sum 6 na ban jaaye, isliye pehli line two-pointers 1+2 hai. Wahi file phir {2, 1, 5, 1, 3} pe width 3 ka window sum chalati hai aur sliding-window 9 print karti hai. PatternMap clue sorted-pair pe two pointers, prefix-word pe trie, aur shortest-hops pe bfs print karta hai. Agar aapka munh koi aur tool bole, ruko aur clue phir padho.

## Common mistakes

- Pattern ka naam lena kyunki title jaana pehchana lagta hai. Clue input mein hai, title mein nahi.
- Cost chhodna. Sahi tool ke saath chhupa O(n²) woh jawab nahi jo unhone maanga.
- Two pointers aur sliding window ko mila dena. Ends jo ek doosre ki taraf chalte hain, fixed width nahi hain.
- Code shuru karna jab tak base case, khaali input, aur single-element input ka ek ek sentence na ho.

## Summary

- **1. Name the shape first.** Clue woh chhota hissa hai jo sawal ke sentence mein chhupa hai.
- **2. Two solved sketches.** Do indexes chahiye jinpar values ka jod `6` ho.
- **3. A pocket list.** PatternMap ki `tool` method chaar clues jaanti hai.
- pehle clue ka naam, phir tool. Sorted pair pe two pointers. Fixed `k` pe sliding window. Prefix pe trie. Shortest hops pe BFS. Chhota jawab baar baar aaye to dynamic programming. Ek value sorted array mein ho to binary search. Aakhri khula bracket pehle band ho to stack.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Array `1, 2, 4, 7` aur target `6` pe `i` aur `j` kaun se indexes pe rukte hain? Wahan values kya hain? Print mein `1+2` indexes hain ya values?

:::answer
**Jawab:** `i` aur `j` indexes `1` aur `2` pe rukte hain. Wahan values `2` aur `4` hain. Print `1+2` indexes hai, values nahi. Pehle `1+7 = 8`, `j` ghata. Phir `1+4 = 5`, `i` badha. Phir `2+4 = 6`, indexes `1` aur `2`.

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
**Jawab:** pehla jod `8` target `6` se bada hai, isliye `j` `3` se `2` ho jaata hai. Doosra jod `5` chhota hai, isliye `i` `0` se `1` ho jaata hai. `a[3]` value `7` badi hai, right ko ghatao.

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

3. Window `2, 1, 5`, phir `1, 5, 1`, phir `5, 1, 3` ke sums kya hain? Best `9` kaun si window hai?

:::answer
**Jawab:** sums `8`, `7`, aur `9` hain. Best `9` window `5, 1, 3` hai. `2+1+5 = 8`. Slide `8+1-2 = 7`, window `1, 5, 1`. Slide `7+3-1 = 9`, window `5, 1, 3`. `9` teeno mein sabse bada hai.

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
:::

## Interview Q&A

:::qa
Big O aur exact step count mein farak kya hai?
---
Exact count yeh batata hai ki is `n` pe body kitni baar chali. `OpCount` mein woh numbers `4` aur `16` hain. Big O us count ki family ka naam hai jab `n` bada ho.
:::

:::qa
Prefix sum simple loop se behtar kab hai?
---
Jab same array pe kai ranges poochi jaayein. Build ek baar `O(n)` mein ho jaati hai. Har range uske baad ek subtraction hai. Bina prefix ke har range apna loop chalati hai.
:::

:::qa
char minus 'a' interview mein kaise samjhaoge?
---
`char` ek number hai. Chhote letters ek ke baad ek encode hote hain. `'a'` ko zero maan lo to `'b'` ek hai aur `'z'` pachees hai. Wahi number array ka index ban jaata hai.
:::

:::qa
Recursion aur loop mein farak kya hai jab dono same jawab de sakte hain?
---
Loop ek hi frame mein value badalta hai. Recursion har chhote sawal ke liye naya frame banati hai aur wait karti hai. Factorial aur digit sum dono loop se ho jaate hain.
:::

:::qa
Bubble sort ko O(n^2) kyun kehte hain jab tail har pass chhoti ho jaati hai?
---
Tail ki bachat constant ko aur chhote terms ko chhuti hai. Comparisons phir bhi lagbhag `n + (n - 1) + ... + 1` hain. Is jod ka bada term `n^2` hai.
:::

:::qa
Binary search linear scan se tez kab hai, aur kab nahi?
---
Sorted array pe bade `n` pe tez hai, kyunki har check aadha hissa hata deta hai. Dus lakh pe bees ke kareeb checks hain. Linear scan har slot ko dekhta hai. Yahi jeet hai.
:::

:::qa
Sorted array pe pair sum two pointers se kaise nikalta hai?
---
Left pointer sabse chhote bache hue number pe hota hai aur right pointer sabse bade pe. Dono ka sum target se chhota ho to left aage badhta hai, kyunki naya left number bada hota hai.
:::

:::qa
Fixed window mein purana sum dubara kyun nahi jodte?
---
Agli window purani window se sirf do jagah alag hoti hai. Ek naya number right se aata hai. Ek purana number left se nikalta hai. Beech ke numbers dono windows mein hote hain.
:::

:::qa
Two sum mein map number ko index se kyun yaad rakhta hai?
---
Sawal values ka sum hai, lekin print indexes maangta hai. `2` aur `7` ka sum `9` hai, aur program `0,1` likhta hai. Map ki key number hai, map ki value us number ki jagah hai.
:::

:::qa
Linked list mein array jaisa index kyun nahi hota?
---
Har node sirf apna number aur agle node ka reference jaanti hai. Uske paas slots ki line nahi hoti, isliye `head[2]` likhne ki jagah hi nahi hai.
:::

:::qa
Stack last in first out kaise rakhta hai?
---
`push` nayi cheez upar rakhta hai. `pop` upar se hataata hai. Jo sabse baad aayi, woh sabse pehle jaati hai. Beech ki cheez tab tak nahi nikalta jab tak upar ki na hatt jaaye.
:::

:::qa
Queue first in first out kaise rakhti hai?
---
Naya number `addLast` se peeche judta hai. Number `removeFirst` se aage nikalta hai. Jo sabse pehle andar aaya, woh sabse pehle bahar jaata hai, jab tak usse pehle wala nikal na chuka ho.
:::

:::qa
Binary tree aur ek simple linked list mein farak kya hai?
---
Linked list mein har node ke aage ek hi agla node hota hai. Tree mein har node ke paas do seats hain, left aur right. Dono seats khali ho sakti hain.
:::

:::qa
BST ka order rule kya kehta hai?
---
Har node pe, usse chhota key left ke tree mein hota hai. Jo key chhoti nahi, woh right ke tree mein hoti hai.
:::

:::qa
Min-heap se sabse chhota pehle kyun nikalta hai?
---
Min-heap mein parent apne children se chhota ya barabar hota hai. Isliye root poore heap ka sabse chhota hota hai. `poll` us root ko nikalta hai.
:::

:::qa
Adjacency list kya rakhti hai?
---
Bahar wali list ka index node hai. Andar wali list us node ke neighbours hai. Is graph mein `g.get(0)` mein `1` aur `2` hain, `g.get(3)` mein `1` aur `2` hain.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
3. [Number of Islands](https://leetcode.com/problems/number-of-islands/) — Medium
4. [Course Schedule](https://leetcode.com/problems/course-schedule/) — Medium
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
6. [Merge Intervals](https://leetcode.com/problems/merge-intervals/) — Medium
