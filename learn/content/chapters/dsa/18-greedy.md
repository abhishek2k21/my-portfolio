---
title: Greedy
slug: greedy
section: dsa
description: Activity selection by earliest finish, and coin change with 10, 5, and 1.
tags: [greedy, activity, coins]
---

## Why it matters

Greedy ek local rule hai.
Aap abhi ki best choice lete ho.
Phir aap us choice pe wapas nahi jaate.
Agla step isi rule se aata hai.
Rule tabhi kaam ka hota hai jab yeh local choice baad ka best jawab kharab na kare.
Har problem ka rule alag hota hai.
"Hamesha sabse bada lo" greedy ka poora matlab nahi hai.

Is chapter mein do programs hain.
Pehla program meetings hai.
Meetings pehle se end time pe sorted hain.
Pairs yeh hain: `(1,3)`, `(2,4)`, `(3,5)`, `(5,7)`.
Jo meeting sabse pehle khatam ho, use lo.
Phir agli meeting lo jo us end ke baad shuru ho.
Teen meetings fit hoti hain.
Print `3` hai.

Doosra program coins se amount banata hai.
Coins `10`, `5`, aur `1` hain.
Amount `16` hai.
Sabse bada coin pehle aata hai.
Teen coins lagte hain.
Woh `10 + 5 + 1` hain.
Bacha hua amount `0` hai.

Asli job mein ek shared slot aise hi chun sakte ho.
Jo kaam pehle khatam ho, use lo.
Pehli choice ko baad mein swap mat karo.

## Definition

Greedy best local choice leta hai.
Woh choice wapas nahi karta.
English term greedy choice yahi hai.
Activity pick finishing time se chalti hai.
Agla start pichhle finish ke barabar ho sakta hai.
Woh uske baad bhi ho sakta hai.
Coin pick is set pe sabse bade coin ki jitni copies ban sakein utni leti hai.
Chhota example amount `16` hai.
Ek `10`, ek `5`, aur ek `1` kaafi hain.

## Example

Brute force har subset try karta hai.
Activities ke subsets, ya coins ke combinations.
Bada input jaldi phat padta hai.

Better activity sort end time se hai.
Start time se nahi.
Meeting ki lambai se bhi nahi.
Sort ke baad ek scan kaafi hoti hai.

Optimal scan pehli meeting leti hai.
Phir har baad wali leti hai jo overlap na kare.
In coins pe optimal count greedy count hi hai.
Har bada coin agle coin ka multiple hai.
`10` paanch ka double hai.
`5` ek ka paanch guna hai.
Yeh har coin set pe sach nahi hota.
Greedy ek proof maangta hai.
Yeh aadat nahi hai.

#### 1.2 The rule must be safe

> Yaad rakho: greedy local rule hai. Choice wapas nahi khulti. Rule tabhi rakho jab best jawab kharab na ho. Jaldi shuru hone wali meeting unsafe ho sakti hai. Har coin set bhi unsafe ho sakta hai. Is chapter ke do rules apne data pe safe hain.

#### 2.1 Sort by end time

Pehli meeting `(1,3)` hai.
Sort ke baad yeh sabse jaldi khatam hoti hai.
Isliye code ise pehle leta hai.
`(2,4)` baad mein khatam hoti hai.
Agar aap use pehle uthao to room `4` tak khali nahi hota.
`(3,5)` usse takraati hai.
Jaldi khatam hone wali choice baaki do ko jagah deti hai.
Earliest start yahan safe nahi hai, kyunki jaldi shuru hone wali meeting der tak chal sakti hai.

#### 2.2 Next start

Trace yeh hai.
`count = 1`.
`end = 3`.
Pehli meeting `(1,3)` loop se pehle chun chuki hai.

`(2,4)` ka start `2` hai.
`2 >= 3` nahi hai.
Yeh pehli meeting ke andar shuru ho jaati hai.
Ise chhod do.
`end` `3` hi rehta hai.

`(3,5)` ka start `3` hai.
`3 >= 3` hai.
Ise lo.
`count` ab `2` hai.
`end` ab `5` hai.

`(5,7)` ka start `5` hai.
`5 >= 5` hai.
Ise lo.
`count` ab `3` hai.
`end` ab `7` hai.
`>=` us meeting ko leta hai jo previous end pe hi shuru hoti hai.
`>` hota to `(3,5)` gir jaati.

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

#### 3.1 Largest coin first

`CoinGreedy` amount `16` ko coins `10`, `5`, `1` se banata hai.
Array ka order hi rule hai.
Bada coin pehle likha hai.
Loop sort nahi karta.
Agar `1` pehle likh doge to loop pehle `1` se poora amount bhar dega.
Solah coins lagenge.
`10` kabhi kaam nahi aayega.
Isliye order bada se chhota hai.

Trace yeh hai.
`used = 0`.
`amount = 16`.

Coin `10` pe `16 / 10 = 1`.
`used` ab `1` hai.
Leftover `6` hai.

Coin `5` pe `6 / 5 = 1`.
`used` ab `2` hai.
Leftover `1` hai.

Coin `1` pe `1 / 1 = 1`.
`used` ab `3` hai.
Leftover `0` hai.

Print `used` hai `3`.
Print bacha hua `amount` hai `0`.
Teen coins `10 + 5 + 1` hain.
Do coins se `16` nahi banta.
`10 + 5` ki value `15` hai.
`10 + 10` ki value `20` hai.
Is set mein teen se kam combination hai hi nahi.

#### 3.2 This coin set is safe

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

Activities mein chhoti finish pehli choice hai.
Coins mein bada coin pehli choice hai.
Rule ka direction problem batati hai.

Coins `4`, `3`, aur `1` pe amount `6` dekho.
Largest-first ek `4` aur do `1` leta hai.
Teen coins.
Do `3` behtar hain.
Sirf do coins.
Is set pe greedy count bura hai.
`10`, `5`, `1` pe aisa farak nahi padta.
Har bada coin agle ka multiple hai.
Isliye yahan greedy count optimal count hai.

## Dry run

Activities `{1, 3}`, `{2, 4}`, `{3, 5}`, aur `{5, 7}` hain.
Yeh pehle se end order mein hain.
`{1, 3}` lo.
`{2, 4}` start `2` hai, jo `3` se pehle hai, isliye chhodo.
`{3, 5}` finish pe shuru hoti hai, isliye lo.
`{5, 7}` us naye finish pe shuru hoti hai, isliye lo.
Count `3` hai.
Coins `{10, 5, 1}` amount `16` ke liye ek `10`, ek `5`, aur ek `1` lete hain.
Program `3` print karta hai.
Phir bacha hua `0` print karta hai.

## Common mistakes

- Activities ko start time se sort karna. Proof earliest finish use karti hai. Lambai se sort bhi galat hai.
- Problem padhe bina `>=` aur `>` mein se ek chunna. Yeh sample previous end ke barabar start ko free maanta hai.
- Coin greedy ko `4`, `3`, aur `1` jaise coins pe amount `6` ke liye lagaana. Do `3` ek `4` plus do `1` se behtar hain.
- Kisi code ko greedy kehna kyunki woh simple dikhta hai. Local rule ka naam lo. Bolo woh safe kyun hai.

## Summary

- **Local choice.** Greedy best local choice leta hai aur us choice pe wapas nahi jaata.
- **Activities.** End time se sort ke baad `(1,3)`, `(3,5)`, aur `(5,7)` fit hoti hain, print `3` hai.
- **Coins.** Amount `16` coins `10`, `5`, aur `1` se teen coins mein banta hai, leftover `0` hai.
- **Safe rule.** Earliest finish activities pe safe hai. Largest coin har set pe safe nahi hota.
- **Back to back.** `>=` us meeting ko leta hai jo previous end pe hi shuru hoti hai.

Agla chapter backtracking hai.
Wahan aap choice try karte ho, aur phir use undo karte ho.

## Practice

1. `(2,4)` skip kyun hoti hai jab `(3,5)` chun li jaati hai?

:::answer
**Jawab:** `(2,4)` skip hoti hai kyunki start `2` end `3` se pehle hai. `(3,5)` chunti hai kyunki `3 >= 3`. Pehli meeting `(1,3)` le chuke hain, isliye end `3` hai. `(2,4)` us meeting ke andar shuru hoti hai.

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
:::

2. `count` shuru mein `0` kyun nahi hai?

:::answer
**Jawab:** `count` `1` se shuru hota hai kyunki `(1,3)` loop se pehle chun li gayi hai. Uska end `3` hai. `0` se shuru karoge to pehli meeting ka hisaab gayab ho jaayega. Aakhri print `3` ki jagah `2` ban sakta hai.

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
:::

3. `>=` ki jagah `>` karoge to kaun si meetings girengi?

:::answer
**Jawab:** `(3,5)` girti hai. Count `3` se `2` ho jaata hai. `>` pe `(2,4)` pehle jaisi skip rehti hai, kyunki start `2` end `3` se chhota hai. `(3,5)` ka start end ke barabar hai, aur `3 > 3` false hai.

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
:::

## Interview Q&A

:::qa
Greedy choice wapas kyun nahi badalti?
---
Greedy ka matlab yahi hai ki abhi ki choice final hai. Activities mein ek baar meeting chun li to use hata kar doosri pehli meeting nahi try karte. Coins mein ek baar `10` le liya to use tod kar do `5` nahi try karte. Wapas jaana brute force ka kaam hai.
:::

:::qa
Earliest finish safe kyun hai, earliest start kyun nahi?
---
Jo meeting jaldi khatam hoti hai, woh room ko jaldi khali karti hai. Baaki meetings ke liye zyada time bachta hai. Agar koi aur pehli meeting baad mein khatam hoti, to khali hone ka time peeche chala jaata. Count badh nahi sakta. Isliye sort end time se hota hai.
:::

:::qa
(2,4) skip kyun hoti hai?
---
Pehli chuni hui meeting `(1,3)` hai, aur `end` `3` hai. `(2,4)` ka start `2` hai, jo `3` se pehle hai. Room abhi pehli meeting mein hai. `2 >= 3` fail hota hai, isliye count nahi badalta. Agla check phir bhi `3` se hota hai, `4` se nahi.
:::

:::qa
`>=` back to back meeting kyun allow karta hai?
---
`end` woh minute hai jab room khali hota hai. Agla start usi minute pe ho to dono ek saath andar nahi hain. Ek khatam, doosri shuru. `(1,3)` aur `(3,5)` isi tarah `3` pe milti hain. `(3,5)` aur `(5,7)` `5` pe milti hain. Condition `>=` inhe leti hai.
:::

:::qa
16 ke liye teen coins kyun lagte hain?
---
`16 / 10` se ek `10` milta hai, leftover `6`. `6 / 5` se ek `5` milta hai, leftover `1`. `1 / 1` se ek `1` milta hai, leftover `0`. `used` `1 + 1 + 1` hai. Doosri line `0` hai, matlab amount khatam hua. Do coins se `16` nahi banta, kyunki `10 + 5` ki value `15` hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Jump Game](https://leetcode.com/problems/jump-game/) — Medium
2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/) — Medium
3. [Gas Station](https://leetcode.com/problems/gas-station/) — Medium
4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) — Medium
5. [Partition Labels](https://leetcode.com/problems/partition-labels/) — Medium
6. [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/) — Medium
