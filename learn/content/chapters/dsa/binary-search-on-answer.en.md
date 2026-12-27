---
title: Binary search on the answer
slug: binary-search-on-answer
section: dsa
description: Weights 1, 2, 3, 4 in three days. The smallest capacity is 4.
tags: [binary-search, answer, capacity]
code: java
---

## Why it matters

You have already used binary search on a sorted array to look for an index, but here the array does not have to be sorted—instead, the range of possible answers is sorted.

With weights `1, 2, 3, 4` and a day limit of `3`, we want the smallest capacity that ships the entire load within three days. Think of loading boxes onto a truck: the truck must hold at least the heaviest box (`4`), can never need more than the total weight (`10`), and if a `7`-unit truck finishes in time, every bigger truck also finishes in time—so you binary-search the truck size instead of trying every size one by one. That answer is `4`, which also takes `3` days. Remember that capacity is a load and days are a separate count, so never mix them into one number: the first printed line is capacity, and the second is days.

## Definition

Binary search on the answer searches a sorted range of answers. At each mid you run a yes or no check. The check here is whether this capacity ships the whole load within three days.

When the answer is yes, a smaller capacity may still work. You set high to mid. When the answer is no, low becomes `mid + 1`.

Low starts at the max item (`4`) because a smaller capacity cannot even carry `4`, and high starts at the full sum (`10`) because one day can always carry the whole load. Searching outside those bounds is wasted.

## Example

Brute force counts the days for every capacity from `4` through `10`, while better cuts that line in half. The optimal solution is binary search because the feasible side is monotonic: once a capacity works, every larger capacity also works. This takes O(log R) checks, where each check runs in O(n) time and O(1) extra space, with R being the range from `4` to `10`.

`days` accumulates the load, and whenever `load + x` exceeds capacity, it starts a new day and resets the load to that item.

Starting with `low = 4` (the heaviest box `max(w)`) and `high = 10` (the total load `sum(w)`), the first `mid = 4 + (10 - 4) / 2 = 7` (using `low + (high - low) / 2` so `low + high` cannot overflow on large values). At capacity `7`, `1 + 2 + 3` fit on day 1 and `4` goes on day 2, taking `2` days (`<= 3`), so `high` becomes `7`. Next, `mid = 4 + (7 - 4) / 2 = 5`, where `1 + 2`, `3`, and `4` take `3` days (matching the limit), so `high` becomes `5`. Finally, `mid = 4 + (5 - 4) / 2 = 4`, which also takes `3` days, so `high` becomes `4` and meets `low`. The program prints `4`, then `3`.

Think of the bounds like loading boxes onto a truck: the truck must hold at least the heaviest single box (`max(w)`) or that box can never ship, and it never needs more than the sum of all boxes (`sum(w)`) because that ships everything in `1` day. In general code, compute `low` and `high` by scanning the array.

Capacity `6` is not where this search stops: it takes `2` days, so it is feasible, just not the minimum. Because of monotonicity, if one capacity works, larger ones work too, so you search left for the smallest answer—cutting the capacity line in half while leaving the weight array untouched.

```java ShipDays.java run
public class ShipDays {
    public static void main(String[] args) {
        // smallest capacity that ships 1,2,3,4 within 3 days
        int[] w = {1, 2, 3, 4};
        int low = 4;
        int high = 10;
        while (low < high) {
            int mid = low + (high - low) / 2;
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

1. On new weights `{2, 3, 5, 7}` with a `2`-day limit, how many days does capacity `9` take?

:::answer
`3` days. Day 1 takes `2 + 3 = 5` (`5 + 5 = 10 > 9`, so `5` waits), day 2 takes `5`, and day 3 takes `7`. Since the limit is `2` days, `9` fails and the search moves right (`low = mid + 1`).
:::

2. On `{3, 5, 8, 10}`, why are `low = 10` and `high = 26` instead of `1` and `10`?

:::answer
The heaviest item is `10`, so capacity `9` cannot carry `10` on any day (`low = 10`). The total sum is `3 + 5 + 8 + 10 = 26`, which ships everything in `1` day (`high = 26`).
:::

3. On `{2, 3, 5, 7}` with a `2`-day limit, what is the smallest valid capacity?

:::answer
`10`. Day 1 carries `2 + 3 + 5 = 10` and day 2 carries `7`, taking `2` days. Since `9` takes `3` days, `10` is the minimum valid capacity.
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
6. [Magnetic Force Between Two Balls](https://leetcode.com/problems/magnetic-force-between-two-balls/) — Medium (inverted search direction: maximize the minimum gap instead of minimizing max capacity — when gap `mid` works, record it and search right with `low = mid + 1`, otherwise `high = mid - 1`)
