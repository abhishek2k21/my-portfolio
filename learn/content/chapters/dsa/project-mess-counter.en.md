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

The first slip is `40`, the second is `20`, the third is `40`, and the last is `10`. The counter counts `40` first, then checks neighbouring sums, and finally sorts the array in-place to search for a target pair.

## Example

Brute force compares every value with every other value using nested loops (`O(n²)`). A better approach runs a hash count in `O(n)`, a sliding window in `O(n)`, and sorts the array in-place (`O(n log n)`) before two pointers (`O(n)`), avoiding `O(n²)` nested loops without allocating a sorted copy (`Arrays.sort(int[])` uses `O(log n)` stack space). Note that for the pair-sum question alone, a hash-based pair check is `O(n)` optimal when extra space is allowed; we use sort + two pointers here to practice two pointers on a sorted array.

On `40, 20, 40, 10`, counting `40` increments at index `0` (`1`) and index `2` (`2`), while `20` and `10` leave it unchanged, printing `2` on the first line.

The adjacent sums are `40 + 20 = 60`, `20 + 40 = 60`, and `40 + 10 = 50`, so the best sum stays `60` on the second line.

After sorting `a` in-place to `10, 20, 40, 40`, left starts at `10` and right starts at the last `40`. Since `10 + 40 = 50` is less than `60`, left moves forward to `20`, where `20 + 40 = 60` matches and prints `1`. Never run two pointers on the unsorted original array: the right end would be `10` instead of the largest value, breaking the rule—which is why sorting comes first.

```java MessBoard.java run
import java.util.HashMap;

public class MessBoard {
    public static void main(String[] args) {
        // bills 40, 20, 40, 10. HashMap count for 40 is 2; sliding window (k=2) best is 60
        int[] bills = {40, 20, 40, 10};
        HashMap<Integer, Integer> freq = new HashMap<>();
        for (int bill : bills) freq.put(bill, freq.getOrDefault(bill, 0) + 1);
        int count = freq.getOrDefault(40, 0);

        int win = bills[0] + bills[1];
        int best = win;
        for (int i = 2; i < bills.length; i++) {
            win += bills[i] - bills[i - 2];
            if (win > best) best = win;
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

`MessBoard` first uses a `HashMap` to print `2` (the count of `40`), then uses a width-`2` sliding window to print `60` (the best adjacent sum).

```java PairSum.java run
import java.util.Arrays;

public class PairSum {
    public static void main(String[] args) {
        // sort original bills {40, 20, 40, 10} -> {10, 20, 40, 40}, then two pointers for 60
        int[] a = {40, 20, 40, 10};
        Arrays.sort(a);
        int i = 0;
        int j = a.length - 1;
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
- Running two pointers on an unsorted line. The pair program sorts the array in-place first.
- Writing `50` as the best adjacent sum. `40 + 10` is smaller.
- Joining the three tools back into one O(n²) loop.

## Summary

- **Count.** `40` appears twice, so the first line is `2`. Index `0` and index `2` raise it.
- **Window.** The adjacent sums are `60`, `60`, and `50`. The best is `60`, the second line.
- **Pair.** On the sorted `10, 20, 40, 40`, `20 + 40` is the target `60`. The print is `1`.
- **Separate lines.** Count, sum, and found are three different units. Do not turn them into one number.
- **Complexity.** Count and window are `O(n)` each; in-place sort (`O(n log n)`) plus two pointers (`O(n)`) avoids `O(n²)` nested loops, though a hash-based pair check is `O(n)` when extra space is allowed.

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

3. On a new input `{30, 50, 30, 20}` with target `70`, what are the count of `30`, the best adjacent sum, and the pair flag?

:::answer
The count of `30` is `2`, the best adjacent sum is `80` (`30 + 50` or `50 + 30`), and on sorted `{20, 30, 30, 50}`, `20 + 50 = 70` gives pair flag `1`.
:::

## Interview Q&A

:::qa
Why does this capstone use three tools?
---
One bill line asks three questions. The count is hashing. The best sum of two neighbours is a sliding window. The sorted pair is two pointers. Brute does all three with nested loops (`O(n²)`). Using a separate tool per question avoids `O(n²)` (a hash pair check is `O(n)`, while sort + two pointers is `O(n log n)`). `2`, `60`, and `1` are three separate prints.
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
The count is `O(n)`. The window is `O(n)`. `Arrays.sort(int[])` sorts in-place in `O(n log n)` (`O(log n)` stack space, no sorted copy), and the two-pointer pass is `O(n)`. Note that a `HashMap` pair check is `O(n)` time when extra space is allowed, while brute force is `O(n²)` for every pair.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
3. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — Easy
4. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
5. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
6. [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium
