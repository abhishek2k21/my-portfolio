---
title: Two Pointers
slug: two-pointers
section: dsa
description: Sorted line ke dono ends se pair sum, palindrome check, aur same-direction slow/fast pointers.
tags: [two-pointers, pair, palindrome]
---

## Why it matters

Sorted line mein opposite-end two pointers (`i` left se, `j` right se) har pair ko `O(n²)` mein check karne ke bajaye `O(n)` mein pair sum aur palindrome solve karte hain. Yahan hum yeh bhi dekhenge ki unsorted data par yeh kab fail hota hai aur same-direction (`slow`/`fast`) two pointers kaise kaam karte hain.

## Definition

Two pointers do indexes hote hain jo row ya string par ya to opposite ends se shuru hokar ek doosre ki taraf badhte hain (pair sum, palindrome), ya ek hi disha mein alag speed se chalte hain (`slow` writer aur `fast` scout). Sorted pair sum mein left tab right jaata hai jab sum chhota ho aur right tab left aata hai jab sum bada ho, jabki palindrome dono ends ke characters milata hai.

Chhota example: `{1, 2, 4, 7}` aur target `6` mein `1 + 7` bada hai to right andar aata hai, `1 + 4` chhota hai to left aage badhta hai, aur `2 + 4` hit ho jaata hai.

:::diagram
title: Dono siron se target 6
caption: Sorted row 1, 2, 4, 7 hai. 1 + 7 = 8, target 6 se bada, isliye right andar aata hai. Phir 1 + 4 = 5, chhota, isliye left aage badhta hai. 2 + 4 = 6.
lane: i = 1 | 2 | 4 | j = 7
lane: i = 1 | 2 | 4 | j = 4
lane: i = 2 | 4 | j = 4
:::

## Example

Brute matlab pehla slow tarika—yahan nested loop se har pair check karna, jo `O(n²)` sums leta hai. Better matlab steps ginna: sorted order mein har step ek aisa end chhod deta hai jo jawab mein nahi ho sakta. Optimal matlab tight family ka naam bolna, jaise `O(n)` time aur `O(1)` extra space—aur palindrome check bhi bina extra string ke isi `O(n)` shape mein chalta hai.

### 1. Both ends

Pair sum mein dono pointers array ke opposite ends se shuru hote hain, aur beech ke indexes tab tak chhupe rehte hain jab tak koi end unki taraf na badhe.

#### 1.1 Start at the edges

Left pointer `i = 0` par aur right pointer `j = a.length - 1` par rakho; har step par dono mein se kam se kam ek pointer andar aata hai.

#### 1.2 Which side moves

`4 + 2` aur `1 + 4` is call mein alag se check nahi hote, aur unki zaroorat bhi nahi. `2` pehle hi isliye chhoot chuka hai kyunki `2 + 7` sirf `9` tha. `7` us waqt sabse bada available partner tha. Chhota partner sum ko `10` tak nahi le jaata. Yahi sorted order ka faayda hai: jo pair chhota pad gaya, uska left number poori tarah retire ho jaata hai.

```java PairSum.java run
public class PairSum {
    static boolean hasPair(int[] a, int target) {
        int i = 0, j = a.length - 1;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) return true;
            if (sum < target) i++;
            else j--;
        }
        return false;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 4, 7};
        System.out.println(hasPair(a, 6));
        System.out.println(hasPair(a, 10));
    }
}
```

**Expected output**

```output
true
false
```

Pehli line target `6` (`2 + 4`) ke liye `true` aur doosri line target `10` ke liye `false` print karti hai, aur Java `boolean` ko bina quotes ke dikhata hai. Agar doosri line kabhi `true` aa jaaye, to ya to target badla hai ya array sorted nahi raha—yeh method khud sort nahi karta.

### 2. Palindrome

Palindrome mein bhi do ends hote hain, par yahan koi sum nahi banta—har pair ke characters match hone chahiye aur dono pointers hamesha ek saath chalte hain.

#### 2.1 Compare chars

Palindrome ka matlab hai string aage aur peeche dono taraf se same padha jaaye: `level` dono taraf se `l, e, v, e, l` hai, jabki `java` aage se `j` aur peeche se `a` par pehli hi check mein fail ho jaata hai.

`i` index `0` se aur `j` `s.length() - 1` se chalta hai, aur `s.charAt(i) != s.charAt(j)` milte hi method turant `false` return kar deta hai kyunki baaki string dekhne se woh mismatch theek nahi ho sakta.

#### 2.2 Meet in the middle

```java PalindromeCheck.java run
public class PalindromeCheck {
    static boolean isPal(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(isPal("level"));
        System.out.println(isPal("java"));
    }
}
```

**Expected output**

```output
true
false
```

Pehli line `level` ke liye `true` (jahan `l-l` aur `e-e` match hokar `v` beech mein rehta hai) aur doosri `java` ke liye `false` (`j` aur `a` pehli hi check par alag hain) print karti hai—dono `boolean` values hain, pair-sum program ki tarah.

### 3. When this fails

#### 3.1 Unsorted data

Opposite-end pair sum sirf ek bharose par chalta hai: left par bacha hua sabse chhota hai aur right par bacha hua sabse bada. Unsorted array `{8, 2, 1, 5}` aur target `10` par `8 + 5 = 13 > 10` dekhkar `j` left `1` par aata hai; phir `8 + 1 = 9 < 10` par `i` right `2` par jaata hai aur `8` retire ho jaata hai; ant mein `2 + 1 = 3 < 10` par loop khatam hokar `false` deta hai, jabki `8 + 2 = 10` maujood tha. Unsorted data par pehle sort karo (agar index nahi chahiye) ya `HashMap` (Hashing chapter) use karo.

### 4. Same-direction two pointers

#### 4.1 Slow and fast scout

Zaroori nahi ki do pointers hamesha opposite ends se aayein. Same-direction two pointers mein dono left se shuru hote hain: ek `fast` scout har element dekhta hai, aur ek `slow` writer batata hai ki agli valid value kahan rakhni hai—jaise sorted array se duplicates hatana bina extra array banaye.

```java RemoveDupesDemo.java run
public class RemoveDupesDemo {
    static int removeDuplicates(int[] a) {
        if (a.length == 0) return 0;
        int slow = 1;
        for (int fast = 1; fast < a.length; fast++) {
            if (a[fast] != a[fast - 1]) {
                a[slow] = a[fast];
                slow++;
            }
        }
        return slow;
    }
    public static void main(String[] args) {
        // slow tracks where the next unique element lands
        int[] a = {1, 1, 2, 2, 3};
        int len = removeDuplicates(a);
        System.out.println(len);
        for (int i = 0; i < len; i++) System.out.println(a[i]);
    }
}
```

**Expected output**

```output
3
1
2
3
```

## Dry run

`{1, 2, 4, 7}` par target `6` ke liye `1 + 7 = 8`, `1 + 4 = 5`, aur `2 + 4 = 6` (`true`); `10` par `false`. `level` `true` aur `java` `false` deta hai, jabki `RemoveDupesDemo` `{1, 1, 2, 2, 3}` ki unique length `3` (`1, 2, 3`) lautaata hai.

## Common mistakes

- Pair sum ke liye unsorted row pe two pointers. Move rules ko sorted order chahiye.
- Indexes ko cross karke phir bhi a[i] + a[i] jodna. Loop i < j pe rukna chahiye.
- Palindrome mein letters chhodna bina rule ke. Yeh program har character compare karta hai, space ho to use bhi.
- Mismatch ke baad dono ends hilana. Mismatch ka jawab pehle hi false hai.

## Summary

- **1. Both ends.** Sorted pair sum mein dono pointers opposite ends se shuru hote hain: sum chhota ho to `i++`, bada ho to `j--`.
- **2. Palindrome.** Dono ends ke characters match hokar saath chalte hain (`i++`, `j--`); ek mismatch par `false`.
- **3. When this fails.** Opposite-end pair sum ko sorted order chahiye (`{8, 2, 1, 5}` target `10` par `8 + 2` miss karta hai); pehle sort karo ya `HashMap` lo.
- **4. Same-direction pointers.** `fast` scout har element dekhta hai aur `slow` writer batata hai ki agli valid value kahan rakhni hai (jaise in-place duplicate removal).
- **Edge cases.** Khali ya ek-element array mein pair nahi banta (`i < j` rukta hai), barabar numbers ke liye alag indexes chahiye, aur sort karne par purane indexes alag save karne padte hain.

## Practice

1. Array `2, 3, 5, 8, 11` aur target `10` pe kaun si values milti hain, aur pointers wahan tak kaise pahunchte hain?

:::answer
**Jawab:** values `2` aur `8` milti hain. Sum `10` hai. `i` `2` pe hai, `j` `11` pe. `2 + 11 = 13`, target `10` se bada, isliye `j` `8` pe aa jaata hai aur `2 + 8 = 10` hit hota hai.

```java Dsa07Q1.java run
public class Dsa07Q1 {
    public static void main(String[] args) {
        // 2+11 is too big, then 2+8 hits 10
        int[] a = {2, 3, 5, 8, 11};
        int i = 0;
        int j = a.length - 1;
        System.out.println(a[i] + a[j]);
        j--;
        System.out.println(a[i] + a[j]);
        System.out.println(a[i]);
        System.out.println(a[j]);
    }
}
```

**Expected output**

```output
13
10
2
8
```
:::

2. Array `3, 4, 7, 9, 12` aur target `17` pe `3` ko pehle step ke baad kyun chhod dete hain, jabki `3 + 12` abhi `15` hi hai?

:::answer
**Jawab:** `3` isliye chhoot jaata hai kyunki uska sabse bada partner `12` hai aur `3 + 12 = 15` abhi `17` se kam hai. Left pointer `4` par aata hai, jahan `4 + 12 = 16` milta hai.

```java Dsa07Q2.java run
public class Dsa07Q2 {
    public static void main(String[] args) {
        // 3+12 is 15, still short of 17, so 3 is retired
        int[] a = {3, 4, 7, 9, 12};
        int i = 0;
        int j = 4;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[0]);
        System.out.println(a[i] + a[j]);
    }
}
```

**Expected output**

```output
15
3
16
```
:::

3. Array `2, 3, 5, 8, 11` par jab sum target `10` se bada ho to `j` kyun ghatta hai? `i` ko badhane se us sum ka kya hota, array sorted ho to?

:::answer
**Jawab:** `j` isliye ghatta hai kyunki right end bada number hai. `i` badhaoge to sum aur bada ho jaata hai (`3 + 11 = 14`). `j` ko `8` pe lao to `2 + 8 = 10`, sum neeche aata hai.

```java Dsa07Q3.java run
public class Dsa07Q3 {
    public static void main(String[] args) {
        // growing i makes 14, shrinking j makes 10
        int[] a = {2, 3, 5, 8, 11};
        System.out.println(a[0] + a[4]);
        System.out.println(a[1] + a[4]);
        System.out.println(a[0] + a[3]);
    }
}
```

**Expected output**

```output
13
14
10
```
:::

## Interview Q&A

:::qa
Sorted array pe pair sum two pointers se kaise nikalta hai?
---
Left pointer sabse chhote bache hue number pe hota hai aur right pointer sabse bade pe. Dono ka sum target se chhota ho to left aage badhta hai, kyunki naya left number bada hota hai. Sum bada ho to right peeche aata hai, kyunki naya right number chhota hota hai. Sum barabar ho to pair mil gaya.
:::

:::qa
Target 6 wali walk mein pehle 1 aur 7 kyun judte hain?
---
Pointers ends se shuru hote hain, beech se nahi. Isliye pehli jodi `1` aur `7` hai, chahe asli pair `2` aur `4` ho. Unka sum `8` hai, target se bada, isliye `7` hatta hai. Phir `1` aur `4` ka sum `5` hai, target se chhota, isliye `1` hatta hai.
:::

:::qa
Palindrome check sum wale two pointers se alag kaise hai?
---
Palindrome mein har step dono characters ko dekhta hai. Woh barabar hain to `i` badhta hai aur `j` ghatta hai, dono ek saath. Woh alag hain to turant `false`. Yahan "sum chhota hai isliye sirf left badhao" wala faisla hai hi nahi.
:::

:::qa
i aur j ek hi index pe mil jaayein to loop kyun rukta hai?
---
Dono variables us waqt ek hi slot dikha rahe hote hain. Pair ke liye do alag jagah chahiye. `i < j` tootte hi loop khatam hai, chahe sum abhi target se kam ho. Ek number ko do baar jod doge to aap array mein ek extra copy bana rahe ho jo hai nahi.
:::

:::qa
Array sorted na ho to yahi code false kyun de sakta hai jab pair maujood ho?
---
Code yeh maanta hai ki right end sabse bada bacha hua number hai. Sorted line pe yeh sach hai. Unsorted line pe right end sirf aakhri slot hai. Sum bada dikhe aur aap us slot ko hata do, to ho sakta hai wahi slot asli pair ka chhota hissa ho.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium
2. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy (dhyan do: LeetCode wala version non-alphanumeric chars skip karta hai aur case ignore karta hai, jabki is chapter ka `isPal` har character ko seedha compare karta hai)
3. [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) — Medium
4. [3Sum](https://leetcode.com/problems/3sum/) — Medium
5. [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) — Easy
6. [Move Zeroes](https://leetcode.com/problems/move-zeroes/) — Easy
