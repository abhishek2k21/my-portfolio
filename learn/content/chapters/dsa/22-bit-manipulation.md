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
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: payment flags rakhta hai, jaise paid aur refunded.
en: Swiggy keeps flags on a payment, such as paid and refunded. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Payment flags
subtitle: Jaise Swiggy paid aur refunded flags rakhe
nodes: Paid | Refunded | Result
captions: bit | bit | combine
pill: ok | ready
step: 1. Dono on | AND tab 1 hai jab us column mein dono flags on hon | focus: 0
step: 2. Farak | XOR tab 1 hai jab ek flag on ho aur doosra off ho | focus: 1
step: 3. Result | "Payment flags" mein Result aakhri stop hai, Refunded ke baad. Neeche likha "combine" batata hai ki is stop pe kya dekhna hai: Result ka matlab yahan combine hai. | focus: 2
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
step: 3. 4 | Left wala bit, value 4, 3 mein band hai. | focus: 2
step: 4. 100 | Teen columns socho, left se right, values 4, 2, aur 1. | focus: 3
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
name: Netflix
hi: Netflix ka payment kitne flags on hain, yeh ginti nikal hai. Paid aur refunded dono on hon to ginti badhti hai. Yeh khule mein dikhta hai: viewer play dabata hai aur woh title stream hona shuru hota hai.
en: Netflix counts how many flags are on for a payment, such as paid and refunded. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Count flags that are on
subtitle: Jaise Netflix on flags ki ginti kare
nodes: Last | Shift | Count
captions: bit | right | total
pill: ok | ready
step: 1. Aakhri flag | n and 1 batata hai ki yeh bit on hai ya nahi | focus: 0
step: 2. Aage badho | Right shift agla flag aakhri jagah pe lata hai | focus: 1
step: 3. Count | "Count flags that are on" mein Count aakhri stop hai, Shift ke baad. Neeche likha "total" batata hai ki is stop pe kya dekhna hai: Count ka matlab yahan total hai. | focus: 2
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
name: IRCTC
hi: IRCTC ka payment ek hi flag on rakhta hai, jaise sirf paid. Do flags on hon to yeh single-flag test fail hota hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC tests that only one flag is on, such as paid and not also refunded. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: One flag on
subtitle: Jaise IRCTC ek hi payment flag check kare
nodes: Flag | Minus | Zero
captions: one bit | n minus 1 | AND
pill: ok | ready
step: 1. Sirf paid | Ek hi bit 1 hai, jaise number 8 ki bits 1000 | focus: 0
step: 2. Test | n and (n minus 1) zero hai to woh single-flag shape hai | focus: 1
step: 3. Zero | "One flag on" mein Zero aakhri stop hai, Minus ke baad. Neeche likha "AND" batata hai ki is stop pe kya dekhna hai: Zero ka matlab yahan AND hai. | focus: 2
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
step: 4. n | AND column by column: 1 aur 0 se 0, phir teen baar 0 aur 1 se 0. | focus: 3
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

:::answer
**Jawab:** single number `4` hai.

`4 ^ 1 ^ 2 ^ 1 ^ 2`. `1 ^ 1 = 0` aur `2 ^ 2 = 0`. `4 ^ 0 ^ 0 = 4`. Do copies cancel ho jaati hain. Ek copy rehti hai.

```java Dsa22I1.java run
public class Dsa22I1 {
    public static void main(String[] args) {
        // two equal numbers cancel under XOR, the single one remains
        int[] a = {4, 1, 2, 1, 2};
        int x = 0;
        for (int v : a) x ^= v;
        System.out.println(x);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Ek walk `O(n)` time hai. XOR ek number hai, space `O(1)`.

**Edges:** Is problem mein khali array nahi hota. Ek element wahi answer hai. Teen copies cancel nahi hoti, yeh sawal do copies maanta hai. Negative number bhi XOR se cancel hota hai, bits two's complement ki hain.
:::

2. [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/). `O(1)` on a word. Unsigned treat karo, warna negative shift ajeeb lagta hai.

:::answer
**Jawab:** `13` mein `3` set bits hain. `-1` ko unsigned shift se padho to `32` bits on hain.

`13` hai `1101`: `8`, `4`, aur `1`. Teen `1`. `-1` ke saare `32` bits `1` hain. `>>>` zero bharta hai, isliye loop `32` kadam mein zero tak pahunchti hai. Signed `>>` `-1` pe `-1` hi chhodta, loop rukti nahi.

```java Dsa22I2.java run
public class Dsa22I2 {
    static int bits(int n) {
        int c = 0;
        while (n != 0) {
            c += n & 1;
            n >>>= 1;
        }
        return c;
    }
    public static void main(String[] args) {
        // >>> fills with zero so a negative word still ends
        System.out.println(bits(13));
        System.out.println(bits(-1));
    }
}
```

**Expected output**

```output
3
32
```

**Time and space:** Word ki width fixed hai, `O(1)` time aur `O(1)` space.

**Edges:** `0` pe loop nahi chalti, count `0`. Ek bit `1` pe count `1`. `>>>` ke bina negative shift ajeeb lagta hai aur rukta nahi. Duplicate calls same word pe same count deti hain.
:::

3. [Power of Two](https://leetcode.com/problems/power-of-two/). `O(1)`. `1` true, `0` false, negative false.

:::answer
**Jawab:** `1` true hai. `0` false hai. `-2` false hai.

`1` ki bits `1` hain, ek hi bit on, `2^0`. `1 & 0 = 0`, aur `1 > 0`. `0` mein koi bit on nahi. `-2` positive nahi hai, pehla check hi false hai.

```java Dsa22I3.java run
public class Dsa22I3 {
    static boolean power(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
    public static void main(String[] args) {
        // one bit on, and the number must be positive
        System.out.println(power(1));
        System.out.println(power(0));
        System.out.println(power(-2));
    }
}
```

**Expected output**

```output
true
false
false
```

**Time and space:** Ek word pe `O(1)` time aur `O(1)` space hai.

**Edges:** `1` true hai. `2`, `4`, `8` true. `3` aur `6` false, do bits on. Negative false. Khali input yahan ek number hi hai.
:::

4. [Counting Bits](https://leetcode.com/problems/counting-bits/). `0` se `n` tak `O(n)`. `dp[i] = dp[i >> 1] + (i & 1)`.

:::answer
**Jawab:** `0` se `5` tak counts `0 1 1 2 1 2` hain.

`0` mein `0` bits. `1` hai `dp[0] + 1 = 1`. `2` hai `dp[1] + 0 = 1`. `3` hai `dp[1] + 1 = 2`. `4` hai `dp[2] + 0 = 1`. `5` hai `dp[2] + 1 = 2`. Har number apne aadhe ka count aur apna last bit jodta hai.

```java Dsa22I4.java run
public class Dsa22I4 {
    public static void main(String[] args) {
        // dp[i] reuses the count of i >> 1 and adds the last bit
        int n = 5;
        int[] dp = new int[n + 1];
        StringBuilder out = new StringBuilder();
        out.append(dp[0]);
        for (int i = 1; i <= n; i++) {
            dp[i] = dp[i >> 1] + (i & 1);
            out.append(' ').append(dp[i]);
        }
        System.out.println(out);
    }
}
```

**Expected output**

```output
0 1 1 2 1 2
```

**Time and space:** `0` se `n` tak `O(n)` time hai. Array `O(n)` space hai.

**Edges:** `n = 0` pe sirf `0`. `n = 1` pe `0 1`. Negative `n` array ka size nahi ban sakta. Duplicate index nahi hota, har `i` ek baar likha jaata hai.
:::

5. [Reverse Bits](https://leetcode.com/problems/reverse-bits/). 32 steps `O(1)`. Order ulta. Leading zeros matter.

:::answer
**Jawab:** `43261596` ke `32` bits ulta karne pe `964176192` banta hai.

Har step purane `rev` ko ek left karta hai aur `n` ka aakhri bit usme jodta hai. Phir `n` unsigned right jaata hai. `32` steps ke baad order palat chuka hota hai. Aage ke zero bhi count hote hain, warna lambai `32` nahi rehti.

```java Dsa22I5.java run
public class Dsa22I5 {
    static int reverse(int n) {
        int rev = 0;
        for (int i = 0; i < 32; i++) {
            rev = (rev << 1) | (n & 1);
            n >>>= 1;
        }
        return rev;
    }
    public static void main(String[] args) {
        // 32 steps, low bit of n becomes the high bit of rev
        System.out.println(reverse(43261596));
    }
}
```

**Expected output**

```output
964176192
```

**Time and space:** Tees steps fixed hain, `O(1)` time aur `O(1)` space.

**Edges:** `0` ulta bhi `0`. `1` ka reverse high bit pe chala jaata hai, signed print negative dikh sakta hai. Leading zeros matter, unhe chhod doge to number chhota ban jaayega. Ek step kam `31` galat length hai.
:::

6. [Missing Number](https://leetcode.com/problems/missing-number/). XOR ya sum `O(n)` time `O(1)` space. Range `0` se `n` hai, ek number gayab.

:::answer
**Jawab:** missing number `2` hai.

Range `0` se `n` hai, `n = 3`, array `3, 0, 1`. `3 ^ (0^3) ^ (1^0) ^ (2^1)`. Jo number do baar aata hai woh cancel hota hai. `2` sirf index wali taraf hai, value mein nahi, isliye `2` bachta hai.

```java Dsa22I6.java run
public class Dsa22I6 {
    public static void main(String[] args) {
        // XOR every index and every value; the missing one is left over
        int[] a = {3, 0, 1};
        int x = a.length;
        for (int i = 0; i < a.length; i++) x ^= i ^ a[i];
        System.out.println(x);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Ek walk `O(n)` time hai. XOR `O(1)` space hai. Sum se bhi yahi `O(n)` aur `O(1)` nikalta hai: `6 - 4 = 2`.

**Edges:** `[0, 1]` pe missing `2`, range `0..2`. Khali array `n = 0`, missing `0`. Ek missing hi hai, duplicate extra ho to XOR bigad jaata hai. Negative is range mein nahi.
:::

7. [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/). XOR sum bina carry, AND shift carry. Loop bits `O(1)`.

:::answer
**Jawab:** `1 + 2` bina `+` ke `3` hai. `-2 + 3` `1` hai.

`1` hai `01`, `2` hai `10`. XOR `11` yaani `3`, AND `00`, carry `0`, loop rukti hai. `-2 + 3` pe carry tab tak shift hota hai jab tak `b` zero na ho. XOR sum hai, shifted AND carry hai.

```java Dsa22I7.java run
public class Dsa22I7 {
    static int add(int a, int b) {
        while (b != 0) {
            int carry = (a & b) << 1;
            a = a ^ b;
            b = carry;
        }
        return a;
    }
    public static void main(String[] args) {
        // XOR is the sum without carry; AND shifted left is the carry
        System.out.println(add(1, 2));
        System.out.println(add(-2, 3));
    }
}
```

**Expected output**

```output
3
1
```

**Time and space:** Word ke bits `O(1)` time hain, `32` se zyada kadam nahi. Space `O(1)`.

**Edges:** `0 + 0 = 0`, loop chalti hi nahi. Ek side `0` ho to doosra number rehta hai. Do negative numbers bhi isi carry se judte hain. Overflow `int` ke wrap pe depend karta hai, yahi bits ka sum hai.
:::

## Summary

- **1. Bitwise ops.** `4` bit value `100` hai, `1` bit value `001` hai.
- **2. Count set bits.** Set bit woh jagah hai jahan `1` pada hai.
- **3. Power of two.** Power of two woh positive number hai jise aap `1` se double karte hue bana sako.
- `5` ki bits `101` hain aur `3` ki bits `011` hain. `AND` wahan `1` rakhta hai jahan dono `1` hon. Power of two mein ek hi bit `1` hota hai, isliye `n & (n - 1)` zero hota hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `5` ki bits `101` aur `3` ki bits `011` hain. `&`, `|`, aur `^` ka decimal jawab kya hai?

:::answer
**Jawab:** `&` ka jawab `1` hai, `|` ka `7`, aur `^` ka `6`.

`5` hai `101`, `3` hai `011`. `&` sirf last column mein dono `1` hain, `001` yaani `1`. `|` teeno columns mein kisi na kisi pe `1` hai, `111` yaani `7`. `^` pehle do columns alag hain aur last same hai, `110` yaani `6`.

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

**Time and space:** Teen word operations `O(1)` time aur `O(1)` space hain.

**Edges:** `0 & 3 = 0`. `0 | 3 = 3`. `5 ^ 5 = 0`, same bits cancel. Ek number negative ho to two's complement ke saare high bits bhi judenge. Khali input yahan do numbers hain.
:::

2. `1 << 3` ke teen moves likho: `1` se `2`, phir kaun se numbers, aur aakhri value kya hai?

:::answer
**Jawab:** teen moves `1` se `2`, phir `4`, phir `8` hain. Aakhri value `8` hai.

`1` ki bits `0001`. Ek left `0010` jo `2` hai. Doosri `0100` jo `4` hai. Teesri `1000` jo `8` hai. Har move double karti hai jab `1` bahar na gire: `1 * 2 * 2 * 2 = 8`.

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

**Time and space:** Teen shifts `O(1)` time aur `O(1)` space hain.

**Edges:** `1 << 0` wahi `1` hai, koi move nahi. Shift itna bada ho ki bits khatam ho jaayein to `0` ban sakta hai. Negative number ka left shift sign bit ko bahar phenk sakta hai. `0 << 3` `0` rehta hai.
:::

3. `13` ki bits `1101` kyun hain? Kaun se place values on hain?

:::answer
**Jawab:** `13` ki bits `1101` hain kyunki `8 + 4 + 1 = 13`. On places `8`, `4`, aur `1` hain. `2` off hai.

Left se: `8` on, `4` on, `2` off, `1` on. Teen `1` hain. `2` wala column `0` hai, isliye `13` even nahi, odd hai.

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

**Time and space:** Char place values `O(1)` time aur `O(1)` space hain.

**Edges:** `0` pe koi place on nahi. `1` pe sirf `1` on hai. `8` akela `1000` hai, `4` aur `1` off. Negative `13` two's complement mein high bits bhi on karta hai, yeh trace positive `13` ka hai.
:::

4. `bits` method `13` pe count ko `1`, phir `1`, phir `2`, phir `3` kaise banati hai?

:::answer
**Jawab:** count `1`, phir `1`, phir `2`, phir `3` banta hai.

`13` odd hai, `13 & 1 = 1`, count `1`, shift `6`. `6` even hai, `6 & 1 = 0`, count `1` rehta hai, shift `3`. `3 & 1 = 1`, count `2`, shift `1`. `1 & 1 = 1`, count `3`, shift `0`. Loop rukti hai. Teen set bits yahi teen `1` hain, beech ka `0` count nahi badalta.

```java Dsa22Q4.java run
public class Dsa22Q4 {
    static int bitsTrace(int n) {
        int c = 0;
        while (n > 0) {
            c += n & 1;
            System.out.println(c);
            n >>= 1;
        }
        return c;
    }
    public static void main(String[] args) {
        // 13 adds 1, 6 adds 0, 3 adds 1, 1 adds 1
        bitsTrace(13);
    }
}
```

**Expected output**

```output
1
1
2
3
```

**Time and space:** Char kadam word ki width ke andar `O(1)` time aur `O(1)` space hain.

**Edges:** `0` pe loop nahi chalti, koi print nahi, count `0`. `1` pe sirf ek line `1`. Even se shuru karo to pehli line `0` ho sakti hai. Negative `n > 0` fail karta hai, yeh trace `13` ka hai.
:::

5. `n >>= 1` aakhri bit ka kya karta hai? `13` ke baad `n` kya banta hai?

:::answer
**Jawab:** `n >>= 1` aakhri bit gira deta hai. `13` ke baad `n` `6` banta hai.

`13` ki bits `1101` hain. Aakhri bit `1` hai, yahi `n & 1` hai. Right shift `110` chhodta hai, decimal `6`. `6.5` nahi, integer shift point nahi laati.

```java Dsa22Q5.java run
public class Dsa22Q5 {
    public static void main(String[] args) {
        // the last bit falls off, and 1101 becomes 110
        int n = 13;
        int last = n & 1;
        n >>= 1;
        System.out.println(last);
        System.out.println(n);
    }
}
```

**Expected output**

```output
1
6
```

**Time and space:** Ek shift `O(1)` time aur `O(1)` space hai.

**Edges:** Even `8` pe aakhri bit `0` girta hai aur `n` `4` banta hai. `1` ke baad `0`. `0` pe shift `0` rehta hai. Signed `>>` negative pe sign bharta hai. `>>>` zero bharta hai.
:::

6. `8` aur `7` ka `AND` zero kyun hai? `6` aur `5` ka `AND` zero kyun nahi hai?

:::answer
**Jawab:** `8 & 7` zero hai kyunki `1000` aur `0111` ka koi column saath mein `1` nahi. `6 & 5` `4` hai, zero nahi.

`8` hai `1000`, `7` hai `0111`. Har column mein ek `0` hai. `6` hai `110`, `5` hai `101`. Value `4` wala column dono mein `1` hai, result `100` yaani `4`. Doosra `1` `n - 1` mein bhi zinda rehta hai.

```java Dsa22Q6.java run
public class Dsa22Q6 {
    public static void main(String[] args) {
        // 1000 and 0111 share no bit; 110 and 101 still share the 4
        System.out.println(8 & 7);
        System.out.println(6 & 5);
    }
}
```

**Expected output**

```output
0
4
```

**Time and space:** Do AND `O(1)` time aur `O(1)` space hain.

**Edges:** `4 & 3 = 0`, ek hi bit. `2 & 1 = 0`. `0 & -1 = 0`, lekin `0` power of two nahi. Duplicate same number `6 & 6 = 6`, zero nahi. Negative `8` is positive trace ka hissa nahi.
:::

7. `powerOfTwo` `n > 0` kyun maangta hai? `0` is test mein kya hona chahiye?

:::answer
**Jawab:** `powerOfTwo` `n > 0` isliye maangta hai kyunki `0 & (0 - 1)` khud `0` hai. `0` is test mein false hona chahiye.

Bit trick akeli `0` ko power of two bol degi, kyunki result zero hai. `0` mein koi bit on nahi, aur `1` se double karke `0` nahi banta. `n > 0` us jhooth ko rokti hai. Method false return karti hai.

```java Dsa22Q7.java run
public class Dsa22Q7 {
    static boolean powerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
    public static void main(String[] args) {
        // 0 & -1 is 0, so the positive check is what keeps 0 false
        System.out.println(0 & (0 - 1));
        System.out.println(powerOfTwo(0));
    }
}
```

**Expected output**

```output
0
false
```

**Time and space:** Check `O(1)` time aur `O(1)` space hai.

**Edges:** `1` true hai, `1 > 0` aur `1 & 0 = 0`. Negative pe `n > 0` false hai, `n - 1` chalta hi nahi. `8` true hai. `6` positive hai lekin AND `4` hai, false. Khali input ek number `0` hi yahan ka edge hai.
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
