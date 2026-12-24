---
title: Binary Search
slug: binary-search
section: dsa
description: Sorted list mein beech se dhoondho, aur pehla index jiski value target se chhoti na ho.
tags: [binary-search, lower-bound]
---

## Why it matters

Sorted list ko slot-slot padhna `O(n)` leta hai, jabki binary search beech se poochkar aadha hissa phenk deta hai—isliye badi list par bhi bahut kam checks lagte hain.

Is chapter mein teen sawal hain: aadha hissa phenkna sirf sorted array par hi sach kyun hai, `lo`, `mid`, aur `hi` window ko kaise chhota karte hain, aur lower bound exact match se alag kyun hai jahan `hi` length se shuru hota hai.

`1, 3, 5, 7, 9` mein target `7` index `3` par milta hai aur `4` par `-1` aata hai; jabki `1, 2, 2, 4` mein `2` ka lower bound index `1` aur `3` ka index `3` (`4`) hai.

## Definition

Binary search sorted row mein beech par jaakar har step mein aadha hissa chhod deta hai, isliye list ka order mein hona zaroori hai.

Exact search ki window `lo` se `hi` tak band hoti hai (dono ends samet), aur `mid = lo + (hi - lo) / 2` rakha jaata hai taaki `lo + hi` overflow na ho. Middle chhota ho to `lo = mid + 1`, bada ho to `hi = mid - 1`, aur `lo` jab `hi` ke aage nikal jaaye to search fail hokar `-1` lautaati hai.

Lower bound pehla index hai jiski value target se chhoti na ho, aur iski window half-open hoti hai (`lo` samet, `hi` bahar). Chhota example: `{1, 3, 5, 7, 9}` mein `7` index `3` par hai aur `4` missing hai, isliye `-1` milta hai.

:::diagram
title: low, mid, aur high
caption: Sorted row 1, 3, 4, 7, 9 mein 7 dhoondh rahe hain. mid 4 hai, jo 7 se chhota hai, isliye left half including mid hat jaata hai aur low 7 pe aa jaata hai.
lane: low 1 | 3 | mid 4 | 7 | high 9
lane: low 7 | high 9
:::

## Example

Brute matlab pehla slow tarika—yahan sorted row ko left se tab tak padhna jab tak target na mile, jo `O(n)` leta hai. Better matlab steps ginna jab har check aadhi window hata deta hai. Optimal matlab tight family ka naam bolna: `O(log n)` comparisons aur `O(1)` extra space. Lower-bound loop isi optimal family mein aata hai, bas stop alag hai—woh sirf exact hit nahi, balki insertion index lautaata hai.

### 1. Half the array

Har step window ko lagbhag aadha kar deta hai, aur window mein sirf wahi indexes bachte hain jahan jawab abhi ho sakta hai—bahar wale indexes ko sorted order pehle hi mana kar chuka hota hai.

#### 1.2 lo mid hi

```text
mid = lo + (hi - lo) / 2
```

### 2. Find the value

Exact search ka kaam hai: yeh value kis index pe hai? Kahin nahi hai to aisa number do jo index ho hi na sake.

#### 2.2 Missing

`-1` isliye kyunki koi asli index `-1` nahi hota, jabki `0` pehla slot hai isliye "nahi mila" aur "pehla slot" alag hone chahiye.

```java BinarySearchDemo.java run
public class BinarySearchDemo {
    static int search(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 7));
        System.out.println(search(a, 4));
    }
}
```

**Expected output**

```output
3
-1
```

Pehli line target `7` ka index hai: array `1, 3, 5, 7, 9` mein `7` chautha slot hai aur ginti `0` se shuru hoti hai, isliye `3` aata hai, jabki doosri line mein target `4` maujood nahi hai isliye `-1` aata hai.

### 3. Lower bound

Lower bound exact value ka koi bhi index nahi maangta, balki woh pehla index maangta hai jiski value target se chhoti na ho (`>=`)—barabar bhi chalega, aur agar barabar kahin na ho to usse bada bhi chalega.

#### 3.1 First fit

Yeh "insert yahan karo" wala index bhi hai, kyunki sorted line mein nayi value ko isi jagah rakhne par order nahi tootega. Is chapter mein hum insert nahi karte, sirf index batate hain, par idea wahi hai.

#### 3.2 hi starts at length

Target `3` par `mid = 2` ki value `2 < 3` hai isliye `lo = 3` hota hai; phir `mid = 3` par `4` milta hai jo chhota nahi hai, isliye `hi = 3` ho jaata hai aur `lo` aur `hi` milne par `3` (yaani `4` ka slot) return hota hai.

```java LowerBound.java run
public class LowerBound {
    static int lower(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 2, 4};
        System.out.println(lower(a, 2));
        System.out.println(lower(a, 3));
    }
}
```

**Expected output**

```output
1
3
```

Pehli line target `2` ki pehli fit (index `1`) hai aur doosri line target `3` ki pehli fit (index `3`, yaani `4`) hai—`3` array mein nahi hai, phir bhi jawab valid index hai.

> Yaad rakho: binary search sirf sorted array par sach bolta hai. Exact miss `-1` hai, aur lower bound mein `hi` length se shuru hota hai kyunki fit ant ke baad bhi ho sakti hai.

Dono programs ko ek template mat bana lena, kyunki `hi` aur loop condition alag hain—yahan `mid - 1` pehli fit ko mita sakta hai.

## Dry run

Row `{1, 3, 5, 7, 9}` hai aur target `7` hai: pehla `mid` index `2` (value `5`) chhota hai isliye `lo` `3` ban jaata hai, aur agla `mid` index `3` (value `7`) milne par method `3` lautaata hai. Gayab target ke liye loop tab tak chalta hai jab tak `lo`, `hi` ke aage na nikal jaaye aur phir `-1` deta hai. `{1, 2, 2, 4}` par target `2` ka lower bound `1` (pehla `2`) aata hai, jabki target `3` `2` aur `4` ke beech girta hai isliye `3` (`4` ka index) milta hai.

## Common mistakes

- Unsorted row pe search karna. Unsorted window ka aadha hissa safe discard nahi hai.
- (lo + hi) / 2 jab lo aur hi bade hon. Sum division se pehle overflow ho sakta hai.
- Exact-match loop mein hi = mid rakhna, jo usi mid pe ghoom sakta hai.
- Dono windows ko milana. Exact match lo <= hi use karta hai. Lower bound lo < hi use karta hai aur lo lautaata hai.

## Summary

- **1. Half the array.** Har step window ko lagbhag aadha kar deta hai.
- **2. Find the value.** Exact search ka kaam hai: yeh value kis index pe hai?
- **3. Lower bound.** Lower bound exact value ka koi bhi index nahi maangta.
- Binary search sirf sorted array par sach bolta hai. Exact miss `-1` hai, aur lower bound mein `hi` length se shuru hota hai kyunki fit ant ke baad bhi ho sakti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Array unsorted ho to beech se left phenkna galat kyun ho sakta hai? Ek chhota counterexample do.

:::answer
**Jawab:** haan, galat ho sakta hai. Counterexample: `7, 1, 9, 3, 5` mein beech `9` hai, aur target `1` uske left pe hai. Index `2` ki value `9` hai. Left phenk doge to indexes `0` aur `1` jaate hain, unme `1` pada hai.

```java Dsa06Q1.java run
public class Dsa06Q1 {
    public static void main(String[] args) {
        // middle is 9, and 1 sits on its left
        int[] a = {7, 1, 9, 3, 5};
        int mid = a.length / 2;
        System.out.println(a[mid]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
9
1
```
:::

2. `lo + (hi - lo) / 2` ko `(lo + hi) / 2` se alag kyun rakha gaya hai, jab chhoti list pe dono same hain?

:::answer
**Jawab:** chhoti list pe dono `2` dete hain. Bade indexes pe `lo + hi` `-794967296` ban jaata hai, safe form `1750000000` rehti hai. `lo = 0`, `hi = 4` pe sum chhota hai, aadha `2` hi hai.

```java Dsa06Q2.java run
public class Dsa06Q2 {
    public static void main(String[] args) {
        // short indexes agree; large indexes overflow the sum
        int slo = 0;
        int shi = 4;
        System.out.println((slo + shi) / 2);
        System.out.println(slo + (shi - slo) / 2);
        int lo = 1500000000;
        int hi = 2000000000;
        System.out.println(lo + hi);
        System.out.println(lo + (hi - lo) / 2);
    }
}
```

**Expected output**

```output
2
2
-794967296
1750000000
```
:::

3. Target `7` pe pehla `mid` `5` kyun dekhta hai, aur `lo` uske baad `3` kyun hota hai?

:::answer
**Jawab:** pehla `mid` index `2` hai, value `5`. `5 < 7` hai, isliye `lo` `mid + 1` ban ke `3` hota hai. Array `1, 3, 5, 7, 9`. `lo = 0`, `hi = 4`. `mid = 0 + (4 - 0) / 2 = 2`.

```java Dsa06Q3.java run
public class Dsa06Q3 {
    public static void main(String[] args) {
        // first mid is index 2, value 5, so lo jumps to 3
        int[] a = {1, 3, 5, 7, 9};
        int lo = 0;
        int hi = 4;
        int mid = lo + (hi - lo) / 2;
        System.out.println(a[mid]);
        System.out.println(mid);
        lo = mid + 1;
        System.out.println(lo);
    }
}
```

**Expected output**

```output
5
2
3
```
:::

## Interview Q&A

:::qa
Binary search linear scan se tez kab hai, aur kab nahi?
---
Sorted array pe bade `n` pe tez hai, kyunki har check aadha hissa hata deta hai. Dus lakh pe bees ke kareeb checks hain. Linear scan har slot ko dekhta hai. Yahi jeet hai. Chhoti list pe farq gayab hai, aur sort pehle se na ho to sort ka bill alag hai.
:::

:::qa
mid ko window mein rehne dena infinite loop kyun banata hai?
---
Agla `mid` usi `lo` aur `hi` se nikalta hai. Agar dono pointer nahi badle, to `mid` wahi rehta hai. Condition phir wahi hai. Loop kabhi `lo <= hi` ko jhoot nahi banata. Program atak jaata hai. Isliye exact search mein fail hone pe `lo = mid + 1` ya `hi = mid - 1` hai.
:::

:::qa
Return index aur return value mein farak kya hai?
---
Index bataata hai value kahan hai. Value woh hai jo aapne dhundi. `7` index `3` pe hai. Method `3` deta hai. `7` dena caller ko uski hi cheez wapas dena hai, aur woh number ek kharab index bhi lag sakta hai. Missing pe value hoti hi nahi. Index wala signal `-1` hai.
:::

:::qa
Lower bound duplicates pe exact search se behtar jawab kab deta hai?
---
Jab aapko run ki shuruaat chahiye ho. Array `1, 2, 2, 4` mein pehla `2` index `1` par hai, par exact search `mid` ke hisaab se index `2` bhi de sakta hai kyunki dono par `2` hi hai. "Pehli baar kahan aaya" ka sawal sirf ek hi sahi index maanta hai.
:::

:::qa
hi = a.length wali jagah ko padhna kyun nahi chahiye?
---
Woh index array ke bahar hai. `a[a.length]` crash karta hai. `hi` wahan ek kinara hai, slot nahi. Loop `lo < hi` isi liye hai taaki `mid` us kinare tak na pahunche jab window khali ho rahi ho. Jab `lo == hi == length`, aap return kar dete ho. Padhte nahi.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Binary Search](https://leetcode.com/problems/binary-search/) — Easy
2. [Search Insert Position](https://leetcode.com/problems/search-insert-position/) — Easy
3. [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) — Medium
4. [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) — Medium
5. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — Medium
6. [Sqrt(x)](https://leetcode.com/problems/sqrtx/) — Easy
