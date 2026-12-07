---
title: Greedy
slug: greedy
section: dsa
description: Activity selection by earliest finish, and coin change with 10, 5, and 1.
tags: [greedy, activity, coins]
---

## Why it matters

Abhishek, pichhle chapters mein aap graph ghum rahe the. Greedy ghumna nahi hai. Greedy ek local rule hai. Abhi jo choice rule ke hisaab se sabse achhi lage, use le lo, aur peeche mud kar use mat badlo. Rule tabhi kaam ka hai jab yeh local choice baad ka best answer kharab na kare. Har problem ka rule alag hota hai. "Hamesha sabse bada lo" greedy ka poora matlab nahi hai.

Is chapter mein do problems hain. Pehli activities hain, pehle se end time pe sorted: `(1,3)`, `(2,4)`, `(3,5)`, `(5,7)`. Rule yeh hai ki jo sabse pehle khatam ho use lo, phir agli woh lo jo uske end ke baad shuru ho. Teen activities fit hoti hain. Doosri problem coins `10`, `5`, aur `1` se amount `16` banati hai. Sabse bada coin pehle. Teen coins lagte hain, `10 + 5 + 1`, aur leftover `0` hai.

Is chapter mein teen sawal hain. Local choice abhi kyun lete hain, aur rule safe hone ka matlab kya hai? Activities ko end time se sort karke next start kaise chunte hain? Coins mein sabse bada pehle kyun chalega, aur `10, 5, 1` pe yeh rule safe kyun hai?

## Definition

Greedy choice sabse accha local step leta hai aur use wapas nahi karta. Yeh sahi tabhi hai jab aap yeh keh sako ki local step behtar global jawab ko rokta nahi. Activity pick finishing time se sort karta hai aur agli activity leta hai jo pichhle finish pe ya uske baad shuru ho. Coin pick, coins 10, 5, aur 1 pe, sabse bade coin ki jitni ho sakein utni leta hai.

## Example

Brute force activities ka har subset, ya coins ka har combination try karta hai. Better activity sort end time se hai, start time se nahi aur length se nahi. Optimal scan phir pehli activity aur har baad wali jo overlap na kare, sort ke baad ek pass. In coins pe optimal count greedy count hi hai, kyunki har bada coin agle ka multiple hai. Yeh har coin set pe sach nahi. Greedy ek proof hai, aadat nahi.

#### 1.2 The rule must be safe

> Yaad rakho: greedy ek local rule hai jo choice wapas nahi kholti. Rule tabhi rakho jab woh best jawab ko kharab na kare. Jaldi shuru hone wali meeting aur har coin set, yeh dono unsafe misaal hain. Is chapter ke do rules apne data pe safe hain.

#### 2.1 Sort by end time

Pehli meeting `(1,3)` isliye chunti hai kyunki sort ke baad woh sabse jaldi khatam hoti hai. `(2,4)` baad mein khatam hoti hai. Use pehle uthaoge to room `4` tak khali nahi hoga, aur `(3,5)` takraayegi. Jaldi khatam hone wali pehli choice baaki do ko jagah deti hai.

#### 2.2 Next start

Trace yeh hai. `count = 1`, `end = 3`, pehli meeting `(1,3)` chun chuki hai.

`(2,4)` ka start `2` hai. `2 >= 3` nahi. Yeh pehli meeting ke andar shuru ho jaati hai. Chhod do. `end` `3` hi rehta hai.

`(3,5)` ka start `3` hai. `3 >= 3` hai. Lo. `count` `2`. `end` ab `5`.

`(5,7)` ka start `5` hai. `5 >= 5` hai. Lo. `count` `3`. `end` ab `7`.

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

`CoinGreedy` amount `16` ko coins `10`, `5`, `1` se banata hai. Array ka order hi rule hai: bada pehle. Loop sort nahi karta. `1` ko pehle likh doge to loop pehle `1` se poora amount bhar dega, solah coins, aur `10` kabhi kaam nahi aayega. Order bada-se-chhota isliye likha hai.

Trace: `used = 0`, `amount = 16`.

Coin `10`: `16 / 10 = 1`, `used = 1`, leftover `6`.

Coin `5`: `6 / 5 = 1`, `used = 2`, leftover `1`.

Coin `1`: `1 / 1 = 1`, `used = 3`, leftover `0`.

Print `used` hai `3`. Print bacha hua `amount` hai `0`. Teen coins `10 + 5 + 1` hain. Do coins se `16` nahi banta: `10 + 5 = 15`, `10 + 10 = 20`. Teen se kam combination is set mein hai hi nahi.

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

Dono programs ko ek saath yaad rakho. Activities mein chhoti finish pehli choice hai. Coins mein bada coin pehli choice hai. Dono greedy hain kyunki dono ek local rule se aage badhti hain aur peeche nahi mudti. Rule ka direction same nahi hai. Problem batati hai direction.

## Dry run

Activities {1, 3}, {2, 4}, {3, 5}, aur {5, 7} hain, pehle se end order mein. {1, 3} lo. {2, 4} 3 se pehle shuru hoti hai, isliye chhodo. {3, 5} finish pe shuru hoti hai, isliye lo. {5, 7} us finish pe shuru hoti hai, isliye lo. Count 3 hai. Coins {10, 5, 1} amount 16 ke liye ek 10, ek 5, aur ek 1 lete hain. Program 3 print karta hai, phir bacha hua 0.

## Common mistakes

- Activities ko start time ya duration se sort karna. Proof earliest finish use karti hai.
- Problem padhe bina >= aur > mein se ek chunna. Yeh sample previous end ke barabar start ko free maanta hai.
- Coin greedy ko 4, 3, aur 1 jaise coins pe amount 6 ke liye lagaana. Do 3, ek 4 plus do 1 se behtar hain, aur greedy largest-first count bura hai.
- Kisi algorithm ko greedy kehna kyunki woh simple dikhta hai. Local rule ka naam lo aur wajah bolo ki woh safe kyun hai.

## Summary

- **1. A local rule.** Greedy mein aap poore future ko ek saath try nahi karte.
- **2. Activities.** File ka array yeh hai: `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}`.
- **3. Coins.** `CoinGreedy` amount `16` ko coins `10`, `5`, `1` se banata hai.
- greedy ek local rule hai jo choice wapas nahi kholti. Rule tabhi rakho jab woh best jawab ko kharab na kare. Jaldi shuru hone wali meeting aur har coin set, yeh dono unsafe misaal hain. Is chapter ke do rules apne data pe safe hain.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `(2,4)` skip kyun hoti hai jab `(3,5)` chun li jaati hai?

:::answer
**Jawab:** `(2,4)` skip hoti hai kyunki start `2` end `3` se pehle hai. `(3,5)` chunti hai kyunki `3 >= 3`. Pehli meeting `(1,3)` le chuke hain, end `3` hai. `(2,4)` us meeting ke andar shuru hoti hai, `2 >= 3` false.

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
**Jawab:** `count` `1` se shuru hota hai kyunki `(1,3)` loop se pehle chun li gayi hai. Uska end `3` hai. `0` se shuru karoge to pehli meeting ka hisaab gayab ho jaayega aur aakhri print `3` ki jagah `2` ban sakta hai.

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
**Jawab:** `(3,5)` girti hai. Count `3` se `2` ho jaata hai. `>` pe `(2,4)` pehle jaisi skip rehti hai, start `2` end `3` se chhota hai. `(3,5)` ka start `3` end `3` ke barabar hai, `3 > 3` false, yeh nayi meeting girti hai.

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
Greedy ka poora tareeka yahi hai ki abhi ki choice final hai. Activities mein ek baar meeting chun li to use hata kar doosri pehli meeting nahi try karte. Coins mein ek baar `10` le liya to use tod kar do `5` nahi try karte.
:::

:::qa
Earliest finish safe kyun hai, earliest start kyun nahi?
---
Jo meeting jaldi khatam hoti hai, woh room ko jaldi khali karti hai. Baaki meetings ke liye zyada time bachta hai. Agar koi aur pehli meeting baad mein khatam hoti, to khali hone ka time peeche chala jaata. Count badh nahi sakta. Isliye sort by end, phir pehli wali ko lo, yeh activities ke liye safe hai.
:::

:::qa
(2,4) skip kyun hoti hai?
---
Pehli chuni hui meeting `(1,3)` hai, `end` `3` hai. `(2,4)` ka start `2` hai, jo `3` se pehle hai. Room abhi pehli meeting mein hai. `2 >= 3` fail hota hai, isliye count nahi badalta aur `end` nahi badalta. Agla check phir bhi `3` se hota hai, `4` se nahi.
:::

:::qa
`>=` back to back meeting kyun allow karta hai?
---
`end` woh minute hai jab room khali hota hai. Agla start usi minute pe ho to dono ek saath andar nahi hain. Ek khatam, doosri shuru. `(1,3)` aur `(3,5)` isi tarah `3` pe milti hain. `(3,5)` aur `(5,7)` `5` pe milti hain. Condition `>=` inhe leti hai. `>` hota to barabar wala start reject ho jaata.
:::

:::qa
16 ke liye teen coins kyun lagte hain?
---
`16 / 10` se ek `10` milta hai, leftover `6`. `6 / 5` se ek `5` milta hai, leftover `1`. `1 / 1` se ek `1` milta hai, leftover `0`. `used` `1 + 1 + 1` hai. Doosri line `0` hai, matlab amount khatam hua. Do coins se `16` nahi banta. `10 + 5` `15` hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Jump Game](https://leetcode.com/problems/jump-game/) — Medium
2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/) — Medium
3. [Gas Station](https://leetcode.com/problems/gas-station/) — Medium
4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) — Medium
5. [Partition Labels](https://leetcode.com/problems/partition-labels/) — Medium
6. [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/) — Medium
