---
title: Bit Manipulation
slug: bit-manipulation
section: dsa
description: AND, OR, XOR, shifts, counting set bits, and the power-of-two test.
tags: [bits, xor, shift]
---

## Why it matters

Bit `0` ya `1` hota hai, aur Java ka `int` aisi bits ki ek line hai. Ab tak aap `int` ko poora number samajh kar jodte rahe, lekin is chapter mein us number ke andar ki bit line dikhegi jahan `AND`, `OR`, `XOR`, aur shift seedhe kaam karte hain.

Do chhote numbers kaafi hain: `5` ki bits `101` aur `3` ki `011` hain (baki extra bits is pair mein `0` hain). In dono se `AND` `1`, `OR` `7`, `XOR` `6`, aur `1 << 3` `8` milta hai—yahi chaar `BitOps` ke outputs hain.

Doosri file do kaam karti hai: `13` ki bits `1101` hain isliye set bits (jo `1` hain) ki ginti `3` hai, aur `8` power of two hai jabki `6` nahi hai. Power of two mein sirf ek bit `1` hota hai, jise `n > 0` aur `n & (n - 1) == 0` se check karte hain. Asli kaam mein flag ya parity check isi line se nikalte hain.

## Definition

Bit ek `int` ke binary form mein `0` ya `1` hota hai. AND (`&`) bit tab rakhta hai jab dono sides par `1` ho, OR (`|`) tab rakhta hai jab kisi ek side par `1` ho, aur XOR (`^`) tab rakhta hai jab dono sides alag hon. `n & 1` aakhri bit deta hai, aur `n & (n - 1)` sabse neeche wali set bit hataata hai—jisse positive power of two ek hi baar mein `0` ban jaati hai. Chhota example `5 & 3` hai, jiska jawab `1` hai.

## Example

Brute force number ko binary string bana kar characters ginta hai. Better loop number ko right shift karta hai aur `n & 1` jodta hai, jo bina string banaye `O(bits)` mein chalta hai. Optimal power-of-two test ek `O(1)` expression hai: `n > 0 && (n & (n - 1)) == 0`. Yahi bit tricks parity, lowest set bit, ya XOR se missing number nikaalne mein loop ki jagah leti hain.

#### 1.1 AND OR XOR on 5 and 3

Left se right place values `4`, `2`, aur `1` hain, isliye `5` `1 0 1` aur `3` `0 1 1` hai. AND sirf us column mein `1` rakhta hai jahan dono `1` hon (aakhri column), jisse `001` (`1`) milta hai. OR wahan `1` rakhta hai jahan koi ek bhi `1` ho, jisse `111` (`7`) banta hai. XOR alag columns rakhta hai—pehle se `4`, beech se `2`, aakhri se `0`—jisse `4 + 2 = 6` milta hai.

#### 1.2 A left shift and core bit ops

Left shift bit ko higher place par le jaati hai: `1` se teen moves `2`, `4`, phir `8` par jaate hain, isliye `1 << 3` `8` hota hai. `main` `5 & 3`, `5 | 3`, `5 ^ 3`, aur `1 << 3` print karta hai.

| Operator | Naam | Kaam |
|---|---|---|
| `&` | AND | Dono `1` hon to `1` |
| `\|` | OR | Koi ek `1` ho to `1` |
| `^` | XOR | Dono alag hon to `1` (`x ^ x = 0`, `x ^ 0 = x`) |
| `~` | NOT | Har bit palat deta hai |
| `<<` | Left shift | Bits left sarkata hai, right mein `0` |
| `>>` | Signed right shift | Right sarkata hai, left mein sign bit rakhta hai |
| `>>>` | Unsigned right shift | Right sarkata hai, left mein hamesha `0` bharta hai |

XOR identities (`x ^ x = 0`, `x ^ 0 = x`, aur order ka farak na padna) pairs ko cancel karke akela number nikaalne mein kaam aati hain.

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

#### 2.1 Unsigned shift right (`>>>`)

Loop tab tak chalta hai jab tak `n != 0`: har step mein aakhri bit (`n & 1`) count mein judta hai aur phir `n` unsigned right shift (`n >>>= 1`) hota hai, jo left mein hamesha `0` bharta hai. Agar `>>` use karte to negative number par sign bit `1` baar-baar aata aur loop kabhi nahi rukta; `>>>` se `-1` ke saare `32` bits ginkar `32` milta hai (yahi "Number of 1 Bits" problem maangta hai).

`13` (`1101`) par `13 & 1 = 1` (count `1`, `n = 6`), `6 & 1 = 0` (count `1`, `n = 3`), `3 & 1 = 1` (count `2`, `n = 1`), aur `1 & 1 = 1` (count `3`, `n = 0`) hokar loop `3` set bits ke saath rukta hai. Zero par loop chalta hi nahi.

#### 3.1 One bit is on

`1`, `2`, `4`, `8`, `16` ki bits mein sirf ek `1` hota hai, lekin agar do `1` hon to number do alag powers ka jod hota hai: `6` (`4 + 2`, bits `110`) power of two nahi hai, jabki `8` (`1000`) mein ek hi `1` hai, isliye `powerOfTwo(8)` true aur `powerOfTwo(6)` false aata hai (pehli line `bits(13)` ka `3` print karne ke baad).

#### 3.2 n and n-1

`1` ghatane se sabse daayen wala `1` zero ho jaata hai, isliye agar left mein koi aur `1` bacha ho to AND zero nahi hota. `8` (`1000`) & `7` (`0111`) zero hai, jabki `6` (`110`) & `5` (`101`) `4` deta hai. Test `n > 0` bhi maangta hai kyunki `0` power of two nahi hai.

```java BitCount.java run
public class BitCount {
    static int bits(int n) {
        int c = 0;
        while (n != 0) {
            c += n & 1;
            n >>>= 1;
        }
        return c;
    }
    static boolean powerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(bits(13));
        System.out.println(bits(-1));
        System.out.println(powerOfTwo(8));
        System.out.println(powerOfTwo(6));
    }
}
```

**Expected output**

```output
3
32
true
false
```

## Dry run

`5` binary mein `101` hai aur `3` hai `011`.
AND aakhri `1` rakhta hai, isliye `5 & 3` print `1` hai.
OR har `1` rakhta hai, isliye `5 | 3` print `7` hai.
XOR alag columns rakhta hai, isliye `5 ^ 3` print `6` hai.
`1 << 3` ki value `8` hai.
`bits(13)` `1101` ke ones ginta hai aur `3` print karta hai.
`-1` mein two's complement ke saare `32` bits `1` hote hain; har step `n & 1` (`1`) jodta hai aur `n >>>= 1` left se `0` bharta hai, isliye `32` steps ke baad `n` zero hota hai aur `bits(-1)` `32` print karta hai.
`8` hai `1000`, ek bit, isliye power test true print karta hai.
`6` hai `110`, do bits, isliye test false print karta hai.

## Common mistakes

- `&&` likhna jab bit operator `&` chahiye tha. Yeh alag operations hain.
- `0` ko power of two kehna. Test `n > 0` maangta hai.
- `1` ko sign bit mein shift karke result ko simple positive multiply maan lena.
- Negative `int` par `>>` ke saath `while (n != 0)` chalana, jisse infinite loop banta hai; 32-bit bit count ke liye hamesha unsigned `>>>` use karein.

## Summary

- **AND, OR, XOR.** `5` aur `3` pe jawab `1`, `7`, aur `6` hain, aur XOR identities `x ^ x = 0`, `x ^ 0 = x` pairs cancel karti hain.
- **Shift.** `1 << 3` teen left moves hai (`8`), aur `>>>` left mein hamesha `0` bharta hai.
- **Set bits.** `bits(13)` `3` deta hai aur `bits(-1)` `>>>` ke saath `32` deta hai.
- **Power of two.** Positive number mein ek hi bit `1` ho to `n & (n - 1)` zero hota hai.
- **Zero.** `0` power of two nahi hai, aur uspe bit-count loop chalti hi nahi.

Agla chapter interview patterns hai.
Wahan aap clue se tool ka naam loge.

## Practice

1. `5` ki bits `101` aur `3` ki bits `011` hain. `&`, `|`, aur `^` ka decimal jawab kya hai?

:::answer
**Jawab:** `&` ka jawab `1` hai, `|` ka `7`, aur `^` ka `6`. `5` hai `101`, `3` hai `011`. `&` sirf last column mein dono `1` hain, `001` yaani `1`. `|` teeno columns mein `1` hai, `111` yaani `7`. `^` pehle do columns mein farak hai, `110` yaani `6`.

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

3. Naye inputs `25` aur `-2` mein kitne set bits hain, aur `{4, 1, 2, 1, 2}` par XOR se akela number kya milta hai?

:::answer
**Jawab:** `25` (`11001`) mein `3` set bits hain, aur `-2` (32-bit two's complement mein sirf aakhri bit `0`, baaki `31` bits `1`) mein `31` set bits hain. XOR identities se `1 ^ 1 = 0`, `2 ^ 2 = 0`, aur `0 ^ 4 = 4` milta hai.

```java Dsa22Q3.java run
public class Dsa22Q3 {
    static int bits(int n) {
        int c = 0;
        while (n != 0) {
            c += n & 1;
            n >>>= 1;
        }
        return c;
    }
    public static void main(String[] args) {
        // test new inputs and XOR single-number cancellation
        System.out.println(bits(25));
        System.out.println(bits(-2));
        int[] nums = {4, 1, 2, 1, 2};
        int single = 0;
        for (int x : nums) single ^= x;
        System.out.println(single);
    }
}
```

**Expected output**

```output
3
31
4
```
:::

## Interview Q&A

:::qa
5 aur 3 pe AND, OR, aur XOR alag answers kyun dete hain?
---
Bits upar neeche rakho. `5` hai `101`, `3` hai `011`. AND sirf us column ko `1` rakhta hai jahan dono `1` hain. Woh sirf aakhri column hai. Result `001`, decimal `1`. OR us column ko `1` rakhta hai jahan koi ek bhi `1` ho. Teeno columns `1` ho jaate hain, value `7`. XOR alag columns rakhta hai, value `6`.
:::

:::qa
Left shift number ko double kaise kar deti hai?
---
Left shift har bit ko ek higher place pe le jaati hai. Place value `1`, `2`, `4`, `8` hoti hai. Ek jagah left jaane se har `1` do guna badi place pe chala jaata hai. Right mein `0` bharta hai. `1` ki bits `0001` se `0010` hoti hain, jo `2` hai. Teen moves `8` tak pahunchte hain.
:::

:::qa
Set bits ginte waqt last bit aur right shift saath kyun chalte hain?
---
`n & 1` number ki sirf aakhri bit nikaalta hai. `13 & 1` ki value `1` hai. Usse count badhta hai. Agli bit abhi aakhri jagah pe nahi hai. Use aakhri jagah pe laane ke liye `n >>>= 1` hota hai. `1101` ban ke `110`, decimal `6`. Phir wahi do kaam, jab tak `n != 0` na ho—`>>>` left mein `0` bharta hai isliye negative numbers par bhi `32` bits ginkar loop rukta hai.
:::

:::qa
Power of two ki bits mein kya khaas hota hai?
---
`1`, `2`, `4`, `8`, `16` ki bits mein ek hi `1` hota hai: `1`, `10`, `100`, `1000`, `10000`. Baaki bits `0` hoti hain. Do `1` ho jaayen to number do alag powers ka jod hai. `6` hai `4 + 2`, bits `110`. Woh power of two nahi hai. `8` ek hi `1` hai, isliye `powerOfTwo(8)` true hai.
:::

:::qa
n aur n-1 ka AND power of two ko zero kyun banata hai?
---
`1` ghatane se borrow sabse daayen wale `1` tak jaata hai. Woh `1` `0` ban jaata hai. Uske neeche wale `0` `1` ban jaate hain. Left wale bits nahi badalte. Agar left mein aur koi `1` hai, woh `n` aur `n - 1` dono mein rehta hai, isliye AND zero nahi hota. Ek hi `1` ho to overlap nahi bachta aur AND zero hai.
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
