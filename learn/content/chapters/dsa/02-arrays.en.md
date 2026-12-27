---
title: Arrays
slug: arrays
section: dsa
description: A prefix turns a range into one subtraction, right rotate shifts by 1 or k steps, and Kadane keeps the best contiguous sum.
tags: [arrays, prefix-sum, rotation]
---

## Why it matters

You already know array slots, indexes, and `length`. Here questions land directly on that row: summing a range in `O(1)`, rotating by `1` or `k` steps, and finding the best contiguous subarray sum. The prefix sample is `2, 1, 3, 4` (`10` total, `8` for `1..3`), and the rotate samples are `1, 2, 3, 4` and `1, 2, 3, 4, 5`.

## Definition

An array is a fixed row of slots where index `0` is the first slot and `length - 1` is the last legal index.

A prefix at index `i` is the total from `0` through `i`, inclusive. A right rotation by one moves the last value to index `0` and shifts the rest one step right, while Kadane's running sum tracks the best contiguous stretch ending at the current index.

As a quick example, the prefix of `{2, 1, 3}` is `{2, 3, 6}`, so the sum from index `1` through `2` is `6 - 2 = 4`, where `2` is the total before the range.

:::diagram
title: Index 0 is the first slot
caption: Five values share one array. Slot 0 holds 4. The length is 5, so the last legal index is 4. Index 5 is outside the array.
lane: [0] 4 | [1] 7 | [2] 3 | [3] 8 | [4] 5
:::

## Example

Brute means the first slow approach—here, summing each range in a fresh loop so the row gets reread every time. Better means counting the steps: build the prefix once in `O(n)`, then answer each range in one subtraction. Optimal means naming that tight family, such as `O(1)` per query when the array does not change. Similarly, a second array gives a correct rotate using extra space, whereas the optimal in-place walk saves the last value and shifts from the end. Kadane's algorithm keeps the best contiguous stretch in a single pass.

### 1. Prefix sums

Adding a range from scratch every time becomes expensive. A prefix keeps that sum in advance. One slot remembers the total up to here.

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

A right rotate by one moves every value one index forward and brings the last slot's value to the front. The array's length stays the same—only the values shift.

#### 2.1 Index movement (by 1)

```text
last = a[length - 1]
a[i] = a[i - 1]    // i from the end down to 1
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

#### 2.2 Rotate by k (3-reverse trick)

Picture a five-coach train `[1, 2, 3, 4, 5]` where the last `k = 2` coaches must move to the front. Shifting one coach at a time `k` times costs `O(n * k)`. Instead, reverse three times: reverse the whole train (`5, 4, 3, 2, 1`), reverse the first `k` coaches (`4, 5, 3, 2, 1`), and reverse the remaining `n - k` coaches (`4, 5, 1, 2, 3`). Always normalize `k = ((k % n) + n) % n` first so both `k >= n` and negative `k` (left rotation) wrap cleanly. This runs in `O(n)` time and `O(1)` extra space.

```java RotateByK.java run
import java.util.Arrays;
public class RotateByK {
    static void reverse(int[] a, int l, int r) {
        while (l < r) {
            int t = a[l];
            a[l] = a[r];
            a[r] = t;
            l++;
            r--;
        }
    }
    static void rotate(int[] a, int k) {
        int n = a.length;
        if (n == 0) return;
        k = ((k % n) + n) % n;
        reverse(a, 0, n - 1);
        reverse(a, 0, k - 1);
        reverse(a, k, n - 1);
    }
    public static void main(String[] args) {
        // rotate right by k = 2, k = 7 (wraps), and k = -1 (left by 1)
        int[] a = {1, 2, 3, 4, 5};
        rotate(a, 2);
        System.out.println(Arrays.toString(a));
        int[] b = {1, 2, 3, 4, 5};
        rotate(b, 7);
        System.out.println(Arrays.toString(b));
        int[] c = {1, 2, 3, 4, 5};
        rotate(c, -1);
        System.out.println(Arrays.toString(c));
    }
}
```

**Expected output**

```output
[4, 5, 1, 2, 3]
[4, 5, 1, 2, 3]
[2, 3, 4, 5, 1]
```

### 3. Kadane's algorithm

#### 3.1 The running sum

Walk through the trace step by step:

- `1` arrives: `-2 + 1` is `-1`, while `1` alone is larger, so `cur` and `best` both become `1` and the old negative stretch is left behind.
- `-3` arrives: `1 + -3` is `-2`, which beats `-3` alone, so `cur` becomes `-2` while `best` stays `1`.
- `4` arrives: `-2 + 4` is `2`, while `4` alone is larger, so both `cur` and `best` jump to `4` as a new stretch starts.
- `-1` arrives: `4 + -1` is `3`, which beats `-1` alone so the stretch continues with `cur = 3` and `best = 4`.
- `2` arrives: `3 + 2` is `5`, raising both `cur` and `best` to `5`.
- `1` arrives: `5 + 1` is `6`, raising both `cur` and `best` to `6` for the window `4, -1, 2, 1`.
- `-5` and `4` arrive: `cur` drops to `1` and then `5`, staying below `6`, so `6` remains the final answer.

An empty array is not allowed for this method because reading `a[0]` would crash, so the caller must check the length first. On a single-element array the loop never runs, and that sole element is the best sum even if it is negative.

#### 3.2 All negative, and a zero

The third sample is `{0}`, where the loop does not run and the output is `0`. Zero is a valid subarray—it neither beats positive windows nor breaks the all-negative rule.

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

> Keep this: at each index, either add the old sum or start a new stretch here. `best` never falls because a later `cur` got smaller. Do not read `a[0]` on an empty array.

## Dry run

`2, 1, 3, 4` builds prefix `2, 3, 6, 10`, printing `10` and `10 - 2 = 8` for `1..3`. Rotate turns `1, 2, 3, 4` into `4, 1, 2, 3` (printing `4, 1, 3`), `RotateByK` turns `{1, 2, 3, 4, 5}` into `[4, 5, 1, 2, 3]` for `k = 2` and `k = 7` and `[2, 3, 4, 5, 1]` for `k = -1`, and Kadane prints `6`, `-1`, and `0`.

## Common mistakes

- Subtracting prefix[L] instead of prefix[L - 1], which drops a[L].
- Looking left of index 0. A range that starts at 0 is just prefix[R].
- Rotating from the left. The first write destroys the next original value.
- Reading a[length]. The last legal index is length - 1, and an empty array has no slot 0 for Kadane.

## Summary

- **Prefix.** Add once. The sum from `L` to `R` is `pre[R] - pre[L - 1]`. When `L` is `0`, the answer is `pre[R]`.
- **Rotate.** For one step, save the last value and shift from the end; for `k` steps, normalize `k = ((k % n) + n) % n` and run three reverses (full, `0..k-1`, `k..n-1`) in `O(n)` time and `O(1)` space.
- **Bounds.** Index `0` is the first slot. The last legal index is `length - 1`. `a[length]` is outside the array.
- **Kadane.** At each index, add the old sum or start a new stretch here. `best` does not fall because `cur` got smaller.
- **Edges.** Do not read `a[0]` on an empty array. If every value is negative, the largest number is the best. A lone `0` is valid.

## Practice

1. On the array `5, 2, 6, 1`, what is `pre[2]`, and which indexes does that sum cover?

:::answer
**Answer:** `pre[2]` is `13`. That sum covers indexes `0`, `1`, and `2`: `5 + 2 + 6`. `a` is `{5, 2, 6, 1}`. `pre[0]` is `5` by itself. `pre[1]` is `5 + 2 = 7`. `pre[2]` is `7 + 6 = 13`.

```java Dsa02Q1.java run
public class Dsa02Q1 {
    public static void main(String[] args) {
        // prefix at index 2 covers slots 0, 1, and 2
        int[] a = {5, 2, 6, 1};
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
13
13
```
:::

2. On `3, 8, 2, 4`, why is the sum from indexes `1` through `3` equal to `pre[3] - pre[0]`? Why is `pre[3] - pre[1]` wrong?

:::answer
**Answer:** `14` is right (`8 + 2 + 4`). `pre[3] - pre[1]` is `6`, and that is wrong. The prefix is `3, 11, 13, 17`. `pre[3]` is `17`, and subtracting `pre[0] = 3` leaves `14`, whereas subtracting `pre[1]` drops `8` as well.

```java Dsa02Q2.java run
public class Dsa02Q2 {
    public static void main(String[] args) {
        // subtract the slot before the range, not the range start
        int[] a = {3, 8, 2, 4};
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
14
6
```
:::

3. On `5, 2, 6, 1`, why should the prefix loop not start at `i = 0`?

:::answer
**Answer:** A loop from `i = 0` asks for `pre[-1]`, and that slot does not exist. The safe start writes `pre[0] = a[0] = 5`, then lets `i` begin at `1`.

```java Dsa02Q3.java run
public class Dsa02Q3 {
    public static void main(String[] args) {
        // seed index 0 by hand, then add from index 1
        int[] a = {5, 2, 6, 1};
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
5
7
13
14
```
:::

## Interview Q&A

:::qa
When is a prefix sum better than a simple loop?
---
When many ranges are asked on the same array. The build happens once in `O(n)`. Each range after that is one subtraction. Without a prefix, every range runs its own loop. A hundred long ranges can read the whole list a hundred times. On one short range the win is small.
:::

:::qa
When is pre[R] - pre[L] correct, and when is it not?
---
In this chapter `pre[i]` is the sum from index `0` through `i`, including `i`. If you want the range from `L` to `R`, the extra piece on the left is from `0` through `L - 1`. Remove it with `pre[L - 1]`. `pre[L]` has already stored `a[L]`. Removing that also removes the first value of the range.
:::

:::qa
Why should the right-rotate loop walk from the end?
---
Each step writes the left value into the right slot. The old value of the right slot must already be safe. When you walk from the end, that value has either moved further right, or it sits in `last`. When you walk from the left, the first write erases the original of the next slot.
:::

:::qa
When is a second array fine for a rotate?
---
When extra space is allowed and you want the code to be direct. In the new array you can write the index `(i + 1) % length`. The old array stays safe. It is easier to read, because you are not afraid of an overwrite.
:::

:::qa
Why does the output print only some indexes?
---
So that you build the full line yourself, instead of lifting the output with your eyes. The prefix program shows the final total and one range, not the middle `pre[1]` and `pre[2]`. The rotate program shows `a[0]`, `a[1]`, and `a[3]`. `a[2]` stays hidden. You should know that the hidden slot is also correct.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) — Easy
2. [Rotate Array](https://leetcode.com/problems/rotate-array/) — Medium
3. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Medium
4. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
5. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium (later, after ch09 prefix-sum + HashMap)
6. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) — Medium (later, after prefix-sum)
