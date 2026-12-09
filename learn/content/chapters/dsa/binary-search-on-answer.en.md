---
title: Binary search on the answer
slug: binary-search-on-answer
section: dsa
description: Weights 1, 2, 3, 4 in three days. The smallest capacity is 4.
tags: [binary-search, answer, capacity]
code: java
---

## Why it matters

You have already used binary search on a sorted array. There you look for an index. In this chapter the array does not have to be the sorted thing. The line of answers is what is sorted.

The weights are `1, 2, 3, 4`. The day limit is `3`. The question is the smallest capacity that ships the whole load within three days. The answer is `4`. At that capacity the days are also `3`.

Capacity is a load. Days are a separate count. Do not turn the two into one number. The first printed line is the capacity. The second printed line is the days.

## Definition

Binary search on the answer searches a sorted range of answers. At each mid you run a yes or no check. The check here is whether this capacity ships the whole load within three days.

When the answer is yes, a smaller capacity may still work. You set high to mid. When the answer is no, low becomes `mid + 1`.

Low is the max item, `4`. A smaller capacity cannot hold the item `4`. High is the full sum, `10`. One day can always hold the whole load, so that capacity is feasible. Search outside those two ends is wasted.

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

Brute counts the days for every capacity from `4` through `10`. Better cuts that same line in half. Optimal is that binary search, because the yes side is sorted. Once one capacity says yes, every larger capacity also says yes. The checks are O(log R). Each check is O(n). The extra space is O(1). Here R is the range from `10` down to `4`.

`days` adds the load. When `load + x` is larger than the capacity, a new day starts and the load fills again from zero with that item. The item goes on the new day.

Low is `4`. High is `10`. Mid is `(4 + 10) / 2`, which is `7`. At capacity `7`, `1 + 2 + 3` fit on one day. `4` goes on the next day. The days are `2`. `2` is less than three, so high becomes `7`.

Now mid is `(4 + 7) / 2`, which is `5`. At capacity `5`, `1 + 2` is the first day. `3` is the second day. `4` is the third day. The days are `3`, equal to the limit. High becomes `5`.

Now mid is `(4 + 5) / 2`, which is `4`. Capacity `4` also takes `3` days. High becomes `4`. Low and high meet. The print is `4`, then the `3` days at that capacity.

Capacity `6` is not the end of this search. It takes `2` days. It is feasible. It is not the minimum. That is the monotonic rule. If one capacity works, a larger one works too. You search the left side for the smaller answer. The weight line stays where it is. The line that is cut in half is the capacity line.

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

`ShipDays` starts with low `4` and high `10`. When `days` is less than or equal to three, high becomes mid. Otherwise low becomes `mid + 1`. At the end low is `4` and `days` is also `3`.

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

`CheckCap` shows two direct capacities. Capacity `6` takes `2` days. `1 + 2 + 3` fit in capacity `6`, and `4` goes on the next day. Capacity `10` takes `1` day. The whole load fits in one day. `4` is not the answer of either of those two lines.

## Dry run

At capacity `4` the first day takes `1`, then `2`. `1 + 2` is `3`. `3` does not fit, because `3 + 3` is larger than `4`. The second day is `3`. `3 + 4` is larger again, so the third day is `4`. The total is `3` days.

Capacity `3` cannot hold the item `4`. That is why low is `4`, not `1`. High is the full sum `10`. The search stays inside that closed range.

At `6` the days are `2`. That is less than `3`, so it is feasible, but it is not the smallest capacity. The program prints `4`, then `3`.

If the day limit were `2`, capacity `4` would fail, because it takes `3` days. The search would move toward `6`, where the days are `2`. Change the limit and the old `4` becomes wrong. In an interview, say the weights first, then the day limit, then low and high, then the days check at one mid.

## Common mistakes

- Setting low to `1` when the max item is `4`.
- Setting high to the max item, when the full sum `10` may be required.
- Raising low on a feasible mid. Yes means a smaller capacity may still remain. Set high to mid.
- Reading `days` as the capacity. The first line is the capacity. The second line is the days.

## Summary

- **The answer line is sorted.** The capacity line is monotonic. The weight line is not the index of this search.
- **Bounds.** Low is the max weight `4`. High is the total `10`. Search outside that range is wasted.
- **Check.** When `days <= 3`, high moves to mid. When the answer is no, low becomes `mid + 1`.
- **Print.** `ShipDays` prints `4` first, then `3`.
- **Direct check.** Capacity `6` takes `2` days. Capacity `10` takes `1` day. The minimum is still `4`.

The next chapter is two pointers. There, the two ends of a sorted line move together.

## Practice

1. How many days does capacity `6` take?

:::answer
`2` days. `1 + 2 + 3` fit in capacity `6`, and `4` goes on the next day. `CheckCap` prints this as the first line. This is not the capacity. This is the day count.
:::

2. Why is low `4`, and not `1`?

:::answer
The heaviest item is `4`. Capacity `3` cannot hold that item on any day. That is why the search starts at `4`. High is `10` because holding the full sum in one day is always feasible.
:::

3. How many days does capacity `10` take?

:::answer
`1`. The whole load fits in one day. That is the second line of `CheckCap`. The optimal capacity is still `4`, because the question asks for the smallest capacity within three days.
:::

## Interview Q&A

:::qa
How is binary search on the answer different from search on a sorted array?
---
Search on a sorted array looks for an index. Here the array `1, 2, 3, 4` happens to be sorted, but the search is not on its index. The search is on the capacity line, from `4` to `10`. At each mid, `days` says yes or no. After a yes, a smaller capacity is tried.
:::

:::qa
Why does ShipDays print 4 and 3?
---
The first line is the smallest capacity that ships the load within three days. The weights are `1, 2, 3, 4`. At capacity `4` the days are also `3`, so the second line is `3`. Capacity `6` is faster, at `2` days, but the question asks for the minimum capacity.
:::

:::qa
Which numbers are low and high?
---
Low is the max item, `4`, because a smaller capacity cannot hold that item. High is the sum, `10`, because the whole load always ships in one day. Search outside those two ends is wasted. Mid is the half of this range.
:::

:::qa
On a feasible mid, do you raise low or lower high?
---
You set high to mid, because a smaller capacity may still be possible. When the answer is no, low becomes `mid + 1`. If you raise low after a yes, you throw away a smaller capacity. `ShipDays` reaches `4` by this rule.
:::

:::qa
What is the complexity?
---
The length of the range is R, the gap between high and low. Each step cuts the range in half, so there are O(log R) checks. Each check reads every weight, O(n). The extra space is O(1). Brute checks every capacity. On a short range the gap looks small. On a long range that scan costs more.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) — Medium
2. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — Medium
3. [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) — Hard
4. [Minimum Number of Days to Make m Bouquets](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) — Medium
5. [Find the Smallest Divisor Given a Threshold](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/) — Medium
6. [Magnetic Force Between Two Balls](https://leetcode.com/problems/magnetic-force-between-two-balls/) — Medium
