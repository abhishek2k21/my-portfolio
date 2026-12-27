---
title: Sliding Window
slug: sliding-window
section: dsa
description: The largest sum in a fixed window, and the longest substring with no repeated letter.
tags: [sliding-window, substring]
---

## Why it matters

Given a long line, you often need to inspect a small contiguous piece without skipping elements in the middle. That piece is a window—a subarray on an array or a substring on a string—and the key question is how to slide its start and end edges without re-summing everything from scratch.

This chapter asks three questions: how a fixed window builds its initial sum and slides in constant time, how a no-repeat window jumps its start edge forward, and how fixed and grow-shrink windows differ in what they keep in memory.

## Definition

A sliding window is a contiguous segment moving across a row. A fixed window has a constant length `k`, adding the new right value and subtracting the left value that fell off, whereas a variable window expands on the right and shifts the left forward until valid again—both in a single pass.

As a quick example, `{2, 1, 5}` sums to `8`; sliding one slot drops `2` and adds `1`, giving `7`.

:::diagram
title: A window of size 3 slides once
caption: The row is 2, 1, 5, 1, 3. The first window is 2 + 1 + 5 = 8. It slides one slot: drop 2, take 1, and the sum is 7.
lane: [2 1 5] | 1 | 3
lane: 2 | [1 5 1] | 3
:::

## Example

Brute means the first slow approach—summing every `k`-length window from scratch for roughly `n * k` additions. Better means counting the steps by keeping a running sum and updating it in `O(1)` per step. Optimal means naming the tight family, `O(n)` time and `O(1)` extra space, and the unique-character window shares that optimal shape by jumping its left edge past the previous copy of a repeated letter rather than restarting at zero.

### 1. Fixed size

A fixed window's width `k` is known in advance—here `k = 3`, so three numbers sit inside at a time, and whenever a new number enters on the right an old one leaves on the left.

#### 1.1 First window

If `k` exceeds the array length, the first loop goes out of bounds; here `k = 3` and length is `5` (with `k >= 1`), so the initial window is safe.

#### 1.2 Slide

Since `7` is not larger than `best` (`8`), `best` stays `8`—it updates only when the new sum is strictly larger, because this program only needs the maximum sum rather than an index.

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

There is only one output line because the question asks for the largest sum, not a list of windows: on `2, 1, 5, 1, 3` with `k = 3`, the three sums are `8`, `7`, and `9`, so the final window `5, 1, 3` wins with `9`.

### 2. A moving start

For the next window, no fixed width `k` is given—instead, no letter may repeat inside the substring. The end grows by one at every step while the start stays put as long as the rule holds, jumping forward whenever a letter appears a second time inside the window.

#### 2.1 No repeat

The `longest` method returns a length rather than the substring itself: for `abca`, both `abc` and `bca` have length `3`, while for `bbbb` two `b` characters cannot coexist so the longest safe window is `1`.

#### 2.2 Last index of a letter

The method uses a `128`-slot `int` array named `last` filled with `-1` via `Arrays.fill`, meaning "not seen yet." Using `0` instead would be wrong because index `0` is a real position where the first character can sit, so `-1` keeps "unseen" distinct from "seen at index zero." Sizing to `128` covers all standard ASCII characters (including uppercase like `'A'`, digits, and spaces) without crashing; for full Unicode, use a `HashMap` (in the Hashing chapter).

```java UniqueWindow.java run
import java.util.Arrays;
public class UniqueWindow {
    static int longest(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i);
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        return best;
    }
    public static void main(String[] args) {
        // lesson sample (handles mixed case like "abA" via 128 ASCII slots)
        System.out.println(longest("abca"));
        System.out.println(longest("bbbb"));
        System.out.println(longest("abA"));
    }
}
```

**Expected output**

```output
3
1
3
```

### 3. Name the difference

Both programs walk one line. In both, the right edge moves forward. The difference is the width, and the thing you keep in the extra variables.

#### 3.1 Generic shrink template

A variable-size window moves like a caterpillar: its head (`right`) stretches forward one step at a time, and its tail (`left`) catches up in a `while` loop. Where you update `best` depends on whether you want a **maximum** or **minimum** window:
- **Maximum window** (shrink while *invalid*): update `best` **after** the `while` loop, once the window is valid again.
- **Minimum window** (shrink while *valid*): update `best` **inside** the `while` loop before removing `a[left]`.

```text
// Maximum valid window:
int left = 0;
for (int right = 0; right < n; right++) {
    // 1. add a[right] to the window
    while (/* window is invalid */) {
        // 2. remove a[left] from the window
        left++;
    }
    // 3. window is valid now -> update best (max)
}

// Minimum valid window:
int left = 0;
for (int right = 0; right < n; right++) {
    // 1. add a[right] to the window
    while (/* window is valid */) {
        // 2. window is valid now -> update best (min)
        // 3. remove a[left] from the window
        left++;
    }
}
```

#### 3.2 What you store

> Remember this: the width of a fixed window does not change. A new number arrives and the old `a[i - k]` leaves. The start of a window that rejects a repeated letter jumps forward, the end does not move backward, and the answer is a length, not a full copy of the substring.

## Dry run

The row is `{2, 1, 5, 1, 3}` with `k = 3`: the first window `2 + 1 + 5` is `8`, dropping `2` and adding `1` gives `7`, and dropping `1` and adding `3` gives `9`, so `best` prints `9`. On `abca`, the window grows to `abc` (length `3`) before the second `a` pulls `start` forward; on `bbbb`, every repeat pulls `start` onto the current `b` (`1`); and on `abA`, `'a'` and `'A'` have distinct ASCII codes so all `3` characters stay unique, printing `3`, `1`, then `3`.

## Common mistakes

- Subtracting the wrong left value. The value that leaves is a[i - k], not a[i].
- Updating the best before the first window is full.
- Moving the unique-window start backward. The start only moves forward.
- Using a fixed k on a problem whose window grows and shrinks. Name which window you have before you code the update.

## Summary

- **1. Fixed size.** The width `k` is known in advance; slide by adding `a[i]` and subtracting `a[i - k]`.
- **2. A moving start.** For no-repeat substrings, `start` jumps to `last[c] + 1` when `last[c] >= start` and never moves backward.
- **3. Shrink template.** For maximum windows, update `best` after shrinking the invalid window; for minimum windows, update `best` inside the valid `while` loop.
- Fixed windows keep a running sum, while variable windows track validity (such as last-seen indexes or counts) and report a length.
- **Edge cases.** `k = 1` picks the largest element, one window is itself the best, and an empty array or `k > n` cannot form a fixed window.

## Practice

1. On the array `4, 2, 1, 7, 8` and `k = 3`, what is the sum of each of the three windows, and why does `best` become `7` first?

:::answer
**Answer:** The three sums are `7`, `10`, and `16`. `best` becomes `7` first because the first window is the seed. Indexes `0..2`: `4 + 2 + 1 = 7`. Slide: `7 + 7 - 4 = 10`, then `10 + 8 - 2 = 16`.

```java Dsa08Q1.java run
public class Dsa08Q1 {
    public static void main(String[] args) {
        // first window seeds best, later windows are 10 then 16
        int[] a = {4, 2, 1, 7, 8};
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
7
10
16
```
:::

2. On `5, 3, 6, 2, 9` at `i = 4` and `k = 3`, why is `a[1]` (`3`) subtracted from the sum? Why does `a[2]` (`6`) stay inside the window at that moment?

:::answer
**Answer:** `a[1]` (`3`) is subtracted because `i - k = 1`, and that slot is now outside the window. `a[2]` (`6`) stays inside because the new start is `i - k + 1 = 2`.

```java Dsa08Q2.java run
public class Dsa08Q2 {
    public static void main(String[] args) {
        // i-k leaves, i-k+1 is the new start and stays
        int[] a = {5, 3, 6, 2, 9};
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
3
6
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
3. [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) — Medium (solvable with §3.1 minimum shrink template)
4. [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) — Medium (solvable with §3.1 maximum shrink template + int[128]/HashMap freq; HashMap in ch09)
5. [Permutation in String](https://leetcode.com/problems/permutation-in-string/) — Medium (solvable with fixed window / §3.1 shrink template + int[128]/HashMap freq; HashMap in ch09)
6. [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) — Medium (solvable with §3.1 maximum shrink template)
