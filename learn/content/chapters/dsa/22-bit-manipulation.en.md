---
title: Bit Manipulation
slug: bit-manipulation
section: dsa
description: AND, OR, XOR, shifts, counting set bits, and the power-of-two test.
tags: [bits, xor, shift]
---

## Introduction

A bit is `0` or `1`. A Java `int` is a line of such bits. Until now you have treated an `int` as a whole number and added or subtracted it. In this chapter the line inside that number becomes visible. The operators `AND`, `OR`, `XOR`, and shift work on that line, not on a decimal sum.

Abhishek, two small numbers are enough. The bits of `5` are `101`. The bits of `3` are `011`. Below I write only the bits that matter. An `int` has more bits, and in this pair those extra bits are `0`. From these two lines the value of `AND` becomes `1`, the value of `OR` becomes `7`, and the value of `XOR` becomes `6`. The value of `1 << 3` is `8`. Those four numbers are the four lines of BitOps.

The second file does two jobs. The bits of `13` are `1101`, so the count of set bits is `3`. A set bit means a bit that is `1`. `8` is a power of two, and `6` is not. A power-of-two number has only one bit equal to `1`. The test combines `n > 0` with `n & (n - 1)`.

First write the bits on paper, one above the other, then run the operator. Looking at `101` and `011` in columns is faster than memorizing the decimal. The code is small. The understanding is in the columns.

## 1. Bitwise ops

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka payment flags rakh sakta hai, jaise paid aur refunded. Yeh Razorpay ka private bit layout nahi hai.
en: A system like Razorpay's could keep flags on a payment, such as paid and refunded. This is an analogy, not Razorpay's source code.
:::

:::steps
title: Payment flags
subtitle: Like Razorpay keeping paid and refunded flags
nodes: Paid | Refunded | Result
captions: bit | bit | combine
pill: ok | ready
step: 1. Both on | AND is 1 only when both flags are on in that column | focus: 0
step: 2. A difference | XOR is 1 when one flag is on and the other is off | focus: 1
step: 3. Result | This node is Result. Its role in the picture is combine. | focus: 2
:::

### 1.1 AND OR XOR on 5 and 3

:::steps
title: AND OR XOR on 5 and 3
subtitle: Like a worked trace of AND OR XOR on 5 and 3
nodes: 5 | 4 + 1 = 5 | 4 | 100
captions: start | check | result | edge
pill: ok | trace
step: 1. 5 | The bit value of is , and the bit value of is . | focus: 0
step: 2. 4 + 1 = 5 | Written together they are . | focus: 1
step: 3. 4 | The middle bit, whose value is , is off in . | focus: 2
step: 4. 100 | The left bit, value , is off in . | focus: 3
:::

Break `5` apart. `4 + 1 = 5`. The bit value of `4` is `100`, and the bit value of `1` is `001`. Written together they are `101`. The middle bit, whose value is `2`, is off in `5`. `3` is `2 + 1`, which is `011`. The left bit, value `4`, is off in `3`.

Think of three columns, from left to right, with values `4`, `2`, and `1`.

`5` is `1 0 1`.

`3` is `0 1 1`.

The sign of `AND` is `&`. In a column the result becomes `1` only when the bit above is `1` and the bit below is also `1`. The column of value `4`: `1` and `0`, result `0`. The column of value `2`: `0` and `1`, result `0`. The column of value `1`: `1` and `1`, result `1`. The three columns are `001`. The decimal is `1`. That is why `5 & 3` prints `1`.

The sign of `OR` is `|`. A column becomes `1` when either side has a `1`. If both sides are `1`, the result still stays `1`. Value `4`: `1` and `0` give `1`. Value `2`: `0` and `1` give `1`. Value `1`: `1` and `1` give `1`. The result is `111`. `4 + 2 + 1 = 7`. The value of `5 | 3` is `7`.

The sign of `XOR` is `^`. XOR gives `1` when the two bits are different. If both are `0`, the result is `0`. If both are `1`, the result is `0`. Value `4`: `1` and `0` are different, result `1`. Value `2`: `0` and `1` are different, result `1`. Value `1`: `1` and `1` are the same, result `0`. The result is `110`. `4 + 2 = 6`. The value of `5 ^ 3` is `6`.

Keep the three operators in one sentence. `AND` asks for both. `OR` is happy with one. `XOR` asks for a difference. On `5` and `3` these three answers are `1`, `7`, and `6`. Do not memorize them separately. Pull them out of the columns.

A payment flag is the same shape of bit. Paid can be one column and refunded can be another. `AND` is on only when both flags are on in that column. `OR` is on when either flag is on. `XOR` is on when the flags disagree. The demo numbers are `5` and `3`. They are a small column exercise, not a private layout from a payments company.

### 1.2 A left shift

The sign of a shift is two `<` characters: `<<`. One `<` is a comparison. Two characters, `<<`, move bits to the left. `1 << 3` means slide the bits of the number `1` three places to the left. The empty place on the right receives a `0`.

Think of the bits of `1` as `0001`. One move left makes `0010`, which is `2`. The second move makes `0100`, which is `4`. The third move makes `1000`, which is `8`. It doubled three times: `1 * 2 * 2 * 2 = 8`. When no `1` falls off the left side, each left shift doubles the number. In this small example `1` moved left three times and became `8`.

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

The work of these operators is different from addition. `5 & 3` is the `AND` of bits, not five times three. In Java `^` is not the sign of a power. `^` is XOR, which keeps `1` on the bits that differ. `<<` does not compare smaller and larger. It slides bits.

If you look for a decimal `AND` of `5 & 3` on a calculator, you will get stuck. Write `101` and `011` on paper. Only the third column is `1` in both. That `1` is the answer. The other two operators come out of the same paper.

## 2. Count set bits

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka payment kitne flags on hain, yeh ginti nikal sakta hai. Paid aur refunded dono on hon to ginti badhti hai. Yeh Razorpay ka private code nahi hai.
en: A system like Razorpay's could count how many flags are on for a payment, such as paid and refunded. This is an analogy, not Razorpay's source code.
:::

:::steps
title: Count flags that are on
subtitle: Like Razorpay counting the flags that are on
nodes: Last | Shift | Count
captions: bit | right | total
pill: ok | ready
step: 1. Last flag | n and 1 says whether this bit is on | focus: 0
step: 2. Move on | A right shift brings the next flag into the last place | focus: 1
step: 3. Count | This node is Count. Its role in the picture is total. | focus: 2
:::

### 2.1 The last bit

:::steps
title: The last bit
subtitle: Like a worked trace of The last bit
nodes: 1 | 13 | 8 + 4 + 1 = 13 | 2
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | A set bit is a place where sits. | focus: 0
step: 2. 13 | The part worth is not there. | focus: 1
step: 3. 8 + 4 + 1 = 13 | From the left: is on, is on, is off, and is on. | focus: 2
step: 4. 2 | The way to read the last bit is . | focus: 3
:::

A set bit is a place where `1` sits. Break `13` apart. `8 + 4 + 1 = 13`. The part worth `2` is not there. The bits are `1101`. From the left: `8` is on, `4` is on, `2` is off, and `1` is on. There are three `1` bits. The count should be `3`.

The way to read the last bit is `n & 1`. The bits of `1` are `...0001`. `AND` keeps alive only the column where both sides are `1`. In the other columns the bit of `1` is `0`, so those columns are cut away. What remains is the last bit of the number. On an odd number the last bit is `1`, and the value of `n & 1` is `1`. On an even number the last bit is `0`, and the value of `n & 1` is `0`.

`13` is odd. The value of `13 & 1` is `1`. This `1` is added into the count. The count is not finished yet. The remaining bits are `110`, which is `6`. Bringing them into the last place needs a right shift. That is the next step.

The code writes `c += n & 1`. `c` starts at `0`. Each turn adds the last bit, whether it is `0` or `1`. Adding `0` does not grow the count, and the even bit is still accounted for. Adding only on an odd number would need a separate `if`. `AND` does the job of that `if`.

If these bits were flags on a payment, each `1` would be one flag that is on, such as paid or refunded. Counting set bits is counting how many of those flags are on. The demo counts the bits of `13`, which has three `1` bits. It does not claim a private flag layout.

### 2.2 Shift right

The sign of a right shift is `>>`. `n >>= 1` means `n = n >> 1`. The bits move one place to the right. The last bit falls off. `1101` moves right and becomes `110`. In decimal, half of `13`, rounded down, is `6`. On an odd number this is still an integer shift. There is no fraction. `13` becomes `6`, not `6.5`.

The loop runs as long as `n > 0`. Each turn does two jobs. Add the last bit into the count. Then shift `n` to the right. When `n` becomes zero, no set bit is left.

Here is the full trace of `13`.

`n = 13`, bits `1101`. `13 & 1 = 1`. The count is `1`. After the shift, `n = 6`, bits `110`.

`n = 6`. `6 & 1 = 0`. The count stays `1`. After the shift, `n = 3`, bits `11`.

`n = 3`. `3 & 1 = 1`. The count is `2`. After the shift, `n = 1`.

`n = 1`. `1 & 1 = 1`. The count is `3`. After the shift, `n = 0`.

`n > 0` is now false. The method returns `3`. There were three set bits in `1101`. The trace met those three `1` bits one by one.

In `BitCount.java` this loop is the `bits` method. The same class also has `powerOfTwo`. The whole file comes after section 3, so both methods are visible together. The first line of the output is `bits(13)`, which is `3`.

On zero the loop never runs, and the count stays `0`. Zero has no set bit. A negative number is not the topic of this method. The loop assumes `n > 0`. The demo sends `13`, which is positive.

## 3. Power of two

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka payment ek hi flag on rakh sakta hai, jaise sirf paid. Do flags on hon to yeh single-flag test fail hota hai. Yeh Razorpay ka private code nahi hai.
en: A system like Razorpay's could test that only one flag is on, such as paid and not also refunded. This is an analogy, not Razorpay's source code.
:::

:::steps
title: One flag on
subtitle: Like Razorpay checking a single payment flag
nodes: Flag | Minus | Zero
captions: one bit | n minus 1 | AND
pill: ok | ready
step: 1. Only paid | A single bit is 1, as in the bits 1000 of the number 8 | focus: 0
step: 2. The test | n and (n minus 1) is zero when the shape is a single flag | focus: 1
step: 3. Zero | This node is Zero. Its role in the picture is AND. | focus: 2
:::

### 3.1 One bit is on

:::steps
title: One bit is on
subtitle: Like a worked trace of One bit is on
nodes: 1 | 2 | 4 | 8
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | A power of two is a positive number you can build by doubling . | focus: 0
step: 2. 2 | In bits this is easy to see. | focus: 1
step: 3. 4 | Each time there is only one , and that moves one place to the left. | focus: 2
step: 4. 8 | Only the bit of value is on. | focus: 3
:::

A power of two is a positive number you can build by doubling `1`. `1`, `2`, `4`, `8`, `16`. In bits this is easy to see. `1` is `1`. `2` is `10`. `4` is `100`. `8` is `1000`. `16` is `10000`. Each time there is only one `1`, and that `1` moves one place to the left. The other bits are `0`.

`8` is a power of two. Its bits are `1000`. Only the bit of value `8` is on. `6` is not a power of two. `6` is `4 + 2`, bits `110`. Two bits are on. The test of a single `1` fails on `6`.

`1` is also a power of two. The value of `2` to the power `0` is `1`. In bits there is a single `1`. `0` is not a power of two. Zero has no bit on, and you do not build it by doubling `1`. That is why the code starts with `n > 0`. Zero and a negative number are false in this method, before the bit trick runs.

The demo prints two calls. `powerOfTwo(8)` is true. `powerOfTwo(6)` is false. Separately, the first line is `3` from `bits(13)`. The three lines arrive in that order.

A single flag on a payment has this same shape. If only paid is on, one bit is `1`. If paid and refunded are both on, two bits are `1`, and the single-flag test fails. That is an analogy for the test. The numbers in the file are `8` and `6`.

### 3.2 n and n-1

:::steps
title: n and n-1
subtitle: Like a worked trace of n and n-1
nodes: 1 | n & (n - 1) | 0 | n
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | A small calculation that tests a single is . | focus: 0
step: 2. n & (n - 1) | If the result is , and is positive, the number is a power of two. | focus: 1
step: 3. 0 | Watch how this runs on , column by column. | focus: 2
step: 4. n | column by column: and give , then three times and give . | focus: 3
:::

A small calculation that tests a single `1` is `n & (n - 1)`. If the result is `0`, and `n` is positive, the number is a power of two. Watch how this runs on `8`, column by column.

`8` is `1000`. `8 - 1 = 7`. `7` is `0111`. `AND` column by column: `1` and `0` give `0`, then three times `0` and `1` give `0`. The result is `0000`. It equals zero. `8 > 0` is also true. Together they make `powerOfTwo(8)` true.

The same calculation on `6`. `6` is `110`. `5` is `101`. The `AND` of `110` and `101` is `100`, decimal `4`. `4 == 0` is false. The method returns false. The second `1`, which sits on value `4`, stays alive in `n - 1` as well. `AND` leaves it. Zero is not produced.

The trick works because subtracting `1` causes a borrow. The borrow travels as far as the rightmost `1`, turns that `1` into `0`, and turns the `0` bits below it into `1`. The bits to the left of that `1` stay as they were. If there was another `1` on the left, it is in `n` and it is also in `n - 1`. `AND` keeps it as `1`. The result is not zero.

If there was only one `1`, the borrow turns that same `1` into `0`. Nothing that is `1` remains to its left. `n - 1` puts `0` in the place of that `1` and fills `1` below it. `AND` gives `0` in every column. `8` and `7` do exactly this. `4` and `3` do it too: the `AND` of `100` and `011` is zero. `2` and `1` also give zero.

In `6` the leftmost `1` survives the borrow. That is why `6` is not in the list. The bits of `12` are `1100`. The bits of `11` are `1011`. The `AND` is `1000`, not zero. `12` is not a power of two. The bits of `16` are `10000`. The bits of `15` are `01111`. The `AND` is zero. `16` is a power of two.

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

`return n > 0 && (n & (n - 1)) == 0` is one expression. In Java `&&`, if the first part is false, the second part is not run. If `n` is zero or negative, the method returns false. The `AND` with `n - 1` is looked at only when `n` is positive. Both `8` and `6` in the demo are positive, so the second part runs. On `8` it finds zero, which is true. On `6` it finds `4`, which is false.

> Remember this: the bits of `5` are `101` and the bits of `3` are `011`. `AND` keeps `1` where both are `1`. A power of two has only one bit equal to `1`, so `n & (n - 1)` is zero.

The loop in `bits` and this test do different jobs. The loop counts the `1` bits. The test asks whether that count is exactly one, and whether the number is positive. On `8` the count is one. On `6` the count is two. On `13` the count is three. Do not call a number with three bits on a power of two. Its three bits are on.

## Complexity

`5` in binary is `101` and `3` is `011`. AND is `001`, which is `1`. OR is `111`, which is `7`. XOR is `110`, which is `6`. `1 << 3` is `8`. These four operations sit on one word. A Java `int` is 32 bits. Time is `O(1)` and space is `O(1)`. A shift so large that the bits fall off can become `0`. Negative numbers are two's complement. `>>` keeps the sign and `>>>` fills with zero. The samples in this chapter are non-negative.

Counting set bits: each time read the last bit with `n & 1`, then shift. Up to 32 bits, so the time is `O(1)` because the width is fixed. `n & (n - 1)` turns off one set bit, so the iterations equal the set bits, still `O(1)` for an int. A power of two has one bit on: `n > 0 && (n & (n - 1)) == 0`. Zero is false. A negative is false. `1` is true, `2` is true, `3` is false.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| AND, OR, XOR, shift | `O(1)` | `O(1)` | One machine word. `5 & 3 = 1`, `5 | 3 = 7`, `5 ^ 3 = 6`, `1 << 3 = 8`. |
| Count set bits | `O(1)` | `O(1)` | The width 32 is fixed. `n & (n - 1)` turns off one bit. |
| Power of two | `O(1)` | `O(1)` | One bit on, and `n > 0`. Zero and negative are false. |
| Shift off the end | `O(1)` | `O(1)` | If the bits fall off, the value can be `0`. Java masks the shift distance, 5 bits for an `int`. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Single Number](https://leetcode.com/problems/single-number/). XOR of all is `O(n)` time and `O(1)` space. Two copies cancel. The problem does not give an empty array.
2. [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/). `O(1)` on a word. Treat it as unsigned, or a negative shift looks strange.
3. [Power of Two](https://leetcode.com/problems/power-of-two/). `O(1)`. `1` is true, `0` is false, a negative is false.
4. [Counting Bits](https://leetcode.com/problems/counting-bits/). From `0` through `n` is `O(n)`. `dp[i] = dp[i >> 1] + (i & 1)`.
5. [Reverse Bits](https://leetcode.com/problems/reverse-bits/). Thirty-two steps, `O(1)`. The order flips. Leading zeros matter.
6. [Missing Number](https://leetcode.com/problems/missing-number/). XOR or a sum is `O(n)` time and `O(1)` space. The range is `0` through `n`, and one number is missing.
7. [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/). XOR is the sum without carry, AND shifted is the carry. The bit loop is `O(1)`.
## Summary

- **1. Bitwise ops.** The bit value of `4` is `100`, and the bit value of `1` is `001`.
- **2. Count set bits.** From the left: `8` is on, `4` is on, `2` is off, and `1` is on.
- **3. Power of two.** A power of two is a positive number you can build by doubling `1`.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. The bits of `5` are `101` and the bits of `3` are `011`. What are the decimal answers of `&`, `|`, and `^`?

:::answer
Start from `5`, `101`, `3`, `011`. Until now you have treated an `int` as a whole number and added or subtracted it. In this chapter the line inside that number becomes visible. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Write the three moves of `1 << 3`: from `1` to `2`, then which numbers, and what is the final value?

:::answer
Start from `1 << 3`, `1`, `2`. An `int` has more bits, and in this pair those extra bits are `0`. From these two lines the value of `AND` becomes `1`, the value of `OR` becomes `7`, and the value of `XOR` becomes `6`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why are the bits of `13` equal to `1101`? Which place values are on?

:::answer
Start from `13`, `1101`. The bits of `13` are `1101`, so the count of set bits is `3`. A power-of-two number has only one bit equal to `1`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. How does the `bits` method turn the count on `13` into `1`, then `1`, then `2`, then `3`?

:::answer
Start from `bits`, `13`, `1`, `1`. When `n` becomes zero, no set bit is left. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. What does `n >>= 1` do to the last bit? After `13`, what does `n` become?

:::answer
Start from `n >>= 1`, `13`, `n`. `AND` keeps alive only the column where both sides are `1`. In the other columns the bit of `1` is `0`, so those columns are cut away. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is the `AND` of `8` and `7` zero? Why is the `AND` of `6` and `5` not zero?

:::answer
Start from `AND`, `8`, `7`, `AND`. When `n` becomes zero, no set bit is left. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why does `powerOfTwo` require `n > 0`? What should `0` be in this test?

:::answer
Start from `powerOfTwo`, `n > 0`, `0`. The bits of `13` are `1101`, so the count of set bits is `3`. A power-of-two number has only one bit equal to `1`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

On paper, write the bits of `9` and `6`. `9` is `1001`, because `8 + 1`. `6` is `0110`. Do not use three columns. Build four columns. Write the binary of `9 & 6`, `9 | 6`, and `9 ^ 6`, then the decimal. Separately, reach `16` from `1 << 4` with four left moves.

After that, write the trace of `bits(7)`. The bits of `7` are `111`. On each turn, write `n & 1` and the `n` after the shift. The count should come out as `3`. Then write `n` and `n - 1` in bits for `powerOfTwo(16)` and `powerOfTwo(12)`. On `16` the `AND` should be zero. On `12` it should not be zero. Under each answer, write one sentence about which column stayed alive. Do not write a Java file. These four bit calculations are the assignment.

## Q&A

:::qa
Why do AND, OR, and XOR give different answers on 5 and 3?
---
Place the bits one above the other. `5` is `101`, and `3` is `011`. `AND` keeps `1` only in the column where both are `1`. That is only the last column. The result is `001`, decimal `1`.

`OR` keeps `1` in a column where either side has a `1`. All three columns become `1`. The value of `111` is `7`. `XOR` keeps `1` in a column where the bits differ. The first two columns differ, and the last column is the same. The result is `110`, decimal `6`. The three operators are three rules. The numbers are the same two numbers.
:::

:::qa
How does a left shift double a number?
---
A left shift takes each bit to a higher place. The place values are `1`, `2`, `4`, and `8`. Moving one place left sends each `1` to a place that is twice as large. The right side is filled with `0`. The bits of `1` go from `0001` to `0010`, which is `2`.

`1 << 3` does this three times. `1`, `2`, `4`, then `8`. The `<` of a comparison is one character. The `<<` of a shift is two characters. Do not read this sign with another meaning, the way people sometimes misread `^`. The last line of the output, `8`, is this three-move shift.
:::

:::qa
Why do the last bit and the right shift run together while counting set bits?
---
`n & 1` pulls out only the last bit of the number. The value of `13 & 1` is `1`. The count grows from it. The next bit is not in the last place yet. Bringing it into the last place is what `n >>= 1` does. `1101` becomes `110`, decimal `6`.

Then the same two jobs repeat. `6` is even, the last bit is `0`, and the count does not grow. On `3` a `1` is added. On `1` a `1` is added. The loop stops when `n` becomes zero. Three `1` bits were found, which are the three bits that are on in `1101`. The method returns that same `3`.
:::

:::qa
What is special about the bits of a power of two?
---
The bits of `1`, `2`, `4`, `8`, and `16` have a single `1`: `1`, `10`, `100`, `1000`, `10000`. The other bits are `0`. If two `1` bits appear, the number is the sum of two different powers. `6` is `4 + 2`, bits `110`. That is not a power of two.

`8` has a single `1`, so `powerOfTwo(8)` is true. `6` has two `1` bits, so it is false. Keep `1` in this list as well. A lone `1` is `2` to the power zero. Do not keep `0`. No bit is on in it.
:::

:::qa
Why does the AND of n and n-1 turn a power of two into zero?
---
Subtracting `1` sends a borrow as far as the rightmost `1`. That `1` becomes `0`. The `0` bits below it become `1`. The bits to its left do not change. If there is another `1` on the left, it stays in both `n` and `n - 1`. The `AND` is not zero.

If there was only one `1`, nothing remains on the left. `8` is `1000`, `7` is `0111`, and the `AND` is `0000`. `6` is `110`, `5` is `101`, and the `AND` is `100`, which is `4`. Zero was not found, so `6` fails. The method also requires `n > 0`, so that zero does not enter this trick.
:::

:::qa
How would you say a small bit test in an interview?
---
First write a short form of the bits, not a full 32-bit dump. Call `5` `101`, and call `3` `011`. Say the rule of the operator on one column, then add the decimal. On `AND` that is `1`, on `OR` that is `7`, and on `XOR` that is `6`. On a shift, call `1 << 3 = 8` three doubles.

On a power of two, first talk about the single bit, then show `n & (n - 1) == 0`. `8` and `7` give zero. `6` and `5` do not give zero. The count of set bits is separate: `n & 1` and a right shift. On `13` that count is `3`. Saying that trace is enough. There is no need to memorize a long formula.
:::
