---
title: Bit Manipulation
slug: bit-manipulation
section: dsa
description: AND, OR, XOR, shifts, counting set bits, and the power-of-two test.
tags: [bits, xor, shift]
---

## Why it matters

Bit `0` ya `1` hota hai. Java ka `int` aise bits ki ek line hai. Aap abhi tak `int` ko poora number samajh kar jodte aur ghatate rahe. Is chapter mein us number ke andar ki line dikhegi. Operators `AND`, `OR`, `XOR`, aur shift us line pe kaam karte hain, decimal ke jod pe nahi.

Abhishek, do chhote numbers kaafi hain. `5` ki bits `101` hain. `3` ki bits `011` hain. Neeche sirf wahi bits likhta hoon jo matter karti hain. `int` mein aur bits bhi hoti hain, woh is pair mein `0` hain. In do lines se `AND` ki value `1` banti hai, `OR` ki `7`, aur `XOR` ki `6`. `1 << 3` ki value `8` hai. Yeh chaar numbers BitOps ki chaar lines hain.

Doosri file do kaam karti hai. `13` ki bits `1101` hain, isliye set bits ki ginti `3` hai. Set bit ka matlab woh bit hai jo `1` hai. `8` power of two hai, `6` nahi hai. Power of two wale number mein ek hi bit `1` hota hai. Test `n > 0` aur `n & (n - 1)` ko milakar chalta hai.

## Definition

Bit int ke binary form mein 0 ya 1 hai. AND, jise & likhte hain, bit tab rakhta hai jab dono sides pe ho. OR, jise | likhte hain, bit tab rakhta hai jab kisi ek side pe ho. XOR, jise ^ likhte hain, bit tab rakhta hai jab sides alag hon. Left shift, 1 << k, ek bit ko k jagah khiskata hai aur overflow na ho to 2^k se multiply karta hai. n & 1 aakhri bit hai. n & (n - 1) sabse neeche wali set bit hataata hai, aur positive power of two ek aise clear ke baad zero ban jaati hai.

## Example

Brute force number ko binary string bana ke characters ginta hai. Better loop number ko shift karta hai aur n & 1 jodta hai, jo O(bits) hai aur string nahi leta. Optimal power-of-two test ek expression hai, n > 0 && (n & (n - 1)) == 0, jo O(1) hai. Yahi bit tricks scan ki jagah tab aati hain jab sawal parity, lowest set bit, ya missing number ka ho jo XOR mein cancel ho jaaye.

#### 1.1 AND OR XOR on 5 and 3

Teen columns socho, left se right, values `4`, `2`, aur `1`.

`5` hai `1 0 1`.

`3` hai `0 1 1`.

#### 1.2 A left shift

`main` chaar prints karti hai, isi order mein: `5 & 3`, `5 | 3`, `5 ^ 3`, aur `1 << 3`. Chaar lines `1`, `7`, `6`, `8` hain.

```java BitOps.java run
public class BitOps {
    public static void main(String[] args) {
        // lesson sample
        System.out.println(5 & 3);
        System.out.println(5 | 3);
        System.out.println(5 ^ 3);
        System.out.println(1 << 3);
    }
}
```

**Expected output**

```output
1
7
6
8
```

#### 2.2 Shift right

Loop tab tak chalti hai jab tak `n > 0`. Har chakkar do kaam karta hai. Aakhri bit count mein jodo. Phir `n` ko right shift karo. Jab `n` zero ho jaye, koi set bit bacha nahi.

`13` ka poora trace yeh hai.

`n = 13`, bits `1101`. `13 & 1 = 1`. Count `1`. Shift ke baad `n = 6`, bits `110`.

`n = 6`. `6 & 1 = 0`. Count `1` hi rehta hai. Shift ke baad `n = 3`, bits `11`.

`n = 3`. `3 & 1 = 1`. Count `2`. Shift ke baad `n = 1`.

`n = 1`. `1 & 1 = 1`. Count `3`. Shift ke baad `n = 0`.

`n > 0` ab false hai. Method `3` return karti hai. `1101` mein teen set bits the. Trace unhi teen `1` ko ek ek karke mila.

`BitCount.java` mein yeh loop `bits` method hai. Usi class mein `powerOfTwo` bhi hai. Poori file section 3 ke baad hai, taaki dono methods ek saath dikhen. Output ki pehli line `bits(13)` hai, yaani `3`.

Zero pe loop chalti hi nahi, count `0` rehta hai. Zero mein koi set bit nahi. Negative number is method ka topic nahi hai. Loop `n > 0` maanti hai. Demo `13` bhejta hai, jo positive hai.

#### 3.1 One bit is on

Demo do calls print karta hai. `powerOfTwo(8)` true hai. `powerOfTwo(6)` false hai. Pehli line alag se `bits(13)` ki `3` hai. Teen lines isi order mein aati hain.

#### 3.2 n and n-1

Ek hi `1` ko test karne ka chhota hisaab `n & (n - 1)` hai. Result `0` ho, aur `n` positive ho, to number power of two hai. `8` pe yeh kaise chalta hai, columns se dekho.

```java BitCount.java run
public class BitCount {
    static int bits(int n) {
        int c = 0;
        while (n > 0) {
            c += n & 1;
            n >>= 1;
        }
        return c;
    }
    static boolean powerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(bits(13));
        System.out.println(powerOfTwo(8));
        System.out.println(powerOfTwo(6));
    }
}
```

**Expected output**

```output
3
true
false
```

> Yaad rakho: `5` ki bits `101` hain aur `3` ki bits `011` hain. `AND` wahan `1` rakhta hai jahan dono `1` hon. Power of two mein ek hi bit `1` hota hai, isliye `n & (n - 1)` zero hota hai.
## Dry run

5 binary mein 101 hai aur 3 hai 011. AND beech wala 1 rakhta hai, isliye 5 & 3, 1 print karta hai. OR har 1 rakhta hai, isliye 5 | 3, 7 print karta hai. XOR dono ends rakhta hai, isliye 5 ^ 3, 6 print karta hai. 1 << 3 hai 8. bits(13) 1101 ke ones ginta hai, jo 3 hain. 8 hai 1000, ek bit, isliye power test true print karta hai. 6 hai 110, do bits, isliye test false print karta hai.

## Common mistakes

- && likhna jab bit operator & chahiye tha. Yeh alag operations hain.
- 0 ko power of two kehna. Test n > 0 maangta hai.
- 1 ko sign bit mein shift karke result ko simple positive multiply maan lena.
- Negative int pe bina plan ke while n != 0 chalana. Is chapter ka bit count while n > 0 chalta hai, isliye woh non-negative values ke liye hai.

## Summary

- **1. Bitwise ops.** `4` bit value `100` hai, `1` bit value `001` hai.
- **2. Count set bits.** Set bit woh jagah hai jahan `1` pada hai.
- **3. Power of two.** Power of two woh positive number hai jise aap `1` se double karte hue bana sako.
- `5` ki bits `101` hain aur `3` ki bits `011` hain. `AND` wahan `1` rakhta hai jahan dono `1` hon. Power of two mein ek hi bit `1` hota hai, isliye `n & (n - 1)` zero hota hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `5` ki bits `101` aur `3` ki bits `011` hain. `&`, `|`, aur `^` ka decimal jawab kya hai?

:::answer
**Jawab:** `&` ka jawab `1` hai, `|` ka `7`, aur `^` ka `6`. `5` hai `101`, `3` hai `011`. `&` sirf last column mein dono `1` hain, `001` yaani `1`. `|` teeno columns mein kisi na kisi pe `1` hai, `111` yaani `7`.

```java Dsa22Q1.java run
public class Dsa22Q1 {
    public static void main(String[] args) {
        // 101 and 011, column by column
        System.out.println(5 & 3);
        System.out.println(5 | 3);
        System.out.println(5 ^ 3);
    }
}
```

**Expected output**

```output
1
7
6
```
:::

2. `1 << 3` ke teen moves likho: `1` se `2`, phir kaun se numbers, aur aakhri value kya hai?

:::answer
**Jawab:** teen moves `1` se `2`, phir `4`, phir `8` hain. Aakhri value `8` hai. `1` ki bits `0001`. Ek left `0010` jo `2` hai. Doosri `0100` jo `4` hai. Teesri `1000` jo `8` hai.

```java Dsa22Q2.java run
public class Dsa22Q2 {
    public static void main(String[] args) {
        // three left moves: 1, 2, 4, then 8
        int n = 1;
        System.out.println(n);
        n = n << 1;
        System.out.println(n);
        n = n << 1;
        System.out.println(n);
        n = n << 1;
        System.out.println(n);
    }
}
```

**Expected output**

```output
1
2
4
8
```
:::

3. `13` ki bits `1101` kyun hain? Kaun se place values on hain?

:::answer
**Jawab:** `13` ki bits `1101` hain kyunki `8 + 4 + 1 = 13`. On places `8`, `4`, aur `1` hain. `2` off hai. Left se: `8` on, `4` on, `2` off, `1` on. Teen `1` hain. `2` wala column `0` hai, isliye `13` even nahi, odd hai.

```java Dsa22Q3.java run
public class Dsa22Q3 {
    public static void main(String[] args) {
        // 1101 means 8, 4, and 1 are on; 2 is off
        int place8 = 8;
        int place4 = 4;
        int place1 = 1;
        System.out.println(place8);
        System.out.println(place4);
        System.out.println(place1);
        System.out.println(place8 + place4 + place1);
    }
}
```

**Expected output**

```output
8
4
1
13
```
:::

## Interview Q&A

:::qa
5 aur 3 pe AND, OR, aur XOR alag answers kyun dete hain?
---
Bits upar neeche rakho. `5` hai `101`, `3` hai `011`. `AND` sirf us column ko `1` rakhta hai jahan dono `1` hain. Woh sirf aakhri column hai. Result `001`, decimal `1`. `OR` us column ko `1` rakhta hai jahan koi ek bhi `1` ho. Teeno columns `1` ho jaate hain. `111` ki value `7` hai.
:::

:::qa
Left shift number ko double kaise kar deti hai?
---
Left shift har bit ko ek higher place pe le jaati hai. Place value `1`, `2`, `4`, `8` hoti hai. Ek jagah left jaane se har `1` do guna badi place pe chala jaata hai. Right mein `0` bharta hai. `1` ki bits `0001` se `0010` hoti hain, jo `2` hai.
:::

:::qa
Set bits ginte waqt last bit aur right shift saath kyun chalte hain?
---
`n & 1` number ki sirf aakhri bit nikaalta hai. `13 & 1` ki value `1` hai. Usse count badhta hai. Agli bit abhi aakhri jagah pe nahi hai. Use aakhri jagah pe laane ke liye `n >>= 1` hota hai. `1101` ban ke `110`, decimal `6`. Phir wahi do kaam.
:::

:::qa
Power of two ki bits mein kya khaas hota hai?
---
`1`, `2`, `4`, `8`, `16` ki bits mein ek hi `1` hota hai: `1`, `10`, `100`, `1000`, `10000`. Baaki bits `0` hoti hain. Do `1` ho jaayen to number do alag powers ka jod hai. `6` hai `4 + 2`, bits `110`. Woh power of two nahi hai. `8` ek hi `1` hai, isliye `powerOfTwo(8)` true hai.
:::

:::qa
n aur n-1 ka AND power of two ko zero kyun banata hai?
---
`1` ghatane se borrow sabse daayen wale `1` tak jaata hai. Woh `1` `0` ban jaata hai. Uske neeche wale `0` `1` ban jaate hain. Uske left wale bits nahi badalte. Agar left mein aur koi `1` hai, woh `n` aur `n - 1` dono mein rehta hai. `AND` zero nahi hota.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Single Number](https://leetcode.com/problems/single-number/) — Easy
2. [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) — Easy
3. [Counting Bits](https://leetcode.com/problems/counting-bits/) — Easy
4. [Reverse Bits](https://leetcode.com/problems/reverse-bits/) — Easy
5. [Missing Number](https://leetcode.com/problems/missing-number/) — Easy
6. [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) — Medium
7. [Power of Two](https://leetcode.com/problems/power-of-two/) — Easy
