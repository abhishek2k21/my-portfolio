---
title: Queue/Deque
slug: queue-deque
section: dsa
description: A FIFO queue, aur sliding window maximum with a deque of indexes.
tags: [queue, deque, window]
---

## Why it matters

Queue ek line hai jisme jo pehle aaya, woh pehle nikalta hai. Chai ki dukaan pe jo sabse pehle khada hua, uska glass pehle banta hai. Baad wala peeche judta hai. Is rule ka naam first in, first out hai. Stack pe jo baad mein aaya woh pehle nikalta tha. Queue ulta intezam hai. Yahan peeche se entry hai aur aage se exit.

Is chapter mein teen sawal hain. `addLast` aur `removeFirst` queue ko kaise chalate hain, aur print `10`, `20`, `30` us order ko kaise dikhata hai? Window maximum ki deque indexes kyun rakhti hai, window se bahar index aage se kyun hatta hai, aur peeche ki chhoti value kyun hatti hai? Front answer kyun hai, aur printed windows ek line pe kaise padhte hain?

Pehla program queue hai. `10` aata hai, phir `20`. Pehla nikalta `10` hai. Phir `30` peeche judta hai. Agle nikalte `20` aur `30` hain. Order `10`, `20`, `30` hai, chahe `30` beech mein aaya ho. Doosra program array `1, 3, 2, 5, 4` hai aur window ki size `3` hai. Teen windows ke maximum `3`, `5`, aur `5` hain. Program unhe ek line pe likhta hai: `3 5 5`.

## Definition

Queue first in, first out hai. Offer peeche jodta hai. Poll aage se hataata hai. Deque dono ends pe jod ya hata sakta hai. Window-maximum deque indexes rakhta hai, values nahi, aur un indexes ko decreasing value order mein rakhta hai. Front index current window ka maximum hai.

:::diagram
title: Jo pehle aaya, pehle nikalta hai
caption: enqueue A, phir B, phir C. dequeue A lautata hai. B naya front hai. C abhi back pe hai.
lane: front A | B | C back
:::

## Example

Brute force har window ka max scan karta hai, lagbhag n guna k comparisons. Better structure candidates ki deque hai. Optimal update un indexes ko hataata hai jo window ke left se bahar gir chuke, un indexes ko hataata hai jinki values naye value se chhoti hain, phir naya index push karta hai. Har index ek baar aata hai aur ek baar jaata hai, isliye pass O(n) time hai. Deque mein zyada se zyada k indexes hote hain.

### 1. Queue

Queue ka front woh hai jo sabse pehle aaya aur abhi tak nahi nikla. Back woh hai jahan naya number judta hai.

#### 1.1 First in first out

Phir `addLast(30)`. `30` peeche judta hai. Front `20` hai, back `30` hai. Agli `removeFirst` `20` print karti hai. Ab sirf `30` bacha hai. Aakhri `removeFirst` `30` print karti hai. Queue khali ho jaati hai. Teen lines `10`, `20`, `30` hain.

#### 1.2 addLast and removeFirst

`addLast` hamesha back pe likhta hai. `removeFirst` hamesha front se padhta hai. In dono ko mila kar queue banti hai. `addFirst` aur `removeLast` doosra intezam hain. Is demo mein woh nahi hain. Unhe beech mein mila doge to order `10`, `20`, `30` nahi rahega. Method ka naam padh kar socho: last pe add, first se remove.

Integer deque hai, `int` khud nahi. `10` andar `Integer` ban kar rehta hai. `println` number dikhata hai, object ka dump nahi. Aapko box karne ki alag line nahi likhni. `removeFirst` jo number deta hai wahi print ho jaata hai. Order aapne `addLast` ki calls se pakda hai.

```java QueueDemo.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class QueueDemo {
    public static void main(String[] args) {
        // lesson sample
        Deque<Integer> q = new ArrayDeque<>();
        q.addLast(10);
        q.addLast(20);
        System.out.println(q.removeFirst());
        q.addLast(30);
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
    }
}
```

**Expected output**

```output
10
20
30
```

Pehli line `10` hai, jo sabse pehle aaya tha. Doosri line `20` hai. Teesri line `30` hai, jo beech mein peeche juda tha aur sabse baad nikla. Queue ne `10`, phir `20`, phir `30` print kiya. Stack hota to pehla number `20` hota. Yahan pehla number `10` hai.

### 2. Deque of indexes

Window maximum mein har size `k` ki lagataar window ka sabse bada number chahiye. Deque values nahi, indexes rakhti hai. Front pe us window ke sabse bade number ka index rehta hai.

### 3. Window maximum

Jab window poori ho, tab front ki value us window ka maximum hai. Use print karo. Front se hatao mat, jab tak woh window chhod na de.

#### 3.2 Read the printed windows

Agar aap har max pe alag `println` likh do, to output teen lines ho jaayega aur is file ka expected ek line se match nahi karega. Builder wahi ek line pakadta hai. Space tabhi judta hai jab pehle se koi number pad chuka ho. Pehli window ke `3` se pehle space nahi aata.

```java WindowMax.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class WindowMax {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 3, 2, 5, 4};
        int k = 3;
        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
            if (i >= k - 1) {
                if (out.length() > 0) out.append(' ');
                out.append(a[dq.peekFirst()]);
            }
        }
        System.out.println(out);
    }
}
```

**Expected output**

```output
3 5 5
```

> Yaad rakho: queue `addLast` se peeche jodti hai aur `removeFirst` se aage nikalti hai, isliye `10` phir `20` phir `30` nikalta hai. Window maximum ki deque indexes rakhti hai. Bahar wala index front se hatta hai, chhoti value back se hatti hai, aur front ki value us window ka max hai: `3 5 5`.

## Dry run

Queue demo values offer karta hai aur phir sabse purana poll karta hai, isliye pehli printed line 10 hai, woh value jo hataye gaye values mein pehle gayi thi. Window demo indexes rakhta hai. Jab front index poori window ka max hota hai, program woh value print karta hai. Printed row 3 5 5 hai. Aage badhne se pehle bolo ki in teen numbers mein se kaun si window ka hai. Khaali poll zero nahi hai. Pehle size dekho.

## Common mistakes

- Window deque mein values rakhna aur phir yeh na pata hona ki value abhi window ke andar hai ya nahi. Index rakho.
- Peeche ke chhote indexes hatane se pehle naya index push karna. Deque decreasing nahi rehti.
- Front index ko hataana bhoolna jab woh k steps se zyada peeche ho.
- First-in-first-out ke liye stack. Sabse purana item neeche atak jaata hai.

## Summary

- **1. Queue.** Queue ka front woh hai jo sabse pehle aaya aur abhi tak nahi nikla.
- **2. Deque of indexes.** Window maximum mein har size `k` ki lagataar window ka sabse bada number chahiye.
- **3. Window maximum.** Jab window poori ho, tab front ki value us window ka maximum hai.
- queue `addLast` se peeche jodti hai aur `removeFirst` se aage nikalti hai, isliye `10` phir `20` phir `30` nikalta hai. Window maximum ki deque indexes rakhti hai. Bahar wala index front se hatta hai, chhoti value back se hatti hai, aur front ki value us window ka max hai: `3 5 5`.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `10` aur `20` ke baad pehla `removeFirst` `20` kyun nahi deta? `30` baad mein jud kar bhi aakhri kyun nikalta hai?

:::answer
**Jawab:** pehla `removeFirst` `10` deta hai, `20` nahi. `30` sabse baad nikalta hai kyunki woh sabse baad peeche juda. `addLast(10)`, `addLast(20)`. Front `10` hai. Pehla remove `10`. Phir `addLast(30)`, front ab `20` hai. Doosra remove `20`. Teesra remove `30`. Stack hota to pehla pop `20` hota.

```java Dsa12Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q1 {
    public static void main(String[] args) {
        // first in leaves first, so 30 is last even though it joins in the middle
        Deque<Integer> q = new ArrayDeque<>();
        q.addLast(10);
        q.addLast(20);
        System.out.println(q.removeFirst());
        q.addLast(30);
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
    }
}
```

**Expected output**

```output
10
20
30
```
:::

2. `push` aur `pop` isi `ArrayDeque` ko stack kaise bana dete hain, jabki `addLast` aur `removeFirst` queue banate hain?

:::answer
**Jawab:** `push` aur `pop` ek hi side use karte hain, isliye pehla pop `20` hai. `addLast` peeche jodta hai aur `removeFirst` aage nikalta hai, isliye pehla remove `10` hai. Dono `10` phir `20` rakhte hain. Stack last in first out hai. Queue first in first out hai.

```java Dsa12Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q2 {
    public static void main(String[] args) {
        // one side is a stack, two ends are a queue
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(10);
        stack.push(20);
        Deque<Integer> queue = new ArrayDeque<>();
        queue.addLast(10);
        queue.addLast(20);
        System.out.println(stack.pop());
        System.out.println(queue.removeFirst());
    }
}
```

**Expected output**

```output
20
10
```
:::

3. Khali deque pe ek extra `removeFirst` kya karta hai, aur is demo mein teen remove safe kyun hain?

:::answer
**Jawab:** extra `removeFirst` `NoSuchElementException` deta hai. Teen removes safe hain kyunki teen adds pehle ho chuke hain: `10`, `20`, `30`. Har remove se pehle andar ek number pada hai. Chautha remove khali deque pe hai. Nikalne ko kuch nahi.

```java Dsa12Q3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q3 {
    public static void main(String[] args) {
        // three adds make three removes safe, the fourth throws
        Deque<Integer> q = new ArrayDeque<>();
        q.addLast(10);
        q.addLast(20);
        q.addLast(30);
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
        System.out.println(q.removeFirst());
        try {
            q.removeFirst();
            System.out.println("no throw");
        } catch (RuntimeException ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
    }
}
```

**Expected output**

```output
10
20
30
NoSuchElementException
```
:::

## Interview Q&A

:::qa
Queue first in first out kaise rakhti hai?
---
Naya number `addLast` se peeche judta hai. Number `removeFirst` se aage nikalta hai. Jo sabse pehle andar aaya, woh sabse pehle bahar jaata hai, jab tak usse pehle wala nikal na chuka ho. Demo mein `10` pehle aaya, `20` baad mein. Pehla print `10` hai. `30` uske baad peeche judta hai aur sabse baad nikalta hai.
:::

:::qa
addLast aur removeFirst khali deque pe kya maangte hain?
---
`addLast` khali deque pe bhi chal sakta hai. Pehla number usi waqt front bhi hai aur back bhi. `removeFirst` khali deque pe nahi chalna chahiye. Nikalne ke liye koi number hai hi nahi, aur Java exception deti hai. Demo teen daalta hai aur teen nikalta hai. Har remove se pehle andar kuch pada hai.
:::

:::qa
Window maximum indexes kyun rakhti hai, values kyun nahi?
---
Value yeh nahi batati ki woh kis index pe thi. Window aage badhti hai to purana index bahar chala jaata hai. Sirf `3` pada ho to aap nahi jaante woh index `1` ka `3` hai ya koi aur.
:::

:::qa
Window se bahar index front se kaise hatta hai?
---
Window ka start `i - k + 1` hai. Jo index `i - k` ya usse chhota hai, woh start se pehle hai. `peekFirst` us index ko dekhta hai. `<=` sach ho to `removeFirst` use hataata hai. Loop hai, taaki ek se zyada purane indexes ek saath bahar hon to sab hatt jaayein.
:::

:::qa
Peeche ki chhoti value kyun hatti hai?
---
Naya number purane se bada ya barabar hai, aur naya index zyada der tak window mein rahega. Purana chhota index pehle bahar jaayega, aur jab tak andar hai tab bhi max nahi ban sakta. `i = 1` pe value `3` hai aur index `0` ki value `1` hai. `1` hatt jaata hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) — Easy
2. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) — Hard
3. [Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/) — Easy
4. [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/) — Easy
5. [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) — Medium
6. [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/) — Easy
