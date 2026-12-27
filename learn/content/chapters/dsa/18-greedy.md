---
title: Greedy
slug: greedy
section: dsa
description: Earliest finish se activity selection, 10, 5, aur 1 se coin change, fractional knapsack, aur interval variants.
tags: [greedy, activity, coins]
---

## Why it matters

Greedy ek local rule hai: abhi ki best choice lo aur us par wapas mat jaao. Yeh tabhi kaam karta hai jab local choice baad ka best jawab kharab na kare, isliye har problem ka rule alag hota hai.

Is chapter mein do programs hain. Pehla unsorted meetings `(2,4)`, `(5,7)`, `(1,3)`, aur `(3,5)` ko end time par sort karke schedule karta hai: sabse pehle khatam hone wali meeting lo, phir agli jo uske baad shuru ho, jisse `3` meetings fit hoti hain. Doosra `10`, `5`, aur `1` coins se amount `16` banata hai, sabse bada coin pehle lekar—teen coins (`10 + 5 + 1`) lagte hain aur `0` bachta hai.

Asli kaam mein shared slot par jo kaam pehle khatam ho use lo, aur baad mein swap mat karo.

## Definition

Greedy bina backtrack kiye best local choice leta hai, jise greedy choice kehte hain. Activity selection finishing time ke hisaab se chalta hai, jahan agla start pichhle finish ke barabar ya uske baad ho sakta hai. Is coin set par algorithm sabse bade coin ki jitni copies ban sakein utni leta hai; `16` ke liye ek `10`, ek `5`, aur ek `1` kaafi hain.

## Example

Brute force har subset try karta hai—chahe woh meetings ke subsets hon ya coins ke combinations—jo bade input par bahut slow ho jaata hai.

Better tarika activities ko start time ya lambai ke bajaye end time se sort karta hai (`O(n log n)`), jiske baad ek `O(n)` scan kaafi hoti hai. Dhyan dein ki `int[][]` jaise object array par `Arrays.sort` TimSort chalata hai jo `O(n)` tak auxiliary space leta hai, jabki greedy scan khud `O(1)` extra space mein chalta hai.

Optimal scan pehli meeting leta hai aur phir har non-overlapping meeting ko chunta hai. In coins par optimal count greedy count ke barabar hai (`O(k)` time, `k` coin denominations ke liye) kyunki har bada coin agle coin ka multiple hai (`10` paanch ka double hai, aur `5` ek ka paanch guna). Yeh har coin set par sach nahi hota, isliye greedy ko proof chahiye, sirf aadat nahi.

#### 1.1 The rule must be safe

> Yaad rakho: greedy local rule hai. Choice wapas nahi khulti. Rule tabhi rakho jab best jawab kharab na ho. Jaldi shuru hone wali meeting unsafe ho sakti hai. Har coin set bhi unsafe ho sakta hai. Is chapter ke do rules apne data pe safe hain.

#### 2.1 Sort by end time

Input `{(2,4), (5,7), (1,3), (3,5)}` unsorted aata hai, isliye code pehle empty input guard (`a.length == 0` par `0`) check karta hai aur phir `Arrays.sort` se end time par sort karta hai. Sort ke baad pehli meeting `(1,3)` sabse jaldi khatam hoti hai, isliye code ise pehle leta hai. `(2,4)` baad mein khatam hoti hai; agar aap use pehle uthaayein to room `4` tak busy rahega aur `(3,5)` usse takra jaayegi. Jaldi khatam hone wali choice baaki do ke liye jagah chhodti hai, jabki earliest start yahan safe nahi hai kyunki jaldi shuru hone wali meeting der tak chal sakti hai.

#### 2.2 Next start

Loop se pehle hi `(1,3)` chun li jaati hai, isliye `count = 1` aur `end = 3` set hote hain.

Agli meeting `(2,4)` ka start `2` hai; `2 >= 3` false hai kyunki yeh pehli meeting ke dauraan shuru hoti hai, isliye ise chhod dete hain aur `end` `3` hi rehta hai.

Phir `(3,5)` ka start `3` hai; `3 >= 3` true hone par ise lete hain, jisse `count` `2` aur `end` `5` ho jaata hai.

Aakhir mein `(5,7)` ka start `5` hai; `5 >= 5` true hone par ise bhi lete hain, aur `count` `3` tatha `end` `7` ho jaata hai. Yahan `>=` us meeting ko allow karta hai jo pichhle end par hi shuru ho, jabki `>` lagane se `(3,5)` chhoot jaati.

```java ActivityPick.java run
import java.util.Arrays;

public class ActivityPick {
    public static void main(String[] args) {
        // lesson sample (unsorted input, sorted by end time)
        int[][] a = {{2, 4}, {5, 7}, {1, 3}, {3, 5}};
        if (a.length == 0) {
            System.out.println(0);
            return;
        }
        Arrays.sort(a, (x, y) -> Integer.compare(x[1], y[1]));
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

`CoinGreedy` coins `10`, `5`, aur `1` se `16` banata hai, jahan bada coin pehle rakhna hi rule hai. Agar `1` pehle hota to loop solah `1` ke coins se amount bhar deta aur `10` kabhi kaam na aata.

`used = 0` aur `amount = 16` se: `10` par `16 / 10 = 1` (`used = 1`, bacha `6`), `5` par `6 / 5 = 1` (`used = 2`, bacha `1`), aur `1` par `1 / 1 = 1` (`used = 3`, bacha `0`). Output `3` aur `0` print hota hai (`10 + 5 + 1`), kyunki `10 + 5 = 15` aur `10 + 10 = 20` se kam mein `16` nahi banta.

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

Activities mein jaldi finish pehli choice hai, jabki coins mein bada coin pehli choice hai—rule ka direction khud problem batati hai.

Coins `4`, `3`, aur `1` par amount `6` dekhein: largest-first ek `4` aur do `1` (kul teen coins) leta hai, jabki sirf do `3` ke coins behtar hain. `10`, `5`, aur `1` par aisa farak nahi padta kyunki har bada coin agle ka multiple hai, isliye yahan greedy count hi optimal count hai.

#### 4.1 Fractional knapsack and interval variants

Fractional knapsack ko aise samjhein jaise bori mein daal ya chawal bharna ho—aap sabse mehnga daana (`value / weight` ratio) pehle bharte hain aur aakhir mein jagah kam ho to daane ka ek hissa (fraction) bhi le sakte hain, isliye `value / weight` par sort karke greedy `O(n log n)` mein optimal jawab deta hai. Iske ulte 0/1 knapsack mein poora item lena ya chhodna padta hai, jiske liye DP lagti hai (baad mein, ch20 mein).

Interval problems mein bhi rule sawal ke saath badalta hai: max non-overlapping meetings end time par sort karti hain, merge intervals start time par sort karta hai, aur minimum meeting rooms mein start/end events ya min-heap (ch15) se ek saath chalne wali meetings ginte hain.

## Dry run

Unsorted activities `{2, 4}`, `{5, 7}`, `{1, 3}`, `{3, 5}` hain.
Empty check pass hota hai aur end time sort order `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}` deta hai.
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
- **Activities.** End time se sort (`O(n log n)`) ke baad `(1,3)`, `(3,5)`, aur `(5,7)` fit hoti hain, print `3` hai; khali input par `0` return hota hai.
- **Coins.** Amount `16` coins `10`, `5`, aur `1` se teen coins mein banta hai (`O(k)`), leftover `0` hai.
- **Safe rule.** Earliest finish activities pe safe hai aur `value / weight` par sort fractional knapsack pe safe hai, jabki largest coin har set pe safe nahi hota.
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

3. Naye input `{(4,6), (1,2), (2,4), (3,5)}` par end-time sort ke baad kitni meetings fit hongi, aur agar `>=` ki jagah `>` rakhein to kitni bachen?

:::answer
**Jawab:** Sort ke baad order `(1,2)`, `(2,4)`, `(3,5)`, `(4,6)` hota hai. `>=` ke saath `(1,2)`, `(2,4)`, aur `(4,6)` fit hoti hain—kul `3` meetings. Strict `>` ke saath `(2,4)` aur `(4,6)` skip ho jaati hain (kyunki `2 > 2` aur `4 > 4` false hain), aur `(1,2)` ke baad `(3,5)` chunti hai—kul `2` meetings.

```java Dsa18Q3.java run
import java.util.Arrays;

public class Dsa18Q3 {
    public static void main(String[] args) {
        // new input: sorted by end time, >= picks 3 while strict > picks 2
        int[][] a = {{4, 6}, {1, 2}, {2, 4}, {3, 5}};
        Arrays.sort(a, (x, y) -> Integer.compare(x[1], y[1]));
        int countGe = 1, endGe = a[0][1];
        int countGt = 1, endGt = a[0][1];
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] >= endGe) {
                countGe++;
                endGe = a[i][1];
            }
            if (a[i][0] > endGt) {
                countGt++;
                endGt = a[i][1];
            }
        }
        System.out.println(countGe);
        System.out.println(countGt);
    }
}
```

**Expected output**

```output
3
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

1. [Jump Game](https://leetcode.com/problems/jump-game/) — Medium (furthest-reach greedy)
2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/) — Medium (greedy jump-window)
3. [Gas Station](https://leetcode.com/problems/gas-station/) — Medium (running-surplus greedy)
4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) — Medium
5. [Partition Labels](https://leetcode.com/problems/partition-labels/) — Medium
6. [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/) — Medium
