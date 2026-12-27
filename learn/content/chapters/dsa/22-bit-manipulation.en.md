---
title: Bit Manipulation
slug: bit-manipulation
section: dsa
description: AND, OR, XOR, shifts, counting set bits, and the power-of-two test.
tags: [bits, xor, shift]
---

## Why it matters

A bit is either `0` or `1`, and a Java `int` is a line of those bits where `AND`, `OR`, `XOR`, and bit shifts operate directly.

Two small numbers are enough to see this: `5` is `101` and `3` is `011` (ignoring the leading `0` bits of a full `int`). From these two, `AND` gives `1`, `OR` gives `7`, `XOR` gives `6`, and `1 << 3` gives `8`—the four output lines of `BitOps`.

The second file does two jobs: `13` in binary is `1101` so it has `3` set bits (bits equal to `1`), and `8` is a power of two while `6` is not. A power of two has only one bit equal to `1`, checked by `n > 0` and `n & (n - 1) == 0`. Where you'll see this in a real job: flags and parity checks read these bit lines directly.

## Definition

A bit is a `0` or `1` in the binary form of an `int`. AND (`&`) keeps a bit only when both sides have `1`, OR (`|`) keeps a bit when either side has `1`, and XOR (`^`) keeps a bit when the sides differ. `n & 1` extracts the last bit, while `n & (n - 1)` clears the lowest set bit—turning a positive power of two into `0` in one step. For example, `5 & 3` equals `1`.

## Example

Brute force converts the number into a binary string and counts characters. A better loop shifts the number right and adds `n & 1` in `O(bits)` time without allocating a string. The optimal power-of-two test is a single `O(1)` expression: `n > 0 && (n & (n - 1)) == 0`. Similar bit tricks replace loops for parity, the lowest set bit, or finding a missing number via XOR cancellation.

#### 1.1 AND OR XOR on 5 and 3

From left to right, the place values are `4`, `2`, and `1`, so `5` is `1 0 1` and `3` is `0 1 1`. AND keeps `1` only where both columns are `1` (the last column), giving `001` (`1`). OR keeps `1` where either side has `1`, making all three columns `111` (`7`). XOR keeps columns that differ—`4` from the first, `2` from the middle, and `0` from the last—for `4 + 2 = 6`.

#### 1.2 A left shift and core bit ops

A left shift moves each bit to a higher place: three moves from `1` go to `2`, then `4`, then `8`, which is why `1 << 3` equals `8`. `main` prints `5 & 3`, `5 | 3`, `5 ^ 3`, and `1 << 3`.

| Operator | Name | Effect |
|---|---|---|
| `&` | AND | `1` only when both bits are `1` |
| `\|` | OR | `1` when either bit is `1` |
| `^` | XOR | `1` when bits differ (`x ^ x = 0`, `x ^ 0 = x`) |
| `~` | NOT | Flips every bit |
| `<<` | Left shift | Shifts left, fills right with `0` |
| `>>` | Signed right shift | Shifts right, keeps sign bit on left |
| `>>>` | Unsigned right shift | Shifts right, always fills left with `0` |

XOR identities (`x ^ x = 0`, `x ^ 0 = x`, and order independence) cancel pairs to isolate a single unique number.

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

The loop runs while `n != 0`: each step adds the last bit (`n & 1`) to the count and shifts `n` right with unsigned shift (`n >>>= 1`), which always fills the left with `0`. Using `>>` on a negative number would copy the `1` sign bit forever and loop infinitely; `>>>` counts all `32` bits so `-1` returns `32`, matching the "Number of 1 Bits" problem.

For `13` (`1101`), `13 & 1 = 1` (count `1`, `n = 6`), `6 & 1 = 0` (count `1`, `n = 3`), `3 & 1 = 1` (count `2`, `n = 1`), and `1 & 1 = 1` (count `3`, `n = 0`), stopping with `3` set bits. On `0`, the loop never runs.

#### 3.1 One bit is on

If two `1` bits appear, the number is a sum of two different powers: `6` is `4 + 2` (`110`), which is not a power of two, whereas `8` has a single `1` (`1000`), so `powerOfTwo(8)` is `true` and `powerOfTwo(6)` is `false` (after `bits(13)` prints `3` on the first line).

#### 3.2 n and n-1

Subtracting `1` flips the rightmost `1` to `0`, so if another `1` remains to the left, the AND is non-zero. `8` (`1000`) & `7` (`0111`) is `0`, while `6` (`110`) & `5` (`101`) is `4`. The check also requires `n > 0` because `0` is not a power of two.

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

`5` is `101` in binary and `3` is `011`.
AND keeps the last `1`, so `5 & 3` prints `1`.
OR keeps every `1`, so `5 | 3` prints `7`.
XOR keeps the columns that differ, so `5 ^ 3` prints `6`.
`1 << 3` is `8`.
`bits(13)` counts the ones in `1101`, printing `3`.
For `-1`, all `32` bits are `1` in two's complement; each iteration adds `n & 1` (`1`) and `n >>>= 1` shifts `0` in from the left, so after `32` steps `n` reaches `0` and `bits(-1)` prints `32`.
`8` is `1000`, a single bit, so the power test prints true.
`6` is `110`, two bits, so the test prints false.

## Common mistakes

- Writing `&&` when you meant the bit operator `&`. They are different operations.
- Calling `0` a power of two. The test requires `n > 0`.
- Shifting a `1` into the sign bit and then treating the result as a simple positive multiply.
- Looping `while (n != 0)` with `>>` on a negative `int`, which loops forever; always use unsigned `>>>` for 32-bit bit counting.

## Summary

- **AND, OR, XOR.** On `5` and `3` the answers are `1`, `7`, and `6`, and XOR identities `x ^ x = 0`, `x ^ 0 = x` cancel pairs.
- **Shift.** `1 << 3` is three left moves (`8`), and `>>>` always fills the left with `0`.
- **Set bits.** `bits(13)` is `3` and `bits(-1)` with `>>>` is `32`.
- **Power of two.** When a positive number has a single `1` bit, `n & (n - 1)` is zero.
- **Zero.** `0` is not a power of two, and the bit-count loop does not run on it.

The next chapter is interview patterns.
There you name the tool from the clue.

## Practice

1. The bits of `5` are `101` and the bits of `3` are `011`. What are the decimal answers of `&`, `|`, and `^`?

:::answer
**Answer:** `&` is `1`, `|` is `7`, and `^` is `6`. `5` is `101` and `3` is `011`. `&` has both bits `1` only in the last column, so `001` is `1`. `|` has `1` in all three columns, so `111` is `7`. `^` differs in the first two columns, so `110` is `6`.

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

3. On new inputs `25` and `-2`, how many set bits are there, and what does XORing `{4, 1, 2, 1, 2}` return?

:::answer
**Answer:** `25` (`11001`) has `3` set bits, and `-2` (32-bit two's complement with only the lowest bit `0` and the other `31` bits `1`) has `31` set bits. By XOR identities, `1 ^ 1 = 0`, `2 ^ 2 = 0`, and `0 ^ 4 = 4`.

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
Why do AND, OR, and XOR give different answers on 5 and 3?
---
Place the bits one above the other. `5` is `101`, and `3` is `011`. AND keeps `1` only in the column where both are `1`. That is only the last column. The result is `001`, decimal `1`. OR keeps `1` where either side has a `1`. All three columns become `1`, value `7`. XOR keeps the columns that differ, value `6`.
:::

:::qa
How does a left shift double a number?
---
A left shift takes each bit to a higher place. The place values are `1`, `2`, `4`, and `8`. One step left sends each `1` to a place twice as large. The right side is filled with `0`. The bits of `1` go from `0001` to `0010`, which is `2`. Three moves reach `8`.
:::

:::qa
Why do the last bit and the right shift run together while counting set bits?
---
`n & 1` pulls out only the last bit of the number. The value of `13 & 1` is `1`. The count grows from it. The next bit is not in the last place yet. `n >>>= 1` brings it into the last place while filling `0` on the left so negative numbers still terminate after 32 bits. `1101` becomes `110`, decimal `6`. The same two jobs repeat until `n != 0` is false.
:::

:::qa
What is special about the bits of a power of two?
---
The bits of `1`, `2`, `4`, `8`, and `16` have a single `1`: `1`, `10`, `100`, `1000`, `10000`. The other bits are `0`. If two `1` bits appear, the number is the sum of two different powers. `6` is `4 + 2`, bits `110`. That is not a power of two. `8` has a single `1`, so `powerOfTwo(8)` is true.
:::

:::qa
Why does the AND of n and n-1 turn a power of two into zero?
---
Subtracting `1` sends a borrow as far as the rightmost `1`. That `1` becomes `0`. The `0` bits below it become `1`. The bits on the left do not change. If another `1` sits on the left, it stays in both `n` and `n - 1`, so the AND is not zero. With a single `1`, nothing overlaps, and the AND is zero.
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
