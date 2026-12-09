---
title: Two Pointers
slug: two-pointers
section: dsa
description: Sorted line ke dono ends se pair sum, aur palindrome check.
tags: [two-pointers, pair, palindrome]
---

## Why it matters

Do numbers ek line mein hain, aur woh line sorted hai. Chhota left pe. Bada right pe. Seedha tarika har number ko har doosre number se jodna hai. Woh kaam karta hai, lekin same region ko baar baar chhuta hai. Two pointers is kaam ko ek walk bana dete hain. Ek index left end pe hai. Doosra right end pe hai. Dono beech ki taraf aate hain. Har step pe ek index chhoot jaata hai.

Is chapter mein teen sawal hain. Sorted array pe dono ends se pair ka sum kaise check hota hai? Kaun sa pointer hilta hai? Palindrome pe wahi do ends characters pe kaise lagte hain? Yeh sum wala rule kab toot jaata hai, jab data sorted nahi hota?

Yahan pointer ka matlab memory address nahi hai. Yahan pointer ek index hai. `i` ek jagah dikhata hai. `j` doosri jagah dikhata hai.

## Definition

Two pointers do indexes hain. English term two pointers hai. Woh ek sorted row pe hote hain, ya ek string pe. Aksar ulta ends se shuru hote hain aur ek doosre ki taraf badhte hain.

Pair sum mein left index tab right jaata hai jab sum chhota ho. Right index tab left jaata hai jab sum bada ho. Palindrome pointer un ends ke characters ko milata hai.

Chhota example: `{1, 2, 4, 7}` aur target `6`. `1 + 7` bada hai, right andar aata hai. `1 + 4` chhota hai, left aage badhta hai. `2 + 4` hit hai.

:::diagram
title: Dono siron se target 6
caption: Sorted row 1, 2, 4, 7 hai. 1 + 7 = 8, target 6 se bada, isliye right andar aata hai. Phir 1 + 4 = 5, chhota, isliye left aage badhta hai. 2 + 4 = 6.
lane: i = 1 | 2 | 4 | j = 7
lane: i = 1 | 2 | 4 | j = 4
lane: i = 2 | 4 | j = 4
:::

## Example

Brute matlab pehla slow tarika. Yahan brute har pair check karta hai. Woh nested loop hai, `O(n²)` sums. Better matlab aap steps gino. Sorted order mein har step ek aisa end phenkta hai jo jawab mein nahi ho sakta. Optimal matlab tight family ka naam, jaise `O(n)` time aur `O(1)` extra space. Palindrome check wahi optimal shape hai. `O(n)` character compares, aur koi extra string nahi.

### 1. Both ends

Pair sum mein dono pointers array ke do ends se shuru hote hain. Beech ke indexes tab tak chhupe rehte hain jab tak koi end unki taraf na aaye.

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

Pehli line target `6` hai, isliye `true`. Doosri line target `10` hai, isliye `false`. Java `boolean` ko quotes ke bina print karta hai. Array `1, 2, 4, 7` mein pair `2 + 4` hai, aur `10` ka koi pair nahi hai. Agar doosri line `true` aa jaye, to ya to target badal gaya hai, ya array ka order sorted nahi raha. Method khud sort nahi karta.

### 2. Palindrome

Palindrome pe bhi do ends hain. Farq yeh hai ki yahan sum nahi banta. Yahan do characters ki jodi match honi chahiye, aur dono pointers hamesha saath chalte hain.

#### 2.1 Compare chars

Palindrome ka matlab hai string aage se padho ya peeche se, characters same order mein aayein. `level` aage se `l`, `e`, `v`, `e`, `l` hai. Peeche se bhi wahi paanch characters hain. `java` aage se `j` se shuru hoti hai aur peeche se `a` se shuru hoti hai. Pehli jodi hi alag hai.

`i` index `0` se chalta hai. `j` `s.length() - 1` se chalta hai. `charAt` us index ka `char` deta hai. `s.charAt(i) != s.charAt(j)` ka matlab hai yeh do jagah same letter nahi hain. Ek mismatch kaafi hai. Method usi waqt `false` return kar deta hai. Baaki string dekhne se woh mismatch theek nahi hota, isliye aage compare karna bekaar hai.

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

Pehli line `level` hai, isliye `true`. Doosri line `java` hai, isliye `false`. `level` palindrome hai kyunki uske ends `l` se `l` aur phir `e` se `e` milte hain, aur beech ka `v` akela reh jaata hai. `java` palindrome nahi hai kyunki `j` aur `a` pehli hi check pe alag hain. Dono lines `boolean` hain, pair sum wale program ki tarah. Sawal badal gaya hai, print ka type nahi.

## Dry run

Row {1, 2, 4, 7} hai. Target 6 shuru mein 1 + 7 = 8 hai, jo bada hai, isliye right index 4 pe aata hai. Phir 1 + 4 = 5 chhota hai, isliye left index 2 pe aata hai. Phir 2 + 4 = 6, aur method true lautaata hai. Target 10 indexes ke milne se pehle equal sum nahi banata, isliye doosri line false hai. level dono ends se match karta hai aur true print karta hai. java pehli compare pe fail hota hai, j aur a, aur false print karta hai.

## Common mistakes

- Pair sum ke liye unsorted row pe two pointers. Move rules ko sorted order chahiye.
- Indexes ko cross karke phir bhi a[i] + a[i] jodna. Loop i < j pe rukna chahiye.
- Palindrome mein letters chhodna bina rule ke. Yeh program har character compare karta hai, space ho to use bhi.
- Mismatch ke baad dono ends hilana. Mismatch ka jawab pehle hi false hai.

## Summary

- **1. Both ends.** Pair sum mein dono pointers array ke do ends se shuru hote hain.
- **2. Palindrome.** Yahan do characters ki jodi match honi chahiye, aur dono pointers hamesha saath chalte hain.
- **3. When this fails.** Dono ends ka sum tab ek honest walk hai jab aap har step pe yeh keh sako: left pe bacha hua sabse chhota hai, right pe bacha hua sabse bada hai.
- pair sum ke two pointers tab sahi chalte hain jab array sorted ho. Left tab badhta hai jab sum chhota ho, right tab ghatta hai jab sum bada ho. Palindrome pe dono ends ke characters milte hain, aur ek mismatch poori string ko false kar deta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Array `1, 2, 4, 7` aur target `6` pe kaun si values milti hain, aur pointers wahan tak kaise pahunchte hain?

:::answer
**Jawab:** values `2` aur `4` milti hain. Sum `6` hai. `i` `1` pe hai, `j` `7` pe. `1 + 7 = 8`, target `6` se bada, isliye `j` `4` pe aa jaata hai.

```java Dsa07Q1.java run
public class Dsa07Q1 {
    public static void main(String[] args) {
        // 1+7 is too big, 1+4 is too small, 2+4 hits
        int[] a = {1, 2, 4, 7};
        int target = 6;
        int i = 0;
        int j = a.length - 1;
        System.out.println(a[i] + a[j]);
        j--;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[i] + a[j]);
        System.out.println(a[i]);
        System.out.println(a[j]);
    }
}
```

**Expected output**

```output
8
5
6
2
4
```
:::

2. Target `10` pe `1` ko pehle step ke baad kyun chhod dete hain, jabki `1 + 7` abhi `8` hi hai?

:::answer
**Jawab:** `1` isliye chhoot jaata hai kyunki uska sabse bada partner `7` hai aur `1 + 7 = 8` abhi `10` se kam hai. Pehli line `8` hai. Left pointer aage badhta hai, `1` peeche reh jaata hai.

```java Dsa07Q2.java run
public class Dsa07Q2 {
    public static void main(String[] args) {
        // 1+7 is 8, still short of 10, so 1 is retired
        int[] a = {1, 2, 4, 7};
        int i = 0;
        int j = 3;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[0]);
        System.out.println(a[i] + a[j]);
    }
}
```

**Expected output**

```output
8
1
9
```
:::

3. Sum target se bada ho to `j` kyun ghatta hai? `i` ko badhane se us sum ka kya hota, array sorted ho to?

:::answer
**Jawab:** `j` isliye ghatta hai kyunki right end bada number hai. `i` badhaoge to sum aur bada ho jaata hai. Target `6` pe `1 + 7 = 8`, yeh zyada hai. `j` ko `4` pe lao to `1 + 4 = 5`, sum neeche aata hai.

```java Dsa07Q3.java run
public class Dsa07Q3 {
    public static void main(String[] args) {
        // growing i makes 9, shrinking j makes 5
        int[] a = {1, 2, 4, 7};
        System.out.println(a[0] + a[3]);
        System.out.println(a[1] + a[3]);
        System.out.println(a[0] + a[2]);
    }
}
```

**Expected output**

```output
8
9
5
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
2. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy
3. [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) — Medium
4. [3Sum](https://leetcode.com/problems/3sum/) — Medium
5. [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) — Easy
6. [Move Zeroes](https://leetcode.com/problems/move-zeroes/) — Easy
