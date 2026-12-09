---
title: Project: Mess counter
slug: project-mess-counter
section: dsa
description: Slips 40, 20, 40, 10. The count is 2, the best adjacent sum is 60, and the sorted pair is found.
tags: [capstone, hashing, window, two-pointers]
code: java
---

## Why it matters

Hashing, the sliding window, and two pointers lived in separate chapters. The mess counter asks for them on one board. Where you'll see this in a real job: one counter asks three questions together, how many slips are `40`, what the best sum of two neighbours is, and whether a sorted line holds a pair for `60`. In this lesson the slips are `40, 20, 40, 10`. `40` appears twice. The best adjacent sum is `60`. The sorted pair for `60` is found, so the print is `1`.

## Definition

This capstone joins three tools on one bill line. A hash count is how many times one value appears. A sliding window is the sum of two neighbouring slots. Two pointers search a sorted line from both ends for a target pair.

Think of a mess. One slip is `40`. The next is `20`. The third is `40` again. The last is `10`. The counter counts `40` first, then looks at neighbouring sums, then looks for a pair on a sorted copy.

## Example

Brute force compares every value with every value, and it uses a separate loop for every pair. The better plan counts with a hash in O(n), walks the window in one pass, and walks the sorted pair in one pass. The optimal plan is those three passes. The extra space is the hash and the sorted copy. A nested pair search, O(n²), is not required here.

Say it again, out loud. Say the input, then the unit, then the operation. These are lesson numbers, not a company's dashboard. Change an input and the print changes. Do not paste the old number onto the new input. In an interview, say the formula, not a memorized result. The first line and the second line answer different questions. Do not merge them into one number. A hash count is not a time. A window sum is not a time. A hop count is not a time. A component count is not a time. Keep a separate meaning for each print. 

The slips are `40, 20, 40, 10`. The adjacent sums are `60`, `60`, and `50`. The best is `60`. The sorted copy is `10, 20, 40, 40`. `10+40=50`, which is small, so the left end moves. `20+40=60`, and the pair is found.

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


`PairSum` looks for the target `60` on the sorted line. The print `1` means the pair was found. It would be `0` if the target were not on this line.

## Dry run

Count: index 0 is `40`, so the count is `1`. Index 1 is `20`, and the count stays. Index 2 is `40`, so the count is `2`. Index 3 is `10`, and the count stays `2`. The window is `40+20=60`, then `20+40=60`, then `40+10=50`. The best stays `60`. The pair starts with `i` on `10` and `j` on the last `40`. The sum is `50`, so `i` moves. Now `20+40=60`, the loop stops, and found is `1`. If the target were `100`, even `40+40=80` would be short and the pointers would meet with found `0`. `2` and `60` are not times. `1` is not milliseconds.

Open the counter in this order in an interview. Read the slips first: `40`, then `20`, then `40`, then `10`. Then say that the count is only about `40`, the neighbour sum is a different question, and the sorted pair is the third question. In the count loop, index `0` makes the count `1` and index `2` makes it `2`. The middle `20` and the last `10` do not raise the count. In the window the first pair is `60`, the second pair is also `60`, and the third is `50`. The best therefore stays at `60`. After you build the sorted copy, the pointers start at the ends. `10` plus the last `40` is `50`, under the target, so only the left end moves. `20` and `40` are the target. If you run the pointers on the original order, the right end is `10`, which is not the largest remaining value, and the rule breaks. That is why the sort is there. Do not join the three prints into one sentence. `2` is a count. `60` is an adjacent sum in rupees. `1` is the flag that says the pair was found.

## Common mistakes

- Reading the count of `40` as the adjacent sum. `2` is a count and `60` is a sum.
- Running two pointers on the unsorted line. The pair program assumes a sorted copy.
- Writing `50` as the best adjacent sum. `40+10` is the smaller one.
- Folding the three tools back into one O(n²) loop.

## Summary

- **Count.** `40` appears twice, so the first line is `2`.
- **Window.** The best adjacent sum is `60`, the second line.
- **Pair.** On the sorted line `10, 20, 40, 40` the target `60` is found, so the print is `1`.
- **Separate lines.** The count, the sum, and the found flag are three units.
- **Optimal.** Each tool is one pass. A nested pair search is not needed here.

The next chapter is the linked list, where a next pointer replaces the index.

## Practice

1. How many times does `40` appear?

:::answer
`2`. The slips are `40, 20, 40, 10`. A hash or a direct loop both give `2`. That is not the sum. It is the first line of `MessBoard`.
:::

2. What is the best adjacent sum?

:::answer
`60`. `40+20` and `20+40` are both `60`. `40+10` is only `50`. The second line of `MessBoard` is `60`.
:::

3. Does the sorted line contain a pair for `60`?

:::answer
Yes, the print is `1`. `20` and `40` add up. `10+40` was `50` first, so the left pointer moved. A target of `100` is not on this line.
:::

## Interview Q&A

:::qa
Why does this capstone use three tools?
---
One bill line asks three questions. The count is hashing. The best sum of two neighbours is a sliding window. The sorted pair is two pointers. Brute force does all three with nested loops. The optimal plan gives each question one pass. `2`, `60`, and `1` are three separate prints.
:::

:::qa
Why does MessBoard print 2 and then 60?
---
`40` is at index 0 and index 2, so the count is `2`. The adjacent sums are `60`, `60`, and `50`, so the best is `60`. The first line is the count. The second line is the sum. Do not call them milliseconds.
:::

:::qa
Why is PairSum 1?
---
The sorted array is `10, 20, 40, 40`. The target is `60`. `10+40` is small, so the left end moves forward. `20+40` matches, so found is `1`. The same pointer rule can be wrong on the unsorted original line, so you sort first.
:::

:::qa
What would the print be if the target were 100?
---
`0`. The largest pair is `40+40=80`, which is under `100`. The pointers meet and stop without setting found. The old `1` is wrong for that target. Change the input and run the program again.
:::

:::qa
What is the complexity?
---
The count is O(n). The window is O(n). The sort is O(n log n) and the pair after it is O(n). The extra space is the sorted copy. Brute force checks every pair in O(n²). On this short line the difference looks small. On a long line the nested loop is the expensive one.
:::

## Problems

Solve these yourself. Open the statement, build it, then look at the tag.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
3. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — Easy
4. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
5. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
6. [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium
