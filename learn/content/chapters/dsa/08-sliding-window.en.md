---
title: Sliding Window
slug: sliding-window
section: dsa
description: The largest sum in a fixed window, and the longest substring with no repeated letter.
tags: [sliding-window, substring]
---

## Why it matters

There is a long line, and you have to look at a small piece of it. The piece is contiguous. You cannot skip a number in the middle and keep the one beside it. That piece is called a window. On an array it is a subarray. On a string it is a substring. Both have edges: one start, one end. The question is how to move the edges without adding the whole line again from the start.

This chapter asks three questions. On a fixed window, how is the first sum built, and how does the next sum slide out of the old sum? When no letter may repeat, how does the start jump forward? How do a fixed window and a grow-shrink window differ, and what do you keep in memory?

## Definition

A sliding window is a contiguous segment that moves across the row. A fixed window has a constant length `k`. You add the new right value and subtract the value that just fell off the left. A variable window grows on the right and moves the left forward until the segment is valid again. Both are one pass.

A tiny example: the sum of `{2, 1, 5}` is `8`. Slide one slot, drop `2`, and take `1`. The new sum is `7`.

:::diagram
title: A window of size 3 slides once
caption: The row is 2, 1, 5, 1, 3. The first window is 2 + 1 + 5 = 8. It slides one slot: drop 2, take 1, and the sum is 7.
lane: [2 1 5] | 1 | 3
lane: 2 | [1 5 1] | 3
:::

## Example

Brute means the first slow way. Here brute adds every window of length `k` from scratch, about `n` times `k` additions. Better means you count the steps. A fixed window keeps a running sum and updates it in `O(1)` per step. Optimal means you name the tight family, such as `O(n)` time and `O(1)` extra space. The unique-character window is that same optimal family. The left edge jumps to just after the previous copy of the current letter. It does not restart at zero.

### 1. Fixed size

The width of a fixed window is known in advance. In this program the width is `k`, and the value of `k` is `3`. Three numbers are inside. When a new number arrives from the right, an old number leaves from the left. The width stays `3`.

#### 1.2 Slide

`7` is not larger than `best`. `best` stays at `8`. `best` changes only when the new sum is strictly larger. On an equal sum the old `best` stays. This program does not need an index, only the largest sum, so an equal sum does not change the print.

```java WindowSum.java run
public class WindowSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
9
```

There is one line, because the question asks for the largest sum, not a list of windows. On the array `2, 1, 5, 1, 3` and window `3` the three sums are `8`, `7`, and `9`. `9` wins. That is the last window `5, 1, 3`. The first window `8` was the start of best. The middle window `7` could not beat it.

### 2. A moving start

Nobody hands the next window a width `k`. The rule is this: no letter may appear twice inside the substring. The end grows by one at every step. The start stays where it is while the rule holds, and it jumps forward when some letter shows up a second time inside the window.

#### 2.1 No repeat

The `longest` method returns a length, not the substring itself. The answer for `abca` is `3`. You can say `abc` or you can say `bca`. Both have length `3`. The program does not print letters, only that length. The answer for `bbbb` is `1`. Two `b` characters cannot stay in one window, so the longest safe window is one character.

#### 2.2 Last index of a letter

The method keeps an `int` array, size `26`, named `last`. `Arrays.fill` puts `-1` in every slot. `-1` means this letter has not been seen yet. Filling with zero would be wrong, because index `0` is a real place. `a` can sit there. "Not seen" and "seen at index zero" have to be different. `-1` is a place before the string.

```java UniqueWindow.java run
import java.util.Arrays;
public class UniqueWindow {
    static int longest(String s) {
        int[] last = new int[26];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        return best;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(longest("abca"));
        System.out.println(longest("bbbb"));
    }
}
```

**Expected output**

```output
3
1
```

### 3. Name the difference

Both programs walk one line. In both, the right edge moves forward. The difference is the width, and the thing you keep in the extra variables.

#### 3.2 What you store

> Remember this: the width of a fixed window does not change. A new number arrives and the old `a[i - k]` leaves. The start of a window that rejects a repeated letter jumps forward, the end does not move backward, and the answer is a length, not a full copy of the substring.

## Dry run

The row is {2, 1, 5, 1, 3} and k is 3. The first window 2 + 1 + 5 is 8. Drop 2 and add 1, and the sum is 7. Drop 1 and add 3, and the sum is 9. The best is 9, the only printed line. On abca the window grows to abc, length 3, then the second a pulls the start forward. On bbbb every repeat pulls the start onto the current b, so the best length is 1. The program prints 3, then 1.

## Common mistakes

- Subtracting the wrong left value. The value that leaves is a[i - k], not a[i].
- Updating the best before the first window is full.
- Moving the unique-window start backward. The start only moves forward.
- Using a fixed k on a problem whose window grows and shrinks. Name which window you have before you code the update.

## Summary

- **1. Fixed size.** The width of a fixed window is known in advance.
- **2. A moving start.** Nobody hands the next window a width `k`.
- **3. Name the difference.** The difference is the width, and the thing you keep in the extra variables.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** `k = 1` makes the average the largest element. One window is itself the average. An empty array or `k > n` cannot build a window.

## Practice

1. On the array `2, 1, 5, 1, 3` and `k = 3`, what is the sum of each of the three windows, and why does `best` become `8` first?

:::answer
**Answer:** The three sums are `8`, `7`, and `9`. `best` becomes `8` first because the first window is the seed. Indexes `0..2`: `2 + 1 + 5 = 8`. Slide: `8 + 1 - 2 = 7`, the window `1, 5, 1`.

```java Dsa08Q1.java run
public class Dsa08Q1 {
    public static void main(String[] args) {
        // first window seeds best, later windows are 7 then 9
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = a[0] + a[1] + a[2];
        System.out.println(sum);
        sum += a[3] - a[0];
        System.out.println(sum);
        sum += a[4] - a[1];
        System.out.println(sum);
    }
}
```

**Expected output**

```output
8
7
9
```
:::

2. At `i = 4`, why is `a[1]` subtracted from the sum? Why does `a[2]` stay inside the window at that moment?

:::answer
**Answer:** `a[1]` is subtracted because `i - k = 1`, and that slot is now outside the window. `a[2]` stays inside because the new start is `i - k + 1 = 2`. `i = 4` and `k = 3`.

```java Dsa08Q2.java run
public class Dsa08Q2 {
    public static void main(String[] args) {
        // i-k leaves, i-k+1 is the new start and stays
        int[] a = {2, 1, 5, 1, 3};
        int i = 4;
        int k = 3;
        System.out.println(i - k);
        System.out.println(i - k + 1);
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
1
2
1
5
```
:::

3. Why is it unnecessary to start `best` at zero in this program, and why can that start be a lie on negative windows?

:::answer
**Answer:** This positive program does not need a zero start. The first window's sum is the best. On negative windows a zero start is a lie. On `{-3, -1, -2}` with `k = 2`, the first window is `-4`. The second is `-3`.

```java Dsa08Q3.java run
public class Dsa08Q3 {
    public static void main(String[] args) {
        // real best is -3, and 0 would beat every real window
        int[] a = {-3, -1, -2};
        int k = 2;
        int sum = a[0] + a[1];
        int best = sum;
        sum += a[2] - a[0];
        if (sum > best) best = sum;
        System.out.println(best);
        System.out.println(0 > best);
    }
}
```

**Expected output**

```output
-3
true
```
:::

## Interview Q&A

:::qa
Why is the old sum not added again in a fixed window?
---
The next window differs from the old window in only two places. One new number arrives from the right. One old number leaves from the left. The middle numbers are in both windows. Adding them again is the same work done twice. `sum += a[i] - a[i - k]` updates those two places.
:::

:::qa
Which number is a[i - k], exactly?
---
`i` is the end of the new window. The width of the window is `k`, so the start of the new window is `i - k + 1`. The number sitting one step before that start is now outside. Its index is `i - k`. It is removed from the sum.
:::

:::qa
Why does the start of a unique window never move backward?
---
The end `i` only grows, and the start only moves forward or stays. There is no need to go backward, because a letter that was left behind before the start is no longer part of this window. Bringing it back inside can return the same repeat you already removed.
:::

:::qa
What does last[c] >= start mean?
---
`last[c]` is the previous place of that letter. If it is equal to the start or larger than the start, the previous copy is still inside the window. The new letter is a repeat. Move the start to `last[c] + 1`, immediately after the old copy. Then update `last[c]` with the current index.
:::

:::qa
Why is the store different in a fixed window and a grow-shrink window?
---
The question of a fixed window is a sum. A sum is one number. A new value arrived, an old value left, and that same number updates. There is no need to keep a list of the whole window. `k` is known and `i` is known, so the place of the window comes out as well.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — Easy
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
3. [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) — Medium
4. [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) — Medium
5. [Permutation in String](https://leetcode.com/problems/permutation-in-string/) — Medium
6. [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) — Medium
