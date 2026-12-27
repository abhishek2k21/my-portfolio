---
title: Binary Search
slug: binary-search
section: dsa
description: Sorted list mein beech se dhoondho, aur lower bound, upper bound, aur first/last occurrence nikaalo.
tags: [binary-search, lower-bound]
---

## Why it matters

Sorted array par linear scan `O(n)` leta hai, jabki binary search beech se aadha hissa phenk kar `O(log n)` mein kaam karta hai. Yahan exact search (`lo <= hi`), lower bound (`>= target`), aur upper bound (`> target`) se first/last occurrence seekhenge.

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

#### 1.1 Sorted only

`lo`, `mid`, aur `hi` active window banate hain, aur aadha hissa phenkna sirf tabhi sahi hai jab array pehle se sorted ho.

#### 1.2 lo mid hi

```text
mid = lo + (hi - lo) / 2
```

### 2. Find the value

Exact search ka kaam hai: yeh value kis index pe hai? Kahin nahi hai to aisa number do jo index ho hi na sake.

#### 2.1 Equal

Row `1, 3, 5, 7, 9` hai. Beech se chal kar exact match par index return karo—yahan `7` index `3` par milta hai.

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

#### 3.3 Upper bound and first/last occurrence

Socho ek sorted shelf par ek hi book ki kai copies rakhi hain: `{1, 2, 2, 2, 4}`.
- **Lower bound** (`a[mid] < target`): pehla index jahan value `>= target` ho (yahan `2` ke liye index `1`).
- **Upper bound** (`a[mid] <= target`): pehla index jahan value `> target` ho (yahan `2` ke liye index `4`, jahan `4` rakha hai).
- **First & last occurrence**: `first = lower(a, target)` aur `last = upper(a, target) - 1` (agar `first == a.length` ya `a[first] != target`, to value array mein hai hi nahi).

```java UpperBoundDemo.java run
public class UpperBoundDemo {
    static int lower(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    static int upper(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // first and last occurrence of 2 in {1, 2, 2, 2, 4}
        int[] a = {1, 2, 2, 2, 4};
        int first = lower(a, 2);
        int up = upper(a, 2);
        int last = up - 1;
        System.out.println(up);
        System.out.println(first);
        System.out.println(last);
    }
}
```

**Expected output**

```output
4
1
3
```

> Yaad rakho: binary search sirf sorted array par sach bolta hai. Exact miss `-1` hai, aur lower/upper bound mein `hi` length se shuru hota hai kyunki fit ant ke baad bhi ho sakti hai.

Dono programs ko ek template mat bana lena, kyunki `hi` aur loop condition alag hain—yahan `mid - 1` pehli fit ko mita sakta hai.

## Dry run

`{1, 3, 5, 7, 9}` par `7` index `3` par milta hai aur `4` par `-1` aata hai. `{1, 2, 2, 4}` mein `2` ka lower bound `1` aur `3` ka `3` hai; `{1, 2, 2, 2, 4}` mein `2` ka upper bound `4`, first `1`, aur last `3` hai.

## Common mistakes

- Unsorted row pe search karna. Unsorted window ka aadha hissa safe discard nahi hai.
- (lo + hi) / 2 jab lo aur hi bade hon. Sum division se pehle overflow ho sakta hai.
- Exact-match loop mein hi = mid rakhna, jo usi mid pe ghoom sakta hai.
- Dono windows ko milana. Exact match lo <= hi use karta hai. Lower bound lo < hi use karta hai aur lo lautaata hai.

## Summary

- **1. Half the array.** Har step window ko lagbhag aadha kar deta hai.
- **2. Find the value.** Exact search ka kaam hai: yeh value kis index pe hai?
- **3. Lower & upper bound.** Lower bound (`a[mid] < target`) pehla `>= target` index deta hai, upper bound (`a[mid] <= target`) pehla `> target` index deta hai, aur dono milkar `first = lower` aur `last = upper - 1` banate hain.
- Binary search sirf sorted array par sach bolta hai. Exact miss `-1` hai, aur lower/upper bound mein `hi` length se shuru hota hai kyunki fit ant ke baad bhi ho sakti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Array unsorted ho to beech se right phenkna galat kyun ho sakta hai? Ek chhota counterexample do.

:::answer
**Jawab:** haan, galat ho sakta hai. Counterexample: `7, 1, 9, 3, 5` mein beech `9` hai, aur target `5` uske right pe hai. Kyunki `5 < 9`, binary search right half (`3, 5`) ko phenk kar left (`7, 1`) mein dhoondhta hai aur `-1` de deta hai, jabki `5` index `4` par maujood hai.

```java Dsa06Q1.java run
public class Dsa06Q1 {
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
        // middle is 9, target 5 < 9 so binary search drops the right half and misses 5
        int[] a = {7, 1, 9, 3, 5};
        System.out.println(a[a.length / 2]);
        System.out.println(a[4]);
        System.out.println(search(a, 5));
    }
}
```

**Expected output**

```output
9
5
-1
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

3. Array `2, 4, 6, 8, 10` par target `8` ke liye pehla `mid` `6` kyun dekhta hai, aur `lo` uske baad `3` kyun hota hai?

:::answer
**Jawab:** pehla `mid` index `2` hai, value `6`. `6 < 8` hai, isliye `lo` `mid + 1` ban ke `3` hota hai. Array `2, 4, 6, 8, 10`. `lo = 0`, `hi = 4`. `mid = 0 + (4 - 0) / 2 = 2`.

```java Dsa06Q3.java run
public class Dsa06Q3 {
    public static void main(String[] args) {
        // first mid is index 2, value 6, so lo jumps to 3
        int[] a = {2, 4, 6, 8, 10};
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
6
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
Index jagah batata hai (`7` index `3` par hai) aur missing par `-1` deta hai, jabki value caller ke paas pehle se hoti hai.
:::

:::qa
Lower bound duplicates pe exact search se behtar jawab kab deta hai?
---
Jab aapko run ki shuruaat chahiye ho. `{1, 2, 2, 4}` mein pehla `2` index `1` par hai, par exact search `mid` ke hisaab se index `2` bhi de sakta hai.
:::

:::qa
hi = a.length wali jagah ko padhna kyun nahi chahiye?
---
`a[a.length]` array ke bahar hai aur crash karega. `hi` ek half-open edge hai, isliye `lo < hi` par loop rukte hi return karte hain, padhte nahi.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Binary Search](https://leetcode.com/problems/binary-search/) — Easy
2. [Search Insert Position](https://leetcode.com/problems/search-insert-position/) — Easy
3. [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) — Medium
4. [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) — Medium (modified binary search: ek half hamesha sorted hota hai, check karo target kis half mein hai)
5. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — Medium (baad me, Binary Search on Answer ke baad)
6. [Sqrt(x)](https://leetcode.com/problems/sqrtx/) — Easy
