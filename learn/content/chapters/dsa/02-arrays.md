---
title: Arrays
slug: arrays
section: dsa
description: Prefix se range ka sum, ek step right rotate, aur Kadane ka sabse bada lagatar sum.
tags: [arrays, prefix-sum, rotation]
---

## Why it matters

Array aap pehle bana chuke ho. Slot, index, aur `length` jaan liye hain. DSA mein array sirf storage nahi rehta. Usi line pe sawal aate hain. "Is range ka sum kya hai?" "Poori line ko ek kadam right khiska do." Dono sawal naya rule nahi maangte. Woh purane index ko tez aur safe banate hain.

Is chapter mein teen sawal hain. Prefix ek baar jod ke baad range subtraction kyun ban jaati hai? Right rotate mein last value pehle kyun bachani padti hai? Index kis disha mein chalna chahiye? Fixed size aur off-by-one in programs ko kahan kaat sakte hain?

Examples chhote hain. Pehla array `2, 1, 3, 4` hai. Prefix ka ant `10` hai. Index `1` se `3` tak ka sum `8` hai. Doosra array `1, 2, 3, 4` hai. Right by one ke baad woh `4, 1, 2, 3` banega. Program har slot print nahi karta. Jo line aaye, use poori line se milao. Beech ka number gayab nahi hota. Woh sirf print nahi hota.

## Definition

Array slots ki fixed line hai. English term array hai. Index `0` pehli slot hai. Aakhri legal index `length - 1` hai.

Index `i` pe prefix, `0` se `i` tak ka total hai, dono ends samet. Right rotation by one aakhri value ko index `0` pe laata hai. Baaki ek step right khiskte hain. Kadane ka running sum woh best contiguous stretch hai jo isi index pe khatam hota hai.

Chhota example: `{2, 1, 3}` ka prefix `{2, 3, 6}` hai. Index `1` se `2` ka sum `6 - 2` hai, yaani `4`. `2` range se pehle ka total hai.

:::diagram
title: Index 0 pehli slot hai
caption: Paanch values ek array mein hain. Slot 0 mein 4 hai. Length 5 hai, isliye aakhri legal index 4 hai. Index 5 array ke bahar hai.
lane: [0] 4 | [1] 7 | [2] 3 | [3] 8 | [4] 5
:::

## Example

Brute matlab pehla slow tarika. Yahan brute har range ko naye loop se jodta hai, isliye line baar baar padhti hai. Better matlab aap steps gino. Prefix ek baar likho, phir har range ek subtraction hai. Optimal matlab tight family ka naam, jaise `O(1)` query jab array badalta nahi. Build `O(n)` hai. Doosra array sahi rotate hai, par extra space leta hai. Optimal in-place walk last value bacha ke end se chalta hai. Kadane ek pass mein best stretch rakhta hai.

### 1. Prefix sums

Har baar range ko shuru se jodna mehnga ho jaata hai. Prefix us jod ko pehle se rakh leta hai. Ek slot yaad rakhta hai ki yahan tak ka total kya hai.

#### 1.1 Build the prefix

```text
pre[0] = a[0];
pre[i] = pre[i - 1] + a[i];
```

#### 1.2 A range sum

```java PrefixSum.java run
public class PrefixSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        int sum = pre[3] - pre[0];
        System.out.println(pre[3]);
        System.out.println(sum);
    }
}
```

**Expected output**

```output
10
8
```

### 2. Rotate

Right rotate by one ka matlab hai har value ek index aage chali jaaye. Aakhri slot front pe aa jaati hai. Array ki length nahi badalti. Sirf values ghoomti hain.

#### 2.2 Index movement

```text
last = a[length - 1]
a[i] = a[i - 1]    // i end se 1 tak
a[0] = last
```

```java RotateRight.java run
public class RotateRight {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3, 4};
        int last = a[a.length - 1];
        for (int i = a.length - 1; i > 0; i--) a[i] = a[i - 1];
        a[0] = last;
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
4
1
3
```

#### 4.1 The running sum

Ungli se chalo.

`1` aata hai. `-2 + 1` hai `-1`. Akela `1` bada hai. `cur` ban ke `1`. `best` bhi `1`. Purana negative hissa chhoot gaya.

`-3` aata hai. `1 + -3` hai `-2`. Akela `-3` usse chhota hai. `cur` ban ke `-2`. `best` `1` pe rukta hai.

`4` aata hai. `-2 + 4` hai `2`. Akela `4` bada hai. `cur` ban ke `4`. `best` ban ke `4`. Naya hissa yahin se shuru hua.

`-1` aata hai. `4 + -1` hai `3`. Akela `-1` chhota hai, isliye hissa toota nahi. `cur` hai `3`. `best` abhi `4` hai.

`2` aata hai. `3 + 2` hai `5`. `cur` aur `best` dono `5`.

`1` aata hai. `5 + 1` hai `6`. `cur` aur `best` dono `6`. Yeh window `4, -1, 2, 1` hai.

`4` aata hai. `1 + 4` hai `5`. `cur` hai `5`. `best` `6` se chhota hai, isliye `6` hi rehta hai.

Khali array is method ke liye allowed nahi hai. `a[0]` padhte hi program gir jaayega. Caller ko pehle length check karni chahiye. Ek element pe loop chalti hi nahi. Woh element hi best hai, chahe woh negative ho.

#### 4.2 All negative, and a zero

Teesra sample `{0}` hai. Loop nahi chalti. Print `0` hai. Zero ek valid subarray hai. Woh na to positive window ko har baar beat karta hai, na all-negative rule ko todta hai.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is this stretch, best is the winner so far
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
        System.out.println(maxSum(new int[]{0}));
    }
}
```

**Expected output**

```output
6
-1
0
```

> Yaad rakho: har index pe ya to purana sum jodo, ya yahin se naya hissa shuru karo. `best` kabhi chhote `cur` ki wajah se neeche nahi aata. Khali array pe `a[0]` mat padhna.

## Dry run

2, 1, 3, 4 se shuru karo. Prefix slot 0 hai 2. Slot 1 hai 3. Slot 2 hai 6. Slot 3 hai 10, yahi pehli line hai. Index 1 se 3 tak ka range 10 minus prefix 0 hai, yaani 8, aur 1 + 3 + 4 bhi 8 hai. Rotate sample 1, 2, 3, 4 hai. 4 bachaao, phir peeche chalo: line 4, 1, 2, 3 ban jaati hai. Program index 0, 1, aur 3 print karta hai, isliye 4, phir 1, phir 3 dikhta hai. Chhupa index 2 hai 2. Kadane {-2, 1, -3, 4, -1, 2, 1, -5, 4} pe stretch 4 + -1 + 2 + 1 = 6 rakhta hai. Sab negative {-3, -1, -2} pe -1 rehta hai. Akela 0, 0 print karta hai.

## Common mistakes

- prefix[L - 1] ki jagah prefix[L] ghatana, jis se a[L] gir jaata hai.
- Index 0 ke left dekhna. Jo range 0 se shuru ho, uska jawab seedha prefix[R] hai.
- Left se rotate karna. Pehli likhai agle original value ko mita deti hai.
- a[length] padhna. Aakhri legal index length - 1 hai, aur khali array pe Kadane ka slot 0 hai hi nahi.

## Summary

- **Prefix.** Ek baar jodo. Range `L` se `R` ka sum `pre[R] - pre[L - 1]` hai. `L = 0` pe seedha `pre[R]` hai.
- **Rotate.** Last value pehle bachaao. Shift end se shuru karo, taaki original value overwrite na ho.
- **Bounds.** Index `0` pehli slot hai. Aakhri legal index `length - 1` hai. `a[length]` array ke bahar hai.
- **Kadane.** Har index pe purana sum jodo, ya yahin se naya hissa shuru karo. `best` chhote `cur` se neeche nahi aata.
- **Edges.** Khali array pe `a[0]` mat padhna. Sab negative ho to sabse bada number hi best hai. Akela `0` valid hai.

## Practice

1. Array `2, 1, 3, 4` pe `pre[2]` kitna hai, aur woh kaun se indexes ka sum hai?

:::answer
**Jawab:** `pre[2]` `6` hai. Woh indexes `0`, `1`, aur `2` ka sum hai: `2 + 1 + 3`. `a = {2, 1, 3, 4}`. `pre[0]` seedha `2` hai. `pre[1] = 2 + 1 = 3`. `pre[2] = 3 + 3 = 6`.

```java Dsa02Q1.java run
public class Dsa02Q1 {
    public static void main(String[] args) {
        // prefix at index 2 covers slots 0, 1, and 2
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[2]);
        System.out.println(a[0] + a[1] + a[2]);
    }
}
```

**Expected output**

```output
6
6
```
:::

2. Indexes `1` se `3` ka sum `pre[3] - pre[0]` kyun hai? `pre[3] - pre[1]` galat kyun hai?

:::answer
**Jawab:** `8` sahi hai. `pre[3] - pre[1]` `7` deta hai, woh galat hai. Prefix: `2, 3, 6, 10`. Range indexes `1` se `3` values `1, 3, 4` hain, seedha jod `8`. `pre[3]` poori line `10` hai.

```java Dsa02Q2.java run
public class Dsa02Q2 {
    public static void main(String[] args) {
        // subtract the slot before the range, not the range start
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[3] - pre[0]);
        System.out.println(pre[3] - pre[1]);
    }
}
```

**Expected output**

```output
8
7
```
:::

3. Prefix ka loop `i = 0` se kyun nahi chalna chahiye?

:::answer
**Jawab:** `i = 0` se loop `pre[-1]` maangta hai, woh slot hai hi nahi. Sahi shuruaat: `pre[0] = a[0] = 2`, phir `i` `1` se. `pre[1] = 2 + 1 = 3`, `pre[2] = 3 + 3 = 6`, `pre[3] = 6 + 4 = 10`.

```java Dsa02Q3.java run
public class Dsa02Q3 {
    public static void main(String[] args) {
        // seed index 0 by hand, then add from index 1
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[0]);
        System.out.println(pre[1]);
        System.out.println(pre[2]);
        System.out.println(pre[3]);
    }
}
```

**Expected output**

```output
2
3
6
10
```
:::

## Interview Q&A

:::qa
Prefix sum simple loop se behtar kab hai?
---
Jab same array pe kai ranges poochi jaayein. Build ek baar `O(n)` mein ho jaati hai. Har range uske baad ek subtraction hai. Bina prefix ke har range apna loop chalati hai. Sau lambi ranges poori list ko sau baar padh sakti hain. Ek hi chhoti range pe jeet chhoti hai.
:::

:::qa
pre[R] - pre[L] kab sahi hota hai, aur kab nahi?
---
Is chapter ka `pre[i]` index `0` se `i` tak ka sum hai, `i` samet. Range `L` se `R` chahiye to left ka extra hissa `0` se `L - 1` tak hai. Use `pre[L - 1]` se hatao. `pre[L]` khud `a[L]` ko rakh chuka hota hai. Use hatane se range ki shuru ki value bhi chali jaati hai.
:::

:::qa
Right rotate mein loop ko end se kyun chalana chahiye?
---
Har step left ki value ko right slot mein likhta hai. Right slot ki purani value pehle safe honi chahiye. End se chalne pe woh value ya to aur right ja chuki hoti hai, ya `last` mein padi hoti hai. Left se chalne pe pehli likhai agle slot ka original mita deti hai.
:::

:::qa
Rotate ke liye doosra array kab theek hai?
---
Jab extra space allowed ho aur code seedha chahiye ho. Naye array mein index `(i + 1) % length` likh sakte ho. Purana array safe rehta hai. Padhna aasaan hota hai, kyunki aap overwrite ka darr nahi rakhte. Jab interviewer `O(1)` extra space bole, tab wahi ek `last` wala tareeka chahiye.
:::

:::qa
Output mein kuch indexes hi kyun print hote hain?
---
Taaki aap poori line khud banao, sirf aankh se output na utha lo. Prefix wala program ant ka total aur ek range dikhata hai, beech ke `pre[1]` aur `pre[2]` nahi. Rotate wala program `a[0]`, `a[1]`, aur `a[3]` dikhata hai. `a[2]` chhupa rehta hai. Aapko pata hona chahiye ki chhupa hua slot bhi sahi hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) — Easy
2. [Rotate Array](https://leetcode.com/problems/rotate-array/) — Medium
3. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Medium
4. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
5. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
6. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) — Medium
