---
title: Queue/Deque
slug: queue-deque
section: dsa
description: A FIFO queue, aur sliding window maximum with a deque of indexes.
tags: [queue, deque, window]
---

## Introduction

Queue ek line hai jisme jo pehle aaya, woh pehle nikalta hai. Chai ki dukaan pe jo sabse pehle khada hua, uska glass pehle banta hai. Baad wala peeche judta hai. Is rule ka naam first in, first out hai. Stack pe jo baad mein aaya woh pehle nikalta tha. Queue ulta intezam hai. Yahan peeche se entry hai aur aage se exit.

Is chapter mein teen sawal hain. `addLast` aur `removeFirst` queue ko kaise chalate hain, aur print `10`, `20`, `30` us order ko kaise dikhata hai? Window maximum ki deque indexes kyun rakhti hai, window se bahar index aage se kyun hatta hai, aur peeche ki chhoti value kyun hatti hai? Front answer kyun hai, aur printed windows ek line pe kaise padhte hain?

Pehla program queue hai. `10` aata hai, phir `20`. Pehla nikalta `10` hai. Phir `30` peeche judta hai. Agle nikalte `20` aur `30` hain. Order `10`, `20`, `30` hai, chahe `30` beech mein aaya ho. Doosra program array `1, 3, 2, 5, 4` hai aur window ki size `3` hai. Teen windows ke maximum `3`, `5`, aur `5` hain. Program unhe ek line pe likhta hai: `3 5 5`.

Dono programs `ArrayDeque` use karte hain. Pichhle chapter ne `push` aur `pop` se ise stack banaya tha. Yahan queue `addLast` aur `removeFirst` se banta hai. Window wali deque dono side se hatati hai: aage se woh index jo window chhod gaya, peeche se woh index jiski value naye number se chhoti ya barabar hai. Same class, alag method, alag rule. Khali deque se `removeFirst` mat karna. Yeh crash karta hai. Pehla program utni baar hi nikalta hai jitni baar usne daala hai.

## 1. Queue

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: order queue mein pehle aaye order ko pehle nikaale aur naya order peeche jode.
en: Google Maps runs an order queue where the first order in is the first order served, and a new order joins at the back. In public, a person searches a place and the map draws a route.
:::

:::steps
title: First order out
subtitle: Jaise Google Maps ki order queue
nodes: 10 | 20 | 30
captions: removeFirst | still waiting | addLast
pill: ok | 10 then 20 then 30
step: 1. Pehla nikalta | 10 aur 20 judte hain, removeFirst 10 deta hai | focus: 0
step: 3. 30 peeche | 30 addLast se judta hai, phir 20 nikalta hai aur ant mein 30 | focus: 2
step: 2. 20 | "First order out" mein 20 10 aur 30 ke beech hai. Neeche likha "still waiting" batata hai ki is stop pe kya dekhna hai: 20 ka matlab yahan still waiting hai. | focus: 1
:::

Queue ka front woh hai jo sabse pehle aaya aur abhi tak nahi nikla. Back woh hai jahan naya number judta hai.

### 1.1 First in first out

:::steps
title: First in first out
subtitle: Jaise First in first out ko chhote example se trace karo
nodes: QueueDemo | Deque<Integer> | addLast(10) | 10
captions: shuru | check | result | edge
pill: ok | trace
step: 1. QueueDemo | Shuru mein woh khali hai. | focus: 0
step: 2. Deque<Integer> | Ab queue mein sirf hai, wohi front hai aur wohi back hai. | focus: 1
step: 3. addLast(10) | front hatata hai aur use return karta hai. | focus: 2
step: 4. 10 | Queue khali ho jaati hai. | focus: 3
:::

`QueueDemo` ek `Deque<Integer>` banata hai. Shuru mein woh khali hai. `addLast(10)` `10` ko peeche rakhta hai. Ab queue mein sirf `10` hai, wohi front hai aur wohi back hai. `addLast(20)` `20` ko `10` ke peeche rakhta hai. Front ab bhi `10` hai. Back `20` hai. `removeFirst` front hatata hai aur use return karta hai. Pehli `println` `10` likhti hai. Queue mein `20` bacha hai.

Phir `addLast(30)`. `30` peeche judta hai. Front `20` hai, back `30` hai. Agli `removeFirst` `20` print karti hai. Ab sirf `30` bacha hai. Aakhri `removeFirst` `30` print karti hai. Queue khali ho jaati hai. Teen lines `10`, `20`, `30` hain.

`30` `10` ke nikalne ke baad aaya, phir bhi `30` sabse baad mein nikla. Woh peeche juda tha. `20` usse pehle se line mein tha, isliye `20` pehle nikla. Yahi first in first out hai. Entry ka order `10`, phir `20`, phir `30` tha. Exit ka order wahi hai. Beech mein ek remove aa gaya, lekin jo andar the unka aapas ka order nahi badla.

Agar yeh stack hota, do `push` ke baad pehla `pop` `20` deta, kyunki `20` baad mein aaya tha. Yahan pehla print `10` hai. Wahi farq hai. Class `ArrayDeque` dono ban sakti hai. `push` ek side pe rakhta hai aur `pop` usi side se hatata hai, isliye last in first out. `addLast` peeche rakhta hai aur `removeFirst` aage se hatata hai, isliye first in first out. Naam deque isliye hai kyunki dono ends khul sakte hain. Aap kaun se ends use karte ho, yeh aapke methods batate hain.

### 1.2 addLast and removeFirst

`addLast` hamesha back pe likhta hai. `removeFirst` hamesha front se padhta hai. In dono ko mila kar queue banti hai. `addFirst` aur `removeLast` doosra intezam hain. Is demo mein woh nahi hain. Unhe beech mein mila doge to order `10`, `20`, `30` nahi rahega. Method ka naam padh kar socho: last pe add, first se remove.

Khali queue pe `removeFirst` exception deta hai. Is `main` mein pehli remove se pehle do add hain, isliye `10` pada hai. Doosri remove se pehle `20` ab bhi hai aur `30` jud chuka hai. Teesri remove se pehle `30` pada hai. Teen remove, teen add. Barabar hisaab hai. Ek aur remove likh doge to khali deque pe crash hoga. Sample crash nahi karta.

Integer deque hai, `int` khud nahi. `10` andar `Integer` ban kar rehta hai. `println` number dikhata hai, object ka dump nahi. Aapko box karne ki alag line nahi likhni. `removeFirst` jo number deta hai wahi print ho jaata hai. Order aapne `addLast` ki calls se pakda hai.

Yeh chhota demo window maximum se pehle isliye hai taaki front aur back haath mein aa jaayein. Agle program mein bhi front aur back hain, lekin wahan queue numbers ki nahi hai. Wahan indexes ki deque hai, aur dono ends se hataya jaata hai. Pehle seedhe queue ko `10`, `20`, `30` se pakka kar lo. Phir deque ko window pe lagana aasaan hai.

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

## 2. Deque of indexes

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: hot dishes ki window mein indexes rakhe, bahar wala index front se hataaye aur chhoti value peeche se.
en: Zomato keeps indexes for a window of hot dishes, drop an index that left the window, and drop a smaller value at the back. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Indexes of hot dishes
subtitle: Jaise Zomato ki hot dishes ki window
nodes: idx 0 | idx 1 | idx 3
captions: value 1 dropped | value 3 front | value 5
pill: ok | values fall to the back
step: 1. Peeche se chhoti | i = 1 pe value 3, index 0 ki value 1 hatt jaati hai | focus: 0
step: 2. Naya bada | i = 3 pe value 5, peeche ke 2 aur 3 dono hat jaate hain | focus: 1
step: 3. idx 3 | "Indexes of hot dishes" mein idx 3 aakhri stop hai, idx 1 ke baad. Neeche likha "value 5" batata hai ki is stop pe kya dekhna hai: idx 3 ka matlab yahan value 5 hai. | focus: 2
:::

Window maximum mein har size `k` ki lagataar window ka sabse bada number chahiye. Deque values nahi, indexes rakhti hai. Front pe us window ke sabse bade number ka index rehta hai.

### 2.1 Drop what left the window

:::steps
title: Drop what left the window
subtitle: Jaise Drop what left the window ko chhote example se trace karo
nodes: 1, 3, 2, 5, 4 | k | 3 | 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 3, 2, 5, 4 | Pehli window indexes 0, 1, 2 hai, values 1, 3, 2. | focus: 0
step: 2. k | Doosri window indexes 1, 2, 3 hai, values 3, 2, 5. | focus: 1
step: 3. 3 | Teesri window indexes 2, 3, 4 hai, values 2, 5, 4. | focus: 2
step: 4. 0 | Index doosri window mein nahi hai. | focus: 3
:::

Array `1, 3, 2, 5, 4` hai. `k` `3` hai. Pehli window indexes `0`, `1`, `2` hai, values `1`, `3`, `2`. Maximum `3` hai. Doosri window indexes `1`, `2`, `3` hai, values `3`, `2`, `5`. Maximum `5` hai. Teesri window indexes `2`, `3`, `4` hai, values `2`, `5`, `4`. Maximum `5` hai. Index `0` doosri window mein nahi hai. Index `1` teesri window mein nahi hai. Jo index nikal gaya, uski value answer nahi ban sakti, chahe woh pehle kitni bhi badi ho.

Deque mein value ki jagah index isliye hai kyunki value apni jagah nahi batati. `3` yeh nahi kehta ki woh index `1` pe hai. Do barabar values hon to unke indexes alag hote hain. Ek nikal chuka ho aur doosra abhi andar ho. Sirf value rakhoge to aap yeh faisla nahi kar paoge. Index se value `a[index]` se nikal aati hai. Index se yeh bhi nikal aata hai ki woh `i - k` se peeche to nahi.

Har naye index `i` pe pehla kaam purane front ko hatana hai. Condition `dq.peekFirst() <= i - k` hai. Window ka start `i - k + 1` hota hai. Jo index `i - k` ya usse chhota hai, woh start se pehle hai, yaani bahar hai. `<=` use hataata hai. `peekFirst` hatata nahi, sirf aage dekhta hai. `removeFirst` hataata hai. Loop tab tak chalta hai jab tak front bahar ho. Is sample mein ek se zyada front ek saath bahar nahi nikalte, lekin loop taiyaar hai.

`i = 3` pe `i - k` `0` hai. Front agar `0` hota to hatt jaata. Walk mein index `0` pehle hi peeche se hatt chuka hota hai, isliye is step pe front `1` hai aur `1 <= 0` false hai. `i = 4` pe `i - k` `1` hai. Front us waqt `3` hai, jo `1` se bada hai, andar hai. Index `1` bhi pehle hi hatt chuka hota hai, value ke rule se. Dono hatane alag hain. Yeh subsection sirf "window chhod kar nikal gaya" wala hatana hai.

### 2.2 Drop smaller values at the back

Doosra `while` peeche se hatata hai. `a[dq.peekLast()] <= a[i]` ho to woh purana index ab kaam ka nahi. Naya index `i` usse bada ya barabar value rakhta hai, aur naya index baad mein window chhodega, kyunki woh zyada right mein hai. Purana chhota index pehle window chhodega aur tab tak bhi max nahi ban sakta, kyunki naya number usse bada ya barabar hai aur zyada der tak andar rahega. `removeLast` use hataata hai. Phir naya index `addLast` se peeche judta hai.

`i = 0`, value `1`. Deque khali hai. Dono while nahi chalte. Index `0` judta hai. `i = 1`, value `3`. Front `0` abhi window mein hai, kyunki `0 <= 1 - 3` false hai. Peeche `a[0]` `1` hai, `1 <= 3` sach hai, index `0` hatt jaata hai. Index `1` judta hai. `3`, `1` se bada hai aur baad tak andar rahega. `1` max nahi ban sakta jab `3` maujood ho.

`i = 2`, value `2`. Front `1` andar hai. Peeche `a[1]` `3` hai. `3 <= 2` false hai. Index `2` peeche judta hai. Deque indexes `1`, `2` hai. Values `3`, phir `2`. Front bada hai, peeche chhota. `i = 3`, value `5`. Front `1` ab bhi `i - k` se bada hai. Peeche `a[2]` `2` hai, `2 <= 5`, index `2` hatta hai. Ab peeche `a[1]` `3` hai, `3 <= 5`, index `1` hatta hai. Index `3` judta hai. Deque mein sirf `3` hai. `5` dono puranon se bada tha.

`i = 4`, value `4`. Front `3` andar hai, `3 <= 4 - 3` false hai. Peeche `a[3]` `5` hai. `5 <= 4` false hai. Index `4` judta hai. Deque `3`, `4` hai. Values `5`, phir `4`. Phir se front bada hai aur peeche chhota. Yahi shape deque ki pehchaan hai: indexes left se right badhte hain, values front se back chhoti hoti jaati hain. Naya bada aaya to peeche ke chhote girte hain, tabhi yeh shape rehti hai.

## 3. Window maximum

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: har hot-dish window ka max front se padhe aur ek line mein 3 5 5 likhe.
en: Swiggy reads each hot-dish window maximum from the front of the deque and print those maximums on one line. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Hottest dish in each window
subtitle: Jaise Swiggy ki window ka sabse hot dish
nodes: 3 | 5 | 5
captions: window 1,3,2 | window 3,2,5 | window 2,5,4
pill: ok | 3 5 5
step: 1. Pehli poori window | i = 2 pe front value 3 print hoti hai, space ke bina | focus: 0
step: 3. Do windows | index 3 ki value 5 front pe rehti hai, line 3 5 5 banti hai | focus: 2
step: 2. 5 | "Hottest dish in each window" mein 5 3 aur 5 ke beech hai. Neeche likha "window 3,2,5" batata hai ki is stop pe kya dekhna hai: 5 ka matlab yahan window 3,2,5 hai. | focus: 1
:::

Jab window poori ho, tab front ki value us window ka maximum hai. Use print karo. Front se hatao mat, jab tak woh window chhod na de.

### 3.1 Front is the answer

:::steps
title: Front is the answer
subtitle: Jaise Front is the answer ko chhote example se trace karo
nodes: i >= k - 1 | k | 3 | i >= 2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. i >= k - 1 | Print tab hota hai jab ho. | focus: 0
step: 2. k | Index aur pe window abhi teen ki nahi hui. | focus: 1
step: 3. 3 | Deque bhar rahi hai, print nahi ho raha. | focus: 2
step: 4. i >= 2 | pe pehli baar print hota hai. | focus: 3
:::

Print tab hota hai jab `i >= k - 1` ho. `k` `3` hai, isliye `i >= 2`. Index `0` aur `1` pe window abhi teen ki nahi hui. Deque bhar rahi hai, print nahi ho raha. `i = 2` pe pehli baar print hota hai. Front index `1` hai, `a[1]` `3` hai. Woh pehli window ka max hai. `i = 3` pe front index `3` hai, value `5`. `i = 4` pe front ab bhi index `3` hai, value `5`. Index `4` peeche pada hai aur chhota hai, isliye front nahi badla.

Front answer isliye hai kyunki chhote candidates peeche se hatt chuke hain, aur bahar wale indexes aage se hatt chuke hain. Jo index front pe bacha hai, uski value bachi hui values mein sabse badi hai, aur woh abhi window mein hai. `peekFirst` use hatata nahi. Agli window mein wahi index ab bhi max ho sakta hai, jaise index `3` ki value `5` do windows mein max rehti hai. Hata dete to agla max dubara dhoondhna padta.

Sum wali sliding window mein purana sum add aur subtract se update ho jaata tha. Maximum aise update nahi hota. Sabse bada number window se nikal jaaye to agla bada woh purana number ho sakta hai jo aapne sirf ek `max` variable mein nahi rakha. Deque woh candidates rakhti hai jo abhi bhi jeet sakte hain. Is chhoti array pe har window ko shuru se dekh kar bhi `3`, `5`, `5` nikal aata. Deque ka faayda lambi array pe hai: har index ek baar peeche judta hai aur ek baar aage ya peeche se nikalta hai. Poori window har step dobara scan nahi hoti.

`<=` value wale hatane mein barabar ko bhi hataata hai. Naya barabar index purane jitna bada hai aur zyada der tak andar rahega. Purana barabar max ko badal nahi sakta usse behtar. Is sample mein do barabar max alag indexes pe nahi hain. `5` ek hi baar hai. Rule phir bhi barabar ko naya index rakhne deta hai.

### 3.2 Read the printed windows

:::steps
title: Read the printed windows
subtitle: Jaise Read the printed windows ko chhote example se trace karo
nodes: StringBuilder | 3 5 5 | println | 3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. StringBuilder | Program har max ko alag line pe nahi likhta. | focus: 0
step: 2. 3 5 5 | Woh mein ek hi line banata hai. | focus: 1
step: 3. println | Pehla number seedha judta hai. | focus: 2
step: 4. 3 | Uske baad agar builder khali nahi hai, to pehle ek space judta hai, phir number. | focus: 3
:::

Program har max ko alag line pe nahi likhta. Woh `StringBuilder` mein ek hi line banata hai. Pehla number seedha judta hai. Uske baad agar builder khali nahi hai, to pehle ek space judta hai, phir number. Isliye beech mein space hai aur shuru ya end pe extra space nahi. Teen windows hone ke baad line `3 5 5` hai. Ek `println` us poori line ko likhta hai.

`3` pehli window `1, 3, 2` ka max hai. Pehla `5` doosri window `3, 2, 5` ka max hai. Doosra `5` teesri window `2, 5, 4` ka max hai. Do `5` do windows hain, ek hi number do baar galti se nahi likha gaya. Index `3` ki value dono windows mein front pe rahi. Padhte waqt teen numbers gino. `k = 3` aur length `5` hai, isliye windows `5 - 3 + 1` hain, yaani teen. Teen print hone chahiye.

Agar aap har max pe alag `println` likh do, to output teen lines ho jaayega aur is file ka expected ek line se match nahi karega. Builder wahi ek line pakadta hai. Space tabhi judta hai jab pehle se koi number pad chuka ho. Pehli window ke `3` se pehle space nahi aata.

Window tab tak print nahi hoti jab tak `i` kam se kam `2` na ho. Isse pehle ki deque ko answer mat samajhna. `i = 1` pe deque mein index `1` hai, value `3`, lekin window sirf do numbers ki hai, `k` teen maangta hai. Print rok ke rakha hai. `i = 2` pe window poori hoti hai aur wahi `3` pehli baar line mein aata hai.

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

Ek line hai, teen maximum, beech mein ek ek space. Array `1, 3, 2, 5, 4` aur `k = 3` pe windows ke max `3`, phir `5`, phir `5` hain. Pehla `3` value hai, index `1` se. Dono `5` value hain, index `3` se. Queue wala program teen alag lines deta tha. Yeh program teen numbers ek line pe deta hai.

> Yaad rakho: queue `addLast` se peeche jodti hai aur `removeFirst` se aage nikalti hai, isliye `10` phir `20` phir `30` nikalta hai. Window maximum ki deque indexes rakhti hai. Bahar wala index front se hatta hai, chhoti value back se hatti hai, aur front ki value us window ka max hai: `3 5 5`.

## Complexity

Queue ka addLast aur removeFirst `ArrayDeque` pe amortized `O(1)` hain. Pehla element pehle nikalta hai. Sample line queue ki teen values ek ke baad ek nikalti hain. Space queue mein baithe elements jitni hai, `O(n)` worst.

Window maximum `1, 3, 2, 5, 4` aur `k = 3` pe deque indexes rakhti hai. Har index ek baar peeche se push hota hai aur ek baar front ya back se nikalta hai. Time `O(n)`. Space `O(k)`, kyunki window se bahar ka index front se hat jaata hai. Har window ko alag se scan karna `O(nk)` hai. `k = 1` pe har element khud max hai. `k = n` pe sirf ek window, poore array ka max. Khali deque pe front mat padhna.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| addLast / removeFirst | `O(1) amortized` | `O(n)` | FIFO. Head insert-delete linked list jaisa nahi, yahan array deque hai. |
| Window max, deque | `O(n)` | `O(k)` | Har index ek baar andar, ek baar bahar. Answer front pe hai. |
| Window max, rescan | `O(nk)` | `O(1)` | Sahi, dheema. Deque yahi dohraya kaam hatati hai. |
| Empty deque | `O(1)` | `O(1)` | Front tab padho jab window bhar chuki ho, `i >= k - 1`. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/). Do stacks. Amortized `O(1)` per operation. Ek element pe order seedha hai.

:::answer
**Jawab:** peek `1`, pop `1`, empty `false`.

Push `1`, phir push `2`, dono input stack pe. Peek pe output khali hai, isliye input ulta output pe jaata hai: pehle `2`, phir `1` upar. Peek `1` hai, pop bhi `1`. `2` output pe reh jaata hai, empty `false`. Ek element pe pour seedha hai, ulta karne ko doosra number nahi. Har element ek baar input se output jaata hai, amortized `O(1)`.

```java Dsa12I1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I1 {
    static class QueueByStacks {
        Deque<Integer> in = new ArrayDeque<>();
        Deque<Integer> out = new ArrayDeque<>();
        void push(int x) { in.push(x); }
        void pour() {
            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
        }
        int peek() { pour(); return out.peek(); }
        int pop() { pour(); return out.pop(); }
        boolean empty() { return in.isEmpty() && out.isEmpty(); }
    }
    public static void main(String[] args) {
        // pour the input stack only when the output stack is empty
        QueueByStacks q = new QueueByStacks();
        q.push(1);
        q.push(2);
        System.out.println(q.peek());
        System.out.println(q.pop());
        System.out.println(q.empty());
    }
}
```

**Expected output**

```output
1
1
false
```

**Time and space:** Har operation amortized `O(1)` time hai. Do stacks `O(n)` space hain.

**Edges:** Khali pe peek ya pop illegal hai. Ek element pe peek wahi hai. Doosra pop `2` deta hai. Pour tabhi chale jab output khali ho, warna order bigad jaata hai.
:::

2. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/). Deque `O(n)`. `k` window se bada index front se hatao.

:::answer
**Jawab:** `3 3 5 5 6 7`.

`1, 3, -1, -3, 5, 3, 6, 7`, `k = 3`. Pehli window ka max `3`. Agli window bhi `3`, kyunki `-1` chhota hai. Phir `5` front ban jaata hai aur do windows tak rehta hai. Phir `6`, phir `7`. Front se woh index hatao jo `i - k` se chhota ya barabar ho. Back se chhoti ya barabar value hatao. Deque `O(n)`.

```java Dsa12I2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I2 {
    public static void main(String[] args) {
        // front index is the max, drop indexes that fell out of k
        int[] a = {1, 3, -1, -3, 5, 3, 6, 7};
        int k = 3;
        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
            if (i >= k - 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(a[dq.peekFirst()]);
            }
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
3 3 5 5 6 7
```

**Time and space:** Deque `O(n)` time aur `O(k)` space hai.

**Edges:** Khali array pe koi window nahi. `k = 1` pe array khud hi line hai. `k` length ke barabar ho to ek max. Negative numbers compare ko nahi todte.
:::

3. [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/). Fixed array `O(1)` operations. Full aur empty alag dikhne chahiye.

:::answer
**Jawab:** chautha enqueue `false` hai. Rear `3` hai. Dequeue ke baad `4` wrap hota hai, front `2`, rear `4`.

Capacity `3`. `1`, `2`, `3` andar. Size `3`, full, `4` nahi ghus-ta. Rear index `(head + size - 1) % 3` pe `3` hai. Dequeue head ko `1` pe le jaata hai, size `2`. `4` slot `(1 + 2) % 3 = 0` pe baithta hai. Front ab `2` hai, rear `4`. Size `0` empty hai, size `3` full hai. Dono `head` ke barabar se alag dikhte hain.

```java Dsa12I3.java run
public class Dsa12I3 {
    static class CircularQueue {
        int[] a;
        int head;
        int size;
        CircularQueue(int k) { a = new int[k]; }
        boolean enQueue(int v) {
            if (size == a.length) return false;
            a[(head + size) % a.length] = v;
            size++;
            return true;
        }
        boolean deQueue() {
            if (size == 0) return false;
            head = (head + 1) % a.length;
            size--;
            return true;
        }
        int front() { return size == 0 ? -1 : a[head]; }
        int rear() { return size == 0 ? -1 : a[(head + size - 1) % a.length]; }
        boolean isFull() { return size == a.length; }
    }
    public static void main(String[] args) {
        // size separates full from empty on a fixed ring
        CircularQueue q = new CircularQueue(3);
        System.out.println(q.enQueue(1));
        System.out.println(q.enQueue(2));
        System.out.println(q.enQueue(3));
        System.out.println(q.enQueue(4));
        System.out.println(q.rear());
        System.out.println(q.isFull());
        System.out.println(q.deQueue());
        System.out.println(q.enQueue(4));
        System.out.println(q.rear());
        System.out.println(q.front());
    }
}
```

**Expected output**

```output
true
true
true
false
3
true
true
true
4
2
```

**Time and space:** Har operation `O(1)` time hai. Fixed array `O(k)` space hai.

**Edges:** Capacity `1` pe ek enqueue full bana deta hai, dequeue phir khali. Khali pe front aur rear `-1`. Dequeue khali pe `false`, crash nahi. Head wrap `0` pe wapas aa sakta hai.
:::

4. [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/). Window sum `O(1)` per call. Pehle `k` se kam values pe divide size se karo, `k` se nahi.

:::answer
**Jawab:** `1.0`, `5.5`, `4.666666666666667`, `6.0`.

Window `3`. `1` akela hai, size `1`, average `1.0`. `k` se divide karte to `0.333` galat hota. `1` aur `10` size `2`, sum `11`, average `5.5`. `3` aate hi size `3`, sum `14`, average `14/3`. `5` aata hai, `1` nikalta hai, sum `10 + 3 + 5 = 18`, average `6.0`. Har call sum update `O(1)`.

```java Dsa12I4.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I4 {
    public static void main(String[] args) {
        // divide by the values you have, not by k, until the window is full
        int k = 3;
        Deque<Integer> q = new ArrayDeque<>();
        int sum = 0;
        for (int x : new int[]{1, 10, 3, 5}) {
            q.addLast(x);
            sum += x;
            if (q.size() > k) sum -= q.removeFirst();
            System.out.println(sum / (double) q.size());
        }
    }
}
```

**Expected output**

```output
1.0
5.5
4.666666666666667
6.0
```

**Time and space:** Har call `O(1)` time hai. Window `O(k)` space hai.

**Edges:** Pehli call size `1` se divide hoti hai. `k = 1` pe average current value hai. Khali stream pe next nahi aata. Window bharne ke baad purana value sum se ghat-ta hai.
:::

5. [Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/). Queue se purane timestamps hatao. Har call amortized `O(1)`.

:::answer
**Jawab:** `1`, `2`, `3`, `3`.

`ping(1)` queue `1`, size `1`. `ping(100)` size `2`. `ping(3001)` range `[1, 3001]` hai, `1` ab bhi andar hai, size `3`. `ping(3002)` range `[2, 3002]` hai, `1` bahar hai, hat-ta hai. Bachte hain `100, 3001, 3002`, size `3`. Har timestamp ek baar andar aur ek baar bahar, amortized `O(1)`.

```java Dsa12I5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12I5 {
    public static void main(String[] args) {
        // drop a timestamp once it is more than 3000 ms old
        Deque<Integer> q = new ArrayDeque<>();
        for (int t : new int[]{1, 100, 3001, 3002}) {
            q.addLast(t);
            while (q.peekFirst() < t - 3000) q.removeFirst();
            System.out.println(q.size());
        }
    }
}
```

**Expected output**

```output
1
2
3
3
```

**Time and space:** Har ping amortized `O(1)` time hai. Queue `O(n)` space worst hai.

**Edges:** Ek ping `1`. Same timestamp do baar dono andar rehte hain. `3000` se purana front hat-ta hai, barabar `t - 3000` andar rehta hai. Khali queue pe pehla ping size `1`.
:::

6. [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/). Queue simulation `O(n * tickets)`. Ek formula bhi `O(n)` hai.

:::answer
**Jawab:** `6` seconds.

`tickets` `2, 3, 2`, `k = 2`. Person `2` ko `2` tickets chahiye. Uske index tak har koi `min(tickets[i], 2)` seconds leta hai: `2`, `2`, `2`. Index `k` ke baad wale `min(tickets[i], 1)` lete, yahan koi nahi. Total `6`. Queue simulation har ticket ek second hai, `O(n * tickets)`. Yeh formula `O(n)` hai.

```java Dsa12I6.java run
public class Dsa12I6 {
    public static void main(String[] args) {
        // people at or before k buy up to tickets[k], people after buy one less
        int[] tickets = {2, 3, 2};
        int k = 2;
        int need = tickets[k];
        int time = 0;
        for (int i = 0; i < tickets.length; i++) {
            if (i <= k) time += Math.min(tickets[i], need);
            else time += Math.min(tickets[i], need - 1);
        }
        System.out.println(time);
    }
}
```

**Expected output**

```output
6
```

**Time and space:** Formula `O(n)` time aur `O(1)` space hai. Simulation `O(n * tickets)` time hai.

**Edges:** `k = 0` pe pehla person `tickets[0]` seconds, baad wale ek kam. Ek person pe time uske tickets hain. `tickets[k] = 1` pe har koi zyada se zyada `1` deta hai, baad wale `0`.
:::

7. [Reveal Cards In Increasing Order](https://leetcode.com/problems/reveal-cards-in-increasing-order/). Deque se index simulation `O(n)`. Phir sort ki hui values un indexes pe.

:::answer
**Jawab:** `2 13 3 11 5 17 7`.

Deck sort `2, 3, 5, 7, 11, 13, 17`. Indexes `0..6` deque pe. Front index ko agla chhota card do, agla index peeche bhejo. `0` ko `2`, `2` ko `3`, `4` ko `5`, `6` ko `7`, `3` ko `11`, `1` ko `13`, `5` ko `17`. Deque simulation `O(n)` hai sort ke `O(n log n)` ke baad.

```java Dsa12I7.java run
import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;
public class Dsa12I7 {
    public static void main(String[] args) {
        // reveal the next sorted card, then move the next index to the back
        int[] deck = {17, 13, 11, 2, 3, 5, 7};
        Arrays.sort(deck);
        Deque<Integer> idx = new ArrayDeque<>();
        for (int i = 0; i < deck.length; i++) idx.add(i);
        int[] ans = new int[deck.length];
        for (int v : deck) {
            ans[idx.removeFirst()] = v;
            if (!idx.isEmpty()) idx.addLast(idx.removeFirst());
        }
        StringBuilder sb = new StringBuilder();
        for (int v : ans) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(v);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
2 13 3 11 5 17 7
```

**Time and space:** Sort `O(n log n)` time hai, deque `O(n)` time aur `O(n)` space hai.

**Edges:** Ek card wahi card hai. Do cards pe pehla sorted card index `0`, doosra index `1`, move karne ko index nahi bachta. Khali deck khali line hai.
:::
## Summary

- **1. Queue.** Queue ka front woh hai jo sabse pehle aaya aur abhi tak nahi nikla.
- **2. Deque of indexes.** Window maximum mein har size `k` ki lagataar window ka sabse bada number chahiye.
- **3. Window maximum.** Jab window poori ho, tab front ki value us window ka maximum hai.
- queue `addLast` se peeche jodti hai aur `removeFirst` se aage nikalti hai, isliye `10` phir `20` phir `30` nikalta hai. Window maximum ki deque indexes rakhti hai. Bahar wala index front se hatta hai, chhoti value back se hatti hai, aur front ki value us window ka max hai: `3 5 5`.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `10` aur `20` ke baad pehla `removeFirst` `20` kyun nahi deta? `30` baad mein jud kar bhi aakhri kyun nikalta hai?

:::answer
**Jawab:** pehla `removeFirst` `10` deta hai, `20` nahi. `30` sabse baad nikalta hai kyunki woh sabse baad peeche juda.

`addLast(10)`, `addLast(20)`. Front `10` hai. Pehla remove `10`. Phir `addLast(30)`, front ab `20` hai. Doosra remove `20`. Teesra remove `30`. Stack hota to pehla pop `20` hota. Yahan do alag ends hain.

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

**Time and space:** Teen removes amortized `O(1)` hain. Queue `O(n)` space hai.

**Edges:** Ek hi add pe pehla remove wahi number hai. Khali pe remove exception hai. `30` tab judta hai jab `10` nikal chuka ho, phir bhi woh `20` se pehle nahi nikalta.
:::

2. `push` aur `pop` isi `ArrayDeque` ko stack kaise bana dete hain, jabki `addLast` aur `removeFirst` queue banate hain?

:::answer
**Jawab:** `push` aur `pop` ek hi side use karte hain, isliye pehla pop `20` hai. `addLast` peeche jodta hai aur `removeFirst` aage nikalta hai, isliye pehla remove `10` hai.

Dono `10` phir `20` rakhte hain. Stack last in first out hai. Queue first in first out hai. Class same hai. Method names rule choose karte hain.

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

**Time and space:** Dono operations amortized `O(1)` time aur `O(1)` extra space hain in do numbers pe.

**Edges:** Khali deque pe `pop` aur `removeFirst` dono exception dete hain. Ek number pe dono rules wahi number dete hain. `addFirst` queue ke front ko badal deta hai, is demo mein use nahi karte.
:::

3. Khali deque pe ek extra `removeFirst` kya karta hai, aur is demo mein teen remove safe kyun hain?

:::answer
**Jawab:** extra `removeFirst` `NoSuchElementException` deta hai. Teen removes safe hain kyunki teen adds pehle ho chuke hain: `10`, `20`, `30`.

Har remove se pehle andar ek number pada hai. Chautha remove khali deque pe hai. Nikalne ko kuch nahi.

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

**Time and space:** Removes amortized `O(1)` time hain. Queue `O(n)` space hai jab tak numbers baithe hon.

**Edges:** Khali se shuru karke pehla remove turant throw karta hai. Ek add ke baad ek remove safe hai, doosra throw. `addLast` khali deque pe safe hai, pehla number front bhi hai aur back bhi.
:::

4. Window maximum values ki jagah indexes kyun rakhti hai? Do barabar values pe sirf value kyun kam padti hai?

:::answer
**Jawab:** index jagah batata hai, value nahi. `5, 1, 5` aur `k = 2` pe pehla `5` index `0` window se nikal jaata hai, doosra `5` index `2` front pe rehta hai.

`i = 2` pe `0 <= 2 - 2`. Index `0` bahar hai. Sirf value `5` rakhi hoti to dono `5` ek dikhte aur pata nahi chalta kaun sa bahar gaya. Index `2` ki value `5` abhi max hai.

```java Dsa12Q4.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q4 {
    public static void main(String[] args) {
        // equal values stay distinct because the deque stores indexes
        int[] a = {5, 1, 5};
        int k = 2;
        Deque<Integer> dq = new ArrayDeque<>();
        int dropped = -1;
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dropped = dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
        }
        System.out.println(dropped);
        System.out.println(dq.peekFirst());
        System.out.println(a[dq.peekFirst()]);
    }
}
```

**Expected output**

```output
0
2
5
```

**Time and space:** Deque walk `O(n)` time aur `O(k)` space hai.

**Edges:** `k = 1` pe har index khud front hai, purana index turant bahar. Ek element pe drop nahi hota. Do alag indexes ki same value ko value-only deque ek bana deta hai.
:::

5. `i = 3` pe index `0` window ke bahar kaise hai, aur condition `<= i - k` use kaise pakadti hai?

:::answer
**Jawab:** `i - k = 0`. Index `0` `<= 0` hai, isliye window ke start `1` se pehle hai. Condition use pakad leti hai.

`k = 3`. Window ka start `i - k + 1 = 1` hai. Index `0` usse chhota ya barabar nahi... woh `i - k` ke barabar hai, isliye start se pehle hai. `peekFirst() <= i - k` true hai, `removeFirst` use hataata hai. Is chapter ki asli walk mein index `0` pehle hi value rule se nikal chuka hota hai. Rule har step pe phir bhi front ko poochhta hai.

```java Dsa12Q5.java run
public class Dsa12Q5 {
    public static void main(String[] args) {
        // index 0 is the boundary i - k, so it is already outside
        int i = 3;
        int k = 3;
        int index = 0;
        System.out.println(i - k);
        System.out.println(index <= i - k);
        System.out.println(i - k + 1);
    }
}
```

**Expected output**

```output
0
true
1
```

**Time and space:** Ek compare `O(1)` time aur `O(1)` space hai.

**Edges:** `i = 0` pe `i - k` negative hai, koi index bahar nahi. `k = 1` pe `i - k = i - 1`, pichhla index bahar hai. Khali deque pe `peekFirst` mat karna.
:::

6. `i = 1` pe index `0` peeche se kyun hatta hai, jabki woh abhi window ke andar hai?

:::answer
**Jawab:** index `0` window ke andar hai, `0 <= 1 - 3` false hai. Woh peeche se isliye hatta hai kyunki value `1` nayi value `3` se chhoti hai.

`a = 1, 3, 2, 5, 4`. `i = 1`, `k = 3`. Bahar wala test `i - k = -2` hai. Index `0` usse bada hai, abhi zinda hai. Back rule `a[0] <= a[1]`, yaani `1 <= 3`, true. Chhota candidate pehle bahar jaayega aur max bhi nahi ban sakta. Naya index `1` uski jagah baithta hai.

```java Dsa12Q6.java run
public class Dsa12Q6 {
    public static void main(String[] args) {
        // index 0 is inside the window and still loses because 1 <= 3
        int[] a = {1, 3, 2, 5, 4};
        int i = 1;
        int k = 3;
        int index = 0;
        System.out.println(index <= i - k);
        System.out.println(a[index] <= a[i]);
        System.out.println(a[i]);
    }
}
```

**Expected output**

```output
false
true
3
```

**Time and space:** Do compares `O(1)` time aur `O(1)` space hain.

**Edges:** Barabar value bhi back se hat-ti hai, `<=`. `k = 1` pe index `0` `i = 1` pe front rule se bahar hai, back rule tak zinda nahi rehta. Khali deque pe back peek mat karna.
:::

7. Output teen lines kyun nahi hai? `3 5 5` ki do `5` kaun si do windows hain?

:::answer
**Jawab:** output ek line `3 5 5` hai, teen `println` nahi. Pehla `5` window `3, 2, 5` ka hai. Doosra `5` window `2, 5, 4` ka hai.

`1, 3, 2` ka max `3`. `3, 2, 5` ka max `5`. `2, 5, 4` ka max `5`. `StringBuilder` beech mein space jodta hai. Alag `println` teen lines bana deta. Dono `5` index `3` se aate hain, woh do windows tak front pe rehta hai.

```java Dsa12Q7.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa12Q7 {
    public static void main(String[] args) {
        // one line, and the two 5s are the windows 3,2,5 and 2,5,4
        int[] a = {1, 3, 2, 5, 4};
        int k = 3;
        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.removeFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.removeLast();
            dq.addLast(i);
            if (i >= k - 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(a[dq.peekFirst()]);
            }
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
3 5 5
```

**Time and space:** Deque `O(n)` time aur `O(k)` space hai.

**Edges:** `k = 1` pe line `1 3 2 5 4` hai, har element apni window. `k` length ke barabar ho to ek number, poore array ka max `5`. Khali array pe line khali rehti hai, `println` ek khali line de sakta hai.
:::

## Assignment

`QueuePractice.java` likho. Public class file se milao. Pehle ek queue banao, `ArrayDeque` se. `addLast` se `5`, phir `6`, phir `7` daalo. Teen baar `removeFirst` print karo. Lines `5`, `6`, `7` honi chahiye. `7` sabse baad aaya aur sabse baad nikle. Beech mein `addFirst` mat milana. Khali hone ke baad aur remove mat likhna.

Uske baad window maximum likho. Array `4, 1, 4` rakho aur `k` ko `2` rakho. Pehli window `4, 1` ka max `4` hai. Doosri window `1, 4` ka max `4` hai. Deque indexes rakhe. Har naye index se pehle front se woh index hatao jo `i - k` se chhota ya barabar ho. Phir back se woh index hatao jinki value naye number se chhoti ya barabar ho. Phir index peeche jodo. Jab `i >= 1` ho, tab front ki value ek `StringBuilder` mein likho, numbers ke beech mein ek space. `main` queue ki teen lines ke baad ek line `4 4` print kare. Alag `println` se do max mat likhna, warna ek line ki jagah do lines ban jaayengi.

## Q&A

:::qa
Queue first in first out kaise rakhti hai?
---
Naya number `addLast` se peeche judta hai. Number `removeFirst` se aage nikalta hai. Jo sabse pehle andar aaya, woh sabse pehle bahar jaata hai, jab tak usse pehle wala nikal na chuka ho. Demo mein `10` pehle aaya, `20` baad mein. Pehla print `10` hai. `30` uske baad peeche judta hai aur sabse baad nikalta hai.

Stack isi class pe `push` aur `pop` se ulta karta hai, kyunki dono kaam ek hi side pe hote hain. Queue do alag ends use karti hai. Method names rule hain. `10`, `20`, `30` wahi rule print karke dikha dete hain.
:::

:::qa
addLast aur removeFirst khali deque pe kya maangte hain?
---
`addLast` khali deque pe bhi chal sakta hai. Pehla number usi waqt front bhi hai aur back bhi. `removeFirst` khali deque pe nahi chalna chahiye. Nikalne ke liye koi number hai hi nahi, aur Java exception deti hai. Demo teen daalta hai aur teen nikalta hai. Har remove se pehle andar kuch pada hai.

`30` tab judta hai jab `10` nikal chuka hai aur `20` ab bhi front hai. Hisaab barabar rakho. Ek extra remove crash hai. Window wali deque bhi `removeFirst` se pehle `isEmpty` dekhti hai, `while` ki condition mein. Wahi aadat queue demo mein bhi kaam aati hai, bas yahan count aapne khud milaya hua hai.
:::

:::qa
Window maximum indexes kyun rakhti hai, values kyun nahi?
---
Value yeh nahi batati ki woh kis index pe thi. Window aage badhti hai to purana index bahar chala jaata hai. Sirf `3` pada ho to aap nahi jaante woh index `1` ka `3` hai ya koi aur. Index se `a[index]` value nikal aati hai, aur `index <= i - k` se yeh bhi nikal aata hai ki woh bahar hai ya nahi.

Do barabar values alag indexes pe ho sakti hain. Ek bahar, ek andar. Value dono ko ek dikha deti hai. Index unhe alag rakhta hai. Is sample mein `5` ek hi index `3` pe hai, aur woh do windows tak front pe rehta hai. Index hi bataata hai ki woh abhi andar hai.
:::

:::qa
Window se bahar index front se kaise hatta hai?
---
Window ka start `i - k + 1` hai. Jo index `i - k` ya usse chhota hai, woh start se pehle hai. `peekFirst` us index ko dekhta hai. `<=` sach ho to `removeFirst` use hataata hai. Loop hai, taaki ek se zyada purane indexes ek saath bahar hon to sab hatt jaayein. Front hamesha abhi ki window ka hissa reh jaata hai, ya deque khali ho jaati hai.

`i = 3` aur `k = 3` pe `i - k` `0` hai. Index `0` bahar hai. Is walk mein woh pehle hi value ke rule se nikal chuka hota hai, isliye front `1` rehta hai aur `1 <= 0` false hai. Rule phir bhi har step pe front ko poochhta hai. Bahar wala index answer nahi ban sakta.
:::

:::qa
Peeche ki chhoti value kyun hatti hai?
---
Naya number purane se bada ya barabar hai, aur naya index zyada der tak window mein rahega. Purana chhota index pehle bahar jaayega, aur jab tak andar hai tab bhi max nahi ban sakta. `i = 1` pe value `3` hai aur index `0` ki value `1` hai. `1` hatt jaata hai. `3` uski jagah peeche judta hai.

`i = 3` pe value `5` peeche ke `2` aur `3` dono se badi hai. Dono indexes hatte hain. Deque mein sirf naya index rehta hai. Shape yeh rehti hai ki front se back tak values chhoti hoti jaayein. Naya bada aaya to peeche wale girte hain. Tabhi front sabse bada rehta hai.
:::

:::qa
Front answer kyun hai, aur 3 5 5 ek line kyun hai?
---
Jo index front pe hai, uski value bachi hui candidates mein sabse badi hai, aur woh index abhi window mein hai. Chhote peeche se gaye, bahar wale aage se gaye. `peekFirst` use hatata nahi, kyunki agli window mein wahi max reh sakta hai. Index `3` ki `5` do windows tak front pe rehti hai.

Print tab shuru hota hai jab window poori ho, `i >= 2`. `StringBuilder` pehla max bina space ke jodta hai, baad ke max se pehle ek space jodta hai. Teen windows, teen numbers, ek line: `3 5 5`. Alag `println` teen lines bana deta. Is file ka expected ek line hai. `3` pehli window hai. Dono `5` agle do windows hain.
:::
