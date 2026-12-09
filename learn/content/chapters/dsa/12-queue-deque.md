---
title: Queue/Deque
slug: queue-deque
section: dsa
description: A FIFO queue, aur sliding window maximum with a deque of indexes.
tags: [queue, deque, window]
---

## Why it matters

Queue ek line hai. Jo pehle aaya, woh pehle nikalta hai. Naya number peeche judta hai. Stack pe jo baad mein aaya tha, woh pehle nikalta tha. Queue ulta intezam hai.

Teen sawal yeh hain. `addLast` aur `removeFirst` order `10`, `20`, `30` kaise banate hain? Window maximum ki deque indexes kyun rakhti hai? Front answer kyun hai, aur print ek line `3 5 5` kyun hai?

Pehla program queue hai. `10` aata hai, phir `20`. Pehla nikalta `10` hai. Phir `30` peeche judta hai. Agle nikalte `20` aur `30` hain. Doosra program array `1, 3, 2, 5, 4` hai. Window ki size `3` hai. Teen maximum `3`, `5`, aur `5` hain.

## Definition

Queue first in, first out hai. `addLast` peeche jodta hai. `removeFirst` aage se hatata hai. Jo insaan line mein pehle aaya, woh pehle jaata hai.

Deque dono ends pe jod ya hata sakti hai. Window-maximum deque indexes rakhti hai, values nahi. Woh indexes decreasing value order mein rehte hain. Front index current window ka maximum hai.

:::diagram
title: Jo pehle aaya, pehle nikalta hai
caption: enqueue A, phir B, phir C. dequeue A lautata hai. B naya front hai. C abhi back pe hai.
lane: front A | B | C back
:::

## Example

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Window maximum ka brute har window ka max scan karta hai. Comparisons lagbhag n guna k hain. Better structure candidates ki deque hai. Optimal update teen kaam karta hai. Woh indexes hatata hai jo window ke left se bahar gir chuke. Woh indexes hatata hai jinki values naye value se chhoti hain. Phir woh naya index push karta hai. Har index ek baar aata hai aur ek baar jaata hai. Time O(n) hai. Deque mein zyada se zyada k indexes hote hain.

### 1. Queue

Front woh number hai jo sabse pehle aaya aur abhi tak nahi nikla. Back woh jagah hai jahan naya number judta hai.

#### 1.1 First in first out

`addLast(10)` aur `addLast(20)` pehle hote hain. Front `10` hai. Pehli `removeFirst` `10` print karti hai. Phir `addLast(30)`. Front ab `20` hai. Back `30` hai. Agli `removeFirst` `20` print karti hai. Aakhri `removeFirst` `30` print karti hai. Queue khali ho jaati hai.

#### 1.2 addLast and removeFirst

`addLast` hamesha back pe likhta hai. `removeFirst` hamesha front se padhta hai. In dono se queue banti hai. `addFirst` aur `removeLast` doosra intezam hain. Is demo mein woh nahi hain. Unhe beech mein mila doge to order `10`, `20`, `30` nahi rahega.

Yeh `Deque<Integer>` hai, khali `int` nahi. `10` andar `Integer` ban kar rehta hai. `println` number dikhata hai. Aapko alag box line nahi likhni.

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

Pehli line `10` hai. Doosri line `20` hai. Teesri line `30` hai. `30` beech mein peeche juda tha aur sabse baad nikla. Stack hota to pehla number `20` hota. Yahan pehla number `10` hai.

### 2. Deque of indexes

Har size `k` ki lagataar window ka sabse bada number chahiye. Deque values nahi rakhti. Woh indexes rakhti hai. Sirf value se yeh nahi pata ki woh index abhi window ke andar hai ya nahi. Front pe us window ke sabse bade number ka index rehta hai.

### 3. Window maximum

Pehle front se woh index hatao jo `i - k` ya usse chhota ho. Woh window se bahar hai. Phir back se woh indexes hatao jinki value naye `a[i]` se chhoti ya barabar ho. Naya index zyada der tak window mein rahega. Phir naya index `addLast` karo.

Jab `i >= k - 1` ho, window poori hai. Front ki value us window ka maximum hai. Use print karo. Front se tab tak mat hatao jab tak woh window chhod na de.

#### 3.2 Read the printed windows

Array `1, 3, 2, 5, 4` hai. `k` `3` hai. Pehli window `1, 3, 2` ka max `3` hai. Doosri window `3, 2, 5` ka max `5` hai. Teesri window `2, 5, 4` ka max `5` hai.

Output ek line hai: `3 5 5`. Har max pe alag `println` teen lines bana dega. Woh is file ke expected se match nahi karega. Space tab judta hai jab pehle se koi number pad chuka ho. Pehle `3` se pehle space nahi aata.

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

> Yaad rakho: queue `addLast` se peeche jodti hai aur `removeFirst` se aage nikalti hai. Isliye `10`, phir `20`, phir `30` nikalta hai. Window deque indexes rakhti hai. Bahar wala index front se hatta hai. Chhoti value back se hatti hai. Front ki value max hai: `3 5 5`.

## Dry run

Queue pehle `10` aur `20` leti hai. Pehli printed line `10` hai, kyunki woh pehle aaya tha. Phir `30` peeche judta hai. Agli lines `20` aur `30` hain.

Window indexes rakhti hai. Index `0` ki value `1` hai. Index `1` ki value `3` badi hai, isliye `1` back se girta hai. Pehli poori window ka front `3` hai. `5` aate hi chhote indexes girte hain. Agle do windows ka max `5` hai. Printed row `3 5 5` hai. Khali `removeFirst` zero nahi hai. Pehle size dekho.

## Common mistakes

- Window deque mein values rakhna. Phir yeh nahi pata ki value abhi window ke andar hai ya nahi. Index rakho.
- Peeche ke chhote indexes hatane se pehle naya index push karna. Deque decreasing nahi rehti.
- Front index ko hatana bhoolna jab woh `k` steps se zyada peeche ho.
- First-in-first-out ke liye stack. Sabse purana item neeche atak jaata hai.

## Summary

- **Queue.** `addLast` peeche jodta hai. `removeFirst` aage se hatata hai. Jo pehle aaya, woh pehle nikalta hai.
- **Sample order.** `10`, phir `20`, phir `30` print hote hain. `30` beech mein peeche juda tha.
- **Indexes.** Window deque values nahi rakhti. Front index current window ka maximum hai.
- **Do hatane.** Bahar wala index front se girta hai. Chhoti ya barabar value back se girti hai.
- **Print.** Teen windows ka max ek line hai: `3 5 5`.

Agla chapter tree hai. Ek node ke do children ho sakte hain.

## Practice

1. `10` aur `20` ke baad pehla `removeFirst` `20` kyun nahi deta? `30` baad mein jud kar bhi aakhri kyun nikalta hai?

:::answer
**Jawab:** pehla `removeFirst` `10` deta hai, `20` nahi. `30` sabse baad nikalta hai kyunki woh sabse baad peeche juda. Front pehle `10` hai, phir `20`, phir `30`. Stack hota to pehla pop `20` hota.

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
**Jawab:** extra `removeFirst` `NoSuchElementException` deta hai. Teen removes safe hain kyunki teen adds pehle ho chuke hain: `10`, `20`, `30`. Har remove se pehle andar ek number pada hai. Chautha remove khali deque pe hai.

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
Naya number `addLast` se peeche judta hai. Number `removeFirst` se aage nikalta hai. Jo pehle andar aaya, woh pehle bahar jaata hai. Demo mein `10` pehle aaya aur `20` baad mein. Pehla print `10` hai. `30` uske baad peeche judta hai aur sabse baad nikalta hai.
:::

:::qa
addLast aur removeFirst khali deque pe kya maangte hain?
---
`addLast` khali deque pe bhi chal sakta hai. Pehla number usi waqt front bhi hai aur back bhi. `removeFirst` khali deque pe nahi chalna chahiye. Nikalne ke liye koi number nahi hota, aur Java exception deti hai. Demo teen daalta hai aur teen nikalta hai.
:::

:::qa
Window maximum indexes kyun rakhti hai, values kyun nahi?
---
Value yeh nahi batati ki woh kis index pe thi. Window aage badhti hai to purana index bahar chala jaata hai. Sirf `3` pada ho to aap nahi jaante woh index `1` ka `3` hai ya koi aur `3`. Index se `i - k` wala check ho sakta hai.
:::

:::qa
Window se bahar index front se kaise hatta hai?
---
Window ka start `i - k + 1` hai. Jo index `i - k` ya usse chhota hai, woh start se pehle hai. `peekFirst` us index ko dekhta hai. `<=` sach ho to `removeFirst` use hataata hai. Loop isliye hai taaki ek se zyada purane indexes ek saath hatt jaayein.
:::

:::qa
Peeche ki chhoti value kyun hatti hai?
---
Naya number purane se bada ya barabar hai, aur naya index zyada der tak window mein rahega. Purana chhota index max nahi ban sakta. `i = 1` pe value `3` hai aur index `0` ki value `1` hai. `1` back se hatt jaata hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) — Easy
2. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) — Hard
3. [Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/) — Easy
4. [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/) — Easy
5. [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) — Medium
6. [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/) — Easy
