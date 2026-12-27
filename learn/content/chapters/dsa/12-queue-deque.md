---
title: Queue/Deque
slug: queue-deque
section: dsa
description: FIFO queue, modulo wrap-around circular queue, aur deque of indexes se sliding window maximum.
tags: [queue, deque, window]
---

## Why it matters

Queue ek line ki tarah hai: jo pehle aaya woh pehle nikalta hai, aur naya number peeche judta hai. Stack par jo baad mein aaya tha woh pehle nikalta tha, jabki queue uska ulta intezam hai.

Teen sawal yeh hain: `addLast` aur `removeFirst` `10`, `20`, `30` ka order kaise banate hain, window maximum ki deque indexes kyun rakhti hai, aur front answer kyun hai jabki output ek line `3 5 5` hai.

Pehla program queue hai: `10` aur `20` aate hain, `10` pehle nikalta hai, phir `30` peeche judta hai aur uske baad `20` aur `30` nikalte hain. Doosra program `1, 3, 2, 5, 4` par window size `3` ke saath chalta hai, jahan teen maximum `3`, `5`, aur `5` hain.

## Definition

Queue first in, first out hai. `addLast` peeche jodta hai. `removeFirst` aage se hatata hai. Jo insaan line mein pehle aaya, woh pehle jaata hai.

Deque dono ends pe jod ya hata sakti hai. Window-maximum deque indexes rakhti hai, values nahi. Woh indexes decreasing value order mein rehte hain. Front index current window ka maximum hai.

:::diagram
title: Jo pehle aaya, pehle nikalta hai
caption: enqueue A, phir B, phir C. dequeue A lautata hai. B naya front hai. C abhi back pe hai.
lane: front A | B | C back
:::

## Example

Brute matlab seedha tarika jo sahi jawab deta hai chahe slow ho ya extra jagah le—window maximum ka brute har window ka max scan karta hai, jo lagbhag `n * k` comparisons leta hai. Better aur optimal candidates ki deque use karte hain aur har step par teen kaam karte hain: window ke left se bahar gire indexes hatao, back se naye value se chhote ya barabar indexes hatao, aur naya index push karo. Har index ek baar aata aur ek baar jaata hai, isliye time `O(n)` hai aur deque mein zyada se zyada `k` indexes rehte hain.

### 1. Queue

Front woh number hai jo sabse pehle aaya aur abhi tak nahi nikla. Back woh jagah hai jahan naya number judta hai.

#### 1.1 First in first out

Pehle `addLast(10)` aur `addLast(20)` hote hain jisse front `10` rehta hai, aur pehli `removeFirst` `10` print karti hai. Phir `addLast(30)` `30` ko back par jodta hai jabki `20` front par hota hai, isliye agli do `removeFirst` calls `20` aur `30` print karti hain aur queue khali ho jaati hai.

#### 1.2 addLast and removeFirst

`addLast` hamesha back par likhta hai aur `removeFirst` hamesha front se padhta hai—in dono se queue banti hai, jabki `addFirst` ya `removeLast` beech mein mila dene se `10, 20, 30` ka order bigad jaayega.

Yeh `Deque<Integer>` hai (raw `int` nahi), isliye `10` andar `Integer` ban kar rehta hai aur `println` seedha number dikha deta hai.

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

#### 3.1 Drop outside and smaller indexes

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

### 4. Circular queue

Ghadi ke dial jaisa `cap` seats ka circle socho: jab `tail` aakhri seat par pahunch jaaye aur aage ki seats khali ho chuki hon, to sabko `O(n)` mein khiskane ki jagah `tail = (tail + 1) % cap` se index `0` par wrap kar jaate hain (`O(1)` time). `size` rakhne se khali (`size == 0`) aur bhari (`size == cap`) queue mein farq pata rehta hai.

#### 4.1 Wrap-around with modulo

```java CircularQueueDemo.java run
public class CircularQueueDemo {
    static class RingQueue {
        int[] buf;
        int head = 0, tail = 0, size = 0;
        RingQueue(int cap) { buf = new int[cap]; }
        boolean enqueue(int x) {
            if (size == buf.length) return false;
            buf[tail] = x;
            tail = (tail + 1) % buf.length;
            size++;
            return true;
        }
        int dequeue() {
            if (size == 0) return -1;
            int val = buf[head];
            head = (head + 1) % buf.length;
            size--;
            return val;
        }
    }
    public static void main(String[] args) {
        // capacity 3: enqueue 10, 20, 30; dequeue 10; enqueue 40 wraps to index 0
        RingQueue rq = new RingQueue(3);
        rq.enqueue(10);
        rq.enqueue(20);
        rq.enqueue(30);
        System.out.println(rq.dequeue());
        System.out.println(rq.enqueue(40));
        System.out.println(rq.dequeue());
        rq.dequeue();
        rq.dequeue();
        System.out.println(rq.dequeue());
    }
}
```

**Expected output**

```output
10
true
20
-1
```

## Dry run

Queue `10` aur `20` leti hai, `10` print karti hai, phir `30` peeche judta hai aur `20`, `30` print hote hain. Window max mein `3` aane par `1` girta hai aur `5` aakhri do windows ka max banta hai, isliye `3 5 5` print hota hai. `RingQueue` mein `dequeue()` `if (size == 0) return -1;` guard karta hai taaki `size` kabhi negative na ho, aur `ArrayDeque` par `removeFirst` se pehle size dekho.

## Common mistakes

- Window deque mein values rakhna. Phir yeh nahi pata ki value abhi window ke andar hai ya nahi. Index rakho.
- Peeche ke chhote indexes hatane se pehle naya index push karna. Deque decreasing nahi rehti.
- Front index ko hatana bhoolna jab woh `k` steps se zyada peeche ho.
- First-in-first-out ke liye stack. Sabse purana item neeche atak jaata hai.

## Summary

- **Queue.** `addLast` peeche jodta hai. `removeFirst` aage se hatata hai. Jo pehle aaya, woh pehle nikalta hai.
- **Circular queue.** Fixed array `head` aur `tail` ko `% cap` se wrap karta hai taaki khali front slots `O(1)` mein reuse hon.
- **Indexes.** Window deque values nahi rakhti. Front index current window ka maximum hai.
- **Do hatane.** Bahar wala index front se girta hai. Chhoti ya barabar value back se girti hai.
- **Print.** Teen windows ka max ek line hai: `3 5 5`.

Agla chapter tree hai. Ek node ke do children ho sakte hain.

## Practice

1. Naye array `{4, 2, 1, 5}` aur window size `k = 2` par `WindowMax` kya print karta hai?

:::answer
**Jawab:** yeh `4 2 5` print karta hai. Size `2` ki teen windows hain: `{4, 2}` (max `4`), `{2, 1}` (max `2`), aur `{1, 5}` (max `5`).

```java Dsa12Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q1 {
    public static void main(String[] args) {
        // window max on {4, 2, 1, 5} with k = 2
        int[] a = {4, 2, 1, 5};
        int k = 2;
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
4 2 5
```
:::

2. Nayi values `5` phir `15` par, `push` aur `pop` isi `ArrayDeque` ko stack kaise bana dete hain, jabki `addLast` aur `removeFirst` queue banate hain?

:::answer
**Jawab:** `push` aur `pop` ek hi side use karte hain, isliye pehla pop `15` hai. `addLast` peeche jodta hai aur `removeFirst` aage nikalta hai, isliye pehla remove `5` hai. Dono `5` phir `15` rakhte hain. Stack last in first out hai. Queue first in first out hai.

```java Dsa12Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q2 {
    public static void main(String[] args) {
        // one side is a stack, two ends are a queue
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(5);
        stack.push(15);
        Deque<Integer> queue = new ArrayDeque<>();
        queue.addLast(5);
        queue.addLast(15);
        System.out.println(stack.pop());
        System.out.println(queue.removeFirst());
    }
}
```

**Expected output**

```output
15
5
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
`addLast` khali deque par bhi chal sakta hai kyunki pehla number usi waqt front bhi hai aur back bhi, jabki `removeFirst` khali deque par nahi chalna chahiye kyunki nikalne ke liye koi number nahi hota aur Java exception deta hai. Demo teen daalta hai aur teen nikalta hai.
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
