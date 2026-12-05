---
title: Bit Manipulation
slug: bit-manipulation
section: dsa
description: AND, OR, XOR, shifts, counting set bits, and the power-of-two test.
tags: [bits, xor, shift]
---

## Introduction

Bit `0` ya `1` hota hai. Java ka `int` aise bits ki ek line hai. Aap abhi tak `int` ko poora number samajh kar jodte aur ghatate rahe. Is chapter mein us number ke andar ki line dikhegi. Operators `AND`, `OR`, `XOR`, aur shift us line pe kaam karte hain, decimal ke jod pe nahi.

Abhishek, do chhote numbers kaafi hain. `5` ki bits `101` hain. `3` ki bits `011` hain. Neeche sirf wahi bits likhta hoon jo matter karti hain. `int` mein aur bits bhi hoti hain, woh is pair mein `0` hain. In do lines se `AND` ki value `1` banti hai, `OR` ki `7`, aur `XOR` ki `6`. `1 << 3` ki value `8` hai. Yeh chaar numbers BitOps ki chaar lines hain.

Doosri file do kaam karti hai. `13` ki bits `1101` hain, isliye set bits ki ginti `3` hai. Set bit ka matlab woh bit hai jo `1` hai. `8` power of two hai, `6` nahi hai. Power of two wale number mein ek hi bit `1` hota hai. Test `n > 0` aur `n & (n - 1)` ko milakar chalta hai.

Pehle bits ko paper pe upar neeche likho, phir operator chalao. Decimal yaad karne se pehle `101` aur `011` ko column mein dekhna tez hai. Code chhota hai. Samajh columns mein hai.

## 1. Bitwise ops

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka payment flags rakh sakta hai, jaise paid aur refunded. Yeh Razorpay ka private bit layout nahi hai.
en: A system like Razorpay's could keep flags on a payment, such as paid and refunded. This is an analogy, not Razorpay's source code.
:::

:::steps
title: Payment flags
subtitle: Jaise Razorpay paid aur refunded flags rakhe
nodes: Paid | Refunded | Result
captions: bit | bit | combine
pill: ok | ready
step: 1. Dono on | AND tab 1 hai jab us column mein dono flags on hon | focus: 0
step: 2. Farak | XOR tab 1 hai jab ek flag on ho aur doosra off ho | focus: 1
step: 3. Result | Yeh node Result hai. Picture mein iska kaam combine hai. | focus: 2
:::

### 1.1 AND OR XOR on 5 and 3

:::steps
title: AND OR XOR on 5 and 3
subtitle: Jaise AND OR XOR on 5 and 3 ko chhote example se trace karo
nodes: 5 | 4 + 1 = 5 | 4 | 100
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 5 | bit value hai, bit value hai. | focus: 0
step: 2. 4 + 1 = 5 | Beech ka bit, jiski value hai, mein band hai. | focus: 1
step: 3. 4 | Left wala bit, value , mein band hai. | focus: 2
step: 4. 100 | Teen columns socho, left se right, values , , aur . | focus: 3
:::

`5` ko tod lo. `4 + 1 = 5`. `4` bit value `100` hai, `1` bit value `001` hai. Saath likho to `101`. Beech ka bit, jiski value `2` hai, `5` mein band hai. `3` hai `2 + 1`, yaani `011`. Left wala bit, value `4`, `3` mein band hai.

Teen columns socho, left se right, values `4`, `2`, aur `1`.

`5` hai `1 0 1`.

`3` hai `0 1 1`.

`AND` ka sign `&` hai. Ek column mein result `1` tab banta hai jab upar bhi `1` ho aur neeche bhi `1` ho. Value `4` wala column: `1` aur `0`, result `0`. Value `2` wala column: `0` aur `1`, result `0`. Value `1` wala column: `1` aur `1`, result `1`. Teeno columns `001` hain. Decimal `1`. Isliye `5 & 3` print karega `1`.

`OR` ka sign `|` hai. Column mein `1` tab banta hai jab kisi ek side pe `1` ho. Dono pe `1` ho tab bhi result `1` rehta hai. Value `4`: `1` aur `0` se `1`. Value `2`: `0` aur `1` se `1`. Value `1`: `1` aur `1` se `1`. Result `111` hai. `4 + 2 + 1 = 7`. `5 | 3` ki value `7` hai.

`XOR` ka sign `^` hai. XOR tab `1` deta hai jab dono bits alag hon. Dono `0` hon to `0`. Dono `1` hon to `0`. Value `4`: `1` aur `0` alag hain, result `1`. Value `2`: `0` aur `1` alag hain, result `1`. Value `1`: `1` aur `1` same hain, result `0`. Result `110` hai. `4 + 2 = 6`. `5 ^ 3` ki value `6` hai.

Teen operators ko ek sentence mein rakh lo. `AND` dono maangta hai. `OR` ek bhi kaafi hai. `XOR` farak maangta hai. `5` aur `3` pe yeh teen answers `1`, `7`, aur `6` hain. Inhe alag se yaad mat karo. Columns se nikaalo.

### 1.2 A left shift

Shift ka sign do `<` hain: `<<`. Ek `<` comparison hai. Do `<<` bits ko left le jaate hain. `1 << 3` ka matlab hai number `1` ki bits ko teen jagah left khiskao. Khali hui right jagah pe `0` aata hai.

`1` ki bits `0001` socho. Ek left move pe `0010`, yeh `2` hai. Doosri move pe `0100`, yeh `4` hai. Teesri move pe `1000`, yeh `8` hai. Teen baar double hua: `1 * 2 * 2 * 2 = 8`. Jab left side se koi `1` bahar na gire, tab har left shift number ko double karti hai. Is chhote example mein `1` teen baar left gaya aur `8` bana.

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

In operators ka kaam jod se alag hai. `5 & 3` bits ka `AND` hai, paanch guna teen nahi. Java mein `^` power ka sign nahi hai. `^` XOR hai, jo alag bits pe `1` rakhta hai. `<<` chhota-bada compare nahi karta. Woh bits khiskata hai.

Agar aap `5 & 3` ko calculator pe decimal `AND` dhundhoge to atak jaoge. Paper pe `101` aur `011` likho. Teesra column hi sirf dono mein `1` hai. Wahi `1` answer hai. Baaki do operators usi paper se nikal jaate hain.

## 2. Count set bits

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka payment kitne flags on hain, yeh ginti nikal sakta hai. Paid aur refunded dono on hon to ginti badhti hai. Yeh Razorpay ka private code nahi hai.
en: A system like Razorpay's could count how many flags are on for a payment, such as paid and refunded. This is an analogy, not Razorpay's source code.
:::

:::steps
title: Count flags that are on
subtitle: Jaise Razorpay on flags ki ginti kare
nodes: Last | Shift | Count
captions: bit | right | total
pill: ok | ready
step: 1. Aakhri flag | n and 1 batata hai ki yeh bit on hai ya nahi | focus: 0
step: 2. Aage badho | Right shift agla flag aakhri jagah pe lata hai | focus: 1
step: 3. Count | Yeh node Count hai. Picture mein iska kaam total hai. | focus: 2
:::

### 2.1 The last bit

:::steps
title: The last bit
subtitle: Jaise The last bit ko chhote example se trace karo
nodes: 1 | 13 | 8 + 4 + 1 = 13 | 2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Set bit woh jagah hai jahan pada hai. | focus: 0
step: 2. 13 | Left se: on, on, off, on. | focus: 1
step: 3. 8 + 4 + 1 = 13 | Aakhri bit padhne ka tarika hai. | focus: 2
step: 4. 2 | sirf us column ko zinda rakhta hai jahan dono hon. | focus: 3
:::

Set bit woh jagah hai jahan `1` pada hai. `13` ko todo. `8 + 4 + 1 = 13`. `2` wala hissa nahi hai. Bits `1101` hain. Left se: `8` on, `4` on, `2` off, `1` on. Teen `1` hain. Ginti `3` honi chahiye.

Aakhri bit padhne ka tarika `n & 1` hai. `1` ki bits `...0001` hain. `AND` sirf us column ko zinda rakhta hai jahan dono `1` hon. Baaki columns mein `1` ka bit `0` hai, isliye woh cut jaate hain. Jo bachta hai woh number ka aakhri bit hai. Odd number pe aakhri bit `1` hota hai, `n & 1` ki value `1` hai. Even number pe aakhri bit `0` hota hai, `n & 1` ki value `0` hai.

`13` odd hai. `13 & 1` ki value `1` hai. Count mein yeh `1` judta hai. Abhi ginti poori nahi hai. Baaki bits `110` hain, jo `6` hai. Unhe aakhri jagah pe laane ke liye right shift chahiye. Woh agla step hai.

Code `c += n & 1` likhta hai. `c` shuru mein `0` hai. Har chakkar aakhri bit jodta hai, `0` ho ya `1`. `0` jodne se ginti nahi badalti, aur even bit ka hisaab phir bhi ho jaata hai. Sirf odd pe jodna alag se `if` mangta. `AND` wahi `if` ka kaam kar deta hai.

### 2.2 Shift right

Right shift ka sign `>>` hai. `n >>= 1` ka matlab `n = n >> 1` hai. Bits ek jagah right jaati hain. Aakhri bit gir jaata hai. `1101` right jaakar `110` banta hai. Decimal mein `13` ka aadha, neeche ki taraf, `6` hai. Odd number pe bhi yeh integer shift hai. Point nahi aata. `13` se `6` banta hai, `6.5` nahi.

Loop tab tak chalti hai jab tak `n > 0`. Har chakkar do kaam karta hai. Aakhri bit count mein jodo. Phir `n` ko right shift karo. Jab `n` zero ho jaye, koi set bit bacha nahi.

`13` ka poora trace yeh hai.

`n = 13`, bits `1101`. `13 & 1 = 1`. Count `1`. Shift ke baad `n = 6`, bits `110`.

`n = 6`. `6 & 1 = 0`. Count `1` hi rehta hai. Shift ke baad `n = 3`, bits `11`.

`n = 3`. `3 & 1 = 1`. Count `2`. Shift ke baad `n = 1`.

`n = 1`. `1 & 1 = 1`. Count `3`. Shift ke baad `n = 0`.

`n > 0` ab false hai. Method `3` return karti hai. `1101` mein teen set bits the. Trace unhi teen `1` ko ek ek karke mila.

`BitCount.java` mein yeh loop `bits` method hai. Usi class mein `powerOfTwo` bhi hai. Poori file section 3 ke baad hai, taaki dono methods ek saath dikhen. Output ki pehli line `bits(13)` hai, yaani `3`.

Zero pe loop chalti hi nahi, count `0` rehta hai. Zero mein koi set bit nahi. Negative number is method ka topic nahi hai. Loop `n > 0` maanti hai. Demo `13` bhejta hai, jo positive hai.

## 3. Power of two

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka payment ek hi flag on rakh sakta hai, jaise sirf paid. Do flags on hon to yeh single-flag test fail hota hai. Yeh Razorpay ka private code nahi hai.
en: A system like Razorpay's could test that only one flag is on, such as paid and not also refunded. This is an analogy, not Razorpay's source code.
:::

:::steps
title: One flag on
subtitle: Jaise Razorpay ek hi payment flag check kare
nodes: Flag | Minus | Zero
captions: one bit | n minus 1 | AND
pill: ok | ready
step: 1. Sirf paid | Ek hi bit 1 hai, jaise number 8 ki bits 1000 | focus: 0
step: 2. Test | n and (n minus 1) zero hai to woh single-flag shape hai | focus: 1
step: 3. Zero | Yeh node Zero hai. Picture mein iska kaam AND hai. | focus: 2
:::

### 3.1 One bit is on

:::steps
title: One bit is on
subtitle: Jaise One bit is on ko chhote example se trace karo
nodes: 1 | 2 | 4 | 8
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Power of two woh positive number hai jise aap se double karte hue bana sako. | focus: 0
step: 2. 2 | Bits mein yeh saaf dikhta hai. | focus: 1
step: 3. 4 | Har baar ek hi hai, aur woh ek jagah left ho jaata hai. | focus: 2
step: 4. 8 | Sirf value wala bit on hai. | focus: 3
:::

Power of two woh positive number hai jise aap `1` se double karte hue bana sako. `1`, `2`, `4`, `8`, `16`. Bits mein yeh saaf dikhta hai. `1` hai `1`. `2` hai `10`. `4` hai `100`. `8` hai `1000`. `16` hai `10000`. Har baar ek hi `1` hai, aur woh ek jagah left ho jaata hai. Baaki bits `0` hain.

`8` power of two hai. Uski bits `1000` hain. Sirf value `8` wala bit on hai. `6` power of two nahi hai. `6` hai `4 + 2`, bits `110`. Do bits on hain. Ek hi `1` wala test `6` pe fail hota hai.

`1` bhi power of two hai. `2` ki power `0` ki value `1` hai. Bits mein ek hi `1` hai. `0` power of two nahi hai. Zero mein koi bit on nahi, aur use `1` se double karke nahi banate. Code isliye `n > 0` se shuru hota hai. Zero aur negative is method mein false hain, bit trick chalaaye bina.

Demo do calls print karta hai. `powerOfTwo(8)` true hai. `powerOfTwo(6)` false hai. Pehli line alag se `bits(13)` ki `3` hai. Teen lines isi order mein aati hain.

### 3.2 n and n-1

:::steps
title: n and n-1
subtitle: Jaise n and n-1 ko chhote example se trace karo
nodes: 1 | n & (n - 1) | 0 | n
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Ek hi ko test karne ka chhota hisaab hai. | focus: 0
step: 2. n & (n - 1) | Result ho, aur positive ho, to number power of two hai. | focus: 1
step: 3. 0 | pe yeh kaise chalta hai, columns se dekho. | focus: 2
step: 4. n | column by column: aur se , phir teen baar aur se . | focus: 3
:::

Ek hi `1` ko test karne ka chhota hisaab `n & (n - 1)` hai. Result `0` ho, aur `n` positive ho, to number power of two hai. `8` pe yeh kaise chalta hai, columns se dekho.

`8` hai `1000`. `8 - 1 = 7`. `7` hai `0111`. `AND` column by column: `1` aur `0` se `0`, phir teen baar `0` aur `1` se `0`. Result `0000` hai. Zero ke barabar hai. `8 > 0` bhi true hai. Dono milke `powerOfTwo(8)` true hai.

`6` pe same hisaab. `6` hai `110`. `5` hai `101`. `110` aur `101` ka `AND` hai `100`, decimal `4`. `4 == 0` false hai. Method false return karti hai. Doosra `1`, jo value `4` pe hai, `n - 1` mein bhi zinda rehta hai. `AND` use chhod deta hai. Zero nahi banta.

Trick isliye chalti hai kyunki `1` ghatane pe borrow hota hai. Borrow sabse right wale `1` tak jaata hai, us `1` ko `0` karta hai, aur uske neeche ke `0` ko `1` kar deta hai. Us `1` se left ke bits waise ke waise rehte hain. Agar left mein koi aur `1` tha, woh `n` mein bhi hai aur `n - 1` mein bhi. `AND` use `1` hi rakhta hai. Result zero nahi hota.

Agar sirf ek `1` tha, to borrow usi `1` ko `0` karta hai. Uske left mein koi `1` bacha hi nahi. `n - 1` us `1` ki jagah `0` rakhta hai aur neeche `1` bharta hai. `AND` har column mein `0` de deta hai. `8` aur `7` yahi karte hain. `4` aur `3` bhi: `100` aur `011` ka `AND` zero hai. `2` aur `1` bhi zero dete hain.

`6` mein leftmost `1` borrow se bach jaata hai. Isliye `6` list mein nahi aata. `12` ki bits `1100` hain. `11` ki bits `1011` hain. `AND` `1000` hai, zero nahi. `12` power of two nahi hai. `16` ki bits `10000` hain. `15` ki bits `01111` hain. `AND` zero hai. `16` power of two hai.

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

`return n > 0 && (n & (n - 1)) == 0` ek expression hai. Java `&&` mein pehla hissa false ho to doosra hissa chalaati hi nahi. `n` zero ya negative ho to method false de deti hai. Positive `n` pe hi `n - 1` wala `AND` dekha jaata hai. Demo ke `8` aur `6` dono positive hain, isliye doosra hissa chalta hai. `8` pe zero milta hai, true. `6` pe `4` milta hai, false.

> Yaad rakho: `5` ki bits `101` hain aur `3` ki bits `011` hain. `AND` wahan `1` rakhta hai jahan dono `1` hon. Power of two mein ek hi bit `1` hota hai, isliye `n & (n - 1)` zero hota hai.

`bits` wali loop aur yeh test alag kaam hain. Loop `1` ki ginti karti hai. Test poochta hai kya ginti exactly ek hai, aur number positive hai. `8` pe ginti ek hai. `6` pe ginti do hai. `13` pe ginti teen hai. Teen wale number ko power of two mat kaho. Uske teen bits on hain.

## Complexity

`5` binary `101` hai, `3` binary `011`. AND `001` yaani `1`. OR `111` yaani `7`. XOR `110` yaani `6`. `1 << 3` hai `8`. Yeh chaar operations ek word pe hain. Java `int` 32 bit hai. Time `O(1)`, space `O(1)`. Shift itna bada ho ki bits khatam ho jaayein to result `0` ho sakta hai. Negative numbers two's complement mein hain. `>>` sign rakhta hai, `>>>` zero se bharta hai. Is chapter ke samples non-negative hain.

Set bits ginna: har baar last bit `n & 1`, phir `n >>>= 1` ya `n = n >>> 1`. 32 bits tak, time `O(1)` kyunki width fixed hai. `n & (n - 1)` ek set bit hatata hai, isliye set bits jitni iterations, phir bhi `O(1)` for an int. Power of two: ek hi bit on. `n > 0 && (n & (n - 1)) == 0`. Zero false hai. Negative false hai. `1` true hai, `2` true, `3` false.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| AND, OR, XOR, shift | `O(1)` | `O(1)` | Ek machine word. `5 & 3 = 1`, `5 | 3 = 7`, `5 ^ 3 = 6`, `1 << 3 = 8`. |
| Count set bits | `O(1)` | `O(1)` | Width 32 fixed hai. `n & (n - 1)` ek bit hatata hai. |
| Power of two | `O(1)` | `O(1)` | Ek bit on, aur `n > 0`. Zero aur negative false. |
| Shift off the end | `O(1)` | `O(1)` | Bits gir jaayein to `0`. Java shift distance mask karta hai, `int` pe 5 bits. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Single Number](https://leetcode.com/problems/single-number/). XOR sab ka `O(n)` time `O(1)` space. Do copies cancel. Khali nahi hota is problem mein.
2. [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/). `O(1)` on a word. Unsigned treat karo, warna negative shift ajeeb lagta hai.
3. [Power of Two](https://leetcode.com/problems/power-of-two/). `O(1)`. `1` true, `0` false, negative false.
4. [Counting Bits](https://leetcode.com/problems/counting-bits/). `0` se `n` tak `O(n)`. `dp[i] = dp[i >> 1] + (i & 1)`.
5. [Reverse Bits](https://leetcode.com/problems/reverse-bits/). 32 steps `O(1)`. Order ulta. Leading zeros matter.
6. [Missing Number](https://leetcode.com/problems/missing-number/). XOR ya sum `O(n)` time `O(1)` space. Range `0` se `n` hai, ek number gayab.
7. [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/). XOR sum bina carry, AND shift carry. Loop bits `O(1)`.
## Summary

- **1. Bitwise ops.** `4` bit value `100` hai, `1` bit value `001` hai.
- **2. Count set bits.** Set bit woh jagah hai jahan `1` pada hai.
- **3. Power of two.** Power of two woh positive number hai jise aap `1` se double karte hue bana sako.
- `5` ki bits `101` hain aur `3` ki bits `011` hain. `AND` wahan `1` rakhta hai jahan dono `1` hon. Power of two mein ek hi bit `1` hota hai, isliye `n & (n - 1)` zero hota hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `5` ki bits `101` aur `3` ki bits `011` hain. `&`, `|`, aur `^` ka decimal jawab kya hai?

:::answer
`5`, `101`, `3`, `011` se shuru karo. Aap abhi tak `int` ko poora number samajh kar jodte aur ghatate rahe. Is chapter mein us number ke andar ki line dikhegi. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `1 << 3` ke teen moves likho: `1` se `2`, phir kaun se numbers, aur aakhri value kya hai?

:::answer
`1 << 3`, `1`, `2` se shuru karo. Neeche sirf wahi bits likhta hoon jo matter karti hain. `int` mein aur bits bhi hoti hain, woh is pair mein `0` hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `13` ki bits `1101` kyun hain? Kaun se place values on hain?

:::answer
`13`, `1101` se shuru karo. `13` ki bits `1101` hain, isliye set bits ki ginti `3` hai. Set bit ka matlab woh bit hai jo `1` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `bits` method `13` pe count ko `1`, phir `1`, phir `2`, phir `3` kaise banati hai?

:::answer
`bits`, `13`, `1`, `1` se shuru karo. Pehle bits ko paper pe upar neeche likho, phir operator chalao. Decimal yaad karne se pehle `101` aur `011` ko column mein dekhna tez hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `n >>= 1` aakhri bit ka kya karta hai? `13` ke baad `n` kya banta hai?

:::answer
`n >>= 1`, `13`, `n` se shuru karo. Decimal mein `13` ka aadha, neeche ki taraf, `6` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `8` aur `7` ka `AND` zero kyun hai? `6` aur `5` ka `AND` zero kyun nahi hai?

:::answer
`8`, `7`, `AND`, `6` se shuru karo. Jab `n` zero ho jaye, koi set bit bacha nahi. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. `powerOfTwo` `n > 0` kyun maangta hai? `0` is test mein kya hona chahiye?

:::answer
`powerOfTwo`, `n > 0`, `0` se shuru karo. `13` ki bits `1101` hain, isliye set bits ki ginti `3` hai. Set bit ka matlab woh bit hai jo `1` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

Paper pe `9` aur `6` ki bits likho. `9` hai `1001`, kyunki `8 + 1`. `6` hai `0110`. Teen columns nahi, chaar columns banao. `9 & 6`, `9 | 6`, aur `9 ^ 6` ka binary likho, phir decimal. Alag se `1 << 4` ko char left moves se `16` tak pahunchao.

Uske baad `bits(7)` ka trace likho. `7` ki bits `111` hain. Har chakkar mein `n & 1` aur shift ke baad ka `n` likho. Ginti `3` aani chahiye. Phir `powerOfTwo(16)` aur `powerOfTwo(12)` ka `n` aur `n - 1` bits mein likho. `16` pe `AND` zero hona chahiye. `12` pe zero nahi. Har jawab ke neeche ek sentence likho ki kaun sa column zinda bacha. Java file mat likho. Bits ki yeh chaar calculations assignment hain.

## Q&A

:::qa
5 aur 3 pe AND, OR, aur XOR alag answers kyun dete hain?
---
Bits upar neeche rakho. `5` hai `101`, `3` hai `011`. `AND` sirf us column ko `1` rakhta hai jahan dono `1` hain. Woh sirf aakhri column hai. Result `001`, decimal `1`.

`OR` us column ko `1` rakhta hai jahan koi ek bhi `1` ho. Teeno columns `1` ho jaate hain. `111` ki value `7` hai. `XOR` us column ko `1` rakhta hai jahan bits alag hon. Pehle do columns alag hain, aakhri same hai. Result `110`, decimal `6`. Teen operators teen rules hain. Numbers wahi do hain.
:::

:::qa
Left shift number ko double kaise kar deti hai?
---
Left shift har bit ko ek higher place pe le jaati hai. Place value `1`, `2`, `4`, `8` hoti hai. Ek jagah left jaane se har `1` do guna badi place pe chala jaata hai. Right mein `0` bharta hai. `1` ki bits `0001` se `0010` hoti hain, jo `2` hai.

`1 << 3` teen baar yahi karta hai. `1`, `2`, `4`, phir `8`. Comparison wala `<` ek hota hai. Shift wale `<<` do hain. `^` ki tarah is sign ko doosre matlab se mat padho. Output ki aakhri line `8` isi teen-move shift ki hai.
:::

:::qa
Set bits ginte waqt last bit aur right shift saath kyun chalte hain?
---
`n & 1` number ki sirf aakhri bit nikaalta hai. `13 & 1` ki value `1` hai. Usse count badhta hai. Agli bit abhi aakhri jagah pe nahi hai. Use aakhri jagah pe laane ke liye `n >>= 1` hota hai. `1101` ban ke `110`, decimal `6`.

Phir wahi do kaam. `6` even hai, aakhri bit `0` hai, count nahi badhta. `3` pe `1` judta hai. `1` pe `1` judta hai. `n` zero hote hi loop rukti hai. Teen `1` mile, jo `1101` ke teen on bits hain. Method wahi `3` return karti hai.
:::

:::qa
Power of two ki bits mein kya khaas hota hai?
---
`1`, `2`, `4`, `8`, `16` ki bits mein ek hi `1` hota hai: `1`, `10`, `100`, `1000`, `10000`. Baaki bits `0` hoti hain. Do `1` ho jaayen to number do alag powers ka jod hai. `6` hai `4 + 2`, bits `110`. Woh power of two nahi hai.

`8` ek hi `1` hai, isliye `powerOfTwo(8)` true hai. `6` do `1` hai, isliye false hai. `1` ko bhi is list mein rakho. Ek akela `1` hi `2` ki power zero hai. `0` ko mat rakho. Usme koi bit on nahi.
:::

:::qa
n aur n-1 ka AND power of two ko zero kyun banata hai?
---
`1` ghatane se borrow sabse daayen wale `1` tak jaata hai. Woh `1` `0` ban jaata hai. Uske neeche wale `0` `1` ban jaate hain. Uske left wale bits nahi badalte. Agar left mein aur koi `1` hai, woh `n` aur `n - 1` dono mein rehta hai. `AND` zero nahi hota.

Agar `1` sirf ek tha, to left mein bachta kuch nahi. `8` hai `1000`, `7` hai `0111`, `AND` `0000` hai. `6` hai `110`, `5` hai `101`, `AND` `100` hai, jo `4` hai. Zero nahi mila, isliye `6` fail hai. Method `n > 0` bhi maangti hai, taaki zero is trick mein na ghusse.
:::

:::qa
Interview mein bit wala chhota test kaise bolo ge?
---
Pehle number ki chhoti si bits likho, poora 32-bit dump nahi. `5` ko `101` kaho, `3` ko `011`. Operator ka rule ek column pe bolo, phir decimal jodo. `AND` pe `1`, `OR` pe `7`, `XOR` pe `6`. Shift pe `1 << 3 = 8` ko teen doubles kaho.

Power of two pe pehle ek-bit wali baat karo, phir `n & (n - 1) == 0` dikhao. `8` aur `7` zero dete hain. `6` aur `5` zero nahi dete. Set bits ki ginti alag se `n & 1` aur right shift hai. `13` pe woh ginti `3` hai. Itna trace bol dena kaafi hai. Lamba formula yaad karne ki zaroorat nahi.
:::
