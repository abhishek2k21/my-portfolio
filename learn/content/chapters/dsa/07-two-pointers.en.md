---
title: Two Pointers
slug: two-pointers
section: dsa
description: Pair sum from both ends of a sorted list, and a palindrome check.
tags: [two-pointers, pair, palindrome]
---

## Why it matters

Two numbers sit on one line, and that line is sorted: the smaller one on the left, the larger one on the right. The direct way to find a pair is to add every number to every other number. Two pointers turn the work into one walk. One pointer stands at the left end. The other pointer stands at the right end. Both move toward the middle, and each step leaves one index behind.

This chapter asks three questions. On a sorted array, how does a pair sum get checked from both ends, and which pointer moves? On a palindrome, how do those same two ends land on characters? When does the sum rule break, once the data is no longer sorted?

## Definition

Two pointers are two indexes on one sorted row, or on one string. They usually start at opposite ends and move toward each other. A pair-sum pointer moves the left index right when the sum is too small, and the right index left when the sum is too large. A palindrome pointer compares the characters at those ends.

:::diagram
title: Both ends, target 6
caption: The sorted row is 1, 2, 4, 7. 1 + 7 is 8, above the target 6, so the right index steps in. Then 1 + 4 is 5, below the target, so the left index steps in. 2 + 4 is 6.
lane: i = 1 | 2 | 4 | j = 7
lane: i = 1 | 2 | 4 | j = 4
lane: i = 2 | 4 | j = 4
:::

## Example

Brute force checks every pair, which is a nested loop and O(n²) sums. The better and optimal walk uses the sorted order: each step throws away an end that cannot be in the answer, so the pair search is O(n) time and O(1) extra space. The palindrome check is the same optimal shape, O(n) character compares and no extra string.

### 1. Both ends

In a pair sum both pointers start at the two ends of the array. The middle indexes stay hidden until one end walks toward them.

#### 1.2 Which side moves

`4 + 2` and `1 + 4` are not checked separately in this call, and they do not need to be. `2` was already left behind because `2 + 7` was only `9`. At that moment `7` was the largest partner still available. A smaller partner does not carry the sum up to `10`. That is the gain from sorted order: a pair that falls short retires its left number completely.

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

The first line is target `6`, so `true`. The second line is target `10`, so `false`. Java prints a `boolean` without quotes. In the array `1, 2, 4, 7` the pair is `2 + 4`, and `10` has no pair. If the second line came out `true`, either the target changed or the array order stopped being sorted. The method does not sort on its own.

### 2. Palindrome

A palindrome also has two ends. The difference is that no sum is built here. A pair of characters has to match, and both pointers always move together.

#### 2.1 Compare chars

A palindrome means that reading the string forward or backward brings the characters in the same order. `level` forward is `l`, `e`, `v`, `e`, `l`. Backward it is the same five characters. `java` starts with `j` forward and starts with `a` backward. The first pair is already different.

`i` walks from index `0`. `j` walks from `s.length() - 1`. `charAt` gives the `char` at that index. `s.charAt(i) != s.charAt(j)` means these two places do not hold the same letter. One mismatch is enough. The method returns `false` at that moment. Looking at the rest of the string does not repair that mismatch, so further compares are wasted.

When both characters are equal, `i` grows by one and `j` shrinks by one. In the sum code, sometimes only `i` grew and sometimes only `j` shrank. A palindrome has no half step like that. Both sides of the mirror move together. If you push the left forward and leave the right where it is, you are not building the next mirror pair. You are matching one letter against a letter from a different place.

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

The first line is `level`, so `true`. The second line is `java`, so `false`. `level` is a palindrome because its ends match `l` with `l` and then `e` with `e`, and the middle `v` is left alone. `java` is not a palindrome because `j` and `a` differ on the very first check. Both lines are `boolean` values, the same print type as the pair-sum program. The question changed. The type of the print did not.

## Dry run

The row is {1, 2, 4, 7}. Target 6 starts as 1 + 7 = 8, which is too big, so the right index steps to 4. Then 1 + 4 = 5 is too small, so the left index steps to 2. Then 2 + 4 = 6, and the method returns true. Target 10 never hits an equal sum before the indexes meet, so the second line is false. level matches from both ends and prints true. java fails on the first compare, j against a, and prints false.

## Common mistakes

- Using two pointers on an unsorted row for pair sum. The move rules need sorted order.
- Letting the indexes cross and still adding a[i] + a[i]. The loop must stay i < j.
- Skipping letters in a palindrome without agreeing the rule. This program compares every character, including spaces if they are present.
- Moving both ends after a mismatch. A mismatch is already the answer false.

## Summary

- **1. Both ends.** In a pair sum both pointers start at the two ends of the array.
- **2. Palindrome.** The difference is that no sum is built here.
- **3. When this fails.** A sum from both ends is an honest walk only when you can say this at every step: the smallest remaining value is on the left, and the largest remaining value is on the right.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** One element and an empty input give no pair. Two equal numbers work only from different indexes. If the row is unsorted, sort first, and then the original 1-based index has to be saved separately.

## Practice

1. On the array `1, 2, 4, 7` and target `6`, which values meet, and how do the pointers reach them?

:::answer
**Answer:** The values are `2` and `4`. Their sum is `6`. `i` starts on `1` and `j` starts on `7`. `1 + 7 = 8`, which is above target `6`, so `j` moves to `4`.

```java Dsa07Q1.java run
public class Dsa07Q1 {
    public static void main(String[] args) {
        // 1+7 is too big, 1+4 is too small, 2+4 hits
        int[] a = {1, 2, 4, 7};
        int target = 6;
        int i = 0;
        int j = a.length - 1;
        System.out.println(a[i] + a[j]);
        j--;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[i] + a[j]);
        System.out.println(a[i]);
        System.out.println(a[j]);
    }
}
```

**Expected output**

```output
8
5
6
2
4
```
:::

2. On target `10`, why is `1` left behind after the first step, even though `1 + 7` is still only `8`?

:::answer
**Answer:** `1` is left behind because its largest partner is `7`, and `1 + 7 = 8` is still short of `10`. The first sum is `8`. The left pointer moves forward and `1` stays behind.

```java Dsa07Q2.java run
public class Dsa07Q2 {
    public static void main(String[] args) {
        // 1+7 is 8, still short of 10, so 1 is retired
        int[] a = {1, 2, 4, 7};
        int i = 0;
        int j = 3;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[0]);
        System.out.println(a[i] + a[j]);
    }
}
```

**Expected output**

```output
8
1
9
```
:::

3. When the sum is larger than the target, why does `j` shrink? If the array is sorted, what happens to that sum if you grow `i` instead?

:::answer
**Answer:** `j` shrinks because the right end is the large number. Growing `i` makes the sum larger. On target `6`, `1 + 7 = 8`, which is too big. Move `j` to `4` and `1 + 4 = 5`, so the sum falls.

```java Dsa07Q3.java run
public class Dsa07Q3 {
    public static void main(String[] args) {
        // growing i makes 9, shrinking j makes 5
        int[] a = {1, 2, 4, 7};
        System.out.println(a[0] + a[3]);
        System.out.println(a[1] + a[3]);
        System.out.println(a[0] + a[2]);
    }
}
```

**Expected output**

```output
8
9
5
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
2. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy
3. [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) — Medium
4. [3Sum](https://leetcode.com/problems/3sum/) — Medium
5. [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) — Easy
6. [Move Zeroes](https://leetcode.com/problems/move-zeroes/) — Easy
