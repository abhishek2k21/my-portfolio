---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue min-heap aur max-heap, array heapify, aur top K largest.
tags: [heap, priority-queue, top-k]
---

## Why it matters

BST mein chhota key left jaata tha aur bada right, par heap alag rule follow karta hai: min-heap mein sabse chhota number root par rehta hai, aur left-right children ka sorted hona zaroori nahi hota, isliye left-right search nahi likhna padta.

Do kaam zaroori hain: `add` se naya number daalna, aur `poll` se sabse chhota nikaalna. Java ka `PriorityQueue` integers ke liye yahi min-heap hai, jab tak aap comparator dekar order ulta na kar dein.

Pehla program `5`, `1`, aur `3` add karke do baar poll karta hai: pehle `1` nikalta hai, phir `3`, aur `5` andar rehta hai. Doosra `4, 1, 7, 3` mein se top 2 sabse bade nikaalta hai aur heap ko size `2` par cap rakhta hai (`add` se size transiently `3` hote hi `poll()` sabse chhote ko nikaal kar wapas `2` par le aata hai), isliye ant mein `4` aur `7` print hote hain.

## Definition

Min-heap ek **complete binary tree** hai (har level left se right bina gap ke bharta hai) jahan har parent apne children se chhota ya barabar hota hai, jisse root sabse chhota element rehta hai.

Kyunki `n` nodes wale complete binary tree ki height hamesha `O(log n)` hoti hai, `offer` (sift-up) aur `poll` (sift-down) ek hi root-to-leaf raaste par `O(log n)` mein chalte hain, jabki `peek` `O(1)` hai. Max-heap comparator se yeh rule ulta karta hai. Top K ke liye size K ka min-heap rakhte hain.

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

### 1. Min-heap basics

#### 1.1 Smallest comes out first

Bina comparator ke `PriorityQueue<Integer>` natural order (chhota-pehle) use karta hai, isliye yeh min-heap hai. Max-heap ke liye `Collections.reverseOrder()` jaisa custom comparator chahiye, jise hum is chapter ke aage `HeapArrayDemo` mein pass karte hain (jabki `MinHeapDemo` aur `TopK` default min-heap use karte hain).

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

### 2. Top K largest

#### 2.1 Keep only K

Kabhi-kabhi poori sorted list nahi chahiye hoti, sirf K sabse bade numbers chahiye hote hain. Yahan K `2` hai aur list `4, 1, 7, 3` hai. Har `add` par heap transiently `K + 1` size ka hota hai aur `poll` turant sabse chhote ko nikaal kar size wapas `K` par le aata hai, jisse ant mein top 2 bachte hain. (Agar `n < K` ho sakta hai to `a.length < K` guard karo ya `while (!heap.isEmpty())` poll karo taaki `null` unboxing se `NullPointerException` na aaye.)

#### 2.2 Throw away the current smallest

Sabse pehle `4` aata hai aur size `1` hota hai, isliye poll nahi hota. Phir `1` aata hai aur size `2` hota hai; abhi bhi poll nahi hota kyunki size `2` se bada nahi hua hai, aur heap mein `1` aur `4` rehte hain.

Jab `7` aata hai to size `3` ho jaati hai, aur poll `1` ko nikaal deta hai, jisse `4` aur `7` bachte hain. Aakhir mein `3` aata hai aur size phir `3` hoti hai, to poll usi iteration mein `3` ko nikaal deta hai aur `4` aur `7` bache rehte hain.

Loop khatam hone ke baad output ke liye do poll hote hain, jismein min-heap pehle `4` aur phir `7` deta hai. Top 2 largest `7` aur `4` hain, lekin print bade se chhote ki taraf nahi balki poll order mein hota hai—chhota pehle.

```java TopK.java run
import java.util.PriorityQueue;
public class TopK {
    public static void main(String[] args) {
        // lesson sample (guard n < k if array can be shorter than k)
        int[] a = {4, 1, 7, 3};
        int k = 2;
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > k) heap.poll();
        }
        if (heap.size() < k) {
            while (!heap.isEmpty()) System.out.println(heap.poll());
            return;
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

### 3. Array layout, index math, and max-heap

#### 3.1 The heap is not a sorted print

`PriorityQueue` par `toString` andar ka layout dikhata hai, jo `5, 1, 3` ke baad `[1, 5, 3]` hota hai. Root `1` sahi jagah par hai, lekin `5` aur `3` sorted row mein nahi hain kyunki sirf top element hi ordered hota hai.

#### 3.2 Index math, heapify, and max-heap comparator

Complete binary tree ko bina pointers ke ek `0`-indexed array mein packed samjho: index `i` ke liye `parent = (i - 1) / 2`, `left = 2 * i + 1`, aur `right = 2 * i + 2` hota hai.

- **Heapify (`O(n)`):** Aakhri non-leaf `(n / 2) - 1` se `0` tak sift-down karne par poora heap `O(n)` time mein ban jaata hai kyunki zyada tar nodes neeche hote hain aur mushkil se 1-2 step hilte hain.
- **Max-heap:** `PriorityQueue` ko `Collections.reverseOrder()` (ya `(a, b) -> Integer.compare(b, a)`) dene par `poll` sabse bada element pehle nikaalta hai.

```java HeapArrayDemo.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class HeapArrayDemo {
    static void siftDown(int[] a, int n, int i) {
        while (true) {
            int best = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && a[l] < a[best]) best = l;
            if (r < n && a[r] < a[best]) best = r;
            if (best == i) break;
            int t = a[i]; a[i] = a[best]; a[best] = t;
            i = best;
        }
    }
    public static void main(String[] args) {
        // bottom-up heapify in O(n), plus max-heap comparator
        int[] a = {9, 4, 7, 1, 3};
        for (int i = a.length / 2 - 1; i >= 0; i--) siftDown(a, a.length, i);
        System.out.println(a[0] + " " + a[2 * 0 + 1] + " " + a[2 * 0 + 2]);
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        for (int v : new int[]{3, 8, 2}) maxHeap.add(v);
        System.out.println(maxHeap.poll());
    }
}
```

**Expected output**

```output
1 3 7
8
```

> Yaad rakho: `PriorityQueue` integers pe min-heap hai. `poll` sabse chhota nikalta hai. Top K largest ke liye size K rakho aur extra aane pe usi sabse chhote ko phenk do. Heap ka seedha print sorted line nahi hota.

## Dry run

Min-heap `5`, `1`, `3` offer karta hai. Pehli printed line `1` hai, sabse chhota. Doosri line `3` hai, jo ab root hai. `5` andar reh jaata hai.

Top K `4` print karta hai, phir `7`. `4` size K ke heap ki chhoti boundary hai. `1` tab gira jab `7` aaya. `3` tab gira jab `3` khud aaya. Khali `poll` `null` deta hai, zero nahi (isliye `TopK` unboxing se pehle `heap.size() < k` guard karta hai).

`HeapArrayDemo` `{9, 4, 7, 1, 3}` par index `1` se `0` tak bottom-up `siftDown` chalakar root `0` par `1` aur uske children `3`, `7` rakhta hai (`1 3 7` print hota hai); phir `maxHeap` (`Collections.reverseOrder()`) `{3, 8, 2}` add karke `poll()` se `8` deta hai.

## Common mistakes

- Yeh maan lena ki `PriorityQueue` sabse bada poll karti hai. Default sabse chhota poll karti hai.
- Top-K heap ko n tak badhne dena. Size K se bada ho to woh end poll karo jo nahi chahiye.
- Heap ke andar sorted array dhoondhna. Sirf top ordered hai. Baaki sorted list nahi hai.
- Heap tab use karna jab har value ek baar order mein chahiye. Woh sort hai. Heap repeated min ya running top K ke liye hai.

## Summary

- **Complete binary tree.** Har level left se right bharta hai, isliye height `O(log n)` rehti hai aur `offer`/`poll` `O(log n)` lete hain.
- **Index math aur heapify.** `0`-indexed array mein `parent = (i - 1) / 2`, `left = 2 * i + 1`, `right = 2 * i + 2`, aur bottom-up heapify `O(n)` leta hai.
- **Max-heap.** `PriorityQueue` default min-heap hai; max-heap ke liye `Collections.reverseOrder()` pass karo.
- **Top K.** Size K rakho. Extra aane pe current sabse chhote ko phenk do. `4, 1, 7, 3` se `4` phir `7` milta hai.
- **Layout.** Seedha print sorted line nahi hai. `5, 1, 3` ka layout `[1, 5, 3]` hai.

Agla chapter graph hai. Wahan nodes edges se judte hain, aur cycle ho sakti hai.

## Practice

1. Naye input `{3, 8, 2, 10}` par max-heap (`Collections.reverseOrder()`) se pehle do `poll()` kya return karte hain?

:::answer
**Jawab:** yeh pehle `10` phir `8` return karta hai, kyunki comparator `PriorityQueue` ko palat kar sabse badi value root par rakhta hai.

```java Dsa15Q1.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class Dsa15Q1 {
    public static void main(String[] args) {
        // max-heap polls largest first: 10 then 8
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        for (int v : new int[]{3, 8, 2, 10}) maxHeap.add(v);
        System.out.println(maxHeap.poll());
        System.out.println(maxHeap.poll());
    }
}
```

**Expected output**

```output
10
8
```
:::

2. Naye min-heap `{9, 2, 6}` par doosra `poll()` `6` kyun hai, `9` kyun nahi?

:::answer
**Jawab:** doosra `poll()` `6` hai, `9` nahi. `6 < 9`, isliye `6` pehle nikalta hai. `2` ke baad `9` aur `6` bachte hain, naya root `6` banta hai aur `9` `peek()` par rehta hai.

```java Dsa15Q2.java run
import java.util.PriorityQueue;
public class Dsa15Q2 {
    public static void main(String[] args) {
        // after 2 leaves, 6 is smaller than 9
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(9);
        heap.add(2);
        heap.add(6);
        heap.poll();
        System.out.println(heap.poll());
        System.out.println(heap.peek());
    }
}
```

**Expected output**

```output
6
9
```
:::

3. `0`-indexed heap array `[1, 3, 7, 9, 4]` mein index `1` (`3`) ke left aur right child indexes kya hain?

:::answer
**Jawab:** Left child `2 * 1 + 1 = 3` (`9`) aur right child `2 * 1 + 2 = 4` (`4`) hai.

```java Dsa15Q3.java run
public class Dsa15Q3 {
    public static void main(String[] args) {
        // left and right children of index 1
        int[] h = {1, 3, 7, 9, 4};
        System.out.println(h[2 * 1 + 1] + " " + h[2 * 1 + 2]);
    }
}
```

**Expected output**

```output
9 4
```
:::

## Interview Q&A

:::qa
Min-heap se sabse chhota pehle kyun nikalta hai?
---
Har parent apne children se chhota ya barabar hota hai, isliye root hamesha minimum hota hai aur `poll` usi root ko nikaalta hai.
:::

:::qa
Top 2 largest ke liye min-heap of size 2 kyun rakhte hain?
---
2 sabse bade rakhne ke liye jab size `2` se badhe to sabse chhota candidate hatana hota hai, aur min-heap us chhote ko root par rakhta hai.
:::

:::qa
TopK ke output mein 1 aur 3 kyun nahi aate?
---
`7` aane par size `3` hone se `1` poll hota hai, aur `3` aane par turant `3` poll hota hai, isliye `4` aur `7` bachte hain.
:::

:::qa
Heap ko seedha print karna sorted line kyun nahi deta?
---
`toString` andar ka array (`[1, 5, 3]`) dikhata hai, jo parent-child rule maanta hai na ki poori sorted row.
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
