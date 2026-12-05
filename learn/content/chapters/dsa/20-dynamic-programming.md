---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Climbing stairs with two previous answers, and a tiny 0/1 knapsack.
tags: [dp, knapsack, stairs]
---

## Introduction

Dynamic programming ka seedha matlab yeh hai: bada jawab chhote jawabon se banta hai, aur wahi chhota jawab baar baar maanga jaata hai. Aap use ek baar nikal kar rakh lete ho. Agli baar tree ko phir se nahi chalate. Rakhne ki jagah ek variable bhi ho sakti hai, ek array bhi.

Abhishek, aap recursion dekh chuke ho. Wahan method chhote input pe khud ko call karti thi. Stairs ke sawal mein bhi chhota input hai: `n` seedhiyon tak pahunchne ke tareeke, `n - 1` aur `n - 2` ke tareekon ka jod hain. Farq yeh hai ki is chapter ka code woh tree banata nahi. Woh do numbers ko aage sarkata hai. Doosra program ek chhota knapsack hai. Har capacity ka best value ek `int` array mein pada rehta hai.

Is chapter ke do numbers yaad rakhne layak hain. `ways(4)` ki value `5` hai. `ways(2)` ki value `2` hai. Knapsack mein do items hain. Pehle ka weight `2` aur value `3` hai. Doosre ka weight `3` aur value `4` hai. Capacity `5` hai. Best value `7` hai, kyunki dono items ek saath samaate hain. Output neeche hai. Pehle haath se jod kar dekho, phir print se milao.

Naam dynamic programming lamba hai. Kaam lamba nahi hai. Chhota jawab likho, use dobara use karo, aur loop ko us direction mein chalao jo purane jawab ko bigade nahi. Knapsack mein woh direction right se left hai. Us direction ka reason section 3 mein numbers ke saath hai.

## 1. Reuse a smaller answer

:::company
name: Google
hi: Ek system jaise Google ka search chhota jawab ek baar nikal kar rakh sakta hai, taaki wahi hisaab dobara na chale. Yeh Google ka private code nahi hai.
en: A system like Google's could store a smaller answer and reuse it instead of computing it again. This is an analogy, not Google's source code.
:::

:::steps
title: Reuse the answer
subtitle: Jaise Google chhota jawab dobara use kare
nodes: Ask | Store | Read
captions: overlap | save | reuse
pill: ok | ready
step: 1. Same sawal | Chhota jawab kai branches mein wapas aata hai
step: 2. Padh lo | Ek baar likha hua number agli baar compute nahi hota
:::

### 1.1 Overlap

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
name: Google
hi: Ek system jaise Google ka chhota planner seedhiyon ke do pichle jawab jod kar agla count nikaal sakta hai. Yeh Google ka private code nahi hai.
en: A system like Google's could add the two previous stair counts to get the next one. This is an analogy, not Google's source code.
:::

:::steps
title: Stair counts
subtitle: Jaise Google do pichle seedhi-count jode
nodes: One | Two | Next
captions: earlier | previous | sum
pill: ok | ready
step: 1. Do purane | ways(1) ki value 1 hai aur ways(2) ki value 2 hai
step: 2. Jod | ways(4) un do pichle counts ka sum hai, value 5
:::

### 2.1 One step or two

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
        // verified sample for this note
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
name: Flipkart
hi: Ek system jaise Flipkart ka cart budget ke andar items ka best value rakh sakta hai. Item poora lo ya chhodo. Yeh Flipkart ka private cart nahi hai.
en: A system like Flipkart's could fill a cart up to a budget and keep the best value. Take a whole item or leave it. This is an analogy, not Flipkart's source code.
:::

:::steps
title: Cart and budget
subtitle: Jaise Flipkart cart budget tak bhare
nodes: Item | Budget | Value
captions: once | capacity | best
pill: ok | ready
step: 1. Dono items | Weight 2 aur 3 capacity 5 mein samaate hain
step: 2. Best value | Values 3 aur 4 milkar dp ke last slot ko 7 banate hain
:::

### 3.1 Weight and value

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
        // verified sample for this note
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

## Practice Questions

1. `ways(1)`, `ways(2)`, `ways(3)`, aur `ways(4)` ki values kya hain? `ways(4)` ke paanch raaste likho.
2. ClimbStairs mein `a` aur `b` shuru mein `1` aur `2` kyun hain?
3. `ways(2)` loop mein enter kyun nahi karta?
4. Do items, weights `2` aur `3`, values `3` aur `4`, capacity `5`. Sirf pehla, sirf doosra, aur dono ki value kya hai?
5. Pehla item ke baad `dp[4]` `6` kyun nahi hota?
6. Doosra item `c = 5` pe `dp[2]` ko kaise use karta hai, aur `7` kaun se do values ka jod hai?
7. Left se right loop ek item ko do baar kaise jod deti hai? Weight `2` value `3` wala chhota example apne shabdon mein bolo.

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
