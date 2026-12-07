---
title: Bit Manipulation
slug: bit-manipulation
section: dsa
description: AND, OR, XOR, shifts, counting set bits, and the power-of-two test.
tags: [bits, xor, shift]
---

## Why it matters

A bit is `0` or `1`. A Java `int` is a line of such bits. Until now you have treated an `int` as a whole number and added or subtracted it. In this chapter the line inside that number becomes visible. The operators `AND`, `OR`, `XOR`, and shift work on that line, not on a decimal sum.

Abhishek, two small numbers are enough. The bits of `5` are `101`. The bits of `3` are `011`. Below I write only the bits that matter. An `int` has more bits, and in this pair those extra bits are `0`. From these two lines the value of `AND` becomes `1`, the value of `OR` becomes `7`, and the value of `XOR` becomes `6`. The value of `1 << 3` is `8`. Those four numbers are the four lines of BitOps.

The second file does two jobs. The bits of `13` are `1101`, so the count of set bits is `3`. A set bit means a bit that is `1`. `8` is a power of two, and `6` is not. A power-of-two number has only one bit equal to `1`. The test combines `n > 0` with `n & (n - 1)`.

## Definition

A bit is a 0 or a 1 in the binary form of an int. AND, written &, keeps a bit only when both sides have it. OR, written |, keeps a bit when either side has it. XOR, written ^, keeps a bit when the sides differ. Shift left, 1 << k, moves the single bit k places and multiplies by 2^k when it does not overflow. n & 1 is the last bit. n & (n - 1) clears the lowest set bit, and a positive power of two becomes zero after one such clear.

## Example

Brute force converts the number to a binary string and counts characters. The better loop shifts the number and adds n & 1, which is O(bits) and uses no string. The optimal power-of-two test is one expression, n > 0 && (n & (n - 1)) == 0, which is O(1). The same bit tricks replace a scan when the question is about parity, the lowest set bit, or a missing number that cancels under XOR.

#### 1.1 AND OR XOR on 5 and 3

Think of three columns, from left to right, with values `4`, `2`, and `1`.

`5` is `1 0 1`.

`3` is `0 1 1`.

#### 1.2 A left shift

`main` prints four times, in this order: `5 & 3`, `5 | 3`, `5 ^ 3`, and `1 << 3`. The four lines are `1`, `7`, `6`, and `8`.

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

The loop runs as long as `n > 0`. Each turn does two jobs. Add the last bit into the count. Then shift `n` to the right. When `n` becomes zero, no set bit is left.

Here is the full trace of `13`.

`n = 13`, bits `1101`. `13 & 1 = 1`. The count is `1`. After the shift, `n = 6`, bits `110`.

`n = 6`. `6 & 1 = 0`. The count stays `1`. After the shift, `n = 3`, bits `11`.

`n = 3`. `3 & 1 = 1`. The count is `2`. After the shift, `n = 1`.

`n = 1`. `1 & 1 = 1`. The count is `3`. After the shift, `n = 0`.

`n > 0` is now false. The method returns `3`. There were three set bits in `1101`. The trace met those three `1` bits one by one.

In `BitCount.java` this loop is the `bits` method. The same class also has `powerOfTwo`. The whole file comes after section 3, so both methods are visible together. The first line of the output is `bits(13)`, which is `3`.

#### 3.1 One bit is on

The demo prints two calls. `powerOfTwo(8)` is true. `powerOfTwo(6)` is false. Separately, the first line is `3` from `bits(13)`. The three lines arrive in that order.

#### 3.2 n and n-1

A small calculation that tests a single `1` is `n & (n - 1)`. If the result is `0`, and `n` is positive, the number is a power of two. Watch how this runs on `8`, column by column.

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

> Remember this: the bits of `5` are `101` and the bits of `3` are `011`. `AND` keeps `1` where both are `1`. A power of two has only one bit equal to `1`, so `n & (n - 1)` is zero.
## Dry run

5 is 101 in binary and 3 is 011. AND keeps the middle 1, so 5 & 3 prints 1. OR keeps every 1, so 5 | 3 prints 7. XOR keeps the two ends, so 5 ^ 3 prints 6. 1 << 3 is 8. bits(13) counts the ones in 1101, which is 3. 8 is 1000, a single bit, so the power test prints true. 6 is 110, two bits, so the test prints false.

## Common mistakes

- Writing && when you meant the bit operator &. They are different operations.
- Calling 0 a power of two. The test requires n > 0.
- Shifting a 1 into the sign bit and then treating the result as a simple positive multiply.
- Looping while n != 0 on a negative int without a plan. This chapter's bit count loops while n > 0, so it is for non-negative values.

## Summary

- **1. Bitwise ops.** The bit value of `4` is `100`, and the bit value of `1` is `001`.
- **2. Count set bits.** From the left: `8` is on, `4` is on, `2` is off, and `1` is on.
- **3. Power of two.** A power of two is a positive number you can build by doubling `1`.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** This problem does not give an empty array. One element is itself the answer. Three copies would not cancel, and this question assumes two copies. A negative number also cancels under XOR, using two's-complement bits.

## Practice

1. The bits of `5` are `101` and the bits of `3` are `011`. What are the decimal answers of `&`, `|`, and `^`?

:::answer
**Answer:** `&` is `1`, `|` is `7`, and `^` is `6`. `5` is `101` and `3` is `011`. `&` has both bits `1` only in the last column, `001`, which is `1`.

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

2. Write the three moves of `1 << 3`: from `1` to `2`, then which numbers, and what is the final value?

:::answer
**Answer:** The three moves go from `1` to `2`, then `4`, then `8`. The final value is `8`. The bits of `1` are `0001`. One step left is `0010`, which is `2`. The second is `0100`, which is `4`. The third is `1000`, which is `8`.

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

3. Why are the bits of `13` equal to `1101`? Which place values are on?

:::answer
**Answer:** The bits of `13` are `1101` because `8 + 4 + 1 = 13`. The places that are on are `8`, `4`, and `1`. `2` is off. From the left: `8` on, `4` on, `2` off, `1` on. There are three `1`s.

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
Why do AND, OR, and XOR give different answers on 5 and 3?
---
Place the bits one above the other. `5` is `101`, and `3` is `011`. `AND` keeps `1` only in the column where both are `1`. That is only the last column. The result is `001`, decimal `1`. `OR` keeps `1` in a column where either side has a `1`. All three columns become `1`.
:::

:::qa
How does a left shift double a number?
---
A left shift takes each bit to a higher place. The place values are `1`, `2`, `4`, and `8`. Moving one place left sends each `1` to a place that is twice as large. The right side is filled with `0`. The bits of `1` go from `0001` to `0010`, which is `2`.
:::

:::qa
Why do the last bit and the right shift run together while counting set bits?
---
`n & 1` pulls out only the last bit of the number. The value of `13 & 1` is `1`. The count grows from it. The next bit is not in the last place yet. Bringing it into the last place is what `n >>= 1` does. `1101` becomes `110`, decimal `6`.
:::

:::qa
What is special about the bits of a power of two?
---
The bits of `1`, `2`, `4`, `8`, and `16` have a single `1`: `1`, `10`, `100`, `1000`, `10000`. The other bits are `0`. If two `1` bits appear, the number is the sum of two different powers. `6` is `4 + 2`, bits `110`. That is not a power of two.
:::

:::qa
Why does the AND of n and n-1 turn a power of two into zero?
---
Subtracting `1` sends a borrow as far as the rightmost `1`. That `1` becomes `0`. The `0` bits below it become `1`. The bits to its left do not change. If there is another `1` on the left, it stays in both `n` and `n - 1`. The `AND` is not zero.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Single Number](https://leetcode.com/problems/single-number/) — Easy
2. [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) — Easy
3. [Counting Bits](https://leetcode.com/problems/counting-bits/) — Easy
4. [Reverse Bits](https://leetcode.com/problems/reverse-bits/) — Easy
5. [Missing Number](https://leetcode.com/problems/missing-number/) — Easy
6. [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) — Medium
7. [Power of Two](https://leetcode.com/problems/power-of-two/) — Easy
