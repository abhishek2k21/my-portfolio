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
name: Zomato
hi: Ek system jaise Zomato order queue mein pehle aaye order ko pehle nikaale aur naya order peeche jode. Yeh Zomato ka live kitchen nahi hai.
en: A system like Zomato could run an order queue where the first order in is the first order served, and a new order joins at the back. This is not Zomato's live kitchen.
:::

:::steps
title: First order out
subtitle: Jaise Zomato ki order queue
nodes: 10 | 20 | 30
captions: removeFirst | still waiting | addLast
pill: ok | 10 then 20 then 30
step: 1. Pehla nikalta | 10 aur 20 judte hain, removeFirst 10 deta hai | focus: 0
step: 2. 30 peeche | 30 addLast se judta hai, phir 20 nikalta hai aur ant mein 30 | focus: 2
step: 3. 20 | Yeh node 20 hai. Picture mein iska kaam still waiting hai. | focus: 1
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
hi: Ek system jaise Zomato hot dishes ki window mein indexes rakhe, bahar wala index front se hataaye aur chhoti value peeche se. Yeh Zomato ka menu score nahi hai.
en: A system like Zomato could keep indexes for a window of hot dishes, drop an index that left the window, and drop a smaller value at the back. This is not a Zomato menu score.
:::

:::steps
title: Indexes of hot dishes
subtitle: Jaise Zomato ki hot dishes ki window
nodes: idx 0 | idx 1 | idx 3
captions: value 1 dropped | value 3 front | value 5
pill: ok | values fall to the back
step: 1. Peeche se chhoti | i = 1 pe value 3, index 0 ki value 1 hatt jaati hai | focus: 0
step: 2. Naya bada | i = 3 pe value 5, peeche ke 2 aur 3 dono hat jaate hain | focus: 1
step: 3. idx 3 | Yeh node idx 3 hai. Picture mein iska kaam value 5 hai. | focus: 2
:::

Window maximum mein har size `k` ki lagataar window ka sabse bada number chahiye. Deque values nahi, indexes rakhti hai. Front pe us window ke sabse bade number ka index rehta hai.

### 2.1 Drop what left the window

:::steps
title: Drop what left the window
subtitle: Jaise Drop what left the window ko chhote example se trace karo
nodes: 1, 3, 2, 5, 4 | k | 3 | 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 3, 2, 5, 4 | Pehli window indexes , , hai, values , , . | focus: 0
step: 2. k | Doosri window indexes , , hai, values , , . | focus: 1
step: 3. 3 | Teesri window indexes , , hai, values , , . | focus: 2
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
name: Zomato
hi: Ek system jaise Zomato har hot-dish window ka max front se padhe aur ek line mein 3 5 5 likhe. Yeh Zomato ka sales number nahi hai.
en: A system like Zomato could read each hot-dish window maximum from the front of the deque and print those maximums on one line. This is not a Zomato sales number.
:::

:::steps
title: Hottest dish in each window
subtitle: Jaise Zomato ki window ka sabse hot dish
nodes: 3 | 5 | 5
captions: window 1,3,2 | window 3,2,5 | window 2,5,4
pill: ok | 3 5 5
step: 1. Pehli poori window | i = 2 pe front value 3 print hoti hai, space ke bina | focus: 0
step: 2. Do windows | index 3 ki value 5 front pe rehti hai, line 3 5 5 banti hai | focus: 2
step: 3. 5 | Yeh node 5 hai. Picture mein iska kaam window 3,2,5 hai. | focus: 1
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
2. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/). Deque `O(n)`. `k` window se bada index front se hatao.
3. [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/). Fixed array `O(1)` operations. Full aur empty alag dikhne chahiye.
4. [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/). Window sum `O(1)` per call. Pehle `k` se kam values pe divide size se karo, `k` se nahi.
5. [Number of Recent Calls](https://leetcode.com/problems/number-of-recent-calls/). Queue se purane timestamps hatao. Har call amortized `O(1)`.
6. [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/). Queue simulation `O(n * tickets)`. Ek formula bhi `O(n)` hai.
7. [Reveal Cards In Increasing Order](https://leetcode.com/problems/reveal-cards-in-increasing-order/). Deque se index simulation `O(n)`. Phir sort ki hui values un indexes pe.
## Summary

- **1. Queue.** Queue ka front woh hai jo sabse pehle aaya aur abhi tak nahi nikla.
- **2. Deque of indexes.** Window maximum mein har size `k` ki lagataar window ka sabse bada number chahiye.
- **3. Window maximum.** Jab window poori ho, tab front ki value us window ka maximum hai.
- queue `addLast` se peeche jodti hai aur `removeFirst` se aage nikalti hai, isliye `10` phir `20` phir `30` nikalta hai. Window maximum ki deque indexes rakhti hai. Bahar wala index front se hatta hai, chhoti value back se hatti hai, aur front ki value us window ka max hai: `3 5 5`.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `10` aur `20` ke baad pehla `removeFirst` `20` kyun nahi deta? `30` baad mein jud kar bhi aakhri kyun nikalta hai?

:::answer
`10`, `20`, `removeFirst`, `20` se shuru karo. Agar yeh stack hota, do `push` ke baad pehla `pop` `20` deta, kyunki `20` baad mein aaya tha. `push` ek side pe rakhta hai aur `pop` usi side se hatata hai, isliye last in first out. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `push` aur `pop` isi `ArrayDeque` ko stack kaise bana dete hain, jabki `addLast` aur `removeFirst` queue banate hain?

:::answer
`push`, `pop`, `ArrayDeque`, `addLast` se shuru karo. Dono programs `ArrayDeque` use karte hain. Pichhle chapter ne `push` aur `pop` se ise stack banaya tha. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Khali deque pe ek extra `removeFirst` kya karta hai, aur is demo mein teen remove safe kyun hain?

:::answer
`removeFirst` se shuru karo. Khali queue pe `removeFirst` exception deta hai. Is `main` mein pehli remove se pehle do add hain, isliye `10` pada hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. Window maximum values ki jagah indexes kyun rakhti hai? Do barabar values pe sirf value kyun kam padti hai?

:::answer
Sawal ke sample se shuru karo. `addLast` aur `removeFirst` queue ko kaise chalate hain, aur print `10`, `20`, `30` us order ko kaise dikhata hai? Window maximum ki deque indexes kyun rakhti hai, window se bahar index aage se kyun hatta hai, aur peeche ki chhoti value kyun hatti hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `i = 3` pe index `0` window ke bahar kaise hai, aur condition `<= i - k` use kaise pakadti hai?

:::answer
`i = 3`, `0`, `<= i - k` se shuru karo. `addLast` aur `removeFirst` queue ko kaise chalate hain, aur print `10`, `20`, `30` us order ko kaise dikhata hai? Window maximum ki deque indexes kyun rakhti hai, window se bahar index aage se kyun hatta hai, aur peeche ki chhoti value kyun hatti hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `i = 1` pe index `0` peeche se kyun hatta hai, jabki woh abhi window ke andar hai?

:::answer
`i = 1`, `0` se shuru karo. `addLast` aur `removeFirst` queue ko kaise chalate hain, aur print `10`, `20`, `30` us order ko kaise dikhata hai? Window maximum ki deque indexes kyun rakhti hai, window se bahar index aage se kyun hatta hai, aur peeche ki chhoti value kyun hatti hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. Output teen lines kyun nahi hai? `3 5 5` ki do `5` kaun si do windows hain?

:::answer
`3 5 5`, `5` se shuru karo. `addLast` aur `removeFirst` queue ko kaise chalate hain, aur print `10`, `20`, `30` us order ko kaise dikhata hai? Window maximum ki deque indexes kyun rakhti hai, window se bahar index aage se kyun hatta hai, aur peeche ki chhoti value kyun hatti hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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
