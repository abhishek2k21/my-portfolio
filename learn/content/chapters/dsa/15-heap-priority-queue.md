---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue as a min-heap, and top 2 largest with a heap of size 2.
tags: [heap, priority-queue, top-k]
---

## Why it matters

BST mein chhota key left jaata tha aur bada right, par heap alag rule follow karta hai: min-heap mein sabse chhota number root par rehta hai, aur left-right children ka sorted hona zaroori nahi hota, isliye left-right search nahi likhna padta.

Do kaam zaroori hain: `add` se naya number daalna, aur `poll` se sabse chhota nikaalna. Java ka `PriorityQueue` integers ke liye yahi min-heap hai, jab tak aap comparator dekar order ulta na kar dein.

Pehla program `5`, `1`, aur `3` add karke do baar poll karta hai: pehle `1` nikalta hai, phir `3`, aur `5` andar rehta hai. Doosra `4, 1, 7, 3` mein se top 2 sabse bade nikaalta hai bina heap ka size `2` se badhne diye, isliye ant mein `4` aur `7` print hote hain.

## Definition

Min-heap sabse chhoti value ko upar rakhta hai kyunki har parent apne children se chhota ya barabar hota hai, aur isliye root poore heap ka sabse chhota element hota hai.

`offer` aur `poll` O(log n) mein chalte hain, jabki `peek` O(1) hai. Max-heap sabse badi value upar rakhta hai. `n` values mein se top K nikaalne ke liye poori list sort karne ki jagah aap size K ka heap rakh sakte hain.

:::diagram
title: Min-heap: parent kabhi bada nahi
caption: Parent apne bacche se bada nahi hai. Root 1 hai. Is shape ka array order 1, 3, 4, 5 hai. 5, 3 ke neeche hai aur 3 se bada hai.
node: 1 | 1
node: 3 | 3 | 1
node: 4 | 4 | 1
node: 5 | 5 | 3
:::

## Example

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Brute poori list ko O(n log n) mein sort karta hai. Better aur optimal min-heap banne ke baad sabse chhote element ko O(log n) mein poll karta hai. `n` values offer karke heap banana bhi O(n log n) hai, lekin heap tab jeetta hai jab sirf kuch polls ya chalta hua top K chahiye. Optimal top K size K par rukta hai, jisse har nayi value O(log K) leti hai aur extra space K rehta hai.

#### 1.1 Smallest comes out first

Bina comparator ke `PriorityQueue<Integer>` natural order (chhota-pehle) use karta hai, isliye yeh min-heap hai. Max-heap ke liye alag comparator chahiye, jo is chapter ki files mein nahi hai.

Shuru mein `5` root banta hai, phir `1` chhota hone se root ban jaata hai aur `3` child rehta hai. Pehla poll root `1` nikaalta hai, arrival order nahi. `1` ke baad `5` aur `3` bachte hain, aur `3 < 5` hone se naya root `3` banta hai. Doosra poll `3` deta hai; `5` andar rehta hai kyunki program use nahi nikaalta.

Khali heap par `poll` karne se `null` milta hai, jise `println` zero ki jagah `null` print karta hai. Is program mein teen numbers aur do poll hain, isliye `null` nahi aata.

#### 1.2 add and poll

```java MinHeapDemo.java run
import java.util.PriorityQueue;
public class MinHeapDemo {
    public static void main(String[] args) {
        // lesson sample
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        System.out.println(heap.poll());
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
1
3
```

Pehli line pehla poll hai aur doosri line doosra poll. Agar output `1` ke baad `5` aaye, to iska matlab poll min-heap se nahi ho raha, kyunki `5`, `3` se bada hai aur `3` pehle nikalna chahiye. `javac MinHeapDemo.java` se compile karke `java MinHeapDemo` chalayein.

#### 2.1 Keep only K

Kabhi-kabhi poori sorted list nahi chahiye hoti, sirf K sabse bade numbers chahiye hote hain. Yahan K `2` hai aur list `4, 1, 7, 3` hai. Agar heap mein K se zyada numbers na rakhein, to ant tak jo bache rehte hain wahi top 2 hote hain. Humein har baar us group ke sabse chhote number ko hataana hota hai, aur min-heap us chhote ko root par rakhta hai, isliye `poll` use seedha phenk deta hai.

#### 2.2 Throw away the current smallest

Sabse pehle `4` aata hai aur size `1` hota hai, isliye poll nahi hota. Phir `1` aata hai aur size `2` hota hai; abhi bhi poll nahi hota kyunki size `2` se bada nahi hua hai, aur heap mein `1` aur `4` rehte hain.

Jab `7` aata hai to size `3` ho jaati hai, aur poll `1` ko nikaal deta hai, jisse `4` aur `7` bachte hain. Aakhir mein `3` aata hai aur size phir `3` hoti hai, to poll usi iteration mein `3` ko nikaal deta hai aur `4` aur `7` bache rehte hain.

Loop khatam hone ke baad output ke liye do poll hote hain, jismein min-heap pehle `4` aur phir `7` deta hai. Top 2 largest `7` aur `4` hain, lekin print bade se chhote ki taraf nahi balki poll order mein hota hai—chhota pehle.

```java TopK.java run
import java.util.PriorityQueue;
public class TopK {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > 2) heap.poll();
        }
        int smaller = heap.poll();
        int larger = heap.poll();
        System.out.println(smaller);
        System.out.println(larger);
    }
}
```

**Expected output**

```output
4
7
```

#### 3.2 The heap is not a sorted print

`PriorityQueue` par `toString` andar ka layout dikhata hai, jo `5, 1, 3` ke baad `[1, 5, 3]` hota hai. Root `1` sahi jagah par hai, lekin `5` aur `3` sorted row mein nahi hain kyunki sirf top element hi ordered hota hai.

> Yaad rakho: `PriorityQueue` integers pe min-heap hai. `poll` sabse chhota nikalta hai. Top K largest ke liye size K rakho aur extra aane pe usi sabse chhote ko phenk do. Heap ka seedha print sorted line nahi hota.

## Dry run

Min-heap `5`, `1`, `3` offer karta hai. Pehli printed line `1` hai, sabse chhota. Doosri line `3` hai, jo ab root hai. `5` andar reh jaata hai.

Top K `4` print karta hai, phir `7`. `4` size K ke heap ki chhoti boundary hai. `1` tab gira jab `7` aaya. `3` tab gira jab `3` khud aaya. Khali `poll` `null` deta hai, zero nahi.

## Common mistakes

- Yeh maan lena ki `PriorityQueue` sabse bada poll karti hai. Default sabse chhota poll karti hai.
- Top-K heap ko n tak badhne dena. Size K se bada ho to woh end poll karo jo nahi chahiye.
- Heap ke andar sorted array dhoondhna. Sirf top ordered hai. Baaki sorted list nahi hai.
- Heap tab use karna jab har value ek baar order mein chahiye. Woh sort hai. Heap repeated min ya running top K ke liye hai.

## Summary

- **Min-heap.** Parent children se chhota ya barabar hota hai. `poll` root nikalta hai, jo sabse chhota hai.
- **Sample.** `5, 1, 3` ke do poll `1` phir `3` hain. `5` andar rehta hai.
- **Top K.** Size K rakho. Extra aane pe current sabse chhote ko phenk do. `4, 1, 7, 3` se `4` phir `7` milta hai.
- **Layout.** Seedha print sorted line nahi hai. `5, 1, 3` ka layout `[1, 5, 3]` hai.
- **Kab.** Thode polls ya chalta hua top K heap maangta hai. Poori sorted line sort hai.

Agla chapter graph hai. Wahan nodes edges se judte hain, aur cycle ho sakti hai.

## Practice

1. `5, 1, 3` mein pehla poll `1` kyun hai, jab `5` pehle add hua tha?

:::answer
**Jawab:** pehla poll `1` hai. `5` pehle add hua, par min-heap root pe sabse chhota rakhta hai. `1` root ban jaata hai. `3` child rehta hai. Poll arrival order nahi nikalta.

```java Dsa15Q1.java run
import java.util.PriorityQueue;
public class Dsa15Q1 {
    public static void main(String[] args) {
        // the smallest value is polled, not the value that arrived first
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
1
```
:::

2. Doosra poll `5` kyun nahi hai?

:::answer
**Jawab:** doosra poll `3` hai, `5` nahi. `3 < 5`, isliye `3` pehle nikalta hai. `1` ke baad bache `5` aur `3`. Naya root `3` hai. `5` teesra hota, program use nahi nikalta.

```java Dsa15Q2.java run
import java.util.PriorityQueue;
public class Dsa15Q2 {
    public static void main(String[] args) {
        // after 1 leaves, 3 is smaller than 5
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        heap.poll();
        System.out.println(heap.poll());
        System.out.println(heap.peek());
    }
}
```

**Expected output**

```output
3
5
```
:::

3. Top K trace mein `1` kab poll hota hai, aur `3` kab?

:::answer
**Jawab:** `1` tab poll hota hai jab `7` aata hai. `3` tab poll hota hai jab `3` khud aata hai. `4` size `1`. `1` size `2`, abhi poll nahi. `7` size `3`, poll `1`. `3` size `3`, poll `3`. Bachte `4` aur `7`.

```java Dsa15Q3.java run
import java.util.PriorityQueue;
public class Dsa15Q3 {
    public static void main(String[] args) {
        // 1 leaves when 7 arrives, 3 leaves in the same step it arrives
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        StringBuilder dropped = new StringBuilder();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > 2) {
                int gone = heap.poll();
                if (dropped.length() > 0) dropped.append(' ');
                dropped.append(gone);
            }
        }
        System.out.println(dropped);
    }
}
```

**Expected output**

```output
1 3
```
:::

## Interview Q&A

:::qa
Min-heap se sabse chhota pehle kyun nikalta hai?
---
Min-heap mein parent apne children se chhota ya barabar hota hai. Isliye root poore heap ka sabse chhota hota hai. `poll` us root ko nikalta hai. `PriorityQueue<Integer>` bina comparator ke yahi natural order rakhta hai. `1`, `5` aur `3` dono se chhota hai, isliye pehli line `1` hai.
:::

:::qa
Top 2 largest ke liye min-heap of size 2 kyun rakhte hain?
---
Humein do sabse bade chahiye, lekin hataana us group ke sabse kamzor ko hai. Kamzor sabse chhota hota hai. Min-heap us chhote ko root pe rakhta hai, isliye `poll` use hata deta hai. Size `2` se aage badhe to yahi hataana hota hai. Jo do bachte hain, woh us waqt ke bade numbers hain.
:::

:::qa
TopK ke output mein 1 aur 3 kyun nahi aate?
---
`1` tab nikalta hai jab `7` aata hai. Us waqt heap mein `1`, `4`, aur `7` hote hain, size `3` hai, aur poll sabse chhote `1` ko phenk deta hai. `3` tab nikalta hai jab woh khud add hota hai. Us waqt `4` aur `7` pehle se seats pe hain. Ant ke poll `4` phir `7` hain.
:::

:::qa
Heap ko seedha print karna sorted line kyun nahi deta?
---
`PriorityQueue` ka `toString` andar ka layout dikhata hai. `5, 1, 3` add karne ke baad woh `[1, 5, 3]` hai. Root `1` sahi hai, kyunki woh sabse chhota hai. Baaki numbers parent-child rule mein hain, ek sorted row mein nahi. `5` aur `3` badhe hue order mein nahi hain.
:::

:::qa
Ordinary queue aur priority queue mein farak kya hai?
---
Ordinary queue ek line hai. Jo pehle `add` hua, woh pehle `remove` hota hai. Tree wale level order ne yahi use kiya tha. Number ki value se faisla nahi hua tha. Priority queue mein aane ka time faisla nahi karta. Chhoti value pehle nikalti hai, chahe woh baad mein aayi ho.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) — Easy
2. [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/) — Easy
3. [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) — Medium
4. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium
5. [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) — Hard
6. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium
