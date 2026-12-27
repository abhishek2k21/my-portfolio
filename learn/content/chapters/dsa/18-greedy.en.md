---
title: Greedy
slug: greedy
section: dsa
description: Activity selection by earliest finish, coin change with 10, 5, and 1, fractional knapsack, and interval variants.
tags: [greedy, activity, coins]
---

## Why it matters

Greedy is a local rule: you take the best choice right now and never go back to change it, applying the same rule at the next step. This works only when the local choice does not spoil the optimal answer later. Each problem has its own rule, so "always take the largest" is not the whole meaning of greedy.

This chapter has two programs. The first sorts unsorted meetings `(2,4)`, `(5,7)`, `(1,3)`, and `(3,5)` by end time: you take the meeting that finishes first, then the next one that starts at or after that end time, which fits three meetings and prints `3`.

The second program builds amount `16` from coins `10`, `5`, and `1`, picking the largest coin first. It uses three coins (`10 + 5 + 1`) and leaves `0`.

Where you'll see this in a real job: pick the task that frees a shared resource earliest, and do not swap that choice later.

## Definition

Greedy picks the best local choice without backtracking—known as the greedy choice property. Activity selection walks in finishing-time order, where the next start may equal or follow the previous finish. On this coin set, the algorithm takes as many of the largest coin as possible; for amount `16`, one `10`, one `5`, and one `1` are enough.

## Example

Brute force tries every subset of meetings or every combination of coins, which blows up on large inputs.

A better approach sorts activities by end time (`O(n log n)`) rather than start time or length, so one `O(n)` scan is enough afterward. Note that `Arrays.sort` on object arrays like `int[][]` uses TimSort, which takes up to `O(n)` auxiliary space, while the greedy scan itself uses `O(1)` extra space.

The optimal scan takes the first meeting and then each non-overlapping meeting after it. On these coins, the optimal count matches the greedy count (`O(k)` time for `k` coin denominations) because each larger coin is a multiple of the next (`10` is a multiple of `5`, and `5` is a multiple of `1`). That property does not hold for every coin set, which is why greedy requires a proof, not just a habit.

#### 1.1 The rule must be safe

> Keep this: greedy is a local rule. The choice does not open again. Keep a rule only when it does not spoil the best answer. A meeting that starts early can be unsafe. An arbitrary coin set can be unsafe too. The two rules in this chapter are safe on their own data.

#### 2.1 Sort by end time

The input `{(2,4), (5,7), (1,3), (3,5)}` arrives unsorted, so the code first checks an empty-array guard (printing `0` if `a.length == 0`) and then calls `Arrays.sort` by end time. After sorting, `(1,3)` finishes earliest, so the code picks it first. `(2,4)` finishes later; picking it would keep the room busy until `4` and collide with `(3,5)`. Picking the earliest finish leaves room for the other two, whereas earliest start is unsafe because a meeting can start early and run for a long time.

#### 2.2 Next start

Before the loop starts, the first meeting `(1,3)` is chosen, so `count = 1` and `end = 3`.

Next, `(2,4)` starts at `2`; since `2 >= 3` is false, it overlaps with the first meeting, so we skip it and `end` stays `3`.

Then `(3,5)` starts at `3`; `3 >= 3` is true, so we take it, updating `count` to `2` and `end` to `5`.

Finally, `(5,7)` starts at `5`; `5 >= 5` is true, so we take it as well, making `count` `3` and `end` `7`. Using `>=` accepts a meeting that starts right when the previous one ends, whereas `>` would drop `(3,5)`.

```java ActivityPick.java run
import java.util.Arrays;

public class ActivityPick {
    public static void main(String[] args) {
        // lesson sample (unsorted input, sorted by end time)
        int[][] a = {{2, 4}, {5, 7}, {1, 3}, {3, 5}};
        if (a.length == 0) {
            System.out.println(0);
            return;
        }
        Arrays.sort(a, (x, y) -> Integer.compare(x[1], y[1]));
        int count = 1;
        int end = a[0][1];
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] >= end) {
                count++;
                end = a[i][1];
            }
        }
        System.out.println(count);
    }
}
```

**Expected output**

```output
3
```

#### 3.1 Largest coin first

`CoinGreedy` builds `16` from coins `10`, `5`, and `1`, where the array order—largest coin first—is the rule. If `1` were placed first, the loop would fill the entire amount with sixteen `1` coins and never touch `10`, which is why the array goes from large to small.

Starting with `used = 0` and `amount = 16`, coin `10` gives `16 / 10 = 1`, so `used` becomes `1` and `6` is left over. Coin `5` gives `6 / 5 = 1`, bringing `used` to `2` with `1` left over. Coin `1` gives `1 / 1 = 1`, making `used` `3` and leaving `0`.

The program prints `3` for `used` and `0` for the remaining `amount`, using `10 + 5 + 1`. You cannot make `16` with fewer than three coins from this set, since `10 + 5 = 15` and `10 + 10 = 20`.

#### 3.2 This coin set is safe

```java CoinGreedy.java run
public class CoinGreedy {
    public static void main(String[] args) {
        // lesson sample
        int[] coins = {10, 5, 1};
        int amount = 16;
        int used = 0;
        for (int coin : coins) {
            used += amount / coin;
            amount %= coin;
        }
        System.out.println(used);
        System.out.println(amount);
    }
}
```

**Expected output**

```output
3
0
```

In activities, the earliest finish comes first; in coins, the largest coin comes first—the problem itself tells you which direction the rule takes.

Consider coins `4`, `3`, and `1` for amount `6`: largest-first picks one `4` and two `1` coins, even though two `3` coins are better. That gap does not happen on `10`, `5`, and `1` because each larger coin is a multiple of the next, making the greedy count optimal here.

#### 4.1 Fractional knapsack and interval variants

Think of fractional knapsack like filling a sack with grain or spices: you pour the highest value-per-kg item (`value / weight`) first and take a fraction of the last item if only part of the sack remains, so sorting by `value / weight` gives the optimal answer greedily in `O(n log n)`. In contrast, 0/1 knapsack forces whole items and requires DP (later, in ch20).

Interval variants also change the rule with the question: max non-overlapping meetings sorts by end time, merge intervals sorts by start time, and minimum meeting rooms tracks concurrent overlaps using start/end events or a min-heap (ch15).

## Dry run

The unsorted activities are `{2, 4}`, `{5, 7}`, `{1, 3}`, and `{3, 5}`.
The empty guard passes, and sorting by end time gives `{1, 3}`, `{2, 4}`, `{3, 5}`, and `{5, 7}`.
Take `{1, 3}`.
`{2, 4}` starts at `2`, which is before `3`, so skip it.
`{3, 5}` starts at the finish, so take it.
`{5, 7}` starts at that new finish, so take it.
The count is `3`.
Coins `{10, 5, 1}` for amount `16` take one `10`, one `5`, and one `1`.
The program prints `3`.
Then it prints the leftover `0`.

## Common mistakes

- Sorting activities by start time. The proof uses the earliest finish. A sort by length is wrong too.
- Picking `>=` or `>` before you read the problem. This sample treats a start equal to the previous end as free.
- Applying coin greedy to coins such as `4`, `3`, and `1` for amount `6`. Two `3` coins beat one `4` plus two `1` coins.
- Calling code greedy because it looks simple. Name the local rule. Say why that rule is safe.

## Summary

- **Local choice.** Greedy picks the best local choice and does not go back on it.
- **Activities.** After the end-time sort (`O(n log n)`), `(1,3)`, `(3,5)`, and `(5,7)` fit, and the print is `3`; an empty input prints `0`.
- **Coins.** Amount `16` is built from coins `10`, `5`, and `1` with three coins (`O(k)`), and the leftover is `0`.
- **Safe rule.** Earliest finish is safe for activities and sorting by `value / weight` is safe for fractional knapsack, while the largest coin is not safe on every set.
- **Back to back.** `>=` takes the meeting that starts exactly at the previous end.

The next chapter is backtracking.
There you try a choice, and then you undo it.

## Practice

1. Why is `(2,4)` skipped when `(3,5)` is chosen?

:::answer
**Answer:** `(2,4)` is skipped because start `2` is before end `3`. `(3,5)` is chosen because `3 >= 3`. The first meeting `(1,3)` is already taken, so the end is `3`. `(2,4)` begins during that meeting.

```java Dsa18Q1.java run
public class Dsa18Q1 {
    public static void main(String[] args) {
        // (2,4) starts before end 3; (3,5) starts on that end
        int end = 3;
        int startSkip = 2;
        int startTake = 3;
        System.out.println(startSkip >= end);
        System.out.println(startTake >= end);
    }
}
```

**Expected output**

```output
false
true
```
:::

2. Why does `count` not start at `0`?

:::answer
**Answer:** `count` starts at `1` because `(1,3)` is chosen before the loop. Its end is `3`. A start of `0` would drop that first meeting. The final print could become `2` instead of `3`.

```java Dsa18Q2.java run
public class Dsa18Q2 {
    public static void main(String[] args) {
        // the first meeting is taken before the loop, so count starts at 1
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        int count = 1;
        int end = a[0][1];
        System.out.println(count);
        System.out.println(end);
    }
}
```

**Expected output**

```output
1
3
```
:::

3. On a new input `{(4,6), (1,2), (2,4), (3,5)}`, how many meetings fit after sorting by end time with `>=`, and how many remain if you use strict `>`?

:::answer
**Answer:** After sorting by end time, the order is `(1,2)`, `(2,4)`, `(3,5)`, `(4,6)`. With `>=`, `(1,2)`, `(2,4)`, and `(4,6)` fit—`3` meetings total. With strict `>`, `(2,4)` and `(4,6)` are rejected (since `2 > 2` and `4 > 4` are false), and `(3,5)` is chosen after `(1,2)`—`2` meetings total.

```java Dsa18Q3.java run
import java.util.Arrays;

public class Dsa18Q3 {
    public static void main(String[] args) {
        // new input: sorted by end time, >= picks 3 while strict > picks 2
        int[][] a = {{4, 6}, {1, 2}, {2, 4}, {3, 5}};
        Arrays.sort(a, (x, y) -> Integer.compare(x[1], y[1]));
        int countGe = 1, endGe = a[0][1];
        int countGt = 1, endGt = a[0][1];
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] >= endGe) {
                countGe++;
                endGe = a[i][1];
            }
            if (a[i][0] > endGt) {
                countGt++;
                endGt = a[i][1];
            }
        }
        System.out.println(countGe);
        System.out.println(countGt);
    }
}
```

**Expected output**

```output
3
2
```
:::

## Interview Q&A

:::qa
Why does a greedy choice not change again?
---
The method of greedy is that the choice now is final. In activities, once a meeting is chosen, you do not remove it and try a different first meeting. In coins, once a `10` is taken, you do not break it into two `5` coins. Going back is the work of brute force.
:::

:::qa
Why is earliest finish safe, and earliest start not safe?
---
A meeting that finishes early frees the room early. More time remains for the other meetings. If some other first meeting finishes later, the free time moves backward. The count cannot grow. That is why the sort uses end time.
:::

:::qa
Why is (2,4) skipped?
---
The first chosen meeting is `(1,3)`, and `end` is `3`. The start of `(2,4)` is `2`, which is before `3`. The room is still inside the first meeting. `2 >= 3` fails, so the count does not grow. The next check is still against `3`, not against `4`.
:::

:::qa
Why does `>=` allow a back-to-back meeting?
---
`end` is the minute when the room becomes free. If the next start is on that same minute, the two meetings are not inside the room together. One finishes, and the other starts. `(1,3)` and `(3,5)` meet at `3` this way. `(3,5)` and `(5,7)` meet at `5`. The condition `>=` accepts them.
:::

:::qa
Why do three coins get used for 16?
---
`16 / 10` gives one `10`, and the leftover is `6`. `6 / 5` gives one `5`, and the leftover is `1`. `1 / 1` gives one `1`, and the leftover is `0`. `used` is `1 + 1 + 1`. The second line is `0`, which means the amount is finished. Two coins cannot make `16`, because `10 + 5` is `15`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Jump Game](https://leetcode.com/problems/jump-game/) — Medium (furthest-reach greedy)
2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/) — Medium (greedy jump-window)
3. [Gas Station](https://leetcode.com/problems/gas-station/) — Medium (running-surplus greedy)
4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) — Medium
5. [Partition Labels](https://leetcode.com/problems/partition-labels/) — Medium
6. [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/) — Medium
