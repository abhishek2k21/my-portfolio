---
title: Heap/Priority Queue
slug: heap-priority-queue
section: dsa
description: Java PriorityQueue as a min-heap, and top 2 largest with a heap of size 2.
tags: [heap, priority-queue, top-k]
---

## Introduction

BST mein chhota key left jaata tha aur bada right. Heap ka wada doosra hai. Min-heap mein sabse chhota number root pe rehta hai. Left aur right aapas mein sorted hone zaroori nahi. Aap left-right search nahi likhte. Aap do kaam karte ho: naya number `add` karo, aur sabse chhota `poll` se nikaalo. Java ka `PriorityQueue` integers ke liye yahi min-heap hai.

Is chapter ka pehla program `5`, `1`, `3` daalta hai aur do baar poll karta hai. Pehle `1` nikalta hai, phir `3`. Doosra program list `4, 1, 7, 3` mein se top 2 sabse bade nikalta hai. Woh ek min-heap ko size 2 se aage nahi badhne deta. Ant mein poll `4` deta hai, phir `7`. Chhote `1` aur `3` beech mein nikal chuke hote hain.

Is chapter mein teen sawal hain. Min-heap se sabse chhota pehle kyun nikalta hai, aur `add` ke baad `poll` kya deta hai? Top K mein sirf K seats kyun rakhte hain, aur current sabse chhota kyun phenka jaata hai? Poori list sort karne se yeh alag kab hai, aur heap ko seedha print karna sorted line kyun nahi hota?

Dono files `java.util.PriorityQueue` use karti hain. Aap khud nodes ko upar neeche shift karne wala code nahi likh rahe. Andar Java nodes ko aise rakhti hai ki sabse chhota root pe rahe. Aapko behaviour chahiye: kaun nikalta hai, aur top 2 wali size ki trick kyun kaam karti hai. Hospital ka chhota token pehle, yeh ordinary queue nahi hai. Ordinary queue mein jo pehle aaya woh pehle nikalta hai. Yahan number ki priority hai, aane ka time nahi.

## 1. Min-heap

:::company
name: Google Maps
hi: Google Maps nearest driver ko sabse chhoti distance maan kar pehle nikal hai. Uber bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Google Maps treats the nearest driver as the smallest distance and takes that driver out first. Uber uses the same public idea. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Nearest driver
subtitle: Jaise Google Maps sabse chhoti distance pehle nikale
nodes: Drivers | Smallest | Next
captions: add | root | poll
pill: ok | nearest
step: 1. Add | Nayi distance heap mein jaati hai | focus: 0
step: 2. Poll | Sabse chhoti distance pehle nikalati hai | focus: 1
step: 3. Next | "Nearest driver" mein Next aakhri stop hai, Smallest ke baad. Neeche likha "poll" batata hai ki is stop pe kya dekhna hai: Next ka matlab yahan poll hai. | focus: 2
:::

### 1.1 Smallest comes out first

:::steps
title: Smallest comes out first
subtitle: Jaise Smallest comes out first ko chhote example se trace karo
nodes: PriorityQueue<Integer> | add | Smallest | comes
captions: shuru | check | result | edge
pill: ok | trace
step: 1. PriorityQueue<Integer> | Min-heap ek tree hai jisme parent apne children se chhota ya barabar hota hai. | focus: 0
step: 2. add | Isliye root sabse chhota hota hai. | focus: 1
step: 3. Smallest | Left child right child se bada ho sakta hai. | focus: 2
step: 4. comes | Dono children parent se bade ya barabar rehte hain. | focus: 3
:::

Min-heap ek tree hai jisme parent apne children se chhota ya barabar hota hai. Isliye root sabse chhota hota hai. Left child right child se bada ho sakta hai. Dono children parent se bade ya barabar rehte hain. Yeh BST ka rule nahi hai. BST poore left hissa ko chhota maanta hai. Heap sirf parent aur child ka rishta rakhta hai.

`PriorityQueue<Integer>` bina extra comparator ke natural order use karti hai. Integer ka natural order chhota-pehle hai. Isliye yeh min-heap hai. Max-heap chahiye ho to comparator alag likhna padta hai. Is chapter ki dono files comparator nahi detin. Dono chhota-pehle hi hain.

Socho ek counter jahan token number sabse chhota pehle bulaya jaata hai. 5 pehle aa sakta hai. 1 baad mein aa sakta hai. Agla number nikalte waqt counter 1 ko bulayega, kyunki 1 chhota hai. 5 ka intezaar lamba ho sakta hai. Ordinary queue aisa nahi karti. Level order wali queue pehle aaye ko pehle nikalati hai. Naam milte-julte hain. Kaam alag hai. Priority queue mein priority number ki hai.

Is behaviour ka nateeja seedha hai. Baar baar poll karoge to numbers chhote se bade ki taraf nikalenge. Beech mein naya `add` ho sakta hai. Agla poll us waqt ke sabse chhote ko dega, purani list ke hisaab se nahi. Heap poori sorted copy bankar nahi baithta. Woh sirf itna wada karta hai ki agla nikalne wala sabse chhota hai.

### 1.2 add and poll

`add` number ko heap mein daalta hai aur us wade ko todta nahi. `poll` root nikalta hai, matlab abhi ka sabse chhota, aur bache hue numbers ko phir se usi wade pe laata hai. Dono kaam `PriorityQueue` ke andar hote hain. Aapki file mein nodes ko upar neeche shift karne wala loop dikhta nahi.

`MinHeapDemo` teen `add` karta hai: pehle 5, phir 1, phir 3. Uske baad do `poll`. Pehla poll 1 deta hai, kyunki teen mein sabse chhota 1 hai. Uske baad andar 5 aur 3 bachte hain. Doosra poll 3 deta hai, kyunki 3, 5 se chhota hai. 5 abhi bhi andar hai. `main` teesri baar poll nahi karta, isliye 5 output mein aata hi nahi. Output do lines hai, teen numbers ki poori story nahi.

Agar aap heap object ko `println` kar do, `add` ke turant baad, Java `toString` andar ka layout dikhati hai. `5, 1, 3` ke baad woh layout `[1, 5, 3]` hota hai. Yeh sorted line nahi hai. Sorted line `1, 3, 5` hoti. `5` beech mein isliye hai kyunki yeh heap ka array hai, print ka order nahi. Is chapter ka program yeh `toString` print karta hi nahi. Woh `poll` karta hai. Poll ka order `1` phir `3` hai.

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

## 2. Top K

:::company
name: Zomato
hi: Zomato har driver ki lambi list ki jagah kuch hi seats rakhta hai. Nearest driver phir bhi sabse chhoti distance hai. Uber bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai.
en: Zomato keeps a short list of drivers instead of sorting every driver. The nearest driver is still the smallest distance. Uber uses the same public idea. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Only K seats
subtitle: Jaise Zomato lambi list ki jagah chhoti list rakhe
nodes: Add | Size | Drop
captions: new number | limit K | current smallest
pill: ok | short list
step: 1. Add the number | Naya number heap mein jaata hai | focus: 0
step: 2. Past K | Size K se badi ho to abhi ka sabse chhota poll hota hai | focus: 1
step: 3. Drop | "Only K seats" mein Drop aakhri stop hai, Size ke baad. Neeche likha "current smallest" batata hai ki is stop pe kya dekhna hai: Drop ka matlab yahan current smallest hai. | focus: 2
:::

### 2.1 Keep only K

:::steps
title: Keep only K
subtitle: Jaise Keep only K ko chhote example se trace karo
nodes: 2 | 4, 1, 7, 3 | poll | heap.add(v)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 2 | Kabhi aapko poori sorted list nahi chahiye. | focus: 0
step: 2. 4, 1, 7, 3 | Aapko sirf K sabse bade chahiye. | focus: 1
step: 3. poll | Is file mein K hai, list hai. | focus: 2
step: 4. heap.add(v) | Idea yeh hai ki heap mein K se zyada numbers na rahein. | focus: 3
:::

Kabhi aapko poori sorted list nahi chahiye. Aapko sirf K sabse bade chahiye. Is file mein K `2` hai, list `4, 1, 7, 3` hai. Idea yeh hai ki heap mein K se zyada numbers na rahein. Jo numbers ant tak seats pe bache, wahi top 2 hain.

Min-heap yahan isliye hai kyunki humein group ka sabse kamzor pata hona hai. Kamzor matlab in do seats ka sabse chhota. Naya number aaye to teen mein se sabse chhote ko hata dete hain. Min-heap woh sabse chhota `poll` se turant de deta hai. Max-heap sabse bada de deta, aur sabse kamzor seat chhup jaati. Top largest ke liye chhoti heap, yeh pehli baar ulta lagta hai. Trace ke baad seedha lagega.

Loop har value pe do kaam karta hai. Pehle `heap.add(v)`. Phir agar `heap.size() > 2` ho to `heap.poll()`. Poll ki return value is loop mein use nahi hoti. Woh number phenk diya gaya. Size check `> 2` hai, `>= 2` nahi. Size 2 allowed hai. Teesra number aane ke baad hi ek poll hota hai.

Socho coach ke paas sirf do chairs hain, best time ke liye. Teesra runner aaye to teen mein se sabse kamzor time wali chair chhodta hai. Coach ko har baar poori city ki list sort nahi karni. Uske paas do chairs aur ek sawal hai: in mein sabse kamzor kaun hai?

### 2.2 Throw away the current smallest

Trace ko numbers ke saath likho. Shuru mein heap khaali hai.

4 aata hai. Size 1 hai. Poll nahi hota. Heap mein 4 hai.

1 aata hai. Size 2 hai. Poll nahi hota. Heap mein 1 aur 4 hain. Sabse chhota 1 hai.

7 aata hai. Size 3 ho jaati hai, jo 2 se badi hai. Poll 1 nikal deta hai, kyunki 1 in teen mein sabse chhota hai. Bachta hai 4 aur 7.

3 aata hai. Heap mein 3, 4, 7. Size 3. Poll 3 ko nikal deta hai, kyunki 3 ab sabse chhota hai. 3 aaya aur usi iteration mein chala gaya. Bachta hai 4 aur 7.

Loop khatam. Ab do poll output ke liye hain. Min-heap pehle 4 deta hai, phir 7. Variables ka naam `smaller` aur `larger` isi order ko kehta hai. Top 2 largest `7` aur `4` hain. Print unhe bade se chhote ki taraf nahi karta. Print poll ka order hai, chhota pehle.

1 isliye bahar gaya kyunki 7 aane par teen mein woh sabse chhota tha, aur do seats se zyada log the. 3 isliye bahar gaya kyunki 4 aur 7 usse bade the. Jo ant mein bacha, woh do sabse bade hain. Agar list mein baad mein 9 hota, to 9 aane par poll 4 ko hata deta, aur seats pe 7 aur 9 rehte. Rule wahi hai: extra number aaye to current sabse chhota hatao.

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

Pehli line top 2 mein se chhoti hai. Doosri line badi hai. `1` aur `3` is output mein nahi aate, kyunki woh beech mein poll ho kar phenk diye gaye. Agar pehli line `7` aaye, to aap max-heap ki ummeed se padh rahe ho. Yeh file min-heap hai. Chhota winner pehle nikalta hai.

## 3. Heap versus full sort

:::company
name: Swiggy
hi: Swiggy agla nearest driver poori city ko sort kiye bina nikal hai, kyunki nearest sabse chhoti distance hai. Uber bhi yahi public idea use karta hai. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Swiggy takes the next nearest driver without sorting every driver in the city, because the nearest driver is the smallest distance. Uber uses the same public idea. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Next nearest, not a full sort
subtitle: Jaise Swiggy poori city sort kiye bina nearest driver nikale
nodes: Ask | Heap | Answer
captions: next driver | smallest distance | poll
pill: ok | few
step: 1. Need one driver | Sabse chhoti distance kaafi hai | focus: 0
step: 2. Skip the full sort | Poori sorted line tab chahiye jab har number ka order chahiye | focus: 1
step: 3. Answer | "Next nearest, not a full sort" mein Answer aakhri stop hai, Heap ke baad. Neeche likha "poll" batata hai ki is stop pe kya dekhna hai: Answer ka matlab yahan poll hai. | focus: 2
:::

### 3.1 You need a few values

:::steps
title: You need a few values
subtitle: Jaise You need a few values ko chhote example se trace karo
nodes: 4, 1, 7, 3 | 1, 3, 4, 7 | MinHeapDemo | 2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 4, 1, 7, 3 | ko poora sort karoge to milega. | focus: 0
step: 2. 1, 3, 4, 7 | Ant ke do numbers top 2 hain, bas unka order ulta dikhega agar sort chhota-se-bada hai. | focus: 1
step: 3. MinHeapDemo | Char numbers pe farak chhota hai. | focus: 2
step: 4. 2 | Farak tab dikhta hai jab list lakh numbers ki ho aur aapko 2, ya 10, sabse bade chahiye. | focus: 3
:::

`4, 1, 7, 3` ko poora sort karoge to `1, 3, 4, 7` milega. Ant ke do numbers top 2 hain, bas unka order ulta dikhega agar sort chhota-se-bada hai. Char numbers pe farak chhota hai. Farak tab dikhta hai jab list lakh numbers ki ho aur aapko 2, ya 10, sabse bade chahiye. Heap us waqt sirf K seats pakadta hai. Poori list ka naya sorted copy nahi banata.

Doosra farak yeh hai ki numbers beech mein aate rehte hain. Min-heap pe aap kabhi bhi poll karke "abhi tak ka sabse chhota" le sakte ho, phir naya number add kar sakte ho. `MinHeapDemo` wahi dikhata hai, bina top-K limit ke. Poora sort tab seedha hai jab aapko har number ka final order ek saath chahiye, aur list badal nahi rahi. Heap tab seedha hai jab aapko agla chhota chahiye, ya sirf K bade chahiye.

Top K wali file K ko `2` hard code karti hai. `size() > 2` wahi jagah hai. K badalna ho to yahi `2` badlega, aur ant mein utni baar poll karoge jitni seats bachi hon. Is sample mein do seats hain, isliye do poll output hain. Loop ke andar wala poll output nahi hai. Woh safai hai.

Interview mein yeh line yaad rakho. "Sabse bade K chahiye, heap min-heap hai, size K hai, kyunki poll sabse kamzor ko hataata hai." Ulta bol doge to code bhi ulta ho jayega. Max-heap of size K sabse chhote K nikalne ke kaam aati hai, kyunki usme poll sabse bade ko hataata hai. Is chapter ka sawal largest ka hai, isliye heap min hai.

### 3.2 The heap is not a sorted print

:::steps
title: The heap is not a sorted print
subtitle: Jaise The heap is not a sorted print ko chhote example se trace karo
nodes: poll | 5, 1, 3 | [1, 5, 3] | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. poll | Heap ka wada sirf root ka hai: agla sabse chhota dega. | focus: 0
step: 2. 5, 1, 3 | Woh yeh wada nahi karta ki object ko print karoge to poori line sorted dikhegi. | focus: 1
step: 3. [1, 5, 3] | aur children hain, aur woh aapas mein sorted nahi hain. | focus: 2
step: 4. 1 | left mein hai, right mein, chhota hai. | focus: 3
:::

Heap ka wada sirf root ka hai: agla `poll` sabse chhota dega. Woh yeh wada nahi karta ki object ko print karoge to poori line sorted dikhegi. `5, 1, 3` ke baad layout `[1, 5, 3]` hai. `1` sahi jagah root pe hai. `5` aur `3` children hain, aur woh aapas mein sorted nahi hain. `5` left mein hai, `3` right mein, `3` chhota hai. BST hota to yeh shape rule todti. Heap ke liye yeh theek hai, kyunki dono children parent `1` se bade hain.

Isliye `for` loop se heap ke andar ghum kar "sorted nikaal liya" mat kehna. Iterator bhi layout ghumta hai, poll wala order nahi. Sorted nikalna ho to tab tak poll karo jab tak heap khaali na ho, ya jab tak aapko jitne numbers chahiye woh mil na jaayen. Har poll agla chhota deta hai. `MinHeapDemo` do poll karke ruk jaata hai, isliye aap `1` aur `3` dekhte ho, `5` nahi.

Top K ke ant mein bhi yahi baat hai. Seats pe `4` aur `7` hain. Pehla poll `4` hai, doosra `7`. Yeh top 2 ki chhoti-se-badi print hai. "Sabse bada pehle" chahiye ho to in do numbers ko ulta padhna padega. File ulta nahi karti. Output ko galat mat samajhna agar `7` pehli line pe nahi hai.

> Yaad rakho: `PriorityQueue` integers pe min-heap hai. `poll` sabse chhota nikalta hai. Top K largest ke liye heap ka size K rakho aur extra aane pe usi sabse chhote ko phenk do. Heap ka seedha print sorted line nahi hota.

Do programs ko alag se chalao. `MinHeapDemo` ka output `1` phir `3` hai. `TopK` ka output `4` phir `7` hai. Pehla program teen numbers mein se chhote nikalta hai. Doosra program bade rakhta hai aur un bade mein se chhote ko pehle print karta hai. Dono mein poll ka matlab same hai. Rehne ka faisla alag hai.

## Complexity

Java `PriorityQueue` min-heap hai. `add` aur `poll` heap ki height tak chalte hain. `n` elements pe height `log n` hai, time `O(log n)`. `peek` sirf root dekhta hai, `O(1)`. Sample `5, 1, 3` ke baad poll order `1` phir `3` hai. `toString` `[1, 5, 3]` sorted line nahi hai. Use answer mat banana.

Top `2` largest, array `4, 1, 7, 3`, ek size `2` ka min-heap rakhta hai. Har element ek `add` hai, aur size `2` se badi ho to `poll`. Time `O(n log k)` jahan `k = 2`. Poora sort `O(n log n)` hai. `k` chhota ho to heap sasta hai. `k = n` ho to heap bhi `O(n log n)` ke kareeb hai. Khali heap pe `poll` null deta hai, `int` mein auto-unbox crash hai. Ek element pe heap wahi element rakhti hai. Build-heap ka alag bill `O(n)` hai. Ek-ek `add` se banana `O(n log n)` hai. Yeh file ek-ek `add` karti hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| add | `O(log n)` | `O(n)` | Height tak upar. Naya element ant se bubble up. |
| poll | `O(log n)` | `O(1)` | Root hat-ta hai, aakhri element neeche baithta hai. |
| peek | `O(1)` | `O(1)` | Sirf root. Khali pe null. |
| Top k with a heap of size k | `O(n log k)` | `O(k)` | Chhota k sasta hai. `k = n` sort ke kareeb. |
| Heapify from an array | `O(n)` | `O(1) extra` | Neeche se sift. Yeh file yeh raasta nahi dikhati, bill jaanne layak hai. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/). Size `k` ka min-heap `O(n log k)`. `k` 1-based hai. Duplicates allowed.

:::answer
**Jawab:** `5`. `k = 2`, doosra sabse bada.

`3, 2, 1, 5, 6, 4`. Min-heap size `2`. `3` aur `2` rehte hain, `1` inse chhota hai, poll. `5` aata hai, `2` nikalta hai. `6` aata hai, `3` nikalta hai. `4` aata hai aur khud chhota hokar nikal jaata hai. Peek `5`. `k` 1-based hai, `k = 1` sabse bada hota. Duplicates allowed hain. `O(n log k)`.

```java Dsa15I1.java run
import java.util.PriorityQueue;
public class Dsa15I1 {
    public static void main(String[] args) {
        // a min-heap of size k keeps the k largest, and the peek is the kth
        int[] a = {3, 2, 1, 5, 6, 4};
        int k = 2;
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > k) heap.poll();
        }
        System.out.println(heap.peek());
    }
}
```

**Expected output**

```output
5
```

**Time and space:** Min-heap `O(n log k)` time aur `O(k)` space hai.

**Edges:** `k = 1` sabse bada. `k = n` sabse chhota, poora array. Khali array pe peek illegal hai. Do barabar `5` dono seats pe reh sakte hain.
:::

2. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). Pehle counts `O(n)`, phir heap `O(n log k)`.

:::answer
**Jawab:** `1` aur `2`.

`1, 1, 1, 2, 2, 3`. Counts `3`, `2`, `1`. Min-heap size `2` frequency se. `3` sabse kamzor, nikal jaata hai. Bachte `1` (teen baar) aur `2` (do baar). Counts `O(n)`, heap `O(n log k)`.

```java Dsa15I2.java run
import java.util.HashMap;
import java.util.Map;
import java.util.PriorityQueue;
public class Dsa15I2 {
    public static void main(String[] args) {
        // keep the k highest frequencies in a min-heap
        int[] a = {1, 1, 1, 2, 2, 3};
        int k = 2;
        Map<Integer, Integer> count = new HashMap<>();
        for (int v : a) count.put(v, count.getOrDefault(v, 0) + 1);
        PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> count.get(x) - count.get(y));
        for (int v : count.keySet()) {
            heap.add(v);
            if (heap.size() > k) heap.poll();
        }
        int[] out = new int[k];
        for (int i = k - 1; i >= 0; i--) out[i] = heap.poll();
        System.out.println(out[0]);
        System.out.println(out[1]);
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** Counts `O(n)` time, heap `O(n log k)` time, space `O(n)`.

**Edges:** `k = 1` sabse frequent. Barabar frequency ka order fixed nahi. Khali array pe koi number nahi. Ek number `k = 1` pe wahi.
:::

3. [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/). Do heaps. Har add `O(log n)`. Median `O(1)`. Even count pe average.

:::answer
**Jawab:** do numbers ke baad `1.5`, teen ke baad `2.0`.

`1` lower max-heap pe. `2` upper min-heap pe. Even count, average `(1+2)/2 = 1.5`. `3` aata hai, balance ke baad lower pe `2` aur upper pe `3`. Odd count, median lower ka top `2.0`. Har add `O(log n)`. Median `O(1)`.

```java Dsa15I3.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class Dsa15I3 {
    public static void main(String[] args) {
        // lower is a max-heap, upper is a min-heap, sizes stay within one
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();
        int[] data = {1, 2, 3};
        for (int i = 0; i < data.length; i++) {
            low.add(data[i]);
            high.add(low.poll());
            if (high.size() > low.size()) low.add(high.poll());
            if (i == 1 || i == 2) {
                if (low.size() > high.size()) System.out.println((double) low.peek());
                else System.out.println((low.peek() + high.peek()) / 2.0);
            }
        }
    }
}
```

**Expected output**

```output
1.5
2.0
```

**Time and space:** Har add `O(log n)` time hai. Median `O(1)`. Do heaps `O(n)` space.

**Edges:** Ek number pe median wahi number. Even count average. Khali stream pe peek illegal hai. Negative numbers order ko nahi todte.
:::

4. [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/). Max-heap size `k` `O(n log k)`. Distance ka square kaafi hai, sqrt zaroori nahi.

:::answer
**Jawab:** `(-2, 2)`.

`(1, 3)` ka square `1+9 = 10`. `(-2, 2)` ka square `4+4 = 8`. `k = 1`. Max-heap door wale ko upar rakhta hai. `10` `8` se bada hai, poll. Bacha `(-2, 2)`. Sqrt zaroori nahi, square ka order same hai. `O(n log k)`.

```java Dsa15I4.java run
import java.util.PriorityQueue;
public class Dsa15I4 {
    public static void main(String[] args) {
        // max-heap of size k drops the farther point, compare squares
        int[][] pts = {{1, 3}, {-2, 2}};
        int k = 1;
        PriorityQueue<int[]> heap = new PriorityQueue<>(
            (p, q) -> (q[0] * q[0] + q[1] * q[1]) - (p[0] * p[0] + p[1] * p[1]));
        for (int[] p : pts) {
            heap.add(p);
            if (heap.size() > k) heap.poll();
        }
        int[] best = heap.peek();
        System.out.println(best[0] + " " + best[1]);
    }
}
```

**Expected output**

```output
-2 2
```

**Time and space:** Max-heap `O(n log k)` time aur `O(k)` space hai.

**Edges:** `k = 1` sabse nazdeek. `k` points ke barabar ho to sab points. Origin `(0, 0)` distance `0`. Barabar distance pe koi bhi `k` chalega.
:::

5. [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/). Max-heap har smash `O(log n)`. Ant mein `0` ya `1` stone.

:::answer
**Jawab:** `1`.

`2, 7, 4, 1, 8, 1`. Max-heap se `8` aur `7`, farak `1` wapas. Phir `4` aur `2`, farak `2`. Phir `2` aur `1`, farak `1`. Phir `1` aur `1`, farak `0`, wapas nahi. Ek stone `1` bachta hai. Har smash `O(log n)`. Ant mein `0` ya `1` stone.

```java Dsa15I5.java run
import java.util.Collections;
import java.util.PriorityQueue;
public class Dsa15I5 {
    public static void main(String[] args) {
        // smash the two heaviest, put the positive difference back
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : new int[]{2, 7, 4, 1, 8, 1}) heap.add(s);
        while (heap.size() > 1) {
            int a = heap.poll();
            int b = heap.poll();
            if (a != b) heap.add(a - b);
        }
        System.out.println(heap.isEmpty() ? 0 : heap.poll());
    }
}
```

**Expected output**

```output
1
```

**Time and space:** Har smash `O(log n)` hai, total `O(n log n)` time, space `O(n)`.

**Edges:** Ek stone wahi weight. Do barabar stones `0`. Khali `0`. Farq `0` heap mein wapas nahi jaata.
:::

6. [Task Scheduler](https://leetcode.com/problems/task-scheduler/). Frequencies ka max. Heap simulation ya formula. Idle count bhoolna galat hai.

:::answer
**Jawab:** `8`.

`A A A B B B`, `n = 2`. Max frequency `3`, do tasks us frequency pe. Formula `(3-1)*(2+1) + 2 = 8`. Schedule `A B idle A B idle A B`. Idle bhoolne se `6` aa jaata hai, jo galat hai. Tasks ki lambai `6` se `8` bada hai.

```java Dsa15I6.java run
public class Dsa15I6 {
    public static void main(String[] args) {
        // (maxFreq - 1) gaps of n+1, plus the tasks that share that max
        char[] tasks = {'A', 'A', 'A', 'B', 'B', 'B'};
        int n = 2;
        int[] freq = new int[26];
        for (char c : tasks) freq[c - 'A']++;
        int max = 0;
        int ties = 0;
        for (int f : freq) {
            if (f > max) { max = f; ties = 1; }
            else if (f == max) ties++;
        }
        int formula = (max - 1) * (n + 1) + ties;
        System.out.println(Math.max(formula, tasks.length));
    }
}
```

**Expected output**

```output
8
```

**Time and space:** Frequency `O(n)` time aur `O(1)` space `26` pe. Heap simulation `O(n log k)` ho sakti hai.

**Edges:** `n = 0` pe idle nahi, lambai tasks ke barabar. Ek task `1`. Max frequency `1` pe idle nahi jab `n` chhota ho aur tasks kaafi hon. Idle bhoolna answer chhota kar deta hai.
:::

7. [Merge K Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/). Heap size `k`, time `O(n log k)`. `k` 0 ho to null.

:::answer
**Jawab:** `1 1 2 3 4 4 5 6`.

Lists `1→4→5`, `1→3→4`, `2→6`. Heap teen heads rakhta hai. Har baar sabse chhota nikalta hai aur uska next heap mein aata hai. Size `k` rehti hai jab tak lists khatam na hon. `O(n log k)`. `k = 0` pe jawab `null`.

```java Dsa15I7.java run
import java.util.PriorityQueue;
public class Dsa15I7 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // the heap holds one node from each list, always the current head
        Node a = new Node(1); a.next = new Node(4); a.next.next = new Node(5);
        Node b = new Node(1); b.next = new Node(3); b.next.next = new Node(4);
        Node c = new Node(2); c.next = new Node(6);
        PriorityQueue<Node> heap = new PriorityQueue<>((x, y) -> x.value - y.value);
        if (a != null) heap.add(a);
        if (b != null) heap.add(b);
        if (c != null) heap.add(c);
        StringBuilder sb = new StringBuilder();
        while (!heap.isEmpty()) {
            Node n = heap.poll();
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
            if (n.next != null) heap.add(n.next);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 1 2 3 4 4 5 6
```

**Time and space:** Heap size `k`, time `O(n log k)`, space `O(k)`.

**Edges:** `k = 0` pe result `null`. Ek list waisi ki waisi. Khali list heap mein nahi jaati. Barabar heads pe koi bhi pehle nikal sakta hai, yahan value compare stable nahi.
:::
## Summary

- **1. Min-heap.** Min-heap ek tree hai jisme parent apne children se chhota ya barabar hota hai.
- **2. Top K.** Kabhi aapko poori sorted list nahi chahiye.
- **3. Heap versus full sort.** `4, 1, 7, 3` ko poora sort karoge to `1, 3, 4, 7` milega.
- `PriorityQueue` integers pe min-heap hai. `poll` sabse chhota nikalta hai. Top K largest ke liye heap ka size K rakho aur extra aane pe usi sabse chhote ko phenk do. Heap ka seedha print sorted line nahi hota.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `5, 1, 3` mein pehla poll 1 kyun hai, jab 5 pehle add hua tha?

:::answer
**Jawab:** pehla poll `1` hai. `5` pehle add hua, par min-heap root pe sabse chhota rakhta hai.

`5` akela root. `1` usse chhota hai, root ban jaata hai. `3` child rehta hai. Poll root `1` nikalta hai, arrival order nahi.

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

**Time and space:** Teen adds `O(log n)` each, poll `O(log n)`. Space `O(n)`.

**Edges:** Ek number pe poll wahi hai, chahe woh bada ho. Khali heap pe poll `null` deta hai. Do barabar numbers mein se koi bhi pehle nikal sakta hai.
:::

2. Doosra poll 5 kyun nahi hai?

:::answer
**Jawab:** doosra poll `3` hai, `5` nahi. `3 < 5`, isliye `3` pehle nikalta hai. `5` andar reh jaata hai.

`1` nikalne ke baad bache `5` aur `3`. Naya root `3` hai. Doosra poll `3`. `5` teesra hota, program use nahi nikalta.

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

**Time and space:** Do polls `O(log n)` hain. Space `O(n)`.

**Edges:** Sirf `5` aur `1` hon to doosra poll `5` hi hai. Khali pe doosra poll `null`. Ek element pe doosra poll `null`.
:::

3. Top K trace mein 1 kab poll hota hai, aur 3 kab?

:::answer
**Jawab:** `1` tab poll hota hai jab `7` aata hai. `3` tab poll hota hai jab `3` khud aata hai.

`4` size `1`. `1` size `2`, abhi poll nahi, kyunki `> 2` false hai. `7` size `3`, poll `1`. Bachte `4, 7`. `3` size `3`, poll `3`. Bachte `4, 7`.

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

**Time and space:** Loop `O(n log k)` time hai, heap `O(k)` space.

**Edges:** Do hi numbers hon to koi poll nahi. Ek number poll nahi hota. `9` baad mein aaye to `4` nikal jaata, `7` aur `9` rehte.
:::

4. Ant mein `4` phir `7` kyun print hota hai, `7` phir `4` kyun nahi?

:::answer
**Jawab:** `4` phir `7`, kyunki poll min-heap ka order hai. Bade se chhote ki line nahi.

Ant mein seats pe `4` aur `7` hain. Pehla poll chhota `4`. Doosra `7`. Top 2 largest `7` aur `4` hain, print unhe ulta nahi karta.

```java Dsa15Q4.java run
import java.util.PriorityQueue;
public class Dsa15Q4 {
    public static void main(String[] args) {
        // poll order is smallest first, so 4 prints before 7
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : a) {
            heap.add(v);
            if (heap.size() > 2) heap.poll();
        }
        System.out.println(heap.poll());
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
4
7
```

**Time and space:** Build `O(n log k)` time, do polls `O(log k)`. Space `O(k)`.

**Edges:** Ek hi survivor ho to doosra poll `null`. Do barabar numbers ka order fixed nahi. Max-heap pehle `7` deta, yeh file min hai.
:::

5. `heap.size() > 2` ko `>= 2` kar doge to pehli do values ka kya hoga?

:::answer
**Jawab:** `1` doosri value aate hi nikal jaata hai. `4` `7` aate hi nikal jaata hai. Dono pehle values saath nahi rehti.

`4` size `1`, `>= 2` false. `1` size `2`, poll `1`, bacha `4`. `7` size `2`, poll `4`, bacha `7`. `3` size `2`, poll `3`. Pehli do values `4` aur `1` ant tak nahi pahunchti.

```java Dsa15Q5.java run
import java.util.PriorityQueue;
public class Dsa15Q5 {
    public static void main(String[] args) {
        // size >= 2 polls as soon as the second value arrives
        int[] a = {4, 1, 7, 3};
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        StringBuilder dropped = new StringBuilder();
        for (int v : a) {
            heap.add(v);
            if (heap.size() >= 2) {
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
1 4 3
```

**Time and space:** Har add `O(log n)` time. Heap size `1` pe atki rehti hai, space `O(1)`.

**Edges:** Ek number `>= 2` pe nahi girta, woh reh jaata hai. Khali heap pe poll nahi. `> 2` wapas lagao to `4` aur `1` teesre number tak saath rehte hain.
:::

6. Heap ka `toString` `[1, 5, 3]` sorted kyun nahi hai?

:::answer
**Jawab:** `[1, 5, 3]` heap array hai, sorted line nahi. Root `1`, children `5` aur `3`.

Parent children se chhota ya barabar hai. `5` aur `3` bhai hain, unka aapas mein order zaroori nahi. Sorted hota to `[1, 3, 5]`. Poll sorted nikalta hai, `toString` nahi.

```java Dsa15Q6.java run
import java.util.PriorityQueue;
public class Dsa15Q6 {
    public static void main(String[] args) {
        // toString is the heap array, parent before children, siblings unsorted
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(3);
        System.out.println(heap);
    }
}
```

**Expected output**

```output
[1, 5, 3]
```

**Time and space:** Teen adds `O(log n)`. Array `O(n)` space.

**Edges:** Ek number `[5]`, sorted bhi wahi. Khali `[]`. Do numbers pe chhota root, doosra child, woh line sorted dikh sakti hai. Teesra sibling order ko khol deta hai.
:::

7. Ordinary queue aur is priority queue mein agla number kaun decide karta hai?

:::answer
**Jawab:** ordinary queue arrival decide karti hai, agla `5`. Priority queue sabse chhota decide karta hai, agla `1`.

Dono mein `5`, phir `1`, phir `3`. `removeFirst` pehle aaye `5` ko deta hai. `poll` root `1` ko deta hai. Time nahi, value.

```java Dsa15Q7.java run
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.PriorityQueue;
public class Dsa15Q7 {
    public static void main(String[] args) {
        // arrival order picks 5, the min-heap picks 1
        Deque<Integer> queue = new ArrayDeque<>();
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int v : new int[]{5, 1, 3}) {
            queue.addLast(v);
            heap.add(v);
        }
        System.out.println(queue.removeFirst());
        System.out.println(heap.poll());
    }
}
```

**Expected output**

```output
5
1
```

**Time and space:** Queue remove `O(1)` amortized. Heap poll `O(log n)`. Dono `O(n)` space.

**Edges:** Ek number pe dono wahi dete hain. Khali queue remove throw karta hai, khali heap poll `null`. Sorted arrival pe dono agla same ho sakta hai.
:::

## Assignment

Kagaz pe min-heap of size 2 banao, bilkul `TopK` wale rule se. Numbers is order mein aayenge: `9, 2, 8, 1, 5`. Har number ke baad size dekho. Size 2 se badi ho to sabse chhota hatao. Ant mein do poll likho, chhota pehle. Phir `TopK` ke array ko is list se badal ke chalao aur kagaz se milao.

Trace aisa chalega. 9 akela rehta hai. 2 aane ke baad size 2 hai, abhi kuch nahi hata. 8 aane ke baad teen mein se 2 hata hai, seats pe 8 aur 9 rehte hain. 1 aata hai aur usi waqt sabse chhota hokar nikal jaata hai. 5 aata hai aur woh bhi 8 aur 9 se chhota hai, isliye nikal jaata hai. Ant ke do poll `8` phir `9` hone chahiye. Agar `9` pehle print ho, to aap poll ko max samajh rahe ho. Yeh heap min hai. Saath mein `MinHeapDemo` ko mat badalna. Usme size ki limit nahi hai. Dono files do alag sawal hain.

## Q&A

:::qa
Min-heap se sabse chhota pehle kyun nikalta hai?
---
Min-heap mein parent apne children se chhota ya barabar hota hai. Isliye root poore heap ka sabse chhota hota hai. `poll` us root ko nikalta hai. Java ka `PriorityQueue<Integer>` bina comparator ke yahi natural order rakhta hai. `MinHeapDemo` mein `1`, `5` aur `3` dono se chhota hai, isliye pehli line `1` hai.

Left aur right ka aapas ka order is wade mein shamil nahi hai. `5` left mein aur `3` right mein ho sakta hai. Dono `1` se bade hain, heap ke liye kaafi hai. BST hota to `3` ko left ki taraf hona padta. Yahan aap search left-right se nahi likh rahe. Aap `add` aur `poll` se kaam chala rahe ho.
:::

:::qa
Top 2 largest ke liye min-heap of size 2 kyun rakhte hain?
---
Humein do sabse bade chahiye, lekin hataana humein us group ke sabse kamzor ko hai. Kamzor sabse chhota hota hai. Min-heap us chhote ko root pe rakhta hai, isliye `poll` use hata deta hai. Size 2 se aage badhe to yahi hataana hota hai. Jo do bachte hain, woh us waqt ke bade numbers hain. `4, 1, 7, 3` ke baad `4` aur `7` bachte hain.

Max-heap yahan ulta kaam karta. Woh sabse bade ko nikalta, matlab aap apna best number phenk dete. Top smallest chahiye ho to max-heap of size K sochna. Is file ka sawal largest ka hai, isliye heap min hai aur size `2` hai.
:::

:::qa
TopK ke output mein 1 aur 3 kyun nahi aate?
---
1 tab nikalta hai jab 7 aata hai. Us waqt heap mein 1, 4, aur 7 hote hain, size 3 hai, aur poll sabse chhote 1 ko phenk deta hai. 3 tab nikalta hai jab woh khud add hota hai. Us waqt 4 aur 7 pehle se seats pe hain. 3 unse chhota hai, size 3 ho jaati hai, aur poll 3 ko turant hata deta hai.

Output wale do poll loop ke baad hain. Unke haath mein sirf bache hue `4` aur `7` hain. Pehla poll `4` hai, doosra `7`. Phenke hue numbers return karke print nahi kiye gaye. Loop mein `poll()` ki value kisi variable mein gayi hi nahi.
:::

:::qa
Heap ko seedha print karna sorted line kyun nahi deta?
---
`PriorityQueue` ka `toString` andar ka layout dikhata hai. `5, 1, 3` add karne ke baad woh `[1, 5, 3]` hai. Root `1` sahi hai, kyunki woh sabse chhota hai. Baaki numbers heap ke parent-child rule mein hain, ek sorted row mein nahi. `5` aur `3` aapas mein badhe hue order mein nahi hain.

Sorted line chahiye ho to `poll` baar baar karo. Har poll agla chhota dega: `1`, phir `3`, phir `5`. `MinHeapDemo` sirf do baar poll karta hai, isliye `5` dikhta nahi. Iterator se ghumoge to layout milega, poll wala order nahi. Interview mein "heap print kar diya, sort ho gaya" mat kehna.
:::

:::qa
Ordinary queue aur priority queue mein farak kya hai?
---
Ordinary queue ek line hai. Jo pehle `add` hua, woh pehle `remove` hota hai. Tree wale level order ne yahi use kiya tha. Number ki value se koi farak nahi pada tha. `2` isliye `4` se pehle nikla tha kyunki woh queue mein pehle laga tha.

Priority queue mein aane ka time faisla nahi karta. Min-heap mein chhota number pehle nikalta hai, chahe woh baad mein add hua ho. `1` teen numbers mein sabse baad ke kareeb aaya, phir bhi pehle poll hua. Dono ko `queue` kehne se kaam mix mat karo. Ek level order ke liye hai. Doosra "ab sabse chhota kaun" ke liye hai.
:::

:::qa
Size check `> 2` ka matlab kya hai?
---
Heap ko do seats tak rehne dena hai. Size 1 aur size 2 pe poll nahi hota, kyunki abhi extra koi nahi. Size 3 bante hi ek poll hota hai, aur size wapas 2 ho jaati hai. `4` aur `1` dono bina poll ke andar rehte hain. `7` teesra ban kar `1` ko nikalwata hai.

Agar condition `>= 2` kar do, to doosra number aate hi poll ho jayega. `4` ke baad `1` add hoga, size 2 hogi, aur poll `1` ko hata dega. Aage ka trace badal jayega, aur ant ki seats top 2 nahi rahengi. Barabar wala size allowed hona chahiye. Extra tab hai jab size K se badi ho.
:::
