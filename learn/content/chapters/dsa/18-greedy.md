---
title: Greedy
slug: greedy
section: dsa
description: Activity selection by earliest finish, and coin change with 10, 5, and 1.
tags: [greedy, activity, coins]
---

## Introduction

Abhishek, pichhle chapters mein aap graph ghum rahe the. Greedy ghumna nahi hai. Greedy ek local rule hai. Abhi jo choice rule ke hisaab se sabse achhi lage, use le lo, aur peeche mud kar use mat badlo. Rule tabhi kaam ka hai jab yeh local choice baad ka best answer kharab na kare. Har problem ka rule alag hota hai. "Hamesha sabse bada lo" greedy ka poora matlab nahi hai.

Is chapter mein do problems hain. Pehli activities hain, pehle se end time pe sorted: `(1,3)`, `(2,4)`, `(3,5)`, `(5,7)`. Rule yeh hai ki jo sabse pehle khatam ho use lo, phir agli woh lo jo uske end ke baad shuru ho. Teen activities fit hoti hain. Doosri problem coins `10`, `5`, aur `1` se amount `16` banati hai. Sabse bada coin pehle. Teen coins lagte hain, `10 + 5 + 1`, aur leftover `0` hai.

Is chapter mein teen sawal hain. Local choice abhi kyun lete hain, aur rule safe hone ka matlab kya hai? Activities ko end time se sort karke next start kaise chunte hain? Coins mein sabse bada pehle kyun chalega, aur `10, 5, 1` pe yeh rule safe kyun hai?

Do poori files hain. `ActivityPick` ek number print karti hai, count `3`. `CoinGreedy` do numbers print karti hai, coins `3` aur leftover `0`. Dono files sort nahi karti. Data us order mein aata hai jis order ki rule ko zaroorat hai. Pehle kagaz pe choice likho, phir output milao.

## 1. A local rule

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: woh activity chun hai jo sabse pehle khatam ho, aur us choice ko wapas na khole.
en: Google Maps picks the activity that ends first and keep that choice. In public, a person searches a place and the map draws a route.
:::

:::steps
title: One choice, then move on
subtitle: Jaise Google Maps sabse pehle khatam hone wali activity le
nodes: Choices | Rule | Keep
captions: what is left | ends first | do not undo
pill: ok | greedy
step: 1. Pick now | Jo rule abhi sabse achhi choice de, use lo | focus: 0
step: 2. Do not undo | Agla faisla bachi hui jagah pe hota hai | focus: 1
step: 3. Keep | "One choice, then move on" mein Keep aakhri stop hai, Rule ke baad. Neeche likha "do not undo" batata hai ki is stop pe kya dekhna hai: Keep ka matlab yahan do not undo hai. | focus: 2
:::

### 1.1 One choice now

:::steps
title: One choice now
subtitle: Jaise One choice now ko chhote example se trace karo
nodes: One | choice | now
captions: shuru | check | result
pill: ok | trace
step: 1. One | Greedy mein aap poore future ko ek saath try nahi karte. | focus: 0
step: 2. choice | Aap ek rule likhte ho jo abhi ki choice de. | focus: 1
step: 3. now | Activities mein rule yeh hai: jo meeting sabse pehle khatam hoti hai, use room do. | focus: 2
:::

Greedy mein aap poore future ko ek saath try nahi karte. Aap ek rule likhte ho jo abhi ki choice de. Activities mein rule yeh hai: jo meeting sabse pehle khatam hoti hai, use room do. Coins mein rule yeh hai: jo sabse bada coin amount mein fit ho jaye, utne lo. Choice ho jaane ke baad use undo nahi karte. Agla faisla us choice ke baad ki bachi hui jagah pe hota hai.

Yeh BFS se alag hai. BFS queue mein kai nodes ek saath rakhti thi. Greedy ek choice rakh kar aage badhti hai. Yeh Dijkstra se bhi alag hai. Dijkstra purana distance improve kar sakta tha, relax se. Greedy apni purani choice ko "shayad woh galat thi" keh kar nahi kholti. Isliye rule ko pehle se safe hona padta hai. Galat rule tez to hogi, jawab kamzor hoga.

Socho ek meeting room aur ek cashier. Room wale ko har minute poora calendar nahi ghumna. Use yeh pata hona chahiye ki abhi jo meetings bachi hain, unmein se kaun si room ko sabse jaldi khali karegi. Cashier ko yeh pata hona chahiye ki sabse bade note se kitna cover hota hai. Dono rules chhoti hain. Dono is chapter ke data pe sahi count deti hain. Dono har naye data pe apne aap sahi nahi ho jaati.

### 1.2 The rule must be safe

Safe ka matlab hai: local choice ke baad bhi best count bachta hai. Activities pe "jo sabse pehle shuru ho" unsafe hai. Teen meetings socho, is file se alag: `(1,10)`, `(2,4)`, `(4,6)`. Sabse pehle shuru hone wali `(1,10)` hai. Use le lo to `(2,4)` aur `(4,6)` dono uske andar takraati hain. Count `1` reh jaata hai. End time se chuno to pehle `(2,4)` milti hai, phir `(4,6)`, kyunki woh `4` pe shuru hoti hai. Count `2` hai. Pehli wali lambi meeting room ko khaa gayi. Jaldi khatam hone wali meeting baaki din ko khula chhodti hai.

Coins pe bhi har set safe nahi hota. Coins `4`, `3`, `1` aur amount `6` lo. Sabse bada pehle: ek `4`, bacha `2`, phir do `1`. Teen coins. Do `3` milkar `6` ko do coins mein bana dete hain. Largest-first yahan extra coin lagaata hai. Isliye `CoinGreedy` ka rule `10, 5, 1` ke liye likha hai. Use `4, 3, 1` pe copy mat kar dena.

> Yaad rakho: greedy ek local rule hai jo choice wapas nahi kholti. Rule tabhi rakho jab woh best jawab ko kharab na kare. Jaldi shuru hone wali meeting aur har coin set, yeh dono unsafe misaal hain. Is chapter ke do rules apne data pe safe hain.

Safe ko mehsoos karne ka chhota tareeka yeh hai. Activities mein agar aap koi aur pehli meeting choose karo jo baad mein khatam hoti hai, to room baad mein khali hoga. Baaki meetings ke liye time kam bachega, zyada nahi. Coins `10, 5, 1` mein ek `10` ki jagah do `5` use karoge to count badhega. Ek `5` ki jagah paanch `1` use karoge to count badhega. Is set pe bada coin lena count ko ghatata hai.

## 2. Activities

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: activities ko end time se dekh kar agli woh le jo pehli chuni hui ke end ke baad shuru ho.
en: Zomato orders activities by end time and takes the next one that starts after the chosen activity ends. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Pick the early finish
subtitle: Jaise Zomato jaldi khatam hone wali activity pehle le
nodes: End time | Next start | Count
captions: sort order | start >= end | taken
pill: ok | activities
step: 1. Earliest finish | Pehli activity woh hai jo sabse pehle khatam ho | focus: 0
step: 2. Next start | Start end ke barabar ya baad ho to use lo | focus: 1
step: 3. Count | "Pick the early finish" mein Count aakhri stop hai, Next start ke baad. Neeche likha "taken" batata hai ki is stop pe kya dekhna hai: Count ka matlab yahan taken hai. | focus: 2
:::

### 2.1 Sort by end time

:::steps
title: Sort by end time
subtitle: Jaise Sort by end time ko chhote example se trace karo
nodes: a[i][0] | a[i][1] | {1, 3} | {2, 4}
captions: shuru | check | result | edge
pill: ok | trace
step: 1. a[i][0] | Activity ek pair hai: start aur end. | focus: 0
step: 2. a[i][1] | File ka array yeh hai: {1, 3}, {2, 4}, {3, 5}, {5, 7}. | focus: 1
step: 3. {1, 3} | Yeh pehle se badhte hue hain. | focus: 2
step: 4. {2, 4} | Agar aap pairs ko bigad kar daaloge, loop galat pehli meeting utha lega, kyunki woh index ko hi sabse pehle khatam hone wali maanti hai. | focus: 3
:::

Activity ek pair hai: start aur end. `a[i][0]` start hai. `a[i][1]` end hai. File ka array yeh hai: `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}`. End times `3`, `4`, `5`, `7` hain. Yeh pehle se badhte hue hain. `ActivityPick` `sort` call nahi karti. Agar aap pairs ko bigad kar daaloge, loop galat pehli meeting utha lega, kyunki woh index `0` ko hi sabse pehle khatam hone wali maanti hai.

Rule do hisse ki hai. Pehla hissa: end time se sort. Doosra hissa: us order mein chalte hue woh meetings lo jo pichhli chuni hui meeting ke end ke baad shuru hoti hain. Yeh file sirf doosra hissa karti hai. Sort aapke kagaz pe ho chuka hai, sample ke through. Assignment mein data unsorted hoga. Wahan pehle sort karna hoga, phir yahi loop sochna hoga.

`count` shuru mein `1` hai, `0` nahi. Pehli meeting seedha chun li gayi hai, loop se pehle. `end` uski finish hai, `a[0][1]`, matlab `3`. Loop index `1` se chalta hai, baaki meetings pe. Khaali array pe `a[0]` gir jayega. Is file mein char pairs hain. Khaali list is `main` ka case nahi hai.

Pehli meeting `(1,3)` isliye chunti hai kyunki sort ke baad woh sabse jaldi khatam hoti hai. `(2,4)` baad mein khatam hoti hai. Use pehle uthaoge to room `4` tak khali nahi hoga, aur `(3,5)` takraayegi. Jaldi khatam hone wali pehli choice baaki do ko jagah deti hai.

### 2.2 Next start

Loop har agli meeting ka start `end` se compare karta hai. `a[i][0] >= end` ho to meeting lo, `count` badhao, aur `end` ko is nayi meeting ke end se badal do. `>=` ka matlab hai end wale minute pe agli meeting shuru ho sakti hai. Room `3` pe khali hota hai to agla group `3` pe aa sakta hai. Strict `>` hota to `(3,5)` reject ho jaati, kyunki start `3` end `3` ke barabar hai. File `>=` use karti hai. Back to back allowed hai.

Trace yeh hai. `count = 1`, `end = 3`, pehli meeting `(1,3)` chun chuki hai.

`(2,4)` ka start `2` hai. `2 >= 3` nahi. Yeh pehli meeting ke andar shuru ho jaati hai. Chhod do. `end` `3` hi rehta hai.

`(3,5)` ka start `3` hai. `3 >= 3` hai. Lo. `count` `2`. `end` ab `5`.

`(5,7)` ka start `5` hai. `5 >= 5` hai. Lo. `count` `3`. `end` ab `7`.

Chuni hui teen: `(1,3)`, `(3,5)`, `(5,7)`. Chhodi hui ek: `(2,4)`. Teen ek dusre se takraati nahi. `(1,3)` aur `(3,5)` `3` pe milte hain, code use allowed maanta hai. `(3,5)` aur `(5,7)` `5` pe milte hain. `(2,4)` ko beech mein ghusane ki jagah nahi, kyunki `2` se `3` tak pehli meeting abhi chal rahi hoti.

```java ActivityPick.java run
public class ActivityPick {
    public static void main(String[] args) {
        // lesson sample
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        int count = 1;
        int end = a[0][1];
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] >= end) {
                count++;
                end = a[i][1];
            }
        }
        System.out.println(count);
    }
}
```

**Expected output**

```output
3
```

Ek hi line count hai. Naam print nahi hote. Kaun si teen chuni, woh aap trace se jaante ho. Agar output `4` aaye, to overlap check hatt gaya hai. Agar `2` aaye, to `>=` ki jagah `>` ho gaya hai. `(3,5)` ka start `3` barabar hone ki wajah se reject ho jaata hai, `end` `3` pe rehta hai, aur `(5,7)` phir bhi chun li jaati hai kyunki `5` us `3` se bada hai. Count `3` se `2` ho jaata hai. `javac ActivityPick.java` phir `java ActivityPick`.

## 3. Coins

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: amount banate waqt sabse bada coin pehle leta hai, jab yeh chapter wala set 10, 5, aur 1 ho.
en: Swiggy makes an amount by taking the largest coin first when the set is 10, 5, and 1, as in this chapter. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Largest coin that fits
subtitle: Jaise Swiggy bada coin pehle use kare
nodes: Amount | Largest | Leftover
captions: what remains | divide | next coin
pill: ok | coins
step: 1. How many fit | Amount ko coin se divide karo | focus: 0
step: 2. Remainder | Bacha hua amount agle coin pe jaata hai | focus: 1
step: 3. Leftover | "Largest coin that fits" mein Leftover aakhri stop hai, Largest ke baad. Neeche likha "next coin" batata hai ki is stop pe kya dekhna hai: Leftover ka matlab yahan next coin hai. | focus: 2
:::

### 3.1 Largest coin first

:::steps
title: Largest coin first
subtitle: Jaise Largest coin first ko chhote example se trace karo
nodes: CoinGreedy | 16 | 10 | 5
captions: shuru | check | result | edge
pill: ok | trace
step: 1. CoinGreedy | CoinGreedy amount 16 ko coins 10, 5, 1 se banata hai. | focus: 0
step: 2. 16 | Array ka order hi rule hai: bada pehle. | focus: 1
step: 3. 10 | ko pehle likh doge to loop pehle se poora amount bhar dega, solah coins, aur kabhi kaam nahi aayega. | focus: 2
step: 4. 5 | Order bada-se-chhota isliye likha hai. | focus: 3
:::

`CoinGreedy` amount `16` ko coins `10`, `5`, `1` se banata hai. Array ka order hi rule hai: bada pehle. Loop sort nahi karta. `1` ko pehle likh doge to loop pehle `1` se poora amount bhar dega, solah coins, aur `10` kabhi kaam nahi aayega. Order bada-se-chhota isliye likha hai.

Har coin pe do integer lines hain. `amount / coin` batata hai kitne aise coins fit hote hain. Integer division fraction kaat deti hai. `16 / 10` ka matlab `1` hai, `1.6` nahi. `used` mein wahi count judta hai. `amount %= coin` leftover hai. `16 % 10` ka matlab `6` hai. Agla coin is `6` pe chalta hai, purane `16` pe nahi.

Trace: `used = 0`, `amount = 16`.

Coin `10`: `16 / 10 = 1`, `used = 1`, leftover `6`.

Coin `5`: `6 / 5 = 1`, `used = 2`, leftover `1`.

Coin `1`: `1 / 1 = 1`, `used = 3`, leftover `0`.

Print `used` hai `3`. Print bacha hua `amount` hai `0`. Teen coins `10 + 5 + 1` hain. Do coins se `16` nahi banta: `10 + 5 = 15`, `10 + 10 = 20`. Teen se kam combination is set mein hai hi nahi.

Beech ka coin zero baar bhi lag sakta hai. Amount `23` socho, yahi coins. Do `10` se `20`, leftover `3`. `3 / 5 = 0`, `used` nahi badalta, leftover `3` rehta hai. Phir teen `1`. Total paanch coins, leftover `0`. `5` ka note is amount mein fit nahi hua. Loop use skip karne ke liye alag `if` nahi maangta. Division ka `0` hi skip hai.

### 3.2 This coin set is safe

:::steps
title: This coin set is safe
subtitle: Jaise This coin set is safe ko chhote example se trace karo
nodes: 10 | 5 | 1 | 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 10 | 10, 5, aur 1 pe largest-first best count deta hai. | focus: 0
step: 2. 5 | ek ka multiple hai, do guna. | focus: 1
step: 3. 1 | Bada coin tod kar chhote coins se banoge to coin count badhega, ghatenga nahi. | focus: 2
step: 4. 0 | Isliye jo bada coin abhi fit ho raha hai, use chhod kar chhote se shuru karna behtar nahi hota. | focus: 3
:::

`10`, `5`, aur `1` pe largest-first best count deta hai. `10` ek `5` ka multiple hai, do guna. `5` paanch `1` ka multiple hai. Bada coin tod kar chhote coins se banoge to coin count badhega, ghatenga nahi. Isliye jo bada coin abhi fit ho raha hai, use chhod kar chhote se shuru karna behtar nahi hota. `1` ant mein hai, isliye koi positive leftover atakta nahi. Doosri line `0` is set pe har non-negative amount ke baad `0` hi aayegi, jab tak amount shuru mein `0` ya usse bada ho aur coins mein `1` ho.

`4`, `3`, `1` pe yeh multiple wala chain nahi hai. `4` do `3` se nahi banta. Amount `6` pe ek `4` le lo to `2` bachta hai, jise `3` cover nahi karta, aur do `1` lagte hain. Do `3` behtar the. Greedy wahan phans jaati hai kyunki pehli choice wapas nahi khulti. Is file ka array woh set hai hi nahi.

Leftover ki line isliye print hoti hai taaki aap dekh sako rule amount ko khatam kar paya. `0` ka matlab kuch bacha nahi. Agar coin list mein `1` na ho aur amount `16` ho, coins sirf `10` aur `5`, to `used` `2` hoga aur leftover `1` hoga. Program crash nahi karega. Woh adhoora amount dikha dega. Is file mein `1` hai, isliye doosri line `0` hai.

```java CoinGreedy.java run
public class CoinGreedy {
    public static void main(String[] args) {
        // lesson sample
        int[] coins = {10, 5, 1};
        int amount = 16;
        int used = 0;
        for (int coin : coins) {
            used += amount / coin;
            amount %= coin;
        }
        System.out.println(used);
        System.out.println(amount);
    }
}
```

**Expected output**

```output
3
0
```

Pehli line kitne coins lage. Doosri line kitna amount bach gaya. `10 + 5 + 1` ko alag se print nahi kiya gaya. Aap division se jaante ho: ek `10`, ek `5`, ek `1`. `javac CoinGreedy.java` phir `java CoinGreedy`. Activities wali file ka `3` count of meetings hai. Is file ka `3` count of coins hai. Same number, alag sawal. Doosri line sirf coins wali file mein hai.

Dono programs ko ek saath yaad rakho. Activities mein chhoti finish pehli choice hai. Coins mein bada coin pehli choice hai. Dono greedy hain kyunki dono ek local rule se aage badhti hain aur peeche nahi mudti. Rule ka direction same nahi hai. Problem batati hai direction.

## Complexity

Activities `(1,3)`, `(2,4)`, `(3,5)`, `(5,7)` pe rule hai: sabse pehle khatam hone wali lo, phir agli jo uske end ke baad shuru ho. Data pehle se end time pe sorted hai, isliye ek walk `O(n)` hai aur teen activities fit hoti hain. Sort alag se `O(n log n)` hota agar input sorted na ho. Space `O(1)` extra, sirf last end aur count. Galat rule, jaise sabse lambi activity pehle, count ghata sakta hai. Greedy tab hi sahi hai jab local choice baad ka best na tode.

Coins `10, 5, 1` se amount `16`: ek `10`, ek `5`, ek `1`, teen coins, leftover `0`. Denominations sorted hon to har coin ek baar amount se divide hota hai. Time denominations ke count jitna, yahan `O(1)` kyunki teen fixed coins hain. Amount bada ho to `1` wale coins ki ginti amount jitni ho sakti hai, loop `O(amount)` na likho, division `O(1)` per coin likho. Yeh set canonical hai, isliye greedy optimal hai. Coins `1, 3, 4` pe amount `6` greedy `4+1+1` teen deta hai, jabki `3+3` do hai. Wahan greedy toot-ta hai. DP chahiye.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Activity walk, already sorted | `O(n)` | `O(1)` | End time ka order diya hai. Teen activities is sample mein. |
| Activity sort plus walk | `O(n log n)` | `O(1) extra` | Sort bill alag hai. Walk uske baad `O(n)` hai. |
| Coins 10, 5, 1 | `O(1) here` | `O(1)` | Teen fixed coins, division. Amount `16` teen coins. |
| Greedy coins, non-canonical | `wrong answer` | `O(1)` | `1, 3, 4` amount `6` pe greedy optimal nahi. DP use karo. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Jump Game](https://leetcode.com/problems/jump-game/). Ek max reach `O(n)`. Aakhri index reach ho ya na ho. `0` jump beech mein phansa sakta hai.

:::answer
**Jawab:** `2, 3, 1, 1, 4` end tak pahunchta hai. `3, 2, 1, 0, 4` beech ke `0` pe atak jaata hai.

Pehle array mein reach `0` se `2`, phir index `1` se `1+3 = 4` ho jaata hai. Last index `4` us reach ke andar hai. Doosre array mein index `3` tak reach `3` hai, wahan jump `0` hai, index `4` reach se bahar padta hai.

```java Dsa18I1.java run
public class Dsa18I1 {
    static boolean can(int[] a) {
        int reach = 0;
        for (int i = 0; i < a.length; i++) {
            if (i > reach) return false;
            reach = Math.max(reach, i + a[i]);
        }
        return true;
    }
    public static void main(String[] args) {
        // one running max reach, stop if the index is past it
        System.out.println(can(new int[]{2, 3, 1, 1, 4}));
        System.out.println(can(new int[]{3, 2, 1, 0, 4}));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Ek walk `O(n)` time hai aur reach ek number hai, space `O(1)`.

**Edges:** Ek element `0` pe answer true hai, woh khud end hai. Khali array is problem ka input nahi. Beech mein `0` aur reach usse aage na ho to false. Negative jump is statement mein nahi aata.
:::

2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/). BFS layers jaise `O(n)` jumps. Current end aur farthest.

:::answer
**Jawab:** `2, 3, 1, 1, 4` pe `2` jumps lagte hain.

Index `0` pe far `2` hai aur end bhi `0` tha, isliye pehli jump ke baad end `2` ho jaata hai. Index `1` far ko `4` kar deta hai. Index `2` end se milta hai, doosri jump, naya end `4`. Last index tak do layers hain.

```java Dsa18I2.java run
public class Dsa18I2 {
    static int jumps(int[] a) {
        int jump = 0, end = 0, far = 0;
        for (int i = 0; i < a.length - 1; i++) {
            far = Math.max(far, i + a[i]);
            if (i == end) {
                jump++;
                end = far;
            }
        }
        return jump;
    }
    public static void main(String[] args) {
        // each time i hits the current end, one layer is spent
        System.out.println(jumps(new int[]{2, 3, 1, 1, 4}));
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Ek walk `O(n)` time hai. End aur farthest do numbers hain, space `O(1)`.

**Edges:** Ek element pe loop nahi chalti, jumps `0`. Do elements `1, 0` shape mein ek jump. `0` beech mein ho aur end usse aage na badhe to far atak sakta hai. Negative jump is problem mein nahi.
:::

3. [Gas Station](https://leetcode.com/problems/gas-station/). Ek walk `O(n)`. Total gas kam ho to `-1`. Start wahan se jahan tank zero se neeche gira.

:::answer
**Jawab:** start index `3` hai. Total gas kam ho to `-1`.

`1-3`, `2-4`, `3-5` teeno tank ko zero se neeche girate hain, isliye start `1`, phir `2`, phir `3` ho jaata hai. `4-1 = 3` tank ko `3` karta hai. `5-2 = 3` tank ko `6` karta hai. Total `0` hai, start `3` rehta hai. `gas 2` aur `cost 3` pe total `-1` hai, jawab `-1`.

```java Dsa18I3.java run
public class Dsa18I3 {
    static int start(int[] gas, int[] cost) {
        int tank = 0, total = 0, start = 0;
        for (int i = 0; i < gas.length; i++) {
            int gain = gas[i] - cost[i];
            tank += gain;
            total += gain;
            if (tank < 0) {
                start = i + 1;
                tank = 0;
            }
        }
        return total < 0 ? -1 : start;
    }
    public static void main(String[] args) {
        // restart wherever the running tank drops below zero
        System.out.println(start(new int[]{1, 2, 3, 4, 5}, new int[]{3, 4, 5, 1, 2}));
        System.out.println(start(new int[]{2}, new int[]{3}));
    }
}
```

**Expected output**

```output
3
-1
```

**Time and space:** Ek walk `O(n)` time hai aur tank, total, start teen numbers hain, space `O(1)`.

**Edges:** Khali arrays pe loop nahi chalti, total `0`, start `0`, lekin station hai hi nahi. Ek station jahan gas cost ke barabar ho, start `0`. Total negative ho to `-1`. Duplicate station values allowed hain, rule wahi rehta hai.
:::

4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/). End se sort `O(n log n)`, phir activity jaisa walk. Hatane ki ginti.

:::answer
**Jawab:** ek interval hatana padta hai. Woh `[1, 3]` hai.

End se sort: `[1,2]`, `[2,3]`, `[1,3]`, `[3,4]`. Pehla end `2`. `[2,3]` ka start `2` barabar hai, rakho, end `3`. `[1,3]` ka start `1` us `3` se pehle hai, hatao. `[3,4]` ka start `3` barabar hai, rakho. Hatane ki ginti `1`.

```java Dsa18I4.java run
import java.util.Arrays;
public class Dsa18I4 {
    public static void main(String[] args) {
        // sort by end, then drop a start that lands before that end
        int[][] a = {{1, 2}, {2, 3}, {3, 4}, {1, 3}};
        Arrays.sort(a, (x, y) -> Integer.compare(x[1], y[1]));
        int end = a[0][1];
        int remove = 0;
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] < end) remove++;
            else end = a[i][1];
        }
        System.out.println(remove);
    }
}
```

**Expected output**

```output
1
```

**Time and space:** Sort `O(n log n)` time hai. Walk `O(n)` hai. Extra space `O(1)` hai, sort ka space alag.

**Edges:** Khali list pe hatane ko `0` rakho, `a[0]` mat padhna. Ek interval pe `0`. Back to back `[1,2]` aur `[2,3]` overlap nahi, `start < end` strict hai. Duplicate same interval doosra hataata hai.
:::

5. [Partition Labels](https://leetcode.com/problems/partition-labels/). Last index of each letter `O(n)`. Cut jab window us last tak pahunch jaaye.

:::answer
**Jawab:** tukde `9`, `7`, aur `8` hain.

`a` ka last index `8` hai, `b` ka `5`, lekin window `8` tak khinchti hai. Index `8` pe cut, lambai `9`, string `ababcbaca`. Agla last `e` aur `g` aur `d` ko `15` tak le jaata hai, lambai `7`. Bacha hua `hijhklij` lambai `8`.

```java Dsa18I5.java run
public class Dsa18I5 {
    public static void main(String[] args) {
        // cut when the scan reaches the farthest last index in the window
        String s = "ababcbacadefegdehijhklij";
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
        int start = 0, end = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);
            if (i == end) {
                if (out.length() > 0) out.append(' ');
                out.append(i - start + 1);
                start = i + 1;
            }
        }
        System.out.println(out);
    }
}
```

**Expected output**

```output
9 7 8
```

**Time and space:** Last index aur ek walk `O(n)` time hain. `26` slots `O(1)` space hain.

**Edges:** Khali string pe koi tukda nahi. Ek letter ki lambai `1`. Saare same letters ek tukda, lambai `n`. Do alag letters pe do tukde `1 1` ho sakte hain.
:::

6. [Hand of Straights](https://leetcode.com/problems/hand-of-straights/). Sort ya map. Group size `k`. Bachi hui card false.

:::answer
**Jawab:** `1,2,3,6,2,3,4,7,8` group size `3` pe true hai. `1,2,3,4` size `3` pe false hai.

Nau cards teen groups banate hain: `1,2,3`, phir bacha `2,3,4`, phir `6,7,8`. Chaar cards `3` se divide nahi hote, `4 % 3 = 1`, ek card bachta hai, false.

```java Dsa18I6.java run
import java.util.TreeMap;
public class Dsa18I6 {
    static boolean hand(int[] cards, int k) {
        if (cards.length % k != 0) return false;
        TreeMap<Integer, Integer> map = new TreeMap<>();
        for (int x : cards) map.merge(x, 1, Integer::sum);
        while (!map.isEmpty()) {
            int start = map.firstKey();
            for (int i = 0; i < k; i++) {
                int v = start + i;
                Integer has = map.get(v);
                if (has == null) return false;
                if (has == 1) map.remove(v);
                else map.put(v, has - 1);
            }
        }
        return true;
    }
    public static void main(String[] args) {
        // every group must be k consecutive values
        System.out.println(hand(new int[]{1, 2, 3, 6, 2, 3, 4, 7, 8}, 3));
        System.out.println(hand(new int[]{1, 2, 3, 4}, 3));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Map `O(n log n)` time hai kyunki har card ek baar insert hota hai. Space `O(n)` hai.

**Edges:** Khali hand aur `k > 0` pe true, koi card bacha nahi. `k = 1` pe har card akela group hai, true. `k` length se bada ho to false. Duplicate values group ke andar consecutive chain tod sakte hain agar count kam pad jaaye.
:::

7. [Assign Cookies](https://leetcode.com/problems/assign-cookies/). Dono sort `O(n log n)`, phir do pointers. Sabse chhota bachcha jo satisfy ho.

:::answer
**Jawab:** `1` bachcha satisfy hota hai. Khali cookie pe `0`.

Bachche `1, 2, 3`. Cookies `1, 1`. Pehli cookie `1` pehle bachche `1` ko milti hai. Doosri cookie `1` doosre bachche `2` se chhoti hai, isliye cookie aage badhti hai aur bachcha nahi. Cookies khatam. Count `1`. Khali cookie array pe loop nahi chalti, count `0`.

```java Dsa18I7.java run
import java.util.Arrays;
public class Dsa18I7 {
    static int content(int[] child, int[] cookie) {
        Arrays.sort(child);
        Arrays.sort(cookie);
        int i = 0, j = 0;
        while (i < child.length && j < cookie.length) {
            if (cookie[j] >= child[i]) i++;
            j++;
        }
        return i;
    }
    public static void main(String[] args) {
        // give the smallest fitting cookie to the smallest child
        System.out.println(content(new int[]{1, 2, 3}, new int[]{1, 1}));
        System.out.println(content(new int[]{1, 2}, new int[]{}));
    }
}
```

**Expected output**

```output
1
0
```

**Time and space:** Dono sort `O(n log n)` time hain. Do pointers `O(n)` hain. Extra space `O(1)` hai.

**Edges:** Khali bachche pe `0`. Ek cookie exactly barabar ho to woh bachcha mil jaata hai. Cookie negative ho to koi positive greed satisfy nahi hoti. Duplicate cookies chhote bachchon ko ek ek karke mil sakti hain.
:::

## Summary

- **1. A local rule.** Greedy mein aap poore future ko ek saath try nahi karte.
- **2. Activities.** File ka array yeh hai: `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}`.
- **3. Coins.** `CoinGreedy` amount `16` ko coins `10`, `5`, `1` se banata hai.
- greedy ek local rule hai jo choice wapas nahi kholti. Rule tabhi rakho jab woh best jawab ko kharab na kare. Jaldi shuru hone wali meeting aur har coin set, yeh dono unsafe misaal hain. Is chapter ke do rules apne data pe safe hain.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `(2,4)` skip kyun hoti hai jab `(3,5)` chun li jaati hai?

:::answer
**Jawab:** `(2,4)` skip hoti hai kyunki start `2` end `3` se pehle hai. `(3,5)` chunti hai kyunki `3 >= 3`.

Pehli meeting `(1,3)` le chuke hain, end `3` hai. `(2,4)` us meeting ke andar shuru hoti hai, `2 >= 3` false. `(3,5)` usi minute pe shuru hoti hai, `3 >= 3` true, count badhta hai aur naya end `5` ho jaata hai.

```java Dsa18Q1.java run
public class Dsa18Q1 {
    public static void main(String[] args) {
        // (2,4) starts before end 3; (3,5) starts on that end
        int end = 3;
        int startSkip = 2;
        int startTake = 3;
        System.out.println(startSkip >= end);
        System.out.println(startTake >= end);
    }
}
```

**Expected output**

```output
false
true
```

**Time and space:** Ek comparison `O(1)` time aur `O(1)` space hai. Poori sorted walk `O(n)` hai.

**Edges:** Khali list pe pehli meeting hai hi nahi. Ek meeting pe skip ka sawal nahi. Start negative ho to woh end `3` se pehle hi padegi. Do meetings same start `2` hon to dono skip hoti hain jab tak end `3` hai.
:::

2. `count` shuru mein `0` kyun nahi hai?

:::answer
**Jawab:** `count` `1` se shuru hota hai kyunki `(1,3)` loop se pehle chun li gayi hai. Uska end `3` hai.

`0` se shuru karoge to pehli meeting ka hisaab gayab ho jaayega aur aakhri print `3` ki jagah `2` ban sakta hai. Loop index `1` se chalti hai, isliye seed `1` hi pehli choice hai.

```java Dsa18Q2.java run
public class Dsa18Q2 {
    public static void main(String[] args) {
        // the first meeting is taken before the loop, so count starts at 1
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        int count = 1;
        int end = a[0][1];
        System.out.println(count);
        System.out.println(end);
    }
}
```

**Expected output**

```output
1
3
```

**Time and space:** Seed `O(1)` time aur `O(1)` space hai.

**Edges:** Khali array pe `a[0]` girta hai, is sample ka case nahi. Ek meeting pe count `1` rehta hai, loop ek baar bhi nahi chalti. Negative end ho to agli meeting ka `>=` us negative se compare hoga. Duplicate pehli meeting do baar count nahi hoti.
:::

3. `>=` ki jagah `>` karoge to kaun si meetings girengi?

:::answer
**Jawab:** `(3,5)` girti hai. Count `3` se `2` ho jaata hai.

`>` pe `(2,4)` pehle jaisi skip rehti hai, start `2` end `3` se chhota hai. `(3,5)` ka start `3` end `3` ke barabar hai, `3 > 3` false, yeh nayi meeting girti hai. End `3` hi rehta hai. `(5,7)` ka start `5` us `3` se bada hai, woh phir bhi chun li jaati hai. Count `2`.

```java Dsa18Q3.java run
public class Dsa18Q3 {
    public static void main(String[] args) {
        // strict > rejects the meeting that starts exactly at the end
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        int count = 1;
        int end = a[0][1];
        String fell = "";
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] > end) {
                count++;
                end = a[i][1];
            } else if (a[i][0] == end) {
                fell = a[i][0] + "," + a[i][1];
            }
        }
        System.out.println(fell);
        System.out.println(count);
    }
}
```

**Expected output**

```output
3,5
2
```

**Time and space:** Walk `O(n)` time aur `O(1)` space hai.

**Edges:** Koi meeting end ke barabar na ho to `>` aur `>=` same count dete hain. Ek meeting pe koi girti nahi. Khali list pe `a[0]` girta hai. Negative start `>` test mein bhi skip rehti hai.
:::

4. File activities ko sort kyun nahi karti? Array ka order kya maan ke chalti hai?

:::answer
**Jawab:** file sort nahi karti. Woh maan ke chalti hai ki ends pehle se `3, 4, 5, 7` hain.

Array `{{1,3},{2,4},{3,5},{5,7}}` hai. Loop index `0` ko sabse jaldi khatam hone wali maanti hai. Ends badhte hue hain, isliye yahi order safe hai. Pairs bigad doge to pehli choice galat meeting ho sakti hai.

```java Dsa18Q4.java run
public class Dsa18Q4 {
    public static void main(String[] args) {
        // the file trusts index 0 as the earliest finish
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        for (int[] row : a) System.out.println(row[1]);
    }
}
```

**Expected output**

```output
3
4
5
7
```

**Time and space:** Ends padhna `O(n)` time aur `O(1)` extra space hai. Sort alag se `O(n log n)` hota.

**Edges:** Khali array pe koi end nahi. Ek pair pe wahi uska end maan lo. Negative end pehle aa jaye to bina sort ke woh pehli choice nahi banegi. Duplicate end `3, 3` pe file order ko hi pehla maanti hai.
:::

5. `16` pe `10`, `5`, `1` kitni baar lagte hain? Division ki teen steps likho.

:::answer
**Jawab:** `10` ek baar, `5` ek baar, `1` ek baar. Steps `16/10`, `6/5`, `1/1` hain.

`16 / 10 = 1`, bacha `6`. `6 / 5 = 1`, bacha `1`. `1 / 1 = 1`, bacha `0`. Teen coins `10 + 5 + 1` hain.

```java Dsa18Q5.java run
public class Dsa18Q5 {
    public static void main(String[] args) {
        // integer division, then the remainder becomes the next amount
        int[] coins = {10, 5, 1};
        int amount = 16;
        for (int coin : coins) {
            System.out.println((amount / coin) + " " + (amount % coin));
            amount %= coin;
        }
    }
}
```

**Expected output**

```output
1 6
1 1
1 0
```

**Time and space:** Teen fixed coins pe `O(1)` time aur `O(1)` space hai.

**Edges:** Amount `0` pe teeno counts `0` aur leftover `0`. Ek coin `1` ho to count amount jitna hai. Negative amount is loop ka case nahi. Duplicate `10` do baar likh doge to doosri `10` leftover pe `0` degi.
:::

6. Amount `23` pe `5` wala coin zero baar kyun lagta hai?

:::answer
**Jawab:** `5` zero baar lagta hai kyunki do `10` ke baad bacha `3` hai, aur `3 / 5 = 0`.

`23 / 10 = 2`, leftover `3`. `3 / 5 = 0`, used nahi badalta, leftover `3` rehta hai. `3 / 1 = 3`. Total coins `2 + 0 + 3 = 5`. Alag `if` ki zaroorat nahi, division ka `0` hi skip hai.

```java Dsa18Q6.java run
public class Dsa18Q6 {
    public static void main(String[] args) {
        // 3 is smaller than 5, so the middle division is zero
        int[] coins = {10, 5, 1};
        int amount = 23;
        for (int coin : coins) {
            System.out.println(amount / coin);
            amount %= coin;
        }
    }
}
```

**Expected output**

```output
2
0
3
```

**Time and space:** Teen coins `O(1)` time aur `O(1)` space hain.

**Edges:** Amount `5` pe `5` ek baar lagta hai. Amount `0` pe `5` phir zero. Ek coin list mein `5` na ho to yeh step aata hi nahi. Negative amount division ka sign ulat sakta hai, yeh sample non-negative hai.
:::

7. Coins `4`, `3`, `1` aur amount `6` pe largest-first teen coins kyun ginta hai, jab do `3` kaafi hain?

:::answer
**Jawab:** largest-first `3` coins ginta hai: ek `4` aur do `1`. Do `3` se kaam `2` coins mein ho jaata hai.

`6 / 4 = 1`, bacha `2`. `2 / 3 = 0`. `2 / 1 = 2`. Total `3`. `4` do `3` ka multiple nahi hai, isliye pehli choice wapas nahi khulti aur behtar `3+3` chhoot jaata hai.

```java Dsa18Q7.java run
public class Dsa18Q7 {
    static int greedy(int[] coins, int amount) {
        int used = 0;
        for (int coin : coins) {
            used += amount / coin;
            amount %= coin;
        }
        return used;
    }
    public static void main(String[] args) {
        // 4 then two 1s is 3 coins; two 3s is the better 2
        System.out.println(greedy(new int[]{4, 3, 1}, 6));
        System.out.println(6 / 3);
    }
}
```

**Expected output**

```output
3
2
```

**Time and space:** Coin list jitna time, yahan `O(1)`, space `O(1)`.

**Edges:** Amount `0` pe count `0`. Sirf coin `1` ho to count `6`. Negative coin is division ko tod sakti hai. Duplicate `3, 3, 1` pe pehli `3` do baar lagti hai aur doosri `3` zero, count `2` ban jaata hai.
:::

## Assignment

Kagaz pe char meetings ko end time se sort karo, phir wahi next-start rule lagao. Pairs yeh hain, abhi unsorted: `(6,8)`, `(1,3)`, `(2,5)`, `(5,7)`. Sort ke baad order `(1,3)`, `(2,5)`, `(5,7)`, `(6,8)` hona chahiye. Pehli meeting le lo. Jis ka start current end se pehle hai, use chhodo. Jis ka start end ke barabar ya baad hai, use lo aur end badal do. Count aur chuni hui pairs likho.

Count `2` hona chahiye. `(1,3)` chunti hai, end `3`. `(2,5)` start `2` pe takraati hai. `(5,7)` start `5` pe chunti hai, end `7`. `(6,8)` start `6` pe is naye end se takraati hai. Chuni hui `(1,3)` aur `(5,7)` hain. Saath mein coins `10`, `5`, `1` se amount `23` ka hisaab likho. Do `10`, zero `5`, teen `1`, total paanch coins, leftover `0`. Phir `ActivityPick` aur `CoinGreedy` ke numbers ko in samples se badal ke chalao. Meetings ko sort kiye bina file mein mat daalna, kyunki woh file sort nahi karti. Coins ka array bada-se-chhota hi rehne dena.

## Q&A

:::qa
Greedy choice wapas kyun nahi badalti?
---
Greedy ka poora tareeka yahi hai ki abhi ki choice final hai. Activities mein ek baar meeting chun li to use hata kar doosri pehli meeting nahi try karte. Coins mein ek baar `10` le liya to use tod kar do `5` nahi try karte. Agla faisla bachi hui jagah pe hota hai: naya end time, ya naya leftover amount.

Isi wajah se rule safe honi chahiye. Galat pehli choice ko code theek nahi karega. Dijkstra distance improve kar sakta tha. Yahan aisa improve nahi hai. `(1,10)` ko pehle le loge to baaki short meetings takra kar bahar ho jayengi, aur program doosri possibility khud nahi dhundhega.
:::

:::qa
Earliest finish safe kyun hai, earliest start kyun nahi?
---
Jo meeting jaldi khatam hoti hai, woh room ko jaldi khali karti hai. Baaki meetings ke liye zyada time bachta hai. Agar koi aur pehli meeting baad mein khatam hoti, to khali hone ka time peeche chala jaata. Count badh nahi sakta. Isliye sort by end, phir pehli wali ko lo, yeh activities ke liye safe hai.

Earliest start yeh dekhati hi nahi ki meeting kitni der room ko pakde rahegi. `(1,10)` sabse pehle shuru hoti hai aur `(2,4)` aur `(4,6)` dono ko block karti hai. Jaldi khatam wala rule un do ko chun leta hai. Is chapter ki file earliest finish chalti hai, aur data pehle se usi order mein hai.
:::

:::qa
(2,4) skip kyun hoti hai?
---
Pehli chuni hui meeting `(1,3)` hai, `end` `3` hai. `(2,4)` ka start `2` hai, jo `3` se pehle hai. Room abhi pehli meeting mein hai. `2 >= 3` fail hota hai, isliye count nahi badalta aur `end` nahi badalta. Agla check phir bhi `3` se hota hai, `4` se nahi.

`(3,5)` usi `end` se mil jaati hai, kyunki start `3` hai. `(2,4)` ko chun liya hota to `end` `4` ho jaata aur `(3,5)` takra jaati. Count phir bhi do ke aas paas rehta, lekin file woh raasta chunti hi nahi. Woh jaldi khatam wali ko pakde rehti hai, jo `(3,5)` aur `(5,7)` dono ko jagah deti hai.
:::

:::qa
`>=` back to back meeting kyun allow karta hai?
---
`end` woh minute hai jab room khali hota hai. Agla start usi minute pe ho to dono ek saath andar nahi hain. Ek khatam, doosri shuru. `(1,3)` aur `(3,5)` isi tarah `3` pe milti hain. `(3,5)` aur `(5,7)` `5` pe milti hain. Condition `>=` inhe leti hai.

`>` hota to barabar wala start reject ho jaata. `(3,5)` girti, kyunki start `3` end `3` ke barabar hai. `end` tab bhi `3` rehta hai, isliye `(5,7)` chun li jaati hai, `5 > 3` ki wajah se. Count `2` reh jaata hai, `3` nahi. File ka sample back to back ko allowed maanta hai. Meeting ke beech ek khaali minute ki zaroorat is code mein nahi hai.
:::

:::qa
16 ke liye teen coins kyun lagte hain?
---
`16 / 10` se ek `10` milta hai, leftover `6`. `6 / 5` se ek `5` milta hai, leftover `1`. `1 / 1` se ek `1` milta hai, leftover `0`. `used` `1 + 1 + 1` hai. Doosri line `0` hai, matlab amount khatam hua.

Do coins se `16` nahi banta. `10 + 5` `15` hai. `10 + 1` `11` hai. `5 + 5` `10` hai. Teen se kam koi combination is set mein `16` nahi banata. Isliye greedy ka `3` yahan best bhi hai. `10` ki jagah chhote coins lene se count ghatega nahi.
:::

:::qa
Coin set 4, 3, 1 pe largest-first kyun atak sakta hai?
---
Amount `6` pe sabse bada `4` fit hota hai. Leftover `2` hai. `3` us `2` mein fit nahi hota. Do `1` lagte hain. Total teen coins. Greedy `4` ko wapas nahi rakhti, isliye do `3` wala raasta khulta hi nahi. Do `3` milkar `6` ko do coins mein bana dete hain.

`10, 5, 1` pe aisa phansna nahi hota, kyunki bada coin chhote coins se banta hai aur count badhta hai jab aap use todte ho. `1` hone se leftover `0` tak pahunchta hai. Isliye `CoinGreedy` ka array safe set hai. Har coin list pe yahi loop copy karna greedy ko jadoo nahi bana deta.
:::
