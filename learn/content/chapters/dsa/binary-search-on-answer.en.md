---
title: Binary search on the answer
slug: binary-search-on-answer
section: dsa
description: Weights 1, 2, 3, 4 must ship in three days. The smallest capacity is 4.
tags: [binary-search, answer, capacity]
code: java
---

## Why it matters

You already search a sorted array. The next interview question asks for a capacity, a speed, or a number of days, and the input array is not the thing being searched. The answer line is sorted. Where you'll see this in a real job: a mess has to move trays within a fixed number of days, and the question is the smallest capacity that works. In this lesson the weights are `1, 2, 3, 4` and the day limit is `3`. The smallest capacity is `4`, and that capacity also takes `3` days.

## Definition

Binary search on the answer searches a sorted range of answers. At each mid you run a yes-or-no function. Here the function asks whether this capacity ships the whole load within three days. Yes means you try a smaller capacity. No means you try a larger one.

Think of a mess line. The heaviest tray is `4`, so the capacity cannot be smaller than `4`. The whole load is `10`, so a capacity above `10` is wasted.

## Example

Brute force counts the days for every capacity from `4` through `10`. The better search halves that same line. The optimal search is that binary search, because the yes side is sorted: once a capacity works, every larger capacity works too. The time is O(log R) checks, and each check is O(n). The extra space is O(1).

Walk the whole search out loud. Low is `4` and high is `10`. Mid is `(4+10)/2`, which is `7`. At capacity `7`, `1+2+3` fit and `4` goes on the next day, so the days are `2`. `2` is under three, so high becomes `7`. Mid is now `(4+7)/2`, which is `5`. At capacity `5`, `1+2` take the first day, `3` takes the second day, and `4` takes the third day. The days are `3`, equal to the limit, so high becomes `5`. Mid is now `(4+5)/2`, which is `4`. Capacity `4` also takes `3` days, so high becomes `4`. Low and high meet. The print is `4`, then the days at that capacity, `3`. Capacity `6` is not the end of this search. It takes `2` days, it is feasible, and it is not the minimum. That is the monotonic rule: when one capacity works, every larger capacity works, so you keep looking on the left for a smaller answer. The array index does not move here. The weight line stays put. The line that gets halved is the capacity line.

```java ShipDays.java run
public class ShipDays {
    public static void main(String[] args) {
        // smallest capacity that ships 1,2,3,4 within 3 days
        int[] w = {1, 2, 3, 4};
        int low = 4;
        int high = 10;
        while (low < high) {
            int mid = (low + high) / 2;
            if (days(w, mid) <= 3) high = mid;
            else low = mid + 1;
        }
        System.out.println(low);
        System.out.println(days(w, low));
    }
    static int days(int[] w, int cap) {
        int days = 1;
        int load = 0;
        for (int x : w) {
            if (load + x > cap) {
                days++;
                load = 0;
            }
            load += x;
        }
        return days;
    }
}
```

**Expected output**

```output
4
3
```


`ShipDays` starts with low `4` and high `10`. When `days` at mid is at most three, high becomes mid. Otherwise low becomes mid plus one. At the end low is `4` and `days` is `3`.

```java CheckCap.java run
public class CheckCap {
    public static void main(String[] args) {
        // capacity 6 needs 2 days, capacity 10 needs 1
        int[] w = {1, 2, 3, 4};
        System.out.println(days(w, 6));
        System.out.println(days(w, 10));
    }
    static int days(int[] w, int cap) {
        int days = 1;
        int load = 0;
        for (int x : w) {
            if (load + x > cap) {
                days++;
                load = 0;
            }
            load += x;
        }
        return days;
    }
}
```

**Expected output**

```output
2
1
```


`CheckCap` shows two capacities directly. Capacity `6` takes `2` days. Capacity `10` takes `1` day. `4` is not the answer to either of those checks.

## Dry run

The weights are `1, 2, 3, and 4`. At capacity `4` the first day takes `1+2`, then `3` does not fit, so the second day is `3` and the third day is `4`. That is `3` days. Capacity `3` cannot hold the item `4`, so low is `4`, the max weight. High is `10`, the full sum. The search stays inside that closed range. At `6` the days are `2`, which is under `3`, so it is feasible and it is not the smallest capacity. The program prints `4`, then `3`. If the day limit were `2`, capacity `4` would fail because it takes `3` days, and the search would move toward `6`, where the days are `2`. Change the limit and the old `4` is wrong. The input, the unit, and the operation are three separate things.

## Common mistakes

- Setting low to `1` when the heaviest item is `4`.
- Setting high to the heaviest item when the full sum `10` may be required.
- Raising low when the mid is feasible. Yes means a smaller capacity is still open.
- Reading `days` as the capacity. The first line is the capacity and the second line is the days.

## Summary

- **The answer is sorted.** The capacity line is monotonic. The weight line is not the search line.
- **Bounds.** Low is the max weight `4`. High is the total `10`.
- **Check.** When `days` is at most `3`, high moves to mid.
- **Print.** `ShipDays` prints `4`, then `3`.
- **Direct check.** Capacity `6` takes `2` days, and capacity `10` takes `1` day.

The next chapter is two pointers, where the two ends of a sorted line move toward each other.

## Practice

1. How many days does capacity `6` take?

:::answer
`2` days. `1+2+3` fits in capacity `6`, and `4` goes on the next day. `CheckCap` prints that on the first line. It is not the capacity.
:::

2. Why is low `4`, and not `1`?

:::answer
The heaviest item is `4`. A capacity of `3` can never hold that item. The search therefore starts at `4`. High is `10` because one day can always hold the full sum.
:::

3. How many days does capacity `10` take?

:::answer
`1`. The whole load fits in one day. That is the second line of `CheckCap`. The optimal capacity is still `4`, because the question asks for the smallest capacity inside three days.
:::

## Interview Q&A

:::qa
How is binary search on the answer different from a sorted-array search?
---
A sorted-array search looks for an index. Here the array `1, 2, 3, 4` happens to be sorted, and the search is not on its index. The search is on the capacity line, from `4` to `10`. Each mid runs the `days` function and gets yes or no. After a yes, the search tries a smaller capacity.
:::

:::qa
Why does ShipDays print 4 and then 3?
---
The first line is the smallest capacity that finishes the load within three days. The weights are `1, 2, 3, 4`. At capacity `4` the days are also `3`, so the second line is `3`. Capacity `6` is faster, at `2` days, and the question asks for the minimum capacity.
:::

:::qa
Which numbers are low and high?
---
Low is the heaviest item, `4`, because a smaller capacity cannot hold it. High is the sum, `10`, because one day can always hold the whole load. Searching outside those two ends is wasted. Mid halves the range between them.
:::

:::qa
When a mid is feasible, do you raise low or lower high?
---
You set high to mid, because a smaller capacity may still work. When the answer is no, low becomes mid plus one. If you raise low after a yes, you throw away the smaller capacity. `ShipDays` reaches `4` by that rule.
:::

:::qa
What is the complexity?
---
The range length is R, here `10 - 4`. Each step halves the range, so there are O(log R) checks. Each check reads every weight, which is O(n). The extra space is O(1). Brute force checks every capacity. That looks cheap on this short range and it is not cheap on a long one.
:::

## Problems

Solve these yourself. Open the statement, build it, then look at the tag.

1. [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) — Medium
2. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — Medium
3. [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) — Hard
4. [Minimum Number of Days to Make m Bouquets](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) — Medium
5. [Find the Smallest Divisor Given a Threshold](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/) — Medium
6. [Magnetic Force Between Two Balls](https://leetcode.com/problems/magnetic-force-between-two-balls/) — Medium
