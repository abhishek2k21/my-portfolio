---
title: Two Pointers
slug: two-pointers
section: dsa
description: Find a pair from both ends of a sorted list, check a palindrome, and use same-direction slow/fast pointers.
tags: [two-pointers, pair, palindrome]
---

## Why it matters

On a sorted line, opposite-end two pointers (`i` from the left, `j` from the right) solve pair sum and palindrome checks in `O(n)` instead of `O(n²)`. We also cover when unsorted data breaks this rule and how same-direction (`slow`/`fast`) two pointers work.

## Definition

Two pointers are two indexes on a row or string that either start at opposite ends and move toward each other (pair sum, palindrome) or move in the same direction at different speeds (`slow` writer and `fast` scout). In a sorted pair sum, the left index moves right when the sum is too small and the right index moves left when the sum is too large, while a palindrome check compares characters at both ends.

As a quick example, `{1, 4}` with target `5` hits at the two ends—a small sum moves the left index forward, and a large sum moves the right index backward.

:::diagram
title: Both ends, target 6
caption: The sorted row is 1, 2, 4, 7. 1 + 7 is 8, above the target 6, so the right index steps in. Then 1 + 4 is 5, below the target, so the left index steps in. 2 + 4 is 6.
lane: i = 1 | 2 | 4 | j = 7
lane: i = 1 | 2 | 4 | j = 4
lane: i = 2 | 4 | j = 4
:::

## Example

Brute means the first slow approach—here, checking every pair in a nested loop for `O(n²)` sums. Better means counting the steps: in sorted order, each step discards an end that cannot be part of the answer. Optimal means naming the tight family, `O(n)` time and `O(1)` extra space, and the palindrome check shares that same optimal shape with `O(n)` character comparisons and no extra string.

### 1. Both ends

In a pair sum, both pointers start at opposite ends of the array, leaving the middle indexes untouched until one of the ends walks toward them.

#### 1.1 Start at the edges

Place the left pointer at `i = 0` and the right pointer at `j = a.length - 1`; at each step at least one pointer steps inward.

#### 1.2 Which side moves

`4 + 2` and `1 + 4` are not checked separately in this call: `2` was already retired because `2 + 7` was only `9` and `7` was the largest partner left, so any smaller partner cannot reach `10`.

```java PairSum.java run
public class PairSum {
    static boolean hasPair(int[] a, int target) {
        int i = 0, j = a.length - 1;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) return true;
            if (sum < target) i++;
            else j--;
        }
        return false;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 4, 7};
        System.out.println(hasPair(a, 6));
        System.out.println(hasPair(a, 10));
    }
}
```

**Expected output**

```output
true
false
```

The first line is `true` for target `6` (using `2 + 4`) and the second is `false` for target `10`, since Java prints booleans without quotes. If the second line ever came out `true`, either the target changed or the array was no longer sorted—this method does not sort on its own.

### 2. Palindrome

A palindrome also uses two ends, except no sum is built here: each pair of characters must match, and both pointers always move together.

#### 2.1 Compare chars

A palindrome reads the same forward and backward: `level` is `l, e, v, e, l` in both directions, whereas `java` starts with `j` forward and `a` backward, failing on the very first pair.

`i` walks from `0` and `j` walks from `s.length() - 1`, using `charAt` to inspect each character. If `s.charAt(i) != s.charAt(j)`, one mismatch is enough to return `false` immediately because checking the rest of the string cannot repair it.

When both characters match, `i` advances by one and `j` steps back by one. Unlike pair sum, where only one pointer moves at a time, both sides of a palindrome mirror must move together—moving only one side would compare a letter against the wrong mirror position.

#### 2.2 Meet in the middle

```java PalindromeCheck.java run
public class PalindromeCheck {
    static boolean isPal(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(isPal("level"));
        System.out.println(isPal("java"));
    }
}
```

**Expected output**

```output
true
false
```

The first line is `true` for `level` (matching `l` with `l` and `e` with `e`, leaving `v` in the middle) and the second is `false` for `java` (where `j` and `a` differ on the first check). Both lines print `boolean` values just like the pair-sum program—the question changed, not the output type.

### 3. When this fails

#### 3.1 Unsorted data

Opposite-end pair sum relies on one invariant: the smallest remaining value is on the left and the largest is on the right. On an unsorted array such as `{8, 2, 1, 5}` with target `10`, `8 + 5 = 13 > 10` moves `j` left to `1`; then `8 + 1 = 9 < 10` moves `i` right to `2`, retiring `8`; finally `2 + 1 = 3 < 10` ends the loop and returns `false`, missing the valid pair `8 + 2 = 10`. Sort first (when original indexes are not needed) or use a `HashMap` (in the Hashing chapter).

### 4. Same-direction two pointers

#### 4.1 Slow and fast scout

Two pointers do not always start at opposite ends. In same-direction two pointers, both start on the left: a `fast` scout inspects every element while a `slow` writer marks where the next valid element should land—for example, removing duplicates from a sorted array in-place without extra memory.

```java RemoveDupesDemo.java run
public class RemoveDupesDemo {
    static int removeDuplicates(int[] a) {
        if (a.length == 0) return 0;
        int slow = 1;
        for (int fast = 1; fast < a.length; fast++) {
            if (a[fast] != a[fast - 1]) {
                a[slow] = a[fast];
                slow++;
            }
        }
        return slow;
    }
    public static void main(String[] args) {
        // slow tracks where the next unique element lands
        int[] a = {1, 1, 2, 2, 3};
        int len = removeDuplicates(a);
        System.out.println(len);
        for (int i = 0; i < len; i++) System.out.println(a[i]);
    }
}
```

**Expected output**

```output
3
1
2
3
```

## Dry run

On `{1, 2, 4, 7}`, target `6` walks `1 + 7 = 8`, `1 + 4 = 5`, `2 + 4 = 6` (`true`), while `10` returns `false`. `level` prints `true`, `java` prints `false`, and `RemoveDupesDemo` returns length `3` (`1, 2, 3`) for `{1, 1, 2, 2, 3}`.

## Common mistakes

- Using two pointers on an unsorted row for pair sum. The move rules need sorted order.
- Letting the indexes cross and still adding a[i] + a[i]. The loop must stay i < j.
- Skipping letters in a palindrome without agreeing the rule. This program compares every character, including spaces if they are present.
- Moving both ends after a mismatch. A mismatch is already the answer false.

## Summary

- **1. Both ends.** In a sorted pair sum both pointers start at opposite ends: move `i++` when the sum is small, `j--` when it is large.
- **2. Palindrome.** Both ends compare characters and move together (`i++`, `j--`); one mismatch returns `false`.
- **3. When this fails.** Opposite-end pair sum needs sorted order (`{8, 2, 1, 5}` for target `10` misses `8 + 2`); sort first or use a `HashMap`.
- **4. Same-direction pointers.** A `fast` scout scans every element while a `slow` writer tracks where the next valid item lands (e.g. in-place duplicate removal).
- **Edge cases.** An empty or one-element array has no pair (`i < j` stops), two equal numbers need distinct indexes, and sorting loses original indexes unless saved.

## Practice

1. On the array `2, 3, 5, 8, 11` and target `10`, which values meet, and how do the pointers reach them?

:::answer
**Answer:** The values are `2` and `8`. Their sum is `10`. `i` starts on `2` and `j` starts on `11`. `2 + 11 = 13`, which is above target `10`, so `j` moves to `8` and `2 + 8 = 10` hits.

```java Dsa07Q1.java run
public class Dsa07Q1 {
    public static void main(String[] args) {
        // 2+11 is too big, then 2+8 hits 10
        int[] a = {2, 3, 5, 8, 11};
        int i = 0;
        int j = a.length - 1;
        System.out.println(a[i] + a[j]);
        j--;
        System.out.println(a[i] + a[j]);
        System.out.println(a[i]);
        System.out.println(a[j]);
    }
}
```

**Expected output**

```output
13
10
2
8
```
:::

2. On `3, 4, 7, 9, 12` with target `17`, why is `3` left behind after the first step, even though `3 + 12` is still only `15`?

:::answer
**Answer:** `3` is left behind because its largest partner is `12`, and `3 + 12 = 15` is still short of `17`. The left pointer moves forward to `4`, giving `4 + 12 = 16`.

```java Dsa07Q2.java run
public class Dsa07Q2 {
    public static void main(String[] args) {
        // 3+12 is 15, still short of 17, so 3 is retired
        int[] a = {3, 4, 7, 9, 12};
        int i = 0;
        int j = 4;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[0]);
        System.out.println(a[i] + a[j]);
    }
}
```

**Expected output**

```output
15
3
16
```
:::

3. On `2, 3, 5, 8, 11`, when the sum is larger than target `10`, why does `j` shrink? If the array is sorted, what happens to that sum if you grow `i` instead?

:::answer
**Answer:** `j` shrinks because the right end is the large number. Growing `i` makes the sum larger (`3 + 11 = 14`). Move `j` to `8` and `2 + 8 = 10`, so the sum falls.

```java Dsa07Q3.java run
public class Dsa07Q3 {
    public static void main(String[] args) {
        // growing i makes 14, shrinking j makes 10
        int[] a = {2, 3, 5, 8, 11};
        System.out.println(a[0] + a[4]);
        System.out.println(a[1] + a[4]);
        System.out.println(a[0] + a[3]);
    }
}
```

**Expected output**

```output
13
14
10
```
:::

## Interview Q&A

:::qa
How does a pair sum come out of two pointers on a sorted array?
---
The left pointer sits on the smallest remaining number and the right pointer sits on the largest. When their sum is smaller than the target, the left pointer moves forward, because the new left number is larger. When the sum is larger, the right pointer moves backward, because the new right number is smaller.
:::

:::qa
In the walk for target 6, why do 1 and 7 join first?
---
The pointers start at the ends, not in the middle. The first pair is `1` and `7`, even though the real pair is `2` and `4`. Their sum is `8`, larger than the target, so `7` leaves. Then the sum of `1` and `4` is `5`, smaller than the target, so `1` leaves.
:::

:::qa
How is a palindrome check different from the two pointers used for a sum?
---
In a palindrome every step looks at both characters. When they are equal, `i` grows and `j` shrinks, both together. When they differ, the result is `false` at once.
:::

:::qa
Why does the loop stop when i and j meet on the same index?
---
At that moment both variables are showing the same slot. A pair needs two different places. As soon as `i < j` breaks, the loop is over, even if the sum is still below the target. Adding one number twice invents an extra copy that the array does not hold.
:::

:::qa
Why can this same code return false when a pair exists and the array is not sorted?
---
The code believes that the right end is the largest remaining number. On a sorted line that belief is true. On an unsorted line the right end is only the last slot. If the sum looks large and you remove that slot, that slot may have been the small half of the real pair.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium
2. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy (note: LeetCode's version skips non-alphanumeric chars and ignores case, whereas this chapter's `isPal` compares every character)
3. [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) — Medium
4. [3Sum](https://leetcode.com/problems/3sum/) — Medium
5. [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) — Easy
6. [Move Zeroes](https://leetcode.com/problems/move-zeroes/) — Easy
