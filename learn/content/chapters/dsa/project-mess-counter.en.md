---
title: Project: Mess counter
slug: project-mess-counter
section: dsa
description: Slips 40, 20, 40, 10. Count 2, best adjacent 60, sorted pair found.
tags: [capstone, hashing, window, two-pointers]
code: java
---

## Why it matters

Hashing, the sliding window, and two pointers were separate chapters. This counter asks for all three on one line of slips.

The slips are `40, 20, 40, 10`, with three separate questions: how many times `40` appears, what the largest sum of two neighbouring slips is, and whether a pair sums to `60` on the sorted line.

`40` appears twice, the best adjacent sum is `60`, and the sorted pair is found (`1`). These three numbers have different units—`2` is a count, `60` is a sum, and `1` is a boolean flag—so do not combine them into one number.

## Definition

This capstone joins three tools on one bill line. A hash count is the count of one value. A sliding window is the sum of two neighbouring slots. Two pointers search a sorted line from the two ends for a target pair.

The first slip is `40`, the second is `20`, the third is `40`, and the last is `10`. The counter counts `40` first, then checks neighbouring sums, and finally searches for a target pair on a sorted copy.

## Example

Brute force compares every value with every other value using nested loops. A better hash count runs in O(n), the sliding window takes one pass, and the two-pointer pair search takes one pass after sorting. Together, these three passes are optimal here, using extra space only for the hash and sorted copy rather than an O(n²) nested loop that stalls on long inputs.

On `40, 20, 40, 10`, counting `40` increments at index `0` (`1`) and index `2` (`2`), while `20` and `10` leave it unchanged, printing `2` on the first line.

The adjacent sums are `40 + 20 = 60`, `20 + 40 = 60`, and `40 + 10 = 50`, so the best sum stays `60` on the second line.

On the sorted copy `10, 20, 40, 40`, left starts at `10` and right starts at the last `40`. Since `10 + 40 = 50` is less than `60`, left moves forward to `20`, where `20 + 40 = 60` matches and prints `1`. Never run two pointers on the unsorted original array: the right end would be `10` instead of the largest value, breaking the rule—which is why sorting comes first.

```java MessBoard.java run
public class MessBoard {
    public static void main(String[] args) {
        // bills 40, 20, 40, 10. forty appears twice. best adjacent sum is 60
        int[] bills = {40, 20, 40, 10};
        int count = 0;
        for (int bill : bills) if (bill == 40) count++;
        int best = 0;
        for (int i = 0; i + 1 < bills.length; i++) {
            int sum = bills[i] + bills[i + 1];
            if (sum > best) best = sum;
        }
        System.out.println(count);
        System.out.println(best);
    }
}
```

**Expected output**

```output
2
60
```

`MessBoard` prints `2` first, the count of `40`. Then it prints `60`, the best adjacent sum.

```java PairSum.java run
public class PairSum {
    public static void main(String[] args) {
        // sorted 10, 20, 40, 40. a pair sums to 60
        int[] a = {10, 20, 40, 40};
        int i = 0;
        int j = 3;
        int found = 0;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == 60) { found = 1; break; }
            if (sum < 60) i++;
            else j--;
        }
        System.out.println(found);
    }
}
```

**Expected output**

```output
1
```

`PairSum` looks for the target `60` on the sorted line. The print `1` means a pair was found. It would be `0` if the target were not on this line.

## Dry run

The count, the window, and the pair are three separate answers. Do not write them on one line.

Count: at index `0` the value is `40` and the count is `1`. At index `1` the value is `20` and the count stays. At index `2` the value is `40` and the count is `2`. At index `3` the value is `10` and the count is `2`.

Window: `40 + 20 = 60`, `20 + 40 = 60`, and `40 + 10 = 50`. The best stays at `60`.

Pair: `i` is on `10` and `j` is on the last `40`, the sum is `50`, and `i` moves. Now `20 + 40 = 60`, the loop stops, and found is `1`.

If the target were `100`, the largest pair `40 + 40 = 80` would still be short. `i` and `j` would meet and leave `0`. The old `1` is wrong for that target.

If the slips were `10, 10, 10, 10`, the count of `40` would be zero. The best adjacent sum would be `20`. The target `60` would not be found. The old `2`, `60`, and `1` are wrong on that input. Say the array first, then which tool answers which question.

Use a hash when you need a count. Use a window when you need a neighbouring sum. Use two pointers when the line is sorted and the pair target is fixed. Show a nested loop only when you are explaining brute. The optimal pass is separate.

## Common mistakes

- Reading the count of `40` as the adjacent sum. `2` is the count, and `60` is the sum.
- Running two pointers on an unsorted line. The pair program assumes a sorted copy.
- Writing `50` as the best adjacent sum. `40 + 10` is smaller.
- Joining the three tools back into one O(n²) loop.

## Summary

- **Count.** `40` appears twice, so the first line is `2`. Index `0` and index `2` raise it.
- **Window.** The adjacent sums are `60`, `60`, and `50`. The best is `60`, the second line.
- **Pair.** On the sorted `10, 20, 40, 40`, `20 + 40` is the target `60`. The print is `1`.
- **Separate lines.** Count, sum, and found are three different units. Do not turn them into one number.
- **Optimal.** The count and the window are one pass each. The pair is one pass after the sort. A nested pair search is not needed here.

The next chapter is the linked list. There, the address of next replaces the index.

## Practice

1. How many times does `40` appear?

:::answer
`2`. The slips are `40, 20, 40, 10`. A hash or a direct loop both give `2`. This is not the sum. It is the first line of `MessBoard`.
:::

2. What is the best adjacent sum?

:::answer
`60`. Both `40 + 20` and `20 + 40` are `60`. `40 + 10` is only `50`. The second line of `MessBoard` is `60`.
:::

3. Is the target `60` found on the sorted line?

:::answer
Yes, the print is `1`. `20` and `40` add up. `10 + 40` was `50` first, so left moved forward. The target `100` is not on this line, because the largest pair is `80`.
:::

## Interview Q&A

:::qa
Why does this capstone use three tools?
---
One bill line asks three questions. The count is hashing. The best sum of two neighbours is a sliding window. The sorted pair is two pointers. Brute does all three with nested loops. Optimal gives each question one pass. `2`, `60`, and `1` are three separate prints.
:::

:::qa
Why does MessBoard print 2 and 60?
---
`40` is at index `0` and index `2`, so the count is `2`. The adjacent sums are `60`, `60`, and `50`, and the best is `60`. The first line is the count. The second line is the sum. Do not call either one time or milliseconds. They are two different questions.
:::

:::qa
Why is PairSum 1?
---
The sorted array is `10, 20, 40, 40`. The target is `60`. `10 + 40` is smaller, so left moves forward. `20 + 40` is equal, so found is `1`. On the unsorted original line this pointer rule can be wrong, because the right end `10` is not the largest number. That is why you sort first.
:::

:::qa
What would the print be if the target were 100?
---
`0`. The largest pair is `40 + 40 = 80`, which is less than `100`. The pointers meet and stop without found. The old `1` is wrong for that target. When the input changes, run the program again.
:::

:::qa
What is the complexity?
---
The count is O(n). The window is O(n). The sort is O(n log n), and the pair after it is O(n). The extra space is the sorted copy. Brute is O(n²) for every pair. On this short line the gap looks small. On a long line the nested loop costs more.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
3. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — Easy
4. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
5. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
6. [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium
