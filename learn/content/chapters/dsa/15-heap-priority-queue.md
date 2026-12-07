---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue as a min-heap, and top 2 largest with a heap of size 2.
tags: [heap, priority-queue, top-k]
---

## Why it matters

BST mein chhota key left jaata tha aur bada right. Heap ka wada doosra hai. Min-heap mein sabse chhota number root pe rehta hai. Left aur right aapas mein sorted hone zaroori nahi. Aap left-right search nahi likhte. Aap do kaam karte ho: naya number `add` karo, aur sabse chhota `poll` se nikaalo. Java ka `PriorityQueue` integers ke liye yahi min-heap hai.

Is chapter ka pehla program `5`, `1`, `3` daalta hai aur do baar poll karta hai. Pehle `1` nikalta hai, phir `3`. Doosra program list `4, 1, 7, 3` mein se top 2 sabse bade nikalta hai. Woh ek min-heap ko size 2 se aage nahi badhne deta. Ant mein poll `4` deta hai, phir `7`. Chhote `1` aur `3` beech mein nikal chuke hote hain.

Is chapter mein teen sawal hain. Min-heap se sabse chhota pehle kyun nikalta hai, aur `add` ke baad `poll` kya deta hai? Top K mein sirf K seats kyun rakhte hain, aur current sabse chhota kyun phenka jaata hai? Poori list sort karne se yeh alag kab hai, aur heap ko seedha print karna sorted line kyun nahi hota?

## Definition

Min-heap sabse chhoti value ko upar rakhta hai. Offer aur poll O(log n) hain. Peek O(1) hai. Max-heap sabse badi value upar rakhta hai. n values ka top K poori line sort karne ki jagah size K ka heap rakh sakta hai. Java ki PriorityQueue min-heap hai jab tak aap aisa comparator na do jo order ulta kar de.

:::diagram
title: Min-heap: parent kabhi bada nahi
caption: Parent apne bacche se bada nahi hai. Root 1 hai. Is shape ka array order 1, 3, 4, 5 hai. 5, 3 ke neeche hai aur 3 se bada hai.
node: 1 | 1
node: 3 | 3 | 1
node: 4 | 4 | 1
node: 5 | 5 | 3
:::

## Example

Brute force poori line sort karta hai sabse chhota ya top K nikalne ke liye, O(n log n). Better aur optimal min-heap, heap banne ke baad, smallest ko O(log n) mein poll karta hai. n values se repeated offers se banana O(n log n) hai, jo sort jaisa hai, isliye heap tab jeetta hai jab aapko thode polls ya running top K chahiye. Optimal top K heap size K pe rukta hai: har nayi value O(log K) hai, aur extra space K hai, n nahi.

#### 1.1 Smallest comes out first

`PriorityQueue<Integer>` bina extra comparator ke natural order use karti hai. Integer ka natural order chhota-pehle hai. Isliye yeh min-heap hai. Max-heap chahiye ho to comparator alag likhna padta hai. Is chapter ki dono files comparator nahi detin. Dono chhota-pehle hi hain.

#### 1.2 add and poll

Khaali heap pe `poll` null deta hai, aur `println` usse `null` likh deta hai. Is file mein teen numbers hain aur do poll hain, isliye null nahi aata. Teesra poll 5 deta. Chautha poll khaali heap ko chhuta. Yahan hum do poll pe rukte hain.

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

Pehli line pehla poll hai. Doosri line doosra poll hai. 5 program ke ant tak andar reh jaata hai. Agar output `1` phir `5` aaye, to poll min-heap nahi padh raha. 5, 3 se bada hai, isliye 3 pehle nikalna chahiye. Compile `javac MinHeapDemo.java` aur run `java MinHeapDemo`.

#### 2.1 Keep only K

Kabhi aapko poori sorted list nahi chahiye. Aapko sirf K sabse bade chahiye. Is file mein K `2` hai, list `4, 1, 7, 3` hai. Idea yeh hai ki heap mein K se zyada numbers na rahein. Jo numbers ant tak seats pe bache, wahi top 2 hain.

#### 2.2 Throw away the current smallest

Trace ko numbers ke saath likho. Shuru mein heap khaali hai.

4 aata hai. Size 1 hai. Poll nahi hota. Heap mein 4 hai.

1 aata hai. Size 2 hai. Poll nahi hota. Heap mein 1 aur 4 hain. Sabse chhota 1 hai.

7 aata hai. Size 3 ho jaati hai, jo 2 se badi hai. Poll 1 nikal deta hai, kyunki 1 in teen mein sabse chhota hai. Bachta hai 4 aur 7.

3 aata hai. Heap mein 3, 4, 7. Size 3. Poll 3 ko nikal deta hai, kyunki 3 ab sabse chhota hai. 3 aaya aur usi iteration mein chala gaya. Bachta hai 4 aur 7.

Loop khatam. Ab do poll output ke liye hain. Min-heap pehle 4 deta hai, phir 7. Variables ka naam `smaller` aur `larger` isi order ko kehta hai. Top 2 largest `7` aur `4` hain. Print unhe bade se chhote ki taraf nahi karta. Print poll ka order hai, chhota pehle.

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

> Yaad rakho: `PriorityQueue` integers pe min-heap hai. `poll` sabse chhota nikalta hai. Top K largest ke liye heap ka size K rakho aur extra aane pe usi sabse chhote ko phenk do. Heap ka seedha print sorted line nahi hota.
## Dry run

Min-heap demo apna sample offer karta hai aur do baar poll karta hai. Pehli printed line 1 hai, sabse chhota. Doosri printed line ko agla smallest samjho jo abhi heap mein hai. Top K bounded heap rakhta hai aur us file ke sample pe 4 print karta hai. Yeh dekho ki woh 4 size K ke heap ki boundary value hai ya nahi, phir print ke upar ke offers check karo. Khaali poll crash hai, default zero nahi.

## Common mistakes

- Yeh maan lena ki PriorityQueue sabse bada poll karti hai. Default sabse chhota poll karti hai.
- Top-K heap ko n tak badhne dena. Agar woh K se bada ho, woh end poll karo jo nahi chahiye.
- Heap ke andar sorted array dhoondhna. Sirf top ordered hai. Baaki sorted list nahi hai.
- Heap tab use karna jab har value ek baar order mein chahiye. Woh sort hai. Heap repeated min ya max ke liye hai.

## Summary

- **1. Min-heap.** Min-heap ek tree hai jisme parent apne children se chhota ya barabar hota hai.
- **2. Top K.** Kabhi aapko poori sorted list nahi chahiye.
- **3. Heap versus full sort.** `4, 1, 7, 3` ko poora sort karoge to `1, 3, 4, 7` milega.
- `PriorityQueue` integers pe min-heap hai. `poll` sabse chhota nikalta hai. Top K largest ke liye heap ka size K rakho aur extra aane pe usi sabse chhote ko phenk do. Heap ka seedha print sorted line nahi hota.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `5, 1, 3` mein pehla poll 1 kyun hai, jab 5 pehle add hua tha?

:::answer
**Jawab:** pehla poll `1` hai. `5` pehle add hua, par min-heap root pe sabse chhota rakhta hai. `5` akela root. `1` usse chhota hai, root ban jaata hai. `3` child rehta hai. Poll root `1` nikalta hai, arrival order nahi.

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

2. Doosra poll 5 kyun nahi hai?

:::answer
**Jawab:** doosra poll `3` hai, `5` nahi. `3 < 5`, isliye `3` pehle nikalta hai. `5` andar reh jaata hai. `1` nikalne ke baad bache `5` aur `3`. Naya root `3` hai. Doosra poll `3`. `5` teesra hota, program use nahi nikalta.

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

3. Top K trace mein 1 kab poll hota hai, aur 3 kab?

:::answer
**Jawab:** `1` tab poll hota hai jab `7` aata hai. `3` tab poll hota hai jab `3` khud aata hai. `4` size `1`. `1` size `2`, abhi poll nahi, kyunki `> 2` false hai. `7` size `3`, poll `1`. Bachte `4, 7`. `3` size `3`, poll `3`.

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
Min-heap mein parent apne children se chhota ya barabar hota hai. Isliye root poore heap ka sabse chhota hota hai. `poll` us root ko nikalta hai. Java ka `PriorityQueue<Integer>` bina comparator ke yahi natural order rakhta hai. `MinHeapDemo` mein `1`, `5` aur `3` dono se chhota hai, isliye pehli line `1` hai.
:::

:::qa
Top 2 largest ke liye min-heap of size 2 kyun rakhte hain?
---
Humein do sabse bade chahiye, lekin hataana humein us group ke sabse kamzor ko hai. Kamzor sabse chhota hota hai. Min-heap us chhote ko root pe rakhta hai, isliye `poll` use hata deta hai. Size 2 se aage badhe to yahi hataana hota hai. Jo do bachte hain, woh us waqt ke bade numbers hain.
:::

:::qa
TopK ke output mein 1 aur 3 kyun nahi aate?
---
1 tab nikalta hai jab 7 aata hai. Us waqt heap mein 1, 4, aur 7 hote hain, size 3 hai, aur poll sabse chhote 1 ko phenk deta hai. 3 tab nikalta hai jab woh khud add hota hai. Us waqt 4 aur 7 pehle se seats pe hain.
:::

:::qa
Heap ko seedha print karna sorted line kyun nahi deta?
---
`PriorityQueue` ka `toString` andar ka layout dikhata hai. `5, 1, 3` add karne ke baad woh `[1, 5, 3]` hai. Root `1` sahi hai, kyunki woh sabse chhota hai. Baaki numbers heap ke parent-child rule mein hain, ek sorted row mein nahi. `5` aur `3` aapas mein badhe hue order mein nahi hain.
:::

:::qa
Ordinary queue aur priority queue mein farak kya hai?
---
Ordinary queue ek line hai. Jo pehle `add` hua, woh pehle `remove` hota hai. Tree wale level order ne yahi use kiya tha. Number ki value se koi farak nahi pada tha. `2` isliye `4` se pehle nikla tha kyunki woh queue mein pehle laga tha. Priority queue mein aane ka time faisla nahi karta.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) — Easy
2. [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/) — Easy
3. [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) — Medium
4. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium
5. [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) — Hard
6. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium
