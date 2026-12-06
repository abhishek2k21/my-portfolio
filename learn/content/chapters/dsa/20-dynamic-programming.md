---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Stairs memo and tabulation, a tiny 0/1 knapsack, and Kadane.
tags: [dp, knapsack, stairs]
---

## Introduction

Dynamic programming ka seedha matlab yeh hai: bada jawab chhote jawabon se banta hai, aur wahi chhota jawab baar baar maanga jaata hai. Aap use ek baar nikal kar rakh lete ho. Agli baar tree ko phir se nahi chalate. Rakhne ki jagah ek variable bhi ho sakti hai, ek array bhi.

Abhishek, aap recursion dekh chuke ho. Wahan method chhote input pe khud ko call karti thi. Stairs ke sawal mein bhi chhota input hai: `n` seedhiyon tak pahunchne ke tareeke, `n - 1` aur `n - 2` ke tareekon ka jod hain. Farq yeh hai ki is chapter ka code woh tree banata nahi. Woh do numbers ko aage sarkata hai. Doosra program ek chhota knapsack hai. Har capacity ka best value ek `int` array mein pada rehta hai.

Is chapter ke do numbers yaad rakhne layak hain. `ways(4)` ki value `5` hai. `ways(2)` ki value `2` hai. Knapsack mein do items hain. Pehle ka weight `2` aur value `3` hai. Doosre ka weight `3` aur value `4` hai. Capacity `5` hai. Best value `7` hai, kyunki dono items ek saath samaate hain. Output neeche hai. Pehle haath se jod kar dekho, phir print se milao.

Naam dynamic programming lamba hai. Kaam lamba nahi hai. Chhota jawab likho, use dobara use karo, aur loop ko us direction mein chalao jo purane jawab ko bigade nahi. Knapsack mein woh direction right se left hai. Us direction ka reason section 3 mein numbers ke saath hai.

## 1. Reuse a smaller answer

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: search chhota jawab ek baar nikal kar rakhta hai, taaki wahi hisaab dobara na chale.
en: IRCTC stores a smaller answer and reuse it instead of computing it again. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Reuse the answer
subtitle: Jaise IRCTC chhota jawab dobara use kare
nodes: Ask | Store | Read
captions: overlap | save | reuse
pill: ok | ready
step: 1. Same sawal | Chhota jawab kai branches mein wapas aata hai | focus: 0
step: 2. Padh lo | Ek baar likha hua number agli baar compute nahi hota | focus: 1
step: 3. Read | "Reuse the answer" mein Read aakhri stop hai, Store ke baad. Neeche likha "reuse" batata hai ki is stop pe kya dekhna hai: Read ka matlab yahan reuse hai. | focus: 2
:::

### 1.1 Overlap

:::steps
title: Overlap
subtitle: Jaise Overlap ko chhote example se trace karo
nodes: n | n - 1 | n - 2 | ways(4)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. n | Overlap ka matlab hai wahi chhota sawal kai branches mein wapas aata hai. | focus: 0
step: 2. n - 1 | seedhiyon tak aakhri kadam ya to ek seedhi ka hota hai, ya do seedhi ka. | focus: 1
step: 3. n - 2 | Ek seedhi wale kadam se pehle aap pe the. | focus: 2
step: 4. ways(4) | Do seedhi wale kadam se pehle aap pe the. | focus: 3
:::

Overlap ka matlab hai wahi chhota sawal kai branches mein wapas aata hai. Stairs pe socho. `n` seedhiyon tak aakhri kadam ya to ek seedhi ka hota hai, ya do seedhi ka. Ek seedhi wale kadam se pehle aap `n - 1` pe the. Do seedhi wale kadam se pehle aap `n - 2` pe the. Dono groups alag hain, kyunki aakhri kadam alag hai. Isliye unki ginti judti hai.

`ways(4)` ko `ways(3)` aur `ways(2)` chahiye. `ways(3)` ko khud `ways(2)` aur `ways(1)` chahiye. `ways(2)` do jagah maanga gaya. Ek baar seedha `ways(4)` ke liye, ek baar `ways(3)` ke andar. Yahi overlap hai. Do seedhiyon pe yeh dohrava chhota lagta hai. `n` bada hote hi wahi `ways(2)` sau branches mein wapas aayega, agar aap har baar recursion se nikaloge.

Recursion wala tree galat jawab nahi deta. Woh same jod ko baar baar karta hai. Dynamic programming ka faisla yeh hai ki same jod ko doosri baar compute mat karo. Jo number ek baar nikal chuka hai, use padh lo. Stairs mein woh number do variables mein rehta hai. Knapsack mein woh number `dp[c]` mein rehta hai, jahan `c` capacity hai.

Ek aur picture. Aap ek bill ki copy maangte ho, aur har counter wahi copy phir se calculate kare. Pehli baar ka total rakh lo, agle counter pe dikha do. Overlap tab hai jab bill ka total kai counters pe same ho. Store karna agla step hai.

### 1.2 Store it

Store karne ka matlab hai chhote jawab ko kisi naam pe rakhna, taaki agli call use padh sake. Array ho to index us chhote sawal ka naam hota hai. `dp[5]` ka matlab ho sakta hai capacity `5` ka best value. Do variables hon to unke naam pichle do seedhi-count hote hain.

Java mein `new int[cap + 1]` ek array banata hai jiski har jagah `0` hota hai. Yeh default hai. Knapsack is zero se shuru hota hai, kyunki abhi koi item dekha nahi gaya aur value zero hai. Baad ki loop is array ko update karti hai. Purana zero tab tak rehta hai jab tak koi item us capacity pe behtar value na de.

Stairs wala code array nahi banata. Use sirf do pichle answers chahiye, poori history nahi. `a` purana hai, `b` naya hai. Naya jod `a + b` hai. Phir `a` us jagah aa jaata hai jahan `b` tha, aur `b` naya jod ban jaata hai. Do dabbe aage sarakte hain. Isse memory chhoti rehti hai, aur `n = 4` jaisa chhota case haath se chal jaata hai.

Store karte waqt yeh sawal zaroori hai: main jo padh raha hoon, woh kis round ka jawab hai? Stairs mein `a` aur `b` hamesha pichle do steps ke answers hain, current step se pehle ke. Knapsack mein `dp[c - weight]` ko is item se update ho chuka hona chahiye ya nahi, yeh loop ki direction batati hai. Galat direction same item ko do baar jod deti hai. Sahi direction pichle items ka jawab padhti hai. Yeh baat section 3.2 ka poora kaam hai.

## 2. Stairs

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: chhota planner seedhiyon ke do pichle jawab jod kar agla count nikalta hai.
en: Uber adds the two previous stair counts to get the next one. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Stair counts
subtitle: Jaise Uber do pichle seedhi-count jode
nodes: One | Two | Next
captions: earlier | previous | sum
pill: ok | ready
step: 1. Do purane | ways(1) ki value 1 hai aur ways(2) ki value 2 hai | focus: 0
step: 2. Jod | ways(4) un do pichle counts ka sum hai, value 5 | focus: 1
step: 3. Next | "Stair counts" mein Next aakhri stop hai, Two ke baad. Neeche likha "sum" batata hai ki is stop pe kya dekhna hai: Next ka matlab yahan sum hai. | focus: 2
:::

### 2.1 One step or two

:::steps
title: One step or two
subtitle: Jaise One step or two ko chhote example se trace karo
nodes: n | 1 | 2 | ways(1)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. n | Seedhiyan ek line mein hain. | focus: 0
step: 2. 1 | Ek kadam ek seedhi chadhta hai. | focus: 1
step: 3. 2 | Doosra kadam do seedhi chadhta hai. | focus: 2
step: 4. ways(1) | Zero se tak pahunchna hai. | focus: 3
:::

Seedhiyan ek line mein hain. Ek kadam ek seedhi chadhta hai. Doosra kadam do seedhi chadhta hai. Zero se `n` tak pahunchna hai. Order matter karta hai. `1` phir `2` alag raasta hai, `2` phir `1` alag raasta hai.

`ways(1)` ek hai. Sirf ek single step. Code mein `n <= 2` pe seedha `n` return hota hai, isliye `ways(1)` ki value `1` hai. `ways(2)` do hain. Do single steps: `1+1`. Ya ek double step: `2`. Isliye return value `2` hai. Yahi do numbers baad ke loop ki shuruaat hain.

`ways(3)` un do ka jod hai. Aakhri kadam single ho to pehle `ways(2)` raaste. Aakhri kadam double ho to pehle `ways(1)` raasta. `2 + 1 = 3`. Teen raaste yeh hain: `1+1+1`, `1+2`, aur `2+1`.

`ways(4)` ka matlab `ways(3) + ways(2)` hai. `3 + 2 = 5`. Paanch raaste yeh hain.

`1+1+1+1`

`1+1+2`

`1+2+1`

`2+1+1`

`2+2`

Inme se koi raasta do baar nahi hai. `2+2` ek hi baar hai. `1+1+2` aur `2+1+1` alag hain kyunki double step alag jagah hai. Ginti paanch hai, isliye `ways(4)` print karega `5`.

Yeh numbers `1, 2, 3, 5` hain. Har number pichle do ka jod hai. Ise Fibonacci ka naam dena zaroori nahi. Yahan matlab seedhiyon ke tareeke hain. Yaad se formula lagane se pehle `n = 4` ki yeh list khud likh lo. List aur code ka return match karna chahiye.

### 2.2 Two variables

Poora array rakhne ki zaroorat nahi, kyunki naye step ko sirf do pichle numbers chahiye. Code `a = 1` aur `b = 2` se shuru karta hai. Yeh `ways(1)` aur `ways(2)` hain. Loop `i = 3` se `i = n` tak chalti hai.

Har chakkar mein `c = a + b`. `c` current `i` ka jawab hai. Phir `a = b` aur `b = c`. Purana `a` hat jaata hai, kyunki agli seedhi ko uski zaroorat nahi. Naya pair agli seedhi ka `n - 2` aur `n - 1` ban jaata hai.

`ways(4)` ka trace yeh hai. Shuru `a = 1`, `b = 2`. `i = 3`: `c = 3`, phir `a = 2`, `b = 3`. `i = 4`: `c = 5`, phir `a = 3`, `b = 5`. Loop khatam. Method `b` return karti hai, yaani `5`.

`ways(2)` loop mein jaata hi nahi. `n <= 2` true hai, method turant `2` return karti hai. `main` pehle `ways(4)` print karti hai, phir `ways(2)`. Do lines `5` aur `2` hain.

```java ClimbStairs.java run
public class ClimbStairs {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ways(4));
        System.out.println(ways(2));
    }
}
```

**Expected output**

```output
5
2
```

`int a = 1, b = 2` ek hi line mein do declare hain. Dono `int` hain. `c` loop ke andar hai, isliye har chakkar mein naya local variable banta hai. `a` aur `b` loop ke bahar hain, isliye woh sarakte rehte hain. Return `b` hai, `c` nahi, kyunki `c` loop ke block mein hi zinda hai. Aakhri jod `b` mein copy ho chuka hota hai.

Agar `n = 5` poochho, to ek aur chakkar chalega. `a = 3`, `b = 5` se `c = 8`, aur `b` ban ke `8`. Aath raaste honge. Code wahi rahega. Sirf loop ek baar aur ghoomega. Assignment mein yeh aath aap variables se nikaloge, list likhna optional hai.

## 3. Knapsack

:::company
name: Google Maps
hi: Google Maps ka cart budget ke andar items ka best value rakhta hai. Item poora lo ya chhodo. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Google Maps fills a cart up to a budget and keep the best value. Take a whole item or leave it. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Cart and budget
subtitle: Jaise Google Maps cart budget tak bhare
nodes: Item | Budget | Value
captions: once | capacity | best
pill: ok | ready
step: 1. Dono items | Weight 2 aur 3 capacity 5 mein samaate hain | focus: 0
step: 2. Best value | Values 3 aur 4 milkar dp ke last slot ko 7 banate hain | focus: 1
step: 3. Value | "Cart and budget" mein Value aakhri stop hai, Budget ke baad. Neeche likha "best" batata hai ki is stop pe kya dekhna hai: Value ka matlab yahan best hai. | focus: 2
:::

### 3.1 Weight and value

:::steps
title: Weight and value
subtitle: Jaise Weight and value ko chhote example se trace karo
nodes: 5 | 2 | 3 | 4
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 5 | Item ka weight bag mein jagah leta hai. | focus: 0
step: 2. 2 | Item ki value woh faayda hai jo aap rakhna chahte ho. | focus: 1
step: 3. 3 | Is demo mein bag ki capacity hai. | focus: 2
step: 4. 4 | Item ka tukda allowed nahi. | focus: 3
:::

Knapsack ek bag hai. Item ka weight bag mein jagah leta hai. Item ki value woh faayda hai jo aap rakhna chahte ho. Is demo mein bag ki capacity `5` hai. Do items hain. Pehla weight `2`, value `3`. Doosra weight `3`, value `4`. Item ka tukda allowed nahi. Poora lo, ya chhodo. Isi ko 0/1 knapsack kehte hain. `0` chhodna hai. `1` ek baar lena hai. Same item do baar nahi jaata.

Chaar choices haath se likh lo.

Kuch na lo. Weight `0`, value `0`.

Sirf pehla. Weight `2`, value `3`. Capacity `5` mein samaata hai.

Sirf doosra. Weight `3`, value `4`. Yeh bhi samaata hai.

Dono. Weight `2 + 3 = 5`, value `3 + 4 = 7`. Capacity ke barabar hai, isliye samaata hai.

Best value `7` hai. Code yahi `dp[5]` mein rakhega. `7` se bada number is input pe possible nahi, kyunki teesra item hai hi nahi aur item do baar nahi liya ja sakta.

`dp` ki length `cap + 1` hai, yaani `6`. Index `0` se `5` tak hai. `dp[c]` ka matlab hai: ab tak jo items dekh chuke hain, unse capacity `c` pe best value kya hai. Shuru mein har index `0` hai. `dp[0]` hamesha `0` rehta hai. Capacity zero pe koi item nahi samaata.

Pehla loop item pe hai. `i = 0` pehla item hai, `i = 1` doosra. Andar wala loop capacity pe hai. Woh agle subsection ka topic hai, kyunki uski direction hi 0/1 ko bachati hai. Yahan itna yaad rakho: `take = dp[c - w[i]] + v[i]`. Chhoti capacity ka best value, plus is item ki value. Agar yeh `dp[c]` se bada hai, tab hi `dp[c]` badalta hai. Chhota hone pe purana value reh jaata hai. Purana value hi "is item ko chhod do" wala jawab hai.

### 3.2 Loop capacity from the right

Andar ki loop yeh hai: `for (int c = cap; c >= w[i]; c--)`. Capacity `5` se shuru hoti hai aur weight tak ghatti hai. Pehle item ka weight `2` hai, isliye `c` ki values `5, 4, 3, 2` hain. `c = 1` aur `c = 0` is item ke liye chalte hi nahi, kyunki wahan item samaata nahi.

Pehla item, value `3`, weight `2`. Har step pe `dp[c - 2]` abhi `0` hai.

`c = 5`: take `0 + 3 = 3`. `dp[5]` ban ke `3`.

`c = 4`: take `3`. `dp[4]` ban ke `3`.

`c = 3`: take `3`. `dp[3]` ban ke `3`.

`c = 2`: take `3`. `dp[2]` ban ke `3`.

Array ab yeh hai: index `0` aur `1` pe `0`, index `2` se `5` tak `3`. Ek hi item hai, use ek baar liya gaya hai. Capacity `4` pe value `6` nahi hai. `6` tab banta jab wahi item do baar jod diya jaye. Backward loop ne waisa nahi kiya.

Doosra item, weight `3`, value `4`. Loop `c = 5, 4, 3` chalti hai.

`c = 5`: `dp[2] + 4 = 3 + 4 = 7`. `7` bada hai `dp[5]` ke `3` se, isliye `dp[5] = 7`. Yeh dono items hain. `dp[2]` pehle item ka value hai. Plus `4` doosra item hai. Weight `2 + 3 = 5`.

`c = 4`: `dp[1] + 4 = 4`. `dp[1]` zero hai, pehla item capacity `1` mein nahi samaata. `4` bada hai purane `3` se, isliye `dp[4] = 4`. Capacity `4` mein dono items nahi aate, kyunki unka weight `5` hai. Sirf doosra item behtar hai.

`c = 3`: `dp[0] + 4 = 4`. `dp[3]` ban ke `4`.

`dp[2]` is loop mein update nahi hota, kyunki `c` sirf `3` tak jaati hai. Wahan pehle item ka `3` pada rehta hai. Aakhri array: `0, 0, 3, 4, 4, 7`. Print `dp[5]` hai, yaani `7`.

| cap | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| start | 0 | 0 | 0 | 0 | 0 | 0 |
| after first item | 0 | 0 | 3 | 3 | 3 | 3 |
| after second item | 0 | 0 | 3 | 4 | 4 | 7 |

Ab wahi pehla item socho, weight `2` value `3`, aur loop ko ulta, left se right, capacity `4` tak. `c = 2` pe `dp[2] = 3`. Jab `c = 4` aata hai, `dp[2]` issi round mein badal chuka hai. `take = 3 + 3 = 6`. `6` ka matlab wahi item do baar. 0/1 knapsack mein yeh galat hai. Right se left chalne pe `c = 4` pehle aata hai. Us waqt `dp[2]` abhi purana `0` hai. Take `3` hai. Item ek baar likha jaata hai.

Backward isliye safe hai kyunki `dp[c - weight]` ek chhoti index hai. Chhoti index is round mein baad mein aayegi. Jab tak badi index use padhti hai, chhoti index pichle item tak ka jawab hi hai. Is item ka naya number abhi wahan likha nahi gaya. Agla item aayega to array phir se right se left chalega, aur tab yeh naya number "pichla item" ban chuka hoga.

> Yaad rakho: capacity ki loop right se left chalti hai, taaki `dp[c - weight]` abhi is item se update na hua ho. Warna wahi item do baar jud jaata hai.

```java KnapsackDemo.java run
public class KnapsackDemo {
    public static void main(String[] args) {
        // lesson sample
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[] dp = new int[cap + 1];
        for (int i = 0; i < w.length; i++) {
            for (int c = cap; c >= w[i]; c--) {
                int take = dp[c - w[i]] + v[i];
                if (take > dp[c]) dp[c] = take;
            }
        }
        System.out.println(dp[5]);
    }
}
```

**Expected output**

```output
7
```

`if (take > dp[c])` tab hi likhta hai jab lena behtar ho. Barabar hone pe purana number rehta hai. Is input pe barabar ka case nahi hai. Dono items milke `7` hai, jo sirf pehle item ke `3` se bada hai aur sirf doosre ke `4` se bhi bada hai. `main` sirf `dp[5]` print karti hai. Beech ka array print nahi hota. Use upar wali table se padho.

Agar capacity `4` hoti, to best `4` hota, sirf doosra item. Dono nahi samaate. Code ko badle bina yeh table se dikh jaata hai. Capacity badalne pe `dp` ki length badlegi aur right se left wahi rule rahega.

## 4. Memoization and tabulation

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ek chhota jawab pehli baar nikal kar rakhta hai, taaki wahi sawal agli branch mein dobara na chale.
en: Zomato computes a small answer once and keep it, so the same question does not run again on the next branch. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Save the small answer
subtitle: Jaise Zomato chhota jawab ek baar rakh kar padhe
nodes: Ask n | Memo | Table | Read
captions: top-down | saved | bottom-up | same 5
pill: ok | two styles
step: 1. Ask | ways(4) chhote 3 aur 2 ko maangta hai | focus: 0
step: 2. Memo | Ek baar likha number dobara compute nahi hota | focus: 1
step: 3. Table | Loop 1 se n tak array bharti hai | focus: 2
step: 4. Read | Dono style ways(4) ko 5 dete hain | focus: 3
:::

Upar wala stairs code pehle se bottom-up hai, do variables ke saath. Is section ka naya hissa do naam hain. Memoization top-down hai: recursion chhoti call karti hai, aur jawab ek array mein likh aati hai. Tabulation bottom-up hai: loop chhote index se bade index tak table bharti hai. Dono ka jawab same hona chahiye. Farq order ka hai, aur farq stack ka hai.

### 4.1 Top-down on the stairs

:::steps
title: Top-down on the stairs
subtitle: Jaise Top-down on the stairs ko chhote example se trace karo
nodes: ways(4) | ways(3) | ways(2) | ways(1)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ways(4) | Bina memory ke do branches mein alag se chalta. | focus: 0
step: 2. ways(3) | Chhote pe yeh chhupa rehta hai. | focus: 1
step: 3. ways(2) | Bada wahi chhote sawal baar baar poochta hai. | focus: 2
step: 4. ways(1) | Memo array us dohraane ko rokta hai. | focus: 3
:::

`ways(4)` ko `ways(3)` aur `ways(2)` chahiye. `ways(3)` ko `ways(2)` aur `ways(1)` chahiye. Bina memory ke `ways(2)` do branches mein alag se chalta. Chhote `n` pe yeh chhupa rehta hai. Bada `n` wahi chhote sawal baar baar poochta hai. Memo array us dohraane ko rokta hai.

`memo[n] != 0` ka matlab yeh slot pehle se bhara hai. Stairs ke answers `1` se shuru hote hain, zero valid answer nahi hai, isliye zero ko "abhi khali" maan sakte ho. `ways(1)` aur `ways(2)` seedhe `1` aur `2` return karte hain, memo ki zaroorat nahi. `ways(4)` pehle `ways(3)` ko call karta hai. `ways(3)` `ways(2) + ways(1)` likhta hai, yaani `2 + 1 = 3`, aur `memo[3] = 3`. Phir `ways(4)` `ways(2)` jodta hai. `memo[4] = 3 + 2 = 5`. Agar koi aur branch `ways(3)` pooche, array `3` de deti hai. Doosri recursion nahi chalti.

Time `O(n)` hai, kyunki har index ek baar compute hota hai. Bina memo ke yahi recursion lagbhag `O(2^n)` calls karti hai, Fibonacci ki tarah. Space do jagah hai: `memo` array `O(n)`, aur recursion stack `O(n)` gehrai, kyunki pehli branch `n` se `1` tak jaati hai usse pehle ki koi return ho. Top-down stack maangta hai. Chhote `n = 4` pe stack chhoti hai. Bade `n` pe stack overflow ka khayal rakho.

### 4.2 Bottom-up, and the knapsack memo

Bottom-up ulta order hai. Pehle `dp[1] = 1` aur `dp[2] = 2` likho. Phir loop `i = 3` se `n` tak `dp[i] = dp[i - 1] + dp[i - 2]`. Jab `i` aata hai, dono chhote answers pehle se table mein hain. Koi recursion nahi. `ways(4)` phir `5` hai. `ways(5)` ek aur step hai: `5 + 3 = 8`. Program teeno lines `5`, `5`, aur `8` print karta hai. Pehli top-down hai, doosri bottom-up `4` hai, teesri bottom-up `5` hai.

Table ka space `O(n)` hai. Pichhle section ke do variables is table ko `O(1)` space mein sikod dete hain, kyunki sirf do pichle numbers chahiye. Memoization ko wahi do variables seedha nahi milte, kyunki recursion beech ke calls ko stack pe rakhti hai. Jab aapko sirf aakhri jawab chahiye aur order loop se chal sakta hai, tabulation kam stack use karti hai.

Knapsack ka memo do dimension ka hai. `memo[i][c]` ka matlab hai: item `i` se aage, capacity `c` pe best value. `-1` ka matlab khali slot, kyunki value `0` valid jawab ho sakti hai. Zero ko "khali" mat maan na. Isliye array pehle `-1` se bharti hai.

`go(0, 5)` do raaste dekhti hai. Item `0` ko chhodo: `go(1, 5)`. Item `0` ko lo, weight `2` capacity `5` mein samaata hai: value `3` plus `go(1, 3)`. Item `1` weight `3` value `4` hai. `go(1, 5)` use le sakta hai, `4 + go(2, 2)`. `i == 2` base hai, return `0`. Toh `4`. `go(1, 3)` bhi item `1` le sakta hai, phir se `4`. Item `0` ke saath `3 + 4 = 7`. Skip wala `4` chhota hai. Best `7` hai, wahi `dp[5]` jo pichhle section ne bottom-up nikala tha.

Calls overlap karti hain. `memo` unhe ek baar rakhta hai. Items `n` hain aur capacity `W` hai. Alag states `n * (W + 1)` hain. Time `O(nW)` hai. Space `O(nW)` hai memo ke liye, plus recursion stack `O(n)`. Pichhla bottom-up ek hi array `O(W)` pe sikodta hai, aur right-to-left loop item ko do baar lene se rokta hai. Dono style same `7` dete hain. Interview mein bolo: top-down recursion plus memo, bottom-up loop plus table. Jawab same, bill alag.

```java StairsMemo.java run
public class StairsMemo {
    static int topDown(int n, int[] memo) {
        // 0 means this step is not filled yet; stair answers start at 1
        if (n <= 2) return n;
        if (memo[n] != 0) return memo[n];
        memo[n] = topDown(n - 1, memo) + topDown(n - 2, memo);
        return memo[n];
    }
    static int bottomUp(int n) {
        if (n <= 2) return n;
        int[] dp = new int[n + 1];
        dp[1] = 1;
        dp[2] = 2;
        for (int i = 3; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(topDown(n, new int[n + 1]));
        System.out.println(bottomUp(n));
        System.out.println(bottomUp(5));
    }
}
```

**Expected output**

```output
5
5
8
```

```java KnapsackMemo.java run
import java.util.Arrays;
public class KnapsackMemo {
    static int go(int i, int c, int[] w, int[] v, int[][] memo) {
        if (i == w.length || c == 0) return 0;
        if (memo[i][c] != -1) return memo[i][c];
        int skip = go(i + 1, c, w, v, memo);
        int take = 0;
        if (w[i] <= c) take = v[i] + go(i + 1, c - w[i], w, v, memo);
        memo[i][c] = Math.max(skip, take);
        return memo[i][c];
    }
    public static void main(String[] args) {
        // -1 marks an empty slot because 0 is a real value
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[][] memo = new int[w.length][cap + 1];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(go(0, cap, w, v, memo));
    }
}
```

**Expected output**

```output
7
```

Ek edge case: capacity `0` turant `0` return karti hai. Item bacha ho tab bhi bag khali hai. Doosra edge: weight capacity se bada ho to sirf skip chalti hai. `take` branch band rehti hai. Teesra edge: memo ko `0` se mat bharo jab `0` valid answer ho. Knapsack mein yahi galti purani call ko nayi call bana deti hai.

## 5. Kadane, the third classic

:::company
name: Swiggy
hi: Swiggy roz ke profit ki line se sabse bada lagatar hissa nikal hai. Yeh ek chhota DP hai jo sirf do numbers rakhta hai. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Swiggy keeps the best consecutive stretch of daily profit. That is a small DP that stores only two numbers. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One choice at each day
subtitle: Jaise Swiggy har din purana sum ya naya start chune
nodes: Day -2 | Restart 1 | Window 6 | Best 6
captions: start | drop the past | 4 to 1 | stays
pill: ok | O(n)
step: 1. Start | Pehla din -2 best bhi hai aur current bhi | focus: 0
step: 2. Restart | 1 akela, -2 ke saath judne se behtar hai | focus: 1
step: 3. Window | 4, -1, 2, 1 ka sum 6 hai | focus: 2
step: 4. Best | -5 ke baad bhi best 6 pe rukta hai | focus: 3
:::

### 5.1 The choice at each index

:::steps
title: The choice at each index
subtitle: Jaise The choice at each index ko chhote example se trace karo
nodes: i | -2, 1, -3, 4, -1, 2, 1, -5,  | 4, -1, 2, 1 | 6
captions: shuru | check | result | edge
pill: ok | trace
step: 1. i | Kadane wahi DP hai jisme state chhoti hai. | focus: 0
step: 2. -2, 1, -3, 4, -1, 2, 1, -5, | Index pe do choices hain. | focus: 1
step: 3. 4, -1, 2, 1 | Is element ko purane hisse ke saath jodo, ya yahin se naya hissa shuru karo. | focus: 2
step: 4. 6 | Purana hissa sirf tab useful hai jab uska sum is element ke saath bada pade. | focus: 3
:::

Kadane wahi DP hai jisme state chhoti hai. Index `i` pe do choices hain. Is element ko purane hisse ke saath jodo, ya yahin se naya hissa shuru karo. Purana hissa sirf tab useful hai jab uska sum is element ke saath bada pade. Sample `-2, 1, -3, 4, -1, 2, 1, -5, 4` pe best window `4, -1, 2, 1` hai, sum `6`.

Yeh top-down bhi likha ja sakta hai: `best(i)` aakhri index `i` wale best sum ko kahe. `best(i) = a[i] + max(0, best(i - 1))` jab aap zero se neeche nahi girna chahte, lekin all-negative array pe zero galat hai kyunki kam se kam ek element chahiye. Is file ka code `Math.max(a[i], cur + a[i])` rakhta hai. All-negative `-3, -1, -2` ka jawab `-1` hai, zero nahi.

### 5.2 Why the space is O(1)

:::steps
title: Why the space is O(1)
subtitle: Jaise Why the space is O(1) ko chhote example se trace karo
nodes: dp[i] | cur | best | O(n)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. dp[i] | Poori table rakhne ki zaroorat nahi, kyunki agle index ko sirf pichla chahiye. | focus: 0
step: 2. cur | Do variables, cur aur best, kaafi hain. | focus: 1
step: 3. best | Stairs ke do variables jaisa hi sikodna hai. | focus: 2
step: 4. O(n) | Farq yeh hai ki Kadane max rakhta hai, stairs jod rakhti hai. | focus: 3
:::

Poori table `dp[i]` rakhne ki zaroorat nahi, kyunki agle index ko sirf pichla `cur` chahiye. Do variables, `cur` aur `best`, kaafi hain. Time `O(n)` hai, ek walk. Space `O(1)` hai. Stairs ke do variables jaisa hi sikodna hai. Farq yeh hai ki Kadane max rakhta hai, stairs jod rakhti hai.

Khali array pe `a[0]` crash hai. Ek element pe loop nahi chalti, wahi element best hai. Zero akela `{0}` print `0` hai.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is the stretch ending here; best never moves backward
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

> Yaad rakho: memoization recursion ko yaad dilati hai. Tabulation chhote index se table bharti hai. Stairs dono se `5` deti hai. Knapsack memo `7` deta hai, `O(nW)`. Kadane ek walk mein `6` deta hai, space `O(1)`, aur all-negative pe sabse kam bura element.

## Complexity

Stairs `ways(4)` hai `5`, `ways(5)` hai `8`. Bina memory ke recursion har branch ko dobara chalti hai, lagbhag `O(2^n)` calls. Memoization har index ek baar likhti hai, time `O(n)`, array `O(n)`, stack `O(n)`. Tabulation wahi `O(n)` time hai aur stack `O(1)` extra, array `O(n)`. Do variables array ko bhi `O(1)` space mein sikod dete hain, kyunki sirf do pichle answers chahiye.

Knapsack do items, weights `2` aur `3`, values `3` aur `4`, capacity `5`, best `7`. States `n * (W + 1)` hain. Memo time `O(nW)`, space `O(nW)` plus stack `O(n)`. Bottom-up ek array `O(W)` space, time `O(nW)`, right-to-left taaki item do baar na jude. `W` bada ho to yeh polynomial nahi lagta, pseudo-polynomial kehte hain.

Kadane `-2, 1, -3, 4, -1, 2, 1, -5, 4` pe `6` hai. Time `O(n)`, space `O(1)`. All-negative `-3, -1, -2` pe `-1`. Khali array crash. Naive har subarray `O(n^2)` hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Stairs, plain recursion | `O(2^n)` | `O(n)` | Same chhota sawal baar baar. `n = 4` pe chhupa rehta hai. |
| Stairs, memo top-down | `O(n)` | `O(n)` | Har index ek baar. Stack bhi `O(n)`. |
| Stairs, table or two variables | `O(n)` | `O(n) or O(1)` | Table `O(n)` space. Do variables `O(1)` space. |
| 0/1 knapsack memo | `O(nW)` | `O(nW)` | State `(item, capacity)`. `-1` khali slot, `0` valid value. |
| 0/1 knapsack one array | `O(nW)` | `O(W)` | Right to left. Left to right item ko do baar le leta hai. |
| Kadane | `O(n)` | `O(1)` | Ek choice per index. All-negative pe least bad element. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). Do variables `O(n)` time `O(1)` space. `n = 1` aur `n = 2` base hain.

:::answer
**Jawab:** `ways(5)` `8` hai. `ways(1)` `1` hai aur `ways(2)` `2` hai.

`1` aur `2` base hain, loop unpe chalti hi nahi. `ways(3) = 2+1 = 3`, `ways(4) = 3+2 = 5`, `ways(5) = 5+3 = 8`. Do variables `a` aur `b` poori table ki jagah yahi do pichle answers rakhte hain.

```java Dsa20I1.java run
public class Dsa20I1 {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // two variables keep ways(n-2) and ways(n-1)
        System.out.println(ways(5));
        System.out.println(ways(1));
        System.out.println(ways(2));
    }
}
```

**Expected output**

```output
8
1
2
```

**Time and space:** Loop `O(n)` time hai. Do variables `O(1)` space hain.

**Edges:** `n = 1` aur `n = 2` seedha return. `n = 0` is code mein `0` dega, seedhiyan nahi. Negative `n` bhi `n` return karega, sawal ka case nahi. Ek hi step allowed ho to yeh do-step wala jod galat ho jaata hai.
:::

2. [House Robber](https://leetcode.com/problems/house-robber/). Pichle do ghar `O(n)` time `O(1)` space. Padosi ek saath nahi. Khali array `0`.

:::answer
**Jawab:** `[1, 2, 3, 1]` ka best `4` hai. Khali array `0` hai.

`1`: best `1`. `2`: `max(1, 2) = 2`. `3`: `max(2, 1+3) = 4`. Aakhri `1`: `max(4, 2+1) = 4`. Ghar `1` aur ghar `3` saath hain, padosi `2` aur `4` nahi. Khali loop ek baar nahi chalti, `prev1` `0` rehta hai.

```java Dsa20I2.java run
public class Dsa20I2 {
    static int rob(int[] a) {
        int prev2 = 0, prev1 = 0;
        for (int x : a) {
            int cur = Math.max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
    public static void main(String[] args) {
        // take this house plus the one before last, or skip it
        System.out.println(rob(new int[]{1, 2, 3, 1}));
        System.out.println(rob(new int[]{}));
    }
}
```

**Expected output**

```output
4
0
```

**Time and space:** Ek walk `O(n)` time hai. Do pichle ghar `O(1)` space hain.

**Edges:** Khali array `0`. Ek ghar usi ki value. Saare `0` pe `0`. Negative loot is problem mein nahi, max phir bhi chhota number chhod dega. Duplicate values padosi rule nahi todte.
:::

3. [Coin Change](https://leetcode.com/problems/coin-change/). Bottom-up `O(amount * coins)`. Impossible pe `-1`. Amount `0` pe `0` coins.

:::answer
**Jawab:** amount `11` pe `3` coins hain, `5+5+1`. Amount `0` pe `0` coins. Sirf `2` se `3` ban hi nahi sakta, `-1`.

`dp[0] = 0`. `5` do baar aur `1` ek baar. `dp[11]` `3` tak girta hai. Amount `0` pe loop `x = coin` se shuru hota hai aur `0` se pehle nahi jaata, `dp[0]` `0` rehta hai. Coin `2` amount `3` ko chhoo hi nahi paata, sentinel `amount+1` reh jaata hai, print `-1`.

```java Dsa20I3.java run
import java.util.Arrays;
public class Dsa20I3 {
    static int coin(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int coin : coins) {
            for (int x = coin; x <= amount; x++) {
                dp[x] = Math.min(dp[x], dp[x - coin] + 1);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
    public static void main(String[] args) {
        // left to right is correct here because a coin may be reused
        System.out.println(coin(new int[]{1, 2, 5}, 11));
        System.out.println(coin(new int[]{1}, 0));
        System.out.println(coin(new int[]{2}, 3));
    }
}
```

**Expected output**

```output
3
0
-1
```

**Time and space:** Bottom-up `O(amount * coins)` time hai. `dp` array `O(amount)` space hai.

**Edges:** Amount `0` hamesha `0`. Khali coin list aur amount `> 0` pe `-1`. Ek coin jo amount ko divide kare, count `amount / coin`. Duplicate coin same `dp` ko dobara behtar nahi banata.
:::

4. [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/). 0/1 knapsack `O(n * sum/2)`. Odd total false.

:::answer
**Jawab:** `[1, 5, 11, 5]` true hai. `[1, 2, 3, 5]` false hai kyunki total `11` odd hai.

Pehla total `22`, aadha `11`. `11` ek taraf aur `1+5+5` doosri taraf. Doosra total `11` do barabar hisson mein nahi toot-ta. Even case 0/1 knapsack hai, target `sum/2`, right-to-left taaki item do baar na jude.

```java Dsa20I4.java run
public class Dsa20I4 {
    static boolean can(int[] a) {
        int sum = 0;
        for (int x : a) sum += x;
        if ((sum & 1) == 1) return false;
        int t = sum / 2;
        boolean[] dp = new boolean[t + 1];
        dp[0] = true;
        for (int x : a) {
            for (int c = t; c >= x; c--) dp[c] = dp[c] || dp[c - x];
        }
        return dp[t];
    }
    public static void main(String[] args) {
        // odd totals cannot split; even totals use a 0/1 knapsack
        System.out.println(can(new int[]{1, 5, 11, 5}));
        System.out.println(can(new int[]{1, 2, 3, 5}));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** `O(n * sum/2)` time hai. Boolean row `O(sum/2)` space hai.

**Edges:** Khali array total `0`, even, `dp[0]` true. Ek element odd ho to false, even `2` ho to do `1` nahi bante kyunki item ek hi hai, false. Duplicate `5, 5` target `5` pe true. Negative number sum ko odd/even ulta kar sakta hai.
:::

5. [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/). DP `O(n^2)`. Tails wala patience `O(n log n)`.

:::answer
**Jawab:** lambai `4` hai. Ek sequence `2, 3, 7, 101` hai.

`10` aur `9` lambai `1` se shuru hote hain. `2` bhi `1`. `5` `2` ke baad `2`. `3` `2` ke baad `2`. `7` `3` ya `5` ke baad `3`. `101` uske baad `4`. `18` `7` ke baad `4` nahi badalta, `101` se chhota hai. Best `4`.

```java Dsa20I5.java run
public class Dsa20I5 {
    static int lis(int[] a) {
        int n = a.length;
        int[] dp = new int[n];
        int best = 1;
        for (int i = 0; i < n; i++) {
            dp[i] = 1;
            for (int j = 0; j < i; j++) {
                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
            best = Math.max(best, dp[i]);
        }
        return best;
    }
    public static void main(String[] args) {
        // every earlier smaller value can extend by one
        System.out.println(lis(new int[]{10, 9, 2, 5, 3, 7, 101, 18}));
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Do loops `O(n^2)` time hain. `dp` array `O(n)` space hai. Patience tails `O(n log n)` time kar sakta hai.

**Edges:** Khali array is code `best = 1` se galat shuru karega, length `0` alag se rakho. Ek element `1`. Saare decreasing pe `1`. Duplicates strict `<` ki wajah se lambai nahi badhate.
:::

6. [Unique Paths](https://leetcode.com/problems/unique-paths/). Grid DP `O(m * n)`. Ek row `O(n)` space mein sikod sakte ho.

:::answer
**Jawab:** `3` rows aur `2` columns pe `3` raaste hain.

Moves sirf right ya down. Do down aur ek right. Order: down down right, down right down, right down down. Ek row ka `dp` pehle `[1, 1]` hai. Doosri row pe right cell `1+1 = 2`. Teesri row pe `2+1 = 3`.

```java Dsa20I6.java run
import java.util.Arrays;
public class Dsa20I6 {
    static int paths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) dp[c] += dp[c - 1];
        }
        return dp[n - 1];
    }
    public static void main(String[] args) {
        // one row: each cell adds the left neighbour onto the cell above
        System.out.println(paths(3, 2));
    }
}
```

**Expected output**

```output
3
```

**Time and space:** Grid `O(m * n)` time hai. Ek row `O(n)` space hai.

**Edges:** `1 by 1` pe `1` raasta, kuch move nahi. `1` row pe sirf right, `1` raasta. `m` ya `n` zero ho to grid hai hi nahi. Duplicate cells nahi hote, har cell ek baar judta hai.
:::

7. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/). Kadane `O(n)` `O(1)`. All-negative aur ek element.

:::answer
**Jawab:** best window `4, -1, 2, 1` ka sum `6` hai. All-negative `-3, -1, -2` pe jawab `-1` hai, zero nahi.

`-2` se start. `1` akela behtar hai. `-3` us `1` ko todta hai. `4` naya start hai, phir `-1`, `2`, `1` milkar `6`. `-5` current ko giraata hai, best `6` rehta hai. Aakhri `4` akela `6` ko nahi haraata. All-negative mein sabse kam bura element `-1` hai.

```java Dsa20I7.java run
public class Dsa20I7 {
    static int maxSum(int[] a) {
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        // restart when the running sum is worse than the element alone
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

**Time and space:** Ek walk `O(n)` time hai. `cur` aur `best` `O(1)` space hain.

**Edges:** Khali array `a[0]` pe girta hai. Ek element wahi best hai. Saare negative pe zero mat likhna. Duplicate max values mein pehli best rehti hai jab tak koi badi na aaye.
:::

8. [Edit Distance](https://leetcode.com/problems/edit-distance/). Do strings `O(n * m)` time aur space. Khali string doosri ki lambai hai.

:::answer
**Jawab:** `cat` se `cut` ek replace hai, cost `1`. Khali string se `ab` do inserts hain, cost `2`.

`c` same, `a` aur `u` alag, `t` same. Beech wala letter badalna hi kaafi hai. Khali pehli string ki row `0, 1, 2` hai, aakhri cell doosri string ki lambai.

```java Dsa20I8.java run
public class Dsa20I8 {
    static int edit(String a, String b) {
        int n = a.length(), m = b.length();
        int[][] dp = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++) dp[i][0] = i;
        for (int j = 0; j <= m; j++) dp[0][j] = j;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
            }
        }
        return dp[n][m];
    }
    public static void main(String[] args) {
        // replace, delete, or insert, and an empty string costs the other length
        System.out.println(edit("cat", "cut"));
        System.out.println(edit("", "ab"));
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** Do strings `O(n * m)` time aur `O(n * m)` space hain.

**Edges:** Dono khali hon to `0`. Ek khali ho to doosri ki lambai. Same strings pe `0`. Duplicate letters diagonal copy karte hain jab match ho.
:::

## Summary

- **1. Reuse a smaller answer.** Overlap ka matlab hai wahi chhota sawal kai branches mein wapas aata hai.
- **2. Stairs.** `1` phir `2` alag raasta hai, `2` phir `1` alag raasta hai.
- **3. Knapsack.** Item ki value woh faayda hai jo aap rakhna chahte ho.
- **4. Memoization and tabulation.** Upar wala stairs code pehle se bottom-up hai, do variables ke saath.
- **5. Kadane, the third classic.** Kadane wahi DP hai jisme state chhoti hai.
- capacity ki loop right se left chalti hai, taaki `dp[c - weight]` abhi is item se update na hua ho. Warna wahi item do baar jud jaata hai.
- memoization recursion ko yaad dilati hai. Tabulation chhote index se table bharti hai. Stairs dono se `5` deti hai. Knapsack memo `7` deta hai, `O(nW)`. Kadane ek walk mein `6` deta hai, space `O(1)`, aur all-negative pe sabse kam bura element.
## Practice Questions

1. `ways(1)`, `ways(2)`, `ways(3)`, aur `ways(4)` ki values kya hain? `ways(4)` ke paanch raaste likho.

:::answer
**Jawab:** `ways(1) = 1`, `ways(2) = 2`, `ways(3) = 3`, `ways(4) = 5`.

`ways(4)` ke paanch raaste: `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, aur `2+2`. `ways(3)` ke teen `1+1+1`, `1+2`, `2+1` hain. `3 + 2 = 5`. Koi raasta do baar nahi hai. `1+1+2` aur `2+1+1` alag hain.

```java Dsa20Q1.java run
public class Dsa20Q1 {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // ways(4) is ways(3) + ways(2)
        System.out.println(ways(1));
        System.out.println(ways(2));
        System.out.println(ways(3));
        System.out.println(ways(4));
    }
}
```

**Expected output**

```output
1
2
3
5
```

**Time and space:** `n = 4` tak loop `O(n)` time hai. Do variables `O(1)` space hain.

**Edges:** `n = 1` sirf `1`. `n = 2` `1+1` aur `2`. `n = 0` is function mein `0`. Negative return seedha `n` hai, seedhi ka case nahi.
:::

2. ClimbStairs mein `a` aur `b` shuru mein `1` aur `2` kyun hain?

:::answer
**Jawab:** `a = 1` aur `b = 2` isliye hain kyunki yeh `ways(1)` aur `ways(2)` hain.

Loop `i = 3` se chalti hai. Pehle chakkar se pehle do base answers haath mein hone chahiye. `a` purana chhota hai, `b` usse ek seedhi aage. `i = 3` pe `c = 1+2 = 3`, phir `a` `2` ban jaata hai aur `b` `3`.

```java Dsa20Q2.java run
public class Dsa20Q2 {
    public static void main(String[] args) {
        // a is ways(1) and b is ways(2) before i starts at 3
        int a = 1;
        int b = 2;
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** Do assigns `O(1)` time aur `O(1)` space hain.

**Edges:** `n = 1` in variables tak aata hi nahi, seedha `1` return. `n = 2` bhi loop skip. `a` ko `0` se seed karoge to `ways(3)` `2` ban jaayega, jo teen raaston se kam hai. Negative seed is recurrence ko tod dega.
:::

3. `ways(2)` loop mein enter kyun nahi karta?

:::answer
**Jawab:** `ways(2)` loop mein enter nahi karta kyunki `n <= 2` true hai aur method turant `2` return karti hai.

Loop ki shuruaat `i = 3` hai. `3 <= 2` false hai, isliye `i = 3` wala chakkar `n = 2` pe chalta hi nahi. Return value `n` khud hai, yaani `2`: do single steps, ya ek double step.

```java Dsa20Q3.java run
public class Dsa20Q3 {
    public static void main(String[] args) {
        // n <= 2 returns before i = 3
        int n = 2;
        System.out.println(3 <= n);
        System.out.println(n);
    }
}
```

**Expected output**

```output
false
2
```

**Time and space:** Base check `O(1)` time aur `O(1)` space hai.

**Edges:** `n = 1` bhi yahi return, value `1`. `n = 3` check fail karta hai aur loop ek baar chalti hai. `n = 0` bhi `<= 2` mein aa jaata hai aur `0` return karta hai. Negative bhi loop se pehle return ho jaata hai.
:::

4. Do items, weights `2` aur `3`, values `3` aur `4`, capacity `5`. Sirf pehla, sirf doosra, aur dono ki value kya hai?

:::answer
**Jawab:** sirf pehla `3` hai, sirf doosra `4` hai, dono `7` hain.

Pehla weight `2` capacity `5` mein samaata hai, value `3`. Doosra weight `3` bhi samaata hai, value `4`. Dono ka weight `2+3 = 5`, value `3+4 = 7`. Capacity ke barabar hai, isliye allowed hai. Kuch na lo to value `0`.

```java Dsa20Q4.java run
public class Dsa20Q4 {
    public static void main(String[] args) {
        // first item, second item, then both, all fit in capacity 5
        int first = 3;
        int second = 4;
        int both = 3 + 4;
        System.out.println(first);
        System.out.println(second);
        System.out.println(both);
    }
}
```

**Expected output**

```output
3
4
7
```

**Time and space:** Teen choices `O(1)` hain. Knapsack table `O(nW)` time aur is demo mein `O(W)` space hai.

**Edges:** Capacity `0` pe teeno choices mein se koi item nahi, value `0`. Capacity `4` pe dono nahi samaate, best `4`. Ek item ho to doosra aur dono gayab. Negative value max ko ulta kar sakti hai. Duplicate item 0/1 mein do baar nahi jaata.
:::

5. Pehla item ke baad `dp[4]` `6` kyun nahi hota?

:::answer
**Jawab:** pehle item ke baad `dp[4]` `3` hai, `6` nahi. `6` tab banta jab wahi item do baar jud jaaye.

Right-to-left: `c = 4` pe `dp[2]` abhi `0` hai, take `0+3 = 3`. `c = 2` baad mein `3` likhta hai, `dp[4]` use dobara nahi padhta. Left-to-right: `c = 2` pehle `dp[2] = 3`, phir `c = 4` pe `3+3 = 6`. Ek item ki value `3` hai, `6` do copies hain.

```java Dsa20Q5.java run
public class Dsa20Q5 {
    static int backward(int cap) {
        int[] dp = new int[cap + 1];
        int w = 2, v = 3;
        for (int c = cap; c >= w; c--) dp[c] = dp[c - w] + v;
        return dp[4];
    }
    static int forward(int cap) {
        int[] dp = new int[cap + 1];
        int w = 2, v = 3;
        for (int c = w; c <= cap; c++) dp[c] = dp[c - w] + v;
        return dp[4];
    }
    public static void main(String[] args) {
        // right to left reads a still-zero dp[2]; left to right reads the new 3
        System.out.println(backward(5));
        System.out.println(forward(5));
    }
}
```

**Expected output**

```output
3
6
```

**Time and space:** Ek item ki capacity loop `O(W)` time aur `O(W)` space hai.

**Edges:** Capacity `2` pe dono direction `3` deti hain, doosri copy ki jagah nahi. Capacity `1` pe item samaata hi nahi, `dp[1]` `0`. Khali item list pe saare `0`. Negative weight loop ki direction tod degi.
:::

6. Doosra item `c = 5` pe `dp[2]` ko kaise use karta hai, aur `7` kaun se do values ka jod hai?

:::answer
**Jawab:** `c = 5` pe doosra item `dp[2] + 4` padhta hai. `3` aur `4` ka jod `7` hai.

Pehle item ke baad `dp[2] = 3`, weight `2` ki value. Doosra item weight `3`, value `4`. `2 + 3 = 5`, isliye capacity `5` pe chhoti jagah `dp[2]` hai. `3 + 4 = 7`, jo purane `dp[5] = 3` se bada hai, isliye `dp[5]` `7` ban jaata hai.

```java Dsa20Q6.java run
public class Dsa20Q6 {
    public static void main(String[] args) {
        // dp[2] still holds the first item when the second item reads it
        int[] dp = {0, 0, 3, 4, 4, 7};
        int fromFirst = dp[2];
        int second = 4;
        System.out.println(fromFirst);
        System.out.println(second);
        System.out.println(fromFirst + second);
    }
}
```

**Expected output**

```output
3
4
7
```

**Time and space:** Ek cell update `O(1)` hai. Poori table `O(nW)` time aur `O(W)` space hai.

**Edges:** `dp[2]` zero ho to sirf doosra item `4` rehta hai. Capacity `4` pe `dp[1] + 4 = 4`, pehla item wahan nahi samaata. Khali pehla item ho to `7` banta hi nahi. Negative value `7` ko neeche kheench sakti hai.
:::

7. Left se right loop ek item ko do baar kaise jod deti hai? Weight `2` value `3` wala chhota example apne shabdon mein bolo.

:::answer
**Jawab:** left-to-right loop weight `2` value `3` ko do baar jod deti hai. `dp[2]` `3` banta hai, phir `dp[4]` `6`.

`c = 2` pe take `dp[0] + 3 = 3`. `c = 4` usi round mein naye `dp[2]` ko padhta hai, `3 + 3 = 6`. `6` ka matlab wahi item do copies. 0/1 mein yeh galat hai. Right-to-left pe `c = 4` pehle aata, us waqt `dp[2]` abhi `0` hota, take sirf `3`.

```java Dsa20Q7.java run
public class Dsa20Q7 {
    public static void main(String[] args) {
        // left to right sees the value this same item just wrote
        int[] dp = new int[5];
        int w = 2, v = 3;
        dp[2] = dp[0] + v;
        dp[4] = dp[2] + v;
        System.out.println(dp[2]);
        System.out.println(dp[4]);
    }
}
```

**Expected output**

```output
3
6
```

**Time and space:** Do cells `O(1)` hain. Capacity loop `O(W)` time aur `O(W)` space hai.

**Edges:** Capacity `2` pe doosri copy ki jagah nahi, `dp[2]` `3` rehta hai. Capacity `0` pe loop chalti hi nahi. Ek hi item aur backward loop `6` nahi banne deti. Duplicate alag item ho to forward loop use bhi extra baar jod sakti hai.
:::

## Assignment

Paper pe `ways(5)` nikaalo, wahi do variables se. `a` aur `b` ki shuruaat `1` aur `2` rakho. `i = 3`, `i = 4`, aur `i = 5` ke liye `c`, phir naya `a`, phir naya `b` likho. Aakhri `b` ko `ways(5)` kaho. Phir ek sentence mein likho ki `ways(5)` pichle do answers ka jod kyun hai.

Uske baad knapsack ki table dobara banao, capacity `5`, wahi do items. Har item ke liye `c` ki values us order mein likho jis order mein loop chalti hai: badi capacity se chhoti capacity. Har `c` pe `take` ka hisaab likho aur batao `dp[c]` badla ya nahi. Aakhri line mein `dp[5]` hona chahiye `7`. Alag se chaar sentences likho: agar capacity ki loop `2` se `5` ki taraf badhe, pehle item pe `dp[4]` `6` kyun ban sakta hai, aur right se left chalne pe wahi slot `3` kyun rehta hai. Nayi Java file mat jodo. Table aur woh chaar sentences assignment hain.

## Q&A

:::qa
Dynamic programming mein overlap aur store ka matlab kya hai?
---
Overlap ka matlab hai wahi chhota sawal kai jagah wapas aata hai. Stairs mein `ways(2)` ko `ways(4)` bhi maangta hai aur `ways(3)` bhi. Agar har baar recursion se gino, to wahi jod dohrata hai. Chhote `n` pe jawab sahi rehta hai aur kaam phir bhi badh jaata hai.

Store karna us dohrane ko rokta hai. Ek baar `ways(2)` ki value `2` rakh lo, agli baar padh lo. Knapsack mein store `dp[c]` hai, capacity ka best value. Stairs mein store do variables hain, kyunki sirf do pichle answers chahiye. Interview mein bolo: chhota jawab repeat ho raha hai, use likh lo, phir bada jawab us likhe hue se banao.
:::

:::qa
Climbing stairs mein aakhri kadam do groups kyun banata hai?
---
Aakhri kadam ya to ek seedhi ka hota hai ya do seedhi ka. Ek seedhi wale saare raste `n - 1` tak ke raston ke baad aate hain. Do seedhi wale saare raste `n - 2` tak ke raston ke baad aate hain. Aakhri kadam alag hai, isliye yeh do groups ek dusre mein nahi ghus te.

Unki ginti judti hai. `ways(4) = ways(3) + ways(2) = 3 + 2 = 5`. Paanch list mein `2+2` bhi hai aur `1+1+1+1` bhi. Code yeh list nahi likhta. Woh sirf ginti rakhta hai. List se match kar lena taaki `5` yaad na lage, samajh aaye.
:::

:::qa
Do variables wala loop array se kam memory kyun leta hai?
---
`ways(i)` ko sirf `ways(i - 1)` aur `ways(i - 2)` chahiye. `ways(i - 3)` seedha nahi chahiye, woh pehle hi `ways(i - 1)` ke andar jud chuka hai. Do dabbe kaafi hain. `a` purana hai, `b` naya hai, `c` unka jod hai, phir dabbe ek kadam sarakte hain.

Array bhi sahi hota, `dp[i] = dp[i - 1] + dp[i - 2]`. Is chhote sawal mein array ki zyada jagah ka faayda nahi. Do variables se `n = 4` ka trace teen lines mein likh jaata hai. Return `b` isliye hai kyunki aakhri jod `b` mein copy hota hai aur `c` loop ke andar khatam ho jaata hai.
:::

:::qa
0/1 knapsack mein item do baar kyun nahi liya jaata?
---
0/1 ka matlab hai chhodo, ya ek poora item lo. Tukda nahi, aur duplicate nahi. Is demo mein weight `2` wala item ek hi baar hai. Capacity `4` ho tab bhi uski value `3` hai, `6` nahi. `6` tab banta hai jab wahi weight do baar jod diya jaye.

Code yeh rule tab tak nibhata hai jab tak capacity ki loop right se left chale. `dp[c]` naya value `dp[c - weight]` se banata hai. Chhoti index is round mein abhi purani hai. Wahan is item ka value pehle se nahi pada. Isliye jod mein item ek baar aata hai. Left se right chalne pe chhoti index issi round ki nayi ho sakti hai, aur item do baar jud jaata hai.
:::

:::qa
Is knapsack mein dp[5] saat kyun hai, dp[4] char kyun hai?
---
Capacity `5` pe dono items aate hain. Weight `2 + 3 = 5`. Value `3 + 4 = 7`. Doosre item ki loop jab `c = 5` dekhti hai, `dp[2]` pehle item ka `3` hai. `3 + 4 = 7`, jo sirf pehle item ke `3` se bada hai. `dp[5]` ban ke `7`.

Capacity `4` pe dono ka weight `5` nahi samaata. `dp[1]` zero hai, kyunki pehla item capacity `1` mein nahi aata. `0 + 4 = 4`. Yeh sirf doosra item hai, aur yeh pehle item ke akele `3` se bada hai. `dp[4]` ban ke `4`. Saat yahan possible hi nahi. Print sirf `dp[5]` hai, isliye screen pe `7` dikhta hai.
:::

:::qa
Capacity loop ko right se left kyun chalana zaroori hai?
---
Loop is item ka naya value `dp[c]` mein likhti hai, aur padhti `dp[c - weight]` ko hai. Right se left mein badi index pehle update hoti hai. Chhoti index baad mein aati hai. Jab badi index padhti hai, chhoti index abhi pichle items tak ka number hai. Is item ka asar usme nahi hai.

Left se right mein chhoti index pehle update ho jaati hai. Badi index us naye number ko padh leti hai aur usi item ko phir jod deti hai. Weight `2` value `3` ko capacity `4` pe aise `6` bana diya ja sakta hai. `6` do copies hain. Demo ki asli loop right se left hai, isliye pehle item ke baad `dp[2]` se `dp[5]` tak `3` hai, `6` nahi, aur dono items ke baad `dp[5]` `7` hai.
:::
